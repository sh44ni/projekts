(()=>{var $p=Object.defineProperty;var jp=(n,e)=>{for(var t in e)$p(n,t,{get:e[t],enumerable:!0})};var Ec=0,gl=1,bc=2;var Dr=1,Tc=2,cr=3,rn=0,qt=1,ai=2,wn=0,Vn=1,xl=2,_l=3,vl=4,wc=5;var Wn=100,Rc=101,Ac=102,Cc=103,Pc=104,Lc=200,Dc=201,Ic=202,Nc=203,Bo=204,zo=205,Fc=206,Uc=207,Oc=208,Bc=209,zc=210,Gc=211,Hc=212,kc=213,Vc=214,Ps=0,Ls=1,Ds=2,Xn=3,Is=4,Ns=5,Fs=6,Us=7,Go=0,Wc=1,Xc=2,Zi=0,Ho=1,ko=2,Vo=3,ur=4,Wo=5,hr=6,Xo=7;var Ml=300,Rn=301,qn=302,qo=303,Yo=304,Yn=1e3,Wi=1001,Os=1002,Qt=1003,qc=1004;var Bs=1005;var ei=1006,Zo=1007;var Fi=1008;var hi=1009,Ko=1010,Jo=1011,Nn=1012,Ir=1013,bi=1014,Pi=1015,Ti=1016,Nr=1017,Fr=1018,xn=1020,Qo=35902,$o=35899,jo=1021,ea=1022,Ui=1023,Xi=1026,Ki=1027,ta=1028,Ur=1029,Ji=1030,Or=1031;var Br=1033,zr=33776,Gr=33777,Hr=33778,kr=33779,zs=35840,Gs=35841,Hs=35842,ks=35843,Vs=36196,Ws=37492,Xs=37496,qs=37488,Ys=37489,fr=37490,Zs=37491,Ks=37808,Js=37809,Qs=37810,$s=37811,js=37812,eo=37813,to=37814,io=37815,no=37816,ro=37817,so=37818,oo=37819,ao=37820,lo=37821,co=36492,uo=36494,ho=36495,fo=36283,po=36284,dr=36285,mo=36286;var Yc=3200;var go=0,Zc=1,sn="",_i="srgb",pr="srgb-linear",mr="linear",Nt="srgb";var ia=7680;var Kc=519,Jc=512,Qc=513,$c=514,na=515,jc=516,eu=517,ra=518,sa=519,tu=35044;var Sl="300 es",Li=2e3,Fn=2001;function nu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ru(){let n=Wr("canvas");return n.style.display="block",n}var iu={},Vr=null;function yl(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function su(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ct(...n){n=su(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Pt(...n){n=su(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function An(...n){let e=n.join(" ");e in iu||(iu[e]=!0,ct(...n))}function ou(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var au={[Ps]:Ps,[Ds]:Fs,[Is]:Is,[Xn]:Ns,[Ls]:Ls,[Fs]:Ds,[Us]:Us,[Ns]:Xn};var Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oa=Math.PI/180,xo=180/Math.PI;function on(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oi[n&255]+Oi[n>>8&255]+Oi[n>>16&255]+Oi[n>>24&255]+"-"+Oi[e&255]+Oi[e>>8&255]+"-"+Oi[e>>16&15|64]+Oi[e>>24&255]+"-"+Oi[t&63|128]+Oi[t>>8&255]+"-"+Oi[t>>16&255]+Oi[t>>24&255]+Oi[i&255]+Oi[i>>8&255]+Oi[i>>16&255]+Oi[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function lu(n,e){return(n%e+e)%e}function aa(n,e,t){return(1-t)*n+t*e}function cu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function la(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(n,e){if(e.constructor===Float32Array)return n;let t=la(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function hu(n,e){if(e.constructor===Float32Array)return n;let t=la(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var an=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],m=i[r+3],d=s[o+0],h=s[o+1],M=s[o+2],C=s[o+3];if(m!==C||l!==d||c!==h||u!==M){let v=l*d+c*h+u*M+m*C;v<0&&(d=-d,h=-h,M=-M,C=-C,v=-v);let g=1-a;if(v<.9995){let E=Math.acos(v),b=Math.sin(E);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b,l=l*g+d*a,c=c*g+h*a,u=u*g+M*a,m=m*g+C*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+M*a,m=m*g+C*a;let E=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=E,c*=E,u*=E,m*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],m=s[o],d=s[o+1],h=s[o+2],M=s[o+3];return e[t]=a*M+u*m+l*h-c*d,e[t+1]=l*M+u*d+c*m-a*h,e[t+2]=c*M+u*h+a*d-l*m,e[t+3]=u*M-a*m-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),m=a(s/2),d=l(i/2),h=l(r/2),M=l(s/2);switch(o){case"XYZ":this._x=d*u*m+c*h*M,this._y=c*h*m-d*u*M,this._z=c*u*M+d*h*m,this._w=c*u*m-d*h*M;break;case"YXZ":this._x=d*u*m+c*h*M,this._y=c*h*m-d*u*M,this._z=c*u*M-d*h*m,this._w=c*u*m+d*h*M;break;case"ZXY":this._x=d*u*m-c*h*M,this._y=c*h*m+d*u*M,this._z=c*u*M+d*h*m,this._w=c*u*m-d*h*M;break;case"ZYX":this._x=d*u*m-c*h*M,this._y=c*h*m+d*u*M,this._z=c*u*M-d*h*m,this._w=c*u*m+d*h*M;break;case"YZX":this._x=d*u*m+c*h*M,this._y=c*h*m+d*u*M,this._z=c*u*M-d*h*m,this._w=c*u*m-d*h*M;break;case"XZY":this._x=d*u*m-c*h*M,this._y=c*h*m-d*u*M,this._z=c*u*M+d*h*m,this._w=c*u*m+d*h*M;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],m=t[10],d=i+a+m;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>m){let h=2*Math.sqrt(1+i-a-m);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>m){let h=2*Math.sqrt(1+a-i-m);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+m-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),m=2*(s*i-o*t);return this.x=t+l*c+o*m-a*u,this.y=i+l*u+a*c-s*m,this.z=r+l*m+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new V,fu=new an;var Qi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(s,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),ua.subVectors(this.max,_o),Xr.subVectors(e.a,_o),qr.subVectors(e.b,_o),Yr.subVectors(e.c,_o),Zn.subVectors(qr,Xr),Kn.subVectors(Yr,qr),gr.subVectors(Xr,Yr);let t=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-gr.z,gr.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,gr.z,0,-gr.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-gr.y,gr.x,0];return!bl(t,Xr,qr,Yr,ua)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,Xr,qr,Yr,ua))?!1:(ha.crossVectors(Zn,Kn),t=[ha.x,ha.y,ha.z],bl(t,Xr,qr,Yr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new V,new V,new V,new V,new V,new V,new V,new V],_n=new V,ca=new Qi,Xr=new V,qr=new V,Yr=new V,Zn=new V,Kn=new V,gr=new V,_o=new V,ua=new V,ha=new V,xr=new V;function bl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xr.fromArray(n,s);let a=r.x*Math.abs(xr.x)+r.y*Math.abs(xr.y)+r.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),u=i.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],m=i[7],d=i[2],h=i[5],M=i[8],C=r[0],v=r[3],g=r[6],E=r[1],b=r[4],x=r[7],U=r[2],P=r[5],_=r[8];return s[0]=o*C+a*E+l*U,s[3]=o*v+a*b+l*P,s[6]=o*g+a*x+l*_,s[1]=c*C+u*E+m*U,s[4]=c*v+u*b+m*P,s[7]=c*g+u*x+m*_,s[2]=d*C+h*E+M*U,s[5]=d*v+h*b+M*P,s[8]=d*g+h*x+M*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],m=u*o-a*c,d=a*l-u*s,h=c*s-o*l,M=t*m+i*d+r*h;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=m*C,e[1]=(r*c-u*i)*C,e[2]=(a*i-r*o)*C,e[3]=d*C,e[4]=(u*t-r*l)*C,e[5]=(r*s-a*t)*C,e[6]=h*C,e[7]=(i*l-c*t)*C,e[8]=(o*t-i*s)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new ht;var du=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let n={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Nt&&(r.r=vn(r.r),r.g=vn(r.g),r.b=vn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sn?mr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pr]:{primaries:e,whitePoint:i,transfer:mr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),n}var Rt=em();function vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},fa={h:0,s:0,l:0};function wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Rt.workingColorSpace){if(e=lu(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=wl(o,s,e+1/3),this.g=wl(o,s,e),this.b=wl(o,s,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=_i){function i(s){s!==void 0&&parseFloat(s)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){let i=mu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Rt.workingToColorSpace(Bi.copy(this),e),Math.round(yt(Bi.r*255,0,255))*65536+Math.round(yt(Bi.g*255,0,255))*256+Math.round(yt(Bi.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Bi.copy(this),t);let i=Bi.r,r=Bi.g,s=Bi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=u<=.5?m/(o+a):m/(2-o-a),o){case i:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-i)/m+2;break;case s:l=(i-r)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=_i){Rt.workingToColorSpace(Bi.copy(this),e);let t=Bi.r,i=Bi.g,r=Bi.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(fa);let i=aa(Jn.h,fa.h,t),r=aa(Jn.s,fa.s,t),s=aa(Jn.l,fa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new tt;tt.NAMES=mu;var tm=new Qi,vo=new V,Rl=new V,Mn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Rl)),this.expandByPoint(vo.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}};var pi=new V,da=new De,im=0,wi=class extends zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tu,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?la(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.array)}};var Zr=class extends wi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kr=class extends wi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends wi{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Lt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,m,d,h,M,C,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,m,d,h,M,C,v)}set(e,t,i,r,s,o,a,l,c,u,m,d,h,M,C,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=d,g[3]=h,g[7]=M,g[11]=C,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Jr.setFromMatrixColumn(e,0).length(),s=1/Jr.setFromMatrixColumn(e,1).length(),o=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*m,M=a*u,C=a*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=h+M*c,t[5]=d-C*c,t[9]=-a*l,t[2]=C-d*c,t[6]=M+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,h=l*m,M=c*u,C=c*m;t[0]=d+C*a,t[4]=M*a-h,t[8]=o*c,t[1]=o*m,t[5]=o*u,t[9]=-a,t[2]=h*a-M,t[6]=C+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,h=l*m,M=c*u,C=c*m;t[0]=d-C*a,t[4]=-o*m,t[8]=M+h*a,t[1]=h+M*a,t[5]=o*u,t[9]=C-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,h=o*m,M=a*u,C=a*m;t[0]=l*u,t[4]=M*c-h,t[8]=d*c+C,t[1]=l*m,t[5]=C*c+d,t[9]=h*c-M,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,M=a*l,C=a*c;t[0]=l*u,t[4]=C-d*m,t[8]=M*m+h,t[1]=m,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*m+M,t[10]=d-C*m}else if(e.order==="XZY"){let d=o*l,h=o*c,M=a*l,C=a*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=d*m+C,t[5]=o*u,t[9]=h*m-M,t[2]=M*m-h,t[6]=a*u,t[10]=C*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,rm)}lookAt(e,t,i){let r=this.elements;return $i.subVectors(e,t),$i.lengthSq()===0&&($i.z=1),$i.normalize(),Qn.crossVectors(i,$i),Qn.lengthSq()===0&&(Math.abs(i.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),Qn.crossVectors(i,$i)),Qn.normalize(),pa.crossVectors($i,Qn),r[0]=Qn.x,r[4]=pa.x,r[8]=$i.x,r[1]=Qn.y,r[5]=pa.y,r[9]=$i.y,r[2]=Qn.z,r[6]=pa.z,r[10]=$i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],m=i[5],d=i[9],h=i[13],M=i[2],C=i[6],v=i[10],g=i[14],E=i[3],b=i[7],x=i[11],U=i[15],P=r[0],_=r[4],T=r[8],q=r[12],z=r[1],L=r[5],fe=r[9],ye=r[13],K=r[2],Me=r[6],D=r[10],B=r[14],Y=r[3],Z=r[7],ne=r[11],oe=r[15];return s[0]=o*P+a*z+l*K+c*Y,s[4]=o*_+a*L+l*Me+c*Z,s[8]=o*T+a*fe+l*D+c*ne,s[12]=o*q+a*ye+l*B+c*oe,s[1]=u*P+m*z+d*K+h*Y,s[5]=u*_+m*L+d*Me+h*Z,s[9]=u*T+m*fe+d*D+h*ne,s[13]=u*q+m*ye+d*B+h*oe,s[2]=M*P+C*z+v*K+g*Y,s[6]=M*_+C*L+v*Me+g*Z,s[10]=M*T+C*fe+v*D+g*ne,s[14]=M*q+C*ye+v*B+g*oe,s[3]=E*P+b*z+x*K+U*Y,s[7]=E*_+b*L+x*Me+U*Z,s[11]=E*T+b*fe+x*D+U*ne,s[15]=E*q+b*ye+x*B+U*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],m=e[6],d=e[10],h=e[14],M=e[3],C=e[7],v=e[11],g=e[15],E=l*h-c*d,b=a*h-c*m,x=a*d-l*m,U=o*h-c*u,P=o*d-l*u,_=o*m-a*u;return t*(C*E-v*b+g*x)-i*(M*E-v*U+g*P)+r*(M*b-C*U+g*_)-s*(M*x-C*P+v*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],m=e[9],d=e[10],h=e[11],M=e[12],C=e[13],v=e[14],g=e[15],E=t*a-i*o,b=t*l-r*o,x=t*c-s*o,U=i*l-r*a,P=i*c-s*a,_=r*c-s*l,T=u*C-m*M,q=u*v-d*M,z=u*g-h*M,L=m*v-d*C,fe=m*g-h*C,ye=d*g-h*v,K=E*ye-b*fe+x*L+U*z-P*q+_*T;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Me=1/K;return e[0]=(a*ye-l*fe+c*L)*Me,e[1]=(r*fe-i*ye-s*L)*Me,e[2]=(C*_-v*P+g*U)*Me,e[3]=(d*P-m*_-h*U)*Me,e[4]=(l*z-o*ye-c*q)*Me,e[5]=(t*ye-r*z+s*q)*Me,e[6]=(v*x-M*_-g*b)*Me,e[7]=(u*_-d*x+h*b)*Me,e[8]=(o*fe-a*z+c*T)*Me,e[9]=(i*z-t*fe-s*T)*Me,e[10]=(M*P-C*x+g*E)*Me,e[11]=(m*x-u*P-h*E)*Me,e[12]=(a*q-o*L-l*T)*Me,e[13]=(t*L-i*q+r*T)*Me,e[14]=(C*b-M*U-v*E)*Me,e[15]=(u*U-m*b+d*E)*Me,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,m=a+a,d=s*c,h=s*u,M=s*m,C=o*u,v=o*m,g=a*m,E=l*c,b=l*u,x=l*m,U=i.x,P=i.y,_=i.z;return r[0]=(1-(C+g))*U,r[1]=(h+x)*U,r[2]=(M-b)*U,r[3]=0,r[4]=(h-x)*P,r[5]=(1-(d+g))*P,r[6]=(v+E)*P,r[7]=0,r[8]=(M+b)*_,r[9]=(v-E)*_,r[10]=(1-(d+C))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Jr.set(r[0],r[1],r[2]).length(),a=Jr.set(r[4],r[5],r[6]).length(),l=Jr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Sn.copy(this);let c=1/o,u=1/a,m=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=m,Sn.elements[9]*=m,Sn.elements[10]*=m,t.setFromRotationMatrix(Sn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Li,l=!1){let c=this.elements,u=2*s/(t-e),m=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),M,C;if(l)M=s/(o-s),C=o*s/(o-s);else if(a===Li)M=-(o+s)/(o-s),C=-2*o*s/(o-s);else if(a===Fn)M=-o/(o-s),C=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=C,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Li,l=!1){let c=this.elements,u=2/(t-e),m=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),M,C;if(l)M=1/(o-s),C=o/(o-s);else if(a===Li)M=-2/(o-s),C=-(o+s)/(o-s);else if(a===Fn)M=-1/(o-s),C=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=M,c[14]=C,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Jr=new V,Sn=new Lt,nm=new V(0,0,0),rm=new V(1,1,1),Qn=new V,pa=new V,$i=new V;var gu=new Lt,xu=new an,ln=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],m=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var sm=0,_u=new V,$r=new an,On=new Lt,ma=new V,Mo=new V,om=new V,am=new an,vu=new V(1,0,0),Mu=new V(0,1,0),Su=new V(0,0,1),yu={type:"added"},lm={type:"removed"},jr={type:"childadded",child:null},Al={type:"childremoved",child:null},$t=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ln,i=new an,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new ht}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ma.copy(e):ma.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Mo,ma,this.up):On.lookAt(ma,Mo,this.up),this.quaternion.setFromRotationMatrix(On),r&&(On.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(On),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),jr.child=e,this.dispatchEvent(jr),jr.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),m=o(e.shapes),d=o(e.skeletons),h=o(e.animations),M=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),M.length>0&&(i.nodes=M)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new V(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cm=0,cn=new Lt,Cl=new $t,es=new V,ji=new Qi,So=new Qi,Ri=new V,Gt=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nu(e)?Kr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ji.setFromBufferAttribute(s),this.morphTargetsRelative?(Ri.addVectors(this.boundingBox.min,ji.min),this.boundingBox.expandByPoint(Ri),Ri.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(Ri)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(ji.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Ri.addVectors(ji.min,So.min),ji.expandByPoint(Ri),Ri.addVectors(ji.max,So.max),ji.expandByPoint(Ri)):(ji.expandByPoint(So.min),ji.expandByPoint(So.max))}ji.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ri.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ri));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ri.fromBufferAttribute(a,c),l&&(es.fromBufferAttribute(e,c),Ri.add(es)),r=Math.max(r,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new wi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let q=0;q<i.count;q++)a[q]=new V,l[q]=new V;let u=new V,m=new V,d=new V,h=new De,M=new De,C=new De,v=new V,g=new V;function E(q,z,L){c[q]=c[z]=c[L]=1,u.fromBufferAttribute(i,q),m.fromBufferAttribute(i,z),d.fromBufferAttribute(i,L),h.fromBufferAttribute(s,q),M.fromBufferAttribute(s,z),C.fromBufferAttribute(s,L),m.sub(u),d.sub(u),M.sub(h),C.sub(h);let fe=1/(M.x*C.y-C.x*M.y);isFinite(fe)&&(v.copy(m).multiplyScalar(C.y).addScaledVector(d,-M.y).multiplyScalar(fe),g.copy(d).multiplyScalar(M.x).addScaledVector(m,-C.x).multiplyScalar(fe),a[q].add(v),a[z].add(v),a[L].add(v),l[q].add(g),l[z].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let q=0,z=b.length;q<z;++q){let L=b[q],fe=L.start,ye=L.count;for(let K=fe,Me=fe+ye;K<Me;K+=3)E(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let x=new V,U=new V,P=new V,_=new V;function T(q){P.fromBufferAttribute(r,q),_.copy(P);let z=a[q];x.copy(z),x.sub(P.multiplyScalar(P.dot(z))).normalize(),U.crossVectors(_,z);let fe=U.dot(l[q])<0?-1:1;o.setXYZW(q,x.x,x.y,x.z,fe)}for(let q=0,z=i.count;q<z;++q)c[q]&&T(q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,m=new V;if(e)for(let d=0,h=e.count;d<h;d+=3){let M=e.getX(d+0),C=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,M),s.fromBufferAttribute(t,C),o.fromBufferAttribute(t,v),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),a.fromBufferAttribute(i,M),l.fromBufferAttribute(i,C),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(M,a.x,a.y,a.z),i.setXYZ(C,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,m=a.normalized,d=new c.constructor(l.length*u),h=0,M=0;for(let C=0,v=l.length;C<v;C++){a.isInterleavedBufferAttribute?h=l[C]*a.data.stride+a.offset:h=l[C]*u;for(let g=0;g<u;g++)d[M++]=c[h++]}return new wi(d,u,m)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,m=c.length;u<m;u++){let d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,d=c.length;m<d;m++){let h=c[m];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],m=s[c];for(let d=0,h=m.length;d<h;d++)u.push(m[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ts,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ts===void 0&&(ts=Wr("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vn(t[i]/255)*255):t[i]=vn(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var um=0,$n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pl(r[o].image)):s.push(Pl(r[o]))}else s=Pl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var hm=0,Ll=new V,ti=class n extends zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,r=Wi,s=ei,o=Fi,a=Ui,l=hi,c=n.DEFAULT_ANISOTROPY,u=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=on(),this.name="",this.source=new $n(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Ml;ti.DEFAULT_ANISOTROPY=1;var is=class extends ti{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vr=class extends ti{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Qt,u=Qt,m,d){super(null,o,a,l,c,u,r,s,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=class n extends Gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new V,u=new De;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,d=3;m<=t;m++,d+=3){let h=i+m/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let m=1;m<=t;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Bn=class n extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,m=e/a,d=t/l,h=[],M=[],C=[],v=[];for(let g=0;g<u;g++){let E=g*d-o;for(let b=0;b<c;b++){let x=b*m-s;M.push(x,-E,0),C.push(0,0,1),v.push(b/a),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){let b=E+c*g,x=E+c*(g+1),U=E+1+c*(g+1),P=E+1+c*g;h.push(b,x,P),h.push(x,U,P)}this.setIndex(h),this.setAttribute("position",new Ct(M,3)),this.setAttribute("normal",new Ct(C,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ki=class n extends Gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],m=new V,d=new V,h=[],M=[],C=[],v=[];for(let g=0;g<=i;g++){let E=[],b=g/i,x=o+b*a,U=e*Math.cos(x),P=Math.sqrt(e*e-U*U),_=0;g===0&&o===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let q=T/t,z=r+q*s;m.x=-P*Math.cos(z),m.y=U,m.z=P*Math.sin(z),M.push(m.x,m.y,m.z),d.copy(m).normalize(),C.push(d.x,d.y,d.z),v.push(q+_,1-b),E.push(c++)}u.push(E)}for(let g=0;g<i;g++)for(let E=0;E<t;E++){let b=u[g][E+1],x=u[g][E],U=u[g+1][E],P=u[g+1][E+1];(g!==0||o>0)&&h.push(b,x,P),(g!==i-1||l<Math.PI)&&h.push(x,U,P)}this.setIndex(h),this.setAttribute("position",new Ct(M,3)),this.setAttribute("normal",new Ct(C,3)),this.setAttribute("uv",new Ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xa=new V,_a=new an,Cn=new V,ns=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,_a,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,_a,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(xa,_a,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,_a,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var jn=new V,Eu=new De,bu=new De,Ai=class extends ns{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,bu),t.subVectors(bu,Eu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rs=-90,ss=1,Pn=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ai(rs,ss,e,t);r.layers=this.layers,this.add(r);let s=new Ai(rs,ss,e,t);s.layers=this.layers,this.add(s);let o=new Ai(rs,ss,e,t);o.layers=this.layers,this.add(o);let a=new Ai(rs,ss,e,t);a.layers=this.layers,this.add(a);let l=new Ai(rs,ss,e,t);l.layers=this.layers,this.add(l);let c=new Ai(rs,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=C,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,d,h),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}};var os=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],m=l[8],d=l[1],h=l[5],M=l[9],C=l[2],v=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(m-C)<.01&&Math.abs(M-v)<.01){if(Math.abs(u+d)<.1&&Math.abs(m+C)<.1&&Math.abs(M+v)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(h+1)/2,U=(g+1)/2,P=(u+d)/4,_=(m+C)/4,T=(M+v)/4;return b>x&&b>U?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=P/i,s=_/i):x>U?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=P/r,s=T/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=_/s,r=T/s),this.set(i,r,s,t),this}let E=Math.sqrt((v-M)*(v-M)+(m-C)*(m-C)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(v-M)/E,this.y=(m-C)/E,this.z=(d-u)/E,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Dl=new V,fm=new V,dm=new ht,en=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Dl.subVectors(i,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Dl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dm.getNormalMatrix(e),r=this.coplanarPoint(Dl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Mr=new Mn,pm=new De(.5,.5),va=new V,yn=class{constructor(e=new en,t=new en,i=new en,r=new en,s=new en,o=new en){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],m=s[5],d=s[6],h=s[7],M=s[8],C=s[9],v=s[10],g=s[11],E=s[12],b=s[13],x=s[14],U=s[15];if(r[0].setComponents(c-o,h-u,g-M,U-E).normalize(),r[1].setComponents(c+o,h+u,g+M,U+E).normalize(),r[2].setComponents(c+a,h+m,g+C,U+b).normalize(),r[3].setComponents(c-a,h-m,g-C,U-b).normalize(),i)r[4].setComponents(l,d,v,x).normalize(),r[5].setComponents(c-l,h-d,g-v,U-x).normalize();else if(r[4].setComponents(c-l,h-d,g-v,U-x).normalize(),t===Li)r[5].setComponents(c+l,h+d,g+v,U+x).normalize();else if(t===Fn)r[5].setComponents(l,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);let t=pm.distanceTo(e.center);return Mr.radius=.7071067811865476+t,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(va.x=r.normal.x>0?e.max.x:e.min.x,va.y=r.normal.y>0?e.max.y:e.min.y,va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Il=new Lt,Tu=new V,wu=new V,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Fn||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var as=class extends ns{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Sa=class extends Ma{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var er=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Sa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Eo=class extends os{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var Et=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}};var zn=new V,Nl=new V,ya=new V,Ea=new V,ba=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(Nl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=Ea.dot(this.direction),l=-Ea.dot(ya),c=Ea.lengthSq(),u=Math.abs(1-o*o),m,d,h,M;if(u>0)if(m=o*l-a,d=o*a-l,M=s*u,m>=0)if(d>=-M)if(d<=M){let C=1/u;m*=C,d*=C,h=m*(m+o*d+2*a)+d*(o*m+d+2*l)+c}else d=s,m=Math.max(0,-(o*d+a)),h=-m*m+d*(d+2*l)+c;else d=-s,m=Math.max(0,-(o*d+a)),h=-m*m+d*(d+2*l)+c;else d<=-M?(m=Math.max(0,-(-o*s+a)),d=m>0?-s:Math.min(Math.max(-s,-l),s),h=-m*m+d*(d+2*l)+c):d<=M?(m=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(m=Math.max(0,-(o*s+a)),d=m>0?s:Math.min(Math.max(-s,-l),s),h=-m*m+d*(d+2*l)+c);else d=o>0?-s:s,m=Math.max(0,-(o*d+a)),h=-m*m+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Nl).addScaledVector(ya,d),h}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let i=zn.dot(this.direction),r=zn.dot(zn)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(a=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,m=e.x-o.x,d=e.y-o.y,h=e.z-o.z,M=t.x-o.x,C=t.y-o.y,v=t.z-o.z,g=i.x-o.x,E=i.y-o.y,b=i.z-o.z,x=Math.abs(l),U=Math.abs(c),P=Math.abs(u),_,T,q,z,L,fe,ye,K,Me,D,B,Y;if(x>=U&&x>=P?(q=l,fe=m,Me=M,Y=g,l>=0?(_=c,T=u,z=d,L=h,ye=C,K=v,D=E,B=b):(_=u,T=c,z=h,L=d,ye=v,K=C,D=b,B=E)):U>=P?(q=c,fe=d,Me=C,Y=E,c>=0?(_=u,T=l,z=h,L=m,ye=v,K=M,D=b,B=g):(_=l,T=u,z=m,L=h,ye=M,K=v,D=g,B=b)):(q=u,fe=h,Me=v,Y=b,u>=0?(_=l,T=c,z=m,L=d,ye=M,K=C,D=g,B=E):(_=c,T=l,z=d,L=m,ye=C,K=M,D=E,B=g)),q===0)return null;let Z=_/q,ne=T/q,oe=1/q,Te=z-Z*fe,he=L-ne*fe,ie=ye-Z*Me,Ee=K-ne*Me,Pe=D-Z*Y,Ge=B-ne*Y,Le=Pe*Ee-Ge*ie,Ye=Te*Ge-he*Pe,$e=ie*he-Ee*Te;if(r){if(Le<0||Ye<0||$e<0)return null}else if((Le<0||Ye<0||$e<0)&&(Le>0||Ye>0||$e>0))return null;let Fe=Le+Ye+$e;if(Fe===0)return null;let qe=oe*(Le*fe+Ye*Me+$e*Y);return(Fe>0?qe<0:qe>0)?null:this.at(qe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var En=new V,Gn=new V,Fl=new V,Hn=new V,ls=new V,cs=new V,Ru=new V,Ul=new V,Ol=new V,Bl=new V,zl=new Ut,Gl=new Ut,Hl=new Ut,tr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),En.subVectors(e,t),r.cross(En);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){En.subVectors(r,t),Gn.subVectors(i,t),Fl.subVectors(e,t);let o=En.dot(En),a=En.dot(Gn),l=En.dot(Fl),c=Gn.dot(Gn),u=Gn.dot(Fl),m=o*c-a*a;if(m===0)return s.set(0,0,0),null;let d=1/m,h=(c*l-a*u)*d,M=(o*u-a*l)*d;return s.set(1-h-M,M,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return zl.setScalar(0),Gl.setScalar(0),Hl.setScalar(0),zl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,i),Hl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zl,s.x),o.addScaledVector(Gl,s.y),o.addScaledVector(Hl,s.z),o}static isFrontFacing(e,t,i,r){return En.subVectors(i,t),Gn.subVectors(e,t),En.cross(Gn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),En.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ls.subVectors(r,i),cs.subVectors(s,i),Ul.subVectors(e,i);let l=ls.dot(Ul),c=cs.dot(Ul);if(l<=0&&c<=0)return t.copy(i);Ol.subVectors(e,r);let u=ls.dot(Ol),m=cs.dot(Ol);if(u>=0&&m<=u)return t.copy(r);let d=l*m-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(ls,o);Bl.subVectors(e,s);let h=ls.dot(Bl),M=cs.dot(Bl);if(M>=0&&h<=M)return t.copy(s);let C=h*c-l*M;if(C<=0&&c>=0&&M<=0)return a=c/(c-M),t.copy(i).addScaledVector(cs,a);let v=u*M-h*m;if(v<=0&&m-u>=0&&h-M>=0)return Ru.subVectors(s,r),a=(m-u)/(m-u+(h-M)),t.copy(r).addScaledVector(Ru,a);let g=1/(v+C+d);return o=C*g,a=d*g,t.copy(i).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var mm=0,un=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=on(),this.name="",this.type="Material",this.blending=Vn,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new en().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Au=new Lt,Sr=new ba,Ta=new Mn,Cu=new V,wa=new V,Ra=new V,Aa=new V,kl=new V,Ca=new V,Pu=new V,Pa=new V,ve=class extends $t{constructor(e=new Gt,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],m=s[l];u!==0&&(kl.fromBufferAttribute(m,e),o?Ca.addScaledVector(kl,u):Ca.addScaledVector(kl.sub(t),u))}t.add(Ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(Ta.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Ta,Cu)===null||Sr.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Au.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(Au),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,m=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,C=d.length;M<C;M++){let v=d[M],g=o[v.materialIndex],E=Math.max(v.start,h.start),b=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let x=E,U=b;x<U;x+=3){let P=a.getX(x),_=a.getX(x+1),T=a.getX(x+2);r=La(this,g,e,i,c,u,m,P,_,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let M=Math.max(0,h.start),C=Math.min(a.count,h.start+h.count);for(let v=M,g=C;v<g;v+=3){let E=a.getX(v),b=a.getX(v+1),x=a.getX(v+2);r=La(this,o,e,i,c,u,m,E,b,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,C=d.length;M<C;M++){let v=d[M],g=o[v.materialIndex],E=Math.max(v.start,h.start),b=Math.min(l.count,Math.min(v.start+v.count,h.start+h.count));for(let x=E,U=b;x<U;x+=3){let P=x,_=x+1,T=x+2;r=La(this,g,e,i,c,u,m,P,_,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let M=Math.max(0,h.start),C=Math.min(l.count,h.start+h.count);for(let v=M,g=C;v<g;v+=3){let E=v,b=v+1,x=v+2;r=La(this,o,e,i,c,u,m,E,b,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function gm(n,e,t,i,r,s,o,a){let l;if(e.side===qt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===rn,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:n}}function La(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,wa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Aa);let u=gm(n,e,t,i,wa,Ra,Aa,Pu);if(u){let m=new V;tr.getBarycoord(Pu,wa,Ra,Aa,m),r&&(u.uv=tr.getInterpolatedAttribute(r,a,l,c,m,new De)),s&&(u.uv1=tr.getInterpolatedAttribute(s,a,l,c,m,new De)),o&&(u.normal=tr.getInterpolatedAttribute(o,a,l,c,m,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};tr.getNormal(wa,Ra,Aa,d.normal),u.face=d,u.barycoord=m}return u}var Ci=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tn=class extends Ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hn=class n extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],m=[],d=0,h=0;M("z","y","x",-1,-1,i,t,e,o,s,0),M("z","y","x",1,-1,i,t,-e,o,s,1),M("x","z","y",1,1,e,i,t,r,o,2),M("x","z","y",1,-1,e,i,-t,r,o,3),M("x","y","z",1,-1,e,t,i,r,s,4),M("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(m,2));function M(C,v,g,E,b,x,U,P,_,T,q){let z=x/_,L=U/T,fe=x/2,ye=U/2,K=P/2,Me=_+1,D=T+1,B=0,Y=0,Z=new V;for(let ne=0;ne<D;ne++){let oe=ne*L-ye;for(let Te=0;Te<Me;Te++){let he=Te*z-fe;Z[C]=he*E,Z[v]=oe*b,Z[g]=K,c.push(Z.x,Z.y,Z.z),Z[C]=0,Z[v]=0,Z[g]=P>0?1:-1,u.push(Z.x,Z.y,Z.z),m.push(Te/_),m.push(1-ne/T),B+=1}}for(let ne=0;ne<T;ne++)for(let oe=0;oe<_;oe++){let Te=d+oe+Me*ne,he=d+oe+Me*(ne+1),ie=d+(oe+1)+Me*(ne+1),Ee=d+(oe+1)+Me*ne;l.push(Te,he,Ee),l.push(he,ie,Ee),Y+=6}a.addGroup(h,Y,q),h+=Y,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Lu(r))r.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Lu(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Gi(n){let e={};for(let t=0;t<n.length;t++){let i=kn(n[t]);for(let r in i)e[r]=i[r]}return e}function Lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Du(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Da(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Iu={clone:kn,merge:Gi};var Nu=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Fu=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Vi=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kn(e.uniforms),this.uniformsGroups=Du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new De().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Uu=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Ou=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Bu=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var zu=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Gu=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Hu=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var ku=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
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

#endif
`;var Vu=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Wu=`
#ifdef USE_BATCHING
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

#endif
`;var Xu=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var qu=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Yu=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Zu=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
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

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var Ku=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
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

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var Ju=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var Qu=`
#if NUM_CLIPPING_PLANES > 0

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

#endif
`;var $u=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var ju=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var eh=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var th=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var ih=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var nh=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var rh=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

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

#endif
`;var sh=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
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

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var oh=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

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

#endif
`;var ah=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var lh=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var ch=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var uh=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var hh=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var fh=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var dh=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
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

#endif
`;var ph=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;var mh=`
#ifdef USE_ENVMAP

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

#endif
`;var gh=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var xh=`
#ifdef USE_ENVMAP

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

#endif
`;var _h=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var vh=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Mh=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Sh=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var yh=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var Eh=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var bh=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Th=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var wh=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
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

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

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

#include <lightprobes_pars_fragment>
`;var Rh=`
#ifdef USE_ENVMAP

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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

#endif
`;var Ah=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Ch=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Ph=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Lh=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Dh=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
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

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var Ih=`

uniform sampler2D dfgLUT;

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

// temporary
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

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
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

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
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

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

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
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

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

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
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

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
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

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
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

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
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

			// LTC Fresnel Approximation for clearcoat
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

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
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

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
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

	// Both indirect specular and indirect diffuse light accumulate here
	// Compute multiscattering separately for dielectric and metallic, then mix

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

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// Diffuse energy conservation uses dielectric path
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

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var Nh=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

		// Sample the last grid whose cells contain the fragment.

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

#endif
`;var Fh=`
#if defined( RE_IndirectDiffuse )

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

#endif
`;var Uh=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Oh=`
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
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

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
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

#endif
`;var Bh=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var zh=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Gh=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Hh=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var kh=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Vh=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Wh=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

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

#endif
`;var Xh=`
#if defined( USE_POINTS_UV )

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

#endif
`;var qh=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Yh=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Zh=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Kh=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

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

#endif
`;var Jh=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Qh=`
#ifdef USE_MORPHTARGETS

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

#endif
`;var $h=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var jh=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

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

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var ef=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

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

#endif
`;var tf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var nf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var rf=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;var sf=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var of=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var af=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var lf=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var cf=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var uf=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var hf=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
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
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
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

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;var ff=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var df=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var pf=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var mf=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var gf=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var xf=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var _f=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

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

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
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

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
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
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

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

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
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

#endif
`;var vf=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var Mf=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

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

#endif


`;var Sf=`
float getShadowMask() {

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var yf=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Ef=`
#ifdef USE_SKINNING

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

#endif
`;var bf=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Tf=`
#ifdef USE_SKINNING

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

#endif
`;var wf=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Rf=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Af=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Cf=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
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

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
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

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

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

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Pf=`
#ifdef USE_TRANSMISSION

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

#endif
`;var Lf=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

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

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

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

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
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

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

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

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var Df=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var If=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Nf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Ff=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var Uf=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Of=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Bf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,zf=`

uniform float backgroundBlurriness;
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

}
`;var Gf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Hf=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var kf=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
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

}
`,Vf=`
#if DEPTH_PACKING == 3200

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

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var Wf=`
#define DISTANCE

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

}
`,Xf=`
#define DISTANCE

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
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;var qf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Yf=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Zf=`
uniform float scale;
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

}
`,Kf=`
uniform vec3 diffuse;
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

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Jf=`
#include <common>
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

}
`,Qf=`
uniform vec3 diffuse;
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

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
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

}
`;var $f=`
#define LAMBERT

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

}
`,jf=`
#define LAMBERT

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

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ed=`
#define MATCAP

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

}
`,td=`
#define MATCAP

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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var id=`
#define NORMAL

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

}
`,nd=`
#define NORMAL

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

}
`;var rd=`
#define PHONG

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

}
`,sd=`
#define PHONG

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

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var od=`
#define STANDARD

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
}
`,ad=`
#define STANDARD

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

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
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

}
`;var ld=`
#define TOON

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

}
`,cd=`
#define TOON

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

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ud=`
uniform float size;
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

}
`,hd=`
uniform vec3 diffuse;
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

}
`;var fd=`
#include <common>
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

}
`,dd=`
uniform vec3 color;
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

}
`;var pd=`
uniform float rotation;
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

}
`,md=`
uniform vec3 diffuse;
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

}
`;var At={alphahash_fragment:Uu,alphahash_pars_fragment:Ou,alphamap_fragment:Bu,alphamap_pars_fragment:zu,alphatest_fragment:Gu,alphatest_pars_fragment:Hu,aomap_fragment:ku,aomap_pars_fragment:Vu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:Yu,bsdfs:Zu,iridescence_fragment:Ku,bumpmap_pars_fragment:Ju,clipping_planes_fragment:Qu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:ju,clipping_planes_vertex:eh,color_fragment:th,color_pars_fragment:ih,color_pars_vertex:nh,color_vertex:rh,common:sh,defaultnormal_vertex:oh,displacementmap_pars_vertex:ah,displacementmap_vertex:lh,emissivemap_fragment:ch,emissivemap_pars_fragment:uh,colorspace_fragment:hh,colorspace_pars_fragment:fh,envmap_fragment:dh,envmap_common_pars_fragment:ph,envmap_pars_fragment:mh,envmap_pars_vertex:gh,envmap_physical_pars_fragment:Rh,envmap_vertex:xh,fog_vertex:_h,fog_pars_vertex:vh,fog_fragment:Mh,fog_pars_fragment:Sh,gradientmap_pars_fragment:yh,lightmap_pars_fragment:Eh,lights_lambert_fragment:bh,lights_lambert_pars_fragment:Th,lights_pars_begin:wh,lights_toon_fragment:Ah,lights_toon_pars_fragment:Ch,lights_phong_fragment:Ph,lights_phong_pars_fragment:Lh,lights_physical_fragment:Dh,lights_physical_pars_fragment:Ih,lights_fragment_begin:Nh,lights_fragment_maps:Fh,lights_fragment_end:Uh,lightprobes_pars_fragment:Oh,logdepthbuf_fragment:Bh,logdepthbuf_pars_fragment:zh,logdepthbuf_pars_vertex:Gh,logdepthbuf_vertex:Hh,map_fragment:kh,map_pars_fragment:Vh,map_particle_fragment:Wh,map_particle_pars_fragment:Xh,metalnessmap_fragment:qh,metalnessmap_pars_fragment:Yh,morphinstance_vertex:Zh,morphcolor_vertex:Kh,morphnormal_vertex:Jh,morphtarget_pars_vertex:Qh,morphtarget_vertex:$h,normal_fragment_begin:jh,normal_fragment_maps:ef,normal_pars_fragment:tf,normal_pars_vertex:nf,normal_vertex:rf,normalmap_pars_fragment:sf,clearcoat_normal_fragment_begin:of,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:uf,packing:hf,premultiplied_alpha_fragment:ff,project_vertex:df,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:_f,shadowmap_pars_vertex:vf,shadowmap_vertex:Mf,shadowmask_pars_fragment:Sf,skinbase_vertex:yf,skinning_pars_vertex:Ef,skinning_vertex:bf,skinnormal_vertex:Tf,specularmap_fragment:wf,specularmap_pars_fragment:Rf,tonemapping_fragment:Af,tonemapping_pars_fragment:Cf,transmission_fragment:Pf,transmission_pars_fragment:Lf,uv_pars_fragment:Df,uv_pars_vertex:If,uv_vertex:Nf,worldpos_vertex:Ff,background_vert:Uf,background_frag:Of,backgroundCube_vert:Bf,backgroundCube_frag:zf,cube_vert:Gf,cube_frag:Hf,depth_vert:kf,depth_frag:Vf,distance_vert:Wf,distance_frag:Xf,equirect_vert:qf,equirect_frag:Yf,linedashed_vert:Zf,linedashed_frag:Kf,meshbasic_vert:Jf,meshbasic_frag:Qf,meshlambert_vert:$f,meshlambert_frag:jf,meshmatcap_vert:ed,meshmatcap_frag:td,meshnormal_vert:id,meshnormal_frag:nd,meshphong_vert:rd,meshphong_frag:sd,meshphysical_vert:od,meshphysical_frag:ad,meshtoon_vert:ld,meshtoon_frag:cd,points_vert:ud,points_frag:hd,shadow_vert:fd,shadow_frag:dd,sprite_vert:pd,sprite_frag:md};var Ia=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ti({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $n(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Di=class extends Ia{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var us=class extends ti{constructor(e=[],t=Rn,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ir=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hn(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:wn});s.uniforms.tEquirect.value=t;let o=new ve(r,s),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=ei),new Pn(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}};var gd=256,Nm=3,Fm=20,Md=256,Sd=16,Um=3,Om=new V,Bm=new tt,nr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pn(1,10,null),this._boxMesh=new ve(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Om}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,M=l.autoClearStencil,C=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,C===null&&(e.background=l.getClearColor(Bm));let v=new Pn(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=M,e.background=C,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,cu(e))}_fromTexture(e,t){e.mapping===Rn||e.mapping===qn?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),i=Math.log2(e)-Nm;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rn||e.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zm(),this._integrationMaterial=Gm());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Sd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Um)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Md*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hm());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function xd(n,e,t){return new ir(n,{minFilter:Fi,generateMipmaps:e,type:Ti,colorSpace:pr,depthBuffer:t})}function bo(n,e,t){return new Vi({name:n,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:qt,blending:wn,depthTest:!1,depthWrite:!1})}function zm(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Gm(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function Hm(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fm}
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
	`)}function _d(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vd(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}var hs=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var yd=new Lt,Na=class n{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];yd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new yn),i[r].setFromProjectionMatrix(yd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yn),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};function Fa(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ed(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,m=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){let u=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,u);else{m.sort((h,M)=>h.start-M.start);let d=0;for(let h=1;h<m.length;h++){let M=m[d],C=m[h];C.start<=M.start+M.count+1?M.count=Math.max(M.count,C.start+C.count-M.start):(++d,m[d]=C)}m.length=d+1;for(let h=0,M=m.length;h<M;h++){let C=m[h];n.bufferSubData(c,C.start*u.BYTES_PER_ELEMENT,u,C.start,C.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Qe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}};var fn={basic:{uniforms:Gi([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Gi([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Gi([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Gi([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Gi([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new tt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Gi([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Gi([Qe.points,Qe.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Gi([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Gi([Qe.common,Qe.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Gi([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Gi([Qe.sprite,Qe.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Gi([Qe.common,Qe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Gi([Qe.lights,Qe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};fn.physical={uniforms:Gi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Ua={r:0,b:0,g:0},km=new Lt,bd=new ht;bd.set(-1,0,0,0,1,0,0,0,1);function Td(n,e,t,i,r,s){let o=new tt(0),a=r===!0?0:1,l,c,u=null,m=0,d=null;function h(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=E.backgroundBlurriness>0;b=e.get(b,x)}return b}function M(E){let b=!1,x=h(E);x===null?v(o,a):x&&x.isColor&&(v(x,1),b=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,s):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function C(E,b){let x=h(b);x&&x.isCubeTexture?(c===void 0&&(c=new ve(new hn(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:kn(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,P,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bd),c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Nt,(u!==x||m!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,m=x.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ve(new Bn(2,2),new Vi({name:"BackgroundMaterial",uniforms:kn(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||m!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,m=x.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function v(E,b){E.getRGB(Ua,Da(n)),t.buffers.color.setClear(Ua.r,Ua.g,Ua.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,v(o,a)},render:M,addToRenderList:C,dispose:g}}function wd(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(L,fe,ye,K,Me){let D=!1,B=m(L,K,ye,fe);s!==B&&(s=B,c(s.object)),D=h(L,K,ye,Me),D&&M(L,K,ye,Me),Me!==null&&e.update(Me,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(L,fe,ye,K),Me!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Me).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function m(L,fe,ye,K){let Me=K.wireframe===!0,D=i[fe.id];D===void 0&&(D={},i[fe.id]=D);let B=L.isInstancedMesh===!0?L.id:0,Y=D[B];Y===void 0&&(Y={},D[B]=Y);let Z=Y[ye.id];Z===void 0&&(Z={},Y[ye.id]=Z);let ne=Z[Me];return ne===void 0&&(ne=d(l()),Z[Me]=ne),ne}function d(L){let fe=[],ye=[],K=[];for(let Me=0;Me<t;Me++)fe[Me]=0,ye[Me]=0,K[Me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:fe,enabledAttributes:ye,attributeDivisors:K,object:L,attributes:{},index:null}}function h(L,fe,ye,K){let Me=s.attributes,D=fe.attributes,B=0,Y=ye.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let oe=Me[Z],Te=D[Z];if(Te===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor)),oe===void 0||oe.attribute!==Te||Te&&oe.data!==Te.data)return!0;B++}return s.attributesNum!==B||s.index!==K}function M(L,fe,ye,K){let Me={},D=fe.attributes,B=0,Y=ye.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let oe=D[Z];oe===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));let Te={};Te.attribute=oe,oe&&oe.data&&(Te.data=oe.data),Me[Z]=Te,B++}s.attributes=Me,s.attributesNum=B,s.index=K}function C(){let L=s.newAttributes;for(let fe=0,ye=L.length;fe<ye;fe++)L[fe]=0}function v(L){g(L,0)}function g(L,fe){let ye=s.newAttributes,K=s.enabledAttributes,Me=s.attributeDivisors;ye[L]=1,K[L]===0&&(n.enableVertexAttribArray(L),K[L]=1),Me[L]!==fe&&(n.vertexAttribDivisor(L,fe),Me[L]=fe)}function E(){let L=s.newAttributes,fe=s.enabledAttributes;for(let ye=0,K=fe.length;ye<K;ye++)fe[ye]!==L[ye]&&(n.disableVertexAttribArray(ye),fe[ye]=0)}function b(L,fe,ye,K,Me,D,B){B===!0?n.vertexAttribIPointer(L,fe,ye,Me,D):n.vertexAttribPointer(L,fe,ye,K,Me,D)}function x(L,fe,ye,K){C();let Me=K.attributes,D=ye.getAttributes(),B=fe.defaultAttributeValues;for(let Y in D){let Z=D[Y];if(Z.location>=0){let ne=Me[Y];if(ne===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),ne!==void 0){let oe=ne.normalized,Te=ne.itemSize,he=e.get(ne);if(he===void 0)continue;let ie=he.buffer,Ee=he.type,Pe=he.bytesPerElement,Ge=Ee===n.INT||Ee===n.UNSIGNED_INT||ne.gpuType===Ir;if(ne.isInterleavedBufferAttribute){let Le=ne.data,Ye=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,$e=ne.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Fe=0;Fe<Z.locationSize;Fe++)g(Z.location+Fe,Le.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Fe=0;Fe<Z.locationSize;Fe++)v(Z.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Fe=0;Fe<Z.locationSize;Fe++)b(Z.location+Fe,Te/Z.locationSize,Ee,oe,Ye*Pe,($e+Te/Z.locationSize*Fe)*Pe,Ge)}else{if(ne.isInstancedBufferAttribute){for(let Le=0;Le<Z.locationSize;Le++)g(Z.location+Le,ne.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Le=0;Le<Z.locationSize;Le++)v(Z.location+Le);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Le=0;Le<Z.locationSize;Le++)b(Z.location+Le,Te/Z.locationSize,Ee,oe,Te*Pe,Te/Z.locationSize*Le*Pe,Ge)}}else if(B!==void 0){let oe=B[Y];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(Z.location,oe);break;case 3:n.vertexAttrib3fv(Z.location,oe);break;case 4:n.vertexAttrib4fv(Z.location,oe);break;default:n.vertexAttrib1fv(Z.location,oe)}}}}E()}function U(){q();for(let L in i){let fe=i[L];for(let ye in fe){let K=fe[ye];for(let Me in K){let D=K[Me];for(let B in D)u(D[B].object),delete D[B];delete K[Me]}}delete i[L]}}function P(L){if(i[L.id]===void 0)return;let fe=i[L.id];for(let ye in fe){let K=fe[ye];for(let Me in K){let D=K[Me];for(let B in D)u(D[B].object),delete D[B];delete K[Me]}}delete i[L.id]}function _(L){for(let fe in i){let ye=i[fe];for(let K in ye){let Me=ye[K];if(Me[L.id]===void 0)continue;let D=Me[L.id];for(let B in D)u(D[B].object),delete D[B];delete Me[L.id]}}}function T(L){for(let fe in i){let ye=i[fe],K=L.isInstancedMesh===!0?L.id:0,Me=ye[K];if(Me!==void 0){for(let D in Me){let B=Me[D];for(let Y in B)u(B[Y].object),delete B[Y];delete Me[D]}delete ye[K],Object.keys(ye).length===0&&delete i[fe]}}}function q(){z(),o=!0,s!==r&&(s=r,c(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:q,resetDefaultState:z,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:C,enableAttribute:v,disableUnusedAttributes:E}}function Rd(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Ad(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Ui&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==hi&&_!==Pi&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:M,maxTextureSize:C,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:x,maxSamples:U,samples:P}}function Cd(n){let e=this,t=null,i=0,r=!1,s=!1,o=new en,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let h=m.length!==0||d||i!==0||r;return r=d,i=m.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,d){t=u(m,d,0)},this.setState=function(m,d,h){let M=m.clippingPlanes,C=m.clipIntersection,v=m.clipShadows,g=n.get(m);if(!r||M===null||M.length===0||s&&!v)s?u(null):c();else{let E=s?0:i,b=E*4,x=g.clippingState||null;l.value=x,x=u(M,d,b,h);for(let U=0;U!==b;++U)x[U]=t[U];g.clippingState=x,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(m,d,h,M){let C=m!==null?m.length:0,v=null;if(C!==0){if(v=l.value,M!==!0||v===null){let g=h+C*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,x=h;b!==C;++b,x+=4)o.copy(m[b]).applyMatrix4(E,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,v}}function Pd(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===qo||h===Yo)if(e.has(d)){let M=e.get(d).texture;return a(M,d.mapping)}else{let M=d.image;if(M&&M.height>0){let C=new ir(M.height);return C.fromEquirectangularTexture(n,d),e.set(d,C),d.addEventListener("dispose",c),a(C.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,M=h===qo||h===Yo,C=h===Rn||h===qn;if(M||C){let v=t.get(d),g=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new nr(n)),v=M?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{let E=d.image;return M&&E&&E.height>0||C&&E&&l(E)?(i===null&&(i=new nr(n)),v=M?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function a(d,h){return h===qo?d.mapping=Rn:h===Yo&&(d.mapping=qn),d}function l(d){let h=0,M=6;for(let C=0;C<M;C++)d[C]!==void 0&&h++;return h===M}function c(d){let h=d.target;h.removeEventListener("dispose",c);let M=e.get(h);M!==void 0&&(e.delete(h),M.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let M=t.get(h);M!==void 0&&(t.delete(h),M.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function Ld(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&An("WebGLRenderer: "+i+" extension not supported."),r}}}function Dd(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(M=>delete r[M]);function a(M){l(M.target)}function l(M){M.index!==null&&e.remove(M.index);for(let v in M.attributes)e.remove(M.attributes[v]);M.removeEventListener("dispose",a),delete r[M.id],o.unregister(M);let C=s.get(M);C&&(e.remove(C),s.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function c(M,C){return r[C.id]!==void 0||(C.addEventListener("dispose",a),r[C.id]=new WeakRef(C),o.register(C,C.id,C),t.memory.geometries++),C}function u(M){let C=M.attributes;for(let v in C)e.update(C[v],n.ARRAY_BUFFER)}function m(M){let C=M.index,v=M.attributes.position,g=0;if(v===void 0)return;let E=C!==null?C.array.length:v.array.length/3-1,b=v.count>=65535?Kr:Zr,x=new b(Math.ceil(E/3)*6,1),U=x.array;if(C!==null){let _=C.array;g=C.version;for(let T=0,q=0;T<E;T+=3){let z=_[T+0],L=_[T+1],fe=_[T+2];U[q++]=z,U[q++]=L,U[q++]=L,U[q++]=fe,U[q++]=fe,U[q++]=z}}else{g=v.version;for(let _=0,T=0;_<E;_+=3){let q=_+0,z=_+1,L=_+2;U[T++]=q,U[T++]=z,U[T++]=z,U[T++]=L,U[T++]=L,U[T++]=q}}x.version=g;let P=s.get(M);P&&e.remove(P),s.set(M,x)}function d(M){let C=s.get(M);if(C){let v=M.index;v!==null&&C.version<v.version&&m(M)}else m(M);return s.get(M)}function h(){for(let M in r){let C=r[M].deref();C!==void 0&&l(C)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function Id(n,e,t){let i;function r(m){i=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,d){n.drawElements(i,d,s,m*o),t.update(d,i,1)}function c(m,d,h){h!==0&&(n.drawElementsInstanced(i,d,s,m*o,h),t.update(d,i,h))}function u(m,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,m,0,h);let C=0;for(let v=0;v<h;v++)C+=d[v];t.update(C,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Nd(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Pt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}var fs=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};function Fd(n,e,t){let i=new WeakMap,r=new Ut;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==m){let q=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,C=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;h===!0&&(b=1),M===!0&&(b=2),C===!0&&(b=3);let x=a.attributes.position.count*b,U=1;x>e.maxTextureSize&&(U=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let P=new Float32Array(x*U*4*m),_=new fs(P,x,U,m);_.type=Pi,_.needsUpdate=!0;let T=b*4;for(let z=0;z<m;z++){let L=v[z],fe=g[z],ye=E[z],K=x*U*4*z;for(let Me=0;Me<L.count;Me++){let D=Me*T;h===!0&&(r.fromBufferAttribute(L,Me),P[K+D+0]=r.x,P[K+D+1]=r.y,P[K+D+2]=r.z,P[K+D+3]=0),M===!0&&(r.fromBufferAttribute(fe,Me),P[K+D+4]=r.x,P[K+D+5]=r.y,P[K+D+6]=r.z,P[K+D+7]=0),C===!0&&(r.fromBufferAttribute(ye,Me),P[K+D+8]=r.x,P[K+D+9]=r.y,P[K+D+10]=r.z,P[K+D+11]=ye.itemSize===4?r.w:1)}}d={count:m,texture:_,size:new De(x,U)},i.set(a,d),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let C=0;C<c.length;C++)h+=c[C];let M=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Ud(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,m=c.geometry,d=e.get(c,m);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Oa=class extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nn=class extends ti{constructor(e,t,i=bi,r,s,o,a=Qt,l=Qt,c,u=Xi,m=1){if(u!==Xi&&u!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Vm={[Ho]:"LINEAR_TONE_MAPPING",[ko]:"REINHARD_TONE_MAPPING",[Vo]:"CINEON_TONE_MAPPING",[ur]:"ACES_FILMIC_TONE_MAPPING",[hr]:"AGX_TONE_MAPPING",[Xo]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function Od(n,e,t,i,r,s){let o=new Di(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Gt;u.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let m=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(u,m),h=new as(-1,1,1,-1,0,1),M=null,C=null,v=!1,g,E=null,b=[],x=!1;this.setSize=function(U,P){o.setSize(U,P),a!==null&&a.setSize(U,P),l!==null&&l.setSize(U,P);for(let _=0;_<b.length;_++){let T=b[_];T.setSize&&T.setSize(U,P)}},this.setEffects=function(U){b=U,x=b.length>0&&b[0].isRenderPass===!0;let P=o.width,_=o.height;b.length>0&&a===null&&(a=new Di(P,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Di(P,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&b.some(q=>q.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new nn(P,_),s===!0&&(c.format=Ki,c.type=xn)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let q=0;q<b.length;q++){let z=b[q];z.setSize&&z.setSize(P,_),T&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(U,P){if(v||U.toneMapping===Zi&&b.length===0)return!1;if(E=P,P!==null){let _=P.width,T=P.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return x===!1&&U.setRenderTarget(o),g=U.toneMapping,U.toneMapping=Zi,!0},this.hasRenderPass=function(){return x},this.end=function(U,P){U.toneMapping=g,v=!0;let _=o,T=a;for(let q=0;q<b.length;q++){let z=b[q];z.enabled!==!1&&(z.render(U,T,_,P),z.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(M!==U.outputColorSpace||C!==U.toneMapping){M=U.outputColorSpace,C=U.toneMapping,m.defines={},Rt.getTransfer(M)===Nt&&(m.defines.SRGB_TRANSFER="");let q=Vm[C];q&&(m.defines[q]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=_.texture,U.setRenderTarget(E),U.render(d,h),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var Ba=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ds=class extends nn{constructor(e,t=bi,i=Rn,r,s,o=Qt,a=Qt,l,c=Xi){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Wd=new ti,Xd=new nn(1,1),qd=new ds(1),Yd=new fs,Zd=new Ba,Kd=new us,Bd=[],zd=[],Gd=new Float32Array(16),Hd=new Float32Array(9),kd=new Float32Array(4);function ps(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Bd[r];if(s===void 0&&(s=new Float32Array(r),Bd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Si(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function za(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mi(t,e))return;n.uniform2fv(this.addr,e),Si(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mi(t,e))return;n.uniform3fv(this.addr,e),Si(t,e)}}function Ym(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mi(t,e))return;n.uniform4fv(this.addr,e),Si(t,e)}}function Zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Si(t,e)}else{if(Mi(t,i))return;kd.set(i),n.uniformMatrix2fv(this.addr,!1,kd),Si(t,i)}}function Km(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Si(t,e)}else{if(Mi(t,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),Si(t,i)}}function Jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Si(t,e)}else{if(Mi(t,i))return;Gd.set(i),n.uniformMatrix4fv(this.addr,!1,Gd),Si(t,i)}}function Qm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mi(t,e))return;n.uniform2iv(this.addr,e),Si(t,e)}}function jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mi(t,e))return;n.uniform3iv(this.addr,e),Si(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mi(t,e))return;n.uniform4iv(this.addr,e),Si(t,e)}}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mi(t,e))return;n.uniform2uiv(this.addr,e),Si(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mi(t,e))return;n.uniform3uiv(this.addr,e),Si(t,e)}}function r0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mi(t,e))return;n.uniform4uiv(this.addr,e),Si(t,e)}}function Ga(n){return n.version===0&&(n.compareFunction=sa,n.needsUpdate=!0),n}function s0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ga(Xd):s=Wd,t.setTexture2D(e||s,r)}function o0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Zd,r)}function a0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ga(qd):s=Kd,t.setTextureCube(e||s,r)}function l0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Yd,r)}function c0(n){switch(n){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return $m;case 35668:case 35672:return jm;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return i0;case 36295:return n0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return l0}}function u0(n,e){n.uniform1fv(this.addr,e)}function h0(n,e){let t=ps(e,this.size,2);n.uniform2fv(this.addr,t)}function f0(n,e){let t=ps(e,this.size,3);n.uniform3fv(this.addr,t)}function d0(n,e){let t=ps(e,this.size,4);n.uniform4fv(this.addr,t)}function p0(n,e){let t=ps(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m0(n,e){let t=ps(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g0(n,e){let t=ps(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x0(n,e){n.uniform1iv(this.addr,e)}function _0(n,e){n.uniform2iv(this.addr,e)}function v0(n,e){n.uniform3iv(this.addr,e)}function M0(n,e){n.uniform4iv(this.addr,e)}function S0(n,e){n.uniform1uiv(this.addr,e)}function y0(n,e){n.uniform2uiv(this.addr,e)}function E0(n,e){n.uniform3uiv(this.addr,e)}function b0(n,e){n.uniform4uiv(this.addr,e)}function T0(n,e,t){let i=this.cache,r=e.length,s=za(t,r);Mi(i,s)||(n.uniform1iv(this.addr,s),Si(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ga(Xd):o=Wd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function w0(n,e,t){let i=this.cache,r=e.length,s=za(t,r);Mi(i,s)||(n.uniform1iv(this.addr,s),Si(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Zd,s[o])}function R0(n,e,t){let i=this.cache,r=e.length,s=za(t,r);Mi(i,s)||(n.uniform1iv(this.addr,s),Si(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ga(qd):o=Kd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function A0(n,e,t){let i=this.cache,r=e.length,s=za(t,r);Mi(i,s)||(n.uniform1iv(this.addr,s),Si(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Yd,s[o])}function C0(n){switch(n){case 5126:return u0;case 35664:return h0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return x0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return y0;case 36295:return E0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return A0}}var Wl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},Xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C0(t.type)}},ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Vd(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,t){let i=n.name,r=i.length;for(Vl.lastIndex=0;;){let s=Vl.exec(i),o=Vl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Vd(t,c===void 0?new Wl(a,n,e):new Xl(a,n,e));break}else{let m=t.map[a];m===void 0&&(m=new ql(a),Vd(t,m)),t=m}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);P0(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Yl(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L0=37297,D0=0;function I0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Jd=new ht;function N0(n){Rt._getMatrix(Jd,Rt.workingColorSpace,n);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(n)){case mr:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+I0(n.getShaderSource(e),a)}else return s}function F0(n,e){let t=N0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U0={[Ho]:"Linear",[ko]:"Reinhard",[Vo]:"Cineon",[ur]:"ACESFilmic",[hr]:"AgX",[Xo]:"Neutral",[Wo]:"Custom"};function O0(n,e){let t=U0[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new V;function B0(){Rt.getLuminanceCoefficients(Ha);let n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function G0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function H0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function To(n){return n!==""}function $d(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(k0,V0)}function V0(n,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zl(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(W0,X0)}function X0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var q0={[Dr]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Y0(n){return q0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z0={[qn]:"ENVMAP_MODE_REFRACTION"};function K0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J0={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[Xc]:"ENVMAP_BLENDING_ADD"};function Q0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":J0[n.combine]||"ENVMAP_BLENDING_NONE"}function ip(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Y0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=K0(t),m=Q0(t),d=z0(t),h=G0(s),M=r.createProgram(),C,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(To).join(`
`),C.length>0&&(C+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(To).join(`
`),v.length>0&&(v+=`
`)):(C=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),v=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?At.tonemapping_pars_fragment:"",t.toneMapping!==Zi?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,F0("linearToOutputTexel",t.outputColorSpace),B0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=Zl(o),o=$d(o,t),o=jd(o,t),a=Zl(a),a=$d(a,t),a=jd(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,C=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,v=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=g+C+o,b=g+v+a,x=Yl(r,r.VERTEX_SHADER,E),U=Yl(r,r.FRAGMENT_SHADER,b);r.attachShader(M,x),r.attachShader(M,U),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function P(z){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(M)||"",fe=r.getShaderInfoLog(x)||"",ye=r.getShaderInfoLog(U)||"",K=L.trim(),Me=fe.trim(),D=ye.trim(),B=!0,Y=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,x,U);else{let Z=Qd(r,x,"vertex"),ne=Qd(r,U,"fragment");Pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+K+`
`+Z+`
`+ne)}else K!==""?ct("WebGLProgram: Program Info Log:",K):(Me===""||D==="")&&(Y=!1);Y&&(z.diagnostics={runnable:B,programLog:K,vertexShader:{log:Me,prefix:C},fragmentShader:{log:D,prefix:v}})}r.deleteShader(x),r.deleteShader(U),_=new rr(r,M),T=H0(r,M)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=r.getProgramParameter(M,L0)),q},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D0++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=x,this.fragmentShader=U,this}var $0=0,ka=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kl(e),t.set(e,i)),i}},Kl=class{constructor(e){this.id=$0++,this.code=e,this.usedTimes=0}};function j0(n){return n===Ji||n===fr||n===dr}function np(n,e,t,i,r,s){let o=new Qr,a=new ka,l=new Set,c=[],u=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function M(_,T,q,z,L,fe){let ye=z.fog,K=L.geometry,Me=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?z.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||Me,D),Y=d[_.type],Z=i.precision;_.precision!==null&&(Z=i.getMaxPrecision(_.precision),Z!==_.precision&&ct("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let ne=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,oe=ne!==void 0?ne.length:0,Te=0;K.morphAttributes.position!==void 0&&(Te=1),K.morphAttributes.normal!==void 0&&(Te=2),K.morphAttributes.color!==void 0&&(Te=3);let he,ie,Ee,Pe;if(Y){let Re=fn[Y];he=Re.vertexShader,ie=Re.fragmentShader}else{he=_.vertexShader,ie=_.fragmentShader;let Re=a.getVertexShaderStage(_),st=a.getFragmentShaderStage(_);a.update(_,Re,st),Ee=Re.id,Pe=st.id}let Ge=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),Ye=L.isInstancedMesh===!0,$e=L.isBatchedMesh===!0,Fe=!!_.map,qe=!!_.matcap,pt=!!B,Se=pt&&B.isPMREMTexture===!0,Ue=!!_.aoMap,Oe=!!_.lightMap,Ze=!!_.bumpMap&&_.wireframe===!1,Ve=!!_.normalMap,ft=!!_.displacementMap,rt=!!_.emissiveMap,bt=!!_.metalnessMap,Mt=!!_.roughnessMap,St=_.anisotropy>0,j=_.clearcoat>0,Zt=_.diffuseRoughness>0,I=_.dispersion>0,p=_.retroreflectivity>0,A=_.iridescence>0,W=_.sheen>0,H=_.transmission>0,G=St&&!!_.anisotropyMap,S=j&&!!_.clearcoatMap,f=j&&!!_.clearcoatNormalMap,N=j&&!!_.clearcoatRoughnessMap,se=Zt&&!!_.diffuseRoughnessMap,ee=A&&!!_.iridescenceMap,le=A&&!!_.iridescenceThicknessMap,ae=W&&!!_.sheenColorMap,k=W&&!!_.sheenRoughnessMap,J=!!_.specularMap,me=!!_.specularColorMap,w=!!_.specularIntensityMap,F=H&&!!_.transmissionMap,$=H&&!!_.thicknessMap,ue=!!_.gradientMap,ce=!!_.alphaMap,_e=_.alphaTest>0,Ce=!!_.alphaHash,Be=!!_.extensions,pe=Zi;_.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Ie=Se?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,He={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:ie,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:$e,batchingColor:$e&&L._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&L.instanceColor!==null,instancingMorph:Ye&&L.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:qe,envMap:pt,envMapMode:pt&&B.mapping,envMapPMREM:Se,envMapMaxLod:Se?Ie.length-1:null,envMapSize:Se?Ie[0].width:null,aoMap:Ue,lightMap:Oe,bumpMap:Ze,normalMap:Ve,displacementMap:ft,emissiveMap:rt,normalMapObjectSpace:Ve&&_.normalMapType===Zc,normalMapTangentSpace:Ve&&_.normalMapType===go,packedNormalMap:Ve&&_.normalMapType===go&&j0(_.normalMap.format),metalnessMap:bt,roughnessMap:Mt,anisotropy:St,anisotropyMap:G,clearcoat:j,clearcoatMap:S,clearcoatNormalMap:f,clearcoatRoughnessMap:N,diffuseRoughness:Zt,diffuseRoughnessMap:se,dispersion:I,retroreflection:p,iridescence:A,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:W,sheenColorMap:ae,sheenRoughnessMap:k,specularMap:J,specularColorMap:me,specularIntensityMap:w,transmission:H,transmissionMap:F,thicknessMap:$,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Vn&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:Ce,combine:_.combine,mapUv:Fe&&h(_.map.channel),aoMapUv:Ue&&h(_.aoMap.channel),lightMapUv:Oe&&h(_.lightMap.channel),bumpMapUv:Ze&&h(_.bumpMap.channel),normalMapUv:Ve&&h(_.normalMap.channel),displacementMapUv:ft&&h(_.displacementMap.channel),emissiveMapUv:rt&&h(_.emissiveMap.channel),metalnessMapUv:bt&&h(_.metalnessMap.channel),roughnessMapUv:Mt&&h(_.roughnessMap.channel),anisotropyMapUv:G&&h(_.anisotropyMap.channel),clearcoatMapUv:S&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:f&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:k&&h(_.sheenRoughnessMap.channel),specularMapUv:J&&h(_.specularMap.channel),specularColorMapUv:me&&h(_.specularColorMap.channel),specularIntensityMapUv:w&&h(_.specularIntensityMap.channel),transmissionMapUv:F&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:ce&&h(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ve||St),vertexNormals:!!K.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!K.attributes.uv&&(Fe||ce),fog:!!ye,useFog:_.fog===!0,fogExp2:!!ye&&ye.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||K.attributes.normal===void 0&&Ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Le,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:fe.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&Rt.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:rt&&_.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ai,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function C(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let q in _.defines)T.push(q),T.push(_.defines[q]);return _.isRawShaderMaterial===!1&&(v(T,_),g(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function v(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function E(_){let T=d[_.type],q;if(T){let z=fn[T];q=Iu.clone(z.uniforms)}else q=_.uniforms;return q}function b(_,T){let q=u.get(T);return q!==void 0?++q.usedTimes:(q=new ip(n,T,_,r),c.push(q),u.set(T,q)),q}function x(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function U(_){a.remove(_)}function P(){a.dispose()}return{getParameters:M,getProgramCacheKey:C,getUniforms:E,acquireProgram:b,releaseProgram:x,releaseShaderCache:U,programs:c,dispose:P}}function rp(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function eg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function op(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,M,C,v,g){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:h,material:M,materialVariant:o(d),groupOrder:C,renderOrder:d.renderOrder,z:v,group:g},n[e]=E):(E.id=d.id,E.object=d,E.geometry=h,E.material=M,E.materialVariant=o(d),E.groupOrder=C,E.renderOrder=d.renderOrder,E.z=v,E.group=g),e++,E}function l(d,h,M,C,v,g,E){E.reversedDepth===!0&&(v=-v);let b=a(d,h,M,C,v,g);M.transmission>0?i.push(b):M.transparent===!0?r.push(b):t.push(b)}function c(d,h,M,C,v,g){let E=a(d,h,M,C,v,g);M.transmission>0?i.unshift(E):M.transparent===!0?r.unshift(E):t.unshift(E)}function u(d,h){t.length>1&&t.sort(d||eg),i.length>1&&i.sort(h||sp),r.length>1&&r.sort(h||sp)}function m(){for(let d=e,h=n.length;d<h;d++){let M=n[d];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:m,sort:u}}function ap(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new op,n.set(i,[o])):r>=s.length?(o=new op,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new tt};break;case"SpotLight":t={position:new V,direction:new V,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ng=0;function rg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lp(n){let e=new tg,t=ig(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let r=new V,s=new Lt,o=new Lt;function a(c){let u=0,m=0,d=0;for(let fe=0;fe<9;fe++)i.probe[fe].set(0,0,0);let h=0,M=0,C=0,v=0,g=0,E=0,b=0,x=0,U=0,P=0,_=0,T=0,q=0,z=0;c.sort(rg);for(let fe=0,ye=c.length;fe<ye;fe++){let K=c[fe],Me=K.color,D=K.intensity,B=K.distance,Y=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===Ji?Y=K.shadow.map.texture:Y=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)u+=Me.r*D,m+=Me.g*D,d+=Me.b*D;else if(K.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(K.sh.coefficients[Z],D);z++}else if(K.isSunLight){let Z=e.get(K);if(Z.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let ne=K.shadow,oe=t.get(K);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[M]=oe,i.sunShadowMap[M]=Y;let Te=ne.getViewportCount();for(let he=0;he<Te;he++)i.sunShadowMatrix[C+he]=ne.getMatrix(he),i.sunShadowCascade[C+he]=ne._cascadeData[he];C+=Te,M++}i.sun[h]=Z,h++}else if(K.isDirectionalLight){let Z=e.get(K);if(Z.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let ne=K.shadow,oe=t.get(K);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize=ne.mapSize,i.directionalShadow[v]=oe,i.directionalShadowMap[v]=Y,i.directionalShadowMatrix[v]=K.shadow.matrix,U++}i.directional[v]=Z,v++}else if(K.isSpotLight){let Z=e.get(K);Z.position.setFromMatrixPosition(K.matrixWorld),Z.color.copy(Me).multiplyScalar(D),Z.distance=B,Z.coneCos=Math.cos(K.angle),Z.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),Z.decay=K.decay,i.spot[E]=Z;let ne=K.shadow;if(K.map&&(i.spotLightMap[T]=K.map,T++,ne.updateMatrices(K),K.castShadow&&q++),i.spotLightMatrix[E]=ne.matrix,K.castShadow){let oe=t.get(K);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize=ne.mapSize,i.spotShadow[E]=oe,i.spotShadowMap[E]=Y,_++}E++}else if(K.isRectAreaLight){let Z=e.get(K);Z.color.copy(Me).multiplyScalar(D),Z.halfWidth.set(K.width*.5,0,0),Z.halfHeight.set(0,K.height*.5,0),i.rectArea[b]=Z,b++}else if(K.isPointLight){let Z=e.get(K);if(Z.color.copy(K.color).multiplyScalar(K.intensity),Z.distance=K.distance,Z.decay=K.decay,K.castShadow){let ne=K.shadow,oe=t.get(K);oe.shadowIntensity=ne.intensity,oe.shadowBias=ne.bias,oe.shadowNormalBias=ne.normalBias,oe.shadowRadius=ne.radius,oe.shadowMapSize=ne.mapSize,oe.shadowCameraNear=ne.camera.near,oe.shadowCameraFar=ne.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=K.shadow.matrix,P++}i.point[g]=Z,g++}else if(K.isHemisphereLight){let Z=e.get(K);Z.skyColor.copy(K.color).multiplyScalar(D),Z.groundColor.copy(K.groundColor).multiplyScalar(D),i.hemi[x]=Z,x++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qe.LTC_FLOAT_1,i.rectAreaLTC2=Qe.LTC_FLOAT_2):(i.rectAreaLTC1=Qe.LTC_HALF_1,i.rectAreaLTC2=Qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=m,i.ambient[2]=d;let L=i.hash;(L.sunLength!==h||L.directionalLength!==v||L.pointLength!==g||L.spotLength!==E||L.rectAreaLength!==b||L.hemiLength!==x||L.numSunShadows!==M||L.numDirectionalShadows!==U||L.numPointShadows!==P||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==z)&&(i.sun.length=h,i.directional.length=v,i.spot.length=E,i.rectArea.length=b,i.point.length=g,i.hemi.length=x,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.directionalShadowMatrix.length=U,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-q,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=z,L.sunLength=h,L.directionalLength=v,L.pointLength=g,L.spotLength=E,L.rectAreaLength=b,L.hemiLength=x,L.numSunShadows=M,L.numDirectionalShadows=U,L.numPointShadows=P,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=z,i.version=ng++)}function l(c,u){let m=0,d=0,h=0,M=0,C=0,v=0,g=u.matrixWorldInverse;for(let E=0,b=c.length;E<b;E++){let x=c[E];if(x.isSunLight){let U=i.sun[m];U.direction.setFromMatrixPosition(x.matrixWorld),U.direction.transformDirection(g),m++}else if(x.isDirectionalLight){let U=i.directional[d];U.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(g),d++}else if(x.isSpotLight){let U=i.spot[M];U.position.setFromMatrixPosition(x.matrixWorld),U.position.applyMatrix4(g),U.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(g),M++}else if(x.isRectAreaLight){let U=i.rectArea[C];U.position.setFromMatrixPosition(x.matrixWorld),U.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),U.halfWidth.set(x.width*.5,0,0),U.halfHeight.set(0,x.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),C++}else if(x.isPointLight){let U=i.point[h];U.position.setFromMatrixPosition(x.matrixWorld),U.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){let U=i.hemi[v];U.direction.setFromMatrixPosition(x.matrixWorld),U.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function cp(n){let e=new lp(n),t=[],i=[],r=[];function s(m){u.camera=m,t.length=0,i.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):t.push(m)}function a(m){i.push(m)}function l(){e.setup(t),r.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function up(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new cp(n),e.set(r,[a])):s>=o.length?(a=new cp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Va=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Wa=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var hp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,fp=`
uniform sampler2D shadow_pass;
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

}
`;var og=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ag=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],dp=new Lt,wo=new V,Jl=new V;function pp(n,e,t){let i=new yn,r=new De,s=new De,o=new Ut,a=new Va,l=new Wa,c={},u=t.maxTextureSize,m={[rn]:qt,[qt]:rn,[ai]:ai},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:hp,fragmentShader:fp}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let M=new Gt;M.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new ve(M,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(P,_,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||P.length===0)return;this.type===Tc&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let q=n.getRenderTarget(),z=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),fe=n.state;fe.setBlending(wn),fe.buffers.depth.getReversed()===!0?fe.buffers.color.setClear(0,0,0,0):fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);let ye=g!==this.type;ye&&_.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Me=>Me.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Me=P.length;K<Me;K++){let D=P[K],B=D.shadow;if(B===void 0){ct("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Y=B.getFrameExtents();r.multiply(Y),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,B.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Z,B.map===null||ye===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===cr){if(D.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Di(r.x,r.y,{format:Ji,type:Ti,minFilter:ei,magFilter:ei,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new nn(r.x,r.y,Pi),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=Xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt}else D.isPointLight?(B.map=new ir(r.x),B.map.depthTexture=new ds(r.x,bi)):(B.map=new Di(r.x,r.y),B.map.depthTexture=new nn(r.x,r.y,bi)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=Xi,this.type===Dr?(B.map.depthTexture.compareFunction=Z?ra:na,B.map.depthTexture.minFilter=ei,B.map.depthTexture.magFilter=ei):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let ne=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();D.isPointLight!==!0&&B.updateMatrices(D,T);let oe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let Te=0;Te<ne;Te++){let he=B.getCamera(Te);if(D.isPointLight){let ie=B.camera,Ee=B.matrix,Pe=D.distance||ie.far;Pe!==ie.far&&(ie.far=Pe,ie.updateProjectionMatrix()),wo.setFromMatrixPosition(D.matrixWorld),ie.position.copy(wo),Jl.copy(ie.position),Jl.add(og[Te]),ie.up.copy(ag[Te]),ie.lookAt(Jl),ie.updateMatrixWorld(),Ee.makeTranslation(-wo.x,-wo.y,-wo.z),dp.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),B._frustum.setFromProjectionMatrix(dp,ie.coordinateSystem,ie.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(B.map),n.clear());let ie=B.getViewport(Te);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),fe.viewport(o)}i=B.getFrustum(Te),x(_,T,he,D,oe,this.type)}B.isPointLightShadow!==!0&&this.type===cr&&E(B,T),B.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(q,z,L)};function E(P,_){let T=e.update(C);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,h.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),P.mapPass===null?P.mapPass=new Di(r.x,r.y,{format:Ji,type:Ti}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,C,null),h.uniforms.shadow_pass.value=P.mapPass.texture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(_,null,T,h,C,null)}function b(P,_,T,q){let z=null,L=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)z=L;else if(z=T.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let fe=z.uuid,ye=_.uuid,K=c[fe];K===void 0&&(K={},c[fe]=K);let Me=K[ye];Me===void 0&&(Me=z.clone(),K[ye]=Me,_.addEventListener("dispose",U)),z=Me}if(z.visible=_.visible,z.wireframe=_.wireframe,q===cr?z.side=_.shadowSide!==null?_.shadowSide:_.side:z.side=_.shadowSide!==null?_.shadowSide:m[_.side],z.alphaMap=_.alphaMap,z.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,z.map=_.map,z.clipShadows=_.clipShadows,z.clippingPlanes=_.clippingPlanes,z.clipIntersection=_.clipIntersection,z.displacementMap=_.displacementMap,z.displacementScale=_.displacementScale,z.displacementBias=_.displacementBias,z.wireframeLinewidth=_.wireframeLinewidth,z.linewidth=_.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let fe=n.properties.get(z);fe.light=T}return z}function x(P,_,T,q,z,L){if(P.visible===!1)return;if(P.layers.test(z)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&L===cr)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);let K=e.update(P),Me=P.material;if(Array.isArray(Me)){let D=K.groups;for(let B=0,Y=D.length;B<Y;B++){let Z=D[B],ne=Me[Z.materialIndex];if(ne&&ne.visible){let oe=b(P,ne,q,L);P.onBeforeShadow(n,P,_,T,K,oe,Z),n.renderBufferDirect(T,null,K,oe,P,Z),P.onAfterShadow(n,P,_,T,K,oe,Z)}}}else if(Me.visible){let D=b(P,Me,q,L);P.onBeforeShadow(n,P,_,T,K,D,null),n.renderBufferDirect(T,null,K,D,P,null),P.onAfterShadow(n,P,_,T,K,D,null)}}let ye=P.children;for(let K=0,Me=ye.length;K<Me;K++)x(ye[K],_,T,q,z,L)}function U(P){P.target.removeEventListener("dispose",U);for(let T in c){let q=c[T],z=P.target.uuid;z in q&&(q[z].dispose(),delete q[z])}}}function mp(n,e){function t(){let w=!1,F=new Ut,$=null,ue=new Ut(0,0,0,0);return{setMask:function(ce){$!==ce&&!w&&(n.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){w=ce},setClear:function(ce,_e,Ce,Be,pe){pe===!0&&(ce*=Be,_e*=Be,Ce*=Be),F.set(ce,_e,Ce,Be),ue.equals(F)===!1&&(n.clearColor(ce,_e,Ce,Be),ue.copy(F))},reset:function(){w=!1,$=null,ue.set(-1,0,0,0)}}}function i(){let w=!1,F=!1,$=null,ue=null,ce=null;return{setReversed:function(_e){if(F!==_e){let Ce=e.get("EXT_clip_control");_e?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),F=_e;let Be=ce;ce=null,this.setClear(Be)}},getReversed:function(){return F},setTest:function(_e){_e?Le(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(_e){$!==_e&&!w&&(n.depthMask(_e),$=_e)},setFunc:function(_e){if(F&&(_e=au[_e]),ue!==_e){switch(_e){case Ps:n.depthFunc(n.NEVER);break;case Ls:n.depthFunc(n.ALWAYS);break;case Ds:n.depthFunc(n.LESS);break;case Xn:n.depthFunc(n.LEQUAL);break;case Is:n.depthFunc(n.EQUAL);break;case Ns:n.depthFunc(n.GEQUAL);break;case Fs:n.depthFunc(n.GREATER);break;case Us:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=_e}},setLocked:function(_e){w=_e},setClear:function(_e){ce!==_e&&(ce=_e,F&&(_e=1-_e),n.clearDepth(_e))},reset:function(){w=!1,$=null,ue=null,ce=null,F=!1}}}function r(){let w=!1,F=null,$=null,ue=null,ce=null,_e=null,Ce=null,Be=null,pe=null;return{setTest:function(Ie){w||(Ie?Le(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Ie){F!==Ie&&!w&&(n.stencilMask(Ie),F=Ie)},setFunc:function(Ie,He,Re){($!==Ie||ue!==He||ce!==Re)&&(n.stencilFunc(Ie,He,Re),$=Ie,ue=He,ce=Re)},setOp:function(Ie,He,Re){(_e!==Ie||Ce!==He||Be!==Re)&&(n.stencilOp(Ie,He,Re),_e=Ie,Ce=He,Be=Re)},setLocked:function(Ie){w=Ie},setClear:function(Ie){pe!==Ie&&(n.clearStencil(Ie),pe=Ie)},reset:function(){w=!1,F=null,$=null,ue=null,ce=null,_e=null,Ce=null,Be=null,pe=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},m={},d={},h=new WeakMap,M=[],C=null,v=!1,g=null,E=null,b=null,x=null,U=null,P=null,_=null,T=new tt(0,0,0),q=0,z=!1,L=null,fe=null,ye=null,K=null,Me=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=Y>=1):Z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=Y>=2);let ne=null,oe={},Te=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),ie=new Ut().fromArray(Te),Ee=new Ut().fromArray(he);function Pe(w,F,$,ue){let ce=new Uint8Array(4),_e=n.createTexture();n.bindTexture(w,_e),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<$;Ce++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(F+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return _e}let Ge={};Ge[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Le(n.DEPTH_TEST),o.setFunc(Xn),Ze(!1),Ve(gl),Le(n.CULL_FACE),Ue(wn);function Le(w){u[w]!==!0&&(n.enable(w),u[w]=!0)}function Ye(w){u[w]!==!1&&(n.disable(w),u[w]=!1)}function $e(w,F){return d[w]!==F?(n.bindFramebuffer(w,F),d[w]=F,w===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=F),w===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=F),!0):!1}function Fe(w,F){let $=M,ue=!1;if(w){$=h.get(F),$===void 0&&($=[],h.set(F,$));let ce=w.textures;if($.length!==ce.length||$[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ce=ce.length;_e<Ce;_e++)$[_e]=n.COLOR_ATTACHMENT0+_e;$.length=ce.length,ue=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ue=!0);ue&&n.drawBuffers($)}function qe(w){return C!==w?(n.useProgram(w),C=w,!0):!1}let pt={[Wn]:n.FUNC_ADD,[Rc]:n.FUNC_SUBTRACT,[Ac]:n.FUNC_REVERSE_SUBTRACT};pt[Cc]=n.MIN,pt[Pc]=n.MAX;let Se={[Lc]:n.ZERO,[Dc]:n.ONE,[Ic]:n.SRC_COLOR,[Bo]:n.SRC_ALPHA,[zc]:n.SRC_ALPHA_SATURATE,[Oc]:n.DST_COLOR,[Fc]:n.DST_ALPHA,[Nc]:n.ONE_MINUS_SRC_COLOR,[zo]:n.ONE_MINUS_SRC_ALPHA,[Bc]:n.ONE_MINUS_DST_COLOR,[Uc]:n.ONE_MINUS_DST_ALPHA,[Gc]:n.CONSTANT_COLOR,[Hc]:n.ONE_MINUS_CONSTANT_COLOR,[kc]:n.CONSTANT_ALPHA,[Vc]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(w,F,$,ue,ce,_e,Ce,Be,pe,Ie){if(w===wn){v===!0&&(Ye(n.BLEND),v=!1);return}if(v===!1&&(Le(n.BLEND),v=!0),w!==wc){if(w!==g||Ie!==z){if((E!==Wn||U!==Wn)&&(n.blendEquation(n.FUNC_ADD),E=Wn,U=Wn),Ie)switch(w){case Vn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case _l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pt("WebGLState: Invalid blending: ",w);break}else switch(w){case Vn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _l:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",w);break}b=null,x=null,P=null,_=null,T.set(0,0,0),q=0,g=w,z=Ie}return}ce=ce||F,_e=_e||$,Ce=Ce||ue,(F!==E||ce!==U)&&(n.blendEquationSeparate(pt[F],pt[ce]),E=F,U=ce),($!==b||ue!==x||_e!==P||Ce!==_)&&(n.blendFuncSeparate(Se[$],Se[ue],Se[_e],Se[Ce]),b=$,x=ue,P=_e,_=Ce),(Be.equals(T)===!1||pe!==q)&&(n.blendColor(Be.r,Be.g,Be.b,pe),T.copy(Be),q=pe),g=w,z=!1}function Oe(w,F){w.side===ai?Ye(n.CULL_FACE):Le(n.CULL_FACE);let $=w.side===qt;F&&($=!$),Ze($),w.blending===Vn&&w.transparent===!1?Ue(wn):Ue(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),s.setMask(w.colorWrite);let ue=w.stencilWrite;a.setTest(ue),ue&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),rt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Le(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(w){L!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),L=w)}function Ve(w){w!==Ec?(Le(n.CULL_FACE),w!==fe&&(w===gl?n.cullFace(n.BACK):w===bc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),fe=w}function ft(w){w!==ye&&(B&&n.lineWidth(w),ye=w)}function rt(w,F,$){w?(Le(n.POLYGON_OFFSET_FILL),(K!==F||Me!==$)&&(K=F,Me=$,o.getReversed()&&(F=-F,$=-$),n.polygonOffset(F,$))):Ye(n.POLYGON_OFFSET_FILL)}function bt(w){w?Le(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function Mt(w){w===void 0&&(w=n.TEXTURE0+D-1),ne!==w&&(n.activeTexture(w),ne=w)}function St(w,F,$){$===void 0&&(ne===null?$=n.TEXTURE0+D-1:$=ne);let ue=oe[$];ue===void 0&&(ue={type:void 0,texture:void 0},oe[$]=ue),(ue.type!==w||ue.texture!==F)&&(ne!==$&&(n.activeTexture($),ne=$),n.bindTexture(w,F||Ge[w]),ue.type=w,ue.texture=F)}function j(){let w=oe[ne];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Zt(){try{n.compressedTexImage2D(...arguments)}catch(w){Pt("WebGLState:",w)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(w){Pt("WebGLState:",w)}}function p(){try{n.texSubImage2D(...arguments)}catch(w){Pt("WebGLState:",w)}}function A(){try{n.texSubImage3D(...arguments)}catch(w){Pt("WebGLState:",w)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(w){Pt("WebGLState:",w)}}function H(){try{n.compressedTexSubImage3D(...arguments)}catch(w){Pt("WebGLState:",w)}}function G(){try{n.texStorage2D(...arguments)}catch(w){Pt("WebGLState:",w)}}function S(){try{n.texStorage3D(...arguments)}catch(w){Pt("WebGLState:",w)}}function f(){try{n.texImage2D(...arguments)}catch(w){Pt("WebGLState:",w)}}function N(){try{n.texImage3D(...arguments)}catch(w){Pt("WebGLState:",w)}}function se(w){return m[w]!==void 0?m[w]:n.getParameter(w)}function ee(w,F){m[w]!==F&&(n.pixelStorei(w,F),m[w]=F)}function le(w){ie.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ie.copy(w))}function ae(w){Ee.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),Ee.copy(w))}function k(w,F){let $=c.get(F);$===void 0&&($=new WeakMap,c.set(F,$));let ue=$.get(w);ue===void 0&&(ue=n.getUniformBlockIndex(F,w.name),n.uniformBlockBinding(F,ue,ue),$.set(w,ue))}function J(w,F,$){let ce=c.get(F).get(w);l[ce]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,$),l[ce]=$)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},m={},ne=null,oe={},d={},l={},h=new WeakMap,M=[],C=null,v=!1,g=null,E=null,b=null,x=null,U=null,P=null,_=null,T=new tt(0,0,0),q=0,z=!1,L=null,fe=null,ye=null,K=null,Me=null,ie.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Le,disable:Ye,bindFramebuffer:$e,drawBuffers:Fe,useProgram:qe,setBlending:Ue,setMaterial:Oe,setFlipSided:Ze,setCullFace:Ve,setLineWidth:ft,setPolygonOffset:rt,setScissorTest:bt,activeTexture:Mt,bindTexture:St,unbindTexture:j,compressedTexImage2D:Zt,compressedTexImage3D:I,texImage2D:f,texImage3D:N,pixelStorei:ee,getParameter:se,updateUBOMapping:k,uniformBlockBinding:J,texStorage2D:G,texStorage3D:S,texSubImage2D:p,texSubImage3D:A,compressedTexSubImage2D:W,compressedTexSubImage3D:H,scissor:le,viewport:ae,reset:me}}function Ql(n,e,t,i){let r=lg(i);switch(t){case jo:return n*e;case ta:return n*e/r.components*r.byteLength;case Ur:return n*e/r.components*r.byteLength;case Ji:return n*e*2/r.components*r.byteLength;case Or:return n*e*2/r.components*r.byteLength;case ea:return n*e*3/r.components*r.byteLength;case Ui:return n*e*4/r.components*r.byteLength;case Br:return n*e*4/r.components*r.byteLength;case zr:case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gs:case ks:return Math.max(n,16)*Math.max(e,8)/4;case zs:case Hs:return Math.max(n,8)*Math.max(e,8)/2;case Vs:case Ws:case qs:case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xs:case fr:case Zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ks:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Js:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qs:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $s:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case js:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case co:case uo:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fo:case po:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dr:case mo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lg(n){switch(n){case hi:case Ko:return{byteLength:1,components:1};case Nn:case Jo:case Ti:return{byteLength:2,components:1};case Nr:case Fr:return{byteLength:2,components:4};case bi:case Ir:case Pi:return{byteLength:4,components:1};case Qo:case $o:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}function gp(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,m=new Set,d,h=new WeakMap,M=new Set,C=new FinalizationRegistry(S=>M.delete(S)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,f){return v?new OffscreenCanvas(S,f):Wr("canvas")}function E(S,f,N){let se=1,ee=G(S);if((ee.width>N||ee.height>N)&&(se=N/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let le=Math.floor(se*ee.width),ae=Math.floor(se*ee.height);d===void 0&&(d=g(le,ae));let k=f?g(le,ae):d;return k.width=le,k.height=ae,k.getContext("2d").drawImage(S,0,0,le,ae),ct("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+ae+")."),k}else return"data"in S&&ct("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function b(S){return S.generateMipmaps}function x(S){n.generateMipmap(S)}function U(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(S,f,N,se,ee,le=!1){if(S!==null){if(n[S]!==void 0)return n[S];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ae;se&&(ae=e.get("EXT_texture_norm16"),ae||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=f;if(f===n.RED&&(N===n.FLOAT&&(k=n.R32F),N===n.HALF_FLOAT&&(k=n.R16F),N===n.UNSIGNED_BYTE&&(k=n.R8),N===n.UNSIGNED_SHORT&&ae&&(k=ae.R16_EXT),N===n.SHORT&&ae&&(k=ae.R16_SNORM_EXT)),f===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(k=n.R8UI),N===n.UNSIGNED_SHORT&&(k=n.R16UI),N===n.UNSIGNED_INT&&(k=n.R32UI),N===n.BYTE&&(k=n.R8I),N===n.SHORT&&(k=n.R16I),N===n.INT&&(k=n.R32I)),f===n.RG&&(N===n.FLOAT&&(k=n.RG32F),N===n.HALF_FLOAT&&(k=n.RG16F),N===n.UNSIGNED_BYTE&&(k=n.RG8),N===n.UNSIGNED_SHORT&&ae&&(k=ae.RG16_EXT),N===n.SHORT&&ae&&(k=ae.RG16_SNORM_EXT)),f===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(k=n.RG8UI),N===n.UNSIGNED_SHORT&&(k=n.RG16UI),N===n.UNSIGNED_INT&&(k=n.RG32UI),N===n.BYTE&&(k=n.RG8I),N===n.SHORT&&(k=n.RG16I),N===n.INT&&(k=n.RG32I)),f===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(k=n.RGB8UI),N===n.UNSIGNED_SHORT&&(k=n.RGB16UI),N===n.UNSIGNED_INT&&(k=n.RGB32UI),N===n.BYTE&&(k=n.RGB8I),N===n.SHORT&&(k=n.RGB16I),N===n.INT&&(k=n.RGB32I)),f===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),N===n.UNSIGNED_INT&&(k=n.RGBA32UI),N===n.BYTE&&(k=n.RGBA8I),N===n.SHORT&&(k=n.RGBA16I),N===n.INT&&(k=n.RGBA32I)),f===n.RGB&&(N===n.UNSIGNED_SHORT&&ae&&(k=ae.RGB16_EXT),N===n.SHORT&&ae&&(k=ae.RGB16_SNORM_EXT),N===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),f===n.RGBA){let J=le?mr:Rt.getTransfer(ee);N===n.FLOAT&&(k=n.RGBA32F),N===n.HALF_FLOAT&&(k=n.RGBA16F),N===n.UNSIGNED_BYTE&&(k=J===Nt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT&&ae&&(k=ae.RGBA16_EXT),N===n.SHORT&&ae&&(k=ae.RGBA16_SNORM_EXT),N===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function _(S,f){let N;return S?f===null||f===bi||f===xn?N=n.DEPTH24_STENCIL8:f===Pi?N=n.DEPTH32F_STENCIL8:f===Nn&&(N=n.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===bi||f===xn?N=n.DEPTH_COMPONENT24:f===Pi?N=n.DEPTH_COMPONENT32F:f===Nn&&(N=n.DEPTH_COMPONENT16),N}function T(S,f){return b(S)===!0||S.isFramebufferTexture&&S.minFilter!==Qt&&S.minFilter!==ei?Math.log2(Math.max(f.width,f.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?f.mipmaps.length:1}function q(S){let f=new WeakRef(S);i.get(S).__ref=f,M.add(f),C.register(S,f,f)}function z(S){let f=i.get(S).__ref;f!==void 0&&(M.delete(f),C.unregister(f))}function L(S){ye(S.target)}function fe(S){K(S.target)}function ye(S){S.removeEventListener("dispose",L),z(S),D(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&m.delete(S)}function K(S){S.removeEventListener("dispose",fe),z(S),Y(S)}function Me(){for(let S of M){let f=S.deref();f!==void 0&&(f.isRenderTarget===!0?K(f):ye(f))}M.clear(),m.clear()}function D(S){let f=i.get(S);if(f.__webglInit===void 0)return;let N=S.source,se=h.get(N);if(se){let ee=se[f.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(S),Object.keys(se).length===0&&h.delete(N)}i.remove(S)}function B(S){let f=i.get(S);n.deleteTexture(f.__webglTexture);let N=S.source,se=h.get(N);delete se[f.__cacheKey],o.memory.textures--}function Y(S){let f=i.get(S);f.__depthDisposeCallback&&f.__depthDisposeCallback();let N=S.depthTexture;if(N&&N.renderTarget===S&&ye(N),S.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(f.__webglFramebuffer[ee]))for(let le=0;le<f.__webglFramebuffer[ee].length;le++)n.deleteFramebuffer(f.__webglFramebuffer[ee][le]);else n.deleteFramebuffer(f.__webglFramebuffer[ee]);f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer[ee])}else{if(Array.isArray(f.__webglFramebuffer))for(let ee=0;ee<f.__webglFramebuffer.length;ee++)n.deleteFramebuffer(f.__webglFramebuffer[ee]);else n.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&n.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let ee=0;ee<f.__webglColorRenderbuffer.length;ee++)f.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(f.__webglColorRenderbuffer[ee]);f.__webglDepthRenderbuffer&&n.deleteRenderbuffer(f.__webglDepthRenderbuffer)}let se=S.textures;for(let ee=0,le=se.length;ee<le;ee++){let ae=i.get(se[ee]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(se[ee])}i.remove(S)}let Z=0;function ne(){Z=0}function oe(){return Z}function Te(S){Z=S}function he(){let S=Z;return S>=r.maxTextures&&ct("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,S}function ie(S){let f=[];return f.push(S.wrapS),f.push(S.wrapT),f.push(S.wrapR||0),f.push(S.magFilter),f.push(S.minFilter),f.push(S.anisotropy),f.push(S.internalFormat),f.push(S.format),f.push(S.type),f.push(S.generateMipmaps),f.push(S.mipmapsAutoUpdate),f.push(S.premultiplyAlpha),f.push(S.flipY),f.push(S.unpackAlignment),f.push(S.colorSpace),f.join()}function Ee(S,f){let N=i.get(S);if(S.isVideoTexture&&W(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&N.__version!==S.version){let se=S.image;if(se===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(N,S,f);return}}else S.isExternalTexture&&(N.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+f)}function Pe(S,f){let N=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){Oe(N,S,f);return}else S.isExternalTexture&&(N.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+f)}function Ge(S,f){let N=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){Oe(N,S,f);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+f)}function Le(S,f){let N=i.get(S);if(S.version>0&&N.__version!==S.version){Ze(N,S,f);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+f)}let Ye={[Yn]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Os]:n.MIRRORED_REPEAT},$e={[Qt]:n.NEAREST,[qc]:n.NEAREST_MIPMAP_NEAREST,[Bs]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},Fe={[Jc]:n.NEVER,[sa]:n.ALWAYS,[Qc]:n.LESS,[na]:n.LEQUAL,[$c]:n.EQUAL,[ra]:n.GEQUAL,[jc]:n.GREATER,[eu]:n.NOTEQUAL};function qe(S,f){if(f.type===Pi&&e.has("OES_texture_float_linear")===!1&&(f.magFilter===ei||f.magFilter===Zo||f.magFilter===Bs||f.magFilter===Fi||f.minFilter===ei||f.minFilter===Zo||f.minFilter===Bs||f.minFilter===Fi)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,Ye[f.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,Ye[f.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,Ye[f.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,$e[f.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,$e[f.minFilter]),f.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,Fe[f.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===Qt||f.minFilter!==Bs&&f.minFilter!==Fi||f.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,r.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function pt(S,f){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,f.addEventListener("dispose",L),q(f));let se=f.source,ee=h.get(se);ee===void 0&&(ee={},h.set(se,ee));let le=ie(f);if(le!==S.__cacheKey){ee[le]===void 0&&(ee[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ee[le].usedTimes++;let ae=ee[S.__cacheKey];ae!==void 0&&(ee[S.__cacheKey].usedTimes--,ae.usedTimes===0&&B(f)),S.__cacheKey=le,S.__webglTexture=ee[le].texture}return N}function Se(S,f,N){return Math.floor(Math.floor(S/N)/f)}function Ue(S,f,N,se){let le=S.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,f.width,f.height,N,se,f.data);else{le.sort((w,F)=>w.start-F.start);let ae=0;for(let w=1;w<le.length;w++){let F=le[ae],$=le[w],ue=F.start+F.count,ce=Se($.start,f.width,4),_e=Se(F.start,f.width,4);$.start<=ue+1&&ce===_e&&Se($.start+$.count-1,f.width,4)===ce?F.count=Math.max(F.count,$.start+$.count-F.start):(++ae,le[ae]=$)}le.length=ae+1;let k=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,f.width);for(let w=0,F=le.length;w<F;w++){let $=le[w],ue=Math.floor($.start/4),ce=Math.ceil($.count/4),_e=ue%f.width,Ce=Math.floor(ue/f.width),Be=ce,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,_e,Ce,Be,pe,N,se,f.data)}S.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Oe(S,f,N){let se=n.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),f.isData3DTexture&&(se=n.TEXTURE_3D);let ee=pt(S,f),le=f.source;t.bindTexture(se,S.__webglTexture,n.TEXTURE0+N);let ae=i.get(le);if(le.version!==ae.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+N),(typeof ImageBitmap<"u"&&f.image instanceof ImageBitmap)===!1){let pe=Rt.getPrimaries(Rt.workingColorSpace),Ie=f.colorSpace===sn?null:Rt.getPrimaries(f.colorSpace),He=f.colorSpace===sn||pe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment);let J=E(f.image,!1,r.maxTextureSize);J=H(f,J);let me=s.convert(f.format,f.colorSpace),w=s.convert(f.type),F=P(f.internalFormat,me,w,f.normalized,f.colorSpace,f.isVideoTexture);qe(se,f);let $,ue=f.mipmaps,ce=f.isVideoTexture!==!0,_e=ae.__version===void 0||ee===!0,Ce=le.dataReady,Be=T(f,J);if(f.isDepthTexture)F=_(f.format===Ki,f.type),_e&&(ce?t.texStorage2D(n.TEXTURE_2D,1,F,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,F,J.width,J.height,0,me,w,null));else if(f.isDataTexture)if(ue.length>0){ce&&_e&&t.texStorage2D(n.TEXTURE_2D,Be,F,ue[0].width,ue[0].height);for(let pe=0,Ie=ue.length;pe<Ie;pe++)$=ue[pe],ce?Ce&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,$.width,$.height,me,w,$.data):t.texImage2D(n.TEXTURE_2D,pe,F,$.width,$.height,0,me,w,$.data);f.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(n.TEXTURE_2D,Be,F,J.width,J.height),Ce&&Ue(f,J,me,w)):t.texImage2D(n.TEXTURE_2D,0,F,J.width,J.height,0,me,w,J.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,F,ue[0].width,ue[0].height,J.depth);for(let pe=0,Ie=ue.length;pe<Ie;pe++)if($=ue[pe],f.format!==Ui)if(me!==null)if(ce){if(Ce)if(f.layerUpdates.size>0){let He=Ql($.width,$.height,f.format,f.type);for(let Re of f.layerUpdates){let st=$.data.subarray(Re*He/$.data.BYTES_PER_ELEMENT,(Re+1)*He/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Re,$.width,$.height,1,me,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,J.depth,me,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,F,$.width,$.height,J.depth,0,$.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,J.depth,me,w,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,F,$.width,$.height,J.depth,0,me,w,$.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(n.TEXTURE_2D,Be,F,ue[0].width,ue[0].height);for(let pe=0,Ie=ue.length;pe<Ie;pe++)$=ue[pe],f.format!==Ui?me!==null?ce?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,F,$.width,$.height,0,$.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ce&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,$.width,$.height,me,w,$.data):t.texImage2D(n.TEXTURE_2D,pe,F,$.width,$.height,0,me,w,$.data)}else if(f.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,F,J.width,J.height,J.depth),Ce)if(f.layerUpdates.size>0){let pe=Ql(J.width,J.height,f.format,f.type);for(let Ie of f.layerUpdates){let He=J.data.subarray(Ie*pe/J.data.BYTES_PER_ELEMENT,(Ie+1)*pe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,me,w,He)}f.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,me,w,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,J.width,J.height,J.depth,0,me,w,J.data);else if(f.isData3DTexture)ce?(_e&&t.texStorage3D(n.TEXTURE_3D,Be,F,J.width,J.height,J.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,me,w,J.data)):t.texImage3D(n.TEXTURE_3D,0,F,J.width,J.height,J.depth,0,me,w,J.data);else if(f.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(n.TEXTURE_2D,Be,F,J.width,J.height);else{let pe=J.width,Ie=J.height;for(let He=0;He<Be;He++)t.texImage2D(n.TEXTURE_2D,He,F,pe,Ie,0,me,w,null),pe>>=1,Ie>>=1}}else if(f.isHTMLTexture){if("texElementImage2D"in n){let pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),J.parentNode!==pe){pe.appendChild(J),m.add(f),pe.onpaint=Ie=>{let He=Ie.changedElements;for(let Re of m)He.includes(Re.image)&&(Re.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let He=n.RGBA,Re=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,Re,st,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ce&&_e){let pe=G(ue[0]);t.texStorage2D(n.TEXTURE_2D,Be,F,pe.width,pe.height)}for(let pe=0,Ie=ue.length;pe<Ie;pe++)$=ue[pe],ce?Ce&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,me,w,$):t.texImage2D(n.TEXTURE_2D,pe,F,me,w,$);f.generateMipmaps=!1}else if(ce){if(_e){let pe=G(J);t.texStorage2D(n.TEXTURE_2D,Be,F,pe.width,pe.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,w,J)}else t.texImage2D(n.TEXTURE_2D,0,F,me,w,J);b(f)&&f.mipmapsAutoUpdate===!0&&x(se),ae.__version=le.version,f.onUpdate&&f.onUpdate(f)}S.__version=f.version}function Ze(S,f,N){if(f.image.length!==6)return;let se=pt(S,f),ee=f.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+N);let le=i.get(ee);if(ee.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+N);let ae=Rt.getPrimaries(Rt.workingColorSpace),k=f.colorSpace===sn?null:Rt.getPrimaries(f.colorSpace),J=f.colorSpace===sn||ae===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let me=f.isCompressedTexture||f.image[0].isCompressedTexture,w=f.image[0]&&f.image[0].isDataTexture,F=[];for(let Re=0;Re<6;Re++)!me&&!w?F[Re]=E(f.image[Re],!0,r.maxCubemapSize):F[Re]=w?f.image[Re].image:f.image[Re],F[Re]=H(f,F[Re]);let $=F[0],ue=s.convert(f.format,f.colorSpace),ce=s.convert(f.type),_e=P(f.internalFormat,ue,ce,f.normalized,f.colorSpace),Ce=f.isVideoTexture!==!0,Be=le.__version===void 0||se===!0,pe=ee.dataReady,Ie=T(f,$);qe(n.TEXTURE_CUBE_MAP,f);let He;if(f.isDepthTexture){if(_e=_(f.format===Ki,f.type),Be)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,$.width,$.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,$.width,$.height,0,ue,ce,null)}else if(me){Ce&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,_e,$.width,$.height);for(let Re=0;Re<6;Re++){He=F[Re].mipmaps;for(let st=0;st<He.length;st++){let at=He[st];f.format!==Ui?ue!==null?Ce?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,0,0,at.width,at.height,ue,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,_e,at.width,at.height,0,at.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,0,0,at.width,at.height,ue,ce,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,_e,at.width,at.height,0,ue,ce,at.data)}}}else{if(He=f.mipmaps,Ce&&Be){He.length>0&&Ie++;let Re=G(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,_e,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(w){Ce?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,F[Re].width,F[Re].height,ue,ce,F[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,F[Re].width,F[Re].height,0,ue,ce,F[Re].data);for(let st=0;st<He.length;st++){let mt=He[st].image[Re].image;Ce?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,0,0,mt.width,mt.height,ue,ce,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,_e,mt.width,mt.height,0,ue,ce,mt.data)}}else{Ce?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ue,ce,F[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ue,ce,F[Re]);for(let st=0;st<He.length;st++){let at=He[st];Ce?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,0,0,ue,ce,at.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,_e,ue,ce,at.image[Re])}}}b(f)&&f.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),le.__version=ee.version,f.onUpdate&&f.onUpdate(f)}S.__version=f.version}function Ve(S,f,N,se,ee,le){let ae=s.convert(N.format,N.colorSpace),k=s.convert(N.type),J=P(N.internalFormat,ae,k,N.normalized,N.colorSpace),me=i.get(f),w=i.get(N);if(w.__renderTarget=f,!me.__hasExternalTextures){let F=Math.max(1,f.width>>le),$=Math.max(1,f.height>>le);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,J,F,$,f.depth,0,ae,k,null):t.texImage2D(ee,le,J,F,$,0,ae,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),A(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,w.__webglTexture,0,p(f)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,w.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(S,f,N){if(n.bindRenderbuffer(n.RENDERBUFFER,S),f.depthBuffer){let se=f.depthTexture,ee=se&&se.isDepthTexture?se.type:null,le=_(f.stencilBuffer,ee),ae=f.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;A(f)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,p(f),le,f.width,f.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,p(f),le,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,le,f.width,f.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,S)}else{let se=f.textures;for(let ee=0;ee<se.length;ee++){let le=se[ee],ae=s.convert(le.format,le.colorSpace),k=s.convert(le.type),J=P(le.internalFormat,ae,k,le.normalized,le.colorSpace);A(f)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,p(f),J,f.width,f.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,p(f),J,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,J,f.width,f.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(S,f,N){let se=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(f.depthTexture);ee.__renderTarget=f;let le=se?f.depthTexture.image[0]:f.depthTexture.image;(!ee.__webglTexture||le.width!==f.width||le.height!==f.height)&&(le.width=f.width,le.height=f.height,f.depthTexture.needsUpdate=!0),se?Le(f.depthTexture,0):Ee(f.depthTexture,0);let ae=ee.__webglTexture,k=p(f),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,me=f.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(f.depthTexture.format===Xi)A(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,J,ae,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,me,J,ae,0);else if(f.depthTexture.format===Ki)A(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,J,ae,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,me,J,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(S){let f=i.get(S),N=S.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==S.depthTexture){let se=S.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),se){let ee=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),f.__depthDisposeCallback=ee}f.__boundDepthTexture=se}if(S.depthTexture&&!f.__autoAllocateDepthBuffer)if(N)for(let se=0;se<6;se++)rt(f.__webglFramebuffer[se],S,se);else S.texture.mipmaps.length>0?rt(f.__webglFramebuffer[0],S,0):rt(f.__webglFramebuffer,S,0);else if(N){f.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[se]),f.__webglDepthbuffer[se]===void 0)f.__webglDepthbuffer[se]=n.createRenderbuffer(),ft(f.__webglDepthbuffer[se],S,!1);else{let ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=f.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=n.createRenderbuffer(),ft(f.__webglDepthbuffer,S,!1);else{let ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=f.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(S,f,N){let se=i.get(S);f!==void 0&&Ve(se.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&bt(S)}function St(S){let f=S.texture,N=i.get(S),se=i.get(f);S.addEventListener("dispose",fe),q(S);let ee=S.textures,le=S.isWebGLCubeRenderTarget===!0,ae=ee.length>1;if(ae||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=f.version,o.memory.textures++),le){N.__webglFramebuffer=[];for(let k=0;k<6;k++)if(f.mipmaps.length>0){N.__webglFramebuffer[k]=[];for(let J=0;J<f.mipmaps.length;J++)N.__webglFramebuffer[k][J]=n.createFramebuffer()}else N.__webglFramebuffer[k]=n.createFramebuffer()}else{if(f.mipmaps.length>0){N.__webglFramebuffer=[];for(let k=0;k<f.mipmaps.length;k++)N.__webglFramebuffer[k]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(ae)for(let k=0,J=ee.length;k<J;k++){let me=i.get(ee[k]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&A(S)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let k=0;k<ee.length;k++){let J=ee[k];N.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[k]);let me=s.convert(J.format,J.colorSpace),w=s.convert(J.type),F=P(J.internalFormat,me,w,J.normalized,J.colorSpace,S.isXRRenderTarget===!0),$=p(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,F,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,N.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(N.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),qe(n.TEXTURE_CUBE_MAP,f);for(let k=0;k<6;k++)if(f.mipmaps.length>0)for(let J=0;J<f.mipmaps.length;J++)Ve(N.__webglFramebuffer[k][J],S,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,J);else Ve(N.__webglFramebuffer[k],S,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);b(f)?x(n.TEXTURE_CUBE_MAP):f.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let k=0,J=ee.length;k<J;k++){let me=ee[k],w=i.get(me),F=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(F=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,w.__webglTexture),qe(F,me),Ve(N.__webglFramebuffer,S,me,n.COLOR_ATTACHMENT0+k,F,0),b(me)&&x(F)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(k=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,se.__webglTexture),qe(k,f),f.mipmaps.length>0)for(let J=0;J<f.mipmaps.length;J++)Ve(N.__webglFramebuffer[J],S,f,n.COLOR_ATTACHMENT0,k,J);else Ve(N.__webglFramebuffer,S,f,n.COLOR_ATTACHMENT0,k,0);b(f)?x(k):f.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&bt(S)}function j(S){let f=S.textures;for(let N=0,se=f.length;N<se;N++){let ee=f[N];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let le=U(S),ae=i.get(ee).__webglTexture;t.bindTexture(le,ae),x(le),t.unbindTexture()}}}let Zt=[];function I(S){if(S.samples>0){if(A(S)===!1){let f=S.textures,N=S.width,se=S.height,ee=n.COLOR_BUFFER_BIT,le=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(S),k=f.length>1;if(k)for(let me=0;me<f.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let me=0;me<f.length;me++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let w=i.get(f[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,w,0)}n.blitFramebuffer(0,0,N,se,0,0,N,se,ee,n.NEAREST),l===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+me),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Zt.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let me=0;me<f.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let w=i.get(f[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,w,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let f=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[f])}}}function p(S){return Math.min(r.maxSamples,S.samples)}function A(S){let f=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function W(S){let f=o.render.frame;u.get(S)!==f&&(u.set(S,f),S.update())}function H(S,f){let N=S.colorSpace,se=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==pr&&N!==sn&&(Rt.getTransfer(N)===Nt?(se!==Ui||ee!==hi)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",N)),f}function G(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=ne,this.getTextureUnits=oe,this.setTextureUnits=Te,this.setTexture2D=Ee,this.setTexture2DArray=Pe,this.setTexture3D=Ge,this.setTextureCube=Le,this.rebindTextures=Mt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=A,this.dispose=Me}function xp(n,e){function t(i,r=sn){let s,o=Rt.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===Nr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$o)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ko)return n.BYTE;if(i===Jo)return n.SHORT;if(i===Nn)return n.UNSIGNED_SHORT;if(i===Ir)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===jo)return n.ALPHA;if(i===ea)return n.RGB;if(i===Ui)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===ta)return n.RED;if(i===Ur)return n.RED_INTEGER;if(i===Ji)return n.RG;if(i===Or)return n.RG_INTEGER;if(i===Br)return n.RGBA_INTEGER;if(i===zr||i===Gr||i===Hr||i===kr)if(o===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zs||i===Gs||i===Hs||i===ks)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ks)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vs||i===Ws||i===Xs||i===qs||i===Ys||i===fr||i===Zs)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vs||i===Ws)return o===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xs)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qs)return s.COMPRESSED_R11_EAC;if(i===Ys)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fr)return s.COMPRESSED_RG11_EAC;if(i===Zs)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ks||i===Js||i===Qs||i===$s||i===js||i===eo||i===to||i===io||i===no||i===ro||i===so||i===oo||i===ao||i===lo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ks)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Js)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qs)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$s)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===js)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===io)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ro)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===so)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oo)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ao)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===co||i===uo||i===ho)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===co)return o===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fo||i===po||i===dr||i===mo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===po)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xa=class extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cg={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let C of e.hand.values()){let v=t.getJointPose(C,i),g=this._getHandJoint(c,C);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=u.position.distanceTo(m.position),h=.02,M=.005;c.inputState.pinching&&d>h+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var gs=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`,qa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vi({vertexShader:ug,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Ya=class extends zi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,m=null,d=null,h=null,M=null,C=typeof XRWebGLBinding<"u",v=new qa,g={},E=t.getContextAttributes(),b=null,x=null,U=[],P=[],_=new De,T=null,q=null,z=new Ai;z.viewport=new Ut;let L=new Ai;L.viewport=new Ut;let fe=[z,L],ye=new Xa,K=null,Me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Ee=U[ie];return Ee===void 0&&(Ee=new ms,U[ie]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ie){let Ee=U[ie];return Ee===void 0&&(Ee=new ms,U[ie]=Ee),Ee.getGripSpace()},this.getHand=function(ie){let Ee=U[ie];return Ee===void 0&&(Ee=new ms,U[ie]=Ee),Ee.getHandSpace()};function D(ie){let Ee=P.indexOf(ie.inputSource);if(Ee===-1)return;let Pe=U[Ee];Pe!==void 0&&(Pe.update(ie.inputSource,ie.frame,c||o),Pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function B(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let ie=0;ie<U.length;ie++){let Ee=P[ie];Ee!==null&&(P[ie]=null,U[ie].disconnect(Ee))}K=null,Me=null,v.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(b),h=null,d=null,m=null,r=null,x=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),q!==null){let ie=q.camera;ie.fov=q.fov,ie.zoom=q.zoom,ie.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),E.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ge=null,Le=null;E.depth&&(Le=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=E.stencil?Ki:Xi,Ge=E.stencil?xn:bi);let Ye={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};m=this.getBinding(),d=m.createProjectionLayer(Ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Di(d.textureWidth,d.textureHeight,{format:Ui,type:hi,depthTexture:new nn(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Di(h.framebufferWidth,h.framebufferHeight,{format:Ui,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(ie){for(let Ee=0;Ee<ie.removed.length;Ee++){let Pe=ie.removed[Ee],Ge=P.indexOf(Pe);Ge>=0&&(P[Ge]=null,U[Ge].disconnect(Pe))}for(let Ee=0;Ee<ie.added.length;Ee++){let Pe=ie.added[Ee],Ge=P.indexOf(Pe);if(Ge===-1){for(let Ye=0;Ye<U.length;Ye++)if(Ye>=P.length){P.push(Pe),Ge=Ye;break}else if(P[Ye]===null){P[Ye]=Pe,Ge=Ye;break}if(Ge===-1)break}let Le=U[Ge];Le&&Le.connect(Pe)}}function Z(ie,Ee){Ee===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Ee.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let Ee=ie.near,Pe=ie.far;v.texture!==null&&(v.depthNear>0&&(Ee=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),ye.near=L.near=z.near=Ee,ye.far=L.far=z.far=Pe,(K!==ye.near||Me!==ye.far)&&(r.updateRenderState({depthNear:ye.near,depthFar:ye.far}),K=ye.near,Me=ye.far),ye.layers.mask=ie.layers.mask|6,z.layers.mask=ye.layers.mask&-5,L.layers.mask=ye.layers.mask&-3;let Ge=ie.parent,Le=ye.cameras;Z(ye,Ge);for(let Ye=0;Ye<Le.length;Ye++)Z(Le[Ye],Ge);ye.projectionMatrix.copy(z.projectionMatrix),ye.projectionMatrixInverse.copy(z.projectionMatrixInverse),q===null&&ie.isPerspectiveCamera&&(q={camera:ie,fov:ie.fov,zoom:ie.zoom}),ne(ie,ye,Ge)};function ne(ie,Ee,Pe){Pe===null?ie.matrix.copy(Ee.matrixWorld):(ie.matrix.copy(Pe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Ee.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Ee.projectionMatrix),ie.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=xo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return ye},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ie)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ye)},this.getCameraTexture=function(ie){return g[ie]};let oe=null;function Te(ie,Ee){if(u=Ee.getViewerPose(c||o),M=Ee,u!==null){let Pe=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Ge=!1;Pe.length!==ye.cameras.length&&(ye.cameras.length=0,Ge=!0);for(let Fe=0;Fe<Pe.length;Fe++){let qe=Pe[Fe],pt=null;if(h!==null)pt=h.getViewport(qe);else{let Ue=m.getViewSubImage(d,qe);pt=Ue.viewport,Fe===0&&(e.setRenderTargetTextures(x,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(x))}let Se=fe[Fe];Se===void 0&&(Se=new Ai,Se.layers.enable(Fe),Se.viewport=new Ut,fe[Fe]=Se),Se.matrix.fromArray(qe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(qe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(pt.x,pt.y,pt.width,pt.height),Fe===0&&(ye.matrix.copy(Se.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale)),Ge===!0&&ye.cameras.push(Se)}let Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){m=i.getBinding();let Fe=m.getDepthInformation(Pe[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(Fe,r.renderState)}if(Le&&Le.includes("camera-access")&&C){e.state.unbindTexture(),m=i.getBinding();for(let Fe=0;Fe<Pe.length;Fe++){let qe=Pe[Fe].camera;if(qe){let pt=g[qe];pt||(pt=new gs,g[qe]=pt);let Se=m.getCameraImage(qe);pt.sourceTexture=Se}}}}for(let Pe=0;Pe<U.length;Pe++){let Ge=P[Pe],Le=U[Pe];Ge!==null&&Le!==void 0&&Le.update(Ge,Ee,c||o)}oe&&oe(ie,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),M=null}let he=new Fa;he.setAnimationLoop(Te),this.setAnimationLoop=function(ie){oe=ie},this.dispose=function(){}}};var fg=new Lt,_p=new ht;_p.set(-1,0,0,0,1,0,0,0,1);function vp(n,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Da(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function r(v,g,E,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(v,g):g.isMeshLambertMaterial?(s(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(v,g),m(v,g)):g.isMeshPhongMaterial?(s(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(v,g),d(v,g),g.isMeshPhysicalMaterial&&h(v,g,x)):g.isMeshMatcapMaterial?(s(v,g),M(v,g)):g.isMeshDepthMaterial?s(v,g):g.isMeshDistanceMaterial?(s(v,g),C(v,g)):g.isMeshNormalMaterial?s(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?l(v,g,E,b):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===qt&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===qt&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let E=e.get(g),b=E.envMap,x=E.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(_p),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,E,b){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*E,v.scale.value=b*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function m(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function h(v,g,E){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qt&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,g){g.matcap&&(v.matcap.value=g.matcap)}function C(v,g){let E=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mp(n,e,t,i){let r={},s={};function o(E,b){let x=b.program;i.uniformBlockBinding(E,x,r[E.id])}function a(E,b){let x=r[E.id];x===void 0&&(M(E),x=l(E),r[E.id]=x,E.addEventListener("dispose",v));let U=b.program;i.updateUBOMapping(E,U);let P=e.render.frame;s[E.id]!==P&&(c(E),s[E.id]=P)}function l(E){let b=n.createBuffer(),x=E.__size,U=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,U),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(E){let b=r[E.id],x=E.uniforms,U=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let P=0,_=x.length;P<_;P++){let T=x[P];if(Array.isArray(T))for(let q=0,z=T.length;q<z;q++)u(T[q],P,q,U);else u(T,P,0,U)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(E,b,x,U){if(d(E,b,x,U)===!0){let P=E.__offset,_=E.value;if(Array.isArray(_)){let T=0;for(let q=0;q<_.length;q++){let z=_[q],L=C(z,!0);m(z,E.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,E.__data)}}function m(E,b,x){typeof E=="number"||typeof E=="boolean"?b[x]=E:E.isMatrix3?(b[x]=E.elements[0],b[x+1]=E.elements[1],b[x+2]=E.elements[2],b[x+3]=0,b[x+4]=E.elements[3],b[x+5]=E.elements[4],b[x+6]=E.elements[5],b[x+7]=0,b[x+8]=E.elements[6],b[x+9]=E.elements[7],b[x+10]=E.elements[8],b[x+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-x),x):E.toArray(b,x)}function d(E,b,x,U){let P=E.value,_=b+"_"+x;if(Array.isArray(P)){U[_]===void 0&&(U[_]=[]);let T=U[_],q=!1;for(let z=0;z<P.length;z++)h(P[z],T,z)===!0&&(q=!0);return q}return h(P,U,_)}function h(E,b,x){if(b[x]===void 0)return typeof E=="number"||typeof E=="boolean"?b[x]=E:ArrayBuffer.isView(E)?b[x]=E.slice():b[x]=E.clone(),!0;{let U=b[x];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return b[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function M(E){let b=E.uniforms,x=0,U=16;for(let _=0,T=b.length;_<T;_++){let q=Array.isArray(b[_])?b[_]:[b[_]];for(let z=0,L=q.length;z<L;z++){let fe=q[z],ye=Array.isArray(fe.value)?fe.value:[fe.value],K=Array.isArray(b[_])||Array.isArray(fe.value),Me=x;for(let B=0,Y=ye.length;B<Y;B++){let Z=ye[B],ne=C(Z,K),oe=x%U,Te=oe%ne.boundary,he=oe+Te;x+=Te,he!==0&&U-he<ne.storage&&(x+=U-he),B===0&&(Me=x),x+=ne.storage}let D=fe.type==="int"?Int32Array:fe.type==="uint"?Uint32Array:Float32Array;fe.__data=new D((x-Me)/Float32Array.BYTES_PER_ELEMENT),fe.__offset=Me}}let P=x%U;return P>0&&(x+=U-P),E.__size=x,E.__cache={},this}function C(E,b){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=16,x.storage=48):E.isMatrix4?(x.boundary=16,x.storage=64):E.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(E){let b=E.target;b.removeEventListener("dispose",v),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(let E in r)n.deleteBuffer(r[E]);r={},s={}}return{bind:o,update:a,dispose:g}}var dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function Sp(){return Ln===null&&(Ln=new vr(dg,16,16,Ji,Ti),Ln.name="DFG_LUT",Ln.minFilter=ei,Ln.magFilter=ei,Ln.wrapS=Wi,Ln.wrapT=Wi,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var Ro=class{constructor(e={}){let{canvas:t=ru(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:h=hi}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=o;let C=h,v=new Set([Br,Or,Ur]),g=new Set([hi,bi,Nn,xn,Nr,Fr]),E=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},U=null,P=null,_=[],T=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,L=!1,fe=null,ye=null,K=null,Me=null;this._outputColorSpace=_i;let D=0,B=0,Y=null,Z=-1,ne=null,oe=new Ut,Te=new Ut,he=null,ie=new tt(0),Ee=0,Pe=t.width,Ge=t.height,Le=1,Ye=null,$e=null,Fe=new Ut(0,0,Pe,Ge),qe=new Ut(0,0,Pe,Ge),pt=!1,Se=new yn,Ue=new Na,Oe=!1,Ze=!1,Ve=new Lt,ft=new V,rt=new Ut,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function St(){return Y===null?Le:1}let j=i;function Zt(y,Q){return t.getContext(y,Q)}let I,p,A,W,H,G,S,f,N,se,ee,le,ae,k,J,me,w,F,$,ue,ce,_e,Ce;try{let y={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Re,!1),j===null){let Q="webgl2";if(j=Zt(Q,y),j===null)throw Zt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(y){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Pt("WebGLRenderer: "+y.message),y}function Be(){I=new Ld(j),I.init(),ce=new xp(j,I),p=new Ad(j,I,e,ce),A=new mp(j,I),p.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),ye=j.createFramebuffer(),K=j.createFramebuffer(),Me=j.createFramebuffer(),W=new Nd(j),H=new rp,G=new gp(j,I,A,H,p,ce,W),S=new Pd(z),f=new Ed(j),_e=new wd(j,f),N=new Dd(j,f,W,_e),se=new Ud(j,N,f,_e,W),F=new Fd(j,p,G),J=new Cd(H),ee=new np(z,S,I,p,_e,J),le=new vp(z,H),ae=new ap,k=new up(I),w=new Td(z,S,A,se,M,l),me=new pp(z,se,p),Ce=new Mp(j,W,p,A),$=new Rd(j,I,W),ue=new Id(j,I,W),W.programs=ee.programs,z.capabilities=p,z.extensions=I,z.properties=H,z.renderLists=ae,z.shadowMap=me,z.state=A,z.info=W}C!==hi&&(q=new Od(C,t.width,t.height,a,r,s));let pe=new Ya(z,j);this.xr=pe,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let y=I.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=I.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(y){y!==void 0&&(Le=y,this.setSize(Pe,Ge,!1))},this.getSize=function(y){return y.set(Pe,Ge)},this.setSize=function(y,Q,xe=!0){if(pe.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=y,Ge=Q,t.width=Math.floor(y*Le),t.height=Math.floor(Q*Le),xe===!0&&(t.style.width=y+"px",t.style.height=Q+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,y,Q)},this.getDrawingBufferSize=function(y){return y.set(Pe*Le,Ge*Le).floor()},this.setDrawingBufferSize=function(y,Q,xe){Pe=y,Ge=Q,Le=xe,t.width=Math.floor(y*xe),t.height=Math.floor(Q*xe),this.setViewport(0,0,y,Q)},this.setEffects=function(y){if(C===hi){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let Q=0;Q<y.length;Q++)if(y[Q].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(oe)},this.getViewport=function(y){return y.copy(Fe)},this.setViewport=function(y,Q,xe,de){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,Q,xe,de),A.viewport(oe.copy(Fe).multiplyScalar(St()).round())},this.getScissor=function(y){return y.copy(qe)},this.setScissor=function(y,Q,xe,de){y.isVector4?qe.set(y.x,y.y,y.z,y.w):qe.set(y,Q,xe,de),A.scissor(Te.copy(qe).multiplyScalar(St()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(y){A.setScissorTest(pt=y)},this.setOpaqueSort=function(y){Ye=y},this.setTransparentSort=function(y){$e=y},this.getClearColor=function(y){return y.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(y=!0,Q=!0,xe=!0){let de=0;if(y){let ge=!1;if(Y!==null){let We=Y.texture.format;ge=v.has(We)}if(ge){let We=Y.texture.type,et=g.has(We),ke=w.getClearColor(),Ke=w.getClearAlpha(),je=ke.r,xt=ke.g,R=ke.b;et?(E[0]=je,E[1]=xt,E[2]=R,E[3]=Ke,j.clearBufferuiv(j.COLOR,0,E)):(b[0]=je,b[1]=xt,b[2]=R,b[3]=Ke,j.clearBufferiv(j.COLOR,0,b))}else de|=j.COLOR_BUFFER_BIT}Q&&(de|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xe&&(de|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&j.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),fe=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),w.dispose(),ae.dispose(),k.dispose(),G.dispose(),H.dispose(),S.dispose(),se.dispose(),N.dispose(),_e.dispose(),Ce.dispose(),ee.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",xi),pe.removeEventListener("sessionend",Ei),si.stop()};function Ie(y){y.preventDefault(),yl("WebGLRenderer: Context Lost."),L=!0}function He(){yl("WebGLRenderer: Context Restored."),L=!1;let y=W.autoReset,Q=me.enabled,xe=me.autoUpdate,de=me.needsUpdate,ge=me.type;Be(),W.autoReset=y,me.enabled=Q,me.autoUpdate=xe,me.needsUpdate=de,me.type=ge}function Re(y){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function st(y){let Q=y.target;Q.removeEventListener("dispose",st),at(Q)}function at(y){mt(y),H.remove(y)}function mt(y){let Q=H.get(y).programs;Q!==void 0&&(Q.forEach(function(xe){ee.releaseProgram(xe)}),y.isShaderMaterial&&ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,Q,xe,de,ge,We){Q===null&&(Q=bt);let et=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,ke=di(y,Q,xe,de,ge);A.setMaterial(de,et);let Ke=xe.index,je=1;if(de.wireframe===!0){if(Ke=N.getWireframeAttribute(xe),Ke===void 0)return;je=2}let xt=xe.drawRange,R=xe.attributes.position,O=xt.start*je,X=(xt.start+xt.count)*je;We!==null&&(O=Math.max(O,We.start*je),X=Math.min(X,(We.start+We.count)*je)),Ke!==null?(O=Math.max(O,0),X=Math.min(X,Ke.count)):R!=null&&(O=Math.max(O,0),X=Math.min(X,R.count));let te=X-O;if(te<0||te===1/0)return;_e.setup(ge,de,ke,xe,Ke);let re,be=$;if(Ke!==null&&(re=f.get(Ke),be=ue,be.setIndex(re)),ge.isMesh)de.wireframe===!0?(A.setLineWidth(de.wireframeLinewidth*St()),be.setMode(j.LINES)):be.setMode(j.TRIANGLES);else if(ge.isLine){let Ae=de.linewidth;Ae===void 0&&(Ae=1),A.setLineWidth(Ae*St()),ge.isLineSegments?be.setMode(j.LINES):ge.isLineLoop?be.setMode(j.LINE_LOOP):be.setMode(j.LINE_STRIP)}else ge.isPoints?be.setMode(j.POINTS):ge.isSprite&&be.setMode(j.TRIANGLES);if(ge.isBatchedMesh)if(I.get("WEBGL_multi_draw"))be.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let Ae=ge._multiDrawStarts,we=ge._multiDrawCounts,nt=ge._multiDrawCount,Ne=Ke?f.get(Ke).bytesPerElement:1,Xe=H.get(de).currentProgram.getUniforms();for(let _t=0;_t<nt;_t++)Xe.setValue(j,"_gl_DrawID",_t),be.render(Ae[_t]/Ne,we[_t])}else if(ge.isInstancedMesh)be.renderInstances(O,te,ge.count);else if(xe.isInstancedBufferGeometry){let Ae=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,we=Math.min(xe.instanceCount,Ae);be.renderInstances(O,te,we)}else be.render(O,te)};function gi(y,Q,xe,de){fe!==null&&y.isNodeMaterial&&fe.setObject(de,y),Oe===!0&&J.setState(y,xe,!1),y.transparent===!0&&y.side===ai&&y.forceSinglePass===!1?(y.side=qt,y.needsUpdate=!0,ot(y,Q,de),y.side=rn,y.needsUpdate=!0,ot(y,Q,de),y.side=ai):ot(y,Q,de)}this.compile=function(y,Q,xe=null){xe===null&&(xe=y),fe!==null&&fe.renderStart(y,Q,xe),P=k.get(xe),P.init(Q),T.push(P),xe.traverseVisible(function(ge){ge.isLight&&ge.layers.test(Q.layers)&&(P.pushLight(ge),ge.castShadow&&P.pushShadow(ge))}),y!==xe&&y.traverseVisible(function(ge){ge.isLight&&ge.layers.test(Q.layers)&&(P.pushLight(ge),ge.castShadow&&P.pushShadow(ge))}),P.setupLights(),fe!==null&&fe.updateLights(P.state.lightsArray),Ze=this.localClippingEnabled,Oe=J.init(this.clippingPlanes,Ze),Oe===!0&&J.setGlobalState(this.clippingPlanes,Q),fe!==null&&me.render(P.state.shadowsArray,xe,Q);let de=new Set;return y.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let We=ge.material;if(We)if(Array.isArray(We))for(let et=0;et<We.length;et++){let ke=We[et];gi(ke,xe,Q,ge),de.add(ke)}else gi(We,xe,Q,ge),de.add(We)}),P=T.pop(),fe!==null&&fe.renderEnd(),de},this.compileAsync=function(y,Q,xe=null){let de=this.compile(y,Q,xe);return new Promise(ge=>{function We(){if(de.forEach(function(et){let Ke=H.get(et).currentProgram;(Ke===void 0||Ke.isReady())&&de.delete(et)}),de.size===0){ge(y);return}setTimeout(We,10)}I.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let Ni=null;function Ot(y){Ni&&Ni(y)}function xi(){si.stop()}function Ei(){si.start()}let si=new Fa;si.setAnimationLoop(Ot),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(y){Ni=y,pe.setAnimationLoop(y),y===null?si.stop():si.start()},pe.addEventListener("sessionstart",xi),pe.addEventListener("sessionend",Ei),this.render=function(y,Q){if(Q!==void 0&&Q.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;fe!==null&&fe.renderStart(y,Q);let xe=pe.enabled===!0&&pe.isPresenting===!0,de=q!==null&&(Y===null||xe)&&q.begin(z,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(Q),Q=pe.getCamera()),y.isScene===!0&&y.onBeforeRender(z,y,Q,Y),P=k.get(y,T.length),P.init(Q),P.state.textureUnits=G.getTextureUnits(),T.push(P),Ve.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Ue.setFromArrayCamera(Q):Se.setFromProjectionMatrix(Ve,Li,Q.reversedDepth),Ze=this.localClippingEnabled,Oe=J.init(this.clippingPlanes,Ze),U=ae.get(y,_.length),U.init(),_.push(U),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let et=z.xr.getDepthSensingMesh();et!==null&&Ht(et,Q,-1/0,z.sortObjects)}Ht(y,Q,0,z.sortObjects),U.finish(),fe!==null&&fe.updateLights(P.state.lightsArray),z.sortObjects===!0&&U.sort(Ye,$e),Mt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Mt&&w.addToRenderList(U,y),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&J.beginShadows();let ge=P.state.shadowsArray;if(me.render(ge,y,Q),Oe===!0&&J.endShadows(),(de&&q.hasRenderPass())===!1){let et=U.opaque,ke=U.transmissive;if(P.setupLights(),Q.isArrayCamera){let Ke=Q.cameras;if(ke.length>0)for(let je=0,xt=Ke.length;je<xt;je++){let R=Ke[je];ze(et,ke,y,R)}Mt&&w.render(y);for(let je=0,xt=Ke.length;je<xt;je++){let R=Ke[je];fi(U,y,R,R.viewport)}}else ke.length>0&&ze(et,ke,y,Q),Mt&&w.render(y),fi(U,y,Q)}Y!==null&&B===0&&(G.updateMultisampleRenderTarget(Y),G.updateRenderTargetMipmap(Y)),de&&q.end(z),y.isScene===!0&&y.onAfterRender(z,y,Q),_e.resetDefaultState(),Z=-1,ne=null,T.pop(),T.length>0?(P=T[T.length-1],G.setTextureUnits(P.state.textureUnits),Oe===!0&&J.setGlobalState(z.clippingPlanes,P.state.camera)):P=null,_.pop(),_.length>0?U=_[_.length-1]:U=null,fe!==null&&fe.renderEnd()};function Ht(y,Q,xe,de){if(y.visible===!1)return;if(y.layers.test(Q.layers)){if(y.isGroup)xe=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(Q);else if(y.isLight)P.pushLight(y),y.castShadow&&P.pushShadow(y);else if(y.isSprite){let et=Q.isArrayCamera?Ue:Se;if(!y.frustumCulled||y.intersectsFrustum(et)){de&&rt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ve);let ke=se.update(y),Ke=y.material;Ke.visible&&U.push(y,ke,Ke,xe,rt.z,null,Q)}}else if(y.isMesh||y.isLine||y.isPoints){let et=Q.isArrayCamera?Ue:Se;if(!y.frustumCulled||y.intersectsFrustum(et)){let ke=se.update(y),Ke=y.material;if(de&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),rt.copy(y.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),rt.copy(ke.boundingSphere.center)),rt.applyMatrix4(y.matrixWorld).applyMatrix4(Ve)),Array.isArray(Ke)){let je=ke.groups;for(let xt=0,R=je.length;xt<R;xt++){let O=je[xt],X=Ke[O.materialIndex];X&&X.visible&&U.push(y,ke,X,xe,rt.z,O,Q)}}else Ke.visible&&U.push(y,ke,Ke,xe,rt.z,null,Q)}}}let We=y.children;for(let et=0,ke=We.length;et<ke;et++)Ht(We[et],Q,xe,de)}function fi(y,Q,xe,de){let{opaque:ge,transmissive:We,transparent:et}=y;P.setupLightsView(xe),Oe===!0&&J.setGlobalState(z.clippingPlanes,xe),de&&A.viewport(oe.copy(de)),ge.length>0&&it(ge,Q,xe),We.length>0&&it(We,Q,xe),et.length>0&&it(et,Q,xe),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ze(y,Q,xe,de){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[de.id]===void 0){let O=I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[de.id]=new Di(1,1,{generateMipmaps:!0,type:O?Ti:hi,minFilter:Fi,samples:Math.max(4,p.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let We=P.state.transmissionRenderTarget[de.id],et=de.viewport||oe;We.setSize(et.z*z.transmissionResolutionScale,et.w*z.transmissionResolutionScale);let ke=z.getRenderTarget(),Ke=z.getActiveCubeFace(),je=z.getActiveMipmapLevel();z.setRenderTarget(We),z.getClearColor(ie),Ee=z.getClearAlpha(),Ee<1&&z.setClearColor(16777215,.5),z.clear(),Mt&&w.render(xe);let xt=z.toneMapping;z.toneMapping=Zi;let R=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),P.setupLightsView(de),Oe===!0&&J.setGlobalState(z.clippingPlanes,de),it(y,xe,de),G.updateMultisampleRenderTarget(We),G.updateRenderTargetMipmap(We),I.has("WEBGL_multisampled_render_to_texture")===!1){let O=!1;for(let X=0,te=Q.length;X<te;X++){let re=Q[X],{object:be,geometry:Ae,material:we,group:nt}=re;if(we.side===ai&&be.layers.test(de.layers)){let Ne=we.side;we.side=qt,we.needsUpdate=!0,gt(be,xe,de,Ae,we,nt),we.side=Ne,we.needsUpdate=!0,O=!0}}O===!0&&(G.updateMultisampleRenderTarget(We),G.updateRenderTargetMipmap(We))}z.setRenderTarget(ke,Ke,je),z.setClearColor(ie,Ee),R!==void 0&&(de.viewport=R),z.toneMapping=xt}function it(y,Q,xe){let de=Q.isScene===!0?Q.overrideMaterial:null;for(let ge=0,We=y.length;ge<We;ge++){let et=y[ge],{object:ke,geometry:Ke,group:je}=et,xt=et.material;xt.allowOverride===!0&&de!==null&&(xt=de),ke.layers.test(xe.layers)&&gt(ke,Q,xe,Ke,xt,je)}}function gt(y,Q,xe,de,ge,We){fe!==null&&ge.isNodeMaterial&&fe.setObject(y,ge),y.onBeforeRender(z,Q,xe,de,ge,We),y.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),ge.onBeforeRender(z,Q,xe,de,y,We),ge.transparent===!0&&ge.side===ai&&ge.forceSinglePass===!1?(ge.side=qt,ge.needsUpdate=!0,z.renderBufferDirect(xe,Q,de,ge,y,We),ge.side=rn,ge.needsUpdate=!0,z.renderBufferDirect(xe,Q,de,ge,y,We),ge.side=ai):z.renderBufferDirect(xe,Q,de,ge,y,We),y.onAfterRender(z,Q,xe,de,ge,We)}function ut(y){let Q=0;for(let xe of y)xe.texture!==null&&Q++;return Q}function ot(y,Q,xe){Q.isScene!==!0&&(Q=bt);let de=H.get(y),ge=P.state.lights,We=P.state.shadowsArray,et=ge.state.version,ke=ee.getParameters(y,ge.state,We,Q,xe,P.state.lightProbeGridArray),Ke=ee.getProgramCacheKey(ke),je=de.programs;de.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?Q.environment:null,de.fog=Q.fog;let xt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;de.envMap=S.get(y.envMap||de.environment,xt),de.envMapRotation=de.environment!==null&&y.envMap===null?Q.environmentRotation:y.envMapRotation,je===void 0&&(y.addEventListener("dispose",st),je=new Map,de.programs=je,de.programVariants=new Map);let R=je.get(Ke);if(R!==void 0){if(de.currentProgram===R&&de.lightsStateVersion===et)return Yt(y,ke),R}else ke.uniforms=ee.getUniforms(y),fe!==null&&y.isNodeMaterial&&fe.build(y,xe,ke),y.onBeforeCompile(ke,z),R=ee.acquireProgram(ke,Ke),je.set(Ke,R),de.uniforms=ke.uniforms;let O=de.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(O.clippingPlanes=J.uniform),Yt(y,ke),de.needsLights=Xt(y),de.lightsStateVersion=et,de.needsLights&&(O.ambientLightColor.value=ge.state.ambient,O.lightProbe.value=ge.state.probe,O.sunLights.value=ge.state.sun,O.sunLightShadows.value=ge.state.sunShadow,O.directionalLights.value=ge.state.directional,O.directionalLightShadows.value=ge.state.directionalShadow,O.spotLights.value=ge.state.spot,O.spotLightShadows.value=ge.state.spotShadow,O.rectAreaLights.value=ge.state.rectArea,O.ltc_1.value=ge.state.rectAreaLTC1,O.ltc_2.value=ge.state.rectAreaLTC2,O.pointLights.value=ge.state.point,O.pointLightShadows.value=ge.state.pointShadow,O.hemisphereLights.value=ge.state.hemi,O.sunShadowMatrix.value=ge.state.sunShadowMatrix,O.sunShadowCascade.value=ge.state.sunShadowCascade,O.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,O.spotLightMatrix.value=ge.state.spotLightMatrix,O.spotLightMap.value=ge.state.spotLightMap,O.pointShadowMatrix.value=ge.state.pointShadowMatrix),de.numLightProbeGrids=ut(P.state.lightProbeGridArray),de.currentProgram=R,de.uniformsList=null,R}function kt(y,Q,xe,de,ge){let We=H.get(y),et=We.currentProgram.id+","+de+","+ge,ke=We.programVariants.get(et);return ke===void 0?(ke=ot(y,Q,xe),We.programVariants.set(et,ke)):(We.currentProgram=ke,We.uniformsList=null,We.outputColorSpace=de,We.toneMapping=ge),ke}function Tt(y){if(y.uniformsList===null){let Q=y.currentProgram.getUniforms();y.uniformsList=rr.seqWithValue(Q.seq,y.uniforms)}return y.uniformsList}function Yt(y,Q){let xe=H.get(y);xe.outputColorSpace=Q.outputColorSpace,xe.batching=Q.batching,xe.batchingColor=Q.batchingColor,xe.instancing=Q.instancing,xe.instancingColor=Q.instancingColor,xe.instancingMorph=Q.instancingMorph,xe.skinning=Q.skinning,xe.morphTargets=Q.morphTargets,xe.morphNormals=Q.morphNormals,xe.morphColors=Q.morphColors,xe.morphTargetsCount=Q.morphTargetsCount,xe.numClippingPlanes=Q.numClippingPlanes,xe.numIntersection=Q.numClipIntersection,xe.vertexAlphas=Q.vertexAlphas,xe.vertexTangents=Q.vertexTangents,xe.toneMapping=Q.toneMapping}function di(y,Q,xe,de,ge){Q.isScene!==!0&&(Q=bt),G.resetTextureUnits();let We=Q.fog,et=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?Q.environment:null,ke=Y===null?z.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Rt.workingColorSpace,Ke=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,je=S.get(de.envMap||et,Ke),xt=de.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,R=!!xe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),O=!!xe.morphAttributes.position,X=!!xe.morphAttributes.normal,te=!!xe.morphAttributes.color,re=Zi;de.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(re=z.toneMapping);let be=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Ae=be!==void 0?be.length:0,we=H.get(de),nt=P.state.lights;if(Oe===!0&&(Ze===!0||y!==ne)){let lt=y===ne&&de.id===Z;J.setState(de,y,lt)}let Ne=!1,Xe=!1;de.version===we.__version?we.needsLights&&we.lightsStateVersion!==nt.state.version||ge.isBatchedMesh&&we.batching===!1||!ge.isBatchedMesh&&we.batching===!0||ge.isBatchedMesh&&we.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&we.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&we.instancing===!1||!ge.isInstancedMesh&&we.instancing===!0||ge.isSkinnedMesh&&we.skinning===!1||!ge.isSkinnedMesh&&we.skinning===!0||ge.isInstancedMesh&&we.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&we.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&we.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&we.instancingMorph===!1&&ge.morphTexture!==null||we.envMap!==je||de.fog===!0&&we.fog!==We||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==J.numPlanes||we.numIntersection!==J.numIntersection)||we.vertexAlphas!==xt||we.vertexTangents!==R||we.morphTargets!==O||we.morphNormals!==X||we.morphColors!==te||we.morphTargetsCount!==Ae||we.numLightProbeGrids!==ut(P.state.lightProbeGridArray)?Ne=!0:(we.outputColorSpace!==ke||we.toneMapping!==re)&&(Xe=!0):(Ne=!0,we.__version=de.version);let _t=we.currentProgram;(Ne===!0||Xe===!0)&&(_t=Xe===!0?kt(de,Q,ge,ke,re):ot(de,Q,ge),fe&&de.isNodeMaterial&&fe.onUpdateProgram(de,_t,we));let dt=!1,zt=!1,Ft=!1,wt=_t.getUniforms(),Jt=we.uniforms;if(A.useProgram(_t.program)&&(dt=!0,zt=!0,Ft=!0),de.id!==Z&&(Z=de.id,zt=!0),dt||ne!==y){A.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),wt.setValue(j,"projectionMatrix",y.projectionMatrix),wt.setValue(j,"viewMatrix",y.matrixWorldInverse);let vt=wt.map.cameraPosition;vt!==void 0&&vt.setValue(j,ft.setFromMatrixPosition(y.matrixWorld)),p.logarithmicDepthBuffer&&wt.setValue(j,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&wt.setValue(j,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,zt=!0,Ft=!0)}if(we.needsLights&&(nt.state.sunShadowMap.length>0&&wt.setValue(j,"sunShadowMap",nt.state.sunShadowMap,G),nt.state.directionalShadowMap.length>0&&wt.setValue(j,"directionalShadowMap",nt.state.directionalShadowMap,G),nt.state.spotShadowMap.length>0&&wt.setValue(j,"spotShadowMap",nt.state.spotShadowMap,G),nt.state.pointShadowMap.length>0&&wt.setValue(j,"pointShadowMap",nt.state.pointShadowMap,G)),ge.isSkinnedMesh){wt.setOptional(j,ge,"bindMatrix"),wt.setOptional(j,ge,"bindMatrixInverse");let lt=ge.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),wt.setValue(j,"boneTexture",lt.boneTexture,G))}ge.isBatchedMesh&&(wt.setOptional(j,ge,"batchingTexture"),wt.setValue(j,"batchingTexture",ge._matricesTexture,G),wt.setOptional(j,ge,"batchingIdTexture"),wt.setValue(j,"batchingIdTexture",ge._indirectTexture,G),wt.setOptional(j,ge,"batchingColorTexture"),ge._colorsTexture!==null&&wt.setValue(j,"batchingColorTexture",ge._colorsTexture,G));let oi=xe.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&F.update(ge,xe,_t),(zt||we.receiveShadow!==ge.receiveShadow)&&(we.receiveShadow=ge.receiveShadow,wt.setValue(j,"receiveShadow",ge.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&Q.environment!==null&&(Jt.envMapIntensity.value=Q.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Sp()),zt){if(wt.setValue(j,"toneMappingExposure",z.toneMappingExposure),we.needsLights&&jt(Jt,Ft),We&&de.fog===!0&&le.refreshFogUniforms(Jt,We),le.refreshMaterialUniforms(Jt,de,Le,Ge,P.state.transmissionRenderTarget[y.id]),we.needsLights&&we.numLightProbeGrids>0){let lt=x,vt=0;for(let Vt of P.state.lightProbeGridArray)Vt.texture!==null&&(lt.textures[vt]=Vt.texture,lt.min[vt]=Vt.boundingBox.min,lt.max[vt]=Vt.boundingBox.max,lt.resolution[vt]=Vt.resolution,vt++);for(let Vt in lt)lt[Vt].length=vt;Jt.probesSH.value=lt.textures,Jt.probesMin.value=lt.min,Jt.probesMax.value=lt.max,Jt.probesResolution.value=lt.resolution}rr.upload(j,Tt(we),Jt,G)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(rr.upload(j,Tt(we),Jt,G),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&wt.setValue(j,"center",ge.center),wt.setValue(j,"modelViewMatrix",ge.modelViewMatrix),wt.setValue(j,"normalMatrix",ge.normalMatrix),wt.setValue(j,"modelMatrix",ge.matrixWorld),de.uniformsGroups!==void 0){let lt=de.uniformsGroups;for(let vt=0,Vt=lt.length;vt<Vt;vt++){let gn=lt[vt];Ce.update(gn,_t),Ce.bind(gn,_t)}}return _t}function jt(y,Q){y.ambientLightColor.needsUpdate=Q,y.lightProbe.needsUpdate=Q,y.sunLights.needsUpdate=Q,y.sunLightShadows.needsUpdate=Q,y.directionalLights.needsUpdate=Q,y.directionalLightShadows.needsUpdate=Q,y.pointLights.needsUpdate=Q,y.pointLightShadows.needsUpdate=Q,y.spotLights.needsUpdate=Q,y.spotLightShadows.needsUpdate=Q,y.rectAreaLights.needsUpdate=Q,y.hemisphereLights.needsUpdate=Q}function Xt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,Q,xe){let de=H.get(y);de.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),H.get(y.texture).__webglTexture=Q,H.get(y.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:xe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,Q){let xe=H.get(y);xe.__webglFramebuffer=Q,xe.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(y,Q=0,xe=0){Y=y,D=Q,B=xe;let de=null,ge=!1,We=!1;if(y){let ke=H.get(y);if(ke.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(j.FRAMEBUFFER,ke.__webglFramebuffer),oe.copy(y.viewport),Te.copy(y.scissor),he=y.scissorTest,A.viewport(oe),A.scissor(Te),A.setScissorTest(he),Z=-1;return}else if(ke.__webglFramebuffer===void 0)G.setupRenderTarget(y);else if(ke.__hasExternalTextures)G.rebindTextures(y,H.get(y.texture).__webglTexture,H.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let xt=y.depthTexture;if(ke.__boundDepthTexture!==xt){if(xt!==null&&H.has(xt)&&(y.width!==xt.image.width||y.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(y)}}let Ke=y.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(We=!0);let je=H.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(je[Q])?de=je[Q][xe]:de=je[Q],ge=!0):y.samples>0&&G.useMultisampledRTT(y)===!1?de=H.get(y).__webglMultisampledFramebuffer:Array.isArray(je)?de=je[xe]:de=je,oe.copy(y.viewport),Te.copy(y.scissor),he=y.scissorTest}else oe.copy(Fe).multiplyScalar(Le).floor(),Te.copy(qe).multiplyScalar(Le).floor(),he=pt;if(xe!==0&&(de=ye),A.bindFramebuffer(j.FRAMEBUFFER,de)&&A.drawBuffers(y,de),A.viewport(oe),A.scissor(Te),A.setScissorTest(he),ge){let ke=H.get(y.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ke.__webglTexture,xe)}else if(We){let ke=Q;for(let Ke=0;Ke<y.textures.length;Ke++){let je=H.get(y.textures[Ke]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Ke,je.__webglTexture,xe,ke)}}else if(y!==null&&xe!==0){let ke=H.get(y.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ke.__webglTexture,xe)}Z=-1};function Kt(y){let Q=H.get(y);return(Q.__readFormat!==y.format||Q.__readType!==y.type)&&(Q.__readFormat=y.format,Q.__readType=y.type,Q.__formatReadable=p.textureFormatReadable(y.format),Q.__typeReadable=p.textureTypeReadable(y.type)),Q}this.readRenderTargetPixels=function(y,Q,xe,de,ge,We,et,ke=0){if(!(y&&y.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=H.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et],Array.isArray(Ke)&&(Ke=Ke[0])),Ke){A.bindFramebuffer(j.FRAMEBUFFER,Ke);try{let je=y.textures[ke],xt=je.format,R=je.type;y.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ke);let O=Kt(je);if(O.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(O.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=y.width-de&&xe>=0&&xe<=y.height-ge&&j.readPixels(Q,xe,de,ge,ce.convert(xt),ce.convert(R),We)}finally{let je=Y!==null?H.get(Y).__webglFramebuffer:null;A.bindFramebuffer(j.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(y,Q,xe,de,ge,We,et,ke=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=H.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et],Array.isArray(Ke)&&(Ke=Ke[0])),Ke)if(Q>=0&&Q<=y.width-de&&xe>=0&&xe<=y.height-ge){A.bindFramebuffer(j.FRAMEBUFFER,Ke);let je=y.textures[ke],xt=je.format,R=je.type;y.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ke);let O=Kt(je);if(O.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(O.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let X=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,X),j.bufferData(j.PIXEL_PACK_BUFFER,We.byteLength,j.STREAM_READ),j.readPixels(Q,xe,de,ge,ce.convert(xt),ce.convert(R),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let te=Y!==null?H.get(Y).__webglFramebuffer:null;A.bindFramebuffer(j.FRAMEBUFFER,te);let re=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await ou(j,re,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,X),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,We),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(X),j.deleteSync(re),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,Q=null,xe=0){let de=Math.pow(2,-xe),ge=Math.floor(y.image.width*de),We=Math.floor(y.image.height*de),et=Q!==null?Q.x:0,ke=Q!==null?Q.y:0;G.setTexture2D(y,0),j.copyTexSubImage2D(j.TEXTURE_2D,xe,0,0,et,ke,ge,We),A.unbindTexture()},this.copyTextureToTexture=function(y,Q,xe=null,de=null,ge=0,We=0){let et,ke,Ke,je,xt,R,O,X,te,re=y.isCompressedTexture?y.mipmaps[We]:y.image;if(xe!==null)et=xe.max.x-xe.min.x,ke=xe.max.y-xe.min.y,Ke=xe.isBox3?xe.max.z-xe.min.z:1,je=xe.min.x,xt=xe.min.y,R=xe.isBox3?xe.min.z:0;else{let wt=Math.pow(2,-ge);et=Math.floor(re.width*wt),ke=Math.floor(re.height*wt),y.isDataArrayTexture?Ke=re.depth:y.isData3DTexture?Ke=Math.floor(re.depth*wt):Ke=1,je=0,xt=0,R=0}de!==null?(O=de.x,X=de.y,te=de.z):(O=0,X=0,te=0);let be=ce.convert(Q.format),Ae=ce.convert(Q.type),we;Q.isData3DTexture?(G.setTexture3D(Q,0),we=j.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(G.setTexture2DArray(Q,0),we=j.TEXTURE_2D_ARRAY):(G.setTexture2D(Q,0),we=j.TEXTURE_2D),A.activeTexture(j.TEXTURE0),A.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Q.flipY),A.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),A.pixelStorei(j.UNPACK_ALIGNMENT,Q.unpackAlignment);let nt=A.getParameter(j.UNPACK_ROW_LENGTH),Ne=A.getParameter(j.UNPACK_IMAGE_HEIGHT),Xe=A.getParameter(j.UNPACK_SKIP_PIXELS),_t=A.getParameter(j.UNPACK_SKIP_ROWS),dt=A.getParameter(j.UNPACK_SKIP_IMAGES);A.pixelStorei(j.UNPACK_ROW_LENGTH,re.width),A.pixelStorei(j.UNPACK_IMAGE_HEIGHT,re.height),A.pixelStorei(j.UNPACK_SKIP_PIXELS,je),A.pixelStorei(j.UNPACK_SKIP_ROWS,xt),A.pixelStorei(j.UNPACK_SKIP_IMAGES,R);let zt=y.isDataArrayTexture||y.isData3DTexture,Ft=Q.isDataArrayTexture||Q.isData3DTexture;if(y.isDepthTexture){let wt=H.get(y),Jt=H.get(Q),oi=H.get(wt.__renderTarget),lt=H.get(Jt.__renderTarget);A.bindFramebuffer(j.READ_FRAMEBUFFER,oi.__webglFramebuffer),A.bindFramebuffer(j.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let vt=0;vt<Ke;vt++)zt&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,H.get(y).__webglTexture,ge,R+vt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,H.get(Q).__webglTexture,We,te+vt)),j.blitFramebuffer(je,xt,je+et,xt+ke,O,X,O+et,X+ke,j.DEPTH_BUFFER_BIT,j.NEAREST);A.bindFramebuffer(j.READ_FRAMEBUFFER,null),A.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ge!==0||y.isRenderTargetTexture||H.has(y)){let wt=H.get(y),Jt=H.get(Q);A.bindFramebuffer(j.READ_FRAMEBUFFER,K),A.bindFramebuffer(j.DRAW_FRAMEBUFFER,Me);for(let oi=0;oi<Ke;oi++)zt?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,wt.__webglTexture,ge,R+oi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,wt.__webglTexture,ge),Ft?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Jt.__webglTexture,We,te+oi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Jt.__webglTexture,We),ge!==0?j.blitFramebuffer(je,xt,je+et,xt+ke,O,X,O+et,X+ke,j.COLOR_BUFFER_BIT,j.NEAREST):Ft?j.copyTexSubImage3D(we,We,O,X,te+oi,je,xt,et,ke):j.copyTexSubImage2D(we,We,O,X,je,xt,et,ke);A.bindFramebuffer(j.READ_FRAMEBUFFER,null),A.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ft?y.isDataTexture||y.isData3DTexture?j.texSubImage3D(we,We,O,X,te,et,ke,Ke,be,Ae,re.data):Q.isCompressedArrayTexture?j.compressedTexSubImage3D(we,We,O,X,te,et,ke,Ke,be,re.data):j.texSubImage3D(we,We,O,X,te,et,ke,Ke,be,Ae,re):y.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,We,O,X,et,ke,be,Ae,re.data):y.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,We,O,X,re.width,re.height,be,re.data):j.texSubImage2D(j.TEXTURE_2D,We,O,X,et,ke,be,Ae,re);A.pixelStorei(j.UNPACK_ROW_LENGTH,nt),A.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ne),A.pixelStorei(j.UNPACK_SKIP_PIXELS,Xe),A.pixelStorei(j.UNPACK_SKIP_ROWS,_t),A.pixelStorei(j.UNPACK_SKIP_IMAGES,dt),We===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&j.generateMipmap(we),A.unbindTexture()},this.initRenderTarget=function(y){H.get(y).__webglFramebuffer===void 0&&G.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?G.setTextureCube(y,0):y.isData3DTexture?G.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?G.setTexture2DArray(y,0):G.setTexture2D(y,0),A.unbindTexture()},this.resetState=function(){D=0,B=0,Y=null,A.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};function xs(){let n=Math.PI/180,e=(I,p,A)=>Math.min(A,Math.max(p,I)),t=(I,p,A)=>{let W=e((A-I)/(p-I),0,1);return W*W*(3-2*W)},i=2,r={head:.41,neck:.025,torso:.25,legs:.3},s=i*r.legs,o=i*r.torso,a=i*r.neck,l=i*r.head,c={p:2.6,bump:l*.07};c.b=(l-c.bump)/2,c.a=c.b*1.3,c.c=c.b*1.1;let u={rx:o*.58,ry:o*.54,rz:o*.5,k:.12,cy:o*.5,shX:o*.66,shY:o*.74},m={bezelW:.74,bezelH:.6,bezelExp:3.6,glassW:.65,glassH:.488,glassExp:4.2,cy:-.015},d=.124;class h{constructor(p=0,A=0){this.x=p,this.y=A}set(p,A){return this.x=p,this.y=A,this}copy(p){return this.x=p.x,this.y=p.y,this}clone(){return new h(this.x,this.y)}addScaledVector(p,A){return this.x+=p.x*A,this.y+=p.y*A,this}normalize(){let p=Math.sqrt(this.x*this.x+this.y*this.y)||1;return this.x*=1/p,this.y*=1/p,this}dot(p){return this.x*p.x+this.y*p.y}equals(p){return p.x===this.x&&p.y===this.y}}class M{constructor(p=0,A=0,W=0){this.x=p,this.y=A,this.z=W}set(p,A,W){return this.x=p,this.y=A,this.z=W,this}copy(p){return this.x=p.x,this.y=p.y,this.z=p.z,this}clone(){return new M(this.x,this.y,this.z)}add(p){return this.x+=p.x,this.y+=p.y,this.z+=p.z,this}sub(p){return this.x-=p.x,this.y-=p.y,this.z-=p.z,this}subScalar(p){return this.x-=p,this.y-=p,this.z-=p,this}multiplyScalar(p){return this.x*=p,this.y*=p,this.z*=p,this}divideScalar(p){return this.multiplyScalar(1/p)}addScaledVector(p,A){return this.x+=p.x*A,this.y+=p.y*A,this.z+=p.z*A,this}subVectors(p,A){return this.x=p.x-A.x,this.y=p.y-A.y,this.z=p.z-A.z,this}cross(p){return this.crossVectors(this,p)}crossVectors(p,A){let W=p.x,H=p.y,G=p.z,S=A.x,f=A.y,N=A.z;return this.x=H*N-G*f,this.y=G*S-W*N,this.z=W*f-H*S,this}dot(p){return this.x*p.x+this.y*p.y+this.z*p.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}distanceToSquared(p){let A=this.x-p.x,W=this.y-p.y,H=this.z-p.z;return A*A+W*W+H*H}distanceTo(p){return Math.sqrt(this.distanceToSquared(p))}normalize(){return this.divideScalar(this.length()||1)}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}angleTo(p){let A=Math.sqrt(this.lengthSq()*p.lengthSq());if(A===0)return Math.PI/2;let W=this.dot(p)/A;return Math.acos(e(W,-1,1))}fromArray(p,A=0){return this.x=p[A],this.y=p[A+1],this.z=p[A+2],this}applyQuaternion(p){let A=this.x,W=this.y,H=this.z,G=p._x,S=p._y,f=p._z,N=p._w,se=2*(S*H-f*W),ee=2*(f*A-G*H),le=2*(G*W-S*A);return this.x=A+N*se+S*le-f*ee,this.y=W+N*ee+f*se-G*le,this.z=H+N*le+G*ee-S*se,this}applyMatrix3(p){let A=this.x,W=this.y,H=this.z;return this.x=p[0]*A+p[3]*W+p[6]*H,this.y=p[1]*A+p[4]*W+p[7]*H,this.z=p[2]*A+p[5]*W+p[8]*H,this}applyNormalMatrix(p){return this.applyMatrix3(p).normalize()}applyMatrix4(p){let A=this.x,W=this.y,H=this.z,G=1/(p[3]*A+p[7]*W+p[11]*H+p[15]);return this.x=(p[0]*A+p[4]*W+p[8]*H+p[12])*G,this.y=(p[1]*A+p[5]*W+p[9]*H+p[13])*G,this.z=(p[2]*A+p[6]*W+p[10]*H+p[14])*G,this}}class C{constructor(p=0,A=0,W=0,H=1){this._x=p,this._y=A,this._z=W,this._w=H}setFromAxisAngle(p,A){let W=A/2,H=Math.sin(W);return this._x=p.x*H,this._y=p.y*H,this._z=p.z*H,this._w=Math.cos(W),this}setFromUnitVectors(p,A){let W=p.dot(A)+1;W<1e-8?(W=0,Math.abs(p.x)>Math.abs(p.z)?(this._x=-p.y,this._y=p.x,this._z=0,this._w=W):(this._x=0,this._y=-p.z,this._z=p.y,this._w=W)):(this._x=p.y*A.z-p.z*A.y,this._y=p.z*A.x-p.x*A.z,this._z=p.x*A.y-p.y*A.x,this._w=W);let H=Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w);return H===0?(this._x=0,this._y=0,this._z=0,this._w=1):(H=1/H,this._x*=H,this._y*=H,this._z*=H,this._w*=H),this}}function v(I){let p=0;for(let A=0;A<I.length;A++)if(I[A]>=65535){p=65535;break}return p>=65535?new Uint32Array(I):new Uint16Array(I)}function g(I){let p=I.position,A=p.length,W=1/0,H=1/0,G=1/0,S=-1/0,f=-1/0,N=-1/0;for(let k=0;k<A;k+=3){let J=p[k],me=p[k+1],w=p[k+2];J<W&&(W=J),me<H&&(H=me),w<G&&(G=w),J>S&&(S=J),me>f&&(f=me),w>N&&(N=w)}let se=(W+S)*.5,ee=(H+f)*.5,le=(G+N)*.5,ae=0;for(let k=0;k<A;k+=3){let J=se-p[k],me=ee-p[k+1],w=le-p[k+2];ae=Math.max(ae,J*J+me*me+w*w)}return I.bbox=new Float64Array([W,H,G,S,f,N]),I.bsphere=new Float64Array([se,ee,le,Math.sqrt(ae)]),I}function E(I){let p=[I[0],I[1],I[2],I[4],I[5],I[6],I[8],I[9],I[10]],A=p[0],W=p[1],H=p[2],G=p[3],S=p[4],f=p[5],N=p[6],se=p[7],ee=p[8],le=ee*S-f*se,ae=f*N-ee*G,k=se*G-S*N,J=A*le+W*ae+H*k;if(J===0)return[0,0,0,0,0,0,0,0,0];let me=1/J;p[0]=le*me,p[1]=(H*se-ee*W)*me,p[2]=(f*W-H*S)*me,p[3]=ae*me,p[4]=(ee*A-H*N)*me,p[5]=(H*G-f*A)*me,p[6]=k*me,p[7]=(W*N-se*A)*me,p[8]=(S*A-W*G)*me;let w;return w=p[1],p[1]=p[3],p[3]=w,w=p[2],p[2]=p[6],p[6]=w,w=p[5],p[5]=p[7],p[7]=w,p}function b(I,p){let A=I.position,W=I.normal,H=new M;for(let G=0;G<A.length;G+=3)H.set(A[G],A[G+1],A[G+2]).applyMatrix4(p),A[G]=H.x,A[G+1]=H.y,A[G+2]=H.z;if(W){let G=E(p);for(let S=0;S<W.length;S+=3)H.set(W[S],W[S+1],W[S+2]).applyNormalMatrix(G),W[S]=H.x,W[S+1]=H.y,W[S+2]=H.z}return I.bbox&&g(I),I}function x(I,p){let A=Math.cos(p),W=Math.sin(p);return b(I,[1,0,0,0,0,A,W,0,0,-W,A,0,0,0,0,1])}function U(I,p,A,W){return b(I,[p,0,0,0,0,A,0,0,0,0,W,0,0,0,0,1])}function P(I,p,A,W){return b(I,[1,0,0,0,0,1,0,0,0,0,1,0,p,A,W,1])}function _(I=1,p=32,A=16,W=0,H=Math.PI*2,G=0,S=Math.PI){p=Math.max(3,Math.floor(p)),A=Math.max(2,Math.floor(A));let f=Math.min(G+S,Math.PI),N=0,se=[],ee=[],le=[],ae=[],k=[],J=new M,me=new M;for(let w=0;w<=A;w++){let F=[],$=w/A,ue=G+$*S,ce=I*Math.cos(ue),_e=Math.sqrt(I*I-ce*ce),Ce=0;w===0&&G===0?Ce=.5/p:w===A&&f===Math.PI&&(Ce=-.5/p);for(let Be=0;Be<=p;Be++){let pe=Be/p,Ie=W+pe*H;J.x=-_e*Math.cos(Ie),J.y=ce,J.z=_e*Math.sin(Ie),le.push(J.x,J.y,J.z),me.copy(J).normalize(),ae.push(me.x,me.y,me.z),k.push(pe+Ce,1-$),F.push(N++)}se.push(F)}for(let w=0;w<A;w++)for(let F=0;F<p;F++){let $=se[w][F+1],ue=se[w][F],ce=se[w+1][F],_e=se[w+1][F+1];(w!==0||G>0)&&ee.push($,ue,_e),(w!==A-1||f<Math.PI)&&ee.push(ue,ce,_e)}return{position:new Float32Array(le),normal:new Float32Array(ae),uv:new Float32Array(k),index:v(ee)}}function T(I,p=12,A=0,W=Math.PI*2){p=Math.floor(p),W=e(W,0,Math.PI*2);let H=[],G=[],S=[],f=[],N=[],se=1/p,ee=new M,le=new h,ae=new M,k=new M,J=new M,me=0,w=0;for(let F=0;F<=I.length-1;F++)switch(F){case 0:me=I[F+1].x-I[F].x,w=I[F+1].y-I[F].y,ae.x=w*1,ae.y=-me,ae.z=w*0,J.copy(ae),ae.normalize(),f.push(ae.x,ae.y,ae.z);break;case I.length-1:J.normalize(),f.push(J.x,J.y,J.z);break;default:me=I[F+1].x-I[F].x,w=I[F+1].y-I[F].y,ae.x=w*1,ae.y=-me,ae.z=w*0,k.copy(ae),ae.x+=J.x,ae.y+=J.y,ae.z+=J.z,ae.normalize(),f.push(ae.x,ae.y,ae.z),J.copy(k)}for(let F=0;F<=p;F++){let $=A+F*se*W,ue=Math.sin($),ce=Math.cos($);for(let _e=0;_e<=I.length-1;_e++){ee.x=I[_e].x*ue,ee.y=I[_e].y,ee.z=I[_e].x*ce,G.push(ee.x,ee.y,ee.z),le.x=F/p,le.y=_e/(I.length-1),S.push(le.x,le.y);let Ce=f[3*_e+0]*ue,Be=f[3*_e+1],pe=f[3*_e+0]*ce;N.push(Ce,Be,pe)}}for(let F=0;F<p;F++)for(let $=0;$<I.length-1;$++){let ue=$+F*I.length,ce=ue,_e=ue+I.length,Ce=ue+I.length+1,Be=ue+1;H.push(ce,_e,Be),H.push(Ce,Be,_e)}return{position:new Float32Array(G),normal:new Float32Array(N),uv:new Float32Array(S),index:v(H)}}function q(I=1,p=.4,A=12,W=48,H=Math.PI*2,G=0,S=Math.PI*2){A=Math.floor(A),W=Math.floor(W);let f=[],N=[],se=[],ee=[],le=new M,ae=new M,k=new M;for(let J=0;J<=A;J++){let me=G+J/A*S;for(let w=0;w<=W;w++){let F=w/W*H;ae.x=(I+p*Math.cos(me))*Math.cos(F),ae.y=(I+p*Math.cos(me))*Math.sin(F),ae.z=p*Math.sin(me),N.push(ae.x,ae.y,ae.z),le.x=I*Math.cos(F),le.y=I*Math.sin(F),k.subVectors(ae,le).normalize(),se.push(k.x,k.y,k.z),ee.push(w/W,J/A)}}for(let J=1;J<=A;J++)for(let me=1;me<=W;me++){let w=(W+1)*J+me-1,F=(W+1)*(J-1)+me-1,$=(W+1)*(J-1)+me,ue=(W+1)*J+me;f.push(w,F,ue),f.push(F,$,ue)}return{position:new Float32Array(N),normal:new Float32Array(se),uv:new Float32Array(ee),index:v(f)}}function z(I=1,p=1,A=1,W=32,H=1,G=!1,S=0,f=Math.PI*2){W=Math.floor(W),H=Math.floor(H);let N=[],se=[],ee=[],le=[],ae=[],k=0,J=0,me=[],w=A/2;{let $=new M,ue=new M,ce=0,_e=(p-I)/A;for(let Ce=0;Ce<=H;Ce++){let Be=[],pe=Ce/H,Ie=pe*(p-I)+I;for(let He=0;He<=W;He++){let Re=He/W,st=Re*f+S,at=Math.sin(st),mt=Math.cos(st);ue.x=Ie*at,ue.y=-pe*A+w,ue.z=Ie*mt,se.push(ue.x,ue.y,ue.z),$.set(at,_e,mt).normalize(),ee.push($.x,$.y,$.z),le.push(Re,1-pe),Be.push(k++)}me.push(Be)}for(let Ce=0;Ce<W;Ce++)for(let Be=0;Be<H;Be++){let pe=me[Be][Ce],Ie=me[Be+1][Ce],He=me[Be+1][Ce+1],Re=me[Be][Ce+1];(I>0||Be!==0)&&(N.push(pe,Ie,Re),ce+=3),(p>0||Be!==H-1)&&(N.push(Ie,He,Re),ce+=3)}ae.push({start:J,count:ce,materialIndex:0}),J+=ce}function F($){let ue=k,ce=new h,_e=new M,Ce=0,Be=$===!0?I:p,pe=$===!0?1:-1;for(let He=1;He<=W;He++)se.push(0,w*pe,0),ee.push(0,pe,0),le.push(.5,.5),k++;let Ie=k;for(let He=0;He<=W;He++){let Re=He/W,st=Re*f+S,at=Math.cos(st),mt=Math.sin(st);_e.x=Be*mt,_e.y=w*pe,_e.z=Be*at,se.push(_e.x,_e.y,_e.z),ee.push(0,pe,0),ce.x=at*.5+.5,ce.y=mt*.5*pe+.5,le.push(ce.x,ce.y),k++}for(let He=0;He<W;He++){let Re=ue+He,st=Ie+He;$===!0?N.push(st,st+1,Re):N.push(st+1,st,Re),Ce+=3}ae.push({start:J,count:Ce,materialIndex:$===!0?1:2}),J+=Ce}return G===!1&&(I>0&&F(!0),p>0&&F(!1)),{position:new Float32Array(se),normal:new Float32Array(ee),uv:new Float32Array(le),index:v(N),groups:ae}}function L(I=1,p=1,A=4,W=8,H=1){p=Math.max(0,p),A=Math.max(1,Math.floor(A)),W=Math.max(3,Math.floor(W)),H=Math.max(1,Math.floor(H));let G=[],S=[],f=[],N=[],se=p/2,ee=Math.PI/2*I,le=p,ae=2*ee+le,k=A*2+H,J=W+1,me=new M,w=new M;for(let F=0;F<=k;F++){let $=0,ue=0,ce=0,_e=0;if(F<=A){let pe=F/A,Ie=pe*Math.PI/2;ue=-se-I*Math.cos(Ie),ce=I*Math.sin(Ie),_e=-I*Math.cos(Ie),$=pe*ee}else if(F<=A+H){let pe=(F-A)/H;ue=-se+pe*p,ce=I,_e=0,$=ee+pe*le}else{let pe=(F-A-H)/A,Ie=pe*Math.PI/2;ue=se+I*Math.sin(Ie),ce=I*Math.cos(Ie),_e=I*Math.sin(Ie),$=ee+le+pe*ee}let Ce=Math.max(0,Math.min(1,$/ae)),Be=0;F===0?Be=.5/W:F===k&&(Be=-.5/W);for(let pe=0;pe<=W;pe++){let Ie=pe/W,He=Ie*Math.PI*2,Re=Math.sin(He),st=Math.cos(He);w.x=-ce*st,w.y=ue,w.z=ce*Re,S.push(w.x,w.y,w.z),me.set(-ce*st,_e,ce*Re).normalize(),f.push(me.x,me.y,me.z),N.push(Ie+Be,Ce)}if(F>0){let pe=(F-1)*J;for(let Ie=0;Ie<W;Ie++){let He=pe+Ie,Re=pe+Ie+1,st=F*J+Ie,at=F*J+Ie+1;G.push(He,Re,st),G.push(Re,at,st)}}}return{position:new Float32Array(S),normal:new Float32Array(f),uv:new Float32Array(N),index:v(G)}}function fe(I=1,p=1,A=1,W=2,H=.1){let G=W*2+1;H=Math.min(I/2,p/2,A/2,H);let S=[],f=[],N=[],se=[],ee=[],le=0,ae=0;function k(at,mt,gi,Ni,Ot,xi,Ei,si,Ht,fi,ze){let it=xi/Ht,gt=Ei/fi,ut=xi/2,ot=Ei/2,kt=si/2,Tt=Ht+1,Yt=fi+1,di=0,jt=0,Xt=new M;for(let Kt=0;Kt<Yt;Kt++){let y=Kt*gt-ot;for(let Q=0;Q<Tt;Q++){let xe=Q*it-ut;Xt[at]=xe*Ni,Xt[mt]=y*Ot,Xt[gi]=kt,f.push(Xt.x,Xt.y,Xt.z),Xt[at]=0,Xt[mt]=0,Xt[gi]=si>0?1:-1,N.push(Xt.x,Xt.y,Xt.z),se.push(Q/Ht,1-Kt/fi),di+=1}}for(let Kt=0;Kt<fi;Kt++)for(let y=0;y<Ht;y++){let Q=le+y+Tt*Kt,xe=le+y+Tt*(Kt+1),de=le+(y+1)+Tt*(Kt+1),ge=le+(y+1)+Tt*Kt;S.push(Q,xe,ge),S.push(xe,de,ge),jt+=6}ee.push({start:ae,count:jt,materialIndex:ze}),ae+=jt,le+=di}k("z","y","x",-1,-1,1,1,1,G,G,0),k("z","y","x",1,-1,1,1,-1,G,G,1),k("x","z","y",1,1,1,1,1,G,G,2),k("x","z","y",1,-1,1,1,-1,G,G,3),k("x","y","z",1,-1,1,1,1,G,G,4),k("x","y","z",-1,-1,1,1,-1,G,G,5);let J=new Float32Array(f),me=new Float32Array(N),w=new Float32Array(se),F=v(S),$=new Float32Array(F.length*3),ue=new Float32Array(F.length*3),ce=new Float32Array(F.length*2);for(let at=0;at<F.length;at++){let mt=F[at];$[at*3]=J[mt*3],$[at*3+1]=J[mt*3+1],$[at*3+2]=J[mt*3+2],ue[at*3]=me[mt*3],ue[at*3+1]=me[mt*3+1],ue[at*3+2]=me[mt*3+2],ce[at*2]=w[mt*2],ce[at*2+1]=w[mt*2+1]}let _e=new M;function Ce(at,mt,gi,Ni,Ot,xi){let Ei=2*Math.PI*Ot/4,si=Math.max(xi-2*Ot,0),Ht=Math.PI/4;_e.copy(mt),_e[Ni]=0,_e.normalize();let fi=.5*Ei/(Ei+si),ze=1-_e.angleTo(at)/Ht;return Math.sign(_e[gi])===1?ze*fi:si/(Ei+si)+fi+fi*(1-ze)}let Be=new M,pe=new M,Ie=new M(I,p,A).divideScalar(2).subScalar(H),He=$.length/6,Re=new M,st=.5/G;for(let at=0,mt=0;at<$.length;at+=3,mt+=2)switch(Be.fromArray($,at),pe.copy(Be),pe.x-=Math.sign(pe.x)*st,pe.y-=Math.sign(pe.y)*st,pe.z-=Math.sign(pe.z)*st,pe.normalize(),$[at]=Ie.x*Math.sign(Be.x)+pe.x*H,$[at+1]=Ie.y*Math.sign(Be.y)+pe.y*H,$[at+2]=Ie.z*Math.sign(Be.z)+pe.z*H,ue[at]=pe.x,ue[at+1]=pe.y,ue[at+2]=pe.z,Math.floor(at/He)){case 0:Re.set(1,0,0),ce[mt]=Ce(Re,pe,"z","y",H,A),ce[mt+1]=1-Ce(Re,pe,"y","z",H,p);break;case 1:Re.set(-1,0,0),ce[mt]=1-Ce(Re,pe,"z","y",H,A),ce[mt+1]=1-Ce(Re,pe,"y","z",H,p);break;case 2:Re.set(0,1,0),ce[mt]=1-Ce(Re,pe,"x","z",H,I),ce[mt+1]=Ce(Re,pe,"z","x",H,A);break;case 3:Re.set(0,-1,0),ce[mt]=1-Ce(Re,pe,"x","z",H,I),ce[mt+1]=1-Ce(Re,pe,"z","x",H,A);break;case 4:Re.set(0,0,1),ce[mt]=1-Ce(Re,pe,"x","y",H,I),ce[mt+1]=1-Ce(Re,pe,"y","x",H,p);break;case 5:Re.set(0,0,-1),ce[mt]=Ce(Re,pe,"x","y",H,I),ce[mt+1]=1-Ce(Re,pe,"y","x",H,p);break}return{position:$,normal:ue,uv:ce,groups:ee}}function ye(I=1,p=32,A=0,W=Math.PI*2){p=Math.max(3,p);let H=[],G=[0,0,0],S=[0,0,1],f=[.5,.5],N=new M,se=new h;for(let ee=0,le=3;ee<=p;ee++,le+=3){let ae=A+ee/p*W;N.x=I*Math.cos(ae),N.y=I*Math.sin(ae),G.push(N.x,N.y,N.z),S.push(0,0,1),se.x=(G[le]/I+1)/2,se.y=(G[le+1]/I+1)/2,f.push(se.x,se.y)}for(let ee=1;ee<=p;ee++)H.push(ee,ee+1,0);return{position:new Float32Array(G),normal:new Float32Array(S),uv:new Float32Array(f),index:v(H)}}function K(I=1,p=1,A=1,W=1){let H=I/2,G=p/2,S=Math.floor(A),f=Math.floor(W),N=S+1,se=f+1,ee=I/S,le=p/f,ae=[],k=[],J=[],me=[];for(let w=0;w<se;w++){let F=w*le-G;for(let $=0;$<N;$++){let ue=$*ee-H;k.push(ue,-F,0),J.push(0,0,1),me.push($/S,1-w/f)}}for(let w=0;w<f;w++)for(let F=0;F<S;F++){let $=F+N*w,ue=F+N*(w+1),ce=F+1+N*(w+1),_e=F+1+N*w;ae.push($,ue,_e),ae.push(ue,ce,_e)}return{position:new Float32Array(k),normal:new Float32Array(J),uv:new Float32Array(me),index:v(ae)}}let Me="AQDPz87Ny8rJycjHxsXExMPCwsHAwL++vr28vLu6urm4uLe2trW0tLOysrGwsK+urq2srKuqqKempqWkgYB/f359fXx7enl4eHd2c3JxcXBvb25tbWxra2ppaWhnVlVUVFNSUlFQUE9OTk1MTEtKSUhHR0ZFRENCQkFAQD8+Pj08PDs6Ojk4ODc2NjU0NDMyIiEgIB8eHh0cHBsaGhkYGBcWFBMSERAPDw4NDQwLCwoJCQgHBwYFBQQDAwIBAc/NzMvJx8bExMLAwL68vLq4uLa0sK6sqaimf317eHZ1c3Fvb21ra2lnV1ZUVFJQUE5MTEpJSUdFREJAPjw6Ojg2NjQyIyIgIB4cHBoYFBIREQ8NCwkHBwUDAwHNzMnHx8TAwLy4uLSysKyqf3t6eHV0dHNvb2tnWFdUVFBMTElFREA+Pjo2NjIxJCMgIBwYEQ0LCwcDA83MzMfAwLiysrCqf3p4eHRvb2dmWVhUVExFRD42NjEwJSQgIBgWEQsDA8zAwLKqeG9mWllUVEVERDYwJiUgIBYVFBEDA8Cqf3hmW1pUVEQwJyYgIBUUFAOqgX9mXFtUVDAvKCcgIBSqgoFmXVxUVC8uKSggIKqpgmZlXl1UVC4tKikgIKmmgmVkX15UVC0sKyogIKakgmRjYF9UVCwrIKSjgmNiYWBUIKOig4JiYmFUIKKhg2JUKyChhINUK6GghFQrK6CfhYQrK5+ehoUrK56dh4YrK52ciIcrK5ybiYgrK5uaiokrK5qZi4orK5mYjIsrK5iXjYwrK5eWjo0rK5aVj44rK5WUkI8rK5STkZArK5OSkpEr",D="AQCbiomIiIeGhoWEhIOCgoGAgH9+fn18enl4dXRzcnFwcG9ubm1sbGtqamloaGdmTUxLS0pJSUhHRURDQ0JBQD8+Pj08PDs6Ojk4ODc2NjU0NDMyMC8uLi0sLCsqKikoJyYlJCMiIiEgIB8eHh0cHBsaGhkYGBcWFRQTEA8ODg0MDAsKCgkICAcGBgUEBAMCAgGbi4qIiIaEhIKAfnx7enh3dnVzcnBubmxqamhmSUdGRkVDQUA+Pjw6Ojg2NjQyLiwqKCclJCIgIB4cHBoYFRMSERAODgwKCggGBgQCApuajIuIiISAfnt6end2dnNycm5qamZlSUZDQT46OjYyLiooKCUkJCAcHBgWFRIRDgoGBgKajYyIiIB+dnJqamVkSUNBQToyKCQcHBYVFREODgaajo2IiH56enZqamRjSUEyLigcHBUODpqZj46IiHpqamNiS0kyMC4cHA6ZkI+IiGpiTUsyMTAcHJmYkZCIiGJhTk0yMjEcHJiXkpGIiGFgTjIcHJeWk5KIiGBfT04cHJaVlJOIiF9eUE8cHJWUlIheUVAclF5dUlEclF1cU1IclFxbVFMclFtaVByUlFpZVVSUlFlYVlWUlFhXV1aU";function B(I){let p=typeof atob=="function"?atob(I):Buffer.from(I,"base64").toString("binary"),A=[];for(let W=0;W<p.length;W+=3)A.push([p.charCodeAt(W),p.charCodeAt(W+1),p.charCodeAt(W+2)]);return A}function Y(I){let p=Array.from({length:I.length},(G,S)=>S),A=[],W=(G,S,f)=>(S.x-G.x)*(f.y-G.y)-(S.y-G.y)*(f.x-G.x),H=p.length*3;for(;p.length>3&&H-- >0;){let G=!1;for(let S of[-1e-11,1e-12]){for(let f=0;f<p.length;f++){let N=p[(f-1+p.length)%p.length],se=p[f],ee=p[(f+1)%p.length],le=I[N],ae=I[se],k=I[ee];if(W(le,ae,k)>S)continue;let J=!1;for(let me=0;me<p.length;me++){let w=p[me];if(w===N||w===se||w===ee)continue;let F=I[w];if(W(le,ae,F)<=1e-12&&W(ae,k,F)<=1e-12&&W(k,le,F)<=1e-12){J=!0;break}}if(!J){A.push([ee,se,N]),p.splice(f,1),G=!0;break}}if(G)break}if(!G)break}return p.length===3&&A.push([p[2],p[1],p[0]]),A}function Z(I=!1){let p=[[47,24],[87,47.1],[87,92],[50,113.4],[50,94.4],[71,82.2],[71,56.9],[30.5,33.5]],A=[[13,69.4],[31,59],[47,68.2],[29,78.6],[29,125],[13,115.8]],W=50,H=74.5,G=1/50.5,S=1.8,f=I?4:8,N=I?5:18,se=(ee,le)=>{let ae=ee.length,k=[],J=(ue,ce,_e)=>{for(let Ce=0;Ce<_e;Ce++){let Be=Ce/_e;k.push([ue[0]+(ce[0]-ue[0])*Be,ue[1]+(ce[1]-ue[1])*Be])}},me=ee.map((ue,ce)=>{let _e=ee[(ce-1+ae)%ae],Ce=ee[(ce+1)%ae],Be=_e[0]-ue[0],pe=_e[1]-ue[1],Ie=Math.hypot(Be,pe),He=Ce[0]-ue[0],Re=Ce[1]-ue[1],st=Math.hypot(He,Re),at=Math.min(S,Ie*.3,st*.3);return{p0:[ue[0]+Be/Ie*at,ue[1]+pe/Ie*at],c:ue,p1:[ue[0]+He/st*at,ue[1]+Re/st*at]}});for(let ue=0;ue<ae;ue++){let{p0:ce,c:_e,p1:Ce}=me[ue],Be=me[(ue+1)%ae];for(let pe=0;pe<=f;pe++){let Ie=pe/f,He=1-Ie;k.push([He*He*ce[0]+2*He*Ie*_e[0]+Ie*Ie*Ce[0],He*He*ce[1]+2*He*Ie*_e[1]+Ie*Ie*Ce[1]])}J(Ce,Be.p0,N)}let w=[],F=null,$=(ue,ce)=>{let _e=new h(ue,ce);F&&F.equals(_e)||(w.push(_e),F=_e)};return k.forEach(([ue,ce])=>$((ue-W)*G,(H-ce)*G)),$(w[0].x,w[0].y),{pts:w,faces:I?null:B(le)}};return{bowl:se(p,Me),stem:se(A,D)}}function ne(I,p){let A=[],W=[],H=[],G=[],f=p.depth,N=!0,se=p.bevelThickness,ee=p.bevelSize,le=0,ae=p.bevelSegments??10,k=I.pts.map(ze=>ze.clone()),J=0;for(let ze=k.length-1,it=0;it<k.length;ze=it++)J+=k[ze].x*k[it].y-k[it].x*k[ze].y;J*.5>=0&&(k=k.reverse());let me=1e-20,w=k[0];for(let ze=1;ze<=k.length;ze++){let it=ze%k.length,gt=k[it],ut=gt.x-w.x,ot=gt.y-w.y,kt=ut*ut+ot*ot,Tt=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(w.x),Math.abs(w.y));if(kt<=me*Tt*Tt){k.splice(it,1),ze--;continue}w=gt}let F=k,$=k.length,ue=(ze,it,gt)=>ze.clone().addScaledVector(it,gt);function ce(ze,it,gt){let ut,ot,kt,Tt=ze.x-it.x,Yt=ze.y-it.y,di=gt.x-ze.x,jt=gt.y-ze.y,Xt=Tt*Tt+Yt*Yt,Kt=Tt*jt-Yt*di;if(Math.abs(Kt)>Number.EPSILON){let y=Math.sqrt(Xt),Q=Math.sqrt(di*di+jt*jt),xe=it.x-Yt/y,de=it.y+Tt/y,ge=gt.x-jt/Q,We=gt.y+di/Q,et=((ge-xe)*jt-(We-de)*di)/(Tt*jt-Yt*di);ut=xe+Tt*et-ze.x,ot=de+Yt*et-ze.y;let ke=ut*ut+ot*ot;if(ke<=2)return new h(ut,ot);kt=Math.sqrt(ke/2)}else{let y=!1;Tt>Number.EPSILON?di>Number.EPSILON&&(y=!0):Tt<-Number.EPSILON?di<-Number.EPSILON&&(y=!0):Math.sign(Yt)===Math.sign(jt)&&(y=!0),y?(ut=-Yt,ot=Tt,kt=Math.sqrt(Xt)):(ut=Tt,ot=Yt,kt=Math.sqrt(Xt/2))}return new h(ut/kt,ot/kt)}let _e=[];for(let ze=0,it=F.length,gt=it-1,ut=ze+1;ze<it;ze++,gt++,ut++)gt===it&&(gt=0),ut===it&&(ut=0),_e[ze]=ce(F[ze],F[gt],F[ut]);let Ce=_e.concat(),Be=(ze,it,gt)=>{G.push(ze,it,gt)};for(let ze=0;ze<ae;ze++){let it=ze/ae,gt=se*Math.cos(it*Math.PI/2),ut=ee*Math.sin(it*Math.PI/2)+le;for(let ot=0,kt=F.length;ot<kt;ot++){let Tt=ue(F[ot],_e[ot],ut);Be(Tt.x,Tt.y,-gt)}}let pe=I.faces||Y(F),Ie=pe.length,He=ee+le;for(let ze=0;ze<$;ze++){let it=N?ue(k[ze],Ce[ze],He):k[ze];Be(it.x,it.y,0)}for(let ze=1;ze<=1;ze++)for(let it=0;it<$;it++){let gt=N?ue(k[it],Ce[it],He):k[it];Be(gt.x,gt.y,f/1*ze)}for(let ze=ae-1;ze>=0;ze--){let it=ze/ae,gt=se*Math.cos(it*Math.PI/2),ut=ee*Math.sin(it*Math.PI/2)+le;for(let ot=0,kt=F.length;ot<kt;ot++){let Tt=ue(F[ot],_e[ot],ut);Be(Tt.x,Tt.y,f+gt)}}let Re=ze=>{A.push(G[ze*3],G[ze*3+1],G[ze*3+2])},st=ze=>{W.push(ze.x,ze.y)};function at(ze,it,gt){Re(ze),Re(it),Re(gt);let ut=A.length/3,ot=ut-3,kt=ut-2,Tt=ut-1;st(new h(A[ot*3],A[ot*3+1])),st(new h(A[kt*3],A[kt*3+1])),st(new h(A[Tt*3],A[Tt*3+1]))}function mt(ze,it,gt,ut){Re(ze),Re(it),Re(ut),Re(it),Re(gt),Re(ut);let ot=A.length/3,kt=ot-6,Tt=ot-3,Yt=ot-2,di=ot-1,jt=A[kt*3],Xt=A[kt*3+1],Kt=A[kt*3+2],y=A[Tt*3],Q=A[Tt*3+1],xe=A[Tt*3+2],de=A[Yt*3],ge=A[Yt*3+1],We=A[Yt*3+2],et=A[di*3],ke=A[di*3+1],Ke=A[di*3+2],je=Math.abs(Xt-Q)<Math.abs(jt-y)?[new h(jt,1-Kt),new h(y,1-xe),new h(de,1-We),new h(et,1-Ke)]:[new h(Xt,1-Kt),new h(Q,1-xe),new h(ge,1-We),new h(ke,1-Ke)];st(je[0]),st(je[1]),st(je[3]),st(je[1]),st(je[2]),st(je[3])}{let ze=A.length/3,it=0,gt=$*it;for(let ut=0;ut<Ie;ut++){let ot=pe[ut];at(ot[2]+gt,ot[1]+gt,ot[0]+gt)}it=1+ae*2,gt=$*it;for(let ut=0;ut<Ie;ut++){let ot=pe[ut];at(ot[0]+gt,ot[1]+gt,ot[2]+gt)}H.push({start:ze,count:A.length/3-ze,materialIndex:0})}{let ze=A.length/3,it=F.length;for(;--it>=0;){let gt=it,ut=it-1;ut<0&&(ut=F.length-1);for(let ot=0,kt=1+ae*2;ot<kt;ot++){let Tt=$*ot,Yt=$*(ot+1);mt(gt+Tt,ut+Tt,ut+Yt,gt+Yt)}}H.push({start:ze,count:A.length/3-ze,materialIndex:1})}let gi=new Float32Array(A),Ni=new Float32Array(W),Ot=new Float32Array(gi.length),xi=new M,Ei=new M,si=new M,Ht=new M,fi=new M;for(let ze=0,it=gi.length;ze<it;ze+=9)xi.fromArray(gi,ze),Ei.fromArray(gi,ze+3),si.fromArray(gi,ze+6),Ht.subVectors(si,Ei),fi.subVectors(xi,Ei),Ht.cross(fi),Ot[ze]=Ht.x,Ot[ze+1]=Ht.y,Ot[ze+2]=Ht.z,Ot[ze+3]=Ht.x,Ot[ze+4]=Ht.y,Ot[ze+5]=Ht.z,Ot[ze+6]=Ht.x,Ot[ze+7]=Ht.y,Ot[ze+8]=Ht.z;for(let ze=0,it=Ot.length;ze<it;ze+=3)xi.fromArray(Ot,ze).normalize(),Ot[ze]=xi.x,Ot[ze+1]=xi.y,Ot[ze+2]=xi.z;return{position:gi,normal:Ot,uv:Ni,groups:H}}let oe=Array.from({length:7},()=>new M);function Te(I,p,A,W){I(p,A);let[H,G,S,f,N,se,ee]=oe;H.set(0,1,0),Math.abs(p.y)>.9&&H.set(1,0,0),H.cross(p).normalize(),G.crossVectors(p,H);let le=.001,ae=I(S.copy(p).addScaledVector(H,le).normalize(),f),k=I(S.copy(p).addScaledVector(H,-le).normalize(),N),J=I(S.copy(p).addScaledVector(G,le).normalize(),se),me=I(S.copy(p).addScaledVector(G,-le).normalize(),ee);return W.crossVectors(ae.sub(k),J.sub(me)).normalize(),W.dot(p)<0&&W.negate(),A}function he(I,p,A=!0){let W=I.position,H=I.normal,G=W.length/3,S=A?new Float32Array(G*3):null,f=new M,N=new M,se=new M;for(let ee=0;ee<G;ee++){let le=ee*3;f.set(W[le],W[le+1],W[le+2]).normalize(),S&&(S[le]=f.x,S[le+1]=f.y,S[le+2]=f.z),Te(p,f,N,se),W[le]=N.x,W[le+1]=N.y,W[le+2]=N.z,H[le]=se.x,H[le+1]=se.y,H[le+2]=se.z}return S&&(I.sDir=S),g(I),I}let ie=(I,p,A,W)=>(H,G)=>{let S=Math.pow(Math.abs(H.x)**W+Math.abs(H.y)**W+Math.abs(H.z)**W,-1/W);return G.set(I*H.x*S,p*H.y*S,A*H.z*S)},Ee=(I,p,A,W,H=48,G=32,S=!0)=>he(_(1,H,G),ie(I,p,A,W),S);function Pe(I,p,A,W,H){let G=(W-p)*.5,S=(H-A)*.5,f=I*I,N=I*f;return(2*A-2*W+G+S)*N+(-3*A+3*W-2*G-S)*f+G*I+A}function Ge(I,p=64){let A=[];for(let W=0;W<=p;W++){let H=W/p,G=(I.length-1)*H,S=Math.floor(G),f=G-S,N=I[S===0?S:S-1],se=I[S],ee=I[S>I.length-2?I.length-1:S+1],le=I[S>I.length-3?I.length-1:S+2];A.push(new h(Pe(f,N.x,se.x,ee.x,le.x),Pe(f,N.y,se.y,ee.y,le.y)))}return A}function Le(I,p,A,W=4.2,H=72,G=112){let S=[],f=Math.min(W,4.5);for(let N=H;N>=0;N--){let se=.5-.5*Math.cos(Math.PI*N/H),ee=Math.pow(Math.max(0,1-Math.abs(2*se-1)**f),1/f);S.push(new h(Math.max(1e-4,(I+(p-I)*se)*ee),-A*se))}return T(S,G)}function Ye(I,p,A){let W=Math.imul(I,73856093)^Math.imul(p,19349663)^Math.imul(A,83492791);return W=Math.imul(W^W>>>13,1274126177),W^=W>>>16,(W>>>0)/4294967296}function $e(I,p,A,W,H){let G=new Float32Array(I*I),S=1,f=0;for(let N=0;N<W;N++){let se=p<<N,ee=A<<N;for(let le=0;le<I;le++){let ae=le/I*ee,k=Math.floor(ae),J=ae-k,me=J*J*(3-2*J),w=(k+1)%ee;for(let F=0;F<I;F++){let $=F/I*se,ue=Math.floor($),ce=$-ue,_e=ce*ce*(3-2*ce),Ce=(ue+1)%se,Be=Ye(ue,k,H+N),pe=Ye(Ce,k,H+N),Ie=Ye(ue,w,H+N),He=Ye(Ce,w,H+N),Re=Be+(pe-Be)*_e,st=Ie+(He-Ie)*_e;G[le*I+F]+=S*(Re+(st-Re)*me)}}f+=S,S*=.5}for(let N=0;N<G.length;N++)G[N]/=f;return G}function Fe(I,p,A){let W=new Uint8Array(p*p*4);for(let H=0;H<p;H++)for(let G=0;G<p;G++){let S=I[H*p+(G+1)%p]-I[H*p+(G-1+p)%p],f=I[(H+1)%p*p+G]-I[(H-1+p)%p*p+G],N=-S*A,se=-f*A,ee=Math.hypot(N,se,1),le=(H*p+G)*4;W[le]=(N/ee*.5+.5)*255,W[le+1]=(se/ee*.5+.5)*255,W[le+2]=(1/ee*.5+.5)*255,W[le+3]=255}return W}function qe(I,p,A,W){let H=new Uint8Array(p*p*4);for(let G=0;G<p*p;G++){let S=(A+(W-A)*I[G])*255;H[G*4]=H[G*4+1]=H[G*4+2]=S,H[G*4+3]=255}return H}function pt(I,p){let A=c.p,W=Math.pow(Math.abs(I.x)**A+Math.abs(I.y)**A+Math.abs(I.z)**A,-1/A);return p.set(c.a*I.x*W,c.b*I.y*W,c.c*I.z*W),I.y>0&&(p.y+=c.bump*t(.72,.05,Math.hypot(I.x*.9,I.z*1.1))),p}function Se(I,p){let A=c.p;return c.c*Math.pow(Math.max(0,1-Math.abs(I/c.a)**A-Math.abs(p/c.b)**A),1/A)}function Ue(I,p,A,W,H){let G=Se(I,p),S=.001,f=(Se(I+S,p)-Se(I-S,p))/(2*S),N=(Se(I,p+S)-Se(I,p-S))/(2*S);return H.set(-f,-N,1).normalize(),W.set(I+H.x*A,p+H.y*A,G+H.z*A)}function Oe(I,p,A,W,H,G=3e-4,S=36,f=240){let N=[],se=[],ee=[],le=[],ae=new M,k=new M,J=new M,me=new M;for(let w=0;w<=S;w++){let F=w/S,$=F<.7?F/.7*.92:.92+.08*t(0,1,(F-.7)/.3),ue=$>.92?($-.92)/.08*Math.PI*.5:0,ce=G+(W-G)*Math.cos(ue),_e=.24*Math.sin(ue);for(let Ce=0;Ce<=f;Ce++){let Be=2*Math.PI*Ce/f,pe=Math.cos(Be),Ie=Math.sin(Be),He=Math.sign(pe)*Math.abs(pe)**(2/A),Re=Math.sign(Ie)*Math.abs(Ie)**(2/A);Ue($*He*I/2,$*Re*p/2+H,ce,ae,k),_e>0&&(J.set(He*I,Re*p,0).normalize(),me.copy(J).addScaledVector(k,-J.dot(k)).normalize(),k.addScaledVector(me,_e).normalize()),N.push(ae.x,ae.y,ae.z),se.push(k.x,k.y,k.z),ee.push($*He*.5+.5,$*Re*.5+.5)}}for(let w=0;w<S;w++)for(let F=0;F<f;F++){let $=w*(f+1)+F,ue=$+1,ce=$+f+1,_e=ce+1;le.push($,ce,ue,ue,ce,_e)}return{position:new Float32Array(N),normal:new Float32Array(se),uv:new Float32Array(ee),index:v(le)}}function Ze(I,p){let A=1+u.k*I.y;return p.set(I.x*u.rx*A,u.cy+I.y*u.ry,I.z*u.rz*A)}function Ve(I,p){return p.set(I.x/u.rx**2,(I.y-u.cy)/u.ry**2,I.z/u.rz**2).normalize()}function ft(){let I=(1+Math.sqrt(5))/2,p=[];for(let w of[[0,1,3*I],[1,2+I,2*I],[I,2,I**3]])for(let F of w[0]?[1,-1]:[1])for(let $ of[1,-1])for(let ue of[1,-1]){let ce=[w[0]*F,w[1]*$,w[2]*ue];p.push(new M(ce[0],ce[1],ce[2]),new M(ce[1],ce[2],ce[0]),new M(ce[2],ce[0],ce[1]))}let A=[];for(let w=0;w<p.length;w++)for(let F=w+1;F<p.length;F++)p[w].distanceTo(p[F])<2.01&&A.push([w,F]);let W=new M(0,.12,1).normalize(),H=new M(1,0,0).addScaledVector(W,-W.x).normalize(),G=new M().crossVectors(W,H),S=new C().setFromUnitVectors(new M(0,1,I).normalize(),W),f=p.map(w=>w.clone().normalize().applyQuaternion(S)),N=w=>Math.atan2(w.dot(G),w.dot(H)),se=[...f].sort((w,F)=>F.dot(W)-w.dot(W)).slice(0,5),ee=new C().setFromAxisAngle(W,Math.PI/2-N(se[0]));f.forEach(w=>w.applyQuaternion(ee)),se.sort((w,F)=>N(w)-N(F));let le=f.map(()=>[]);for(let[w,F]of A)le[w].push(F),le[F].push(w);let ae=[W.clone().divideScalar(W.dot(se[0]))],k=new M,J=new M,me=new M;for(let w=0;w<f.length;w++)for(let F of le[w])for(let $ of le[w])if(F<$){J.subVectors(f[F],f[w]),me.subVectors(f[$],f[w]),k.crossVectors(J,me).normalize(),k.dot(f[w])<0&&k.negate();let ue=k.dot(f[w]);ue>.85&&f.every(ce=>k.dot(ce)<=ue+1e-4)&&ae.every(ce=>ce.clone().normalize().dot(k)<.99)&&ae.push(k.clone().divideScalar(ue))}return{faces:ae,n0:W,right:H,up:G}}function rt(I,p,A,W){let H=I.position,G=I.normal,S=H.length/3,f=new M,N=new M,se=new M,ee=new M,le=new M,ae=new M;for(let k=0;k<S;k++){let J=k*3,me=H[J]*A,w=H[J+1]*A,F=(H[J+2]+W)*A;f.copy(p.n0).addScaledVector(p.right,me/u.rx).addScaledVector(p.up,w/u.rx).normalize(),Te(Ze,f,N,se),N.addScaledVector(se,6e-4+F),ee.copy(p.right).addScaledVector(se,-p.right.dot(se)).normalize(),le.crossVectors(se,ee),ae.set(0,0,0).addScaledVector(ee,G[J]).addScaledVector(le,G[J+1]).addScaledVector(se,G[J+2]).normalize(),H[J]=N.x,H[J+1]=N.y,H[J+2]=N.z,G[J]=ae.x,G[J+1]=ae.y,G[J+2]=ae.z}return g(I),I}function bt(I,p,A=128,W=20){let H=Math.min(p*.46,I*.46),G=[new h(1e-4,-p/2)];for(let S=0;S<=W;S++){let f=-Math.PI/2+S/W*Math.PI/2;G.push(new h(I-H+H*Math.cos(f),-p/2+H+H*Math.sin(f)))}for(let S=0;S<=W;S++){let f=S/W*Math.PI/2;G.push(new h(I-H+H*Math.cos(f),p/2-H+H*Math.sin(f)))}return G.push(new h(1e-4,p/2)),T(G,A)}function Mt(I,p,A=40,W=14,H=128){let G=[],S=I*.09,f=I-S*.5;for(let ae=0;ae<=A;ae++){let k=p*(1-ae/A);G.push(new h(Math.max(1e-4,(I-S)*Math.sin(k)),(I-S)*Math.cos(k)))}for(let ae=1;ae<=A;ae++){let k=p*ae/A;G.push(new h(Math.max(1e-4,I*Math.sin(k)),I*Math.cos(k)))}let N=Math.sin(p),se=Math.cos(p),ee=se,le=-N;for(let ae=1;ae<=W;ae++){let k=Math.PI*ae/W,J=f+S*.5*Math.cos(k),me=S*.5*Math.sin(k);G.push(new h(Math.max(1e-4,J*N+me*ee),J*se+me*le))}return T(G,H)}let St=(I,p,A=24,W=144)=>x(q(I,p,A,W),Math.PI/2);function j(I){let p=I.position;for(let A=0;A<p.length;A+=3){let W=p[A+2];W>.08&&(p[A+1]=p[A+1]+.9*(W-.08)**2)}return I}function Zt(I={}){let p=I?.lod==="mobile",A=p?128:256,W=Fe($e(A,2,p?64:128,2,23),A,5),H=I?.smudge?qe($e(A,3,3,4,37),A,.88,1):null,G=ft(),S=[[5e-4,.045],[.14,.045],[.151,.054],[.156,.074],[.153,.094],[.145,.107],[.131,.114],[.118,.116],[.112,.112],[5e-4,.11]].map(([te,re])=>new h(te,re)),f=(te,re)=>bt(te,re,p?36:128,p?7:20),N=(te,re)=>Mt(te,re,p?14:40,p?6:14,p?36:128),se=(te,re)=>St(te,re,p?10:24,p?48:144),ee=(te,re,be,Ae)=>Le(te,re,be,Ae,p?24:72,p?36:112),le=(te,re,be)=>{let Ae=_(1,p?64:192,p?10:20,0,Math.PI*2,Math.acos(re),Math.acos(te)-Math.acos(re)),we=new M;return he(Ae,(nt,Ne)=>{Ze(nt,Ne);let Xe=e((nt.y-te)/(re-te),0,1);return Ne.addScaledVector(Ve(Ne,we),be*Math.pow(Math.sin(Math.PI*Xe),.35))},!p)},{bowl:ae,stem:k}=Z(p),J=p?4:10,me=(te,re,be=0)=>rt(ne(te,{...re,bevelSegments:J}),G,d,re.bevelThickness+be),w=_(.085,p?24:64,p?18:48),F=N(.108,.6*Math.PI),$=se((.108-.108*.045)*Math.sin(.6*Math.PI),.006),ue=ee(.074,.08,.225,7),ce=f(.088,.024),_e=se(.088*.7,.0042),Ce=_(.08,p?24:64,p?18:48),Be=ee(.08,.09,.24,6),pe=f(.0905,.03),Ie=se(.0905,.0036),He=_(.05,p?18:48,p?14:32),Re=se(.049,.004),st=fe(.05,.082,.1,p?2:6,.024),at=q(.0132,.0024,p?6:10,p?16:32),mt=[1,1.08,1,.86],gi=[.024,.02,.016],Ni=p?4:8,Ot=p?12:24,xi={},Ei=[];for(let te=0;te<4;te++){let re=mt[te],be=xi[re]??=gi.map((Ae,we)=>L(.0122-6e-4*we,Ae*re,Ni,Ot));Ei.push(...be)}let si=[L(.0135,.019,Ni,Ot),L(.0125,.015,Ni,Ot)],Ht={shoulderBall:w,pauldronCup:F,pauldronRing:$,upperArm:ue,elbowPuckA:ce,elbowRingA:_e,elbowPuckB:ce,elbowRingB:_e,elbowCore:Ce,forearm:Be,cuff:pe,cuffRing:Ie,wristBall:He,wristRing:Re,palm:st,fingerRing:at,fingerCaps:Ei,thumbCaps:si},fi=N(.13,.62*Math.PI),ze=se((.13-.13*.045)*Math.sin(.62*Math.PI),.006),it=_(.118,p?24:64,p?18:48),gt=ee(.112,.108,.13,7),ut=f(.095,.024),ot=se(.095*.7,.0042),kt=_(.1,p?24:64,p?18:48),Tt=ee(.096,.095,.13,6),Yt=f(.085,.03),di=se(.0862,.003),jt=se(.0858,.004),Xt=[[5e-4,.03],[.124,.03],[.129,.08],[.124,.22],[.127,.31],[.13,.332],[.122,.348],[.106,.352],[.091,.347],[.083,.34],[5e-4,.338]].map(([te,re])=>new h(te,re)),Kt=T(Ge(Xt,p?28:80),p?40:128),y=z(.085,.085,.006,p?32:96),Q=se(.118,.02),xe=j(P(Ee(.142,.1,.19,2.4,p?32:96,p?22:64,!p),0,.1,.05)),de=j(P(U(z(1,1,.034,p?36:128),.152,1,.207),0,.017,.05)),ge=j(P(U(x(q(1,.02,p?8:10,p?48:160),Math.PI/2),.153,.11,.208),0,.035,.05)),We={hipCup:fi,hipCupRing:ze,hipBall:it,thigh:gt,kneePuckA:ut,kneeRingA:ot,kneePuckB:ut,kneeRingB:ot,kneeCore:kt,shin:Tt,ankleRing:Yt,ankleGlow:di,ankleMetal:jt,boot:Kt,bootCap:y,bootCollar:Q,toe:xe,sole:de,soleGlow:ge},et=p?10:36,ke=p?64:240,Ke={headShell:he(_(1,p?56:144,p?42:108),pt,!p),bezel:Oe(m.bezelW,m.bezelH,m.bezelExp,.0065,m.cy,3e-4,et,ke),glass:Oe(m.glassW,m.glassH,m.glassExp,.0082,m.cy,.0066,et,ke),earCup:T(Ge(S,p?28:80),p?40:128),earCollar:z(.152,.16,.07,p?36:128),earDisc:z(.108,.108,.008,p?36:128),earRing:q(.124,.0042,p?8:12,p?48:160),neck:f(.15,a+.05),neckCup:x(q(.162,.024,p?10:24,p?44:128),Math.PI/2),neckRing:se(.152,.0045),dotGeo:_(.0075,p?10:16,p?8:12),torsoShell:he(_(1,p?64:192,p?48:144),Ze,!p),collar:le(.76,.92,.012),waistBand:le(-.82,-.62,.01),emblemChevron:me(ae,{depth:.15,bevelThickness:.052,bevelSize:.048}),emblemRim:me(k,{depth:.085,bevelThickness:.042,bevelSize:.078}),emblemFill:me(k,{depth:.155,bevelThickness:.048,bevelSize:.015},.012),armL:Ht,armR:Ht,legL:We,legR:We,contactShadow:K(1.38,.92),soleShadow:K(.46,.54)},je=new Float64Array(G.faces.length*3);G.faces.forEach((te,re)=>{je[re*3]=te.x,je[re*3+1]=te.y,je[re*3+2]=te.z});let xt=new Float64Array([G.n0.x,G.n0.y,G.n0.z]),R=[W.buffer,je.buffer,xt.buffer];H&&R.push(H.buffer);let O=new Set,X=te=>{if(!(!te||typeof te!="object"||O.has(te))){if(O.add(te),te.position instanceof Float32Array){te.bbox||g(te),R.push(te.position.buffer,te.normal.buffer),te.uv&&R.push(te.uv.buffer),te.sDir&&R.push(te.sDir.buffer),te.index&&R.push(te.index.buffer),te.bbox&&R.push(te.bbox.buffer),te.bsphere&&R.push(te.bsphere.buffer);return}Array.isArray(te)?te.forEach(X):Object.values(te).forEach(X)}};return X(Ke),{payload:{brushedPixels:W,smudgePixels:H,patFacesFlat:je,patN0:xt,geos:Ke},transfer:R}}return{buildProboData:Zt}}function gg(n={}){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL>"u"||typeof URL.createObjectURL!="function"){let a=!1;return{promise:Promise.resolve().then(()=>a?null:xs().buildProboData(n).payload),cancel(){a=!0}}}let e=null,t=null,i=!1,r=null,s=()=>{e&&(e.onmessage=null,e.onerror=null,e.terminate(),e=null),t&&(URL.revokeObjectURL(t),t=null)};return{promise:new Promise(a=>{r=a;try{let l=`const api=(${xs.toString()})();self.onmessage=e=>{const r=api.buildProboData(e.data);self.postMessage(r.payload,r.transfer)};`;t=URL.createObjectURL(new Blob([l],{type:"text/javascript"})),e=new Worker(t),e.onmessage=c=>{i||(i=!0,s(),a(c.data))},e.onerror=()=>{i||(i=!0,s(),a(xs().buildProboData(n).payload))},e.postMessage(n)}catch{i=!0,s(),a(xs().buildProboData(n).payload)}}),cancel(){i||(i=!0,s(),r?.(null))}}}var Dn=new Map;function xg(n={}){let e=!!n?.smudge,t=n?.lod==="mobile"?"mobile":"high",i=`${e}:${t}`,r=Dn.get(i);if(!r){let s=gg({smudge:e,lod:t});r={key:i,task:s,refs:0,settled:!1,data:null,promise:null},r.promise=s.promise.then(o=>o?(r.settled=!0,r.data=o,o):(Dn.get(i)===r&&Dn.delete(i),null)).catch(()=>(Dn.get(i)===r&&Dn.delete(i),null)),Dn.set(i,r)}return r}typeof window<"u"&&window.addEventListener("pagehide",n=>{if(!n.persisted){for(let e of Dn.values())e.task?.cancel?.();Dn.clear()}});function $l(n={}){let e=xg(n);if(e.settled){let s=!1;return{promise:Promise.resolve().then(()=>s?null:e.data),cancel(){s=!0}}}e.refs+=1;let t=!1,i=null;return{promise:new Promise(s=>{i=s,e.promise.then(o=>{t||s(o)})}),cancel(){t||(t=!0,i?.(null),e.settled||(e.refs-=1,e.refs<=0&&(Dn.get(e.key)===e&&Dn.delete(e.key),e.task.cancel())))}}}var Dt={colors:{pearl:"#ECEAF0",sheen:"#CBBFEA",metal:"#A39BBB",metalLight:"#C9C2DC",black:"#08080b",glass:"#020203",glow:"#EFE6FF",halo:"#B9A6FF",floor:"#0b0b0f"},height:2,proportions:{head:.41,neck:.025,torso:.25,legs:.3},headExponent:2.6,headWidthRatio:1.3,screen:{bezelW:.74,bezelH:.6,bezelExp:3.6,glassW:.65,glassH:.488,glassExp:4.2,cy:-.015},seamWarp:.62,socketDepth:.008,emblemScale:.124,glow:{eyes:3.2,seams:2.3,rings:2.2},bloom:{strength:.34,radius:.5,threshold:1.5},springs:{elbow:[16,.42],wrist:[13,.38],head:[7.5,.55]},toneMapping:"AgX",exposure:1.75,surface:{orangePeel:0,brushed:.12,smudge:!1},camera:{fov:26,theta:-11,phi:-2.8,targetY:.96,frameHalfHeight:1.12,frameHalfWidth:.72},follow:{strength:1,yaw:25,pitch:12,damping:5.5},poseTime:.48,exprTime:.18},In=Math.PI/180,Za=De,Er=V,mn=(n,e,t)=>Math.min(t,Math.max(e,n)),jl=(n,e,t)=>{let i=mn((t-n)/(e-n),0,1);return i*i*(3-2*i)},_g=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,vg=n=>_g(n)+.22*n*Math.sin(Math.PI*n)**2,Qa=Dt.height,$a=Dt.proportions,yp=Qa*$a.legs,yr=Qa*$a.torso,Ep=Qa*$a.neck,Lp=Qa*$a.head,sr={p:Dt.headExponent,bump:Lp*.07};sr.b=(Lp-sr.bump)/2;sr.a=sr.b*Dt.headWidthRatio;sr.c=sr.b*1.1;var bp={rx:yr*.58,ry:yr*.54,rz:yr*.5,k:.12,cy:yr*.5,shX:yr*.66,shY:yr*.74},Tp=["hips","torso","neck","head","shoulderL","shoulderR","elbowL","elbowR","wristL","wristR","hipL","hipR","kneeL","kneeR","ankleL","ankleR"],dn={shoulderL:[3,0,8],shoulderR:[3,0,-8],elbowL:[-14,0,0],elbowR:[-14,0,0],wristL:[0,-8,0],wristR:[0,8,0],hipL:[0,0,1],hipR:[0,0,-1]},Ka={idle:{expression:"neutral",hands:["relaxed","relaxed"],joints:{...dn}},wave:{expression:"happy",hands:["open","relaxed"],joints:{...dn,torso:[0,-4,2],head:[-3,6,4],shoulderL:[-14,0,76],elbowL:[-6,0,54],wristL:[0,90,12]}},present:{expression:"happy",hands:["open","relaxed"],joints:{...dn,torso:[0,8,0],head:[8,24,-5],shoulderL:[-22,0,70],elbowL:[0,0,14],wristL:[0,180,0]}},thumbsUp:{expression:"wink",hands:["thumbsUp","relaxed"],joints:{...dn,torso:[0,-6,0],head:[-3,8,-7],shoulderL:[-38,0,12],elbowL:[-92,0,0],wristL:[0,-20,0]}},think:{expression:"thinking",hands:["relaxed","point"],joints:{...dn,torso:[4,0,0],head:[-8,-12,9],shoulderR:[-40,0,-6],elbowR:[-82,0,16],wristR:[-14,24,6]}},celebrate:{expression:"happy",hands:["open","open"],joints:{...dn,torso:[-3,0,0],head:[-10,0,0],shoulderL:[-8,0,125],shoulderR:[-8,0,-125],elbowL:[0,0,22],elbowR:[0,0,-22],wristL:[0,90,0],wristR:[0,-90,0]}},crouch:{expression:"curious",hands:["relaxed","relaxed"],lift:-.02,joints:{...dn,torso:[8,0,0],head:[-6,4,0],shoulderL:[14,0,14],shoulderR:[14,0,-14],elbowL:[-30,0,0],elbowR:[-30,0,0],hipL:[-24,0,2],hipR:[-24,0,-2],kneeL:[46,0,0],kneeR:[46,0,0],ankleL:[-22,0,0],ankleR:[-22,0,0]}},launch:{expression:"wide",hands:["relaxed","relaxed"],lift:.015,joints:{...dn,torso:[-4,0,0],head:[-4,2,0],shoulderL:[-18,0,24],shoulderR:[-18,0,-24],elbowL:[-24,0,0],elbowR:[-24,0,0],hipL:[4,0,2],hipR:[4,0,-2],kneeL:[6,0,0],kneeR:[6,0,0],ankleL:[10,0,0],ankleR:[10,0,0]}},tuck:{expression:"wide",hands:["relaxed","relaxed"],lift:0,joints:{...dn,torso:[5,0,0],head:[-5,0,0],shoulderL:[-14,0,28],shoulderR:[-14,0,-28],elbowL:[-28,0,0],elbowR:[-28,0,0],hipL:[-26,0,3],hipR:[-26,0,-3],kneeL:[52,0,0],kneeR:[52,0,0],ankleL:[-14,0,0],ankleR:[-14,0,0]}},descend:{expression:"wide",hands:["open","open"],lift:0,joints:{...dn,torso:[3,0,0],head:[5,0,0],shoulderL:[-12,0,24],shoulderR:[-12,0,-24],elbowL:[-22,0,4],elbowR:[-22,0,-4],hipL:[-10,0,2],hipR:[-10,0,-2],kneeL:[20,0,0],kneeR:[20,0,0],ankleL:[-8,0,0],ankleR:[-8,0,0]}},land:{expression:"happy",hands:["relaxed","relaxed"],lift:-.02,joints:{...dn,torso:[7,0,0],head:[4,0,0],shoulderL:[8,0,18],shoulderR:[8,0,-18],elbowL:[-30,0,0],elbowR:[-30,0,0],hipL:[-18,0,2],hipR:[-18,0,-2],kneeL:[32,0,0],kneeR:[32,0,0],ankleL:[-14,0,0],ankleR:[-14,0,0]}},rebound:{expression:"happy",hands:["relaxed","relaxed"],lift:.01,joints:{...dn,torso:[-2,0,0],head:[-2,0,0],shoulderL:[-4,0,12],shoulderR:[-4,0,-12],elbowL:[-20,0,0],elbowR:[-20,0,0],hipL:[-3,0,1.5],hipR:[-3,0,-1.5],kneeL:[6,0,0],kneeR:[6,0,0],ankleL:[-3,0,0],ankleR:[-3,0,0]}}},wp={open:[0,0,0,0,0],relaxed:[.22,.3,.36,.42,.2],fist:[1,1,1,1,.85],thumbsUp:[1,1,1,1,0],point:[0,1,1,1,.75]},pn=(n,e,t=0,i=0,r=0,s=0)=>({w:n,h:e,x:t,y:i,r,arc:s}),Ja={neutral:{L:pn(50,104),R:pn(50,104),smile:0},happy:{L:pn(52,96,0,-8,0,1),R:pn(52,96,0,-8,0,1),smile:1},curious:{L:pn(56,122,-4,-6),R:pn(62,132,4,-10,-9),smile:0},wide:{L:pn(58,128,0,-6),R:pn(58,128,0,-6),smile:.2},thinking:{L:pn(44,62,24,-34),R:pn(50,100,24,-34),smile:0},wink:{L:pn(50,104),R:pn(52,90,0,-6,0,1),smile:.55}},Mg=["hop","wave","present","thumbsUp","think","celebrate"],ec=n=>[n.L.w,n.L.h,n.L.x,n.L.y,n.L.r,n.L.arc,n.R.w,n.R.h,n.R.x,n.R.y,n.R.r,n.R.arc,n.smile];function Dp(n,e){let t=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(n,e);return t.width=n,t.height=e,t}function tc(n,e,t,i=!0){let r=Dp(n,e);t(r.getContext("2d"),n,e);let s=new is(r);return i&&(s.colorSpace=_i),s}var Rp=n=>(e,t,i)=>{let r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);n.forEach(([s,o])=>r.addColorStop(s,o)),e.fillStyle=r,e.fillRect(0,0,t,i)};function Ap(n,e,t){let i=e||Math.round(Math.sqrt(n.length/4)),r=new vr(n,i,i);return r.wrapS=r.wrapT=Yn,r.minFilter=Fi,r.magFilter=ei,r.generateMipmaps=!0,r.anisotropy=4,r.repeat.set(...t),r.needsUpdate=!0,r}function Sg(n){let e=new Gt;if(e.setAttribute("position",new wi(n.position,3)),e.setAttribute("normal",new wi(n.normal,3)),n.uv&&e.setAttribute("uv",new wi(n.uv,2)),n.sDir&&e.setAttribute("sDir",new wi(n.sDir,3)),n.index&&e.setIndex(new wi(n.index,1)),n.groups)for(let t of n.groups)e.addGroup(t.start,t.count,t.materialIndex);return n.bbox&&(e.boundingBox=new Qi(new Er(n.bbox[0],n.bbox[1],n.bbox[2]),new Er(n.bbox[3],n.bbox[4],n.bbox[5]))),n.bsphere&&(e.boundingSphere=new Mn(new Er(n.bsphere[0],n.bsphere[1],n.bsphere[2]),n.bsphere[3])),e}function Cp(n,e=1.6){let t=new vi({color:n});return t.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vGN, vGV;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vGN = normalize(normalMatrix * normal); vGV = -mvPosition.xyz;`),i.fragmentShader=`varying vec3 vGN, vGV;
`+i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
float gf = pow(clamp(abs(dot(normalize(vGN), normalize(vGV))), 0.0, 1.0), ${e.toFixed(2)}); gl_FragColor.rgb = mix(vec3(0.06, 0.05, 0.09), gl_FragColor.rgb, gf);`)},t.customProgramCacheKey=()=>"sg"+e,t}function yg(n,e,t,i,r,s){n.save(),n.translate(e,t),n.rotate(s*In);let o=Math.min(i,r)/2,a=-i/2,l=-r/2;n.beginPath(),n.moveTo(a+o,l),n.arcTo(a+i,l,a+i,l+r,o),n.arcTo(a+i,l+r,a,l+r,o),n.arcTo(a,l+r,a,l,o),n.arcTo(a,l,a+i,l,o),n.closePath(),n.fill(),n.restore()}var Eg=[.13,.045,-.045,-.13];function Pp(n,e){let t=n.s;n.fingers.forEach((r,s)=>{let o=mn(e[s],0,1.05);r[0].rotation.set(-Eg[s]*(1-o),0,-t*o*1.25),r[1].rotation.z=-t*o*1.5,r[2].rotation.z=-t*o*1.15});let i=mn(e[4],0,1.05);n.thumb[0].rotation.set(-.6+i*.85,0,-t*.15-t*i*.6),n.thumb[1].rotation.z=-t*i*1}var li=()=>new Promise(n=>setTimeout(()=>n(),0));async function ic(n,e={}){let t=n,i=e.extraPoses?{...Ka,...e.extraPoses}:Ka,r=e.extraExpressions?{...Ja,...e.extraExpressions}:Ja,s=()=>e.mobile??(globalThis.matchMedia?.("(pointer: coarse)").matches||globalThis.innerWidth<=768),o=s(),a=e.lod?e.lod==="mobile":o,l=e.workerTask||$l({smudge:Dt.surface.smudge,lod:a?"mobile":"high"}),c=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")||{},u=e.reducedMotion??c.matches??!1,m=R=>{u=R.matches,it()};c.addEventListener?.("change",m);let d=()=>e.pixelRatio||Math.min(globalThis.devicePixelRatio||1,a?1.25:2),h=e.canvas||document.createElement("canvas");!e.canvas&&t&&t.appendChild(h);let M=!a,C=a?"default":"high-performance",v=!!e.preserveDrawingBuffer||!!e.manualLoop,g={alpha:!0,depth:!0,stencil:!1,antialias:M,premultipliedAlpha:!0,preserveDrawingBuffer:v,powerPreference:C};performance.mark("probo:context:start");let E=h.getContext("webgl2",g)||h.getContext("webgl",g);if(performance.mark("probo:context:created"),E&&e.acceptContext&&!e.acceptContext(E))return c.removeEventListener?.("change",m),l.cancel(),E.getExtension("WEBGL_lose_context")?.loseContext(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),performance.mark("probo:context:declined"),null;for(let R of["EXT_color_buffer_float","WEBGL_clip_cull_distance","OES_texture_float_linear","EXT_color_buffer_half_float","WEBGL_multisampled_render_to_texture","WEBGL_render_shared_exponent","EXT_texture_filter_anisotropic","KHR_parallel_shader_compile"])E?.getExtension(R);if(performance.mark("probo:context:end"),performance.measure("probo:context","probo:context:start","probo:context:end"),await li(),e.signal?.aborted)return c.removeEventListener?.("change",m),l.cancel(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),null;let b=null;performance.mark("probo:renderer:start");try{b=new Ro({canvas:h,context:E||void 0,antialias:M,alpha:!0,powerPreference:C,preserveDrawingBuffer:v})}catch{b=null}if(performance.mark("probo:renderer:end"),performance.measure("probo:renderer","probo:renderer:start","probo:renderer:end"),E=E||b?.getContext?.()||null,!b||!E)return b?.dispose?.(),c.removeEventListener?.("change",m),l.cancel(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),e.onContextLost?.("unavailable"),null;let x=null,U=!1,P=R=>{R.preventDefault(),x&&(x.paused=!0),U=!1,b.setAnimationLoop(null),e.onContextLost?.("lost")};if(h.addEventListener("webglcontextlost",P,!1),typeof process<"u"&&(b.debug.checkShaderErrors=!1),b.setClearColor(0,0),b.setPixelRatio(d()),b.toneMapping=Dt.toneMapping==="AgX"?hr:ur,b.toneMappingExposure=Dt.exposure,b.shadowMap.enabled=!1,await li(),e.signal?.aborted)return h.removeEventListener("webglcontextlost",P,!1),c.removeEventListener?.("change",m),l.cancel(),b.dispose(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),null;let _=new hs,T={...Dt.camera,...e.camera},q=new Ai(T.fov,1,.1,60),z=new Er(T.targetX||0,T.targetY,T.targetZ||0),L={},fe=[],ye={},K={},Me={},D=[],B=new WeakMap,Y=R=>{let O=B.get(R);return O||(O=Sg(R),B.set(R,O)),O},Z,ne,oe=!1,Te=!1,he=()=>Te||!!e.signal?.aborted,ie=5,Ee=()=>{let R={lift:0,shiftX:0,handL:[0,0,0,0,0],handR:[0,0,0,0,0]};for(let O of Tp)R[O]=[0,0,0];return R},Pe=R=>JSON.parse(JSON.stringify(R)),Ge=R=>Array.isArray(R)?[...R]:[...wp[R]||wp.relaxed];function Le(R){let O=typeof R=="object"&&R?R:i[R]||Ka.idle,X=Ee();if(O.joints)for(let[re,be]of Object.entries(O.joints))X[re]=[...be];X.lift=O.lift||0,X.shiftX=O.shiftX||0;let te=O.hands||["relaxed","relaxed"];return X.handL=Ge(te[0]),X.handR=Ge(te[1]),X}function Ye(R,O,X,te){for(let re in O)if(Array.isArray(O[re]))for(let be=0;be<O[re].length;be++)te[re][be]=R[re][be]+(O[re][be]-R[re][be])*X;else te[re]=R[re]+(O[re]-R[re])*X;return te}x={pose:"idle",poseStart:0,poseDur:Dt.poseTime,tw:{t:1,from:Le("idle"),to:Le("idle")},composed:Le("idle"),expression:"neutral",nextBlink:2.2,blinkStart:-9,doubleBlinkArmed:!1,saccadeX:0,saccadeY:0,saccadeTargetX:0,saccadeTargetY:0,nextSaccade:1.8,lastPointerMoveClock:-10,paused:!1,visible:!0,docVisible:!globalThis.document?.hidden,hopStart:-99,nodStart:-99,emote:null,lastEmote:null,flight:{pitch:0,yaw:0,scaleX:1,scaleY:1,scaleZ:1,airRatio:0,cameraDip:0}};let $e=Ee(),Fe={yaw:0,pitch:0,targetYaw:0,targetPitch:0,overrideYaw:null,overridePitch:null},qe=0;function pt(){let R=T.theta*In,O=T.phi*In,X=Math.cos(O);z.x=T.targetX||0,z.y=T.targetY-x.flight.cameraDip*.008,z.z=T.targetZ||0,q.position.set(z.x+ie*X*Math.sin(R),z.y+ie*Math.sin(O),z.z+ie*X*Math.cos(R)),q.lookAt(z)}function Se(){o=s();let R=!e.fixedSize&&t?t.getBoundingClientRect():{width:0,height:0},O=Math.max(1,(e.fixedSize?e.width:R.width)||e.width||520),X=Math.max(1,(e.fixedSize?e.height:R.height)||e.height||560),te=e.overscan??0,re=O*(1+te*2),be=X*(1+te*2),Ae=d();b.setPixelRatio(Ae),b.setSize(re,be,!1),!e.overscan&&h.style&&(h.style.width="100%",h.style.height="100%",h.style.display="block"),e.trueAspect&&(q.aspect=O/X),q.setViewOffset(O,X,-O*te,-X*te,re,be);let we=Math.tan(T.fov*In/2);ie=Math.max(T.frameHalfHeight/we,T.frameHalfWidth/(we*q.aspect)),pt()}Se();let Ue=typeof ResizeObserver<"u"?new ResizeObserver(Se):null;t&&Ue?.observe(t);let Oe=typeof IntersectionObserver<"u"?new IntersectionObserver(R=>{for(let O of R)x.visible=O.isIntersecting;it()},{threshold:.02}):null,Ze=t?.closest?.("[data-hero]")||t;Ze&&Oe?.observe(Ze);let Ve=()=>{x.docVisible=!globalThis.document?.hidden,it()};globalThis.document?.addEventListener("visibilitychange",Ve);async function ft(R,O,X,te=null){let re=new Set,be=performance.now();for(let Ae=0;Ae<R.length;Ae++){let we=R[Ae];if(he())return re;if(te&&b.setRenderTarget(te),b.compile(we,O,X),te&&b.setRenderTarget(null),E?.flush(),we.material){let nt=b.properties.get(we.material)?.currentProgram;nt&&re.add(nt)}Ae<R.length-1&&performance.now()-be>=5&&(await li(),be=performance.now())}return re}async function rt(R,O=!0,X=null){if(!R||R.size===0)return;let te=new Set(R),re=performance.now()+1800;for(O&&(X&&X(),await new Promise(be=>setTimeout(()=>be(),8)));te.size>0&&!(he()||E?.isContextLost?.()||performance.now()>=re);){let be=performance.now(),Ae=!1,we=0;for(let nt of te){if(E?.isContextLost?.())break;if(nt.isReady()){if(te.delete(nt),nt.getUniforms(),E?.flush(),Ae=!0,performance.now()-be>=4.5)break}else if(++we>=4)break}if(he()||E?.isContextLost?.()||performance.now()>=re)break;!Ae&&X&&X(),Ae?te.size>0&&await li():te.size>0&&await new Promise(nt=>setTimeout(()=>nt(),8))}}function bt(R){let O=R.index?R.index.array.byteLength:0;for(let X in R.attributes)O+=R.attributes[X].array.byteLength;return O}async function Mt(R,O,X){let te=R.map(Xe=>Xe.visible);for(let Xe=0;Xe<R.length;Xe++)R[Xe].visible=!1;for(let Xe=0;Xe<X.length;Xe++)X[Xe].setDrawRange(0,0);let re=()=>{},be=_.onBeforeRender,Ae=b.autoClear,we=b.info.autoReset;_.onBeforeRender=re,b.autoClear=!1,b.info.autoReset=!1;let nt=new Set,Ne=0;for(;Ne<O.length&&!he()&&!E?.isContextLost?.();){let Xe=[],_t=0;for(;Ne<O.length;){let dt=O[Ne],zt=nt.has(dt.geometry)?0:bt(dt.geometry);if(Xe.length>0&&(_t+zt>36e5||Xe.length>=28))break;nt.add(dt.geometry),_t+=zt,dt.visible=!0,Xe.push(dt),Ne++}b.render(_,q),E?.flush();for(let dt=0;dt<Xe.length;dt++)Xe[dt].visible=!1;if(Ne<O.length){if(_.onBeforeRender=be,b.autoClear=Ae,b.info.autoReset=we,await li(),he())break;_.onBeforeRender=re,b.autoClear=!1,b.info.autoReset=!1}}for(let Xe=0;Xe<X.length;Xe++)X[Xe].setDrawRange(0,1/0);for(let Xe=0;Xe<R.length;Xe++)R[Xe].visible=te[Xe];_.onBeforeRender=be,b.autoClear=Ae,b.info.autoReset=we}async function St(R){let O=Dt.colors,X=Dt.surface,te=Math.round(Math.sqrt(R.brushedPixels.length/4)),re=Ap(R.brushedPixels,te,[3,1]);b.initTexture(re);let be=R.smudgePixels?Math.round(Math.sqrt(R.smudgePixels.length/4)):te,Ae=X.smudge&&R.smudgePixels?Ap(R.smudgePixels,be,[2,2]):null;if(Ae&&b.initTexture(Ae),E?.flush(),await li(),he())return;let we=(Ne,Xe)=>(Ne.onBeforeCompile=_t=>{_t.fragmentShader=_t.fragmentShader.replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.35));
#include <dithering_fragment>`)},Ne.customProgramCacheKey=()=>Xe,Ne);a?(L.pearl=we(new Ci({color:O.pearl,roughness:.22,metalness:.02,envMapIntensity:.9,roughnessMap:Ae}),"pearl_m"),L.metal=we(new Ci({color:O.metal,metalness:.85,roughness:.32,normalMap:re,normalScale:new Za(X.brushed,X.brushed)}),"metal_m"),L.pearlDS=L.pearl.clone(),L.pearlDS.side=ai,we(L.pearlDS,"pearlds_m"),L.metalLight=we(new Ci({color:O.metalLight,metalness:.55,roughness:.28,normalMap:re,normalScale:new Za(X.brushed*.5,X.brushed*.5)}),"metallight_m"),L.black=we(new Ci({color:O.black,roughness:.2,metalness:.04}),"black_m"),L.glass=new Ci({color:O.glass,roughness:.1,metalness:0,envMapIntensity:.55,emissive:16777215,emissiveIntensity:Dt.glow.eyes})):(L.pearl=we(new tn({color:O.pearl,roughness:.24,metalness:0,clearcoat:1,clearcoatRoughness:.07,sheen:.28,sheenColor:new tt(O.sheen),sheenRoughness:.42,envMapIntensity:.85,roughnessMap:Ae}),"pearl"),L.metal=we(new tn({color:O.metal,metalness:.85,roughness:.32,anisotropy:.6,normalMap:re,normalScale:new Za(X.brushed,X.brushed)}),"metal"),L.pearlDS=L.pearl.clone(),L.pearlDS.side=ai,we(L.pearlDS,"pearlds"),L.metalLight=we(new tn({color:O.metalLight,metalness:.55,roughness:.28,anisotropy:.5,normalMap:re,normalScale:new Za(X.brushed*.5,X.brushed*.5)}),"metallight"),L.black=we(new tn({color:O.black,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.06}),"black"),L.glass=new tn({color:O.glass,roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.55,emissive:16777215,emissiveIntensity:Dt.glow.eyes})),L.glass.onBeforeCompile=Ne=>{Ne.fragmentShader=Ne.fragmentShader.replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.1)) + totalEmissiveRadiance;
#include <dithering_fragment>`)},L.glass.customProgramCacheKey=()=>a?"glass_m":"glass";let nt=new tt(O.glow).lerp(new tt(O.halo),.3);L.glow=Cp(nt.clone().multiplyScalar(Dt.glow.rings),1.5),L.seam=Cp(new tt(O.glow).lerp(new tt(O.halo),.45).multiplyScalar(Dt.glow.seams),1.4),L.groove=new Ci({color:1446942,roughness:.55}),L.emblemMetal=we(L.metal.clone(),a?"emetal_m":"emetal"),L.emblemMetal.emissive=new tt(O.halo),L.emblemMetal.emissiveIntensity=.38,L.emblemMetal.color.set(O.metalLight),L.emblemMetal.roughness=.26,a||(L.emblemMetal.clearcoat=.5,L.emblemMetal.clearcoatRoughness=.1),L.emblemRim=L.metal.clone(),L.emblemRim.emissive=new tt(O.halo),L.emblemRim.emissiveIntensity=1.65,L.emblemRim.onBeforeCompile=Ne=>{Ne.fragmentShader=Ne.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= pow(clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 1.35);`).replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.2)) + totalEmissiveRadiance;
#include <dithering_fragment>`)},L.emblemRim.customProgramCacheKey=()=>a?"erim_m":"erim",fe.push(...Object.values(L))}let j=null;async function Zt(){let R=new hs;R.background=new tt(328966);let O=tc(128,128,(lt,vt,Vt)=>{lt.fillStyle="#000",lt.fillRect(0,0,vt,Vt),lt.shadowColor="#fff",lt.shadowBlur=18,lt.fillStyle="#fff",lt.fillRect(20,20,vt-40,Vt-40);let gn=lt.createRadialGradient(vt/2,Vt/2,0,vt/2,Vt/2,vt/2);gn.addColorStop(0,"rgba(255,255,255,0.25)"),gn.addColorStop(1,"rgba(0,0,0,0.25)"),lt.shadowBlur=0,lt.fillStyle=gn,lt.fillRect(0,0,vt,Vt)},!1),X=[],te=(lt,vt,Vt,gn,Uo=16777215)=>{let Oo=new ve(new Bn(lt,vt),new vi({map:O,color:new tt(Uo).multiplyScalar(gn),side:ai}));Oo.position.set(...Vt),Oo.lookAt(0,0,0),R.add(Oo),X.push(Oo)};te(5,3.6,[4.5,4,5],2.4),te(.7,6.5,[-6,1,1.5],2.8),te(2.4,2.4,[0,7,.5],1.8),te(.8,5.5,[1.5,1.5,-6],.9,15262463);let re=new ve(new yo(9,32),new vi({color:new tt(10130600).multiplyScalar(.03),side:ai}));re.rotation.x=-Math.PI/2,re.position.y=-3,R.add(re),X.push(re);let be=new ve(new ki(12,32,16),new vi({color:new tt(1710114).multiplyScalar(.18),side:qt}));if(R.add(be),X.push(be),await li(),he())return R.traverse(lt=>{lt.geometry?.dispose(),lt.material?.dispose()}),O.dispose(),!1;let Ae=new nr(b),we=!1;j=()=>{we||(we=!0,Ae.dispose(),R.traverse(lt=>{lt.geometry?.dispose(),lt.material?.dispose()}),O.dispose())},Ae._setSize(256);let nt=Ae._allocateTarget(),Ne=Ae._getSourceTarget(!0);ne=nt,_.environment=nt.texture,b.initTexture(O),b.initRenderTarget(nt),b.initRenderTarget(Ne),Ae._renderCube=()=>{},Ae._blur(Ne,.02),Ae._applyPMREM({texture:{mipmaps:[1]}}),delete Ae._renderCube;let Xe=[Ae._blurMaterial,Ae._ggxMaterial,Ae._integrationMaterial].filter(Boolean).map(lt=>{let vt=new ve(Ae._boxMesh.geometry,lt);return R.add(vt),vt});if(E?.flush(),await li(),he())return j(),!1;let _t=await ft([X[0],re,be,...Xe],Ae._cubeCamera.children[0],R,Ne);for(let lt of Xe)R.remove(lt);if(he()||(await rt(_t,!0,e.onIdlePoll),he())||(await li(),he()))return j(),!1;Ne.texture.mipmapsAutoUpdate=!1;let dt=b.autoClear,zt=b.autoClearColor,Ft=b.autoClearDepth,wt=b.autoClearStencil;if(b.autoClear=b.autoClearColor=b.autoClearDepth=b.autoClearStencil=!0,new Pn(.1,100,Ne).update(b,R),b.autoClear=dt,b.autoClearColor=zt,b.autoClearDepth=Ft,b.autoClearStencil=wt,Ne.texture.mipmapsAutoUpdate=!0,E?.flush(),await li(),he())return j(),!1;let oi=Ae._renderCube;return Ae._renderCube=(lt,vt,Vt)=>{lt===nt&&oi.call(Ae,lt,vt,Vt)},Ae._blur(nt,.02),delete Ae._renderCube,E?.flush(),await li(),he()||(Ae._renderCube=(lt,vt,Vt)=>{lt===Ne&&oi.call(Ae,lt,vt,Vt)},Ae._blur(nt,.02),delete Ae._renderCube,E?.flush(),await li(),he())||(Ae._renderCube=(lt,vt,Vt)=>{vt<=1&&oi.call(Ae,lt,vt,Vt)},Ae._applyPMREM(nt),delete Ae._renderCube,E?.flush(),await li(),he())?(j(),!1):(Ae._renderCube=(lt,vt,Vt)=>{vt>1&&oi.call(Ae,lt,vt,Vt)},Ae._applyPMREM(nt),delete Ae._renderCube,j(),E?.flush(),await li(),!0)}function I(R,O,X=0,te=0,re=0){let be=new Et;return be.name=R,be.position.set(X,te,re),O.add(be),ye[R]=be,be}function p(R,O,X,te){let re=new ve(R,O);return re.castShadow=re.receiveShadow=!0,X.add(re),te&&(re.name=te,K[te]=re),re}function A(R,O,X,te,re){Z??=Y(re);let be=L.glow.clone();fe.push(be);let Ae=p(Z,be,R);Ae.position.set(O,X,te),Ae.castShadow=!1,D.push({mat:be,base:be.color.clone(),phase:D.length*1.9})}function W(R,O,X,te,re,be,Ae,we=0,nt){for(let Ne of[1,-1]){let Xe=new Et;Xe.position.x=Ne*X,Xe.rotation.z=-Ne*Math.PI/2,R.add(Xe),p(Y(Ne>0?te:be),L.black,Xe,O+(Ne>0?"DiscA":"DiscB")),p(Y(Ne>0?re:Ae),L.metal,Xe).position.y=.0115,(!we||Ne===we)&&A(Xe,0,.012,0,nt)}}function H(R,O,X,te,re,be){p(Y(X),L.pearl,R,O),p(Y(te),L.metal,R).position.y=(re-re*.045)*Math.cos(be)}let G={ctx:null,tex:null,cur:ec(Ja.neutral),from:null,to:null,t:1,last:[]};function S(R,O,X,te){let re=G.ctx;re.save(),a&&re.scale(.5,.5),re.globalAlpha=1,re.shadowBlur=0,re.fillStyle="#000",re.fillRect(0,0,512,384),re.fillStyle="rgba(190,175,255,0.045)";for(let be=0;be<384;be+=4)re.fillRect(0,be,512,1.5);re.fillStyle=re.strokeStyle="#F2ECFF",re.shadowColor="rgba(185,166,255,0.95)",re.shadowBlur=a?13:26,re.lineCap="round";for(let be=0;be<2;be++){let[Ae,we,nt,Ne,Xe,_t]=R.slice(be*6,be*6+6),dt=256+(be?105:-105)+nt+X,zt=184+Ne+te;if(_t<.999&&(re.globalAlpha=1-_t,yg(re,dt,zt,Ae,Math.max(6,we*O),Xe)),_t>.001){re.globalAlpha=_t;let Ft=Ae*.95;re.lineWidth=Ae*.42,re.beginPath(),re.arc(dt,zt+Ft*.5,Ft,Math.PI*1.2,Math.PI*1.8),re.stroke()}}R[12]>.001&&(re.globalAlpha=R[12],re.lineWidth=12,re.beginPath(),re.arc(256+X*.7,226+te*.7,34,Math.PI*.2,Math.PI*.8),re.stroke()),re.globalAlpha=1,re.restore()}function f(R,O){let X=new Et;X.position.y=sr.b-.015,R.add(X),p(Y(O.headShell),L.pearl,X,"headShell");let be=Dp(a?256:512,a?192:384);G.ctx=be.getContext("2d"),G.tex=new is(be),G.tex.colorSpace=_i,G.tex.anisotropy=a?2:4,p(Y(O.bezel),L.black,X,"bezel"),L.glass.emissiveMap=G.tex,p(Y(O.glass),L.glass,X,"glass"),S(G.cur,1,0,0),G.last=[...G.cur,1,0,0],b.initTexture(G.tex),E?.flush();let Ae=Y(O.earCup),we=Y(O.earCollar),nt=Y(O.earDisc),Ne=Y(O.earRing);for(let Xe of["L","R"]){let _t=Xe==="L"?1:-1,dt=new Et;dt.position.set(_t*(sr.a-.045),0,-.01),dt.rotation.z=-_t*Math.PI/2,X.add(dt),p(we,L.pearl,dt,"earCollar"+Xe).position.y=.02,p(Ae,L.metal,dt,"earCup"+Xe),p(nt,L.metalLight,dt).position.y=.111;let zt=p(Ne,L.glow,dt);zt.rotation.x=Math.PI/2,zt.position.y=.1165}return X}function N(R,O){let{geos:X,patFacesFlat:te,patN0:re}=O,be=p(Y(X.torsoShell),L.pearl,R,"torsoShell");if(p(Y(X.collar),L.metal,R,"collar"),p(Y(X.waistBand),L.metal,R,"waistBand"),!a&&X.torsoShell.sDir){let Ae=[];for(let Xe=0;Xe<te.length;Xe+=3)Ae.push(new Er(te[Xe],te[Xe+1],te[Xe+2]));let we=new Er(re[0],re[1],re[2]),nt=L.pearl.clone(),Ne=new tt(Dt.colors.glow).lerp(new tt(Dt.colors.halo),.42).multiplyScalar(Dt.glow.seams);nt.onBeforeCompile=Xe=>{Xe.uniforms.uFaces={value:Ae},Xe.uniforms.uN0={value:we},Xe.uniforms.uWarp={value:Dt.seamWarp},Xe.uniforms.uSeamCol={value:Ne},Xe.vertexShader=`attribute vec3 sDir;
varying vec3 vSDir;
`+Xe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSDir = sDir;`),Xe.fragmentShader=`uniform vec3 uFaces[32], uN0, uSeamCol;
uniform float uWarp;
varying vec3 vSDir;
`+Xe.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          vec3 vn = normalize(vSDir);
          float a2 = acos(clamp(dot(vn, uN0), -1.0, 1.0)), a = a2;
          for (int k = 0; k < 3; k++) a -= (a + uWarp * sin(a) - a2) / (1.0 + uWarp * cos(a));
          vec3 u = (a2 > 1e-5) ? (uN0 * cos(a) + normalize(vn - uN0 * dot(vn, uN0)) * sin(a)) : uN0;
          int bI = 0; float bS = dot(u, uFaces[0]); vec3 m0 = uFaces[0];
          for (int i = 1; i < 32; i++) { float s = dot(u, uFaces[i]); if (s > bS) { bS = s; bI = i; m0 = uFaces[i]; } }
          float sDist = 1.0;
          for (int i = 0; i < 32; i++) {
            if (i == bI) continue;
            vec3 dm = m0 - uFaces[i]; float di = dot(u, dm) / length(dm);
            float h = clamp(0.5 + 0.5 * (sDist - di) / 0.005, 0.0, 1.0);
            sDist = sDist * (1.0 - h) + di * h - 0.005 * h * (1.0 - h);
          }
          float fw = max(fwidth(sDist), 0.0005);
          float groove = 1.0 - smoothstep(0.0055 - fw, 0.0055 + fw, sDist);
          float sGlow = (1.0 - smoothstep(0.0022 - fw, 0.0022 + fw, sDist)) * pow(clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 1.2);
          if (bI == 0) diffuseColor.rgb *= mix(0.84, 0.94, smoothstep(0.005, 0.025, sDist));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.025, 0.05), groove);
          totalEmissiveRadiance += uSeamCol * sGlow;`).replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.35)) + totalEmissiveRadiance;
#include <dithering_fragment>`)},nt.customProgramCacheKey=()=>"torsoSeams",fe.push(nt),be.material=nt}K.seams=be,p(Y(X.emblemChevron),L.emblemMetal,R,"emblemChevron"),p(Y(X.emblemRim),L.emblemRim,R,"emblemRim"),p(Y(X.emblemFill),L.pearl,R,"emblemFill")}function se(R,O){p(Y(O.neck),L.black,R,"neck").position.y=Ep/2,p(Y(O.neckCup),L.pearl,R,"neckCup").position.y=-.006,p(Y(O.neckRing),L.metal,R).position.y=.022,A(R,0,.033,.151,O.dotGeo)}function ee(R,O,X){let te=R==="L"?1:-1,re=new Et;re.name="hand"+R,re.scale.setScalar(1.55),O.add(re),p(Y(X.palm),L.pearl,re,"palm"+R).position.y=-.047;let be=Y(X.fingerRing),Ae=[.0345,.0115,-.0115,-.0345],we=[1,1.08,1,.86],nt=[.024,.02,.016],Ne=[],Xe=0;for(let Ft=0;Ft<4;Ft++){let wt=[],Jt=re,oi=0;for(let lt=0;lt<3;lt++){let vt=new Et;vt.position.set(lt?0:-te*.002,lt?-oi:-.086,lt?0:Ae[Ft]),Jt.add(vt);let Vt=nt[lt]*we[Ft],gn=.0122-6e-4*lt;if(p(Y(X.fingerCaps[Xe++]),L.pearl,vt,lt?null:`finger${R}${Ft}`).position.y=-Vt/2-gn*.2,!lt){let Uo=p(be,L.glow,vt);Uo.rotation.x=Math.PI/2,Uo.position.y=-.004}wt.push(vt),Jt=vt,oi=Vt+gn*.6}Ne.push(wt)}let _t=[],dt=re,zt=0;for(let Ft=0;Ft<2;Ft++){let wt=new Et;wt.position.set(Ft?0:-te*.011,Ft?-zt:-.03,Ft?0:.05),dt.add(wt);let Jt=[.019,.015][Ft],oi=.0135-.001*Ft;p(Y(X.thumbCaps[Ft]),L.pearl,wt,Ft?null:"thumb"+R).position.y=-Jt/2-oi*.2,_t.push(wt),dt=wt,zt=Jt+oi*.6}return{s:te,fingers:Ne,thumb:_t}}function le(R,O,X,te){let re=R==="L"?1:-1,be=I("shoulder"+R,O,re*bp.shX,bp.shY,0),Ae=.085;p(Y(X.shoulderBall),L.black,be,"shoulderBall"+R);let we=new Et;we.position.set(re*.018,.014,0),be.add(we),H(we,"pauldron"+R,X.pauldronCup,X.pauldronRing,.108,.6*Math.PI);let nt=new Er(re*.55,-.36,.75).normalize().multiplyScalar(Ae);A(be,nt.x,nt.y,nt.z,te),p(Y(X.upperArm),L.pearl,be,"upperArm"+R).position.y=-.005;let Ne=new Et;Ne.position.y=-.2,be.add(Ne),W(Ne,"elbow"+R,.082,X.elbowPuckA,X.elbowRingA,X.elbowPuckB,X.elbowRingB,re,te);let Xe=I("elbow"+R,be,0,-.2,0);p(Y(X.elbowCore),L.black,Xe,"elbowCore"+R),p(Y(X.forearm),L.pearl,Xe,"forearm"+R).position.y=.02,p(Y(X.cuff),L.metal,Xe,"cuff"+R).position.y=-.15,p(Y(X.cuffRing),L.glow,Xe).position.y=-.166;let _t=I("wrist"+R,Xe,0,-.205,0);p(Y(X.wristBall),L.black,_t,"wristBall"+R),p(Y(X.wristRing),L.metal,_t).position.y=-.012,Me[R]=ee(R,_t,X)}function ae(R,O,X,te){let re=R==="L"?1:-1,be=.165,Ae=yp/.61,we=new Et;we.position.set(re*be,0,0),we.scale.setScalar(Ae),O.add(we),H(we,"hipCup"+R,X.hipCup,X.hipCupRing,.13,.62*Math.PI);let nt=I("hip"+R,O,re*be,0,0);nt.scale.setScalar(Ae),p(Y(X.hipBall),L.black,nt,"hipBall"+R),A(nt,re*.02,-.052,.104,te),p(Y(X.thigh),L.pearl,nt,"thigh"+R).position.y=-.055;let Ne=new Et;Ne.position.y=-.16,nt.add(Ne),W(Ne,"knee"+R,.11,X.kneePuckA,X.kneeRingA,X.kneePuckB,X.kneeRingB,re,te);let Xe=I("knee"+R,nt,0,-.16,0);p(Y(X.kneeCore),L.black,Xe,"kneeCore"+R),p(Y(X.shin),L.pearl,Xe,"shin"+R).position.y=.025;let _t=I("ankle"+R,Xe,0,-.065,0);p(Y(X.ankleRing),L.black,_t,"ankleRing"+R).position.y=-.02,p(Y(X.ankleGlow),L.glow,_t).position.y=-.012,p(Y(X.ankleMetal),L.metal,_t).position.y=-.03,A(_t,0,-.022,.087,te);let dt=new Et;dt.position.y=-.385,_t.add(dt),p(Y(X.boot),L.pearl,dt,"boot"+R),p(Y(X.bootCap),L.black,dt).position.y=.34,p(Y(X.bootCollar),L.pearl,dt).position.y=.345,p(Y(X.toe),L.pearl,dt,"toe"+R),p(Y(X.sole),L.black,dt,"sole"+R),p(Y(X.soleGlow),L.glow,dt)}async function k(R){let{geos:O}=R,X=I("root",_),te=I("hips",X,0,yp,0),re=I("torso",te),be=I("neck",re,0,yr,0),Ae=I("head",be,0,Ep,0);return f(Ae,O),se(be,O),await li(),he()||(N(re,R),le("L",re,O.armL,O.dotGeo),le("R",re,O.armR,O.dotGeo),await li(),he())||(ae("L",te,O.legL,O.dotGeo),ae("R",te,O.legR,O.dotGeo)),X}let J=new Map;function me(R){if(J.has(R))return J.get(R);let O=R.clone(),X=R.onBeforeCompile,te=R.customProgramCacheKey?R.customProgramCacheKey():"";return O.transparent=!0,O.onBeforeCompile=re=>{X&&X(re),re.vertexShader=`varying float vMirY;
`+re.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vMirY = (modelMatrix * vec4(transformed, 1.0)).y;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
{ vec3 wn = (vec4(transformedNormal, 0.0) * viewMatrix).xyz; wn.y = -wn.y; transformedNormal = normalize((viewMatrix * vec4(wn, 0.0)).xyz); }`),re.fragmentShader=`varying float vMirY;
`+re.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a *= smoothstep(-0.14, -0.005, vMirY) * 0.24;`)},O.customProgramCacheKey=()=>"mirror_"+te,J.set(R,O),fe.push(O),O}let w=null,F=null,$=null,ue=null,ce=null,_e=[],Ce=[],Be=[],pe=[];function Ie(R,O=Dt.poseTime){let X=typeof R=="object"&&R!==null,te=X?R:i[R];te&&(x.tw={t:0,from:Pe(x.composed),to:Le(te)},x.pose=X?te.name||"custom":R,x.poseStart=qe,x.poseDur=Math.max(.06,O),te.expression&&He(te.expression))}function He(R){let O=typeof R=="object"&&R!==null,X=O?R:r[R];X&&(G.from=G.cur.slice(),G.to=ec(X),G.t=0,x.expression=O?X.name||"custom":R)}function Re(R,O){let X=typeof R=="object"&&R!==null,te=X?R:i[R];if(!te)return;let re=Le(te);x.tw={t:1,from:Pe(re),to:Pe(re)},x.composed=Pe(re),x.pose=X?te.name||"custom":R,x.poseStart=qe-2,x.poseDur=.06;for(let we of Object.keys(mt))delete mt[we];let be=O||te.expression,Ae=typeof be=="object"&&be?be:r[be];Ae&&(G.cur=ec(Ae),G.from=G.cur.slice(),G.to=G.cur.slice(),G.t=1,x.expression=typeof be=="string"?be:"custom")}function st(R,O,X,te,re){let be=u?.25:1;switch(R){case"idle":{let Ae=Math.sin(X*2*Math.PI/5.5),we=2.2*Ae*be*re,nt=Math.sin(X*1.42)*be*re;for(let Ne of["L","R"])te["hip"+Ne][2]+=we,te["ankle"+Ne][2]-=we;te.shiftX-=Math.sin(we*In)*.22,te.torso[2]-=we*.7,te.head[2]-=we*.4,te.shoulderL[2]+=1*nt,te.shoulderR[2]-=1*nt,te.kneeL[0]+=Math.max(0,Ae)*5*be*re,te.kneeR[0]+=Math.max(0,-Ae)*5*be*re,te.wristL[2]+=Math.sin(X*1.1)*4*be*re,te.wristR[2]+=Math.sin(X*1.1+1.3)*4*be*re,te.elbowL[0]+=Math.sin(X*.8)*2.5*be*re,te.elbowR[0]+=Math.sin(X*.8+1)*2.5*be*re;break}case"wave":{let Ae=jl(.18,.42,O),we=Math.max(0,O-.2)*(Math.PI*2);te.elbowL[2]-=Math.sin(we)*14*be*re*Ae,te.wristL[2]-=Math.sin(we-.5)*15*be*re*Ae;break}case"present":te.shoulderL[2]+=Math.sin(X*1.2)*1.5*be*re;break;case"thumbsUp":te.elbowL[0]+=Math.sin(O*3)*3*be*re;break;case"think":te.head[2]+=Math.sin(X*1.3)*2*be*re;break;case"inspect":case"listen":case"analyze":case"organize":case"point":case"pointLeft":case"deploy":{let Ae=Math.sin(X*1.42)*be*re;te.shoulderL[2]+=.8*Ae,te.shoulderR[2]-=.8*Ae,te.wristL[2]+=Math.sin(X*1.05)*1.6*be*re,te.wristR[2]+=Math.sin(X*1.05+1.1)*1.6*be*re;break}}}let at={elbowL:"elbow",elbowR:"elbow",wristL:"wrist",wristR:"wrist",head:"head"},mt={};function gi(R){if(R!==0)for(let[O,X]of Object.entries(at)){let[te,re]=Dt.springs[X],be=$e[O],Ae=mt[O]??={p:[...be],v:[0,0,0]};if(u||R<=0){Ae.p=[...be],Ae.v=[0,0,0];continue}let we=Math.max(1,Math.ceil(R*120)),nt=R/we;for(let Ne=0;Ne<we;Ne++)for(let Xe=0;Xe<3;Xe++)Ae.v[Xe]+=(te*te*(be[Xe]-Ae.p[Xe])-2*re*te*Ae.v[Xe])*nt,Ae.p[Xe]+=Ae.v[Xe]*nt;for(let Ne=0;Ne<3;Ne++)be[Ne]=Ae.p[Ne]}}function Ni(){for(let R of D){let O=u?.95:.7+.45*(.5+.5*Math.sin(qe*2.2+R.phase));R.mat.color.copy(R.base).multiplyScalar(O),R.mmat?.color.copy(R.base).multiplyScalar(O)}}function Ot(R){if(!ye.root)return;if(x.emote){let dt=qe-x.emote.start;!x.emote.returning&&dt>=x.emote.hold&&(x.emote.returning=!0,Ie("idle",.48),He("neutral")),dt>=x.emote.hold+.48&&(x.emote=null)}let O=x.tw;O.t=Math.min(1,O.t+R/x.poseDur),Ye(O.from,O.to,vg(O.t),$e);let X=qe-x.poseStart;st(x.pose,X,qe,$e,jl(0,1,X/x.poseDur)),Ye($e,$e,0,x.composed);let te=qe-x.hopStart;if(te>=0&&te<.65&&!u){let dt=Math.exp(-(((te-.08)/.06)**2))+.65*Math.exp(-(((te-.54)/.07)**2)),zt=te>.14&&te<.48?Math.sin(Math.PI*(te-.14)/.34):0;$e.lift+=.16*zt-.045*dt;for(let Ft of["L","R"])$e["hip"+Ft][0]-=26*dt,$e["knee"+Ft][0]+=48*dt,$e["ankle"+Ft][0]-=22*dt;$e.shoulderL[2]+=22*zt,$e.shoulderR[2]-=22*zt}let re=qe-x.nodStart;re>=0&&re<.55&&($e.head[0]+=Math.sin(re/.55*Math.PI*2)*8.5*(1-re/.55));let be=u?0:1;$e.head[1]+=Math.sin(qe*.46)*1.8*be,$e.head[2]+=Math.sin(qe*.35+1)*1.1*be;let Ae=Fe.overrideYaw!==null?Fe.overrideYaw:Fe.targetYaw,we=Fe.overridePitch!==null?Fe.overridePitch:Fe.targetPitch,nt=R>0?1-Math.exp(-R*Dt.follow.damping):1;Fe.yaw+=(Ae-Fe.yaw)*nt,Fe.pitch+=(we-Fe.pitch)*nt,$e.torso[1]+=Fe.yaw*.22,$e.torso[0]-=Fe.pitch*.12,$e.neck[1]+=Fe.yaw*.14,$e.neck[0]-=Fe.pitch*.08,$e.head[1]+=Fe.yaw*.72,$e.head[0]-=Fe.pitch*.82,gi(R);for(let dt of Tp)ye[dt].rotation.set($e[dt][0]*In,$e[dt][1]*In,$e[dt][2]*In);let Ne=x.flight;ye.root.position.set($e.shiftX,$e.lift,0),ye.root.rotation.set(Ne.pitch*In,Ne.yaw*In,0),ye.root.scale.set(Ne.scaleX,Ne.scaleY,Ne.scaleZ);let Xe=Math.sin(qe*1.42)*be;ye.torso.scale.set(1+.0045*Xe,1+.01*Xe,1+.0045*Xe),Pp(Me.L,$e.handL),Pp(Me.R,$e.handR);let _t=Math.max(0,$e.lift)+Ne.airRatio*.5;if($){let dt=mn(1-_t*1.65,.08,1);if($.position.x=$e.shiftX,$.material.opacity=.88*dt,$.scale.setScalar(mn(1-Ne.airRatio*.45+Math.max(0,$e.lift)*1.2,.45,1.3)),ue&&ce){let zt=mn(1-_t*2.4,0,1);ue.position.x=$e.shiftX+.165,ce.position.x=$e.shiftX-.165,ue.material.opacity=.94*zt,ce.material.opacity=.94*zt}}F&&(F.visible=Ne.airRatio<.08)}function xi(R){if(!G.ctx)return;if(G.t<1){G.t=Math.min(1,G.t+(R||.016)/Dt.exprTime);let Ae=jl(0,1,G.t);for(let we=0;we<G.cur.length;we++)G.cur[we]=G.from[we]+(G.to[we]-G.from[we])*Ae}qe>x.nextBlink&&(x.blinkStart=qe,!x.doubleBlinkArmed&&Math.random()<.18?(x.doubleBlinkArmed=!0,x.nextBlink=qe+.22):(x.doubleBlinkArmed=!1,x.nextBlink=qe+3.4+Math.random()*3));let O=(qe-x.blinkStart)/.155,X=1;if(O>=0&&O<1&&(X=1-.93*(O<.36?Math.sin(O/.36*(Math.PI*.5)):Math.cos((O-.36)/.64*(Math.PI*.5)))),!u&&R>0){let Ae=qe-x.lastPointerMoveClock>.65&&Fe.overrideYaw===null;Ae&&qe>x.nextSaccade?(x.saccadeTargetX=(Math.random()*2-1)*5,x.saccadeTargetY=(Math.random()*2-1)*3.4,x.nextSaccade=qe+2.4+Math.random()*2.4):Ae||(x.saccadeTargetX=0,x.saccadeTargetY=0);let we=Math.min(1,R*14);x.saccadeX+=(x.saccadeTargetX-x.saccadeX)*we,x.saccadeY+=(x.saccadeTargetY-x.saccadeY)*we}else u&&(x.saccadeX=0,x.saccadeY=0);let te=mn(Fe.yaw/Dt.follow.yaw,-1,1)*20+x.saccadeX,re=mn(-Fe.pitch/Dt.follow.pitch,-1,1)*12+x.saccadeY,be=[...G.cur,X,te,re];be.some((Ae,we)=>!(Math.abs(Ae-G.last[we])<.02))&&(S(G.cur,X,te,re),G.last=be,G.tex.needsUpdate=!0)}let Ei=new Qi;function si(){if(!(!F||!F.visible)){for(let R=0;R<Be.length;R++){let[O,X]=Be[R];X.position.copy(O.position),X.quaternion.copy(O.quaternion),X.scale.copy(O.scale)}F.position.set(w.position.x,-w.position.y,w.position.z),F.quaternion.copy(w.quaternion),F.scale.set(x.flight.scaleX,-x.flight.scaleY,x.flight.scaleZ)}}function Ht(){if(!(!F||!F.visible))for(let R=0;R<pe.length;R++){let O=pe[R];O.geometry.boundingBox||O.geometry.computeBoundingBox();let X=Ei.copy(O.geometry.boundingBox).applyMatrix4(O.matrixWorld).max.y>-.14;O.visible=X,X&&!O.userData.mirrored&&(O.material=me(O.material),O.userData.mirrored=!0)}}_.onBeforeRender=Ht;function fi(R){qe+=R,pt(),Ot(R),Ni(),xi(R),e.onBeforeRenderStep?.(qe,R),si(),b.render(_,q),e.onAfterRenderStep?.(x)}let ze=performance.now();function it(){let R=oe&&!Te&&!e.manualLoop&&!x.paused&&(!u||!!x.emote)&&x.visible&&x.docVisible;R!==U&&(U=R,ze=performance.now(),b.setAnimationLoop(R?gt:null))}function gt(R){if(a&&x.pose==="idle"&&x.tw.t>=1&&!x.emote&&x.flight.airRatio===0&&qe-x.hopStart>.7&&R-ze<31)return;let O=Math.max(0,Math.min(.05,(R-ze)/1e3));ze=R,!x.paused&&(!u||x.emote)&&x.visible&&x.docVisible&&(fi(O),it())}function ut(){if(Te)return;Te=!0,x.paused=!0,l.cancel(),j?.(),b.setAnimationLoop(null),h.removeEventListener("webglcontextlost",P,!1),Ue?.disconnect(),Oe?.disconnect(),c.removeEventListener?.("change",m),globalThis.document?.removeEventListener("visibilitychange",Ve),ne?.dispose();let R=new Set,O=new Set(fe),X=new Set;G.tex&&X.add(G.tex),_.traverse(te=>{te.geometry&&R.add(te.geometry),te.material&&O.add(te.material)}),O.forEach(te=>{for(let re of Object.values(te))re?.isTexture&&X.add(re);te.dispose()}),R.forEach(te=>te.dispose()),X.forEach(te=>te.dispose()),b.dispose(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h)}let ot={canvas:h,renderer:b,scene:_,camera:q,state:x,POSES:Ka,EXPR:Ja,poseLib:i,exprLib:r,materials:L,joints:ye,parts:K,hands:Me,get mirror(){return F},mobileLite:a,setPose:Ie,setExpression:He,resetPoseImmediate:Re,setPointerNormalized(R,O){let X=mn(R*Dt.follow.yaw,-Dt.follow.yaw,Dt.follow.yaw),te=mn(O*Dt.follow.pitch,-Dt.follow.pitch,Dt.follow.pitch);(Math.abs(X-Fe.targetYaw)>.15||Math.abs(te-Fe.targetPitch)>.15)&&(x.lastPointerMoveClock=qe),Fe.targetYaw=X,Fe.targetPitch=te},glanceAt(R,O,X=!1){Fe.overrideYaw=R===null?null:mn(R,-Dt.follow.yaw,Dt.follow.yaw),Fe.overridePitch=O===null?null:mn(O,-Dt.follow.pitch,Dt.follow.pitch),X&&(x.nodStart=qe)},triggerBlink(){x.blinkStart=qe,x.nextBlink=qe+3.4+Math.random()*3},triggerHop(){x.hopStart=qe,He("happy")},triggerEmote(){if(x.emote||x.paused||!x.docVisible||!x.visible)return null;let R=Mg.filter(te=>te!==x.lastEmote),O=R[Math.floor(Math.random()*R.length)],X=O==="hop"?.65:1.35;return Fe.overrideYaw=null,Fe.overridePitch=null,x.lastEmote=O,x.emote={name:O,start:qe,hold:X,returning:!1},O==="hop"?(x.hopStart=qe,He("happy")):Ie(O,.34),it(),O},setFlight(R){Object.assign(x.flight,R)},setCamera(R,O){R&&Object.assign(T,R),O!==void 0&&(e.overscan=O),q.fov=T.fov,Se()},setContainer(R,O,X){if(!Te){if(t&&t!==R&&(Ue?.unobserve(t),Oe?.unobserve(t)),t=R||null,O!==void 0&&(e.width=O),X!==void 0&&(e.height=X),!e.canvas&&t&&h.parentNode!==t&&t.appendChild(h),t){Ue?.observe(t),Oe?.observe(t);let te=t.getBoundingClientRect();x.visible=te.bottom>-120&&te.top<(globalThis.innerHeight||900)+120}Se(),it()}},setPaused(R){x.paused=!!R,it()},setVisibility(R,O){x.visible=!!R,x.docVisible=!!O,it()},setReducedMotion(R){u=!!R,it()},resizeView(R,O,X,te){Object.assign(e,{width:R,height:O,pixelRatio:X,mobile:te}),Se()},renderOnce(R=.016,O=1){if(!Te){for(let X=0;X<O-1;X++)qe+=R,pt(),Ot(R),Ni(),xi(R),e.onBeforeRenderStep?.(qe,R);fi(R)}},resize:Se,destroy:ut};if(he())return ut(),ot;performance.mark("probo:env:start");let kt=await Zt();if(performance.mark("probo:env:end"),performance.measure("probo:env","probo:env:start","probo:env:end"),he()||!kt)return ut(),ot;let Tt=await l.promise;if(he()||!Tt||(performance.mark("probo:materials:start"),await St(Tt),performance.mark("probo:materials:end"),performance.measure("probo:materials","probo:materials:start","probo:materials:end"),await li(),he())||(performance.mark("probo:geometry:start"),w=await k(Tt),he()))return ut(),ot;let Yt=!e.posterCutout;if(!a&&!e.posterCutout&&e.mirror!==!1){F=w.clone(!0),w.traverse(R=>_e.push(R)),F.traverse(R=>{Ce.push(R),R.isMesh&&(R.castShadow=R.receiveShadow=!1,R.material=me(R.material),R.userData.mirrored=!0,R.visible=!0,pe.push(R))});for(let R=1;R<_e.length;R++)_e[R].isMesh||Be.push([_e[R],Ce[R]]);if(_.add(F),Ot(0),si(),F.updateMatrixWorld(!0),D.forEach(R=>{R.mmat=J.get(R.mat)}),await li(),he())return ut(),ot}else Ot(0);if(Yt){let{geos:R}=Tt,O=tc(256,256,Rp([[0,"rgba(0,0,0,0.88)"],[.42,"rgba(0,0,0,0.52)"],[.75,"rgba(0,0,0,0.18)"],[1,"rgba(0,0,0,0)"]]));b.initTexture(O),$=new ve(Y(R.contactShadow),new vi({map:O,transparent:!0,depthWrite:!1,opacity:.88})),$.rotation.x=-Math.PI/2,$.position.set(0,.002,.04),$.renderOrder=2,_.add($);let X=tc(128,128,Rp([[0,"rgba(0,0,0,0.96)"],[.55,"rgba(0,0,0,0.78)"],[.82,"rgba(0,0,0,0.28)"],[1,"rgba(0,0,0,0)"]]));b.initTexture(X),E?.flush();let te=Y(R.soleShadow);ue=new ve(te,new vi({map:X,transparent:!0,depthWrite:!1,opacity:.94})),ue.rotation.x=-Math.PI/2,ue.position.set(.165,.004,.045),ue.renderOrder=3,_.add(ue),ce=new ve(te,ue.material),ce.rotation.x=-Math.PI/2,ce.position.set(-.165,.004,.045),ce.renderOrder=3,_.add(ce)}let jt=new er(16775924,2.35);jt.position.set(2.8,4.6,3.4),jt.target.position.set(0,1,0);let Xt=new er(14470143,1.62);Xt.position.set(-3.2,3,-3.6);let Kt=new er(12166911,.82);Kt.position.set(3.2,1.8,-3);let y=new er(12166911,.38);y.position.set(0,-2.4,1.8);let Q=new Eo(16184319,723220,.3);if(_.add(jt,jt.target,Xt,Kt,y,Q),performance.mark("probo:geometry:end"),performance.measure("probo:geometry","probo:geometry:start","probo:geometry:end"),await li(),he())return ut(),ot;performance.mark("probo:compile:start");let xe=[],de=[],ge=[],We=[],et=new Set,ke=new Set,Ke=new Set,je=new Set;_.traverse(R=>{if(R.isMesh&&(xe.push(R),R.geometry&&!Ke.has(R.geometry)&&(Ke.add(R.geometry),We.push(R.geometry)),R.visible&&R.material)){let O=`${R.material.type}:${!!R.material.map}:${R.material.side}:${R.material.customProgramCacheKey()}`;et.has(O)||(et.add(O),de.push(R));let X=`${R.geometry.id}:${O}`;(!je.has(X)||!ke.has(R.material))&&(je.add(X),ke.add(R.material),ge.push(R))}}),w.visible=!1,F&&(F.visible=!1);let xt=await ft(de,q,_);return w.visible=!0,F&&(F.visible=!0),(he()||(await rt(xt,!0,e.onIdlePoll),he())||(await li(),he())||(await Mt(xe,ge,We),he())||(F&&(F.visible=!0,F.updateMatrixWorld(!0),Ht(),F.visible=x.flight.airRatio<.08),performance.mark("probo:compile:end"),performance.measure("probo:compile","probo:compile:start","probo:compile:end"),await li(),he())||(performance.mark("probo:first-submit:start"),fi(0),performance.mark("probo:first-submit"),performance.measure("probo:first-submit","probo:first-submit:start","probo:first-submit"),oe=!0,x.paused=!!e.startPaused,it(),await li(),he()))&&ut(),ot}var ii=class n extends Gt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],m=[],d=[],h=[],M=0,C=[],v=i/2,g=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(h,2));function E(){let x=new V,U=new V,P=0,_=(t-e)/i;for(let T=0;T<=s;T++){let q=[],z=T/s,L=z*(t-e)+e;for(let fe=0;fe<=r;fe++){let ye=fe/r,K=ye*l+a,Me=Math.sin(K),D=Math.cos(K);U.x=L*Me,U.y=-z*i+v,U.z=L*D,m.push(U.x,U.y,U.z),x.set(Me,_,D).normalize(),d.push(x.x,x.y,x.z),h.push(ye,1-z),q.push(M++)}C.push(q)}for(let T=0;T<r;T++)for(let q=0;q<s;q++){let z=C[q][T],L=C[q+1][T],fe=C[q+1][T+1],ye=C[q][T+1];(e>0||q!==0)&&(u.push(z,L,ye),P+=3),(t>0||q!==s-1)&&(u.push(L,fe,ye),P+=3)}c.addGroup(g,P,0),g+=P}function b(x){let U=M,P=new De,_=new V,T=0,q=x===!0?e:t,z=x===!0?1:-1;for(let fe=1;fe<=r;fe++)m.push(0,v*z,0),d.push(0,z,0),h.push(.5,.5),M++;let L=M;for(let fe=0;fe<=r;fe++){let K=fe/r*l+a,Me=Math.cos(K),D=Math.sin(K);_.x=q*D,_.y=v*z,_.z=q*Me,m.push(_.x,_.y,_.z),d.push(0,z,0),P.x=Me*.5+.5,P.y=D*.5*z+.5,h.push(P.x,P.y),M++}for(let fe=0;fe<r;fe++){let ye=U+fe,K=L+fe;x===!0?u.push(K,K+1,ye):u.push(K+1,K,ye),T+=3}c.addGroup(g,T,x===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _s=class n extends ii{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ar={};jp(ar,{ArcCurve:()=>ja,CatmullRomCurve3:()=>br,CubicBezierCurve:()=>vs,CubicBezierCurve3:()=>el,EllipseCurve:()=>or,LineCurve:()=>Ms,LineCurve3:()=>tl,QuadraticBezierCurve:()=>Ss,QuadraticBezierCurve3:()=>ys,SplineCurve:()=>Es});var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new De:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],s=[],o=[],a=new V,l=new Lt;for(let h=0;h<=e;h++){let M=h/e;r[h]=this.getTangentAt(M,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),m=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let M=Math.acos(yt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,M))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(yt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let M=1;M<=e;M++)s[M].applyMatrix4(l.makeRotationAxis(r[M],h*M)),o[M].crossVectors(r[M],s[M])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var or=class extends ci{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*m+this.aX,c=d*m+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var ja=class extends or{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oc(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,m){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+m)+(l-a)/m;d*=u,h*=u,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Ip=new V,Np=new V,nc=new oc,rc=new oc,sc=new oc,br=class extends ci{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Np.subVectors(r[0],r[1]).add(r[0]),c=Np);let m=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ip.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ip),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,M=Math.pow(c.distanceToSquared(m),h),C=Math.pow(m.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(u),h);C<1e-4&&(C=1),M<1e-4&&(M=C),v<1e-4&&(v=C),nc.initNonuniformCatmullRom(c.x,m.x,d.x,u.x,M,C,v),rc.initNonuniformCatmullRom(c.y,m.y,d.y,u.y,M,C,v),sc.initNonuniformCatmullRom(c.z,m.z,d.z,u.z,M,C,v)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,m.x,d.x,u.x,this.tension),rc.initCatmullRom(c.y,m.y,d.y,u.y,this.tension),sc.initCatmullRom(c.z,m.z,d.z,u.z,this.tension));return i.set(nc.calc(l),rc.calc(l),sc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ac(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function bg(n,e){let t=1-n;return t*t*e}function Tg(n,e){return 2*(1-n)*n*e}function wg(n,e){return n*n*e}function Tr(n,e,t,i){return bg(n,e)+Tg(n,t)+wg(n,i)}function Rg(n,e){let t=1-n;return t*t*t*e}function Ag(n,e){let t=1-n;return 3*t*t*n*e}function Cg(n,e){return 3*(1-n)*n*n*e}function Pg(n,e){return n*n*n*e}function wr(n,e,t,i,r){return Rg(n,e)+Ag(n,t)+Cg(n,i)+Pg(n,r)}var vs=class extends ci{constructor(e=new De,t=new De,i=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new De){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wr(e,r.x,s.x,o.x,a.x),wr(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var el=class extends ci{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wr(e,r.x,s.x,o.x,a.x),wr(e,r.y,s.y,o.y,a.y),wr(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Ms=class extends ci{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var tl=class extends ci{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Ss=class extends ci{constructor(e=new De,t=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new De){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Tr(e,r.x,s.x,o.x),Tr(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var ys=class extends ci{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Tr(e,r.x,s.x,o.x),Tr(e,r.y,s.y,o.y),Tr(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var Es=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],m=r[o>r.length-3?r.length-1:o+2];return i.set(ac(a,l.x,c.x,u.x,m.x),ac(a,l.y,c.y,u.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new De().fromArray(r))}return this}};var il=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ar[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ar[r.type]().fromJSON(r))}return this.cacheLengths=null,this}};var Ao=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ms(this.currentPoint.clone(),new De(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ss(this.currentPoint.clone(),new De(e,t),new De(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new vs(this.currentPoint.clone(),new De(e,t),new De(i,r),new De(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Es(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new or(e,t,i,r,s,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Rr=class extends Ao{constructor(e){super(e),this.uuid=on(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ao().fromJSON(r))}return this}};function uc(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Up(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Fg(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,m=l;for(let d=t;d<r;d+=t){let h=n[d],M=n[d+1];h<a&&(a=h),M<l&&(l=M),h>u&&(u=h),M>m&&(m=M)}c=Math.max(u-a,m-l),c=c!==0?32767/c:0}return Po(s,o,t,a,l,c,0),o}function Up(n,e,t,i,r){let s;if(r===qg(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Fp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Fp(o/i|0,n[o],n[o+1],s);return s&&bs(s,s.next)&&(Do(s),s=s.next),s}function Ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(bs(t,t.next)||ni(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Po(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Gg(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Dg(n,i,r,s):Lg(n)){e.push(l.i,n.i,c.i),Do(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ig(Ar(n),e),Po(n,e,t,i,r,s,2)):o===2&&Ng(n,e,t,i,r,s):Po(Ar(n),e,t,i,r,s,1);break}}}function Lg(n){let e=n.prev,t=n,i=n.next;if(ni(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),m=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c),M=i.next;for(;M!==e;){if(M.x>=u&&M.x<=d&&M.y>=m&&M.y<=h&&Co(r,a,s,l,o,c,M.x,M.y)&&ni(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Dg(n,e,t,i){let r=n.prev,s=n,o=n.next;if(ni(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,m=s.y,d=o.y,h=Math.min(a,l,c),M=Math.min(u,m,d),C=Math.max(a,l,c),v=Math.max(u,m,d),g=lc(h,M,e,t,i),E=lc(C,v,e,t,i),b=n.prevZ,x=n.nextZ;for(;b&&b.z>=g&&x&&x.z<=E;){if(b.x>=h&&b.x<=C&&b.y>=M&&b.y<=v&&b!==r&&b!==o&&Co(a,u,l,m,c,d,b.x,b.y)&&ni(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=h&&x.x<=C&&x.y>=M&&x.y<=v&&x!==r&&x!==o&&Co(a,u,l,m,c,d,x.x,x.y)&&ni(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=h&&b.x<=C&&b.y>=M&&b.y<=v&&b!==r&&b!==o&&Co(a,u,l,m,c,d,b.x,b.y)&&ni(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=E;){if(x.x>=h&&x.x<=C&&x.y>=M&&x.y<=v&&x!==r&&x!==o&&Co(a,u,l,m,c,d,x.x,x.y)&&ni(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ig(n,e){let t=n;do{let i=t.prev,r=t.next.next;!bs(i,r)&&Bp(i,t,t.next,r)&&Lo(i,r)&&Lo(r,i)&&(e.push(i.i,t.i,r.i),Do(t),Do(t.next),t=n=r),t=t.next}while(t!==n);return Ar(t)}function Ng(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vg(o,a)){let l=zp(o,a);o=Ar(o,o.next),l=Ar(l,l.next),Po(o,e,t,i,r,s,0),Po(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Fg(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Up(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(kg(c))}r.sort(Ug);for(let s=0;s<r.length;s++)t=Og(r[s],t);return t}function Ug(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Og(n,e){let t=Bg(n,e);if(!t)return e;let i=zp(t,n);return Ar(i,i.next),Ar(t,t.next)}function Bg(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(bs(n,t))return t;do{if(bs(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let m=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>s&&(s=m,o=t.x<t.next.x?t:t.next,m===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Op(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let m=Math.abs(r-t.y)/(i-t.x);Lo(t,n)&&(m<u||m===u&&(t.x>o.x||t.x===o.x&&zg(o,t)))&&(o=t,u=m)}t=t.next}while(t!==a);return o}function zg(n,e){return ni(n.prev,n,e.prev)<0&&ni(e.next,n,n.next)<0}function Gg(n,e,t,i){let r=n;do r.z===0&&(r.z=lc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Hg(r)}function Hg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function lc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function kg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Op(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Co(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Op(n,e,t,i,r,s,o,a)}function Vg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wg(n,e)&&(Lo(n,e)&&Lo(e,n)&&Xg(n,e)&&(ni(n.prev,n,e.prev)||ni(n,e.prev,e))||bs(n,e)&&ni(n.prev,n,n.next)>0&&ni(e.prev,e,e.next)>0)}function ni(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function bs(n,e){return n.x===e.x&&n.y===e.y}function Bp(n,e,t,i){let r=rl(ni(n,e,t)),s=rl(ni(n,e,i)),o=rl(ni(t,i,n)),a=rl(ni(t,i,e));return!!(r!==s&&o!==a||r===0&&nl(n,t,e)||s===0&&nl(n,i,e)||o===0&&nl(t,n,i)||a===0&&nl(t,e,i))}function nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rl(n){return n>0?1:n<0?-1:0}function Wg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Lo(n,e){return ni(n.prev,n,n.next)<0?ni(n,e,n.next)>=0&&ni(n,n.prev,e)>=0:ni(n,e,n.prev)<0||ni(n,n.next,e)<0}function Xg(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zp(n,e){let t=cc(n.i,n.x,n.y),i=cc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Fp(n,e,t,i){let r=cc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qg(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var sl=class{static triangulate(e,t,i=2){return uc(e,t,i)}};var Cr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Gp(e),Hp(i,e);let o=e.length;t.forEach(Gp);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Hp(i,t[l]);let a=sl.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Gp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Io=class n extends Gt{constructor(e=new Rr([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ct(r,3)),this.setAttribute("uv",new Ct(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:h-.1,C=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Yg,b,x=!1,U,P,_,T;if(g){b=g.getSpacedPoints(u),x=!0,d=!1;let Se=g.isCatmullRomCurve3?g.closed:!1;U=g.computeFrenetFrames(u,Se),P=new V,_=new V,T=new V}d||(v=0,h=0,M=0,C=0);let q=a.extractPoints(c),z=q.shape,L=q.holes;if(!Cr.isClockWise(z)){z=z.reverse();for(let Se=0,Ue=L.length;Se<Ue;Se++){let Oe=L[Se];Cr.isClockWise(Oe)&&(L[Se]=Oe.reverse())}}function ye(Se){let Oe=10000000000000001e-36,Ze=Se[0];for(let Ve=1;Ve<=Se.length;Ve++){let ft=Ve%Se.length,rt=Se[ft],bt=rt.x-Ze.x,Mt=rt.y-Ze.y,St=bt*bt+Mt*Mt,j=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(Ze.x),Math.abs(Ze.y)),Zt=Oe*j*j;if(St<=Zt){Se.splice(ft,1),Ve--;continue}Ze=rt}}ye(z),L.forEach(ye);let K=L.length,Me=z;for(let Se=0;Se<K;Se++){let Ue=L[Se];z=z.concat(Ue)}function D(Se,Ue,Oe){return Ue||Pt("ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(Ue,Oe)}let B=z.length;function Y(Se,Ue,Oe){let Ze,Ve,ft,rt=Se.x-Ue.x,bt=Se.y-Ue.y,Mt=Oe.x-Se.x,St=Oe.y-Se.y,j=rt*rt+bt*bt,Zt=rt*St-bt*Mt;if(Math.abs(Zt)>Number.EPSILON){let I=Math.sqrt(j),p=Math.sqrt(Mt*Mt+St*St),A=Ue.x-bt/I,W=Ue.y+rt/I,H=Oe.x-St/p,G=Oe.y+Mt/p,S=((H-A)*St-(G-W)*Mt)/(rt*St-bt*Mt);Ze=A+rt*S-Se.x,Ve=W+bt*S-Se.y;let f=Ze*Ze+Ve*Ve;if(f<=2)return new De(Ze,Ve);ft=Math.sqrt(f/2)}else{let I=!1;rt>Number.EPSILON?Mt>Number.EPSILON&&(I=!0):rt<-Number.EPSILON?Mt<-Number.EPSILON&&(I=!0):Math.sign(bt)===Math.sign(St)&&(I=!0),I?(Ze=-bt,Ve=rt,ft=Math.sqrt(j)):(Ze=rt,Ve=bt,ft=Math.sqrt(j/2))}return new De(Ze/ft,Ve/ft)}let Z=[];for(let Se=0,Ue=Me.length,Oe=Ue-1,Ze=Se+1;Se<Ue;Se++,Oe++,Ze++)Oe===Ue&&(Oe=0),Ze===Ue&&(Ze=0),Z[Se]=Y(Me[Se],Me[Oe],Me[Ze]);let ne=[],oe,Te=Z.concat();for(let Se=0,Ue=K;Se<Ue;Se++){let Oe=L[Se];oe=[];for(let Ze=0,Ve=Oe.length,ft=Ve-1,rt=Ze+1;Ze<Ve;Ze++,ft++,rt++)ft===Ve&&(ft=0),rt===Ve&&(rt=0),oe[Ze]=Y(Oe[Ze],Oe[ft],Oe[rt]);ne.push(oe),Te=Te.concat(oe)}let he;if(v===0)he=Cr.triangulateShape(Me,L);else{let Se=[],Ue=[];for(let Oe=0;Oe<v;Oe++){let Ze=Oe/v,Ve=h*Math.cos(Ze*Math.PI/2),ft=M*Math.sin(Ze*Math.PI/2)+C;for(let rt=0,bt=Me.length;rt<bt;rt++){let Mt=D(Me[rt],Z[rt],ft);Ye(Mt.x,Mt.y,-Ve),Ze===0&&Se.push(Mt)}for(let rt=0,bt=K;rt<bt;rt++){let Mt=L[rt];oe=ne[rt];let St=[];for(let j=0,Zt=Mt.length;j<Zt;j++){let I=D(Mt[j],oe[j],ft);Ye(I.x,I.y,-Ve),Ze===0&&St.push(I)}Ze===0&&Ue.push(St)}}he=Cr.triangulateShape(Se,Ue)}let ie=he.length,Ee=M+C;for(let Se=0;Se<B;Se++){let Ue=d?D(z[Se],Te[Se],Ee):z[Se];x?(_.copy(U.normals[0]).multiplyScalar(Ue.x),P.copy(U.binormals[0]).multiplyScalar(Ue.y),T.copy(b[0]).add(_).add(P),Ye(T.x,T.y,T.z)):Ye(Ue.x,Ue.y,0)}for(let Se=1;Se<=u;Se++)for(let Ue=0;Ue<B;Ue++){let Oe=d?D(z[Ue],Te[Ue],Ee):z[Ue];x?(_.copy(U.normals[Se]).multiplyScalar(Oe.x),P.copy(U.binormals[Se]).multiplyScalar(Oe.y),T.copy(b[Se]).add(_).add(P),Ye(T.x,T.y,T.z)):Ye(Oe.x,Oe.y,m/u*Se)}for(let Se=v-1;Se>=0;Se--){let Ue=Se/v,Oe=h*Math.cos(Ue*Math.PI/2),Ze=M*Math.sin(Ue*Math.PI/2)+C;for(let Ve=0,ft=Me.length;Ve<ft;Ve++){let rt=D(Me[Ve],Z[Ve],Ze);Ye(rt.x,rt.y,m+Oe)}for(let Ve=0,ft=L.length;Ve<ft;Ve++){let rt=L[Ve];oe=ne[Ve];for(let bt=0,Mt=rt.length;bt<Mt;bt++){let St=D(rt[bt],oe[bt],Ze);x?Ye(St.x,St.y+b[u-1].y,b[u-1].x+Oe):Ye(St.x,St.y,m+Oe)}}}Pe(),Ge();function Pe(){let Se=r.length/3;if(d){let Ue=0,Oe=B*Ue;for(let Ze=0;Ze<ie;Ze++){let Ve=he[Ze];$e(Ve[2]+Oe,Ve[1]+Oe,Ve[0]+Oe)}Ue=u+v*2,Oe=B*Ue;for(let Ze=0;Ze<ie;Ze++){let Ve=he[Ze];$e(Ve[0]+Oe,Ve[1]+Oe,Ve[2]+Oe)}}else{for(let Ue=0;Ue<ie;Ue++){let Oe=he[Ue];$e(Oe[2],Oe[1],Oe[0])}for(let Ue=0;Ue<ie;Ue++){let Oe=he[Ue];$e(Oe[0]+B*u,Oe[1]+B*u,Oe[2]+B*u)}}i.addGroup(Se,r.length/3-Se,0)}function Ge(){let Se=r.length/3,Ue=0;Le(Me,Ue),Ue+=Me.length;for(let Oe=0,Ze=L.length;Oe<Ze;Oe++){let Ve=L[Oe];Le(Ve,Ue),Ue+=Ve.length}i.addGroup(Se,r.length/3-Se,1)}function Le(Se,Ue){let Oe=Se.length;for(;--Oe>=0;){let Ze=Oe,Ve=Oe-1;Ve<0&&(Ve=Se.length-1);for(let ft=0,rt=u+v*2;ft<rt;ft++){let bt=B*ft,Mt=B*(ft+1),St=Ue+Ze+bt,j=Ue+Ve+bt,Zt=Ue+Ve+Mt,I=Ue+Ze+Mt;Fe(St,j,Zt,I)}}}function Ye(Se,Ue,Oe){l.push(Se),l.push(Ue),l.push(Oe)}function $e(Se,Ue,Oe){qe(Se),qe(Ue),qe(Oe);let Ze=r.length/3,Ve=E.generateTopUV(i,r,Ze-3,Ze-2,Ze-1);pt(Ve[0]),pt(Ve[1]),pt(Ve[2])}function Fe(Se,Ue,Oe,Ze){qe(Se),qe(Ue),qe(Ze),qe(Ue),qe(Oe),qe(Ze);let Ve=r.length/3,ft=E.generateSideWallUV(i,r,Ve-6,Ve-3,Ve-2,Ve-1);pt(ft[0]),pt(ft[1]),pt(ft[3]),pt(ft[1]),pt(ft[2]),pt(ft[3])}function qe(Se){r.push(l[Se*3+0]),r.push(l[Se*3+1]),r.push(l[Se*3+2])}function pt(Se){s.push(Se.x),s.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Zg(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ar[r.type]().fromJSON(r)),new n(i,e.options)}},Yg={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new De(s,o),new De(a,l),new De(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],m=e[i*3+2],d=e[r*3],h=e[r*3+1],M=e[r*3+2],C=e[s*3],v=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-m),new De(d,1-M),new De(C,1-g)]:[new De(a,1-l),new De(u,1-m),new De(h,1-M),new De(v,1-g)]}};function Zg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ol=class n extends Gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(s.slice(),3)),this.setAttribute("uv",new Ct(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let b=new V,x=new V,U=new V;for(let P=0;P<t.length;P+=3)h(t[P+0],b),h(t[P+1],x),h(t[P+2],U),l(b,x,U,E)}function l(E,b,x,U){let P=U+1,_=[];for(let T=0;T<=P;T++){_[T]=[];let q=E.clone().lerp(x,T/P),z=b.clone().lerp(x,T/P),L=P-T;for(let fe=0;fe<=L;fe++)fe===0&&T===P?_[T][fe]=q:_[T][fe]=q.clone().lerp(z,fe/L)}for(let T=0;T<P;T++)for(let q=0;q<2*(P-T)-1;q++){let z=Math.floor(q/2);q%2===0?(d(_[T][z+1]),d(_[T+1][z]),d(_[T][z])):(d(_[T][z+1]),d(_[T+1][z+1]),d(_[T+1][z]))}}function c(E){let b=new V;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(E),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function u(){let E=new V;for(let b=0;b<s.length;b+=3){E.x=s[b+0],E.y=s[b+1],E.z=s[b+2];let x=v(E)/2/Math.PI+.5,U=g(E)/Math.PI+.5;o.push(x,1-U)}M(),m()}function m(){for(let E=0;E<o.length;E+=6){let b=o[E+0],x=o[E+2],U=o[E+4],P=Math.max(b,x,U),_=Math.min(b,x,U);P>.9&&_<.1&&(b<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),U<.2&&(o[E+4]+=1))}}function d(E){s.push(E.x,E.y,E.z)}function h(E,b){let x=E*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function M(){let E=new V,b=new V,x=new V,U=new V,P=new De,_=new De,T=new De;for(let q=0,z=0;q<s.length;q+=9,z+=6){E.set(s[q+0],s[q+1],s[q+2]),b.set(s[q+3],s[q+4],s[q+5]),x.set(s[q+6],s[q+7],s[q+8]),P.set(o[z+0],o[z+1]),_.set(o[z+2],o[z+3]),T.set(o[z+4],o[z+5]),U.copy(E).add(b).add(x).divideScalar(3);let L=v(U);C(P,z+0,E,L),C(_,z+2,b,L),C(T,z+4,x,L)}}function C(E,b,x,U){U<0&&E.x===1&&(o[b]=E.x-1),x.x===0&&x.z===0&&(o[b]=U/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function g(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ts=class n extends ol{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ii=class n extends Gt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],m=[],d=new V,h=new V,M=new V;for(let C=0;C<=i;C++){let v=o+C/i*a;for(let g=0;g<=r;g++){let E=g/r*s;h.x=(e+t*Math.cos(v))*Math.cos(E),h.y=(e+t*Math.cos(v))*Math.sin(E),h.z=t*Math.sin(v),c.push(h.x,h.y,h.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),M.subVectors(h,d).normalize(),u.push(M.x,M.y,M.z),m.push(g/r),m.push(C/i)}}for(let C=1;C<=i;C++)for(let v=1;v<=r;v++){let g=(r+1)*C+v-1,E=(r+1)*(C-1)+v-1,b=(r+1)*(C-1)+v,x=(r+1)*C+v;l.push(g,E,x),l.push(E,b,x)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var No=class n extends Gt{constructor(e=new ys(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new De,u=new V,m=[],d=[],h=[],M=[];C(),this.setIndex(M),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(h,2));function C(){for(let b=0;b<t;b++)v(b);v(s===!1?t:0),E(),g()}function v(b){u=e.getPointAt(b/t,u);let x=o.normals[b],U=o.binormals[b];for(let P=0;P<=r;P++){let _=P/r*Math.PI*2,T=Math.sin(_),q=-Math.cos(_);l.x=q*x.x+T*U.x,l.y=q*x.y+T*U.y,l.z=q*x.z+T*U.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,m.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let x=1;x<=r;x++){let U=(r+1)*(b-1)+(x-1),P=(r+1)*b+(x-1),_=(r+1)*b+x,T=(r+1)*(b-1)+x;M.push(U,P,T),M.push(P,_,T)}}function E(){for(let b=0;b<=t;b++)for(let x=0;x<=r;x++)c.x=b/t,c.y=x/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ar[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var al={process:["discover","strategize","create","launch","improve"],service:["custom-software-development","web-application-development","mobile-app-development","mvp-development","ai-automation","product-design","search-engine-optimization","paid-advertising"],contact:["listen","software","mobile","seo","ads","celebrate"]};var ws=Math.PI/180,Rs=(n,e,t)=>Math.min(t,Math.max(e,n)),Bt=(n,e,t)=>{let i=Rs((t-n)/(e-n),0,1);return i*i*(3-2*i)},bn=n=>1-Math.pow(1-Rs(n,0,1),3),yi={shoulderL:[3,0,8],shoulderR:[3,0,-8],elbowL:[-14,0,0],elbowR:[-14,0,0],wristL:[0,-8,0],wristR:[0,8,0],hipL:[0,0,1],hipR:[0,0,-1]},ui=(n,e,t=0,i=0,r=0,s=0)=>({w:n,h:e,x:t,y:i,r,arc:s}),Wp={neutral:{L:ui(50,104),R:ui(50,104),smile:0},blink:{L:ui(52,8,0,2),R:ui(52,8,0,2),smile:.15},happy:{L:ui(52,96,0,-8,0,1),R:ui(52,96,0,-8,0,1),smile:1},curious:{L:ui(56,120,-4,-6),R:ui(62,130,4,-10,-8),smile:.15},inspect:{L:ui(50,96,-8,-6,3,0),R:ui(60,124,-6,-10,-6,0),smile:.12},focused:{L:ui(54,88,0,-4,3,0),R:ui(54,88,0,-4,-3,0),smile:.25},thinking:{L:ui(46,68,16,-24),R:ui(52,102,16,-24),smile:.08},analyze:{L:ui(52,88,8,-6,2,0),R:ui(54,98,8,-6,-3,0),smile:.32},listen:{L:ui(54,112,-2,-6,0,0),R:ui(54,112,2,-6,0,0),smile:.58},proud:{L:ui(52,94,0,-8,0,.88),R:ui(52,94,0,-8,0,.88),smile:.88},celebrate:{L:ui(54,100,0,-10,0,1),R:ui(54,100,0,-10,0,1),smile:1}},Xp=[.68,.76,.82,.86,.58],hc=[.62,.68,.74,.78,.42],fc=[.64,.72,.84,.88,.6],kp=[.4,.34,.44,.52,.28],Jg={idle:{expression:"neutral",hands:["relaxed","relaxed"],joints:{...yi}},blink:{expression:"blink",hands:["relaxed","relaxed"],joints:{...yi,head:[2,0,0]}},inspect:{expression:"inspect",shiftX:.22,hands:["relaxed",Xp],joints:{...yi,torso:[4,-14,2],neck:[2,-4,1],head:[2,-14,4],shoulderL:[6,0,11],elbowL:[-20,0,0],shoulderR:[-36,8,-50],elbowR:[-36,0,-22],wristR:[-6,-8,18],hipL:[-3,0,2],hipR:[2,0,-1],kneeL:[6,0,0]}},think:{expression:"thinking",shiftX:-.2,hands:["open","point"],joints:{...yi,torso:[4,10,-2],head:[-4,13,-6],shoulderL:[-28,10,28],elbowL:[-50,0,12],wristL:[-8,56,-4],shoulderR:[-40,0,-8],elbowR:[-84,0,16],wristR:[-14,24,6]}},point:{expression:"focused",shiftX:-.22,hands:["point","relaxed"],joints:{...yi,torso:[3,12,-2],head:[2,16,-4],shoulderL:[-36,12,42],elbowL:[-30,0,14],wristL:[-6,78,-6],shoulderR:[5,0,-10],elbowR:[-18,0,0]}},type:{expression:"focused",lift:-.03,shiftX:.22,hands:[kp,kp],joints:{...yi,torso:[10,-16,0],neck:[3,-4,0],head:[9,-10,0],shoulderL:[-54,-26,-38],shoulderR:[-46,12,-20],elbowL:[-32,0,-18],elbowR:[-40,0,-8],wristL:[-4,-84,8],wristR:[-4,84,-8],hipL:[-10,0,1.5],hipR:[-10,0,-1.5],kneeL:[20,0,0],kneeR:[20,0,0],ankleL:[-10,0,0],ankleR:[-10,0,0]}},organize:{expression:"focused",shiftX:-.22,hands:["open","relaxed"],joints:{...yi,torso:[4,13,-2],head:[2,15,-4],shoulderL:[-42,14,34],elbowL:[-50,0,14],wristL:[-8,68,-6],shoulderR:[-22,-8,-16],elbowR:[-42,0,-8],wristR:[-6,-40,4]}},deploy:{expression:"proud",shiftX:.2,hands:["relaxed","open"],joints:{...yi,torso:[3,-12,1],head:[1,-12,3],shoulderL:[4,0,10],elbowL:[-18,0,0],shoulderR:[-36,12,-28],elbowR:[-52,0,-10],wristR:[-6,-58,8]}},celebrate:{expression:"celebrate",lift:.015,shiftX:0,hands:["open","open"],joints:{...yi,torso:[-3,0,0],head:[-5,0,0],shoulderL:[-28,0,56],shoulderR:[-28,0,-56],elbowL:[-52,0,18],elbowR:[-52,0,-18],wristL:[0,68,0],wristR:[0,-68,0]}},analyze:{expression:"analyze",shiftX:-.22,hands:["point","relaxed"],joints:{...yi,torso:[3,13,-2],head:[2,16,-4],shoulderL:[-38,12,34],elbowL:[-48,0,12],wristL:[-6,58,-8],shoulderR:[-18,0,-12],elbowR:[-36,0,4]}},listen:{expression:"listen",shiftX:.04,hands:[hc,fc],joints:{...yi,torso:[2,-4,-1],head:[2,4,-3],shoulderL:[-26,8,24],elbowL:[-54,0,10],wristL:[6,-12,-8],shoulderR:[-30,6,-24],elbowR:[-52,0,-6],wristR:[-8,-22,10]}}},Qg={pointLeft:{expression:"focused",shiftX:.21,hands:["relaxed","open"],joints:{...yi,torso:[4,-13,2],head:[2,-16,4],shoulderL:[5,0,10],elbowL:[-18,0,0],shoulderR:[-38,12,-38],elbowR:[-36,0,-14],wristR:[-6,-74,6]}},inspectSweep:{expression:"curious",shiftX:.22,hands:["relaxed",Xp],joints:{...yi,torso:[6,-18,3],head:[-2,-18,5],shoulderL:[8,0,12],elbowL:[-22,0,0],shoulderR:[-44,10,-54],elbowR:[-34,0,-24],wristR:[-10,-12,18]}},organizeReach:{expression:"curious",shiftX:-.22,hands:["point","relaxed"],joints:{...yi,torso:[6,17,-3],head:[3,19,-5],shoulderL:[-52,18,46],elbowL:[-34,0,16],wristL:[-10,76,-8],shoulderR:[-18,-6,-14],elbowR:[-38,0,-6]}},deployPress:{expression:"focused",lift:-.02,shiftX:.18,hands:["relaxed","point"],joints:{...yi,torso:[10,-16,3],head:[10,-18,4],shoulderL:[8,0,12],elbowL:[-22,0,0],shoulderR:[-44,14,-34],elbowR:[-26,0,-8],wristR:[8,78,-10],hipL:[-6,0,2],hipR:[-8,0,-2],kneeL:[12,0,0],kneeR:[16,0,0],ankleL:[-6,0,0],ankleR:[-8,0,0]}},deploySuccess:{expression:"celebrate",lift:.012,shiftX:.2,hands:["relaxed","fist"],joints:{...yi,torso:[-2,-8,1],head:[-3,-8,2],shoulderL:[-8,0,16],elbowL:[-28,0,4],shoulderR:[-44,8,-34],elbowR:[-86,0,-12],wristR:[0,18,0]}},analyzeAdjust:{expression:"focused",shiftX:-.22,hands:["point","relaxed"],joints:{...yi,torso:[6,16,-2],head:[5,18,-4],shoulderL:[-30,14,38],elbowL:[-34,0,10],wristL:[4,66,-8],shoulderR:[-16,0,-12],elbowR:[-32,0,4]}},contactInspect:{expression:"curious",shiftX:.06,hands:[hc,fc],joints:{...yi,torso:[3,-10,1],head:[1,-13,4],shoulderL:[-26,8,24],elbowL:[-54,0,10],wristL:[6,-12,-8],shoulderR:[-36,12,-26],elbowR:[-50,0,-8],wristR:[-10,-34,8]}},contactCelebrate:{expression:"celebrate",lift:.012,shiftX:.04,hands:[hc,fc],joints:{...yi,torso:[-2,-4,0],head:[-4,2,-2],shoulderL:[-26,8,26],elbowL:[-54,0,12],wristL:[6,-10,-8],shoulderR:[-44,6,-40],elbowR:[-72,0,-14],wristR:[-6,-24,6]}}},qp={...Jg,...Qg},dc={process:{fov:26,theta:-6,phi:-3.2,targetX:0,targetY:.95,targetZ:0,frameHalfHeight:1.13,frameHalfWidth:1.23},service:{fov:26,theta:-7,phi:-3,targetX:0,targetY:.95,targetZ:0,frameHalfHeight:1.13,frameHalfWidth:1.25},contact:{fov:26,theta:-8,phi:-2.8,targetX:0,targetY:.95,targetZ:0,frameHalfHeight:1.13,frameHalfWidth:1.08}},L3=[...al.process.map(n=>({variant:"process",sceneKey:n,filename:`process-${n}.webp`,width:1e3,height:800})),...al.service.map(n=>({variant:"service",sceneKey:n,filename:`service-${n}.webp`,width:1040,height:780})),...al.contact.map(n=>({variant:"contact",sceneKey:n,filename:`contact-${n}.webp`,width:840,height:840}))];function Je(n,e,t,i=.016){let r=Math.min(i,n*.45,e*.45),s=n/2,o=e/2,a=new Rr;a.moveTo(-s+r,-o),a.lineTo(s-r,-o),a.quadraticCurveTo(s,-o,s,-o+r),a.lineTo(s,o-r),a.quadraticCurveTo(s,o,s-r,o),a.lineTo(-s+r,o),a.quadraticCurveTo(-s,o,-s,o-r),a.lineTo(-s,-o+r),a.quadraticCurveTo(-s,-o,-s+r,-o);let l=Math.min(.0035,t*.25,r*.35),c=new Io(a,{depth:Math.max(.002,t-l*2),bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:2,curveSegments:6});return c.center(),c}function Tn(n,e=.006,t=20){let i=new br(n.map(r=>new V(...r)));return new No(i,t,e,8,!1)}var mi=new tt(5393006),qi=new tt(10980346),Vp=new tt(9133302),Hi=new tt(15722239),Yi=new tt(3462041);function It(n=10980346){return new vi({color:n})}function Yp(n){if(!n?.scene)return null;if(n._proboSceneProps)return n._proboSceneProps;let e=n.materials||{},t=e.pearl||new Ci({color:15526640,roughness:.24}),i=e.metal||new Ci({color:10722235,metalness:.82,roughness:.3}),r=e.metalLight||new Ci({color:13222620,metalness:.58,roughness:.26}),s=e.black||new Ci({color:526347,roughness:.22}),o=new tn({color:591888,roughness:.36,metalness:.08,clearcoat:.18,clearcoatRoughness:.34}),a=It(15722239),l=It(10980346),c=It(9133302),u=It(3462041),m=It(4866915),d=new vi({color:6116728,wireframe:!0,transparent:!0,opacity:.44}),h=new vi({color:13154559,transparent:!0,opacity:.26,depthWrite:!1}),M=new vi({color:12166911,transparent:!0,opacity:.14,side:ai,depthWrite:!1}),C=new Et;C.name="stagePropsRoot",n.scene.add(C);let v=n.joints?.wristR||n.scene.getObjectByName("wristR"),g=n.joints?.wristL||n.scene.getObjectByName("wristL"),E=new Et;E.name="magnifierProp",E.visible=!1,E.position.set(-.035,-.105,.03),E.rotation.set(.06,.1,.48),E.scale.setScalar(1.25);{let D=new ve(new ii(.014,.017,.175,18),s);D.rotation.x=Math.PI/2,D.position.set(0,0,.036),E.add(D);let B=new ve(new ii(.016,.016,.055,18),r);B.rotation.x=Math.PI/2,B.position.set(0,0,.095),E.add(B);let Y=new ve(new Ii(.019,.0045,10,24),a);Y.position.set(0,0,.124),E.add(Y);let Z=new Et;Z.position.set(0,0,.238),Z.rotation.set(Math.PI/2-.1,0,-.44),E.add(Z);let ne=new ve(new Ii(.108,.0155,18,48),r);Z.add(ne);let oe=It(15722239),Te=new ve(new Ii(.092,.005,12,42),oe);Z.add(Te);let he=new ki(.091,24,16);he.scale(1,1,.18);let ie=new vi({color:12031220,transparent:!0,opacity:.36,depthWrite:!1});Z.add(new ve(he,ie));let Ee=new ii(.088,.155,.22,24,1,!0);Ee.rotateZ(Math.PI/2),Ee.translate(-.12,0,-.04);let Pe=new ve(Ee,M);Z.add(Pe),E.userData={innerRingMat:oe,coneMesh:Pe}}v?.add(E);let b=new tn({color:591890,roughness:.46,metalness:.06,clearcoat:.14,clearcoatRoughness:.42,envMapIntensity:.28}),x=new Et;x.name="clipboardProp",x.visible=!1,x.position.set(.118,-.224,.068),x.rotation.set(1.36,-.16,-.1),x.scale.setScalar(1.26);let U=[];{let D=new ve(Je(.225,.295,.015,.024),b);x.add(D);let B=new ve(Je(.242,.312,.01,.027),r);B.position.z=-.007,x.add(B);let Y=new ve(Je(.098,.032,.02,.01),t);Y.position.set(0,.138,.012),x.add(Y);for(let Z=0;Z<3;Z++){let ne=.056-Z*.068,oe=It(7167904),Te=It(7167904),he=new ve(new ii(.016,.016,.012,16),oe);he.rotation.x=Math.PI/2,he.position.set(-.07,ne,.012);let ie=new ve(Je(.116,.022,.01,.008),Te);ie.position.set(.018,ne,.012),x.add(he,ie),U.push({dotMat:oe,barMat:Te,bar:ie})}}g?.add(x);let P=new Et;P.name="stylusProp",P.visible=!1,P.position.set(.024,-.118,.044),P.rotation.set(.2,.16,-.22),P.scale.setScalar(1.24);{let D=new ii(.0078,.0078,.165,14);D.rotateX(Math.PI/2);let B=new ve(D,s);B.position.z=.028,P.add(B);let Y=new ii(.0092,.0092,.048,14);Y.rotateX(Math.PI/2);let Z=new ve(Y,r);Z.position.z=.066,P.add(Z);let ne=new _s(.0082,.026,14);ne.rotateX(Math.PI/2);let oe=new ve(ne,a);oe.position.z=.122,P.add(oe)}v?.add(P);let _={},T=(D,B,Y=0,Z=1)=>{let ne=new Et;return ne.name=`scene_${D}`,ne.position.set(...B),ne.rotation.y=Y*ws,Z!==1&&ne.scale.setScalar(Z),ne.visible=!1,C.add(ne),_[D]=ne,ne},q=(D,B,Y,Z=i)=>{let ne=new ve(Je(B,Y,.016,.026),o),oe=new ve(Je(B+.022,Y+.022,.01,.03),Z);oe.position.z=-.008;let Te=new ve(Je(B-.06,.013,.006,.005),r);return Te.position.set(0,Y/2-.032,.011),D.add(oe,ne,Te),ne},z={"process:discover":()=>{let D=T("process:discover",[-.82,1.14,.18],22,1.16);q(D,.54,.4);let B=[[-.18,.05,.018],[-.04,.1,.022],[-.04,-.08,.022],[.1,.02,.024],[.2,.02,.026]],Z=[[B[0],B[1]],[B[0],B[2]],[B[1],B[3]],[B[2],B[3]],[B[3],B[4]]].map(([oe,Te])=>{let he=It(5393006),ie=[(oe[0]+Te[0])/2,(oe[1]+Te[1])/2,.018];return D.add(new ve(Tn([oe,ie,Te],.0052,12),he)),he}),ne=B.map((oe,Te)=>{let he=new Et;he.position.set(...oe);let ie=new ve(new ii(.032,.034,.016,20),Te===4?r:t);ie.rotation.x=Math.PI/2;let Ee=It(5393006),Pe=new ve(new ii(.02,.02,.02,20),Ee);return Pe.rotation.x=Math.PI/2,he.add(ie,Pe),D.add(he),{puck:he,capMat:Ee}});return D.userData.update=(oe,Te)=>{D.position.y=1.14+Math.sin(Te*1.5)*.012,ne.forEach((he,ie)=>{let Ee=Bt(ie*.14,ie*.14+.36,oe);he.capMat.color.copy(mi).lerp(ie===4?Hi:qi,Ee),he.puck.position.z=.018+.012*Ee}),Z.forEach((he,ie)=>{let Ee=Bt(ie*.12+.08,ie*.12+.42,oe);he.color.copy(mi).lerp(Hi,Ee)})},D},"process:strategize":()=>{let D=T("process:strategize",[.8,1.15,.18],-20,1.16);q(D,.56,.42);let B=[.09,-.01,-.11],Y=[];B.forEach((oe,Te)=>{let he=new ve(Je(.46,.008,.005,.003),i);he.position.set(0,oe,.011),D.add(he);let ie=new Et,Ee=-.13+Te*.13,Pe=Te===0?Ee:Ee+.085;ie.position.set(Pe,oe,.022);let Ge=new ve(Je(.148,.066,.018,.012),t),Le=It(Te===0?10980346:5393006),Ye=new ve(Je(.108,.014,.008,.005),Le);Ye.position.set(0,.008,.01),ie.add(Ge,Ye),D.add(ie),Y.push({cardGrp:ie,startX:Pe,targetX:Ee,stripeMat:Le})});let Z=It(5393006),ne=It(5393006);return D.add(new ve(Tn([[-.06,.09,.02],[0,.04,.024],[0,-.01,.02]],.0045,10),Z)),D.add(new ve(Tn([[.07,-.01,.02],[.13,-.06,.024],[.13,-.11,.02]],.0045,10),ne)),D.userData.update=(oe,Te)=>{D.position.y=1.15+Math.sin(Te*1.4)*.012,Y.forEach((he,ie)=>{let Ee=Bt(ie*.12,.68+ie*.1,oe);he.cardGrp.position.x=he.startX+(he.targetX-he.startX)*Ee,he.stripeMat.color.copy(mi).lerp(ie===2?Hi:qi,Ee)}),Z.color.copy(mi).lerp(qi,Bt(.35,.75,oe)),ne.color.copy(mi).lerp(Hi,Bt(.55,.92,oe))},D},"process:create":()=>{let D=T("process:create",[0,0,0],0),B=new Et;B.position.set(-.3,.03,.24),B.rotation.y=48*ws,B.scale.setScalar(1.08);let Y=new ve(new ii(.11,.13,.018,24),s);Y.position.set(0,.009,-.02);let Z=new ve(Je(.058,.64,.058,.014),s);Z.position.set(0,.33,-.02);let ne=new ve(Je(.01,.54,.064,.004),l);ne.position.set(0,.33,-.02);let oe=new ve(Je(.56,.024,.3,.022),o);oe.position.set(0,.665,0);let Te=new ve(Je(.572,.009,.31,.022),i);Te.position.set(0,.658,0),B.add(Y,Z,ne,Te,oe);let he=new Et;he.position.set(.03,.682,.02);let ie=new ve(Je(.35,.014,.22,.014),s),Ee=new ve(Je(.356,.006,.226,.014),i);Ee.position.y=-.004;let Pe=new ve(Je(.28,.005,.115,.006),l);Pe.position.set(0,.008,.028),he.add(Ee,ie,Pe);let Ge=new Et;Ge.position.set(0,.007,-.102),Ge.rotation.x=-.28;let Le=new ve(Je(.35,.23,.012,.014),s);Le.position.set(0,.115,-.004);let Ye=new ve(Je(.356,.236,.006,.015),i);Ye.position.set(0,.115,-.007);let $e=new ve(Je(.322,.202,.006,.01),o);$e.position.set(0,.115,.003),[{x:-.05,y:.172,w:.17,mat:a},{x:-.02,y:.142,w:.22,mat:l},{x:-.06,y:.112,w:.14,mat:u},{x:-.01,y:.082,w:.2,mat:l},{x:-.05,y:.052,w:.15,mat:a}].forEach(Se=>{let Ue=new ve(Je(Se.w,.013,.006,.005),Se.mat);Ue.position.set(Se.x,Se.y,.008),Ge.add(Ue)}),Ge.add(Ye,Le,$e),he.add(Ge),B.add(he),D.add(B);let qe=new Et;qe.position.set(-.76,1.3,.14),qe.rotation.y=24*ws,qe.scale.setScalar(1.14),q(qe,.4,.29);let pt=[{pos:[0,.05,.016],size:[.3,.058,.012],mat:It(5393006),target:qi},{pos:[-.076,-.038,.016],size:[.132,.078,.012],mat:It(5393006),target:Hi},{pos:[.076,-.038,.016],size:[.132,.078,.012],mat:It(5393006),target:Yi}].map(Se=>{let Ue=new ve(Je(...Se.size,.008),Se.mat);return Ue.position.set(...Se.pos),qe.add(Ue),{mesh:Ue,mat:Se.mat,target:Se.target,baseZ:Se.pos[2]}});return D.add(qe),D.userData.update=(Se,Ue,Oe)=>{if(qe.position.y=1.3+Math.sin(Ue*1.5)*.012,pt.forEach((Ze,Ve)=>{let ft=Bt(Ve*.18,Ve*.18+.42,Se);Ze.mat.color.copy(mi).lerp(Ze.target,ft);let rt=.72+.28*ft;Ze.mesh.scale.set(rt,rt,1),Ze.mesh.position.z=Ze.baseZ+.008*ft}),Oe?.joints&&Se<.82){let Ze=Math.sin(Math.PI*Rs(Se/.82,0,1)),Ve=Math.sin(Se*34)*4.5*Ze;Oe.joints.wristL.rotation.x+=Ve*ws,Oe.joints.wristR.rotation.x-=Ve*ws}},D},"process:launch":()=>{let D=T("process:launch",[-.68,.03,.2],20,1.09),B=new ve(new ii(.16,.185,.024,28),i);B.position.y=.012;let Y=new ve(new ii(.068,.092,.72,24),s);Y.position.y=.37;let Z=new ve(new Ii(.082,.005,10,28),l);Z.rotation.x=Math.PI/2,Z.position.y=.55;let ne=new Et;ne.position.y=.74,ne.rotation.x=.34;let oe=new ve(Je(.28,.2,.028,.022),r);oe.rotation.x=Math.PI/2;let Te=new ve(new ii(.064,.068,.022,24),s);Te.position.y=.014;let he=It(10980346),ie=new ve(new ii(.05,.052,.028,24),he);ie.position.y=.03,ne.add(oe,Te,ie),D.add(B,Y,Z,ne);let Ee=new Et;Ee.position.set(0,1.16,0);let Pe=new ve(new Ii(.155,.009,14,42),r),Ge=It(10980346),Le=new ve(new Ii(.122,.008,12,40),Ge),Ye=It(9133302),$e=new ve(new Ts(.054,0),Ye);return Ee.add(Pe,Le,$e),D.add(Ee),D.userData.update=(Fe,qe)=>{let pt=Fe<.42?Math.sin(Fe/.42*Math.PI):0;ie.position.y=.03-.016*pt;let Se=Bt(.38,.58,Fe);he.color.copy(qi).lerp(Yi,Se),Ge.color.copy(qi).lerp(Yi,Se),Ye.color.copy(Vp).lerp(Hi,Se),Ee.position.y=1.16+.035*Se+Math.sin(qe*1.6)*.01,Pe.rotation.y=Se*(Math.PI*.5),$e.rotation.y=Se*(Math.PI*.75)+qe*.25},D},"process:improve":()=>{let D=T("process:improve",[.8,1.14,.2],-22,1.16);q(D,.56,.42);let B=new ve(Je(.014,.25,.008,.005),i);B.position.set(-.19,-.015,.014);let Y=It(10980346),Z=new ve(Je(.008,.24,.009,.004),Y);Z.position.set(-.19,-.015,.016);let ne=new ve(Je(.052,.028,.022,.008),t);ne.position.set(-.19,-.08,.024),D.add(B,Z,ne);let Te=[{x:-.06,baseH:.09,maxH:.16,col:qi},{x:.04,baseH:.11,maxH:.21,col:Hi},{x:.14,baseH:.13,maxH:.26,col:Yi}].map(Ge=>{let Le=It(5393006),Ye=new ve(Je(.054,1,.016,.008),Le);return Ye.position.set(Ge.x,-.14+Ge.baseH/2,.018),Ye.scale.y=Ge.baseH,D.add(Ye),{...Ge,mesh:Ye,mat:Le}}),he=It(5393006),ie=new ve(Tn([[-.1,-.05,.028],[-.01,-.01,.032],[.08,.06,.034],[.18,.13,.036]],.0065,20),he),Ee=It(5393006),Pe=new ve(new ki(.018,16,12),Ee);return Pe.position.set(.18,.13,.036),D.add(ie,Pe),D.userData.update=(Ge,Le)=>{D.position.y=1.14+Math.sin(Le*1.45)*.012;let Ye=Bt(0,.56,Ge);ne.position.y=-.09+.16*Ye;let $e=Bt(.18,.88,Ge);Te.forEach(Fe=>{let qe=Fe.baseH+(Fe.maxH-Fe.baseH)*$e;Fe.mesh.scale.y=qe,Fe.mesh.position.y=-.14+qe/2,Fe.mat.color.copy(mi).lerp(Fe.col,$e)}),he.color.copy(mi).lerp(Hi,$e),Ee.color.copy(mi).lerp(Yi,Bt(.55,.92,Ge))},D},"service:custom-software-development":()=>{let D=T("service:custom-software-development",[-.78,1.12,.2],20,1.18),B=new ve(Je(.19,.115,.065,.016),t);B.position.set(-.14,.115,.02);let Y=new Et,Z=new ve(Je(.2,.135,.085,.018),r),ne=It(10980346),oe=new ve(Je(.15,.024,.092,.008),ne);Y.add(Z,oe),Y.position.set(.02,0,.04);let Te=new Et;Te.position.set(.14,-.125,.01);for(let Pe=0;Pe<2;Pe++){let Ge=new ve(new ii(.072,.072,.046,24),Pe===0?s:i);Ge.position.y=(Pe-.5)*.054,Te.add(Ge)}let he=It(5393006),ie=new ve(Tn([[-.14,.06,.02],[-.05,.03,.04],[.02,0,.04]],.0065,12),he),Ee=new ve(Tn([[.02,-.02,.04],[.09,-.07,.03],[.14,-.1,.01]],.0065,12),he);return D.add(B,Y,Te,ie,Ee),D.userData.update=(Pe,Ge)=>{D.position.y=1.12+Math.sin(Ge*1.4)*.012;let Le=bn(Bt(0,.78,Pe));Y.position.set(.08-.06*Le,.04-.04*Le,.09-.05*Le),he.color.copy(mi).lerp(Hi,Bt(.35,.88,Pe)),ne.color.copy(qi).lerp(Yi,Bt(.55,.95,Pe))},D},"service:web-application-development":()=>{let D=T("service:web-application-development",[.82,1.15,.2],-20,1.15);q(D,.58,.4),[-.23,-.205,-.18].forEach((he,ie)=>{let Ee=new ve(new ki(.0075,10,8),ie===2?u:l);Ee.position.set(he,.168,.014),D.add(Ee)});let B=new ve(Je(.21,.11,.016,.012),t),Y=new ve(Je(.15,.016,.008,.005),l);Y.position.set(0,.018,.01),B.add(Y);let Z=new ve(Je(.22,.11,.016,.012),r),ne=new ve(Je(.16,.016,.008,.005),u);ne.position.set(0,.018,.01),Z.add(ne);let oe=new Et,Te=new ve(Je(.46,.12,.014,.012),s);oe.add(Te);for(let he=0;he<5;he++){let ie=.035+he*.012,Ee=new ve(Je(.045,ie,.012,.006),he===4?a:l);Ee.position.set(-.15+he*.075,-.035+ie/2,.012),oe.add(Ee)}return D.add(B,Z,oe),D.userData.update=(he,ie)=>{D.position.y=1.15+Math.sin(ie*1.45)*.012;let Ee=bn(Bt(0,.85,he));B.position.set(-.12,.055,.016+.036*Ee),Z.position.set(.12,.055,.016+.052*Ee),oe.position.set(0,-.095,.014+.024*Ee)},D},"service:mobile-app-development":()=>{let D=T("service:mobile-app-development",[-.72,1.14,.24],22,1.18),B=new ve(Je(.27,.51,.026,.038),r),Y=new ve(Je(.242,.48,.012,.03),s);Y.position.z=.01;let Z=new ve(Je(.068,.015,.006,.007),i);Z.position.set(0,.205,.018),D.add(B,Y,Z);let ne=[{y:.11,h:.095,mat:t,accent:l,startX:-.07},{y:-.02,h:.115,mat:r,accent:a,startX:.07},{y:-.15,h:.062,mat:t,accent:u,startX:-.05}].map((oe,Te)=>{let he=new Et,ie=new ve(Je(.195,oe.h,.014,.014),oe.mat),Ee=new ve(Je(.13,.014,.008,.006),oe.accent);return Ee.position.set(0,0,.009),he.add(ie,Ee),D.add(he),{grp:he,...oe,idx:Te}});return D.userData.update=(oe,Te)=>{D.position.y=1.14+Math.sin(Te*1.5)*.012,ne.forEach(he=>{let ie=bn(Bt(he.idx*.14,he.idx*.14+.62,oe));fe(he.grp,he.startX*(1-ie),he.y,.056-.026*ie)})},D},"service:mvp-development":()=>{let D=T("service:mvp-development",[0,0,0],0),B=new Et;B.position.set(.72,1.06,.22),B.rotation.y=-20*ws,B.scale.setScalar(1.18);let Y=new ve(new ii(.18,.2,.022,28),i);Y.position.y=-.16;let Z=new ve(Je(.25,.082,.18,.016),s);Z.position.y=-.1;let ne=new ve(Je(.23,.082,.165,.016),r);ne.position.y=-.005;let oe=new ve(Je(.21,.084,.15,.016),t),Te=It(10980346),he=new ve(Je(.022,.26,.168,.006),Te);he.position.y=-.005,B.add(Y,Z,ne,oe,he),D.add(B);let ie=new ve(new hn(.11,.11,.11),d);ie.position.set(.68,.68,.18),ie.rotation.set(.28,.42,.18);let Ee=new ve(new hn(.088,.088,.088),d);return Ee.position.set(.84,.62,.12),Ee.rotation.set(-.22,-.35,.14),D.add(ie,Ee),D.userData.update=(Pe,Ge)=>{B.position.y=1.06+Math.sin(Ge*1.45)*.01;let Le=bn(Bt(.08,.72,Pe));oe.position.y=.2-.11*Le,Te.color.copy(qi).lerp(Yi,Bt(.62,.92,Pe))},D},"service:ai-automation":()=>{let D=T("service:ai-automation",[-.78,1.14,.2],20,1.16);q(D,.56,.38);let B=new ve(Je(.092,.12,.016,.01),t);B.position.set(-.19,.01,.022);let Y=new ve(new Ts(.056,0),r);Y.position.set(-.06,.01,.034);let Z=new ve(new Ii(.072,.0045,10,32),l);Z.position.copy(Y.position);let ne=It(5393006),oe=new ve(new Ii(.052,.0085,12,32),ne);oe.position.set(.08,.01,.028);let Te=new ve(new ki(.022,16,12),ne);Te.position.copy(oe.position);let he=new ve(new ii(.042,.042,.088,22),i);he.position.set(.2,.01,.024);let ie=It(5393006),Ee=new ve(new ii(.03,.03,.094,20),ie);Ee.position.copy(he.position);let Pe=It(5393006),Ge=new ve(Tn([[-.19,.01,.02],[-.06,.01,.025],[.08,.01,.025],[.2,.01,.02]],.0055,20),Pe);return D.add(B,Y,Z,oe,Te,he,Ee,Ge),D.userData.update=(Le,Ye)=>{D.position.y=1.14+Math.sin(Ye*1.45)*.012,Y.rotation.y=Le*Math.PI*.5+Ye*.35,Pe.color.copy(mi).lerp(qi,Bt(.1,.65,Le)),ne.color.copy(mi).lerp(Yi,Bt(.42,.82,Le)),ie.color.copy(mi).lerp(Hi,Bt(.65,.96,Le))},D},"service:product-design":()=>{let D=T("service:product-design",[.8,1.15,.2],-20,1.16);q(D,.54,.4);let B=It(5393006);[-.08,.08].forEach(he=>{let ie=new ve(Je(.46,.005,.004,.002),B);ie.position.set(0,he,.012),D.add(ie)});let Y=[t,l,r].map((he,ie)=>{let Ee=new ve(new ki(.028,20,16),he);return Ee.position.set(-.15+ie*.075,.085,.026),D.add(Ee),Ee}),Z=new ve(Je(.2,.095,.018,.014),t),ne=new ve(Je(.12,.024,.01,.01),c);ne.position.set(0,-.012,.011),Z.add(ne);let oe=new ve(Je(.19,.095,.018,.014),r),Te=new ve(Je(.13,.014,.008,.005),a);return Te.position.set(0,.015,.011),oe.add(Te),D.add(Z,oe),D.userData.update=(he,ie)=>{D.position.y=1.15+Math.sin(ie*1.45)*.012;let Ee=bn(Bt(0,.82,he));Z.position.set(-.11-.04*(1-Ee),-.055,.024),oe.position.set(.12+.04*(1-Ee),-.055,.024),Y.forEach((Pe,Ge)=>{Pe.position.z=.018+.014*Bt(Ge*.15,Ge*.15+.5,he)}),B.color.copy(mi).lerp(Hi,Bt(.45,.9,he))},D},"service:search-engine-optimization":()=>{let D=T("service:search-engine-optimization",[-.82,1.14,.18],22,1.16);q(D,.56,.44);let B=new ve(Je(.34,.042,.012,.018),s);B.position.set(-.05,.145,.016);let Y=It(5393006),Z=new ve(new Ii(.024,.0055,10,28),Y);Z.position.set(.19,.145,.02);let ne=new ve(new ki(.011,14,10),Y);ne.position.copy(Z.position),D.add(B,Z,ne);let oe=new Et,Te=new ve(Je(.36,.068,.018,.012),t),he=It(10980346),ie=new ve(Je(.24,.015,.008,.006),he);ie.position.set(-.03,.008,.011),oe.add(Te,ie);let Ee=new ve(Je(.35,.06,.014,.01),i),Pe=new ve(Je(.35,.06,.014,.01),i);D.add(oe,Ee,Pe);let Ge=It(5393006),Le=new ve(Tn([[.14,-.15,.026],[.17,-.07,.03],[.2,.01,.034],[.23,.09,.038]],.006,18),Ge);return D.add(Le),D.userData.update=(Ye,$e)=>{D.position.y=1.14+Math.sin($e*1.45)*.012;let Fe=bn(Bt(.18,.86,Ye));oe.position.set(-.04,-.115+.17*Fe,.02+.018*Fe),Ee.position.set(-.04,.055-.085*Fe,.016),Pe.position.set(-.04,-.03-.085*Fe,.016),Y.color.copy(mi).lerp(Yi,Bt(.15,.55,Ye)),he.color.copy(qi).lerp(Yi,Bt(.55,.92,Ye)),Ge.color.copy(mi).lerp(Hi,Bt(.25,.88,Ye))},D},"service:paid-advertising":()=>{let D=T("service:paid-advertising",[.81,1.14,.2],-20,1.15),B=new Et;B.position.set(0,.21,.025);let Y=new ve(Je(.54,.078,.02,.036),o),Z=new ve(Je(.556,.092,.012,.042),r);Z.position.z=-.006;let ne=new ve(new Ii(.018,.0045,10,24),a);ne.position.set(-.21,0,.014);let oe=It(5393006),Te=new ve(Je(.24,.016,.008,.007),oe);Te.position.set(-.03,0,.014);let he=new ve(Je(.082,.036,.01,.014),u);he.position.set(.19,0,.014),B.add(Z,Y,ne,Te,he),D.add(B);let ie=new Et;ie.position.set(-.185,-.015,.015);let Ee=new ve(Je(.16,.28,.016,.022),o),Pe=new ve(Je(.174,.294,.01,.026),i);Pe.position.z=-.006,ie.add(Pe,Ee);let Ge=[-.038,.038].map((rt,bt)=>{let Mt=new ve(Je(.01,.2,.008,.004),bt===0?l:u);Mt.position.set(rt,0,.011);let St=new ve(Je(.044,.026,.02,.007),t);return St.position.set(rt,-.06,.02),ie.add(Mt,St),St});D.add(ie);let Le=new Et;Le.position.set(.095,-.015,.028);let Ye=new ve(Je(.34,.28,.018,.024),t),$e=new ve(Je(.295,.165,.012,.014),s);$e.position.set(0,.032,.01);let Fe=It(10980346),qe=new _s(.044,.068,3);qe.rotateZ(-Math.PI/2),qe.rotateY(.15);let pt=new ve(qe,Fe);pt.position.set(.008,.032,.024);let Se=new ve(new Ii(.056,.0045,10,32),a);Se.position.set(0,.032,.02);let Ue=It(9133302),Oe=new ve(Je(.22,.036,.012,.016),Ue);Oe.position.set(0,-.092,.012),Le.add(Ye,$e,Se,pt,Oe),D.add(Le);let Ze=It(5393006),Ve=new ve(Tn([[-.22,-.2,.024],[-.08,-.185,.03],[.08,-.155,.036],[.24,-.115,.042]],.007,20),Ze),ft=new ve(new ki(.022,16,12),u);return ft.position.set(.24,-.115,.042),D.add(Ve,ft),D.userData.update=(rt,bt)=>{D.position.y=1.14+Math.sin(bt*1.45)*.012;let Mt=Bt(0,.58,rt);Ge[0].position.y=-.065+.115*Mt,Ge[1].position.y=-.045+.095*Mt;let St=Bt(.18,.88,rt);oe.color.copy(mi).lerp(Hi,St),Fe.color.copy(qi).lerp(Hi,St),Ue.color.copy(Vp).lerp(qi,St),Ze.color.copy(mi).lerp(Yi,St),Le.position.z=.022+.018*St},D},"contact:software":()=>{let D=T("contact:software",[-.65,1.18,.2],20,1.18);q(D,.34,.25);let B=new ve(Je(.088,.058,.016,.008),t);B.position.set(-.08,.03,.018);let Y=new ve(Je(.098,.064,.018,.008),r);Y.position.set(.06,-.03,.022);let Z=new ve(Tn([[-.08,.03,.018],[0,0,.022],[.06,-.03,.022]],.0055,10),a);return D.add(B,Y,Z),D.userData.update=(ne,oe)=>{let Te=1.18*(.86+.14*bn(ne));D.scale.setScalar(Te),D.position.y=1.18+Math.sin(oe*1.5)*.01},D},"contact:mobile":()=>{let D=T("contact:mobile",[-.63,1.18,.22],22,1.18),B=new ve(Je(.18,.32,.02,.026),r),Y=new ve(Je(.158,.295,.01,.022),s);Y.position.z=.008;let Z=new ve(Je(.125,.065,.01,.01),t);Z.position.set(0,.055,.018);let ne=new ve(Je(.125,.055,.01,.01),l);return ne.position.set(0,-.035,.018),D.add(B,Y,Z,ne),D.userData.update=(oe,Te)=>{let he=1.18*(.86+.14*bn(oe));D.scale.setScalar(he),D.position.y=1.18+Math.sin(Te*1.5)*.01},D},"contact:seo":()=>{let D=T("contact:seo",[-.65,1.18,.2],20,1.18);q(D,.34,.25);let B=new ve(Je(.24,.048,.016,.01),t);B.position.set(-.01,.035,.02);let Y=new ve(new ki(.015,14,10),u);Y.position.set(.12,.035,.024);let Z=new ve(Tn([[-.11,-.075,.02],[-.02,-.045,.024],[.09,-.005,.026]],.006,14),a);return D.add(B,Y,Z),D.userData.update=(ne,oe)=>{let Te=1.18*(.86+.14*bn(ne));D.scale.setScalar(Te),D.position.y=1.18+Math.sin(oe*1.5)*.01},D},"contact:ads":()=>{let D=T("contact:ads",[-.65,1.18,.2],20,1.18);q(D,.34,.25);let B=new ve(Je(.13,.11,.016,.01),t);return B.position.set(-.07,0,.02),[.05,.085,.125].forEach((Y,Z)=>{let ne=new ve(Je(.032,Y,.014,.006),Z===2?u:Z===1?a:l);ne.position.set(.03+Z*.045,-.065+Y/2,.02),D.add(ne)}),D.add(B),D.userData.update=(Y,Z)=>{let ne=1.18*(.86+.14*bn(Y));D.scale.setScalar(ne),D.position.y=1.18+Math.sin(Z*1.5)*.01},D},"contact:celebrate":()=>{let D=T("contact:celebrate",[-.66,1.24,.22],18,1.18),B=new ve(new Ii(.105,.009,14,40),u),Y=new ve(new Ii(.138,.0045,10,40),r),Z=new ve(Je(.052,.017,.014,.006),a);Z.position.set(-.022,-.012,.01),Z.rotation.z=-.68;let ne=new ve(Je(.092,.017,.014,.006),a);return ne.position.set(.022,.008,.01),ne.rotation.z=.68,D.add(B,Y,Z,ne),D.userData.update=(oe,Te)=>{let he=1.18*bn(Bt(0,.65,oe));D.scale.setScalar(Math.max(.01,he)),D.position.y=1.24+Math.sin(Te*1.6)*.012,Y.rotation.z=Te*.3},D}};function L(D){if(_[D])return _[D];let B=z[D];return B?B():null}function fe(D,B,Y,Z){D.position.set(B,Y,Z)}function ye(D=0,B=!1){let Y=B?3:Rs(Math.round(Number(D)||0),0,3),Z=B||Y>=3?Yi:qi;U.forEach((ne,oe)=>{let Te=oe<Y;ne.dotMat.color.copy(Te?Z:mi),ne.barMat.color.copy(Te?B?Yi:Hi:mi)})}function K(D,B,Y=1,Z=0,ne={}){let oe=`${D}:${B}`,Te=L(oe);for(let[Ee,Pe]of Object.entries(_))Pe.visible=Ee===oe;let he=oe==="process:discover"||oe==="service:search-engine-optimization",ie=D==="contact";if(E.visible=he,x.visible=ie,P.visible=ie,he&&E.userData){let Ee=oe==="service:search-engine-optimization";E.userData.innerRingMat.color.copy(Ee?Yi:Hi),M.opacity=.11+.09*Math.sin(Math.PI*Rs(Y,0,1))}ie&&ye(ne.checklistProgress??0,B==="celebrate"),Te?.userData?.update&&Te.userData.update(Rs(Y,0,1),Z,n)}let Me={root:C,handheld:{magnifierProp:E,clipboardProp:x,stylusProp:P},groups:_,ensureSceneGroup:L,setActiveScene:K,updateChecklist:ye};return n._proboSceneProps=Me,Me}var ll={"process:discover":{startPose:"inspectSweep",settledPose:"inspect",expression:"inspect",flight:{yaw:-6,pitch:1,airRatio:0},duration:.9},"process:strategize":{startPose:"organizeReach",settledPose:"organize",expression:"thinking",flight:{yaw:8,pitch:1,airRatio:0},nodAt:.55,duration:.9},"process:create":{startPose:"type",settledPose:"type",expression:"focused",flight:{yaw:-26,pitch:0,airRatio:0},duration:.9},"process:launch":{startPose:"deployPress",midPose:{at:.44,pose:"deploySuccess",dur:.34},settledPose:"deploy",settledAt:.86,expression:"proud",flight:{yaw:-6,pitch:0,airRatio:0},duration:.95},"process:improve":{startPose:"analyzeAdjust",settledPose:"analyze",expression:"analyze",flight:{yaw:8,pitch:0,airRatio:0},duration:.9},"service:custom-software-development":{startPose:"pointLeft",settledPose:"pointLeft",expression:"focused",flight:{yaw:-7,pitch:0,airRatio:0},nodAt:.6,duration:.88},"service:web-application-development":{startPose:"organizeReach",settledPose:"organize",expression:"focused",flight:{yaw:7,pitch:0,airRatio:0},duration:.88},"service:mobile-app-development":{startPose:"pointLeft",settledPose:"pointLeft",expression:"happy",flight:{yaw:-8,pitch:1,airRatio:0},duration:.88},"service:mvp-development":{startPose:"organizeReach",settledPose:"point",expression:"proud",flight:{yaw:7,pitch:0,airRatio:0},nodAt:.58,duration:.88},"service:ai-automation":{startPose:"pointLeft",settledPose:"pointLeft",expression:"analyze",flight:{yaw:-7,pitch:0,airRatio:0},nodAt:.55,duration:.9},"service:product-design":{startPose:"organizeReach",settledPose:"organize",expression:"happy",flight:{yaw:7,pitch:0,airRatio:0},duration:.88},"service:search-engine-optimization":{startPose:"inspectSweep",settledPose:"inspect",expression:"inspect",flight:{yaw:-7,pitch:1,airRatio:0},duration:.92},"service:paid-advertising":{startPose:"analyzeAdjust",settledPose:"analyze",expression:"analyze",flight:{yaw:8,pitch:0,airRatio:0},duration:.9},"contact:listen":{startPose:"listen",settledPose:"listen",expression:"listen",flight:{yaw:-4,pitch:0,airRatio:0},duration:.7},"contact:software":{startPose:"contactInspect",settledPose:"listen",expression:"focused",flight:{yaw:-6,pitch:0,airRatio:0},nodAt:.45,duration:.82},"contact:mobile":{startPose:"contactInspect",settledPose:"listen",expression:"happy",flight:{yaw:-6,pitch:0,airRatio:0},nodAt:.45,duration:.82},"contact:seo":{startPose:"contactInspect",settledPose:"listen",expression:"curious",flight:{yaw:-6,pitch:0,airRatio:0},nodAt:.45,duration:.82},"contact:ads":{startPose:"contactInspect",settledPose:"listen",expression:"analyze",flight:{yaw:-6,pitch:0,airRatio:0},nodAt:.45,duration:.82},"contact:celebrate":{startPose:"contactCelebrate",settledPose:"contactCelebrate",expression:"celebrate",flight:{yaw:-3,pitch:0,airRatio:0},nodAt:.25,duration:.85}};function pc(n){switch(String(n||"")){case"name":return[-12,5,!1];case"email":return[-12,2,!1];case"projectType":return[-13,-1,!0];case"message":return[-12,-5,!1];default:return null}}var Wt,As,mc,Lr=0,gc=0,lr=!1,dl=!1,cl=!1,Pr="process",Cs="discover",Fo=0,Sc=0,pl=.9,Kp=1.85,ul=0,xc=0,ri=ll["process:discover"],_c=!1,vc=!1,Mc=!1,Jp=(n,e,t)=>Math.min(t,Math.max(e,n));function hl(){Lr&&cancelAnimationFrame(Lr),Lr=0}async function yc(n=xc){if(!Wt||!n)return;let e=await createImageBitmap(mc);self.postMessage({type:"snapshot",token:n,bitmap:e},[e])}function Qp(n){if(Lr=0,dl)return;let e=Math.min(.05,Math.max(.001,(n-gc)/1e3));gc=n;let t=n/1e3,i=t-Sc;if(lr){let r=Jp(i/pl,0,1);!_c&&ri.midPose&&r>=ri.midPose.at&&(_c=!0,Wt.setPose(ri.midPose.pose,ri.midPose.dur||.34)),!vc&&r>=(ri.settledAt??.38)&&(vc=!0,Wt.setPose(ri.settledPose,.44),ri.expression&&Wt.setExpression(ri.expression)),!Mc&&ri.nodAt&&r>=ri.nodAt&&(Mc=!0,Wt.glanceAt(null,null,!0))}Wt.renderOnce(e,1),lr&&i<Kp||t<ul?Lr=requestAnimationFrame(Qp):(lr=!1,yc().catch(ml))}function fl(){!dl&&!Lr&&(gc=performance.now(),Lr=requestAnimationFrame(Qp))}function ml(n){self.postMessage({type:"error",message:String(n?.message||n)})}function $g(n){hl(),{variant:Pr,sceneKey:Cs,checklistProgress:Fo,token:xc}=n,ri=ll[`${Pr}:${Cs}`]||ll["process:discover"],Wt.resizeView(n.width,n.height,n.pixelRatio,n.mobile),Wt.setCamera(dc[Pr],0),Wt.setFlight(ri.flight||{yaw:0,pitch:0,airRatio:0}),n.playTransition&&!cl?(lr=!0,Sc=performance.now()/1e3,pl=ri.duration||.9,Kp=pl+.85,_c=!1,vc=ri.startPose===ri.settledPose&&!ri.midPose,Mc=!1,As.ensureSceneGroup(`${Pr}:${Cs}`),Wt.setPose(ri.startPose,.24),ri.startPose===ri.settledPose&&ri.expression&&Wt.setExpression(ri.expression),Wt.renderOnce(.016,1),fl()):(lr=!1,Wt.resetPoseImmediate(ri.settledPose,ri.expression),As.setActiveScene(Pr,Cs,1,1.2,{checklistProgress:Fo}),Wt.renderOnce(.016,4),yc().catch(ml));let e=Pr==="contact"?pc(n.focusedField):null;Wt.glanceAt(e?.[0]??null,e?.[1]??null,e?.[2]||!1),self.postMessage({type:"painted",token:xc})}async function jg(n){if(n.type==="init"){if(typeof self.requestAnimationFrame!="function"||typeof createImageBitmap!="function")throw Error("Worker rendering unavailable");mc=n.canvas,cl=n.reduced;let e=xs().buildProboData({smudge:Dt.surface.smudge,lod:n.lod}).payload;if(Wt=await ic(null,{canvas:mc,width:500,height:400,fixedSize:!0,pixelRatio:n.pixelRatio,mobile:n.mobile,lod:n.lod,overscan:0,posterCutout:!1,mirror:!1,trueAspect:!0,preserveDrawingBuffer:!0,manualLoop:!0,camera:dc.process,extraPoses:qp,extraExpressions:Wp,workerTask:{promise:Promise.resolve(e),cancel(){}},onContextLost:()=>ml("Graphics context lost"),onBeforeRenderStep(t){As&&As.setActiveScene(Pr,Cs,lr?Jp((performance.now()/1e3-Sc)/pl,0,1):1,t,{checklistProgress:Fo})}}),!Wt)throw Error("Worker WebGL unavailable");As=Yp(Wt),self.postMessage({type:"ready"})}else if(n.type==="scene"&&Wt)$g(n);else if(n.type==="resize"&&Wt)Wt.resizeView(n.width,n.height,n.pixelRatio,n.mobile),Wt.renderOnce(0);else if(n.type==="snapshot")await yc(n.token);else if(n.type==="pause")hl(),lr=!1;else if(n.type==="visibility")dl=n.hidden,cl=n.reduced,dl?hl():(lr||performance.now()/1e3<ul)&&fl();else if(n.type==="pointer"&&!cl&&Wt)Wt.setPointerNormalized(n.nx,n.ny),ul=performance.now()/1e3+.75,fl();else if(n.type==="contact"&&Wt){Fo=n.progress,As.updateChecklist(Fo,Cs==="celebrate");let e=pc(n.field);Wt.glanceAt(e?.[0]??null,e?.[1]??null,e?.[2]||!1),ul=performance.now()/1e3+.65,fl()}else n.type==="blink"?Wt?.triggerBlink():n.type==="destroy"&&(hl(),Wt?.destroy(),self.close())}var Zp=Promise.resolve();self.onmessage=({data:n})=>{Zp=Zp.then(()=>jg(n)).catch(ml)};self.postMessage({type:"booted"});})();
