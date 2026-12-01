(()=>{var Ja=0,ca=1,Qa=2;var or=1,$a=2,Wn=3,Gi=0,Lt=1,ti=2,an=0,Rn=1,fa=2,ua=3,ha=4,ja=5;var An=100,el=101,tl=102,il=103,nl=104,rl=200,ol=201,sl=202,al=203,Yo=204,Ko=205,ll=206,cl=207,fl=208,ul=209,hl=210,dl=211,pl=212,ml=213,gl=214,Xr=0,qr=1,Yr=2,wn=3,Kr=4,Zr=5,Jr=6,Qr=7,Zo=0,_l=1,xl=2,Di=0,Jo=1,Qo=2,$o=3,Xn=4,jo=5,qn=6,es=7;var da=300,ln=301,Cn=302,ts=303,is=304,Pn=1e3,Pi=1001,$r=1002,Ot=1003,vl=1004;var jr=1005;var kt=1006,ns=1007;var Si=1008;var Kt=1009,rs=1010,os=1011,gn=1012,sr=1013,ai=1014,di=1015,li=1016,ar=1017,lr=1018,ji=1020,ss=35902,as=35899,ls=1021,cs=1022,yi=1023,Li=1026,Ii=1027,fs=1028,cr=1029,Ni=1030,fr=1031;var ur=1033,hr=33776,dr=33777,pr=33778,mr=33779,eo=35840,to=35841,io=35842,no=35843,ro=36196,oo=37492,so=37496,ao=37488,lo=37489,Yn=37490,co=37491,fo=37808,uo=37809,ho=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,vo=37816,Mo=37817,So=37818,yo=37819,Eo=37820,bo=37821,To=36492,Ro=36494,Ao=36495,wo=36283,Co=36284,Kn=36285,Po=36286;var Ml=3200;var Lo=0,Sl=1,ki="",ii="srgb",Zn="srgb-linear",Jn="linear",xt="srgb";var us=7680;var yl=519,El=512,bl=513,Tl=514,hs=515,Rl=516,Al=517,ds=518,ps=519,wl=35044;var pa="300 es",pi=2e3,_n=2001;function Pl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ll(){let n=_r("canvas");return n.style.display="block",n}var Cl={},gr=null;function ma(...n){let e="THREE."+n.shift();gr?gr("log",e,...n):console.log(e,...n)}function Dl(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=Dl(n);let e="THREE."+n.shift();if(gr)gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=Dl(n);let e="THREE."+n.shift();if(gr)gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function cn(...n){let e=n.join(" ");e in Cl||(Cl[e]=!0,$e(...n))}function Il(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Nl={[Xr]:Xr,[Yr]:Jr,[Kr]:Kr,[wn]:Zr,[qr]:qr,[Jr]:Yr,[Qr]:Qr,[Zr]:wn};var Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ms=Math.PI/180,Do=180/Math.PI;function fn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ei[n&255]+Ei[n>>8&255]+Ei[n>>16&255]+Ei[n>>24&255]+"-"+Ei[e&255]+Ei[e>>8&255]+"-"+Ei[e>>16&15|64]+Ei[e>>24&255]+"-"+Ei[t&63|128]+Ei[t>>8&255]+"-"+Ei[t>>16&255]+Ei[t>>24&255]+Ei[i&255]+Ei[i>>8&255]+Ei[i>>16&255]+Ei[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function Ul(n,e){return(n%e+e)%e}function gs(n,e,t){return(1-t)*n+t*e}function Fl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _s(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ol(n,e){if(e.constructor===Float32Array)return n;let t=_s(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bl(n,e){if(e.constructor===Float32Array)return n;let t=_s(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Hi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let c=i[r+0],l=i[r+1],p=i[r+2],v=i[r+3],m=o[s+0],h=o[s+1],M=o[s+2],L=o[s+3];if(v!==L||c!==m||l!==h||p!==M){let _=c*m+l*h+p*M+v*L;_<0&&(m=-m,h=-h,M=-M,L=-L,_=-_);let d=1-a;if(_<.9995){let R=Math.acos(_),w=Math.sin(R);d=Math.sin(d*R)/w,a=Math.sin(a*R)/w,c=c*d+m*a,l=l*d+h*a,p=p*d+M*a,v=v*d+L*a}else{c=c*d+m*a,l=l*d+h*a,p=p*d+M*a,v=v*d+L*a;let R=1/Math.sqrt(c*c+l*l+p*p+v*v);c*=R,l*=R,p*=R,v*=R}}e[t]=c,e[t+1]=l,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],c=i[r+1],l=i[r+2],p=i[r+3],v=o[s],m=o[s+1],h=o[s+2],M=o[s+3];return e[t]=a*M+p*v+c*h-l*m,e[t+1]=c*M+p*m+l*v-a*h,e[t+2]=l*M+p*h+a*m-c*v,e[t+3]=p*M-a*v-c*m-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),p=a(r/2),v=a(o/2),m=c(i/2),h=c(r/2),M=c(o/2);switch(s){case"XYZ":this._x=m*p*v+l*h*M,this._y=l*h*v-m*p*M,this._z=l*p*M+m*h*v,this._w=l*p*v-m*h*M;break;case"YXZ":this._x=m*p*v+l*h*M,this._y=l*h*v-m*p*M,this._z=l*p*M-m*h*v,this._w=l*p*v+m*h*M;break;case"ZXY":this._x=m*p*v-l*h*M,this._y=l*h*v+m*p*M,this._z=l*p*M+m*h*v,this._w=l*p*v-m*h*M;break;case"ZYX":this._x=m*p*v-l*h*M,this._y=l*h*v+m*p*M,this._z=l*p*M-m*h*v,this._w=l*p*v+m*h*M;break;case"YZX":this._x=m*p*v+l*h*M,this._y=l*h*v+m*p*M,this._z=l*p*M-m*h*v,this._w=l*p*v-m*h*M;break;case"XZY":this._x=m*p*v-l*h*M,this._y=l*h*v-m*p*M,this._z=l*p*M+m*h*v,this._w=l*p*v+m*h*M;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],p=t[6],v=t[10],m=i+a+v;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(p-c)*h,this._y=(o-l)*h,this._z=(s-r)*h}else if(i>a&&i>v){let h=2*Math.sqrt(1+i-a-v);this._w=(p-c)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(o+l)/h}else if(a>v){let h=2*Math.sqrt(1+a-i-v);this._w=(o-l)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(c+p)/h}else{let h=2*Math.sqrt(1+v-i-a);this._w=(s-r)/h,this._x=(o+l)/h,this._y=(c+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,p=t._w;return this._x=i*p+s*a+r*l-o*c,this._y=r*p+s*c+o*a-i*l,this._z=o*p+s*l+i*c-r*a,this._w=s*p-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),p=Math.sin(l);c=Math.sin(c*l)/p,t=Math.sin(t*l)/p,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+o*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+o*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var re=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*i),p=2*(a*t-o*r),v=2*(o*i-s*t);return this.x=t+c*l+s*v-a*p,this.y=i+c*p+a*l-o*v,this.z=r+c*v+o*p-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new re,zl=new Hi;var Ui=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,en):en.fromBufferAttribute(o,s),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xs.copy(i.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),vs.subVectors(this.max,Io),xr.subVectors(e.a,Io),vr.subVectors(e.b,Io),Mr.subVectors(e.c,Io),Ln.subVectors(vr,xr),Dn.subVectors(Mr,vr),Qn.subVectors(xr,Mr);let t=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-Qn.z,Qn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,Qn.z,0,-Qn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-Qn.y,Qn.x,0];return!_a(t,xr,vr,Mr,vs)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,xr,vr,Mr,vs))?!1:(Ms.crossVectors(Ln,Dn),t=[Ms.x,Ms.y,Ms.z],_a(t,xr,vr,Mr,vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xn=[new re,new re,new re,new re,new re,new re,new re,new re],en=new re,xs=new Ui,xr=new re,vr=new re,Mr=new re,Ln=new re,Dn=new re,Qn=new re,Io=new re,vs=new re,Ms=new re,$n=new re;function _a(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){$n.fromArray(n,o);let a=r.x*Math.abs($n.x)+r.y*Math.abs($n.y)+r.z*Math.abs($n.z),c=e.dot($n),l=t.dot($n),p=i.dot($n);if(Math.max(-Math.max(c,l,p),Math.min(c,l,p))>a)return!1}return!0}var tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,o,s,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l)}set(e,t,i,r,o,s,a,c,l){let p=this.elements;return p[0]=e,p[1]=r,p[2]=a,p[3]=t,p[4]=o,p[5]=c,p[6]=i,p[7]=s,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],p=i[4],v=i[7],m=i[2],h=i[5],M=i[8],L=r[0],_=r[3],d=r[6],R=r[1],w=r[4],E=r[7],V=r[2],U=r[5],g=r[8];return o[0]=s*L+a*R+c*V,o[3]=s*_+a*w+c*U,o[6]=s*d+a*E+c*g,o[1]=l*L+p*R+v*V,o[4]=l*_+p*w+v*U,o[7]=l*d+p*E+v*g,o[2]=m*L+h*R+M*V,o[5]=m*_+h*w+M*U,o[8]=m*d+h*E+M*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],p=e[8];return t*s*p-t*a*l-i*o*p+i*a*c+r*o*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],p=e[8],v=p*s-a*l,m=a*c-p*o,h=l*o-s*c,M=t*v+i*m+r*h;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/M;return e[0]=v*L,e[1]=(r*l-p*i)*L,e[2]=(a*i-r*s)*L,e[3]=m*L,e[4]=(p*t-r*c)*L,e[5]=(r*o-a*t)*L,e[6]=h*L,e[7]=(i*c-l*t)*L,e[8]=(s*t-i*o)*L,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xa.makeScale(e,t)),this}rotate(e){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xa=new tt;var Gl=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let n={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===xt&&(r.r=tn(r.r),r.g=tn(r.g),r.b=tn(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===xt&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Jn:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zn]:{primaries:e,whitePoint:i,transfer:Jn,toXYZ:Gl,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Gl,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var dt=fd();function tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function va(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Ul(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=va(s,o,e+1/3),this.g=va(s,o,e),this.b=va(s,o,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=ii){function i(o){o!==void 0&&parseFloat(o)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let i=Hl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return dt.workingToColorSpace(bi.copy(this),e),Math.round(pt(bi.r*255,0,255))*65536+Math.round(pt(bi.g*255,0,255))*256+Math.round(pt(bi.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(bi.copy(this),t);let i=bi.r,r=bi.g,o=bi.b,s=Math.max(i,r,o),a=Math.min(i,r,o),c,l,p=(a+s)/2;if(a===s)c=0,l=0;else{let v=s-a;switch(l=p<=.5?v/(s+a):v/(2-s-a),s){case i:c=(r-o)/v+(r<o?6:0);break;case r:c=(o-i)/v+2;break;case o:c=(i-r)/v+4;break}c/=6}return e.h=c,e.s=l,e.l=p,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ii){dt.workingToColorSpace(bi.copy(this),e);let t=bi.r,i=bi.g,r=bi.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Ss);let i=gs(In.h,Ss.h,t),r=gs(In.s,Ss.s,t),o=gs(In.l,Ss.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new qe;qe.NAMES=Hl;var ud=new Ui,No=new re,Ma=new re,nn=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ud.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(No,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Ma)),this.expandByPoint(No.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var $t=new re,ys=new je,hd=0,ci=class extends Ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wl,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?_s(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXY(t,ys.x,ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ol(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bl(e,this.array)}};var Sr=class extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yr=class extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ht=class extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}};var vt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,o,s,a,c,l,p,v,m,h,M,L,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l,p,v,m,h,M,L,_)}set(e,t,i,r,o,s,a,c,l,p,v,m,h,M,L,_){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=o,d[5]=s,d[9]=a,d[13]=c,d[2]=l,d[6]=p,d[10]=v,d[14]=m,d[3]=h,d[7]=M,d[11]=L,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),o=1/Er.setFromMatrixColumn(e,1).length(),s=1/Er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),p=Math.cos(o),v=Math.sin(o);if(e.order==="XYZ"){let m=s*p,h=s*v,M=a*p,L=a*v;t[0]=c*p,t[4]=-c*v,t[8]=l,t[1]=h+M*l,t[5]=m-L*l,t[9]=-a*c,t[2]=L-m*l,t[6]=M+h*l,t[10]=s*c}else if(e.order==="YXZ"){let m=c*p,h=c*v,M=l*p,L=l*v;t[0]=m+L*a,t[4]=M*a-h,t[8]=s*l,t[1]=s*v,t[5]=s*p,t[9]=-a,t[2]=h*a-M,t[6]=L+m*a,t[10]=s*c}else if(e.order==="ZXY"){let m=c*p,h=c*v,M=l*p,L=l*v;t[0]=m-L*a,t[4]=-s*v,t[8]=M+h*a,t[1]=h+M*a,t[5]=s*p,t[9]=L-m*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let m=s*p,h=s*v,M=a*p,L=a*v;t[0]=c*p,t[4]=M*l-h,t[8]=m*l+L,t[1]=c*v,t[5]=L*l+m,t[9]=h*l-M,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let m=s*c,h=s*l,M=a*c,L=a*l;t[0]=c*p,t[4]=L-m*v,t[8]=M*v+h,t[1]=v,t[5]=s*p,t[9]=-a*p,t[2]=-l*p,t[6]=h*v+M,t[10]=m-L*v}else if(e.order==="XZY"){let m=s*c,h=s*l,M=a*c,L=a*l;t[0]=c*p,t[4]=-v,t[8]=l*p,t[1]=m*v+L,t[5]=s*p,t[9]=h*v-M,t[2]=M*v-h,t[6]=a*p,t[10]=L*v+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,pd)}lookAt(e,t,i){let r=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Nn.crossVectors(i,Fi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Nn.crossVectors(i,Fi)),Nn.normalize(),Es.crossVectors(Fi,Nn),r[0]=Nn.x,r[4]=Es.x,r[8]=Fi.x,r[1]=Nn.y,r[5]=Es.y,r[9]=Fi.y,r[2]=Nn.z,r[6]=Es.z,r[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],p=i[1],v=i[5],m=i[9],h=i[13],M=i[2],L=i[6],_=i[10],d=i[14],R=i[3],w=i[7],E=i[11],V=i[15],U=r[0],g=r[4],A=r[8],oe=r[12],K=r[1],I=r[5],fe=r[9],_e=r[13],Y=r[2],me=r[6],Me=r[10],he=r[14],de=r[3],ge=r[7],Ee=r[11],Te=r[15];return o[0]=s*U+a*K+c*Y+l*de,o[4]=s*g+a*I+c*me+l*ge,o[8]=s*A+a*fe+c*Me+l*Ee,o[12]=s*oe+a*_e+c*he+l*Te,o[1]=p*U+v*K+m*Y+h*de,o[5]=p*g+v*I+m*me+h*ge,o[9]=p*A+v*fe+m*Me+h*Ee,o[13]=p*oe+v*_e+m*he+h*Te,o[2]=M*U+L*K+_*Y+d*de,o[6]=M*g+L*I+_*me+d*ge,o[10]=M*A+L*fe+_*Me+d*Ee,o[14]=M*oe+L*_e+_*he+d*Te,o[3]=R*U+w*K+E*Y+V*de,o[7]=R*g+w*I+E*me+V*ge,o[11]=R*A+w*fe+E*Me+V*Ee,o[15]=R*oe+w*_e+E*he+V*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],p=e[2],v=e[6],m=e[10],h=e[14],M=e[3],L=e[7],_=e[11],d=e[15],R=c*h-l*m,w=a*h-l*v,E=a*m-c*v,V=s*h-l*p,U=s*m-c*p,g=s*v-a*p;return t*(L*R-_*w+d*E)-i*(M*R-_*V+d*U)+r*(M*w-L*V+d*g)-o*(M*E-L*U+_*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[1],s=e[5],a=e[9],c=e[2],l=e[6],p=e[10];return t*(s*p-a*l)-i*(o*p-a*c)+r*(o*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],p=e[8],v=e[9],m=e[10],h=e[11],M=e[12],L=e[13],_=e[14],d=e[15],R=t*a-i*s,w=t*c-r*s,E=t*l-o*s,V=i*c-r*a,U=i*l-o*a,g=r*l-o*c,A=p*L-v*M,oe=p*_-m*M,K=p*d-h*M,I=v*_-m*L,fe=v*d-h*L,_e=m*d-h*_,Y=R*_e-w*fe+E*I+V*K-U*oe+g*A;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let me=1/Y;return e[0]=(a*_e-c*fe+l*I)*me,e[1]=(r*fe-i*_e-o*I)*me,e[2]=(L*g-_*U+d*V)*me,e[3]=(m*U-v*g-h*V)*me,e[4]=(c*K-s*_e-l*oe)*me,e[5]=(t*_e-r*K+o*oe)*me,e[6]=(_*E-M*g-d*w)*me,e[7]=(p*g-m*E+h*w)*me,e[8]=(s*fe-a*K+l*A)*me,e[9]=(i*K-t*fe-o*A)*me,e[10]=(M*U-L*E+d*R)*me,e[11]=(v*E-p*U-h*R)*me,e[12]=(a*oe-s*I-c*A)*me,e[13]=(t*I-i*oe+r*A)*me,e[14]=(L*w-M*V-_*R)*me,e[15]=(p*V-v*w+m*R)*me,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,c=e.z,l=o*s,p=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,p*a+i,p*c-r*s,0,l*c-r*a,p*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,p=s+s,v=a+a,m=o*l,h=o*p,M=o*v,L=s*p,_=s*v,d=a*v,R=c*l,w=c*p,E=c*v,V=i.x,U=i.y,g=i.z;return r[0]=(1-(L+d))*V,r[1]=(h+E)*V,r[2]=(M-w)*V,r[3]=0,r[4]=(h-E)*U,r[5]=(1-(m+d))*U,r[6]=(_+R)*U,r[7]=0,r[8]=(M+w)*g,r[9]=(_-R)*g,r[10]=(1-(m+L))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let s=Er.set(r[0],r[1],r[2]).length(),a=Er.set(r[4],r[5],r[6]).length(),c=Er.set(r[8],r[9],r[10]).length();o<0&&(s=-s),rn.copy(this);let l=1/s,p=1/a,v=1/c;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=p,rn.elements[5]*=p,rn.elements[6]*=p,rn.elements[8]*=v,rn.elements[9]*=v,rn.elements[10]*=v,t.setFromRotationMatrix(rn),i.x=s,i.y=a,i.z=c,this}makePerspective(e,t,i,r,o,s,a=pi,c=!1){let l=this.elements,p=2*o/(t-e),v=2*o/(i-r),m=(t+e)/(t-e),h=(i+r)/(i-r),M,L;if(c)M=o/(s-o),L=s*o/(s-o);else if(a===pi)M=-(s+o)/(s-o),L=-2*s*o/(s-o);else if(a===_n)M=-s/(s-o),L=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=p,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=v,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=L,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=pi,c=!1){let l=this.elements,p=2/(t-e),v=2/(i-r),m=-(t+e)/(t-e),h=-(i+r)/(i-r),M,L;if(c)M=1/(s-o),L=s/(s-o);else if(a===pi)M=-2/(s-o),L=-(s+o)/(s-o);else if(a===_n)M=-1/(s-o),L=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=p,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=v,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=M,l[14]=L,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Er=new re,rn=new vt,dd=new re(0,0,0),pd=new re(1,1,1),Nn=new re,Es=new re,Fi=new re;var Vl=new vt,Wl=new Hi,Vi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],p=r[9],v=r[2],m=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-v,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-v,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-pt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-v,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-p,h),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var md=0,Xl=new re,Tr=new Hi,vn=new vt,bs=new re,Uo=new re,gd=new re,_d=new Hi,ql=new re(1,0,0),Yl=new re(0,1,0),Kl=new re(0,0,1),Zl={type:"added"},xd={type:"removed"},Rr={type:"childadded",child:null},Sa={type:"childremoved",child:null},Bt=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new re,t=new Vi,i=new Hi,r=new re(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new tt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bs.copy(e):bs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Uo,bs,this.up):vn.lookAt(bs,Uo,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(vn),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xd),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,_d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,p=c.length;l<p;l++){let v=c[l];o(e.shapes,v)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),p=s(e.images),v=s(e.shapes),m=s(e.skeletons),h=s(e.animations),M=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),p.length>0&&(i.images=p),v.length>0&&(i.shapes=v),m.length>0&&(i.skeletons=m),h.length>0&&(i.animations=h),M.length>0&&(i.nodes=M)}return i.object=r,i;function s(a){let c=[];for(let l in a){let p=a[l];delete p.metadata,c.push(p)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new re(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vd=0,Wi=new vt,ya=new Bt,Ar=new re,Oi=new Ui,Fo=new Ui,fi=new re,ni=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pl(e)?yr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new tt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return ya.lookAt(e),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(fi.addVectors(Oi.min,Fo.min),Oi.expandByPoint(fi),fi.addVectors(Oi.max,Fo.max),Oi.expandByPoint(fi)):(Oi.expandByPoint(Fo.min),Oi.expandByPoint(Fo.max))}Oi.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)fi.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(fi));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,p=a.count;l<p;l++)fi.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(e,l),fi.add(Ar)),r=Math.max(r,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],c=[],l=new Uint8Array(i.count);for(let oe=0;oe<i.count;oe++)a[oe]=new re,c[oe]=new re;let p=new re,v=new re,m=new re,h=new je,M=new je,L=new je,_=new re,d=new re;function R(oe,K,I){l[oe]=l[K]=l[I]=1,p.fromBufferAttribute(i,oe),v.fromBufferAttribute(i,K),m.fromBufferAttribute(i,I),h.fromBufferAttribute(o,oe),M.fromBufferAttribute(o,K),L.fromBufferAttribute(o,I),v.sub(p),m.sub(p),M.sub(h),L.sub(h);let fe=1/(M.x*L.y-L.x*M.y);isFinite(fe)&&(_.copy(v).multiplyScalar(L.y).addScaledVector(m,-M.y).multiplyScalar(fe),d.copy(m).multiplyScalar(M.x).addScaledVector(v,-L.x).multiplyScalar(fe),a[oe].add(_),a[K].add(_),a[I].add(_),c[oe].add(d),c[K].add(d),c[I].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let oe=0,K=w.length;oe<K;++oe){let I=w[oe],fe=I.start,_e=I.count;for(let Y=fe,me=fe+_e;Y<me;Y+=3)R(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let E=new re,V=new re,U=new re,g=new re;function A(oe){U.fromBufferAttribute(r,oe),g.copy(U);let K=a[oe];E.copy(K),E.sub(U.multiplyScalar(U.dot(K))).normalize(),V.crossVectors(g,K);let fe=V.dot(c[oe])<0?-1:1;s.setXYZW(oe,E.x,E.y,E.z,fe)}for(let oe=0,K=i.count;oe<K;++oe)l[oe]&&A(oe);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,h=i.count;m<h;m++)i.setXYZ(m,0,0,0);let r=new re,o=new re,s=new re,a=new re,c=new re,l=new re,p=new re,v=new re;if(e)for(let m=0,h=e.count;m<h;m+=3){let M=e.getX(m+0),L=e.getX(m+1),_=e.getX(m+2);r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,L),s.fromBufferAttribute(t,_),p.subVectors(s,o),v.subVectors(r,o),p.cross(v),a.fromBufferAttribute(i,M),c.fromBufferAttribute(i,L),l.fromBufferAttribute(i,_),a.add(p),c.add(p),l.add(p),i.setXYZ(M,a.x,a.y,a.z),i.setXYZ(L,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let m=0,h=t.count;m<h;m+=3)r.fromBufferAttribute(t,m+0),o.fromBufferAttribute(t,m+1),s.fromBufferAttribute(t,m+2),p.subVectors(s,o),v.subVectors(r,o),p.cross(v),i.setXYZ(m+0,p.x,p.y,p.z),i.setXYZ(m+1,p.x,p.y,p.z),i.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,c){let l=a.array,p=a.itemSize,v=a.normalized,m=new l.constructor(c.length*p),h=0,M=0;for(let L=0,_=c.length;L<_;L++){a.isInterleavedBufferAttribute?h=c[L]*a.data.stride+a.offset:h=c[L]*p;for(let d=0;d<p;d++)m[M++]=l[h++]}return new ci(m,p,v)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let p=0,v=l.length;p<v;p++){let m=l[p],h=e(m,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],p=[];for(let v=0,m=l.length;v<m;v++){let h=l[v];p.push(h.toJSON(e.data))}p.length>0&&(r[c]=p,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let p=r[l];this.setAttribute(l,p.clone(t))}let o=e.morphAttributes;for(let l in o){let p=[],v=o[l];for(let m=0,h=v.length;m<h;m++)p.push(v[m].clone(t));this.morphAttributes[l]=p}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,p=s.length;l<p;l++){let v=s[l];this.addGroup(v.start,v.count,v.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wr,Ts=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=_r("canvas")),wr.width=e.width,wr.height=e.height;let r=wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=tn(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tn(t[i]/255)*255):t[i]=tn(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Md=0,Un=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Ea(r[s].image)):o.push(Ea(r[s]))}else o=Ea(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ts.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Sd=0,ba=new re,Vt=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,r=Pi,o=kt,s=Si,a=yi,c=Kt,l=n.DEFAULT_ANISOTROPY,p=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=fn(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==da)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=da;Vt.DEFAULT_ANISOTROPY=1;var Cr=class extends Vt{constructor(e,t,i,r,o,s,a,c,l){super(e,t,i,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends Vt{constructor(e=null,t=1,i=1,r,o,s,a,c,l=Ot,p=Ot,v,m){super(null,s,a,c,l,p,r,o,v,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=class n extends ni{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let o=[],s=[],a=[],c=[],l=new re,p=new je;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let v=0,m=3;v<=t;v++,m+=3){let h=i+v/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),s.push(l.x,l.y,l.z),a.push(0,0,1),p.x=(s[m]/e+1)/2,p.y=(s[m+1]/e+1)/2,c.push(p.x,p.y)}for(let v=1;v<=t;v++)o.push(v,v+1,0);this.setIndex(o),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Mn=class n extends ni{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,p=c+1,v=e/a,m=t/c,h=[],M=[],L=[],_=[];for(let d=0;d<p;d++){let R=d*m-s;for(let w=0;w<l;w++){let E=w*v-o;M.push(E,-R,0),L.push(0,0,1),_.push(w/a),_.push(1-d/c)}}for(let d=0;d<c;d++)for(let R=0;R<a;R++){let w=R+l*d,E=R+l*(d+1),V=R+1+l*(d+1),U=R+1+l*d;h.push(w,E,U),h.push(E,V,U)}this.setIndex(h),this.setAttribute("position",new Ht(M,3)),this.setAttribute("normal",new Ht(L,3)),this.setAttribute("uv",new Ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bo=class n extends ni{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+a,Math.PI),l=0,p=[],v=new re,m=new re,h=[],M=[],L=[],_=[];for(let d=0;d<=i;d++){let R=[],w=d/i,E=s+w*a,V=e*Math.cos(E),U=Math.sqrt(e*e-V*V),g=0;d===0&&s===0?g=.5/t:d===i&&c===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let oe=A/t,K=r+oe*o;v.x=-U*Math.cos(K),v.y=V,v.z=U*Math.sin(K),M.push(v.x,v.y,v.z),m.copy(v).normalize(),L.push(m.x,m.y,m.z),_.push(oe+g,1-w),R.push(l++)}p.push(R)}for(let d=0;d<i;d++)for(let R=0;R<t;R++){let w=p[d][R+1],E=p[d][R],V=p[d+1][R],U=p[d+1][R+1];(d!==0||s>0)&&h.push(w,E,U),(d!==i-1||c<Math.PI)&&h.push(E,V,U)}this.setIndex(h),this.setAttribute("position",new Ht(M,3)),this.setAttribute("normal",new Ht(L,3)),this.setAttribute("uv",new Ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rs=new re,As=new Hi,un=new re,Pr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rs,As,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rs,As,un.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Rs,As,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rs,As,un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var Fn=new re,Jl=new je,Ql=new je,ui=class extends Pr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Ql),t.subVectors(Ql,Jl)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ms*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lr=-90,Dr=1,hn=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ui(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let o=new ui(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let s=new ui(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let a=new ui(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let c=new ui(Lr,Dr,e,t);c.layers=this.layers,this.add(c);let l=new ui(Lr,Dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,c]=t;for(let l of t)this.remove(l);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_n)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,c,l,p]=this.children,v=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let L=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=L,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(v,m,h),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}};var Ir=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,c=e.elements,l=c[0],p=c[4],v=c[8],m=c[1],h=c[5],M=c[9],L=c[2],_=c[6],d=c[10];if(Math.abs(p-m)<.01&&Math.abs(v-L)<.01&&Math.abs(M-_)<.01){if(Math.abs(p+m)<.1&&Math.abs(v+L)<.1&&Math.abs(M+_)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,E=(h+1)/2,V=(d+1)/2,U=(p+m)/4,g=(v+L)/4,A=(M+_)/4;return w>E&&w>V?w<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(w),r=U/i,o=g/i):E>V?E<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(E),i=U/r,o=A/r):V<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(V),i=g/o,r=A/o),this.set(i,r,o,t),this}let R=Math.sqrt((_-M)*(_-M)+(v-L)*(v-L)+(m-p)*(m-p));return Math.abs(R)<.001&&(R=1),this.x=(_-M)/R,this.y=(v-L)/R,this.z=(m-p)/R,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ta=new re,yd=new re,Ed=new tt,Bi=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ta.subVectors(i,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ta),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ed.getNormalMatrix(e),r=this.coplanarPoint(Ta).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var tr=new nn,bd=new je(.5,.5),ws=new re,on=class{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,o=new Bi,s=new Bi){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],c=o[2],l=o[3],p=o[4],v=o[5],m=o[6],h=o[7],M=o[8],L=o[9],_=o[10],d=o[11],R=o[12],w=o[13],E=o[14],V=o[15];if(r[0].setComponents(l-s,h-p,d-M,V-R).normalize(),r[1].setComponents(l+s,h+p,d+M,V+R).normalize(),r[2].setComponents(l+a,h+v,d+L,V+w).normalize(),r[3].setComponents(l-a,h-v,d-L,V-w).normalize(),i)r[4].setComponents(c,m,_,E).normalize(),r[5].setComponents(l-c,h-m,d-_,V-E).normalize();else if(r[4].setComponents(l-c,h-m,d-_,V-E).normalize(),t===pi)r[5].setComponents(l+c,h+m,d+_,V+E).normalize();else if(t===_n)r[5].setComponents(c,m,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=bd.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ws.x=r.normal.x>0?e.max.x:e.min.x,ws.y=r.normal.y>0?e.max.y:e.min.y,ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ws)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ra=new vt,$l=new re,jl=new re,Cs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new on,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ra,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,s=r?r.z/o.x:1,a=r?r.w/o.y:1,c=r?r.x/o.x:0,l=r?r.y/o.y:0;e.coordinateSystem===_n||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nr=class extends Pr{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=p*this.view.offsetY,c=a-p*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ps=class extends Cs{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var On=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Ps}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zo=class extends Ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var Zt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Sn=new re,Aa=new re,Ls=new re,Ds=new re,Is=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Aa.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(Aa);let o=e.distanceTo(t)*.5,s=-this.direction.dot(Ls),a=Ds.dot(this.direction),c=-Ds.dot(Ls),l=Ds.lengthSq(),p=Math.abs(1-s*s),v,m,h,M;if(p>0)if(v=s*c-a,m=s*a-c,M=o*p,v>=0)if(m>=-M)if(m<=M){let L=1/p;v*=L,m*=L,h=v*(v+s*m+2*a)+m*(s*v+m+2*c)+l}else m=o,v=Math.max(0,-(s*m+a)),h=-v*v+m*(m+2*c)+l;else m=-o,v=Math.max(0,-(s*m+a)),h=-v*v+m*(m+2*c)+l;else m<=-M?(v=Math.max(0,-(-s*o+a)),m=v>0?-o:Math.min(Math.max(-o,-c),o),h=-v*v+m*(m+2*c)+l):m<=M?(v=0,m=Math.min(Math.max(-o,-c),o),h=m*(m+2*c)+l):(v=Math.max(0,-(s*o+a)),m=v>0?o:Math.min(Math.max(-o,-c),o),h=-v*v+m*(m+2*c)+l);else m=s>0?-o:o,v=Math.max(0,-(s*m+a)),h=-v*v+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(Aa).addScaledVector(Ls,m),h}intersectSphere(e,t){if(e.radius<0)return null;Sn.subVectors(e.center,this.origin);let i=Sn.dot(this.direction),r=Sn.dot(Sn)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,c,l=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,r=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,r=(e.min.x-m.x)*l),p>=0?(o=(e.min.y-m.y)*p,s=(e.max.y-m.y)*p):(o=(e.max.y-m.y)*p,s=(e.min.y-m.y)*p),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),v>=0?(a=(e.min.z-m.z)*v,c=(e.max.z-m.z)*v):(a=(e.max.z-m.z)*v,c=(e.min.z-m.z)*v),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,r,o){let s=this.origin,a=this.direction,c=a.x,l=a.y,p=a.z,v=e.x-s.x,m=e.y-s.y,h=e.z-s.z,M=t.x-s.x,L=t.y-s.y,_=t.z-s.z,d=i.x-s.x,R=i.y-s.y,w=i.z-s.z,E=Math.abs(c),V=Math.abs(l),U=Math.abs(p),g,A,oe,K,I,fe,_e,Y,me,Me,he,de;if(E>=V&&E>=U?(oe=c,fe=v,me=M,de=d,c>=0?(g=l,A=p,K=m,I=h,_e=L,Y=_,Me=R,he=w):(g=p,A=l,K=h,I=m,_e=_,Y=L,Me=w,he=R)):V>=U?(oe=l,fe=m,me=L,de=R,l>=0?(g=p,A=c,K=h,I=v,_e=_,Y=M,Me=w,he=d):(g=c,A=p,K=v,I=h,_e=M,Y=_,Me=d,he=w)):(oe=p,fe=h,me=_,de=w,p>=0?(g=c,A=l,K=v,I=m,_e=M,Y=L,Me=d,he=R):(g=l,A=c,K=m,I=v,_e=L,Y=M,Me=R,he=d)),oe===0)return null;let ge=g/oe,Ee=A/oe,Te=1/oe,We=K-ge*fe,Ue=I-Ee*fe,ve=_e-ge*me,Fe=Y-Ee*me,Ve=Me-ge*de,et=he-Ee*de,Ne=Ve*Fe-et*ve,rt=We*et-Ue*Ve,it=ve*Ue-Fe*We;if(r){if(Ne<0||rt<0||it<0)return null}else if((Ne<0||rt<0||it<0)&&(Ne>0||rt>0||it>0))return null;let Oe=Ne+rt+it;if(Oe===0)return null;let Je=Te*(Ne*fe+rt*me+it*de);return(Oe>0?Je<0:Je>0)?null:this.at(Je/Oe,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var sn=new re,yn=new re,wa=new re,En=new re,Ur=new re,Fr=new re,ec=new re,Ca=new re,Pa=new re,La=new re,Da=new yt,Ia=new yt,Na=new yt,Bn=class n{constructor(e=new re,t=new re,i=new re){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),sn.subVectors(e,t),r.cross(sn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){sn.subVectors(r,t),yn.subVectors(i,t),wa.subVectors(e,t);let s=sn.dot(sn),a=sn.dot(yn),c=sn.dot(wa),l=yn.dot(yn),p=yn.dot(wa),v=s*l-a*a;if(v===0)return o.set(0,0,0),null;let m=1/v,h=(l*c-a*p)*m,M=(s*p-a*c)*m;return o.set(1-h-M,M,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,i,r,o,s,a,c){return this.getBarycoord(e,t,i,r,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,En.x),c.addScaledVector(s,En.y),c.addScaledVector(a,En.z),c)}static getInterpolatedAttribute(e,t,i,r,o,s){return Da.setScalar(0),Ia.setScalar(0),Na.setScalar(0),Da.fromBufferAttribute(e,t),Ia.fromBufferAttribute(e,i),Na.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Da,o.x),s.addScaledVector(Ia,o.y),s.addScaledVector(Na,o.z),s}static isFrontFacing(e,t,i,r){return sn.subVectors(i,t),yn.subVectors(e,t),sn.cross(yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),sn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;Ur.subVectors(r,i),Fr.subVectors(o,i),Ca.subVectors(e,i);let c=Ur.dot(Ca),l=Fr.dot(Ca);if(c<=0&&l<=0)return t.copy(i);Pa.subVectors(e,r);let p=Ur.dot(Pa),v=Fr.dot(Pa);if(p>=0&&v<=p)return t.copy(r);let m=c*v-p*l;if(m<=0&&c>=0&&p<=0&&c-p>0)return s=c/(c-p),t.copy(i).addScaledVector(Ur,s);La.subVectors(e,o);let h=Ur.dot(La),M=Fr.dot(La);if(M>=0&&h<=M)return t.copy(o);let L=h*l-c*M;if(L<=0&&l>=0&&M<=0)return a=l/(l-M),t.copy(i).addScaledVector(Fr,a);let _=p*M-h*v;if(_<=0&&v-p>=0&&h-M>=0)return ec.subVectors(o,r),a=(v-p)/(v-p+(h-M)),t.copy(r).addScaledVector(ec,a);let d=1/(_+L+m);return s=L*d,a=m*d,t.copy(i).addScaledVector(Ur,s).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Td=0,Xi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=Rn,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Ko,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let c=o[a];delete c.metadata,s.push(c)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tc=new vt,ir=new Is,Ns=new nn,ic=new re,Us=new re,Fs=new re,Os=new re,Ua=new re,Bs=new re,nc=new re,zs=new re,It=class extends Bt{constructor(e=new ni,t=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Bs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let p=a[c],v=o[c];p!==0&&(Ua.fromBufferAttribute(v,e),s?Bs.addScaledVector(Ua,p):Bs.addScaledVector(Ua.sub(t),p))}t.add(Bs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ns.copy(i.boundingSphere),Ns.applyMatrix4(o),ir.copy(e.ray).recast(e.near),!(Ns.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Ns,ic)===null||ir.origin.distanceToSquared(ic)>(e.far-e.near)**2))&&(tc.copy(o).invert(),ir.copy(e.ray).applyMatrix4(tc),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,p=o.attributes.uv1,v=o.attributes.normal,m=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(s))for(let M=0,L=m.length;M<L;M++){let _=m[M],d=s[_.materialIndex],R=Math.max(_.start,h.start),w=Math.min(a.count,Math.min(_.start+_.count,h.start+h.count));for(let E=R,V=w;E<V;E+=3){let U=a.getX(E),g=a.getX(E+1),A=a.getX(E+2);r=Gs(this,d,e,i,l,p,v,U,g,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let M=Math.max(0,h.start),L=Math.min(a.count,h.start+h.count);for(let _=M,d=L;_<d;_+=3){let R=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);r=Gs(this,s,e,i,l,p,v,R,w,E),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let M=0,L=m.length;M<L;M++){let _=m[M],d=s[_.materialIndex],R=Math.max(_.start,h.start),w=Math.min(c.count,Math.min(_.start+_.count,h.start+h.count));for(let E=R,V=w;E<V;E+=3){let U=E,g=E+1,A=E+2;r=Gs(this,d,e,i,l,p,v,U,g,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let M=Math.max(0,h.start),L=Math.min(c.count,h.start+h.count);for(let _=M,d=L;_<d;_+=3){let R=_,w=_+1,E=_+2;r=Gs(this,s,e,i,l,p,v,R,w,E),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Rd(n,e,t,i,r,o,s,a){let c;if(e.side===Lt?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,e.side===Gi,a),c===null)return null;zs.copy(a),zs.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(zs);return l<t.near||l>t.far?null:{distance:l,point:zs.clone(),object:n}}function Gs(n,e,t,i,r,o,s,a,c,l){n.getVertexPosition(a,Us),n.getVertexPosition(c,Fs),n.getVertexPosition(l,Os);let p=Rd(n,e,t,i,Us,Fs,Os,nc);if(p){let v=new re;Bn.getBarycoord(nc,Us,Fs,Os,v),r&&(p.uv=Bn.getInterpolatedAttribute(r,a,c,l,v,new je)),o&&(p.uv1=Bn.getInterpolatedAttribute(o,a,c,l,v,new je)),s&&(p.normal=Bn.getInterpolatedAttribute(s,a,c,l,v,new re),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new re,materialIndex:0};Bn.getNormal(Us,Fs,Os,m.normal),p.face=m,p.barycoord=v}return p}var Yi=class extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bn=class extends Yi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zn=class n extends ni{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let c=[],l=[],p=[],v=[],m=0,h=0;M("z","y","x",-1,-1,i,t,e,s,o,0),M("z","y","x",1,-1,i,t,-e,s,o,1),M("x","z","y",1,1,e,i,t,r,s,2),M("x","z","y",1,-1,e,i,-t,r,s,3),M("x","y","z",1,-1,e,t,i,r,o,4),M("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(p,3)),this.setAttribute("uv",new Ht(v,2));function M(L,_,d,R,w,E,V,U,g,A,oe){let K=E/g,I=V/A,fe=E/2,_e=V/2,Y=U/2,me=g+1,Me=A+1,he=0,de=0,ge=new re;for(let Ee=0;Ee<Me;Ee++){let Te=Ee*I-_e;for(let We=0;We<me;We++){let Ue=We*K-fe;ge[L]=Ue*R,ge[_]=Te*w,ge[d]=Y,l.push(ge.x,ge.y,ge.z),ge[L]=0,ge[_]=0,ge[d]=U>0?1:-1,p.push(ge.x,ge.y,ge.z),v.push(We/g),v.push(1-Ee/A),he+=1}}for(let Ee=0;Ee<A;Ee++)for(let Te=0;Te<g;Te++){let We=m+Te+me*Ee,Ue=m+Te+me*(Ee+1),ve=m+(Te+1)+me*(Ee+1),Fe=m+(Te+1)+me*Ee;c.push(We,Ue,Fe),c.push(Ue,ve,Fe),de+=6}a.addGroup(h,de,oe),h+=de,m+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Tn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(rc(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(rc(r[0])){let o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[t][i]=o}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ri(n){let e={};for(let t=0;t<n.length;t++){let i=Tn(n[t]);for(let r in i)e[r]=i[r]}return e}function rc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function oc(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ks(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var sc={clone:Tn,merge:Ri};var ac=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var lc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var wi=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ac,this.fragmentShader=lc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tn(e.uniforms),this.uniformsGroups=oc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new je().fromArray(r.value);break;case"v3":this.uniforms[i].value=new re().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var cc=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var fc=`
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
`;var uc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var hc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var dc=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var pc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var mc=`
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
`;var gc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var _c=`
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
`;var xc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var vc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Mc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Sc=`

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

`;var yc=`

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

`;var Ec=`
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
`;var bc=`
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
`;var Tc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Rc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var Ac=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var wc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var Cc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var Pc=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var Lc=`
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
`;var Dc=`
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
`;var Ic=`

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
`;var Nc=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Uc=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Fc=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Oc=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Bc=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var zc=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Gc=`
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
`;var kc=`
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
`;var Hc=`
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
`;var Vc=`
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
`;var Wc=`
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
`;var Xc=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var qc=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Yc=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Kc=`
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
`;var Zc=`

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
`;var Jc=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Qc=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var $c=`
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
`;var jc=`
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
`;var ef=`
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
`;var tf=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var nf=`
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
`;var rf=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var of=`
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
`;var sf=`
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
`;var af=`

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
`;var lf=`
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
`;var cf=`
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
`;var ff=`
#if defined( RE_IndirectDiffuse )

	#if defined( LAMBERT ) || defined( PHONG )

		irradiance += iblIrradiance;

	#endif

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var uf=`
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
`;var hf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var df=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var pf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var mf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var gf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var _f=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var xf=`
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
`;var vf=`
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
`;var Mf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Sf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var yf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Ef=`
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
`;var bf=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Tf=`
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
`;var Rf=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Af=`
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

`;var wf=`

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
`;var Cf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Pf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Lf=`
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
`;var Df=`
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
`;var If=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Nf=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Uf=`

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
`;var Ff=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Of=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Bf=`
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
`;var zf=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Gf=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var kf=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Hf=`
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
`;var Vf=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Wf=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Xf=`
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
`;var qf=`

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
`;var Yf=`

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


`;var Kf=`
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
`;var Zf=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Jf=`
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
`;var Qf=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var $f=`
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
`;var jf=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var eu=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var tu=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var iu=`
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
`;var nu=`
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
`;var ru=`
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
`;var ou=`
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
`;var su=`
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
`;var au=`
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
`;var lu=`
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
`;var cu=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,fu=`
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
`;var uu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,hu=`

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
`;var du=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,pu=`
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
`;var mu=`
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
`,gu=`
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
`;var _u=`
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
`,xu=`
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
`;var vu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Mu=`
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
`;var Su=`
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
`,yu=`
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
`;var Eu=`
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
`,bu=`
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
`;var Tu=`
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
`,Ru=`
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
`;var Au=`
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
`,wu=`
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
`;var Cu=`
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
`,Pu=`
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
`;var Lu=`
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
`,Du=`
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
`;var Iu=`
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
`,Nu=`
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
`;var Uu=`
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
`,Fu=`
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
`;var Ou=`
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
`,Bu=`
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
`;var zu=`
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
`,Gu=`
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
`;var ku=`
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
`,Hu=`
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
`;var mt={alphahash_fragment:cc,alphahash_pars_fragment:fc,alphamap_fragment:uc,alphamap_pars_fragment:hc,alphatest_fragment:dc,alphatest_pars_fragment:pc,aomap_fragment:mc,aomap_pars_fragment:gc,batching_pars_vertex:_c,batching_vertex:xc,begin_vertex:vc,beginnormal_vertex:Mc,bsdfs:Sc,iridescence_fragment:yc,bumpmap_pars_fragment:Ec,clipping_planes_fragment:bc,clipping_planes_pars_fragment:Tc,clipping_planes_pars_vertex:Rc,clipping_planes_vertex:Ac,color_fragment:wc,color_pars_fragment:Cc,color_pars_vertex:Pc,color_vertex:Lc,common:Dc,defaultnormal_vertex:Ic,displacementmap_pars_vertex:Nc,displacementmap_vertex:Uc,emissivemap_fragment:Fc,emissivemap_pars_fragment:Oc,colorspace_fragment:Bc,colorspace_pars_fragment:zc,envmap_fragment:Gc,envmap_common_pars_fragment:kc,envmap_pars_fragment:Hc,envmap_pars_vertex:Vc,envmap_physical_pars_fragment:ef,envmap_vertex:Wc,fog_vertex:Xc,fog_pars_vertex:qc,fog_fragment:Yc,fog_pars_fragment:Kc,gradientmap_pars_fragment:Zc,lightmap_pars_fragment:Jc,lights_lambert_fragment:Qc,lights_lambert_pars_fragment:$c,lights_pars_begin:jc,lights_toon_fragment:tf,lights_toon_pars_fragment:nf,lights_phong_fragment:rf,lights_phong_pars_fragment:of,lights_physical_fragment:sf,lights_physical_pars_fragment:af,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:ff,lightprobes_pars_fragment:uf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:vf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:Sf,morphinstance_vertex:yf,morphcolor_vertex:Ef,morphnormal_vertex:bf,morphtarget_pars_vertex:Tf,morphtarget_vertex:Rf,normal_fragment_begin:Af,normal_fragment_maps:wf,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:Lf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:zf,project_vertex:Gf,dithering_fragment:kf,dithering_pars_fragment:Hf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Kf,skinbase_vertex:Zf,skinning_pars_vertex:Jf,skinning_vertex:Qf,skinnormal_vertex:$f,specularmap_fragment:jf,specularmap_pars_fragment:eu,tonemapping_fragment:tu,tonemapping_pars_fragment:iu,transmission_fragment:nu,transmission_pars_fragment:ru,uv_pars_fragment:ou,uv_pars_vertex:su,uv_vertex:au,worldpos_vertex:lu,background_vert:cu,background_frag:fu,backgroundCube_vert:uu,backgroundCube_frag:hu,cube_vert:du,cube_frag:pu,depth_vert:mu,depth_frag:gu,distance_vert:_u,distance_frag:xu,equirect_vert:vu,equirect_frag:Mu,linedashed_vert:Su,linedashed_frag:yu,meshbasic_vert:Eu,meshbasic_frag:bu,meshlambert_vert:Tu,meshlambert_frag:Ru,meshmatcap_vert:Au,meshmatcap_frag:wu,meshnormal_vert:Cu,meshnormal_frag:Pu,meshphong_vert:Lu,meshphong_frag:Du,meshphysical_vert:Iu,meshphysical_frag:Nu,meshtoon_vert:Uu,meshtoon_frag:Fu,points_vert:Ou,points_frag:Bu,shadow_vert:zu,shadow_frag:Gu,sprite_vert:ku,sprite_frag:Hu};var Hs=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new Vt({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Un(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mi=class extends Hs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Or=class extends Vt{constructor(e=[],t=ln,i,r,o,s,a,c,l,p){super(e,t,i,r,o,s,a,c,l,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gn=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Or(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zn(5,5,5),o=new wi({name:"CubemapFromEquirect",uniforms:Tn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:an});o.uniforms.tEquirect.value=t;let s=new It(r,o),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=kt),new hn(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var Vu=256,Wd=3,Xd=20,Yu=256,Ku=16,qd=3,Yd=new re,Kd=new qe,kn=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hn(1,10,null),this._boxMesh=new It(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=Yd}=o,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let v=c.autoClear,m=c.autoClearColor,h=c.autoClearDepth,M=c.autoClearStencil,L=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,L===null&&(e.background=c.getClearColor(Kd));let _=new hn(i,r,p);return _.position.copy(a),_.update(c,e),c.autoClear=v,c.autoClearColor=m,c.autoClearDepth=h,c.autoClearStencil=M,e.background=L,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vu,Fl(e))}_fromTexture(e,t){e.mapping===ln||e.mapping===Cn?this._setSize(e.image.length===0?Vu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wu(e,!1,!1),i=Math.log2(e)-Wd;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ln||e.mapping===Cn?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zd(),this._integrationMaterial=Jd());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Ku);for(let s=0;s<=i;s++){let a=n.lodToRoughness(s,i);if(s>i-qd)o.roughness.value=a,this._renderCube(e,s,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Yu*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qd());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(o,0,i)}};function Wu(n,e,t){return new Gn(n,{minFilter:Si,generateMipmaps:e,type:li,colorSpace:Zn,depthBuffer:t})}function Go(n,e,t){return new wi({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Lt,blending:an,depthTest:!1,depthWrite:!1})}function Zd(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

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
	`)}function Jd(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function Qd(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xd}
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
	`)}function Xu(){return Go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qu(){return Go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}var Br=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zu=new vt,Vs=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];Zu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new on),i[r].setFromProjectionMatrix(Zu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new on),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};function Ws(){let n=null,e=!1,t=null,i=null;function r(o,s){i=n.requestAnimationFrame(r),t(o,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Ju(n){let e=new WeakMap;function t(a,c){let l=a.array,p=a.usage,v=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,p),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:v}}function i(a,c,l){let p=c.array,v=c.updateRanges;if(n.bindBuffer(l,a),v.length===0)n.bufferSubData(l,0,p);else{v.sort((h,M)=>h.start-M.start);let m=0;for(let h=1;h<v.length;h++){let M=v[m],L=v[h];L.start<=M.start+M.count+1?M.count=Math.max(M.count,L.start+L.count-M.start):(++m,v[m]=L)}v.length=m+1;for(let h=0,M=v.length;h<M;h++){let L=v[h];n.bufferSubData(l,L.start*p.BYTES_PER_ELEMENT,p,L.start,L.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=e.get(a);(!p||p.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:o,update:s}}var Be={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}};var Ki={basic:{uniforms:Ri([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Ri([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Ri([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Ri([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Ri([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new qe(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Ri([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Ri([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Ri([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Ri([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Ri([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Ri([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Ri([Be.common,Be.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Ri([Be.lights,Be.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ki.physical={uniforms:Ri([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Xs={r:0,b:0,g:0},$d=new vt,Qu=new tt;Qu.set(-1,0,0,0,1,0,0,0,1);function $u(n,e,t,i,r,o){let s=new qe(0),a=r===!0?0:1,c,l,p=null,v=0,m=null;function h(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let E=R.backgroundBlurriness>0;w=e.get(w,E)}return w}function M(R){let w=!1,E=h(R);E===null?_(s,a):E&&E.isColor&&(_(E,1),w=!0);let V=n.xr.getEnvironmentBlendMode();V==="additive"?t.buffers.color.setClear(0,0,0,1,o):V==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function L(R,w){let E=h(w);E&&E.isCubeTexture?(l===void 0&&(l=new It(new zn(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Tn(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(V,U,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($d.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qu),l.material.toneMapped=dt.getTransfer(E.colorSpace)!==xt,(p!==E||v!==E.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,p=E,v=E.version,m=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new It(new Mn(2,2),new wi({name:"BackgroundMaterial",uniforms:Tn(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=dt.getTransfer(E.colorSpace)!==xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(p!==E||v!==E.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,p=E,v=E.version,m=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function _(R,w){R.getRGB(Xs,ks(n)),t.buffers.color.setClear(Xs.r,Xs.g,Xs.b,w,o)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(R,w=1){s.set(R),a=w,_(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,_(s,a)},render:M,addToRenderList:L,dispose:d}}function ju(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null),o=r,s=!1;function a(I,fe,_e,Y,me){let Me=!1,he=v(I,Y,_e,fe);o!==he&&(o=he,l(o.object)),Me=h(I,Y,_e,me),Me&&M(I,Y,_e,me),me!==null&&e.update(me,n.ELEMENT_ARRAY_BUFFER),(Me||s)&&(s=!1,E(I,fe,_e,Y),me!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(me).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function p(I){return n.deleteVertexArray(I)}function v(I,fe,_e,Y){let me=Y.wireframe===!0,Me=i[fe.id];Me===void 0&&(Me={},i[fe.id]=Me);let he=I.isInstancedMesh===!0?I.id:0,de=Me[he];de===void 0&&(de={},Me[he]=de);let ge=de[_e.id];ge===void 0&&(ge={},de[_e.id]=ge);let Ee=ge[me];return Ee===void 0&&(Ee=m(c()),ge[me]=Ee),Ee}function m(I){let fe=[],_e=[],Y=[];for(let me=0;me<t;me++)fe[me]=0,_e[me]=0,Y[me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:fe,enabledAttributes:_e,attributeDivisors:Y,object:I,attributes:{},index:null}}function h(I,fe,_e,Y){let me=o.attributes,Me=fe.attributes,he=0,de=_e.getAttributes();for(let ge in de)if(de[ge].location>=0){let Te=me[ge],We=Me[ge];if(We===void 0&&(ge==="instanceMatrix"&&I.instanceMatrix&&(We=I.instanceMatrix),ge==="instanceColor"&&I.instanceColor&&(We=I.instanceColor)),Te===void 0||Te.attribute!==We||We&&Te.data!==We.data)return!0;he++}return o.attributesNum!==he||o.index!==Y}function M(I,fe,_e,Y){let me={},Me=fe.attributes,he=0,de=_e.getAttributes();for(let ge in de)if(de[ge].location>=0){let Te=Me[ge];Te===void 0&&(ge==="instanceMatrix"&&I.instanceMatrix&&(Te=I.instanceMatrix),ge==="instanceColor"&&I.instanceColor&&(Te=I.instanceColor));let We={};We.attribute=Te,Te&&Te.data&&(We.data=Te.data),me[ge]=We,he++}o.attributes=me,o.attributesNum=he,o.index=Y}function L(){let I=o.newAttributes;for(let fe=0,_e=I.length;fe<_e;fe++)I[fe]=0}function _(I){d(I,0)}function d(I,fe){let _e=o.newAttributes,Y=o.enabledAttributes,me=o.attributeDivisors;_e[I]=1,Y[I]===0&&(n.enableVertexAttribArray(I),Y[I]=1),me[I]!==fe&&(n.vertexAttribDivisor(I,fe),me[I]=fe)}function R(){let I=o.newAttributes,fe=o.enabledAttributes;for(let _e=0,Y=fe.length;_e<Y;_e++)fe[_e]!==I[_e]&&(n.disableVertexAttribArray(_e),fe[_e]=0)}function w(I,fe,_e,Y,me,Me,he){he===!0?n.vertexAttribIPointer(I,fe,_e,me,Me):n.vertexAttribPointer(I,fe,_e,Y,me,Me)}function E(I,fe,_e,Y){L();let me=Y.attributes,Me=_e.getAttributes(),he=fe.defaultAttributeValues;for(let de in Me){let ge=Me[de];if(ge.location>=0){let Ee=me[de];if(Ee===void 0&&(de==="instanceMatrix"&&I.instanceMatrix&&(Ee=I.instanceMatrix),de==="instanceColor"&&I.instanceColor&&(Ee=I.instanceColor)),Ee!==void 0){let Te=Ee.normalized,We=Ee.itemSize,Ue=e.get(Ee);if(Ue===void 0)continue;let ve=Ue.buffer,Fe=Ue.type,Ve=Ue.bytesPerElement,et=Fe===n.INT||Fe===n.UNSIGNED_INT||Ee.gpuType===sr;if(Ee.isInterleavedBufferAttribute){let Ne=Ee.data,rt=Ne.isInterleavedBuffer===!0?Ne.stride:Ne.itemSize,it=Ee.offset;if(Ne.isInstancedInterleavedBuffer||Ne.isInstancedBufferAttribute){for(let Oe=0;Oe<ge.locationSize;Oe++)d(ge.location+Oe,Ne.meshPerAttribute);I.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let Oe=0;Oe<ge.locationSize;Oe++)_(ge.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Oe=0;Oe<ge.locationSize;Oe++)w(ge.location+Oe,We/ge.locationSize,Fe,Te,rt*Ve,(it+We/ge.locationSize*Oe)*Ve,et)}else{if(Ee.isInstancedBufferAttribute){for(let Ne=0;Ne<ge.locationSize;Ne++)d(ge.location+Ne,Ee.meshPerAttribute);I.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ne=0;Ne<ge.locationSize;Ne++)_(ge.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Ne=0;Ne<ge.locationSize;Ne++)w(ge.location+Ne,We/ge.locationSize,Fe,Te,We*Ve,We/ge.locationSize*Ne*Ve,et)}}else if(he!==void 0){let Te=he[de];if(Te!==void 0)switch(Te.length){case 2:n.vertexAttrib2fv(ge.location,Te);break;case 3:n.vertexAttrib3fv(ge.location,Te);break;case 4:n.vertexAttrib4fv(ge.location,Te);break;default:n.vertexAttrib1fv(ge.location,Te)}}}}R()}function V(){oe();for(let I in i){let fe=i[I];for(let _e in fe){let Y=fe[_e];for(let me in Y){let Me=Y[me];for(let he in Me)p(Me[he].object),delete Me[he];delete Y[me]}}delete i[I]}}function U(I){if(i[I.id]===void 0)return;let fe=i[I.id];for(let _e in fe){let Y=fe[_e];for(let me in Y){let Me=Y[me];for(let he in Me)p(Me[he].object),delete Me[he];delete Y[me]}}delete i[I.id]}function g(I){for(let fe in i){let _e=i[fe];for(let Y in _e){let me=_e[Y];if(me[I.id]===void 0)continue;let Me=me[I.id];for(let he in Me)p(Me[he].object),delete Me[he];delete me[I.id]}}}function A(I){for(let fe in i){let _e=i[fe],Y=I.isInstancedMesh===!0?I.id:0,me=_e[Y];if(me!==void 0){for(let Me in me){let he=me[Me];for(let de in he)p(he[de].object),delete he[de];delete me[Me]}delete _e[Y],Object.keys(_e).length===0&&delete i[fe]}}}function oe(){K(),s=!0,o!==r&&(o=r,l(o.object))}function K(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:oe,resetDefaultState:K,dispose:V,releaseStatesOfGeometry:U,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:L,enableAttribute:_,disableUnusedAttributes:R}}function eh(n,e,t){let i;function r(c){i=c}function o(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,p){p!==0&&(n.drawArraysInstanced(i,c,l,p),t.update(l,i,p))}function a(c,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,p);let m=0;for(let h=0;h<p;h++)m+=l[h];t.update(m,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function th(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(g){return!(g!==yi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let A=g===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Kt&&g!==di&&!A&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",p=c(l);p!==l&&($e("WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);let v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),V=n.getParameter(n.MAX_SAMPLES),U=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:h,maxVertexTextures:M,maxTextureSize:L,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:E,maxSamples:V,samples:U}}function ih(n){let e=this,t=null,i=0,r=!1,o=!1,s=new Bi,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,m){let h=v.length!==0||m||i!==0||r;return r=m,i=v.length,h},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(v,m){t=p(v,m,0)},this.setState=function(v,m,h){let M=v.clippingPlanes,L=v.clipIntersection,_=v.clipShadows,d=n.get(v);if(!r||M===null||M.length===0||o&&!_)o?p(null):l();else{let R=o?0:i,w=R*4,E=d.clippingState||null;c.value=E,E=p(M,m,w,h);for(let V=0;V!==w;++V)E[V]=t[V];d.clippingState=E,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(v,m,h,M){let L=v!==null?v.length:0,_=null;if(L!==0){if(_=c.value,M!==!0||_===null){let d=h+L*4,R=m.matrixWorldInverse;a.getNormalMatrix(R),(_===null||_.length<d)&&(_=new Float32Array(d));for(let w=0,E=h;w!==L;++w,E+=4)s.copy(v[w]).applyMatrix4(R,a),s.normal.toArray(_,E),_[E+3]=s.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,_}}function nh(n){let e=new WeakMap,t=new WeakMap,i=null;function r(m,h=!1){return m==null?null:h?s(m):o(m)}function o(m){if(m&&m.isTexture){let h=m.mapping;if(h===ts||h===is)if(e.has(m)){let M=e.get(m).texture;return a(M,m.mapping)}else{let M=m.image;if(M&&M.height>0){let L=new Gn(M.height);return L.fromEquirectangularTexture(n,m),e.set(m,L),m.addEventListener("dispose",l),a(L.texture,m.mapping)}else return null}}return m}function s(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let h=m.mapping,M=h===ts||h===is,L=h===ln||h===Cn;if(M||L){let _=t.get(m),d=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new kn(n)),_=M?i.fromEquirectangular(m,_):i.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,t.set(m,_),_.texture;if(_!==void 0)return _.texture;{let R=m.image;return M&&R&&R.height>0||L&&R&&c(R)?(i===null&&(i=new kn(n)),_=M?i.fromEquirectangular(m):i.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,t.set(m,_),m.addEventListener("dispose",p),_.texture):null}}}return m}function a(m,h){return h===ts?m.mapping=ln:h===is&&(m.mapping=Cn),m}function c(m){let h=0,M=6;for(let L=0;L<M;L++)m[L]!==void 0&&h++;return h===M}function l(m){let h=m.target;h.removeEventListener("dispose",l);let M=e.get(h);M!==void 0&&(e.delete(h),M.dispose())}function p(m){let h=m.target;h.removeEventListener("dispose",p);let M=t.get(h);M!==void 0&&(t.delete(h),M.dispose())}function v(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:v}}function rh(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&cn("WebGLRenderer: "+i+" extension not supported."),r}}}function oh(n,e,t,i){let r={},o=new WeakMap,s=new FinalizationRegistry(M=>delete r[M]);function a(M){c(M.target)}function c(M){M.index!==null&&e.remove(M.index);for(let _ in M.attributes)e.remove(M.attributes[_]);M.removeEventListener("dispose",a),delete r[M.id],s.unregister(M);let L=o.get(M);L&&(e.remove(L),o.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function l(M,L){return r[L.id]!==void 0||(L.addEventListener("dispose",a),r[L.id]=new WeakRef(L),s.register(L,L.id,L),t.memory.geometries++),L}function p(M){let L=M.attributes;for(let _ in L)e.update(L[_],n.ARRAY_BUFFER)}function v(M){let L=M.index,_=M.attributes.position,d=0;if(_===void 0)return;let R=L!==null?L.array.length:_.array.length/3-1,w=_.count>=65535?yr:Sr,E=new w(Math.ceil(R/3)*6,1),V=E.array;if(L!==null){let g=L.array;d=L.version;for(let A=0,oe=0;A<R;A+=3){let K=g[A+0],I=g[A+1],fe=g[A+2];V[oe++]=K,V[oe++]=I,V[oe++]=I,V[oe++]=fe,V[oe++]=fe,V[oe++]=K}}else{d=_.version;for(let g=0,A=0;g<R;g+=3){let oe=g+0,K=g+1,I=g+2;V[A++]=oe,V[A++]=K,V[A++]=K,V[A++]=I,V[A++]=I,V[A++]=oe}}E.version=d;let U=o.get(M);U&&e.remove(U),o.set(M,E)}function m(M){let L=o.get(M);if(L){let _=M.index;_!==null&&L.version<_.version&&v(M)}else v(M);return o.get(M)}function h(){for(let M in r){let L=r[M].deref();L!==void 0&&c(L)}}return{get:l,update:p,getWireframeAttribute:m,dispose:h}}function sh(n,e,t){let i;function r(v){i=v}let o,s;function a(v){o=v.type,s=v.bytesPerElement}function c(v,m){n.drawElements(i,m,o,v*s),t.update(m,i,1)}function l(v,m,h){h!==0&&(n.drawElementsInstanced(i,m,o,v*s,h),t.update(m,i,h))}function p(v,m,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,v,0,h);let L=0;for(let _=0;_<h;_++)L+=m[_];t.update(L,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=p}function ah(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:gt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}var zr=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};function lh(n,e,t){let i=new WeakMap,r=new yt;function o(s,a,c){let l=s.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,v=p!==void 0?p.length:0,m=i.get(a);if(m===void 0||m.count!==v){let oe=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",oe)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,L=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],w=0;h===!0&&(w=1),M===!0&&(w=2),L===!0&&(w=3);let E=a.attributes.position.count*w,V=1;E>e.maxTextureSize&&(V=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let U=new Float32Array(E*V*4*v),g=new zr(U,E,V,v);g.type=di,g.needsUpdate=!0;let A=w*4;for(let K=0;K<v;K++){let I=_[K],fe=d[K],_e=R[K],Y=E*V*4*K;for(let me=0;me<I.count;me++){let Me=me*A;h===!0&&(r.fromBufferAttribute(I,me),U[Y+Me+0]=r.x,U[Y+Me+1]=r.y,U[Y+Me+2]=r.z,U[Y+Me+3]=0),M===!0&&(r.fromBufferAttribute(fe,me),U[Y+Me+4]=r.x,U[Y+Me+5]=r.y,U[Y+Me+6]=r.z,U[Y+Me+7]=0),L===!0&&(r.fromBufferAttribute(_e,me),U[Y+Me+8]=r.x,U[Y+Me+9]=r.y,U[Y+Me+10]=r.z,U[Y+Me+11]=_e.itemSize===4?r.w:1)}}m={count:v,texture:g,size:new je(E,V)},i.set(a,m),a.addEventListener("dispose",oe)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let L=0;L<l.length;L++)h+=l[L];let M=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",M),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:o}}function ch(n,e,t,i,r){let o=new WeakMap;function s(l){let p=r.render.frame,v=l.geometry,m=e.get(l,v);if(o.get(m)!==p&&(e.update(m),o.set(m,p)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==p&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,p))),l.isSkinnedMesh){let h=l.skeleton;o.get(h)!==p&&(h.update(),o.set(h,p))}return m}function a(){o=new WeakMap}function c(l){let p=l.target;p.removeEventListener("dispose",c),i.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:s,dispose:a}}var qs=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zi=class extends Vt{constructor(e,t,i=ai,r,o,s,a=Ot,c=Ot,l,p=Li,v=1){if(p!==Li&&p!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:v};super(m,r,o,s,a,c,p,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var jd={[Jo]:"LINEAR_TONE_MAPPING",[Qo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Xn]:"ACES_FILMIC_TONE_MAPPING",[qn]:"AGX_TONE_MAPPING",[es]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function fh(n,e,t,i,r,o){let s=new mi(e,t,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,p=new ni;p.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let v=new qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new It(p,v),h=new Nr(-1,1,1,-1,0,1),M=null,L=null,_=!1,d,R=null,w=[],E=!1;this.setSize=function(V,U){s.setSize(V,U),a!==null&&a.setSize(V,U),c!==null&&c.setSize(V,U);for(let g=0;g<w.length;g++){let A=w[g];A.setSize&&A.setSize(V,U)}},this.setEffects=function(V){w=V,E=w.length>0&&w[0].isRenderPass===!0;let U=s.width,g=s.height;w.length>0&&a===null&&(a=new mi(U,g,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new mi(U,g,{type:li,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&w.some(oe=>oe.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&l===null&&(l=new zi(U,g),o===!0&&(l.format=Ii,l.type=ji)),s.dispose(),s.depthTexture=A?l:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let oe=0;oe<w.length;oe++){let K=w[oe];K.setSize&&K.setSize(U,g),A&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(l)}},this.begin=function(V,U){if(_||V.toneMapping===Di&&w.length===0)return!1;if(R=U,U!==null){let g=U.width,A=U.height;(s.width!==g||s.height!==A)&&this.setSize(g,A)}return E===!1&&V.setRenderTarget(s),d=V.toneMapping,V.toneMapping=Di,!0},this.hasRenderPass=function(){return E},this.end=function(V,U){V.toneMapping=d,_=!0;let g=s,A=a;for(let oe=0;oe<w.length;oe++){let K=w[oe];K.enabled!==!1&&(K.render(V,A,g,U),K.needsSwap!==!1&&(g=A,A=A===a?c:a))}if(M!==V.outputColorSpace||L!==V.toneMapping){M=V.outputColorSpace,L=V.toneMapping,v.defines={},dt.getTransfer(M)===xt&&(v.defines.SRGB_TRANSFER="");let oe=jd[L];oe&&(v.defines[oe]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=g.texture,V.setRenderTarget(R),V.render(m,h),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),p.dispose(),v.dispose()}}var Ys=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gr=class extends zi{constructor(e,t=ai,i=ln,r,o,s=Ot,a=Ot,c,l=Li){let p={width:e,height:e,depth:1},v=[p,p,p,p,p,p];super(e,e,t,i,r,o,s,a,c,l),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var _h=new Vt,xh=new zi(1,1),vh=new Gr(1),Mh=new zr,Sh=new Ys,yh=new Or,uh=[],hh=[],dh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=uh[r];if(o===void 0&&(o=new Float32Array(r),uh[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function ri(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function oi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ks(n,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ep(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;n.uniform2fv(this.addr,e),oi(t,e)}}function ip(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ri(t,e))return;n.uniform3fv(this.addr,e),oi(t,e)}}function np(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;n.uniform4fv(this.addr,e),oi(t,e)}}function rp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ri(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,i))return;mh.set(i),n.uniformMatrix2fv(this.addr,!1,mh),oi(t,i)}}function op(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ri(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,i))return;ph.set(i),n.uniformMatrix3fv(this.addr,!1,ph),oi(t,i)}}function sp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ri(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,i))return;dh.set(i),n.uniformMatrix4fv(this.addr,!1,dh),oi(t,i)}}function ap(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;n.uniform2iv(this.addr,e),oi(t,e)}}function cp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;n.uniform3iv(this.addr,e),oi(t,e)}}function fp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;n.uniform4iv(this.addr,e),oi(t,e)}}function up(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;n.uniform2uiv(this.addr,e),oi(t,e)}}function dp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;n.uniform3uiv(this.addr,e),oi(t,e)}}function pp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;n.uniform4uiv(this.addr,e),oi(t,e)}}function Zs(n){return n.version===0&&(n.compareFunction=ps,n.needsUpdate=!0),n}function mp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=Zs(xh):o=_h,t.setTexture2D(e||o,r)}function gp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sh,r)}function _p(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Zs(vh):o=yh,t.setTextureCube(e||o,r)}function xp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mh,r)}function vp(n){switch(n){case 5126:return ep;case 35664:return tp;case 35665:return ip;case 35666:return np;case 35674:return rp;case 35675:return op;case 35676:return sp;case 5124:case 35670:return ap;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return fp;case 5125:return up;case 36294:return hp;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return xp}}function Mp(n,e){n.uniform1fv(this.addr,e)}function Sp(n,e){let t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function yp(n,e){let t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ep(n,e){let t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function bp(n,e){let t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tp(n,e){let t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rp(n,e){let t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ap(n,e){n.uniform1iv(this.addr,e)}function wp(n,e){n.uniform2iv(this.addr,e)}function Cp(n,e){n.uniform3iv(this.addr,e)}function Pp(n,e){n.uniform4iv(this.addr,e)}function Lp(n,e){n.uniform1uiv(this.addr,e)}function Dp(n,e){n.uniform2uiv(this.addr,e)}function Ip(n,e){n.uniform3uiv(this.addr,e)}function Np(n,e){n.uniform4uiv(this.addr,e)}function Up(n,e,t){let i=this.cache,r=e.length,o=Ks(t,r);ri(i,o)||(n.uniform1iv(this.addr,o),oi(i,o));let s;this.type===n.SAMPLER_2D_SHADOW?s=Zs(xh):s=_h;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||s,o[a])}function Fp(n,e,t){let i=this.cache,r=e.length,o=Ks(t,r);ri(i,o)||(n.uniform1iv(this.addr,o),oi(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Sh,o[s])}function Op(n,e,t){let i=this.cache,r=e.length,o=Ks(t,r);ri(i,o)||(n.uniform1iv(this.addr,o),oi(i,o));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Zs(vh):s=yh;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||s,o[a])}function Bp(n,e,t){let i=this.cache,r=e.length,o=Ks(t,r);ri(i,o)||(n.uniform1iv(this.addr,o),oi(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Mh,o[s])}function zp(n){switch(n){case 5126:return Mp;case 35664:return Sp;case 35665:return yp;case 35666:return Ep;case 35674:return bp;case 35675:return Tp;case 35676:return Rp;case 5124:case 35670:return Ap;case 35667:case 35671:return wp;case 35668:case 35672:return Cp;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Dp;case 36295:return Ip;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}var Oa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vp(t.type)}},Ba=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zp(t.type)}},za=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},Fa=/(\w+)(\])?(\[|\.)?/g;function gh(n,e){n.seq.push(e),n.map[e.id]=e}function Gp(n,e,t){let i=n.name,r=i.length;for(Fa.lastIndex=0;;){let o=Fa.exec(i),s=Fa.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){gh(t,l===void 0?new Oa(a,n,e):new Ba(a,n,e));break}else{let v=t.map[a];v===void 0&&(v=new za(a),gh(t,v)),t=v}}}var Hn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),c=e.getUniformLocation(t,a.name);Gp(a,c,this)}let r=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Ga(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kp=37297,Hp=0;function Vp(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Eh=new tt;function Wp(n){dt._getMatrix(Eh,dt.workingColorSpace,n);let e=`mat3( ${Eh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Jn:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Vp(n.getShaderSource(e),a)}else return o}function Xp(n,e){let t=Wp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qp={[Jo]:"Linear",[Qo]:"Reinhard",[$o]:"Cineon",[Xn]:"ACESFilmic",[qn]:"AgX",[es]:"Neutral",[jo]:"Custom"};function Yp(n,e){let t=qp[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Js=new re;function Kp(){dt.getLuminanceCoefficients(Js);let n=Js.x.toFixed(4),e=Js.y.toFixed(4),t=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Jp(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qp(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function ko(n){return n!==""}function Th(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $p=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(n){return n.replace($p,jp)}function jp(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ka(t)}var em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(n){return n.replace(em,tm)}function tm(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function wh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var im={[or]:"SHADOWMAP_TYPE_PCF",[Wn]:"SHADOWMAP_TYPE_VSM"};function nm(n){return im[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rm={[Cn]:"ENVMAP_MODE_REFRACTION"};function om(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sm={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[_l]:"ENVMAP_BLENDING_MIX",[xl]:"ENVMAP_BLENDING_ADD"};function am(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sm[n.combine]||"ENVMAP_BLENDING_NONE"}function Ch(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,c=nm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=om(t),v=am(t),m=Zp(t),h=Jp(o),M=r.createProgram(),L,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(L=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ko).join(`
`),L.length>0&&(L+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ko).join(`
`),_.length>0&&(_+=`
`)):(L=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),_=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?mt.tonemapping_pars_fragment:"",t.toneMapping!==Di?Yp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Xp("linearToOutputTexel",t.outputColorSpace),Kp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),s=ka(s),s=Th(s,t),s=Rh(s,t),a=ka(a),a=Th(a,t),a=Rh(a,t),s=Ah(s),a=Ah(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,L=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,_=["#define varying in",t.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=d+L+s,w=d+_+a,E=Ga(r,r.VERTEX_SHADER,R),V=Ga(r,r.FRAGMENT_SHADER,w);r.attachShader(M,E),r.attachShader(M,V),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function U(K){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(M)||"",fe=r.getShaderInfoLog(E)||"",_e=r.getShaderInfoLog(V)||"",Y=I.trim(),me=fe.trim(),Me=_e.trim(),he=!0,de=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(he=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,E,V);else{let ge=bh(r,E,"vertex"),Ee=bh(r,V,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+Y+`
`+ge+`
`+Ee)}else Y!==""?$e("WebGLProgram: Program Info Log:",Y):(me===""||Me==="")&&(de=!1);de&&(K.diagnostics={runnable:he,programLog:Y,vertexShader:{log:me,prefix:L},fragmentShader:{log:Me,prefix:_}})}r.deleteShader(E),r.deleteShader(V),g=new Hn(r,M),A=Qp(r,M)}let g;this.getUniforms=function(){return g===void 0&&U(this),g};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let oe=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return oe===!1&&(oe=r.getProgramParameter(M,kp)),oe},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hp++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=V,this}var lm=0,Qs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ha(e),t.set(e,i)),i}},Ha=class{constructor(e){this.id=lm++,this.code=e,this.usedTimes=0}};function cm(n){return n===Ni||n===Yn||n===Kn}function Ph(n,e,t,i,r,o){let s=new br,a=new Qs,c=new Set,l=[],p=new Map,v=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return c.add(g),g===0?"uv":`uv${g}`}function M(g,A,oe,K,I,fe){let _e=K.fog,Y=I.geometry,me=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?K.environment:null,Me=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,he=e.get(g.envMap||me,Me),de=m[g.type],ge=i.precision;g.precision!==null&&(ge=i.getMaxPrecision(g.precision),ge!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",ge,"instead."));let Ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=Ee!==void 0?Ee.length:0,We=0;Y.morphAttributes.position!==void 0&&(We=1),Y.morphAttributes.normal!==void 0&&(We=2),Y.morphAttributes.color!==void 0&&(We=3);let Ue,ve,Fe,Ve;if(de){let xe=Ki[de];Ue=xe.vertexShader,ve=xe.fragmentShader}else{Ue=g.vertexShader,ve=g.fragmentShader;let xe=a.getVertexShaderStage(g),Xe=a.getFragmentShaderStage(g);a.update(g,xe,Xe),Fe=xe.id,Ve=Xe.id}let et=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),rt=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,Oe=!!g.map,Je=!!g.matcap,Mt=!!he,at=Mt&&he.isPMREMTexture===!0,Nt=!!g.aoMap,Ct=!!g.lightMap,Yt=!!g.bumpMap&&g.wireframe===!1,Tt=!!g.normalMap,Ai=!!g.displacementMap,zt=!!g.emissiveMap,gi=!!g.metalnessMap,_i=!!g.roughnessMap,xi=g.anisotropy>0,Z=g.clearcoat>0,vi=g.diffuseRoughness>0,D=g.dispersion>0,u=g.retroreflectivity>0,T=g.iridescence>0,z=g.sheen>0,O=g.transmission>0,F=xi&&!!g.anisotropyMap,x=Z&&!!g.clearcoatMap,f=Z&&!!g.clearcoatNormalMap,C=Z&&!!g.clearcoatRoughnessMap,Q=vi&&!!g.diffuseRoughnessMap,X=T&&!!g.iridescenceMap,j=T&&!!g.iridescenceThicknessMap,$=z&&!!g.sheenColorMap,B=z&&!!g.sheenRoughnessMap,k=!!g.specularMap,se=!!g.specularColorMap,y=!!g.specularIntensityMap,P=O&&!!g.transmissionMap,W=O&&!!g.thicknessMap,te=!!g.gradientMap,ee=!!g.alphaMap,ce=g.alphaTest>0,ye=!!g.alphaHash,Ae=!!g.extensions,ne=Di;g.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ne=n.toneMapping);let be=at?he.isCompressedCubeTexture?he.image[0].mipmaps:he.mipmaps:null,Ce={shaderID:de,shaderType:g.type,shaderName:g.name,vertexShader:Ue,fragmentShader:ve,defines:g.defines,customVertexShaderID:Fe,customFragmentShaderID:Ve,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ge,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:rt,instancingColor:rt&&I.instanceColor!==null,instancingMorph:rt&&I.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:Je,envMap:Mt,envMapMode:Mt&&he.mapping,envMapPMREM:at,envMapMaxLod:at?be.length-1:null,envMapSize:at?be[0].width:null,aoMap:Nt,lightMap:Ct,bumpMap:Yt,normalMap:Tt,displacementMap:Ai,emissiveMap:zt,normalMapObjectSpace:Tt&&g.normalMapType===Sl,normalMapTangentSpace:Tt&&g.normalMapType===Lo,packedNormalMap:Tt&&g.normalMapType===Lo&&cm(g.normalMap.format),metalnessMap:gi,roughnessMap:_i,anisotropy:xi,anisotropyMap:F,clearcoat:Z,clearcoatMap:x,clearcoatNormalMap:f,clearcoatRoughnessMap:C,diffuseRoughness:vi,diffuseRoughnessMap:Q,dispersion:D,retroreflection:u,iridescence:T,iridescenceMap:X,iridescenceThicknessMap:j,sheen:z,sheenColorMap:$,sheenRoughnessMap:B,specularMap:k,specularColorMap:se,specularIntensityMap:y,transmission:O,transmissionMap:P,thicknessMap:W,gradientMap:te,opaque:g.transparent===!1&&g.blending===Rn&&g.alphaToCoverage===!1,alphaMap:ee,alphaTest:ce,alphaHash:ye,combine:g.combine,mapUv:Oe&&h(g.map.channel),aoMapUv:Nt&&h(g.aoMap.channel),lightMapUv:Ct&&h(g.lightMap.channel),bumpMapUv:Yt&&h(g.bumpMap.channel),normalMapUv:Tt&&h(g.normalMap.channel),displacementMapUv:Ai&&h(g.displacementMap.channel),emissiveMapUv:zt&&h(g.emissiveMap.channel),metalnessMapUv:gi&&h(g.metalnessMap.channel),roughnessMapUv:_i&&h(g.roughnessMap.channel),anisotropyMapUv:F&&h(g.anisotropyMap.channel),clearcoatMapUv:x&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:f&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:X&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:j&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:$&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:B&&h(g.sheenRoughnessMap.channel),specularMapUv:k&&h(g.specularMap.channel),specularColorMapUv:se&&h(g.specularColorMap.channel),specularIntensityMapUv:y&&h(g.specularIntensityMap.channel),transmissionMapUv:P&&h(g.transmissionMap.channel),thicknessMapUv:W&&h(g.thicknessMap.channel),alphaMapUv:ee&&h(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Tt||xi),vertexNormals:!!Y.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!Y.attributes.uv&&(Oe||ee),fog:!!_e,useFog:g.fog===!0,fogExp2:!!_e&&_e.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Y.attributes.normal===void 0&&Tt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Ne,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:We,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:fe.filter(xe=>xe.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&oe.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&dt.getTransfer(g.map.colorSpace)===xt,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&dt.getTransfer(g.emissiveMap.colorSpace)===xt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ti,flipSided:g.side===Lt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ae&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&g.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function L(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let oe in g.defines)A.push(oe),A.push(g.defines[oe]);return g.isRawShaderMaterial===!1&&(_(A,g),d(A,g),A.push(n.outputColorSpace)),A.push(g.customProgramCacheKey),A.join()}function _(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbes),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function d(g,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.diffuseRoughness&&s.enable(25),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function R(g){let A=m[g.type],oe;if(A){let K=Ki[A];oe=sc.clone(K.uniforms)}else oe=g.uniforms;return oe}function w(g,A){let oe=p.get(A);return oe!==void 0?++oe.usedTimes:(oe=new Ch(n,A,g,r),l.push(oe),p.set(A,oe)),oe}function E(g){if(--g.usedTimes===0){let A=l.indexOf(g);l[A]=l[l.length-1],l.pop(),p.delete(g.cacheKey),g.destroy()}}function V(g){a.remove(g)}function U(){a.dispose()}return{getParameters:M,getProgramCacheKey:L,getUniforms:R,acquireProgram:w,releaseProgram:E,releaseShaderCache:V,programs:l,dispose:U}}function Lh(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,c){n.get(s)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ih(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(m){let h=0;return m.isInstancedMesh&&(h+=2),m.isSkinnedMesh&&(h+=1),h}function a(m,h,M,L,_,d){let R=n[e];return R===void 0?(R={id:m.id,object:m,geometry:h,material:M,materialVariant:s(m),groupOrder:L,renderOrder:m.renderOrder,z:_,group:d},n[e]=R):(R.id=m.id,R.object=m,R.geometry=h,R.material=M,R.materialVariant=s(m),R.groupOrder=L,R.renderOrder=m.renderOrder,R.z=_,R.group=d),e++,R}function c(m,h,M,L,_,d,R){R.reversedDepth===!0&&(_=-_);let w=a(m,h,M,L,_,d);M.transmission>0?i.push(w):M.transparent===!0?r.push(w):t.push(w)}function l(m,h,M,L,_,d){let R=a(m,h,M,L,_,d);M.transmission>0?i.unshift(R):M.transparent===!0?r.unshift(R):t.unshift(R)}function p(m,h){t.length>1&&t.sort(m||fm),i.length>1&&i.sort(h||Dh),r.length>1&&r.sort(h||Dh)}function v(){for(let m=e,h=n.length;m<h;m++){let M=n[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:c,unshift:l,finish:v,sort:p}}function Nh(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new Ih,n.set(i,[s])):r>=o.length?(s=new Ih,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function um(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new qe};break;case"SpotLight":t={position:new re,direction:new re,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new re,halfWidth:new re,halfHeight:new re};break}return n[e.id]=t,t}}}function hm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dm=0;function pm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Uh(n){let e=new um,t=hm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new re);let r=new re,o=new vt,s=new vt;function a(l){let p=0,v=0,m=0;for(let fe=0;fe<9;fe++)i.probe[fe].set(0,0,0);let h=0,M=0,L=0,_=0,d=0,R=0,w=0,E=0,V=0,U=0,g=0,A=0,oe=0,K=0;l.sort(pm);for(let fe=0,_e=l.length;fe<_e;fe++){let Y=l[fe],me=Y.color,Me=Y.intensity,he=Y.distance,de=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===Ni?de=Y.shadow.map.texture:de=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)p+=me.r*Me,v+=me.g*Me,m+=me.b*Me;else if(Y.isLightProbe){for(let ge=0;ge<9;ge++)i.probe[ge].addScaledVector(Y.sh.coefficients[ge],Me);K++}else if(Y.isSunLight){let ge=e.get(Y);if(ge.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let Ee=Y.shadow,Te=t.get(Y);Te.shadowIntensity=Ee.intensity,Te.shadowBias=Ee.bias,Te.shadowNormalBias=Ee.normalBias,Te.shadowRadius=Ee.radius,Te.shadowMapSize.copy(Ee.mapSize).multiply(Ee.getFrameExtents()),i.sunShadow[M]=Te,i.sunShadowMap[M]=de;let We=Ee.getViewportCount();for(let Ue=0;Ue<We;Ue++)i.sunShadowMatrix[L+Ue]=Ee.getMatrix(Ue),i.sunShadowCascade[L+Ue]=Ee._cascadeData[Ue];L+=We,M++}i.sun[h]=ge,h++}else if(Y.isDirectionalLight){let ge=e.get(Y);if(ge.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let Ee=Y.shadow,Te=t.get(Y);Te.shadowIntensity=Ee.intensity,Te.shadowBias=Ee.bias,Te.shadowNormalBias=Ee.normalBias,Te.shadowRadius=Ee.radius,Te.shadowMapSize=Ee.mapSize,i.directionalShadow[_]=Te,i.directionalShadowMap[_]=de,i.directionalShadowMatrix[_]=Y.shadow.matrix,V++}i.directional[_]=ge,_++}else if(Y.isSpotLight){let ge=e.get(Y);ge.position.setFromMatrixPosition(Y.matrixWorld),ge.color.copy(me).multiplyScalar(Me),ge.distance=he,ge.coneCos=Math.cos(Y.angle),ge.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),ge.decay=Y.decay,i.spot[R]=ge;let Ee=Y.shadow;if(Y.map&&(i.spotLightMap[A]=Y.map,A++,Ee.updateMatrices(Y),Y.castShadow&&oe++),i.spotLightMatrix[R]=Ee.matrix,Y.castShadow){let Te=t.get(Y);Te.shadowIntensity=Ee.intensity,Te.shadowBias=Ee.bias,Te.shadowNormalBias=Ee.normalBias,Te.shadowRadius=Ee.radius,Te.shadowMapSize=Ee.mapSize,i.spotShadow[R]=Te,i.spotShadowMap[R]=de,g++}R++}else if(Y.isRectAreaLight){let ge=e.get(Y);ge.color.copy(me).multiplyScalar(Me),ge.halfWidth.set(Y.width*.5,0,0),ge.halfHeight.set(0,Y.height*.5,0),i.rectArea[w]=ge,w++}else if(Y.isPointLight){let ge=e.get(Y);if(ge.color.copy(Y.color).multiplyScalar(Y.intensity),ge.distance=Y.distance,ge.decay=Y.decay,Y.castShadow){let Ee=Y.shadow,Te=t.get(Y);Te.shadowIntensity=Ee.intensity,Te.shadowBias=Ee.bias,Te.shadowNormalBias=Ee.normalBias,Te.shadowRadius=Ee.radius,Te.shadowMapSize=Ee.mapSize,Te.shadowCameraNear=Ee.camera.near,Te.shadowCameraFar=Ee.camera.far,i.pointShadow[d]=Te,i.pointShadowMap[d]=de,i.pointShadowMatrix[d]=Y.shadow.matrix,U++}i.point[d]=ge,d++}else if(Y.isHemisphereLight){let ge=e.get(Y);ge.skyColor.copy(Y.color).multiplyScalar(Me),ge.groundColor.copy(Y.groundColor).multiplyScalar(Me),i.hemi[E]=ge,E++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=v,i.ambient[2]=m;let I=i.hash;(I.sunLength!==h||I.directionalLength!==_||I.pointLength!==d||I.spotLength!==R||I.rectAreaLength!==w||I.hemiLength!==E||I.numSunShadows!==M||I.numDirectionalShadows!==V||I.numPointShadows!==U||I.numSpotShadows!==g||I.numSpotMaps!==A||I.numLightProbes!==K)&&(i.sun.length=h,i.directional.length=_,i.spot.length=R,i.rectArea.length=w,i.point.length=d,i.hemi.length=E,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=L,i.sunShadowCascade.length=L,i.directionalShadow.length=V,i.directionalShadowMap.length=V,i.directionalShadowMatrix.length=V,i.pointShadow.length=U,i.pointShadowMap.length=U,i.pointShadowMatrix.length=U,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+A-oe,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=oe,i.numLightProbes=K,I.sunLength=h,I.directionalLength=_,I.pointLength=d,I.spotLength=R,I.rectAreaLength=w,I.hemiLength=E,I.numSunShadows=M,I.numDirectionalShadows=V,I.numPointShadows=U,I.numSpotShadows=g,I.numSpotMaps=A,I.numLightProbes=K,i.version=dm++)}function c(l,p){let v=0,m=0,h=0,M=0,L=0,_=0,d=p.matrixWorldInverse;for(let R=0,w=l.length;R<w;R++){let E=l[R];if(E.isSunLight){let V=i.sun[v];V.direction.setFromMatrixPosition(E.matrixWorld),V.direction.transformDirection(d),v++}else if(E.isDirectionalLight){let V=i.directional[m];V.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(d),m++}else if(E.isSpotLight){let V=i.spot[M];V.position.setFromMatrixPosition(E.matrixWorld),V.position.applyMatrix4(d),V.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(d),M++}else if(E.isRectAreaLight){let V=i.rectArea[L];V.position.setFromMatrixPosition(E.matrixWorld),V.position.applyMatrix4(d),s.identity(),o.copy(E.matrixWorld),o.premultiply(d),s.extractRotation(o),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),V.halfWidth.applyMatrix4(s),V.halfHeight.applyMatrix4(s),L++}else if(E.isPointLight){let V=i.point[h];V.position.setFromMatrixPosition(E.matrixWorld),V.position.applyMatrix4(d),h++}else if(E.isHemisphereLight){let V=i.hemi[_];V.direction.setFromMatrixPosition(E.matrixWorld),V.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:i}}function Fh(n){let e=new Uh(n),t=[],i=[],r=[];function o(v){p.camera=v,t.length=0,i.length=0,r.length=0}function s(v){v.isLightProbeGrid?r.push(v):t.push(v)}function a(v){i.push(v)}function c(){e.setup(t),r.sort((v,m)=>v.priority-m.priority||v.id-m.id)}function l(v){e.setupView(t,v)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:a}}function Oh(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new Fh(n),e.set(r,[a])):o>=s.length?(a=new Fh(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $s=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ml,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var js=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Bh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,zh=`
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
`;var gm=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],_m=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],Gh=new vt,Ho=new re,Va=new re;function kh(n,e,t){let i=new on,r=new je,o=new je,s=new yt,a=new $s,c=new js,l={},p=t.maxTextureSize,v={[Gi]:Lt,[Lt]:Gi,[ti]:ti},m=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Bh,fragmentShader:zh}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let M=new ni;M.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new It(M,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let d=this.type;this.render=function(U,g,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;this.type===$a&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let oe=n.getRenderTarget(),K=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),fe=n.state;fe.setBlending(an),fe.buffers.depth.getReversed()===!0?fe.buffers.color.setClear(0,0,0,0):fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);let _e=d!==this.type;_e&&g.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(me=>me.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,me=U.length;Y<me;Y++){let Me=U[Y],he=Me.shadow;if(he===void 0){$e("WebGLShadowMap:",Me,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;r.copy(he.mapSize);let de=he.getFrameExtents();r.multiply(de),o.copy(he.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/de.x),r.x=o.x*de.x,he.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/de.y),r.y=o.y*de.y,he.mapSize.y=o.y));let ge=n.state.buffers.depth.getReversed();if(he.camera._reversedDepth=ge,he.map===null||_e===!0){if(he.map!==null&&(he.map.depthTexture!==null&&(he.map.depthTexture.dispose(),he.map.depthTexture=null),he.map.dispose()),this.type===Wn){if(Me.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}he.map=new mi(r.x,r.y,{format:Ni,type:li,minFilter:kt,magFilter:kt,generateMipmaps:!1}),he.map.texture.name=Me.name+".shadowMap",he.map.depthTexture=new zi(r.x,r.y,di),he.map.depthTexture.name=Me.name+".shadowMapDepth",he.map.depthTexture.format=Li,he.map.depthTexture.compareFunction=null,he.map.depthTexture.minFilter=Ot,he.map.depthTexture.magFilter=Ot}else Me.isPointLight?(he.map=new Gn(r.x),he.map.depthTexture=new Gr(r.x,ai)):(he.map=new mi(r.x,r.y),he.map.depthTexture=new zi(r.x,r.y,ai)),he.map.depthTexture.name=Me.name+".shadowMap",he.map.depthTexture.format=Li,this.type===or?(he.map.depthTexture.compareFunction=ge?ds:hs,he.map.depthTexture.minFilter=kt,he.map.depthTexture.magFilter=kt):(he.map.depthTexture.compareFunction=null,he.map.depthTexture.minFilter=Ot,he.map.depthTexture.magFilter=Ot);he.camera.updateProjectionMatrix()}he.map.isWebGLCubeRenderTarget!==!0&&(he.map.width!==r.x||he.map.height!==r.y)&&he.map.setSize(r.x,r.y);let Ee=he.map.isWebGLCubeRenderTarget?6:he.getViewportCount();Me.isPointLight!==!0&&he.updateMatrices(Me,A);let Te=(he.camera.layers.mask&4294967294)!==0?he.camera.layers:A.layers;for(let We=0;We<Ee;We++){let Ue=he.getCamera(We);if(Me.isPointLight){let ve=he.camera,Fe=he.matrix,Ve=Me.distance||ve.far;Ve!==ve.far&&(ve.far=Ve,ve.updateProjectionMatrix()),Ho.setFromMatrixPosition(Me.matrixWorld),ve.position.copy(Ho),Va.copy(ve.position),Va.add(gm[We]),ve.up.copy(_m[We]),ve.lookAt(Va),ve.updateMatrixWorld(),Fe.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Gh.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),he._frustum.setFromProjectionMatrix(Gh,ve.coordinateSystem,ve.reversedDepth)}if(he.map.isWebGLCubeRenderTarget)n.setRenderTarget(he.map,We),n.clear();else{We===0&&(n.setRenderTarget(he.map),n.clear());let ve=he.getViewport(We);s.set(o.x*ve.x,o.y*ve.y,o.x*ve.z,o.y*ve.w),fe.viewport(s)}i=he.getFrustum(We),E(g,A,Ue,Me,Te,this.type)}he.isPointLightShadow!==!0&&this.type===Wn&&R(he,A),he.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(oe,K,I)};function R(U,g){let A=e.update(L);m.defines.VSM_SAMPLES!==U.blurSamples&&(m.defines.VSM_SAMPLES=U.blurSamples,h.defines.VSM_SAMPLES=U.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),U.mapPass===null?U.mapPass=new mi(r.x,r.y,{format:Ni,type:li}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),m.uniforms.shadow_pass.value=U.map.depthTexture,m.uniforms.resolution.value.set(U.map.width,U.map.height),m.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(g,null,A,m,L,null),h.uniforms.shadow_pass.value=U.mapPass.texture,h.uniforms.resolution.value.set(U.map.width,U.map.height),h.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(g,null,A,h,L,null)}function w(U,g,A,oe){let K=null,I=A.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)K=I;else if(K=A.isPointLight===!0?c:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let fe=K.uuid,_e=g.uuid,Y=l[fe];Y===void 0&&(Y={},l[fe]=Y);let me=Y[_e];me===void 0&&(me=K.clone(),Y[_e]=me,g.addEventListener("dispose",V)),K=me}if(K.visible=g.visible,K.wireframe=g.wireframe,oe===Wn?K.side=g.shadowSide!==null?g.shadowSide:g.side:K.side=g.shadowSide!==null?g.shadowSide:v[g.side],K.alphaMap=g.alphaMap,K.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,K.map=g.map,K.clipShadows=g.clipShadows,K.clippingPlanes=g.clippingPlanes,K.clipIntersection=g.clipIntersection,K.displacementMap=g.displacementMap,K.displacementScale=g.displacementScale,K.displacementBias=g.displacementBias,K.wireframeLinewidth=g.wireframeLinewidth,K.linewidth=g.linewidth,A.isPointLight===!0&&K.isMeshDistanceMaterial===!0){let fe=n.properties.get(K);fe.light=A}return K}function E(U,g,A,oe,K,I){if(U.visible===!1)return;if(U.layers.test(K)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&I===Wn)&&(!U.frustumCulled||U.intersectsFrustum(i))){U.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,U.matrixWorld);let Y=e.update(U),me=U.material;if(Array.isArray(me)){let Me=Y.groups;for(let he=0,de=Me.length;he<de;he++){let ge=Me[he],Ee=me[ge.materialIndex];if(Ee&&Ee.visible){let Te=w(U,Ee,oe,I);U.onBeforeShadow(n,U,g,A,Y,Te,ge),n.renderBufferDirect(A,null,Y,Te,U,ge),U.onAfterShadow(n,U,g,A,Y,Te,ge)}}}else if(me.visible){let Me=w(U,me,oe,I);U.onBeforeShadow(n,U,g,A,Y,Me,null),n.renderBufferDirect(A,null,Y,Me,U,null),U.onAfterShadow(n,U,g,A,Y,Me,null)}}let _e=U.children;for(let Y=0,me=_e.length;Y<me;Y++)E(_e[Y],g,A,oe,K,I)}function V(U){U.target.removeEventListener("dispose",V);for(let A in l){let oe=l[A],K=U.target.uuid;K in oe&&(oe[K].dispose(),delete oe[K])}}}function Hh(n,e){function t(){let y=!1,P=new yt,W=null,te=new yt(0,0,0,0);return{setMask:function(ee){W!==ee&&!y&&(n.colorMask(ee,ee,ee,ee),W=ee)},setLocked:function(ee){y=ee},setClear:function(ee,ce,ye,Ae,ne){ne===!0&&(ee*=Ae,ce*=Ae,ye*=Ae),P.set(ee,ce,ye,Ae),te.equals(P)===!1&&(n.clearColor(ee,ce,ye,Ae),te.copy(P))},reset:function(){y=!1,W=null,te.set(-1,0,0,0)}}}function i(){let y=!1,P=!1,W=null,te=null,ee=null;return{setReversed:function(ce){if(P!==ce){let ye=e.get("EXT_clip_control");ce?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),P=ce;let Ae=ee;ee=null,this.setClear(Ae)}},getReversed:function(){return P},setTest:function(ce){ce?Ne(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(ce){W!==ce&&!y&&(n.depthMask(ce),W=ce)},setFunc:function(ce){if(P&&(ce=Nl[ce]),te!==ce){switch(ce){case Xr:n.depthFunc(n.NEVER);break;case qr:n.depthFunc(n.ALWAYS);break;case Yr:n.depthFunc(n.LESS);break;case wn:n.depthFunc(n.LEQUAL);break;case Kr:n.depthFunc(n.EQUAL);break;case Zr:n.depthFunc(n.GEQUAL);break;case Jr:n.depthFunc(n.GREATER);break;case Qr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=ce}},setLocked:function(ce){y=ce},setClear:function(ce){ee!==ce&&(ee=ce,P&&(ce=1-ce),n.clearDepth(ce))},reset:function(){y=!1,W=null,te=null,ee=null,P=!1}}}function r(){let y=!1,P=null,W=null,te=null,ee=null,ce=null,ye=null,Ae=null,ne=null;return{setTest:function(be){y||(be?Ne(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(be){P!==be&&!y&&(n.stencilMask(be),P=be)},setFunc:function(be,Ce,xe){(W!==be||te!==Ce||ee!==xe)&&(n.stencilFunc(be,Ce,xe),W=be,te=Ce,ee=xe)},setOp:function(be,Ce,xe){(ce!==be||ye!==Ce||Ae!==xe)&&(n.stencilOp(be,Ce,xe),ce=be,ye=Ce,Ae=xe)},setLocked:function(be){y=be},setClear:function(be){ne!==be&&(n.clearStencil(be),ne=be)},reset:function(){y=!1,P=null,W=null,te=null,ee=null,ce=null,ye=null,Ae=null,ne=null}}}let o=new t,s=new i,a=new r,c={},l=new WeakMap,p={},v={},m={},h=new WeakMap,M=[],L=null,_=!1,d=null,R=null,w=null,E=null,V=null,U=null,g=null,A=new qe(0,0,0),oe=0,K=!1,I=null,fe=null,_e=null,Y=null,me=null,Me=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,de=0,ge=n.getParameter(n.VERSION);ge.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ge)[1]),he=de>=1):ge.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),he=de>=2);let Ee=null,Te={},We=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),ve=new yt().fromArray(We),Fe=new yt().fromArray(Ue);function Ve(y,P,W,te){let ee=new Uint8Array(4),ce=n.createTexture();n.bindTexture(y,ce),n.texParameteri(y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<W;ye++)y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY?n.texImage3D(P,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(P+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return ce}let et={};et[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Ne(n.DEPTH_TEST),s.setFunc(wn),Yt(!1),Tt(ca),Ne(n.CULL_FACE),Nt(an);function Ne(y){p[y]!==!0&&(n.enable(y),p[y]=!0)}function rt(y){p[y]!==!1&&(n.disable(y),p[y]=!1)}function it(y,P){return m[y]!==P?(n.bindFramebuffer(y,P),m[y]=P,y===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=P),y===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=P),!0):!1}function Oe(y,P){let W=M,te=!1;if(y){W=h.get(P),W===void 0&&(W=[],h.set(P,W));let ee=y.textures;if(W.length!==ee.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,ye=ee.length;ce<ye;ce++)W[ce]=n.COLOR_ATTACHMENT0+ce;W.length=ee.length,te=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,te=!0);te&&n.drawBuffers(W)}function Je(y){return L!==y?(n.useProgram(y),L=y,!0):!1}let Mt={[An]:n.FUNC_ADD,[el]:n.FUNC_SUBTRACT,[tl]:n.FUNC_REVERSE_SUBTRACT};Mt[il]=n.MIN,Mt[nl]=n.MAX;let at={[rl]:n.ZERO,[ol]:n.ONE,[sl]:n.SRC_COLOR,[Yo]:n.SRC_ALPHA,[hl]:n.SRC_ALPHA_SATURATE,[fl]:n.DST_COLOR,[ll]:n.DST_ALPHA,[al]:n.ONE_MINUS_SRC_COLOR,[Ko]:n.ONE_MINUS_SRC_ALPHA,[ul]:n.ONE_MINUS_DST_COLOR,[cl]:n.ONE_MINUS_DST_ALPHA,[dl]:n.CONSTANT_COLOR,[pl]:n.ONE_MINUS_CONSTANT_COLOR,[ml]:n.CONSTANT_ALPHA,[gl]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(y,P,W,te,ee,ce,ye,Ae,ne,be){if(y===an){_===!0&&(rt(n.BLEND),_=!1);return}if(_===!1&&(Ne(n.BLEND),_=!0),y!==ja){if(y!==d||be!==K){if((R!==An||V!==An)&&(n.blendEquation(n.FUNC_ADD),R=An,V=An),be)switch(y){case Rn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fa:n.blendFunc(n.ONE,n.ONE);break;case ua:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ha:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",y);break}else switch(y){case Rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ua:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ha:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",y);break}w=null,E=null,U=null,g=null,A.set(0,0,0),oe=0,d=y,K=be}return}ee=ee||P,ce=ce||W,ye=ye||te,(P!==R||ee!==V)&&(n.blendEquationSeparate(Mt[P],Mt[ee]),R=P,V=ee),(W!==w||te!==E||ce!==U||ye!==g)&&(n.blendFuncSeparate(at[W],at[te],at[ce],at[ye]),w=W,E=te,U=ce,g=ye),(Ae.equals(A)===!1||ne!==oe)&&(n.blendColor(Ae.r,Ae.g,Ae.b,ne),A.copy(Ae),oe=ne),d=y,K=!1}function Ct(y,P){y.side===ti?rt(n.CULL_FACE):Ne(n.CULL_FACE);let W=y.side===Lt;P&&(W=!W),Yt(W),y.blending===Rn&&y.transparent===!1?Nt(an):Nt(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),s.setFunc(y.depthFunc),s.setTest(y.depthTest),s.setMask(y.depthWrite),o.setMask(y.colorWrite);let te=y.stencilWrite;a.setTest(te),te&&(a.setMask(y.stencilWriteMask),a.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),a.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),zt(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Ne(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(y){I!==y&&(y?n.frontFace(n.CW):n.frontFace(n.CCW),I=y)}function Tt(y){y!==Ja?(Ne(n.CULL_FACE),y!==fe&&(y===ca?n.cullFace(n.BACK):y===Qa?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),fe=y}function Ai(y){y!==_e&&(he&&n.lineWidth(y),_e=y)}function zt(y,P,W){y?(Ne(n.POLYGON_OFFSET_FILL),(Y!==P||me!==W)&&(Y=P,me=W,s.getReversed()&&(P=-P,W=-W),n.polygonOffset(P,W))):rt(n.POLYGON_OFFSET_FILL)}function gi(y){y?Ne(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function _i(y){y===void 0&&(y=n.TEXTURE0+Me-1),Ee!==y&&(n.activeTexture(y),Ee=y)}function xi(y,P,W){W===void 0&&(Ee===null?W=n.TEXTURE0+Me-1:W=Ee);let te=Te[W];te===void 0&&(te={type:void 0,texture:void 0},Te[W]=te),(te.type!==y||te.texture!==P)&&(Ee!==W&&(n.activeTexture(W),Ee=W),n.bindTexture(y,P||et[y]),te.type=y,te.texture=P)}function Z(){let y=Te[Ee];y!==void 0&&y.type!==void 0&&(n.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function vi(){try{n.compressedTexImage2D(...arguments)}catch(y){gt("WebGLState:",y)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(y){gt("WebGLState:",y)}}function u(){try{n.texSubImage2D(...arguments)}catch(y){gt("WebGLState:",y)}}function T(){try{n.texSubImage3D(...arguments)}catch(y){gt("WebGLState:",y)}}function z(){try{n.compressedTexSubImage2D(...arguments)}catch(y){gt("WebGLState:",y)}}function O(){try{n.compressedTexSubImage3D(...arguments)}catch(y){gt("WebGLState:",y)}}function F(){try{n.texStorage2D(...arguments)}catch(y){gt("WebGLState:",y)}}function x(){try{n.texStorage3D(...arguments)}catch(y){gt("WebGLState:",y)}}function f(){try{n.texImage2D(...arguments)}catch(y){gt("WebGLState:",y)}}function C(){try{n.texImage3D(...arguments)}catch(y){gt("WebGLState:",y)}}function Q(y){return v[y]!==void 0?v[y]:n.getParameter(y)}function X(y,P){v[y]!==P&&(n.pixelStorei(y,P),v[y]=P)}function j(y){ve.equals(y)===!1&&(n.scissor(y.x,y.y,y.z,y.w),ve.copy(y))}function $(y){Fe.equals(y)===!1&&(n.viewport(y.x,y.y,y.z,y.w),Fe.copy(y))}function B(y,P){let W=l.get(P);W===void 0&&(W=new WeakMap,l.set(P,W));let te=W.get(y);te===void 0&&(te=n.getUniformBlockIndex(P,y.name),n.uniformBlockBinding(P,te,te),W.set(y,te))}function k(y,P,W){let ee=l.get(P).get(y);c[ee]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,ee,W),c[ee]=W)}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},v={},Ee=null,Te={},m={},c={},h=new WeakMap,M=[],L=null,_=!1,d=null,R=null,w=null,E=null,V=null,U=null,g=null,A=new qe(0,0,0),oe=0,K=!1,I=null,fe=null,_e=null,Y=null,me=null,ve.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:Ne,disable:rt,bindFramebuffer:it,drawBuffers:Oe,useProgram:Je,setBlending:Nt,setMaterial:Ct,setFlipSided:Yt,setCullFace:Tt,setLineWidth:Ai,setPolygonOffset:zt,setScissorTest:gi,activeTexture:_i,bindTexture:xi,unbindTexture:Z,compressedTexImage2D:vi,compressedTexImage3D:D,texImage2D:f,texImage3D:C,pixelStorei:X,getParameter:Q,updateUBOMapping:B,uniformBlockBinding:k,texStorage2D:F,texStorage3D:x,texSubImage2D:u,texSubImage3D:T,compressedTexSubImage2D:z,compressedTexSubImage3D:O,scissor:j,viewport:$,reset:se}}function Wa(n,e,t,i){let r=xm(i);switch(t){case ls:return n*e;case fs:return n*e/r.components*r.byteLength;case cr:return n*e/r.components*r.byteLength;case Ni:return n*e*2/r.components*r.byteLength;case fr:return n*e*2/r.components*r.byteLength;case cs:return n*e*3/r.components*r.byteLength;case yi:return n*e*4/r.components*r.byteLength;case ur:return n*e*4/r.components*r.byteLength;case hr:case dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:case no:return Math.max(n,16)*Math.max(e,8)/4;case eo:case io:return Math.max(n,8)*Math.max(e,8)/2;case ro:case oo:case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case Yn:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case To:case Ro:case Ao:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wo:case Co:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kn:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xm(n){switch(n){case Kt:case rs:return{byteLength:1,components:1};case gn:case os:case li:return{byteLength:2,components:1};case ar:case lr:return{byteLength:2,components:4};case ai:case sr:case di:return{byteLength:4,components:1};case ss:case as:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}function Vh(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,p=new WeakMap,v=new Set,m,h=new WeakMap,M=new Set,L=new FinalizationRegistry(x=>M.delete(x)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(x,f){return _?new OffscreenCanvas(x,f):_r("canvas")}function R(x,f,C){let Q=1,X=F(x);if((X.width>C||X.height>C)&&(Q=C/Math.max(X.width,X.height)),Q<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let j=Math.floor(Q*X.width),$=Math.floor(Q*X.height);m===void 0&&(m=d(j,$));let B=f?d(j,$):m;return B.width=j,B.height=$,B.getContext("2d").drawImage(x,0,0,j,$),$e("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+j+"x"+$+")."),B}else return"data"in x&&$e("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),x;return x}function w(x){return x.generateMipmaps}function E(x){n.generateMipmap(x)}function V(x){return x.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?n.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function U(x,f,C,Q,X,j=!1){if(x!==null){if(n[x]!==void 0)return n[x];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let $;Q&&($=e.get("EXT_texture_norm16"),$||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=f;if(f===n.RED&&(C===n.FLOAT&&(B=n.R32F),C===n.HALF_FLOAT&&(B=n.R16F),C===n.UNSIGNED_BYTE&&(B=n.R8),C===n.UNSIGNED_SHORT&&$&&(B=$.R16_EXT),C===n.SHORT&&$&&(B=$.R16_SNORM_EXT)),f===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(B=n.R8UI),C===n.UNSIGNED_SHORT&&(B=n.R16UI),C===n.UNSIGNED_INT&&(B=n.R32UI),C===n.BYTE&&(B=n.R8I),C===n.SHORT&&(B=n.R16I),C===n.INT&&(B=n.R32I)),f===n.RG&&(C===n.FLOAT&&(B=n.RG32F),C===n.HALF_FLOAT&&(B=n.RG16F),C===n.UNSIGNED_BYTE&&(B=n.RG8),C===n.UNSIGNED_SHORT&&$&&(B=$.RG16_EXT),C===n.SHORT&&$&&(B=$.RG16_SNORM_EXT)),f===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(B=n.RG8UI),C===n.UNSIGNED_SHORT&&(B=n.RG16UI),C===n.UNSIGNED_INT&&(B=n.RG32UI),C===n.BYTE&&(B=n.RG8I),C===n.SHORT&&(B=n.RG16I),C===n.INT&&(B=n.RG32I)),f===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(B=n.RGB8UI),C===n.UNSIGNED_SHORT&&(B=n.RGB16UI),C===n.UNSIGNED_INT&&(B=n.RGB32UI),C===n.BYTE&&(B=n.RGB8I),C===n.SHORT&&(B=n.RGB16I),C===n.INT&&(B=n.RGB32I)),f===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),C===n.UNSIGNED_INT&&(B=n.RGBA32UI),C===n.BYTE&&(B=n.RGBA8I),C===n.SHORT&&(B=n.RGBA16I),C===n.INT&&(B=n.RGBA32I)),f===n.RGB&&(C===n.UNSIGNED_SHORT&&$&&(B=$.RGB16_EXT),C===n.SHORT&&$&&(B=$.RGB16_SNORM_EXT),C===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),C===n.UNSIGNED_INT_10F_11F_11F_REV&&(B=n.R11F_G11F_B10F)),f===n.RGBA){let k=j?Jn:dt.getTransfer(X);C===n.FLOAT&&(B=n.RGBA32F),C===n.HALF_FLOAT&&(B=n.RGBA16F),C===n.UNSIGNED_BYTE&&(B=k===xt?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT&&$&&(B=$.RGBA16_EXT),C===n.SHORT&&$&&(B=$.RGBA16_SNORM_EXT),C===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function g(x,f){let C;return x?f===null||f===ai||f===ji?C=n.DEPTH24_STENCIL8:f===di?C=n.DEPTH32F_STENCIL8:f===gn&&(C=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===ai||f===ji?C=n.DEPTH_COMPONENT24:f===di?C=n.DEPTH_COMPONENT32F:f===gn&&(C=n.DEPTH_COMPONENT16),C}function A(x,f){return w(x)===!0||x.isFramebufferTexture&&x.minFilter!==Ot&&x.minFilter!==kt?Math.log2(Math.max(f.width,f.height))+1:x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?f.mipmaps.length:1}function oe(x){let f=new WeakRef(x);i.get(x).__ref=f,M.add(f),L.register(x,f,f)}function K(x){let f=i.get(x).__ref;f!==void 0&&(M.delete(f),L.unregister(f))}function I(x){_e(x.target)}function fe(x){Y(x.target)}function _e(x){x.removeEventListener("dispose",I),K(x),Me(x),x.isVideoTexture&&p.delete(x),x.isHTMLTexture&&v.delete(x)}function Y(x){x.removeEventListener("dispose",fe),K(x),de(x)}function me(){for(let x of M){let f=x.deref();f!==void 0&&(f.isRenderTarget===!0?Y(f):_e(f))}M.clear(),v.clear()}function Me(x){let f=i.get(x);if(f.__webglInit===void 0)return;let C=x.source,Q=h.get(C);if(Q){let X=Q[f.__cacheKey];X.usedTimes--,X.usedTimes===0&&he(x),Object.keys(Q).length===0&&h.delete(C)}i.remove(x)}function he(x){let f=i.get(x);n.deleteTexture(f.__webglTexture);let C=x.source,Q=h.get(C);delete Q[f.__cacheKey],s.memory.textures--}function de(x){let f=i.get(x);f.__depthDisposeCallback&&f.__depthDisposeCallback();let C=x.depthTexture;if(C&&C.renderTarget===x&&_e(C),x.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(f.__webglFramebuffer[X]))for(let j=0;j<f.__webglFramebuffer[X].length;j++)n.deleteFramebuffer(f.__webglFramebuffer[X][j]);else n.deleteFramebuffer(f.__webglFramebuffer[X]);f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer[X])}else{if(Array.isArray(f.__webglFramebuffer))for(let X=0;X<f.__webglFramebuffer.length;X++)n.deleteFramebuffer(f.__webglFramebuffer[X]);else n.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&n.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let X=0;X<f.__webglColorRenderbuffer.length;X++)f.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(f.__webglColorRenderbuffer[X]);f.__webglDepthRenderbuffer&&n.deleteRenderbuffer(f.__webglDepthRenderbuffer)}let Q=x.textures;for(let X=0,j=Q.length;X<j;X++){let $=i.get(Q[X]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(Q[X])}i.remove(x)}let ge=0;function Ee(){ge=0}function Te(){return ge}function We(x){ge=x}function Ue(){let x=ge;return x>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(x+1)+" texture units while this GPU supports only "+r.maxTextures),ge+=1,x}function ve(x){let f=[];return f.push(x.wrapS),f.push(x.wrapT),f.push(x.wrapR||0),f.push(x.magFilter),f.push(x.minFilter),f.push(x.anisotropy),f.push(x.internalFormat),f.push(x.format),f.push(x.type),f.push(x.generateMipmaps),f.push(x.mipmapsAutoUpdate),f.push(x.premultiplyAlpha),f.push(x.flipY),f.push(x.unpackAlignment),f.push(x.colorSpace),f.join()}function Fe(x,f){let C=i.get(x);if(x.isVideoTexture&&z(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&C.__version!==x.version){let Q=x.image;if(Q===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(C,x,f);return}}else x.isExternalTexture&&(C.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+f)}function Ve(x,f){let C=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&C.__version!==x.version){Ct(C,x,f);return}else x.isExternalTexture&&(C.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+f)}function et(x,f){let C=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&C.__version!==x.version){Ct(C,x,f);return}t.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+f)}function Ne(x,f){let C=i.get(x);if(x.version>0&&C.__version!==x.version){Yt(C,x,f);return}t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+f)}let rt={[Pn]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[$r]:n.MIRRORED_REPEAT},it={[Ot]:n.NEAREST,[vl]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[ns]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},Oe={[El]:n.NEVER,[ps]:n.ALWAYS,[bl]:n.LESS,[hs]:n.LEQUAL,[Tl]:n.EQUAL,[ds]:n.GEQUAL,[Rl]:n.GREATER,[Al]:n.NOTEQUAL};function Je(x,f){if(f.type===di&&e.has("OES_texture_float_linear")===!1&&(f.magFilter===kt||f.magFilter===ns||f.magFilter===jr||f.magFilter===Si||f.minFilter===kt||f.minFilter===ns||f.minFilter===jr||f.minFilter===Si)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(x,n.TEXTURE_WRAP_S,rt[f.wrapS]),n.texParameteri(x,n.TEXTURE_WRAP_T,rt[f.wrapT]),(x===n.TEXTURE_3D||x===n.TEXTURE_2D_ARRAY)&&n.texParameteri(x,n.TEXTURE_WRAP_R,rt[f.wrapR]),n.texParameteri(x,n.TEXTURE_MAG_FILTER,it[f.magFilter]),n.texParameteri(x,n.TEXTURE_MIN_FILTER,it[f.minFilter]),f.compareFunction&&(n.texParameteri(x,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(x,n.TEXTURE_COMPARE_FUNC,Oe[f.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===Ot||f.minFilter!==jr&&f.minFilter!==Si||f.type===di&&e.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");n.texParameterf(x,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,r.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Mt(x,f){let C=!1;x.__webglInit===void 0&&(x.__webglInit=!0,f.addEventListener("dispose",I),oe(f));let Q=f.source,X=h.get(Q);X===void 0&&(X={},h.set(Q,X));let j=ve(f);if(j!==x.__cacheKey){X[j]===void 0&&(X[j]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,C=!0),X[j].usedTimes++;let $=X[x.__cacheKey];$!==void 0&&(X[x.__cacheKey].usedTimes--,$.usedTimes===0&&he(f)),x.__cacheKey=j,x.__webglTexture=X[j].texture}return C}function at(x,f,C){return Math.floor(Math.floor(x/C)/f)}function Nt(x,f,C,Q){let j=x.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,f.width,f.height,C,Q,f.data);else{j.sort((y,P)=>y.start-P.start);let $=0;for(let y=1;y<j.length;y++){let P=j[$],W=j[y],te=P.start+P.count,ee=at(W.start,f.width,4),ce=at(P.start,f.width,4);W.start<=te+1&&ee===ce&&at(W.start+W.count-1,f.width,4)===ee?P.count=Math.max(P.count,W.start+W.count-P.start):(++$,j[$]=W)}j.length=$+1;let B=t.getParameter(n.UNPACK_ROW_LENGTH),k=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,f.width);for(let y=0,P=j.length;y<P;y++){let W=j[y],te=Math.floor(W.start/4),ee=Math.ceil(W.count/4),ce=te%f.width,ye=Math.floor(te/f.width),Ae=ee,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ce,ye,Ae,ne,C,Q,f.data)}x.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,B),t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function Ct(x,f,C){let Q=n.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),f.isData3DTexture&&(Q=n.TEXTURE_3D);let X=Mt(x,f),j=f.source;t.bindTexture(Q,x.__webglTexture,n.TEXTURE0+C);let $=i.get(j);if(j.version!==$.__version||X===!0){if(t.activeTexture(n.TEXTURE0+C),(typeof ImageBitmap<"u"&&f.image instanceof ImageBitmap)===!1){let ne=dt.getPrimaries(dt.workingColorSpace),be=f.colorSpace===ki?null:dt.getPrimaries(f.colorSpace),Ce=f.colorSpace===ki||ne===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment);let k=R(f.image,!1,r.maxTextureSize);k=O(f,k);let se=o.convert(f.format,f.colorSpace),y=o.convert(f.type),P=U(f.internalFormat,se,y,f.normalized,f.colorSpace,f.isVideoTexture);Je(Q,f);let W,te=f.mipmaps,ee=f.isVideoTexture!==!0,ce=$.__version===void 0||X===!0,ye=j.dataReady,Ae=A(f,k);if(f.isDepthTexture)P=g(f.format===Ii,f.type),ce&&(ee?t.texStorage2D(n.TEXTURE_2D,1,P,k.width,k.height):t.texImage2D(n.TEXTURE_2D,0,P,k.width,k.height,0,se,y,null));else if(f.isDataTexture)if(te.length>0){ee&&ce&&t.texStorage2D(n.TEXTURE_2D,Ae,P,te[0].width,te[0].height);for(let ne=0,be=te.length;ne<be;ne++)W=te[ne],ee?ye&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,W.width,W.height,se,y,W.data):t.texImage2D(n.TEXTURE_2D,ne,P,W.width,W.height,0,se,y,W.data);f.generateMipmaps=!1}else ee?(ce&&t.texStorage2D(n.TEXTURE_2D,Ae,P,k.width,k.height),ye&&Nt(f,k,se,y)):t.texImage2D(n.TEXTURE_2D,0,P,k.width,k.height,0,se,y,k.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){ee&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,P,te[0].width,te[0].height,k.depth);for(let ne=0,be=te.length;ne<be;ne++)if(W=te[ne],f.format!==yi)if(se!==null)if(ee){if(ye)if(f.layerUpdates.size>0){let Ce=Wa(W.width,W.height,f.format,f.type);for(let xe of f.layerUpdates){let Xe=W.data.subarray(xe*Ce/W.data.BYTES_PER_ELEMENT,(xe+1)*Ce/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,xe,W.width,W.height,1,se,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,k.depth,se,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,P,W.width,W.height,k.depth,0,W.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,k.depth,se,y,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,P,W.width,W.height,k.depth,0,se,y,W.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{ee&&ce&&t.texStorage2D(n.TEXTURE_2D,Ae,P,te[0].width,te[0].height);for(let ne=0,be=te.length;ne<be;ne++)W=te[ne],f.format!==yi?se!==null?ee?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,W.width,W.height,se,W.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,P,W.width,W.height,0,W.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ye&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,W.width,W.height,se,y,W.data):t.texImage2D(n.TEXTURE_2D,ne,P,W.width,W.height,0,se,y,W.data)}else if(f.isDataArrayTexture)if(ee){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,P,k.width,k.height,k.depth),ye)if(f.layerUpdates.size>0){let ne=Wa(k.width,k.height,f.format,f.type);for(let be of f.layerUpdates){let Ce=k.data.subarray(be*ne/k.data.BYTES_PER_ELEMENT,(be+1)*ne/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,k.width,k.height,1,se,y,Ce)}f.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,se,y,k.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,k.width,k.height,k.depth,0,se,y,k.data);else if(f.isData3DTexture)ee?(ce&&t.texStorage3D(n.TEXTURE_3D,Ae,P,k.width,k.height,k.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,se,y,k.data)):t.texImage3D(n.TEXTURE_3D,0,P,k.width,k.height,k.depth,0,se,y,k.data);else if(f.isFramebufferTexture){if(ce)if(ee)t.texStorage2D(n.TEXTURE_2D,Ae,P,k.width,k.height);else{let ne=k.width,be=k.height;for(let Ce=0;Ce<Ae;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,P,ne,be,0,se,y,null),ne>>=1,be>>=1}}else if(f.isHTMLTexture){if("texElementImage2D"in n){let ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),k.parentNode!==ne){ne.appendChild(k),v.add(f),ne.onpaint=be=>{let Ce=be.changedElements;for(let xe of v)Ce.includes(xe.image)&&(xe.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,k);else{let Ce=n.RGBA,xe=n.RGBA,Xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ce,xe,Xe,k)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ee&&ce){let ne=F(te[0]);t.texStorage2D(n.TEXTURE_2D,Ae,P,ne.width,ne.height)}for(let ne=0,be=te.length;ne<be;ne++)W=te[ne],ee?ye&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,se,y,W):t.texImage2D(n.TEXTURE_2D,ne,P,se,y,W);f.generateMipmaps=!1}else if(ee){if(ce){let ne=F(k);t.texStorage2D(n.TEXTURE_2D,Ae,P,ne.width,ne.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,y,k)}else t.texImage2D(n.TEXTURE_2D,0,P,se,y,k);w(f)&&f.mipmapsAutoUpdate===!0&&E(Q),$.__version=j.version,f.onUpdate&&f.onUpdate(f)}x.__version=f.version}function Yt(x,f,C){if(f.image.length!==6)return;let Q=Mt(x,f),X=f.source;t.bindTexture(n.TEXTURE_CUBE_MAP,x.__webglTexture,n.TEXTURE0+C);let j=i.get(X);if(X.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+C);let $=dt.getPrimaries(dt.workingColorSpace),B=f.colorSpace===ki?null:dt.getPrimaries(f.colorSpace),k=f.colorSpace===ki||$===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let se=f.isCompressedTexture||f.image[0].isCompressedTexture,y=f.image[0]&&f.image[0].isDataTexture,P=[];for(let xe=0;xe<6;xe++)!se&&!y?P[xe]=R(f.image[xe],!0,r.maxCubemapSize):P[xe]=y?f.image[xe].image:f.image[xe],P[xe]=O(f,P[xe]);let W=P[0],te=o.convert(f.format,f.colorSpace),ee=o.convert(f.type),ce=U(f.internalFormat,te,ee,f.normalized,f.colorSpace),ye=f.isVideoTexture!==!0,Ae=j.__version===void 0||Q===!0,ne=X.dataReady,be=A(f,W);Je(n.TEXTURE_CUBE_MAP,f);let Ce;if(f.isDepthTexture){if(ce=g(f.format===Ii,f.type),Ae)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,W.width,W.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,W.width,W.height,0,te,ee,null)}else if(se){ye&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,ce,W.width,W.height);for(let xe=0;xe<6;xe++){Ce=P[xe].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let Ke=Ce[Xe];f.format!==yi?te!==null?ye?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,Ke.width,Ke.height,te,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,ce,Ke.width,Ke.height,0,Ke.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,Ke.width,Ke.height,te,ee,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,ce,Ke.width,Ke.height,0,te,ee,Ke.data)}}}else{if(Ce=f.mipmaps,ye&&Ae){Ce.length>0&&be++;let xe=F(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(y){ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,P[xe].width,P[xe].height,te,ee,P[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,P[xe].width,P[xe].height,0,te,ee,P[xe].data);for(let Xe=0;Xe<Ce.length;Xe++){let ot=Ce[Xe].image[xe].image;ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,ot.width,ot.height,te,ee,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,ce,ot.width,ot.height,0,te,ee,ot.data)}}else{ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te,ee,P[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,te,ee,P[xe]);for(let Xe=0;Xe<Ce.length;Xe++){let Ke=Ce[Xe];ye?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,te,ee,Ke.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,ce,te,ee,Ke.image[xe])}}}w(f)&&f.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),j.__version=X.version,f.onUpdate&&f.onUpdate(f)}x.__version=f.version}function Tt(x,f,C,Q,X,j){let $=o.convert(C.format,C.colorSpace),B=o.convert(C.type),k=U(C.internalFormat,$,B,C.normalized,C.colorSpace),se=i.get(f),y=i.get(C);if(y.__renderTarget=f,!se.__hasExternalTextures){let P=Math.max(1,f.width>>j),W=Math.max(1,f.height>>j);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,j,k,P,W,f.depth,0,$,B,null):t.texImage2D(X,j,k,P,W,0,$,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,x),T(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,X,y.__webglTexture,0,u(f)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,X,y.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ai(x,f,C){if(n.bindRenderbuffer(n.RENDERBUFFER,x),f.depthBuffer){let Q=f.depthTexture,X=Q&&Q.isDepthTexture?Q.type:null,j=g(f.stencilBuffer,X),$=f.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;T(f)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,u(f),j,f.width,f.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,u(f),j,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,j,f.width,f.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,x)}else{let Q=f.textures;for(let X=0;X<Q.length;X++){let j=Q[X],$=o.convert(j.format,j.colorSpace),B=o.convert(j.type),k=U(j.internalFormat,$,B,j.normalized,j.colorSpace);T(f)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,u(f),k,f.width,f.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,u(f),k,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,k,f.width,f.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(x,f,C){let Q=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,x),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(f.depthTexture);X.__renderTarget=f;let j=Q?f.depthTexture.image[0]:f.depthTexture.image;(!X.__webglTexture||j.width!==f.width||j.height!==f.height)&&(j.width=f.width,j.height=f.height,f.depthTexture.needsUpdate=!0),Q?Ne(f.depthTexture,0):Fe(f.depthTexture,0);let $=X.__webglTexture,B=u(f),k=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+C:n.TEXTURE_2D,se=f.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(f.depthTexture.format===Li)T(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,k,$,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,se,k,$,0);else if(f.depthTexture.format===Ii)T(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,k,$,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,se,k,$,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gi(x){let f=i.get(x),C=x.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==x.depthTexture){let Q=x.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),Q){let X=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,Q.removeEventListener("dispose",X)};Q.addEventListener("dispose",X),f.__depthDisposeCallback=X}f.__boundDepthTexture=Q}if(x.depthTexture&&!f.__autoAllocateDepthBuffer)if(C)for(let Q=0;Q<6;Q++)zt(f.__webglFramebuffer[Q],x,Q);else x.texture.mipmaps.length>0?zt(f.__webglFramebuffer[0],x,0):zt(f.__webglFramebuffer,x,0);else if(C){f.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[Q]),f.__webglDepthbuffer[Q]===void 0)f.__webglDepthbuffer[Q]=n.createRenderbuffer(),Ai(f.__webglDepthbuffer[Q],x,!1);else{let X=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=f.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,j)}}else if(x.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=n.createRenderbuffer(),Ai(f.__webglDepthbuffer,x,!1);else{let X=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=f.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,j)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _i(x,f,C){let Q=i.get(x);f!==void 0&&Tt(Q.__webglFramebuffer,x,x.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&gi(x)}function xi(x){let f=x.texture,C=i.get(x),Q=i.get(f);x.addEventListener("dispose",fe),oe(x);let X=x.textures,j=x.isWebGLCubeRenderTarget===!0,$=X.length>1;if($||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=f.version,s.memory.textures++),j){C.__webglFramebuffer=[];for(let B=0;B<6;B++)if(f.mipmaps.length>0){C.__webglFramebuffer[B]=[];for(let k=0;k<f.mipmaps.length;k++)C.__webglFramebuffer[B][k]=n.createFramebuffer()}else C.__webglFramebuffer[B]=n.createFramebuffer()}else{if(f.mipmaps.length>0){C.__webglFramebuffer=[];for(let B=0;B<f.mipmaps.length;B++)C.__webglFramebuffer[B]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if($)for(let B=0,k=X.length;B<k;B++){let se=i.get(X[B]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),s.memory.textures++)}if(x.samples>0&&T(x)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let B=0;B<X.length;B++){let k=X[B];C.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[B]);let se=o.convert(k.format,k.colorSpace),y=o.convert(k.type),P=U(k.internalFormat,se,y,k.normalized,k.colorSpace,x.isXRRenderTarget===!0),W=u(x);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,P,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,C.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),x.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),Ai(C.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Je(n.TEXTURE_CUBE_MAP,f);for(let B=0;B<6;B++)if(f.mipmaps.length>0)for(let k=0;k<f.mipmaps.length;k++)Tt(C.__webglFramebuffer[B][k],x,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,k);else Tt(C.__webglFramebuffer[B],x,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);w(f)?E(n.TEXTURE_CUBE_MAP):f.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}else if($){for(let B=0,k=X.length;B<k;B++){let se=X[B],y=i.get(se),P=n.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(P=x.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,y.__webglTexture),Je(P,se),Tt(C.__webglFramebuffer,x,se,n.COLOR_ATTACHMENT0+B,P,0),w(se)&&E(P)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(B=x.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,Q.__webglTexture),Je(B,f),f.mipmaps.length>0)for(let k=0;k<f.mipmaps.length;k++)Tt(C.__webglFramebuffer[k],x,f,n.COLOR_ATTACHMENT0,B,k);else Tt(C.__webglFramebuffer,x,f,n.COLOR_ATTACHMENT0,B,0);w(f)?E(B):f.mipmaps.length>0&&n.texParameteri(B,n.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}x.depthBuffer&&gi(x)}function Z(x){let f=x.textures;for(let C=0,Q=f.length;C<Q;C++){let X=f[C];if(w(X)&&X.mipmapsAutoUpdate===!0){let j=V(x),$=i.get(X).__webglTexture;t.bindTexture(j,$),E(j),t.unbindTexture()}}}let vi=[];function D(x){if(x.samples>0){if(T(x)===!1){let f=x.textures,C=x.width,Q=x.height,X=n.COLOR_BUFFER_BIT,j=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(x),B=f.length>1;if(B)for(let se=0;se<f.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),x.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let se=0;se<f.length;se++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);let y=i.get(f[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,y,0)}n.blitFramebuffer(0,0,C,Q,0,0,C,Q,X,n.NEAREST),c===!0&&(vi.length=0,vi.push(n.COLOR_ATTACHMENT0+se),x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&vi.push(j),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let se=0;se<f.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);let y=i.get(f[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,y,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&c){let f=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[f])}}}function u(x){return Math.min(r.maxSamples,x.samples)}function T(x){let f=i.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function z(x){let f=s.render.frame;p.get(x)!==f&&(p.set(x,f),x.update())}function O(x,f){let C=x.colorSpace,Q=x.format,X=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||C!==Zn&&C!==ki&&(dt.getTransfer(C)===xt?(Q!==yi||X!==Kt)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",C)),f}function F(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=Ee,this.getTextureUnits=Te,this.setTextureUnits=We,this.setTexture2D=Fe,this.setTexture2DArray=Ve,this.setTexture3D=et,this.setTextureCube=Ne,this.rebindTextures=_i,this.setupRenderTarget=xi,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=gi,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=T,this.dispose=me}function Wh(n,e){function t(i,r=ki){let o,s=dt.getTransfer(r);if(i===Kt)return n.UNSIGNED_BYTE;if(i===ar)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ss)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===as)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rs)return n.BYTE;if(i===os)return n.SHORT;if(i===gn)return n.UNSIGNED_SHORT;if(i===sr)return n.INT;if(i===ai)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===ls)return n.ALPHA;if(i===cs)return n.RGB;if(i===yi)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===fs)return n.RED;if(i===cr)return n.RED_INTEGER;if(i===Ni)return n.RG;if(i===fr)return n.RG_INTEGER;if(i===ur)return n.RGBA_INTEGER;if(i===hr||i===dr||i===pr||i===mr)if(s===xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===hr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===hr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===to||i===io||i===no)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===eo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===no)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===oo||i===so||i===ao||i===lo||i===Yn||i===co)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ro||i===oo)return s===xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===so)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ao)return o.COMPRESSED_R11_EAC;if(i===lo)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Yn)return o.COMPRESSED_RG11_EAC;if(i===co)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fo||i===uo||i===ho||i===po||i===mo||i===go||i===_o||i===xo||i===vo||i===Mo||i===So||i===yo||i===Eo||i===bo)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===fo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ho)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_o)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===So)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===To||i===Ro||i===Ao)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===To)return s===xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ro)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wo||i===Co||i===Kn||i===Po)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===wo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Co)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kn)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ea=class extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vm={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let L of e.hand.values()){let _=t.getJointPose(L,i),d=this._getHandJoint(l,L);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}let p=l.joints["index-finger-tip"],v=l.joints["thumb-tip"],m=p.position.distanceTo(v.position),h=.02,M=.005;l.inputState.pinching&&m>h+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=h-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Vr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sm=`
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

}`,ta=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wi({vertexShader:Mm,fragmentShader:Sm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var ia=class extends Ti{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",c=1,l=null,p=null,v=null,m=null,h=null,M=null,L=typeof XRWebGLBinding<"u",_=new ta,d={},R=t.getContextAttributes(),w=null,E=null,V=[],U=[],g=new je,A=null,oe=null,K=new ui;K.viewport=new yt;let I=new ui;I.viewport=new yt;let fe=[K,I],_e=new ea,Y=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ve){let Fe=V[ve];return Fe===void 0&&(Fe=new Hr,V[ve]=Fe),Fe.getTargetRaySpace()},this.getControllerGrip=function(ve){let Fe=V[ve];return Fe===void 0&&(Fe=new Hr,V[ve]=Fe),Fe.getGripSpace()},this.getHand=function(ve){let Fe=V[ve];return Fe===void 0&&(Fe=new Hr,V[ve]=Fe),Fe.getHandSpace()};function Me(ve){let Fe=U.indexOf(ve.inputSource);if(Fe===-1)return;let Ve=V[Fe];Ve!==void 0&&(Ve.update(ve.inputSource,ve.frame,l||s),Ve.dispatchEvent({type:ve.type,data:ve.inputSource}))}function he(){r.removeEventListener("select",Me),r.removeEventListener("selectstart",Me),r.removeEventListener("selectend",Me),r.removeEventListener("squeeze",Me),r.removeEventListener("squeezestart",Me),r.removeEventListener("squeezeend",Me),r.removeEventListener("end",he),r.removeEventListener("inputsourceschange",de);for(let ve=0;ve<V.length;ve++){let Fe=U[ve];Fe!==null&&(U[ve]=null,V[ve].disconnect(Fe))}Y=null,me=null,_.reset();for(let ve in d)delete d[ve];if(e.setRenderTarget(w),h=null,m=null,v=null,r=null,E=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(g.width,g.height,!1),oe!==null){let ve=oe.camera;ve.fov=oe.fov,ve.zoom=oe.zoom,ve.updateProjectionMatrix(),oe=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ve){o=ve,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ve){a=ve,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ve){l=ve},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return v===null&&L&&(v=new XRWebGLBinding(r,t)),v},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(ve){if(r=ve,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",Me),r.addEventListener("selectstart",Me),r.addEventListener("selectend",Me),r.addEventListener("squeeze",Me),r.addEventListener("squeezestart",Me),r.addEventListener("squeezeend",Me),r.addEventListener("end",he),r.addEventListener("inputsourceschange",de),R.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(g),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,et=null,Ne=null;R.depth&&(Ne=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=R.stencil?Ii:Li,et=R.stencil?ji:ai);let rt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:o};v=this.getBinding(),m=v.createProjectionLayer(rt),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new mi(m.textureWidth,m.textureHeight,{format:yi,type:Kt,depthTexture:new zi(m.textureWidth,m.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Ve={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,t,Ve),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new mi(h.framebufferWidth,h.framebufferHeight,{format:yi,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function de(ve){for(let Fe=0;Fe<ve.removed.length;Fe++){let Ve=ve.removed[Fe],et=U.indexOf(Ve);et>=0&&(U[et]=null,V[et].disconnect(Ve))}for(let Fe=0;Fe<ve.added.length;Fe++){let Ve=ve.added[Fe],et=U.indexOf(Ve);if(et===-1){for(let rt=0;rt<V.length;rt++)if(rt>=U.length){U.push(Ve),et=rt;break}else if(U[rt]===null){U[rt]=Ve,et=rt;break}if(et===-1)break}let Ne=V[et];Ne&&Ne.connect(Ve)}}function ge(ve,Fe){Fe===null?ve.matrixWorld.copy(ve.matrix):ve.matrixWorld.multiplyMatrices(Fe.matrixWorld,ve.matrix),ve.matrixWorldInverse.copy(ve.matrixWorld).invert()}this.updateCamera=function(ve){if(r===null)return;let Fe=ve.near,Ve=ve.far;_.texture!==null&&(_.depthNear>0&&(Fe=_.depthNear),_.depthFar>0&&(Ve=_.depthFar)),_e.near=I.near=K.near=Fe,_e.far=I.far=K.far=Ve,(Y!==_e.near||me!==_e.far)&&(r.updateRenderState({depthNear:_e.near,depthFar:_e.far}),Y=_e.near,me=_e.far),_e.layers.mask=ve.layers.mask|6,K.layers.mask=_e.layers.mask&-5,I.layers.mask=_e.layers.mask&-3;let et=ve.parent,Ne=_e.cameras;ge(_e,et);for(let rt=0;rt<Ne.length;rt++)ge(Ne[rt],et);_e.projectionMatrix.copy(K.projectionMatrix),_e.projectionMatrixInverse.copy(K.projectionMatrixInverse),oe===null&&ve.isPerspectiveCamera&&(oe={camera:ve,fov:ve.fov,zoom:ve.zoom}),Ee(ve,_e,et)};function Ee(ve,Fe,Ve){Ve===null?ve.matrix.copy(Fe.matrixWorld):(ve.matrix.copy(Ve.matrixWorld),ve.matrix.invert(),ve.matrix.multiply(Fe.matrixWorld)),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.updateMatrixWorld(!0),ve.projectionMatrix.copy(Fe.projectionMatrix),ve.projectionMatrixInverse.copy(Fe.projectionMatrixInverse),ve.isPerspectiveCamera&&(ve.fov=Do*2*Math.atan(1/ve.projectionMatrix.elements[5]),ve.zoom=1)}this.getCamera=function(){return _e},this.getFoveation=function(){if(!(m===null&&h===null))return c},this.setFoveation=function(ve){c=ve,m!==null&&(m.fixedFoveation=ve),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ve)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(_e)},this.getCameraTexture=function(ve){return d[ve]};let Te=null;function We(ve,Fe){if(p=Fe.getViewerPose(l||s),M=Fe,p!==null){let Ve=p.views;h!==null&&(e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E));let et=!1;Ve.length!==_e.cameras.length&&(_e.cameras.length=0,et=!0);for(let Oe=0;Oe<Ve.length;Oe++){let Je=Ve[Oe],Mt=null;if(h!==null)Mt=h.getViewport(Je);else{let Nt=v.getViewSubImage(m,Je);Mt=Nt.viewport,Oe===0&&(e.setRenderTargetTextures(E,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(E))}let at=fe[Oe];at===void 0&&(at=new ui,at.layers.enable(Oe),at.viewport=new yt,fe[Oe]=at),at.matrix.fromArray(Je.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Je.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Oe===0&&(_e.matrix.copy(at.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale)),et===!0&&_e.cameras.push(at)}let Ne=r.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&L){v=i.getBinding();let Oe=v.getDepthInformation(Ve[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(Oe,r.renderState)}if(Ne&&Ne.includes("camera-access")&&L){e.state.unbindTexture(),v=i.getBinding();for(let Oe=0;Oe<Ve.length;Oe++){let Je=Ve[Oe].camera;if(Je){let Mt=d[Je];Mt||(Mt=new Vr,d[Je]=Mt);let at=v.getCameraImage(Je);Mt.sourceTexture=at}}}}for(let Ve=0;Ve<V.length;Ve++){let et=U[Ve],Ne=V[Ve];et!==null&&Ne!==void 0&&Ne.update(et,Fe,l||s)}Te&&Te(ve,Fe),Fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Fe}),M=null}let Ue=new Ws;Ue.setAnimationLoop(We),this.setAnimationLoop=function(ve){Te=ve},this.dispose=function(){}}};var ym=new vt,Xh=new tt;Xh.set(-1,0,0,0,1,0,0,0,1);function qh(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,ks(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,R,w,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(_,d):d.isMeshLambertMaterial?(o(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(_,d),v(_,d)):d.isMeshPhongMaterial?(o(_,d),p(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(_,d),m(_,d),d.isMeshPhysicalMaterial&&h(_,d,E)):d.isMeshMatcapMaterial?(o(_,d),M(_,d)):d.isMeshDepthMaterial?o(_,d):d.isMeshDistanceMaterial?(o(_,d),L(_,d)):d.isMeshNormalMaterial?o(_,d):d.isLineBasicMaterial?(s(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?c(_,d,R,w):d.isSpriteMaterial?l(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Lt&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Lt&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);let R=e.get(d),w=R.envMap,E=R.envMapRotation;w&&(_.envMap.value=w,_.envMapRotation.value.setFromMatrix4(ym.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Xh),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function s(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function c(_,d,R,w){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*R,_.scale.value=w*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function l(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function p(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function v(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function m(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function h(_,d,R){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Lt&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,d){d.matcap&&(_.matcap.value=d.matcap)}function L(_,d){let R=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Yh(n,e,t,i){let r={},o={};function s(R,w){let E=w.program;i.uniformBlockBinding(R,E,r[R.id])}function a(R,w){let E=r[R.id];E===void 0&&(M(R),E=c(R),r[R.id]=E,R.addEventListener("dispose",_));let V=w.program;i.updateUBOMapping(R,V);let U=e.render.frame;o[R.id]!==U&&(l(R),o[R.id]=U)}function c(R){let w=n.createBuffer(),E=R.__size,V=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,V),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(R){let w=r[R.id],E=R.uniforms,V=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let U=0,g=E.length;U<g;U++){let A=E[U];if(Array.isArray(A))for(let oe=0,K=A.length;oe<K;oe++)p(A[oe],U,oe,V);else p(A,U,0,V)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(R,w,E,V){if(m(R,w,E,V)===!0){let U=R.__offset,g=R.value;if(Array.isArray(g)){let A=0;for(let oe=0;oe<g.length;oe++){let K=g[oe],I=L(K,!0);v(K,R.__data,A),A+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else v(g,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}function v(R,w,E){typeof R=="number"||typeof R=="boolean"?w[E]=R:R.isMatrix3?(w[E]=R.elements[0],w[E+1]=R.elements[1],w[E+2]=R.elements[2],w[E+3]=0,w[E+4]=R.elements[3],w[E+5]=R.elements[4],w[E+6]=R.elements[5],w[E+7]=0,w[E+8]=R.elements[6],w[E+9]=R.elements[7],w[E+10]=R.elements[8],w[E+11]=0):ArrayBuffer.isView(R)?w.set(R.subarray(0,w.length-E),E):R.toArray(w,E)}function m(R,w,E,V){let U=R.value,g=w+"_"+E;if(Array.isArray(U)){V[g]===void 0&&(V[g]=[]);let A=V[g],oe=!1;for(let K=0;K<U.length;K++)h(U[K],A,K)===!0&&(oe=!0);return oe}return h(U,V,g)}function h(R,w,E){if(w[E]===void 0)return typeof R=="number"||typeof R=="boolean"?w[E]=R:ArrayBuffer.isView(R)?w[E]=R.slice():w[E]=R.clone(),!0;{let V=w[E];if(typeof R=="number"||typeof R=="boolean"){if(V!==R)return w[E]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(V.equals(R)===!1)return V.copy(R),!0}}return!1}function M(R){let w=R.uniforms,E=0,V=16;for(let g=0,A=w.length;g<A;g++){let oe=Array.isArray(w[g])?w[g]:[w[g]];for(let K=0,I=oe.length;K<I;K++){let fe=oe[K],_e=Array.isArray(fe.value)?fe.value:[fe.value],Y=Array.isArray(w[g])||Array.isArray(fe.value),me=E;for(let he=0,de=_e.length;he<de;he++){let ge=_e[he],Ee=L(ge,Y),Te=E%V,We=Te%Ee.boundary,Ue=Te+We;E+=We,Ue!==0&&V-Ue<Ee.storage&&(E+=V-Ue),he===0&&(me=E),E+=Ee.storage}let Me=fe.type==="int"?Int32Array:fe.type==="uint"?Uint32Array:Float32Array;fe.__data=new Me((E-me)/Float32Array.BYTES_PER_ELEMENT),fe.__offset=me}}let U=E%V;return U>0&&(E+=V-U),R.__size=E,R.__cache={},this}function L(R,w){let E={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(E.boundary=4,E.storage=4):R.isVector2?(E.boundary=8,E.storage=8):R.isVector3||R.isColor?(E.boundary=16,E.storage=12):R.isVector4?(E.boundary=16,E.storage=16):R.isMatrix3?(E.boundary=16,E.storage=48):R.isMatrix4?(E.boundary=16,E.storage=64):R.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(E.boundary=16,E.storage=R.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",R),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function _(R){let w=R.target;w.removeEventListener("dispose",_),n.deleteBuffer(r[w.id]),delete r[w.id],delete o[w.id]}function d(){for(let R in r)n.deleteBuffer(r[R]);r={},o={}}return{bind:s,update:a,dispose:d}}var Em=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function Kh(){return dn===null&&(dn=new er(Em,16,16,Ni,li),dn.name="DFG_LUT",dn.minFilter=kt,dn.magFilter=kt,dn.wrapS=Pi,dn.wrapT=Pi,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var Vo=class{constructor(e={}){let{canvas:t=Ll(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Kt}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=s;let L=h,_=new Set([ur,fr,cr]),d=new Set([Kt,ai,gn,ji,ar,lr]),R=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},V=null,U=null,g=[],A=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let K=this,I=!1,fe=null,_e=null,Y=null,me=null;this._outputColorSpace=ii;let Me=0,he=0,de=null,ge=-1,Ee=null,Te=new yt,We=new yt,Ue=null,ve=new qe(0),Fe=0,Ve=t.width,et=t.height,Ne=1,rt=null,it=null,Oe=new yt(0,0,Ve,et),Je=new yt(0,0,Ve,et),Mt=!1,at=new on,Nt=new Vs,Ct=!1,Yt=!1,Tt=new vt,Ai=new re,zt=new yt,gi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_i=!1;function xi(){return de===null?Ne:1}let Z=i;function vi(S,H){return t.getContext(S,H)}let D,u,T,z,O,F,x,f,C,Q,X,j,$,B,k,se,y,P,W,te,ee,ce,ye;try{let S={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),Z===null){let H="webgl2";if(Z=vi(H,S),Z===null)throw vi(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(S){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),gt("WebGLRenderer: "+S.message),S}function Ae(){D=new rh(Z),D.init(),ee=new Wh(Z,D),u=new th(Z,D,e,ee),T=new Hh(Z,D),u.reversedDepthBuffer&&m&&T.buffers.depth.setReversed(!0),_e=Z.createFramebuffer(),Y=Z.createFramebuffer(),me=Z.createFramebuffer(),z=new ah(Z),O=new Lh,F=new Vh(Z,D,T,O,u,ee,z),x=new nh(K),f=new Ju(Z),ce=new ju(Z,f),C=new oh(Z,f,z,ce),Q=new ch(Z,C,f,ce,z),P=new lh(Z,u,F),k=new ih(O),X=new Ph(K,x,D,u,ce,k),j=new qh(K,O),$=new Nh,B=new Oh(D),y=new $u(K,x,T,Q,M,c),se=new kh(K,Q,u),ye=new Yh(Z,z,u,T),W=new eh(Z,D,z),te=new sh(Z,D,z),z.programs=X.programs,K.capabilities=u,K.extensions=D,K.properties=O,K.renderLists=$,K.shadowMap=se,K.state=T,K.info=z}L!==Kt&&(oe=new fh(L,t.width,t.height,a,r,o));let ne=new ia(K,Z);this.xr=ne,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let S=D.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=D.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(S){S!==void 0&&(Ne=S,this.setSize(Ve,et,!1))},this.getSize=function(S){return S.set(Ve,et)},this.setSize=function(S,H,le=!0){if(ne.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=S,et=H,t.width=Math.floor(S*Ne),t.height=Math.floor(H*Ne),le===!0&&(t.style.width=S+"px",t.style.height=H+"px"),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(Ve*Ne,et*Ne).floor()},this.setDrawingBufferSize=function(S,H,le){Ve=S,et=H,Ne=le,t.width=Math.floor(S*le),t.height=Math.floor(H*le),this.setViewport(0,0,S,H)},this.setEffects=function(S){if(L===Kt){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let H=0;H<S.length;H++)if(S[H].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}oe.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Te)},this.getViewport=function(S){return S.copy(Oe)},this.setViewport=function(S,H,le,ie){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,H,le,ie),T.viewport(Te.copy(Oe).multiplyScalar(xi()).round())},this.getScissor=function(S){return S.copy(Je)},this.setScissor=function(S,H,le,ie){S.isVector4?Je.set(S.x,S.y,S.z,S.w):Je.set(S,H,le,ie),T.scissor(We.copy(Je).multiplyScalar(xi()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){T.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(y.getClearColor())},this.setClearColor=function(){y.setClearColor(...arguments)},this.getClearAlpha=function(){return y.getClearAlpha()},this.setClearAlpha=function(){y.setClearAlpha(...arguments)},this.clear=function(S=!0,H=!0,le=!0){let ie=0;if(S){let ae=!1;if(de!==null){let Le=de.texture.format;ae=_.has(Le)}if(ae){let Le=de.texture.type,Ge=d.has(Le),Pe=y.getClearColor(),Ie=y.getClearAlpha(),ze=Pe.r,lt=Pe.g,b=Pe.b;Ge?(R[0]=ze,R[1]=lt,R[2]=b,R[3]=Ie,Z.clearBufferuiv(Z.COLOR,0,R)):(w[0]=ze,w[1]=lt,w[2]=b,w[3]=Ie,Z.clearBufferiv(Z.COLOR,0,w))}else ie|=Z.COLOR_BUFFER_BIT}H&&(ie|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ie|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),fe=S},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),y.dispose(),$.dispose(),B.dispose(),F.dispose(),O.dispose(),x.dispose(),Q.dispose(),C.dispose(),ce.dispose(),ye.dispose(),X.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",ei),ne.removeEventListener("sessionend",si),Wt.stop()};function be(S){S.preventDefault(),ma("WebGLRenderer: Context Lost."),I=!0}function Ce(){ma("WebGLRenderer: Context Restored."),I=!1;let S=z.autoReset,H=se.enabled,le=se.autoUpdate,ie=se.needsUpdate,ae=se.type;Ae(),z.autoReset=S,se.enabled=H,se.autoUpdate=le,se.needsUpdate=ie,se.type=ae}function xe(S){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xe(S){let H=S.target;H.removeEventListener("dispose",Xe),Ke(H)}function Ke(S){ot(S),O.remove(S)}function ot(S){let H=O.get(S).programs;H!==void 0&&(H.forEach(function(le){X.releaseProgram(le)}),S.isShaderMaterial&&X.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,le,ie,ae,Le){H===null&&(H=gi);let Ge=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Pe=Qt(S,H,le,ie,ae);T.setMaterial(ie,Ge);let Ie=le.index,ze=1;if(ie.wireframe===!0){if(Ie=C.getWireframeAttribute(le),Ie===void 0)return;ze=2}let lt=le.drawRange,b=le.attributes.position,N=lt.start*ze,G=(lt.start+lt.count)*ze;Le!==null&&(N=Math.max(N,Le.start*ze),G=Math.min(G,(Le.start+Le.count)*ze)),Ie!==null?(N=Math.max(N,0),G=Math.min(G,Ie.count)):b!=null&&(N=Math.max(N,0),G=Math.min(G,b.count));let q=G-N;if(q<0||q===1/0)return;ce.setup(ae,ie,Pe,le,Ie);let J,ue=W;if(Ie!==null&&(J=f.get(Ie),ue=te,ue.setIndex(J)),ae.isMesh)ie.wireframe===!0?(T.setLineWidth(ie.wireframeLinewidth*xi()),ue.setMode(Z.LINES)):ue.setMode(Z.TRIANGLES);else if(ae.isLine){let Se=ie.linewidth;Se===void 0&&(Se=1),T.setLineWidth(Se*xi()),ae.isLineSegments?ue.setMode(Z.LINES):ae.isLineLoop?ue.setMode(Z.LINE_LOOP):ue.setMode(Z.LINE_STRIP)}else ae.isPoints?ue.setMode(Z.POINTS):ae.isSprite&&ue.setMode(Z.TRIANGLES);if(ae.isBatchedMesh)if(D.get("WEBGL_multi_draw"))ue.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Se=ae._multiDrawStarts,pe=ae._multiDrawCounts,He=ae._multiDrawCount,Re=Ie?f.get(Ie).bytesPerElement:1,De=O.get(ie).currentProgram.getUniforms();for(let ct=0;ct<He;ct++)De.setValue(Z,"_gl_DrawID",ct),ue.render(Se[ct]/Re,pe[ct])}else if(ae.isInstancedMesh)ue.renderInstances(N,q,ae.count);else if(le.isInstancedBufferGeometry){let Se=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,pe=Math.min(le.instanceCount,Se);ue.renderInstances(N,q,pe)}else ue.render(N,q)};function jt(S,H,le,ie){fe!==null&&S.isNodeMaterial&&fe.setObject(ie,S),Ct===!0&&k.setState(S,le,!1),S.transparent===!0&&S.side===ti&&S.forceSinglePass===!1?(S.side=Lt,S.needsUpdate=!0,Ye(S,H,ie),S.side=Gi,S.needsUpdate=!0,Ye(S,H,ie),S.side=ti):Ye(S,H,ie)}this.compile=function(S,H,le=null){le===null&&(le=S),fe!==null&&fe.renderStart(S,H,le),U=B.get(le),U.init(H),A.push(U),le.traverseVisible(function(ae){ae.isLight&&ae.layers.test(H.layers)&&(U.pushLight(ae),ae.castShadow&&U.pushShadow(ae))}),S!==le&&S.traverseVisible(function(ae){ae.isLight&&ae.layers.test(H.layers)&&(U.pushLight(ae),ae.castShadow&&U.pushShadow(ae))}),U.setupLights(),fe!==null&&fe.updateLights(U.state.lightsArray),Yt=this.localClippingEnabled,Ct=k.init(this.clippingPlanes,Yt),Ct===!0&&k.setGlobalState(this.clippingPlanes,H),fe!==null&&se.render(U.state.shadowsArray,le,H);let ie=new Set;return S.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Le=ae.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){let Pe=Le[Ge];jt(Pe,le,H,ae),ie.add(Pe)}else jt(Le,le,H,ae),ie.add(Le)}),U=A.pop(),fe!==null&&fe.renderEnd(),ie},this.compileAsync=function(S,H,le=null){let ie=this.compile(S,H,le);return new Promise(ae=>{function Le(){if(ie.forEach(function(Ge){let Ie=O.get(Ge).currentProgram;(Ie===void 0||Ie.isReady())&&ie.delete(Ge)}),ie.size===0){ae(S);return}setTimeout(Le,10)}D.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Mi=null;function Et(S){Mi&&Mi(S)}function ei(){Wt.stop()}function si(){Wt.start()}let Wt=new Ws;Wt.setAnimationLoop(Et),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(S){Mi=S,ne.setAnimationLoop(S),S===null?Wt.stop():Wt.start()},ne.addEventListener("sessionstart",ei),ne.addEventListener("sessionend",si),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;fe!==null&&fe.renderStart(S,H);let le=ne.enabled===!0&&ne.isPresenting===!0,ie=oe!==null&&(de===null||le)&&oe.begin(K,de);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(H),H=ne.getCamera()),S.isScene===!0&&S.onBeforeRender(K,S,H,de),U=B.get(S,A.length),U.init(H),U.state.textureUnits=F.getTextureUnits(),A.push(U),Tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Nt.setFromArrayCamera(H):at.setFromProjectionMatrix(Tt,pi,H.reversedDepth),Yt=this.localClippingEnabled,Ct=k.init(this.clippingPlanes,Yt),V=$.get(S,g.length),V.init(),g.push(V),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ge=K.xr.getDepthSensingMesh();Ge!==null&&Rt(Ge,H,-1/0,K.sortObjects)}Rt(S,H,0,K.sortObjects),V.finish(),fe!==null&&fe.updateLights(U.state.lightsArray),K.sortObjects===!0&&V.sort(rt,it),_i=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,_i&&y.addToRenderList(V,S),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&k.beginShadows();let ae=U.state.shadowsArray;if(se.render(ae,S,H),Ct===!0&&k.endShadows(),(ie&&oe.hasRenderPass())===!1){let Ge=V.opaque,Pe=V.transmissive;if(U.setupLights(),H.isArrayCamera){let Ie=H.cameras;if(Pe.length>0)for(let ze=0,lt=Ie.length;ze<lt;ze++){let b=Ie[ze];we(Ge,Pe,S,b)}_i&&y.render(S);for(let ze=0,lt=Ie.length;ze<lt;ze++){let b=Ie[ze];Jt(V,S,b,b.viewport)}}else Pe.length>0&&we(Ge,Pe,S,H),_i&&y.render(S),Jt(V,S,H)}de!==null&&he===0&&(F.updateMultisampleRenderTarget(de),F.updateRenderTargetMipmap(de)),ie&&oe.end(K),S.isScene===!0&&S.onAfterRender(K,S,H),ce.resetDefaultState(),ge=-1,Ee=null,A.pop(),A.length>0?(U=A[A.length-1],F.setTextureUnits(U.state.textureUnits),Ct===!0&&k.setGlobalState(K.clippingPlanes,U.state.camera)):U=null,g.pop(),g.length>0?V=g[g.length-1]:V=null,fe!==null&&fe.renderEnd()};function Rt(S,H,le,ie){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)le=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)U.pushLight(S),S.castShadow&&U.pushShadow(S);else if(S.isSprite){let Ge=H.isArrayCamera?Nt:at;if(!S.frustumCulled||S.intersectsFrustum(Ge)){ie&&zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);let Pe=Q.update(S),Ie=S.material;Ie.visible&&V.push(S,Pe,Ie,le,zt.z,null,H)}}else if(S.isMesh||S.isLine||S.isPoints){let Ge=H.isArrayCamera?Nt:at;if(!S.frustumCulled||S.intersectsFrustum(Ge)){let Pe=Q.update(S),Ie=S.material;if(ie&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),zt.copy(S.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),zt.copy(Pe.boundingSphere.center)),zt.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ie)){let ze=Pe.groups;for(let lt=0,b=ze.length;lt<b;lt++){let N=ze[lt],G=Ie[N.materialIndex];G&&G.visible&&V.push(S,Pe,G,le,zt.z,N,H)}}else Ie.visible&&V.push(S,Pe,Ie,le,zt.z,null,H)}}}let Le=S.children;for(let Ge=0,Pe=Le.length;Ge<Pe;Ge++)Rt(Le[Ge],H,le,ie)}function Jt(S,H,le,ie){let{opaque:ae,transmissive:Le,transparent:Ge}=S;U.setupLightsView(le),Ct===!0&&k.setGlobalState(K.clippingPlanes,le),ie&&T.viewport(Te.copy(ie)),ae.length>0&&ke(ae,H,le),Le.length>0&&ke(Le,H,le),Ge.length>0&&ke(Ge,H,le),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function we(S,H,le,ie){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[ie.id]===void 0){let N=D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[ie.id]=new mi(1,1,{generateMipmaps:!0,type:N?li:Kt,minFilter:Si,samples:Math.max(4,u.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Le=U.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||Te;Le.setSize(Ge.z*K.transmissionResolutionScale,Ge.w*K.transmissionResolutionScale);let Pe=K.getRenderTarget(),Ie=K.getActiveCubeFace(),ze=K.getActiveMipmapLevel();K.setRenderTarget(Le),K.getClearColor(ve),Fe=K.getClearAlpha(),Fe<1&&K.setClearColor(16777215,.5),K.clear(),_i&&y.render(le);let lt=K.toneMapping;K.toneMapping=Di;let b=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),U.setupLightsView(ie),Ct===!0&&k.setGlobalState(K.clippingPlanes,ie),ke(S,le,ie),F.updateMultisampleRenderTarget(Le),F.updateRenderTargetMipmap(Le),D.has("WEBGL_multisampled_render_to_texture")===!1){let N=!1;for(let G=0,q=H.length;G<q;G++){let J=H[G],{object:ue,geometry:Se,material:pe,group:He}=J;if(pe.side===ti&&ue.layers.test(ie.layers)){let Re=pe.side;pe.side=Lt,pe.needsUpdate=!0,st(ue,le,ie,Se,pe,He),pe.side=Re,pe.needsUpdate=!0,N=!0}}N===!0&&(F.updateMultisampleRenderTarget(Le),F.updateRenderTargetMipmap(Le))}K.setRenderTarget(Pe,Ie,ze),K.setClearColor(ve,Fe),b!==void 0&&(ie.viewport=b),K.toneMapping=lt}function ke(S,H,le){let ie=H.isScene===!0?H.overrideMaterial:null;for(let ae=0,Le=S.length;ae<Le;ae++){let Ge=S[ae],{object:Pe,geometry:Ie,group:ze}=Ge,lt=Ge.material;lt.allowOverride===!0&&ie!==null&&(lt=ie),Pe.layers.test(le.layers)&&st(Pe,H,le,Ie,lt,ze)}}function st(S,H,le,ie,ae,Le){fe!==null&&ae.isNodeMaterial&&fe.setObject(S,ae),S.onBeforeRender(K,H,le,ie,ae,Le),S.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),ae.onBeforeRender(K,H,le,ie,S,Le),ae.transparent===!0&&ae.side===ti&&ae.forceSinglePass===!1?(ae.side=Lt,ae.needsUpdate=!0,K.renderBufferDirect(le,H,ie,ae,S,Le),ae.side=Gi,ae.needsUpdate=!0,K.renderBufferDirect(le,H,ie,ae,S,Le),ae.side=ti):K.renderBufferDirect(le,H,ie,ae,S,Le),S.onAfterRender(K,H,le,ie,ae,Le)}function Qe(S){let H=0;for(let le of S)le.texture!==null&&H++;return H}function Ye(S,H,le){H.isScene!==!0&&(H=gi);let ie=O.get(S),ae=U.state.lights,Le=U.state.shadowsArray,Ge=ae.state.version,Pe=X.getParameters(S,ae.state,Le,H,le,U.state.lightProbeGridArray),Ie=X.getProgramCacheKey(Pe),ze=ie.programs;ie.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?H.environment:null,ie.fog=H.fog;let lt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;ie.envMap=x.get(S.envMap||ie.environment,lt),ie.envMapRotation=ie.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",Xe),ze=new Map,ie.programs=ze,ie.programVariants=new Map);let b=ze.get(Ie);if(b!==void 0){if(ie.currentProgram===b&&ie.lightsStateVersion===Ge)return Dt(S,Pe),b}else Pe.uniforms=X.getUniforms(S),fe!==null&&S.isNodeMaterial&&fe.build(S,le,Pe),S.onBeforeCompile(Pe,K),b=X.acquireProgram(Pe,Ie),ze.set(Ie,b),ie.uniforms=Pe.uniforms;let N=ie.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(N.clippingPlanes=k.uniform),Dt(S,Pe),ie.needsLights=Pt(S),ie.lightsStateVersion=Ge,ie.needsLights&&(N.ambientLightColor.value=ae.state.ambient,N.lightProbe.value=ae.state.probe,N.sunLights.value=ae.state.sun,N.sunLightShadows.value=ae.state.sunShadow,N.directionalLights.value=ae.state.directional,N.directionalLightShadows.value=ae.state.directionalShadow,N.spotLights.value=ae.state.spot,N.spotLightShadows.value=ae.state.spotShadow,N.rectAreaLights.value=ae.state.rectArea,N.ltc_1.value=ae.state.rectAreaLTC1,N.ltc_2.value=ae.state.rectAreaLTC2,N.pointLights.value=ae.state.point,N.pointLightShadows.value=ae.state.pointShadow,N.hemisphereLights.value=ae.state.hemi,N.sunShadowMatrix.value=ae.state.sunShadowMatrix,N.sunShadowCascade.value=ae.state.sunShadowCascade,N.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,N.spotLightMatrix.value=ae.state.spotLightMatrix,N.spotLightMap.value=ae.state.spotLightMap,N.pointShadowMatrix.value=ae.state.pointShadowMatrix),ie.numLightProbeGrids=Qe(U.state.lightProbeGridArray),ie.currentProgram=b,ie.uniformsList=null,b}function At(S,H,le,ie,ae){let Le=O.get(S),Ge=Le.currentProgram.id+","+ie+","+ae,Pe=Le.programVariants.get(Ge);return Pe===void 0?(Pe=Ye(S,H,le),Le.programVariants.set(Ge,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=ie,Le.toneMapping=ae),Pe}function ut(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=Hn.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function Dt(S,H){let le=O.get(S);le.outputColorSpace=H.outputColorSpace,le.batching=H.batching,le.batchingColor=H.batchingColor,le.instancing=H.instancing,le.instancingColor=H.instancingColor,le.instancingMorph=H.instancingMorph,le.skinning=H.skinning,le.morphTargets=H.morphTargets,le.morphNormals=H.morphNormals,le.morphColors=H.morphColors,le.morphTargetsCount=H.morphTargetsCount,le.numClippingPlanes=H.numClippingPlanes,le.numIntersection=H.numClipIntersection,le.vertexAlphas=H.vertexAlphas,le.vertexTangents=H.vertexTangents,le.toneMapping=H.toneMapping}function Qt(S,H,le,ie,ae){H.isScene!==!0&&(H=gi),F.resetTextureUnits();let Le=H.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?H.environment:null,Pe=de===null?K.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:dt.workingColorSpace,Ie=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,ze=x.get(ie.envMap||Ge,Ie),lt=ie.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,b=!!le.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),N=!!le.morphAttributes.position,G=!!le.morphAttributes.normal,q=!!le.morphAttributes.color,J=Di;ie.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(J=K.toneMapping);let ue=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Se=ue!==void 0?ue.length:0,pe=O.get(ie),He=U.state.lights;if(Ct===!0&&(Yt===!0||S!==Ee)){let Ze=S===Ee&&ie.id===ge;k.setState(ie,S,Ze)}let Re=!1,De=!1;ie.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==He.state.version||ae.isBatchedMesh&&pe.batching===!1||!ae.isBatchedMesh&&pe.batching===!0||ae.isBatchedMesh&&pe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&pe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&pe.instancing===!1||!ae.isInstancedMesh&&pe.instancing===!0||ae.isSkinnedMesh&&pe.skinning===!1||!ae.isSkinnedMesh&&pe.skinning===!0||ae.isInstancedMesh&&pe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&pe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&pe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&pe.instancingMorph===!1&&ae.morphTexture!==null||pe.envMap!==ze||ie.fog===!0&&pe.fog!==Le||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==k.numPlanes||pe.numIntersection!==k.numIntersection)||pe.vertexAlphas!==lt||pe.vertexTangents!==b||pe.morphTargets!==N||pe.morphNormals!==G||pe.morphColors!==q||pe.morphTargetsCount!==Se||pe.numLightProbeGrids!==Qe(U.state.lightProbeGridArray)?Re=!0:(pe.outputColorSpace!==Pe||pe.toneMapping!==J)&&(De=!0):(Re=!0,pe.__version=ie.version);let ct=pe.currentProgram;(Re===!0||De===!0)&&(ct=De===!0?At(ie,H,ae,Pe,J):Ye(ie,H,ae),fe&&ie.isNodeMaterial&&fe.onUpdateProgram(ie,ct,pe));let nt=!1,bt=!1,St=!1,ht=ct.getUniforms(),Ft=pe.uniforms;if(T.useProgram(ct.program)&&(nt=!0,bt=!0,St=!0),ie.id!==ge&&(ge=ie.id,bt=!0),nt||Ee!==S){T.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ht.setValue(Z,"projectionMatrix",S.projectionMatrix),ht.setValue(Z,"viewMatrix",S.matrixWorldInverse);let ft=ht.map.cameraPosition;ft!==void 0&&ft.setValue(Z,Ai.setFromMatrixPosition(S.matrixWorld)),u.logarithmicDepthBuffer&&ht.setValue(Z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&ht.setValue(Z,"isOrthographic",S.isOrthographicCamera===!0),Ee!==S&&(Ee=S,bt=!0,St=!0)}if(pe.needsLights&&(He.state.sunShadowMap.length>0&&ht.setValue(Z,"sunShadowMap",He.state.sunShadowMap,F),He.state.directionalShadowMap.length>0&&ht.setValue(Z,"directionalShadowMap",He.state.directionalShadowMap,F),He.state.spotShadowMap.length>0&&ht.setValue(Z,"spotShadowMap",He.state.spotShadowMap,F),He.state.pointShadowMap.length>0&&ht.setValue(Z,"pointShadowMap",He.state.pointShadowMap,F)),ae.isSkinnedMesh){ht.setOptional(Z,ae,"bindMatrix"),ht.setOptional(Z,ae,"bindMatrixInverse");let Ze=ae.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ht.setValue(Z,"boneTexture",Ze.boneTexture,F))}ae.isBatchedMesh&&(ht.setOptional(Z,ae,"batchingTexture"),ht.setValue(Z,"batchingTexture",ae._matricesTexture,F),ht.setOptional(Z,ae,"batchingIdTexture"),ht.setValue(Z,"batchingIdTexture",ae._indirectTexture,F),ht.setOptional(Z,ae,"batchingColorTexture"),ae._colorsTexture!==null&&ht.setValue(Z,"batchingColorTexture",ae._colorsTexture,F));let Xt=le.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&P.update(ae,le,ct),(bt||pe.receiveShadow!==ae.receiveShadow)&&(pe.receiveShadow=ae.receiveShadow,ht.setValue(Z,"receiveShadow",ae.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&H.environment!==null&&(Ft.envMapIntensity.value=H.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Kh()),bt){if(ht.setValue(Z,"toneMappingExposure",K.toneMappingExposure),pe.needsLights&&Gt(Ft,St),Le&&ie.fog===!0&&j.refreshFogUniforms(Ft,Le),j.refreshMaterialUniforms(Ft,ie,Ne,et,U.state.transmissionRenderTarget[S.id]),pe.needsLights&&pe.numLightProbeGrids>0){let Ze=E,ft=0;for(let wt of U.state.lightProbeGridArray)wt.texture!==null&&(Ze.textures[ft]=wt.texture,Ze.min[ft]=wt.boundingBox.min,Ze.max[ft]=wt.boundingBox.max,Ze.resolution[ft]=wt.resolution,ft++);for(let wt in Ze)Ze[wt].length=ft;Ft.probesSH.value=Ze.textures,Ft.probesMin.value=Ze.min,Ft.probesMax.value=Ze.max,Ft.probesResolution.value=Ze.resolution}Hn.upload(Z,ut(pe),Ft,F)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Hn.upload(Z,ut(pe),Ft,F),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&ht.setValue(Z,"center",ae.center),ht.setValue(Z,"modelViewMatrix",ae.modelViewMatrix),ht.setValue(Z,"normalMatrix",ae.normalMatrix),ht.setValue(Z,"modelMatrix",ae.matrixWorld),ie.uniformsGroups!==void 0){let Ze=ie.uniformsGroups;for(let ft=0,wt=Ze.length;ft<wt;ft++){let $i=Ze[ft];ye.update($i,ct),ye.bind($i,ct)}}return ct}function Gt(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.sunLights.needsUpdate=H,S.sunLightShadows.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function Pt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Me},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(S,H,le){let ie=O.get(S);ie.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),O.get(S.texture).__webglTexture=H,O.get(S.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:le,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,H){let le=O.get(S);le.__webglFramebuffer=H,le.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,le=0){de=S,Me=H,he=le;let ie=null,ae=!1,Le=!1;if(S){let Pe=O.get(S);if(Pe.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(Z.FRAMEBUFFER,Pe.__webglFramebuffer),Te.copy(S.viewport),We.copy(S.scissor),Ue=S.scissorTest,T.viewport(Te),T.scissor(We),T.setScissorTest(Ue),ge=-1;return}else if(Pe.__webglFramebuffer===void 0)F.setupRenderTarget(S);else if(Pe.__hasExternalTextures)F.rebindTextures(S,O.get(S.texture).__webglTexture,O.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let lt=S.depthTexture;if(Pe.__boundDepthTexture!==lt){if(lt!==null&&O.has(lt)&&(S.width!==lt.image.width||S.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(S)}}let Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Le=!0);let ze=O.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?ie=ze[H][le]:ie=ze[H],ae=!0):S.samples>0&&F.useMultisampledRTT(S)===!1?ie=O.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?ie=ze[le]:ie=ze,Te.copy(S.viewport),We.copy(S.scissor),Ue=S.scissorTest}else Te.copy(Oe).multiplyScalar(Ne).floor(),We.copy(Je).multiplyScalar(Ne).floor(),Ue=Mt;if(le!==0&&(ie=_e),T.bindFramebuffer(Z.FRAMEBUFFER,ie)&&T.drawBuffers(S,ie),T.viewport(Te),T.scissor(We),T.setScissorTest(Ue),ae){let Pe=O.get(S.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,le)}else if(Le){let Pe=H;for(let Ie=0;Ie<S.textures.length;Ie++){let ze=O.get(S.textures[Ie]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ie,ze.__webglTexture,le,Pe)}}else if(S!==null&&le!==0){let Pe=O.get(S.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Pe.__webglTexture,le)}ge=-1};function Ut(S){let H=O.get(S);return(H.__readFormat!==S.format||H.__readType!==S.type)&&(H.__readFormat=S.format,H.__readType=S.type,H.__formatReadable=u.textureFormatReadable(S.format),H.__typeReadable=u.textureTypeReadable(S.type)),H}this.readRenderTargetPixels=function(S,H,le,ie,ae,Le,Ge,Pe=0){if(!(S&&S.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=O.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ie=Ie[Ge],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){T.bindFramebuffer(Z.FRAMEBUFFER,Ie);try{let ze=S.textures[Pe],lt=ze.format,b=ze.type;S.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Pe);let N=Ut(ze);if(N.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(N.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-ie&&le>=0&&le<=S.height-ae&&Z.readPixels(H,le,ie,ae,ee.convert(lt),ee.convert(b),Le)}finally{let ze=de!==null?O.get(de).__webglFramebuffer:null;T.bindFramebuffer(Z.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,H,le,ie,ae,Le,Ge,Pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=O.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ie=Ie[Ge],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(H>=0&&H<=S.width-ie&&le>=0&&le<=S.height-ae){T.bindFramebuffer(Z.FRAMEBUFFER,Ie);let ze=S.textures[Pe],lt=ze.format,b=ze.type;S.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Pe);let N=Ut(ze);if(N.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(N.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,G),Z.bufferData(Z.PIXEL_PACK_BUFFER,Le.byteLength,Z.STREAM_READ),Z.readPixels(H,le,ie,ae,ee.convert(lt),ee.convert(b),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let q=de!==null?O.get(de).__webglFramebuffer:null;T.bindFramebuffer(Z.FRAMEBUFFER,q);let J=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Il(Z,J,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,G),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Le),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(G),Z.deleteSync(J),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,H=null,le=0){let ie=Math.pow(2,-le),ae=Math.floor(S.image.width*ie),Le=Math.floor(S.image.height*ie),Ge=H!==null?H.x:0,Pe=H!==null?H.y:0;F.setTexture2D(S,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,le,0,0,Ge,Pe,ae,Le),T.unbindTexture()},this.copyTextureToTexture=function(S,H,le=null,ie=null,ae=0,Le=0){let Ge,Pe,Ie,ze,lt,b,N,G,q,J=S.isCompressedTexture?S.mipmaps[Le]:S.image;if(le!==null)Ge=le.max.x-le.min.x,Pe=le.max.y-le.min.y,Ie=le.isBox3?le.max.z-le.min.z:1,ze=le.min.x,lt=le.min.y,b=le.isBox3?le.min.z:0;else{let ht=Math.pow(2,-ae);Ge=Math.floor(J.width*ht),Pe=Math.floor(J.height*ht),S.isDataArrayTexture?Ie=J.depth:S.isData3DTexture?Ie=Math.floor(J.depth*ht):Ie=1,ze=0,lt=0,b=0}ie!==null?(N=ie.x,G=ie.y,q=ie.z):(N=0,G=0,q=0);let ue=ee.convert(H.format),Se=ee.convert(H.type),pe;H.isData3DTexture?(F.setTexture3D(H,0),pe=Z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(F.setTexture2DArray(H,0),pe=Z.TEXTURE_2D_ARRAY):(F.setTexture2D(H,0),pe=Z.TEXTURE_2D),T.activeTexture(Z.TEXTURE0),T.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(Z.UNPACK_ALIGNMENT,H.unpackAlignment);let He=T.getParameter(Z.UNPACK_ROW_LENGTH),Re=T.getParameter(Z.UNPACK_IMAGE_HEIGHT),De=T.getParameter(Z.UNPACK_SKIP_PIXELS),ct=T.getParameter(Z.UNPACK_SKIP_ROWS),nt=T.getParameter(Z.UNPACK_SKIP_IMAGES);T.pixelStorei(Z.UNPACK_ROW_LENGTH,J.width),T.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,J.height),T.pixelStorei(Z.UNPACK_SKIP_PIXELS,ze),T.pixelStorei(Z.UNPACK_SKIP_ROWS,lt),T.pixelStorei(Z.UNPACK_SKIP_IMAGES,b);let bt=S.isDataArrayTexture||S.isData3DTexture,St=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){let ht=O.get(S),Ft=O.get(H),Xt=O.get(ht.__renderTarget),Ze=O.get(Ft.__renderTarget);T.bindFramebuffer(Z.READ_FRAMEBUFFER,Xt.__webglFramebuffer),T.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let ft=0;ft<Ie;ft++)bt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,O.get(S).__webglTexture,ae,b+ft),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,O.get(H).__webglTexture,Le,q+ft)),Z.blitFramebuffer(ze,lt,ze+Ge,lt+Pe,N,G,N+Ge,G+Pe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);T.bindFramebuffer(Z.READ_FRAMEBUFFER,null),T.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ae!==0||S.isRenderTargetTexture||O.has(S)){let ht=O.get(S),Ft=O.get(H);T.bindFramebuffer(Z.READ_FRAMEBUFFER,Y),T.bindFramebuffer(Z.DRAW_FRAMEBUFFER,me);for(let Xt=0;Xt<Ie;Xt++)bt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ht.__webglTexture,ae,b+Xt):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ht.__webglTexture,ae),St?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ft.__webglTexture,Le,q+Xt):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ft.__webglTexture,Le),ae!==0?Z.blitFramebuffer(ze,lt,ze+Ge,lt+Pe,N,G,N+Ge,G+Pe,Z.COLOR_BUFFER_BIT,Z.NEAREST):St?Z.copyTexSubImage3D(pe,Le,N,G,q+Xt,ze,lt,Ge,Pe):Z.copyTexSubImage2D(pe,Le,N,G,ze,lt,Ge,Pe);T.bindFramebuffer(Z.READ_FRAMEBUFFER,null),T.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else St?S.isDataTexture||S.isData3DTexture?Z.texSubImage3D(pe,Le,N,G,q,Ge,Pe,Ie,ue,Se,J.data):H.isCompressedArrayTexture?Z.compressedTexSubImage3D(pe,Le,N,G,q,Ge,Pe,Ie,ue,J.data):Z.texSubImage3D(pe,Le,N,G,q,Ge,Pe,Ie,ue,Se,J):S.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Le,N,G,Ge,Pe,ue,Se,J.data):S.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Le,N,G,J.width,J.height,ue,J.data):Z.texSubImage2D(Z.TEXTURE_2D,Le,N,G,Ge,Pe,ue,Se,J);T.pixelStorei(Z.UNPACK_ROW_LENGTH,He),T.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Re),T.pixelStorei(Z.UNPACK_SKIP_PIXELS,De),T.pixelStorei(Z.UNPACK_SKIP_ROWS,ct),T.pixelStorei(Z.UNPACK_SKIP_IMAGES,nt),Le===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&Z.generateMipmap(pe),T.unbindTexture()},this.initRenderTarget=function(S){O.get(S).__webglFramebuffer===void 0&&F.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?F.setTextureCube(S,0):S.isData3DTexture?F.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?F.setTexture2DArray(S,0):F.setTexture2D(S,0),T.unbindTexture()},this.resetState=function(){Me=0,he=0,de=null,T.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Wr(){let n=Math.PI/180,e=(D,u,T)=>Math.min(T,Math.max(u,D)),t=(D,u,T)=>{let z=e((T-D)/(u-D),0,1);return z*z*(3-2*z)},i=2,r={head:.41,neck:.025,torso:.25,legs:.3},o=i*r.legs,s=i*r.torso,a=i*r.neck,c=i*r.head,l={p:2.6,bump:c*.07};l.b=(c-l.bump)/2,l.a=l.b*1.3,l.c=l.b*1.1;let p={rx:s*.58,ry:s*.54,rz:s*.5,k:.12,cy:s*.5,shX:s*.66,shY:s*.74},v={bezelW:.74,bezelH:.6,bezelExp:3.6,glassW:.65,glassH:.488,glassExp:4.2,cy:-.015},m=.124;class h{constructor(u=0,T=0){this.x=u,this.y=T}set(u,T){return this.x=u,this.y=T,this}copy(u){return this.x=u.x,this.y=u.y,this}clone(){return new h(this.x,this.y)}addScaledVector(u,T){return this.x+=u.x*T,this.y+=u.y*T,this}normalize(){let u=Math.sqrt(this.x*this.x+this.y*this.y)||1;return this.x*=1/u,this.y*=1/u,this}dot(u){return this.x*u.x+this.y*u.y}equals(u){return u.x===this.x&&u.y===this.y}}class M{constructor(u=0,T=0,z=0){this.x=u,this.y=T,this.z=z}set(u,T,z){return this.x=u,this.y=T,this.z=z,this}copy(u){return this.x=u.x,this.y=u.y,this.z=u.z,this}clone(){return new M(this.x,this.y,this.z)}add(u){return this.x+=u.x,this.y+=u.y,this.z+=u.z,this}sub(u){return this.x-=u.x,this.y-=u.y,this.z-=u.z,this}subScalar(u){return this.x-=u,this.y-=u,this.z-=u,this}multiplyScalar(u){return this.x*=u,this.y*=u,this.z*=u,this}divideScalar(u){return this.multiplyScalar(1/u)}addScaledVector(u,T){return this.x+=u.x*T,this.y+=u.y*T,this.z+=u.z*T,this}subVectors(u,T){return this.x=u.x-T.x,this.y=u.y-T.y,this.z=u.z-T.z,this}cross(u){return this.crossVectors(this,u)}crossVectors(u,T){let z=u.x,O=u.y,F=u.z,x=T.x,f=T.y,C=T.z;return this.x=O*C-F*f,this.y=F*x-z*C,this.z=z*f-O*x,this}dot(u){return this.x*u.x+this.y*u.y+this.z*u.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}distanceToSquared(u){let T=this.x-u.x,z=this.y-u.y,O=this.z-u.z;return T*T+z*z+O*O}distanceTo(u){return Math.sqrt(this.distanceToSquared(u))}normalize(){return this.divideScalar(this.length()||1)}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}angleTo(u){let T=Math.sqrt(this.lengthSq()*u.lengthSq());if(T===0)return Math.PI/2;let z=this.dot(u)/T;return Math.acos(e(z,-1,1))}fromArray(u,T=0){return this.x=u[T],this.y=u[T+1],this.z=u[T+2],this}applyQuaternion(u){let T=this.x,z=this.y,O=this.z,F=u._x,x=u._y,f=u._z,C=u._w,Q=2*(x*O-f*z),X=2*(f*T-F*O),j=2*(F*z-x*T);return this.x=T+C*Q+x*j-f*X,this.y=z+C*X+f*Q-F*j,this.z=O+C*j+F*X-x*Q,this}applyMatrix3(u){let T=this.x,z=this.y,O=this.z;return this.x=u[0]*T+u[3]*z+u[6]*O,this.y=u[1]*T+u[4]*z+u[7]*O,this.z=u[2]*T+u[5]*z+u[8]*O,this}applyNormalMatrix(u){return this.applyMatrix3(u).normalize()}applyMatrix4(u){let T=this.x,z=this.y,O=this.z,F=1/(u[3]*T+u[7]*z+u[11]*O+u[15]);return this.x=(u[0]*T+u[4]*z+u[8]*O+u[12])*F,this.y=(u[1]*T+u[5]*z+u[9]*O+u[13])*F,this.z=(u[2]*T+u[6]*z+u[10]*O+u[14])*F,this}}class L{constructor(u=0,T=0,z=0,O=1){this._x=u,this._y=T,this._z=z,this._w=O}setFromAxisAngle(u,T){let z=T/2,O=Math.sin(z);return this._x=u.x*O,this._y=u.y*O,this._z=u.z*O,this._w=Math.cos(z),this}setFromUnitVectors(u,T){let z=u.dot(T)+1;z<1e-8?(z=0,Math.abs(u.x)>Math.abs(u.z)?(this._x=-u.y,this._y=u.x,this._z=0,this._w=z):(this._x=0,this._y=-u.z,this._z=u.y,this._w=z)):(this._x=u.y*T.z-u.z*T.y,this._y=u.z*T.x-u.x*T.z,this._z=u.x*T.y-u.y*T.x,this._w=z);let O=Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w);return O===0?(this._x=0,this._y=0,this._z=0,this._w=1):(O=1/O,this._x*=O,this._y*=O,this._z*=O,this._w*=O),this}}function _(D){let u=0;for(let T=0;T<D.length;T++)if(D[T]>=65535){u=65535;break}return u>=65535?new Uint32Array(D):new Uint16Array(D)}function d(D){let u=D.position,T=u.length,z=1/0,O=1/0,F=1/0,x=-1/0,f=-1/0,C=-1/0;for(let B=0;B<T;B+=3){let k=u[B],se=u[B+1],y=u[B+2];k<z&&(z=k),se<O&&(O=se),y<F&&(F=y),k>x&&(x=k),se>f&&(f=se),y>C&&(C=y)}let Q=(z+x)*.5,X=(O+f)*.5,j=(F+C)*.5,$=0;for(let B=0;B<T;B+=3){let k=Q-u[B],se=X-u[B+1],y=j-u[B+2];$=Math.max($,k*k+se*se+y*y)}return D.bbox=new Float64Array([z,O,F,x,f,C]),D.bsphere=new Float64Array([Q,X,j,Math.sqrt($)]),D}function R(D){let u=[D[0],D[1],D[2],D[4],D[5],D[6],D[8],D[9],D[10]],T=u[0],z=u[1],O=u[2],F=u[3],x=u[4],f=u[5],C=u[6],Q=u[7],X=u[8],j=X*x-f*Q,$=f*C-X*F,B=Q*F-x*C,k=T*j+z*$+O*B;if(k===0)return[0,0,0,0,0,0,0,0,0];let se=1/k;u[0]=j*se,u[1]=(O*Q-X*z)*se,u[2]=(f*z-O*x)*se,u[3]=$*se,u[4]=(X*T-O*C)*se,u[5]=(O*F-f*T)*se,u[6]=B*se,u[7]=(z*C-Q*T)*se,u[8]=(x*T-z*F)*se;let y;return y=u[1],u[1]=u[3],u[3]=y,y=u[2],u[2]=u[6],u[6]=y,y=u[5],u[5]=u[7],u[7]=y,u}function w(D,u){let T=D.position,z=D.normal,O=new M;for(let F=0;F<T.length;F+=3)O.set(T[F],T[F+1],T[F+2]).applyMatrix4(u),T[F]=O.x,T[F+1]=O.y,T[F+2]=O.z;if(z){let F=R(u);for(let x=0;x<z.length;x+=3)O.set(z[x],z[x+1],z[x+2]).applyNormalMatrix(F),z[x]=O.x,z[x+1]=O.y,z[x+2]=O.z}return D.bbox&&d(D),D}function E(D,u){let T=Math.cos(u),z=Math.sin(u);return w(D,[1,0,0,0,0,T,z,0,0,-z,T,0,0,0,0,1])}function V(D,u,T,z){return w(D,[u,0,0,0,0,T,0,0,0,0,z,0,0,0,0,1])}function U(D,u,T,z){return w(D,[1,0,0,0,0,1,0,0,0,0,1,0,u,T,z,1])}function g(D=1,u=32,T=16,z=0,O=Math.PI*2,F=0,x=Math.PI){u=Math.max(3,Math.floor(u)),T=Math.max(2,Math.floor(T));let f=Math.min(F+x,Math.PI),C=0,Q=[],X=[],j=[],$=[],B=[],k=new M,se=new M;for(let y=0;y<=T;y++){let P=[],W=y/T,te=F+W*x,ee=D*Math.cos(te),ce=Math.sqrt(D*D-ee*ee),ye=0;y===0&&F===0?ye=.5/u:y===T&&f===Math.PI&&(ye=-.5/u);for(let Ae=0;Ae<=u;Ae++){let ne=Ae/u,be=z+ne*O;k.x=-ce*Math.cos(be),k.y=ee,k.z=ce*Math.sin(be),j.push(k.x,k.y,k.z),se.copy(k).normalize(),$.push(se.x,se.y,se.z),B.push(ne+ye,1-W),P.push(C++)}Q.push(P)}for(let y=0;y<T;y++)for(let P=0;P<u;P++){let W=Q[y][P+1],te=Q[y][P],ee=Q[y+1][P],ce=Q[y+1][P+1];(y!==0||F>0)&&X.push(W,te,ce),(y!==T-1||f<Math.PI)&&X.push(te,ee,ce)}return{position:new Float32Array(j),normal:new Float32Array($),uv:new Float32Array(B),index:_(X)}}function A(D,u=12,T=0,z=Math.PI*2){u=Math.floor(u),z=e(z,0,Math.PI*2);let O=[],F=[],x=[],f=[],C=[],Q=1/u,X=new M,j=new h,$=new M,B=new M,k=new M,se=0,y=0;for(let P=0;P<=D.length-1;P++)switch(P){case 0:se=D[P+1].x-D[P].x,y=D[P+1].y-D[P].y,$.x=y*1,$.y=-se,$.z=y*0,k.copy($),$.normalize(),f.push($.x,$.y,$.z);break;case D.length-1:k.normalize(),f.push(k.x,k.y,k.z);break;default:se=D[P+1].x-D[P].x,y=D[P+1].y-D[P].y,$.x=y*1,$.y=-se,$.z=y*0,B.copy($),$.x+=k.x,$.y+=k.y,$.z+=k.z,$.normalize(),f.push($.x,$.y,$.z),k.copy(B)}for(let P=0;P<=u;P++){let W=T+P*Q*z,te=Math.sin(W),ee=Math.cos(W);for(let ce=0;ce<=D.length-1;ce++){X.x=D[ce].x*te,X.y=D[ce].y,X.z=D[ce].x*ee,F.push(X.x,X.y,X.z),j.x=P/u,j.y=ce/(D.length-1),x.push(j.x,j.y);let ye=f[3*ce+0]*te,Ae=f[3*ce+1],ne=f[3*ce+0]*ee;C.push(ye,Ae,ne)}}for(let P=0;P<u;P++)for(let W=0;W<D.length-1;W++){let te=W+P*D.length,ee=te,ce=te+D.length,ye=te+D.length+1,Ae=te+1;O.push(ee,ce,Ae),O.push(ye,Ae,ce)}return{position:new Float32Array(F),normal:new Float32Array(C),uv:new Float32Array(x),index:_(O)}}function oe(D=1,u=.4,T=12,z=48,O=Math.PI*2,F=0,x=Math.PI*2){T=Math.floor(T),z=Math.floor(z);let f=[],C=[],Q=[],X=[],j=new M,$=new M,B=new M;for(let k=0;k<=T;k++){let se=F+k/T*x;for(let y=0;y<=z;y++){let P=y/z*O;$.x=(D+u*Math.cos(se))*Math.cos(P),$.y=(D+u*Math.cos(se))*Math.sin(P),$.z=u*Math.sin(se),C.push($.x,$.y,$.z),j.x=D*Math.cos(P),j.y=D*Math.sin(P),B.subVectors($,j).normalize(),Q.push(B.x,B.y,B.z),X.push(y/z,k/T)}}for(let k=1;k<=T;k++)for(let se=1;se<=z;se++){let y=(z+1)*k+se-1,P=(z+1)*(k-1)+se-1,W=(z+1)*(k-1)+se,te=(z+1)*k+se;f.push(y,P,te),f.push(P,W,te)}return{position:new Float32Array(C),normal:new Float32Array(Q),uv:new Float32Array(X),index:_(f)}}function K(D=1,u=1,T=1,z=32,O=1,F=!1,x=0,f=Math.PI*2){z=Math.floor(z),O=Math.floor(O);let C=[],Q=[],X=[],j=[],$=[],B=0,k=0,se=[],y=T/2;{let W=new M,te=new M,ee=0,ce=(u-D)/T;for(let ye=0;ye<=O;ye++){let Ae=[],ne=ye/O,be=ne*(u-D)+D;for(let Ce=0;Ce<=z;Ce++){let xe=Ce/z,Xe=xe*f+x,Ke=Math.sin(Xe),ot=Math.cos(Xe);te.x=be*Ke,te.y=-ne*T+y,te.z=be*ot,Q.push(te.x,te.y,te.z),W.set(Ke,ce,ot).normalize(),X.push(W.x,W.y,W.z),j.push(xe,1-ne),Ae.push(B++)}se.push(Ae)}for(let ye=0;ye<z;ye++)for(let Ae=0;Ae<O;Ae++){let ne=se[Ae][ye],be=se[Ae+1][ye],Ce=se[Ae+1][ye+1],xe=se[Ae][ye+1];(D>0||Ae!==0)&&(C.push(ne,be,xe),ee+=3),(u>0||Ae!==O-1)&&(C.push(be,Ce,xe),ee+=3)}$.push({start:k,count:ee,materialIndex:0}),k+=ee}function P(W){let te=B,ee=new h,ce=new M,ye=0,Ae=W===!0?D:u,ne=W===!0?1:-1;for(let Ce=1;Ce<=z;Ce++)Q.push(0,y*ne,0),X.push(0,ne,0),j.push(.5,.5),B++;let be=B;for(let Ce=0;Ce<=z;Ce++){let xe=Ce/z,Xe=xe*f+x,Ke=Math.cos(Xe),ot=Math.sin(Xe);ce.x=Ae*ot,ce.y=y*ne,ce.z=Ae*Ke,Q.push(ce.x,ce.y,ce.z),X.push(0,ne,0),ee.x=Ke*.5+.5,ee.y=ot*.5*ne+.5,j.push(ee.x,ee.y),B++}for(let Ce=0;Ce<z;Ce++){let xe=te+Ce,Xe=be+Ce;W===!0?C.push(Xe,Xe+1,xe):C.push(Xe+1,Xe,xe),ye+=3}$.push({start:k,count:ye,materialIndex:W===!0?1:2}),k+=ye}return F===!1&&(D>0&&P(!0),u>0&&P(!1)),{position:new Float32Array(Q),normal:new Float32Array(X),uv:new Float32Array(j),index:_(C),groups:$}}function I(D=1,u=1,T=4,z=8,O=1){u=Math.max(0,u),T=Math.max(1,Math.floor(T)),z=Math.max(3,Math.floor(z)),O=Math.max(1,Math.floor(O));let F=[],x=[],f=[],C=[],Q=u/2,X=Math.PI/2*D,j=u,$=2*X+j,B=T*2+O,k=z+1,se=new M,y=new M;for(let P=0;P<=B;P++){let W=0,te=0,ee=0,ce=0;if(P<=T){let ne=P/T,be=ne*Math.PI/2;te=-Q-D*Math.cos(be),ee=D*Math.sin(be),ce=-D*Math.cos(be),W=ne*X}else if(P<=T+O){let ne=(P-T)/O;te=-Q+ne*u,ee=D,ce=0,W=X+ne*j}else{let ne=(P-T-O)/T,be=ne*Math.PI/2;te=Q+D*Math.sin(be),ee=D*Math.cos(be),ce=D*Math.sin(be),W=X+j+ne*X}let ye=Math.max(0,Math.min(1,W/$)),Ae=0;P===0?Ae=.5/z:P===B&&(Ae=-.5/z);for(let ne=0;ne<=z;ne++){let be=ne/z,Ce=be*Math.PI*2,xe=Math.sin(Ce),Xe=Math.cos(Ce);y.x=-ee*Xe,y.y=te,y.z=ee*xe,x.push(y.x,y.y,y.z),se.set(-ee*Xe,ce,ee*xe).normalize(),f.push(se.x,se.y,se.z),C.push(be+Ae,ye)}if(P>0){let ne=(P-1)*k;for(let be=0;be<z;be++){let Ce=ne+be,xe=ne+be+1,Xe=P*k+be,Ke=P*k+be+1;F.push(Ce,xe,Xe),F.push(xe,Ke,Xe)}}}return{position:new Float32Array(x),normal:new Float32Array(f),uv:new Float32Array(C),index:_(F)}}function fe(D=1,u=1,T=1,z=2,O=.1){let F=z*2+1;O=Math.min(D/2,u/2,T/2,O);let x=[],f=[],C=[],Q=[],X=[],j=0,$=0;function B(Ke,ot,jt,Mi,Et,ei,si,Wt,Rt,Jt,we){let ke=ei/Rt,st=si/Jt,Qe=ei/2,Ye=si/2,At=Wt/2,ut=Rt+1,Dt=Jt+1,Qt=0,Gt=0,Pt=new M;for(let Ut=0;Ut<Dt;Ut++){let S=Ut*st-Ye;for(let H=0;H<ut;H++){let le=H*ke-Qe;Pt[Ke]=le*Mi,Pt[ot]=S*Et,Pt[jt]=At,f.push(Pt.x,Pt.y,Pt.z),Pt[Ke]=0,Pt[ot]=0,Pt[jt]=Wt>0?1:-1,C.push(Pt.x,Pt.y,Pt.z),Q.push(H/Rt,1-Ut/Jt),Qt+=1}}for(let Ut=0;Ut<Jt;Ut++)for(let S=0;S<Rt;S++){let H=j+S+ut*Ut,le=j+S+ut*(Ut+1),ie=j+(S+1)+ut*(Ut+1),ae=j+(S+1)+ut*Ut;x.push(H,le,ae),x.push(le,ie,ae),Gt+=6}X.push({start:$,count:Gt,materialIndex:we}),$+=Gt,j+=Qt}B("z","y","x",-1,-1,1,1,1,F,F,0),B("z","y","x",1,-1,1,1,-1,F,F,1),B("x","z","y",1,1,1,1,1,F,F,2),B("x","z","y",1,-1,1,1,-1,F,F,3),B("x","y","z",1,-1,1,1,1,F,F,4),B("x","y","z",-1,-1,1,1,-1,F,F,5);let k=new Float32Array(f),se=new Float32Array(C),y=new Float32Array(Q),P=_(x),W=new Float32Array(P.length*3),te=new Float32Array(P.length*3),ee=new Float32Array(P.length*2);for(let Ke=0;Ke<P.length;Ke++){let ot=P[Ke];W[Ke*3]=k[ot*3],W[Ke*3+1]=k[ot*3+1],W[Ke*3+2]=k[ot*3+2],te[Ke*3]=se[ot*3],te[Ke*3+1]=se[ot*3+1],te[Ke*3+2]=se[ot*3+2],ee[Ke*2]=y[ot*2],ee[Ke*2+1]=y[ot*2+1]}let ce=new M;function ye(Ke,ot,jt,Mi,Et,ei){let si=2*Math.PI*Et/4,Wt=Math.max(ei-2*Et,0),Rt=Math.PI/4;ce.copy(ot),ce[Mi]=0,ce.normalize();let Jt=.5*si/(si+Wt),we=1-ce.angleTo(Ke)/Rt;return Math.sign(ce[jt])===1?we*Jt:Wt/(si+Wt)+Jt+Jt*(1-we)}let Ae=new M,ne=new M,be=new M(D,u,T).divideScalar(2).subScalar(O),Ce=W.length/6,xe=new M,Xe=.5/F;for(let Ke=0,ot=0;Ke<W.length;Ke+=3,ot+=2)switch(Ae.fromArray(W,Ke),ne.copy(Ae),ne.x-=Math.sign(ne.x)*Xe,ne.y-=Math.sign(ne.y)*Xe,ne.z-=Math.sign(ne.z)*Xe,ne.normalize(),W[Ke]=be.x*Math.sign(Ae.x)+ne.x*O,W[Ke+1]=be.y*Math.sign(Ae.y)+ne.y*O,W[Ke+2]=be.z*Math.sign(Ae.z)+ne.z*O,te[Ke]=ne.x,te[Ke+1]=ne.y,te[Ke+2]=ne.z,Math.floor(Ke/Ce)){case 0:xe.set(1,0,0),ee[ot]=ye(xe,ne,"z","y",O,T),ee[ot+1]=1-ye(xe,ne,"y","z",O,u);break;case 1:xe.set(-1,0,0),ee[ot]=1-ye(xe,ne,"z","y",O,T),ee[ot+1]=1-ye(xe,ne,"y","z",O,u);break;case 2:xe.set(0,1,0),ee[ot]=1-ye(xe,ne,"x","z",O,D),ee[ot+1]=ye(xe,ne,"z","x",O,T);break;case 3:xe.set(0,-1,0),ee[ot]=1-ye(xe,ne,"x","z",O,D),ee[ot+1]=1-ye(xe,ne,"z","x",O,T);break;case 4:xe.set(0,0,1),ee[ot]=1-ye(xe,ne,"x","y",O,D),ee[ot+1]=1-ye(xe,ne,"y","x",O,u);break;case 5:xe.set(0,0,-1),ee[ot]=ye(xe,ne,"x","y",O,D),ee[ot+1]=1-ye(xe,ne,"y","x",O,u);break}return{position:W,normal:te,uv:ee,groups:X}}function _e(D=1,u=32,T=0,z=Math.PI*2){u=Math.max(3,u);let O=[],F=[0,0,0],x=[0,0,1],f=[.5,.5],C=new M,Q=new h;for(let X=0,j=3;X<=u;X++,j+=3){let $=T+X/u*z;C.x=D*Math.cos($),C.y=D*Math.sin($),F.push(C.x,C.y,C.z),x.push(0,0,1),Q.x=(F[j]/D+1)/2,Q.y=(F[j+1]/D+1)/2,f.push(Q.x,Q.y)}for(let X=1;X<=u;X++)O.push(X,X+1,0);return{position:new Float32Array(F),normal:new Float32Array(x),uv:new Float32Array(f),index:_(O)}}function Y(D=1,u=1,T=1,z=1){let O=D/2,F=u/2,x=Math.floor(T),f=Math.floor(z),C=x+1,Q=f+1,X=D/x,j=u/f,$=[],B=[],k=[],se=[];for(let y=0;y<Q;y++){let P=y*j-F;for(let W=0;W<C;W++){let te=W*X-O;B.push(te,-P,0),k.push(0,0,1),se.push(W/x,1-y/f)}}for(let y=0;y<f;y++)for(let P=0;P<x;P++){let W=P+C*y,te=P+C*(y+1),ee=P+1+C*(y+1),ce=P+1+C*y;$.push(W,te,ce),$.push(te,ee,ce)}return{position:new Float32Array(B),normal:new Float32Array(k),uv:new Float32Array(se),index:_($)}}let me="AQDPz87Ny8rJycjHxsXExMPCwsHAwL++vr28vLu6urm4uLe2trW0tLOysrGwsK+urq2srKuqqKempqWkgYB/f359fXx7enl4eHd2c3JxcXBvb25tbWxra2ppaWhnVlVUVFNSUlFQUE9OTk1MTEtKSUhHR0ZFRENCQkFAQD8+Pj08PDs6Ojk4ODc2NjU0NDMyIiEgIB8eHh0cHBsaGhkYGBcWFBMSERAPDw4NDQwLCwoJCQgHBwYFBQQDAwIBAc/NzMvJx8bExMLAwL68vLq4uLa0sK6sqaimf317eHZ1c3Fvb21ra2lnV1ZUVFJQUE5MTEpJSUdFREJAPjw6Ojg2NjQyIyIgIB4cHBoYFBIREQ8NCwkHBwUDAwHNzMnHx8TAwLy4uLSysKyqf3t6eHV0dHNvb2tnWFdUVFBMTElFREA+Pjo2NjIxJCMgIBwYEQ0LCwcDA83MzMfAwLiysrCqf3p4eHRvb2dmWVhUVExFRD42NjEwJSQgIBgWEQsDA8zAwLKqeG9mWllUVEVERDYwJiUgIBYVFBEDA8Cqf3hmW1pUVEQwJyYgIBUUFAOqgX9mXFtUVDAvKCcgIBSqgoFmXVxUVC8uKSggIKqpgmZlXl1UVC4tKikgIKmmgmVkX15UVC0sKyogIKakgmRjYF9UVCwrIKSjgmNiYWBUIKOig4JiYmFUIKKhg2JUKyChhINUK6GghFQrK6CfhYQrK5+ehoUrK56dh4YrK52ciIcrK5ybiYgrK5uaiokrK5qZi4orK5mYjIsrK5iXjYwrK5eWjo0rK5aVj44rK5WUkI8rK5STkZArK5OSkpEr",Me="AQCbiomIiIeGhoWEhIOCgoGAgH9+fn18enl4dXRzcnFwcG9ubm1sbGtqamloaGdmTUxLS0pJSUhHRURDQ0JBQD8+Pj08PDs6Ojk4ODc2NjU0NDMyMC8uLi0sLCsqKikoJyYlJCMiIiEgIB8eHh0cHBsaGhkYGBcWFRQTEA8ODg0MDAsKCgkICAcGBgUEBAMCAgGbi4qIiIaEhIKAfnx7enh3dnVzcnBubmxqamhmSUdGRkVDQUA+Pjw6Ojg2NjQyLiwqKCclJCIgIB4cHBoYFRMSERAODgwKCggGBgQCApuajIuIiISAfnt6end2dnNycm5qamZlSUZDQT46OjYyLiooKCUkJCAcHBgWFRIRDgoGBgKajYyIiIB+dnJqamVkSUNBQToyKCQcHBYVFREODgaajo2IiH56enZqamRjSUEyLigcHBUODpqZj46IiHpqamNiS0kyMC4cHA6ZkI+IiGpiTUsyMTAcHJmYkZCIiGJhTk0yMjEcHJiXkpGIiGFgTjIcHJeWk5KIiGBfT04cHJaVlJOIiF9eUE8cHJWUlIheUVAclF5dUlEclF1cU1IclFxbVFMclFtaVByUlFpZVVSUlFlYVlWUlFhXV1aU";function he(D){let u=typeof atob=="function"?atob(D):Buffer.from(D,"base64").toString("binary"),T=[];for(let z=0;z<u.length;z+=3)T.push([u.charCodeAt(z),u.charCodeAt(z+1),u.charCodeAt(z+2)]);return T}function de(D){let u=Array.from({length:D.length},(F,x)=>x),T=[],z=(F,x,f)=>(x.x-F.x)*(f.y-F.y)-(x.y-F.y)*(f.x-F.x),O=u.length*3;for(;u.length>3&&O-- >0;){let F=!1;for(let x of[-1e-11,1e-12]){for(let f=0;f<u.length;f++){let C=u[(f-1+u.length)%u.length],Q=u[f],X=u[(f+1)%u.length],j=D[C],$=D[Q],B=D[X];if(z(j,$,B)>x)continue;let k=!1;for(let se=0;se<u.length;se++){let y=u[se];if(y===C||y===Q||y===X)continue;let P=D[y];if(z(j,$,P)<=1e-12&&z($,B,P)<=1e-12&&z(B,j,P)<=1e-12){k=!0;break}}if(!k){T.push([X,Q,C]),u.splice(f,1),F=!0;break}}if(F)break}if(!F)break}return u.length===3&&T.push([u[2],u[1],u[0]]),T}function ge(D=!1){let u=[[47,24],[87,47.1],[87,92],[50,113.4],[50,94.4],[71,82.2],[71,56.9],[30.5,33.5]],T=[[13,69.4],[31,59],[47,68.2],[29,78.6],[29,125],[13,115.8]],z=50,O=74.5,F=1/50.5,x=1.8,f=D?4:8,C=D?5:18,Q=(X,j)=>{let $=X.length,B=[],k=(te,ee,ce)=>{for(let ye=0;ye<ce;ye++){let Ae=ye/ce;B.push([te[0]+(ee[0]-te[0])*Ae,te[1]+(ee[1]-te[1])*Ae])}},se=X.map((te,ee)=>{let ce=X[(ee-1+$)%$],ye=X[(ee+1)%$],Ae=ce[0]-te[0],ne=ce[1]-te[1],be=Math.hypot(Ae,ne),Ce=ye[0]-te[0],xe=ye[1]-te[1],Xe=Math.hypot(Ce,xe),Ke=Math.min(x,be*.3,Xe*.3);return{p0:[te[0]+Ae/be*Ke,te[1]+ne/be*Ke],c:te,p1:[te[0]+Ce/Xe*Ke,te[1]+xe/Xe*Ke]}});for(let te=0;te<$;te++){let{p0:ee,c:ce,p1:ye}=se[te],Ae=se[(te+1)%$];for(let ne=0;ne<=f;ne++){let be=ne/f,Ce=1-be;B.push([Ce*Ce*ee[0]+2*Ce*be*ce[0]+be*be*ye[0],Ce*Ce*ee[1]+2*Ce*be*ce[1]+be*be*ye[1]])}k(ye,Ae.p0,C)}let y=[],P=null,W=(te,ee)=>{let ce=new h(te,ee);P&&P.equals(ce)||(y.push(ce),P=ce)};return B.forEach(([te,ee])=>W((te-z)*F,(O-ee)*F)),W(y[0].x,y[0].y),{pts:y,faces:D?null:he(j)}};return{bowl:Q(u,me),stem:Q(T,Me)}}function Ee(D,u){let T=[],z=[],O=[],F=[],f=u.depth,C=!0,Q=u.bevelThickness,X=u.bevelSize,j=0,$=u.bevelSegments??10,B=D.pts.map(we=>we.clone()),k=0;for(let we=B.length-1,ke=0;ke<B.length;we=ke++)k+=B[we].x*B[ke].y-B[ke].x*B[we].y;k*.5>=0&&(B=B.reverse());let se=1e-20,y=B[0];for(let we=1;we<=B.length;we++){let ke=we%B.length,st=B[ke],Qe=st.x-y.x,Ye=st.y-y.y,At=Qe*Qe+Ye*Ye,ut=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(y.x),Math.abs(y.y));if(At<=se*ut*ut){B.splice(ke,1),we--;continue}y=st}let P=B,W=B.length,te=(we,ke,st)=>we.clone().addScaledVector(ke,st);function ee(we,ke,st){let Qe,Ye,At,ut=we.x-ke.x,Dt=we.y-ke.y,Qt=st.x-we.x,Gt=st.y-we.y,Pt=ut*ut+Dt*Dt,Ut=ut*Gt-Dt*Qt;if(Math.abs(Ut)>Number.EPSILON){let S=Math.sqrt(Pt),H=Math.sqrt(Qt*Qt+Gt*Gt),le=ke.x-Dt/S,ie=ke.y+ut/S,ae=st.x-Gt/H,Le=st.y+Qt/H,Ge=((ae-le)*Gt-(Le-ie)*Qt)/(ut*Gt-Dt*Qt);Qe=le+ut*Ge-we.x,Ye=ie+Dt*Ge-we.y;let Pe=Qe*Qe+Ye*Ye;if(Pe<=2)return new h(Qe,Ye);At=Math.sqrt(Pe/2)}else{let S=!1;ut>Number.EPSILON?Qt>Number.EPSILON&&(S=!0):ut<-Number.EPSILON?Qt<-Number.EPSILON&&(S=!0):Math.sign(Dt)===Math.sign(Gt)&&(S=!0),S?(Qe=-Dt,Ye=ut,At=Math.sqrt(Pt)):(Qe=ut,Ye=Dt,At=Math.sqrt(Pt/2))}return new h(Qe/At,Ye/At)}let ce=[];for(let we=0,ke=P.length,st=ke-1,Qe=we+1;we<ke;we++,st++,Qe++)st===ke&&(st=0),Qe===ke&&(Qe=0),ce[we]=ee(P[we],P[st],P[Qe]);let ye=ce.concat(),Ae=(we,ke,st)=>{F.push(we,ke,st)};for(let we=0;we<$;we++){let ke=we/$,st=Q*Math.cos(ke*Math.PI/2),Qe=X*Math.sin(ke*Math.PI/2)+j;for(let Ye=0,At=P.length;Ye<At;Ye++){let ut=te(P[Ye],ce[Ye],Qe);Ae(ut.x,ut.y,-st)}}let ne=D.faces||de(P),be=ne.length,Ce=X+j;for(let we=0;we<W;we++){let ke=C?te(B[we],ye[we],Ce):B[we];Ae(ke.x,ke.y,0)}for(let we=1;we<=1;we++)for(let ke=0;ke<W;ke++){let st=C?te(B[ke],ye[ke],Ce):B[ke];Ae(st.x,st.y,f/1*we)}for(let we=$-1;we>=0;we--){let ke=we/$,st=Q*Math.cos(ke*Math.PI/2),Qe=X*Math.sin(ke*Math.PI/2)+j;for(let Ye=0,At=P.length;Ye<At;Ye++){let ut=te(P[Ye],ce[Ye],Qe);Ae(ut.x,ut.y,f+st)}}let xe=we=>{T.push(F[we*3],F[we*3+1],F[we*3+2])},Xe=we=>{z.push(we.x,we.y)};function Ke(we,ke,st){xe(we),xe(ke),xe(st);let Qe=T.length/3,Ye=Qe-3,At=Qe-2,ut=Qe-1;Xe(new h(T[Ye*3],T[Ye*3+1])),Xe(new h(T[At*3],T[At*3+1])),Xe(new h(T[ut*3],T[ut*3+1]))}function ot(we,ke,st,Qe){xe(we),xe(ke),xe(Qe),xe(ke),xe(st),xe(Qe);let Ye=T.length/3,At=Ye-6,ut=Ye-3,Dt=Ye-2,Qt=Ye-1,Gt=T[At*3],Pt=T[At*3+1],Ut=T[At*3+2],S=T[ut*3],H=T[ut*3+1],le=T[ut*3+2],ie=T[Dt*3],ae=T[Dt*3+1],Le=T[Dt*3+2],Ge=T[Qt*3],Pe=T[Qt*3+1],Ie=T[Qt*3+2],ze=Math.abs(Pt-H)<Math.abs(Gt-S)?[new h(Gt,1-Ut),new h(S,1-le),new h(ie,1-Le),new h(Ge,1-Ie)]:[new h(Pt,1-Ut),new h(H,1-le),new h(ae,1-Le),new h(Pe,1-Ie)];Xe(ze[0]),Xe(ze[1]),Xe(ze[3]),Xe(ze[1]),Xe(ze[2]),Xe(ze[3])}{let we=T.length/3,ke=0,st=W*ke;for(let Qe=0;Qe<be;Qe++){let Ye=ne[Qe];Ke(Ye[2]+st,Ye[1]+st,Ye[0]+st)}ke=1+$*2,st=W*ke;for(let Qe=0;Qe<be;Qe++){let Ye=ne[Qe];Ke(Ye[0]+st,Ye[1]+st,Ye[2]+st)}O.push({start:we,count:T.length/3-we,materialIndex:0})}{let we=T.length/3,ke=P.length;for(;--ke>=0;){let st=ke,Qe=ke-1;Qe<0&&(Qe=P.length-1);for(let Ye=0,At=1+$*2;Ye<At;Ye++){let ut=W*Ye,Dt=W*(Ye+1);ot(st+ut,Qe+ut,Qe+Dt,st+Dt)}}O.push({start:we,count:T.length/3-we,materialIndex:1})}let jt=new Float32Array(T),Mi=new Float32Array(z),Et=new Float32Array(jt.length),ei=new M,si=new M,Wt=new M,Rt=new M,Jt=new M;for(let we=0,ke=jt.length;we<ke;we+=9)ei.fromArray(jt,we),si.fromArray(jt,we+3),Wt.fromArray(jt,we+6),Rt.subVectors(Wt,si),Jt.subVectors(ei,si),Rt.cross(Jt),Et[we]=Rt.x,Et[we+1]=Rt.y,Et[we+2]=Rt.z,Et[we+3]=Rt.x,Et[we+4]=Rt.y,Et[we+5]=Rt.z,Et[we+6]=Rt.x,Et[we+7]=Rt.y,Et[we+8]=Rt.z;for(let we=0,ke=Et.length;we<ke;we+=3)ei.fromArray(Et,we).normalize(),Et[we]=ei.x,Et[we+1]=ei.y,Et[we+2]=ei.z;return{position:jt,normal:Et,uv:Mi,groups:O}}let Te=Array.from({length:7},()=>new M);function We(D,u,T,z){D(u,T);let[O,F,x,f,C,Q,X]=Te;O.set(0,1,0),Math.abs(u.y)>.9&&O.set(1,0,0),O.cross(u).normalize(),F.crossVectors(u,O);let j=.001,$=D(x.copy(u).addScaledVector(O,j).normalize(),f),B=D(x.copy(u).addScaledVector(O,-j).normalize(),C),k=D(x.copy(u).addScaledVector(F,j).normalize(),Q),se=D(x.copy(u).addScaledVector(F,-j).normalize(),X);return z.crossVectors($.sub(B),k.sub(se)).normalize(),z.dot(u)<0&&z.negate(),T}function Ue(D,u,T=!0){let z=D.position,O=D.normal,F=z.length/3,x=T?new Float32Array(F*3):null,f=new M,C=new M,Q=new M;for(let X=0;X<F;X++){let j=X*3;f.set(z[j],z[j+1],z[j+2]).normalize(),x&&(x[j]=f.x,x[j+1]=f.y,x[j+2]=f.z),We(u,f,C,Q),z[j]=C.x,z[j+1]=C.y,z[j+2]=C.z,O[j]=Q.x,O[j+1]=Q.y,O[j+2]=Q.z}return x&&(D.sDir=x),d(D),D}let ve=(D,u,T,z)=>(O,F)=>{let x=Math.pow(Math.abs(O.x)**z+Math.abs(O.y)**z+Math.abs(O.z)**z,-1/z);return F.set(D*O.x*x,u*O.y*x,T*O.z*x)},Fe=(D,u,T,z,O=48,F=32,x=!0)=>Ue(g(1,O,F),ve(D,u,T,z),x);function Ve(D,u,T,z,O){let F=(z-u)*.5,x=(O-T)*.5,f=D*D,C=D*f;return(2*T-2*z+F+x)*C+(-3*T+3*z-2*F-x)*f+F*D+T}function et(D,u=64){let T=[];for(let z=0;z<=u;z++){let O=z/u,F=(D.length-1)*O,x=Math.floor(F),f=F-x,C=D[x===0?x:x-1],Q=D[x],X=D[x>D.length-2?D.length-1:x+1],j=D[x>D.length-3?D.length-1:x+2];T.push(new h(Ve(f,C.x,Q.x,X.x,j.x),Ve(f,C.y,Q.y,X.y,j.y)))}return T}function Ne(D,u,T,z=4.2,O=72,F=112){let x=[],f=Math.min(z,4.5);for(let C=O;C>=0;C--){let Q=.5-.5*Math.cos(Math.PI*C/O),X=Math.pow(Math.max(0,1-Math.abs(2*Q-1)**f),1/f);x.push(new h(Math.max(1e-4,(D+(u-D)*Q)*X),-T*Q))}return A(x,F)}function rt(D,u,T){let z=Math.imul(D,73856093)^Math.imul(u,19349663)^Math.imul(T,83492791);return z=Math.imul(z^z>>>13,1274126177),z^=z>>>16,(z>>>0)/4294967296}function it(D,u,T,z,O){let F=new Float32Array(D*D),x=1,f=0;for(let C=0;C<z;C++){let Q=u<<C,X=T<<C;for(let j=0;j<D;j++){let $=j/D*X,B=Math.floor($),k=$-B,se=k*k*(3-2*k),y=(B+1)%X;for(let P=0;P<D;P++){let W=P/D*Q,te=Math.floor(W),ee=W-te,ce=ee*ee*(3-2*ee),ye=(te+1)%Q,Ae=rt(te,B,O+C),ne=rt(ye,B,O+C),be=rt(te,y,O+C),Ce=rt(ye,y,O+C),xe=Ae+(ne-Ae)*ce,Xe=be+(Ce-be)*ce;F[j*D+P]+=x*(xe+(Xe-xe)*se)}}f+=x,x*=.5}for(let C=0;C<F.length;C++)F[C]/=f;return F}function Oe(D,u,T){let z=new Uint8Array(u*u*4);for(let O=0;O<u;O++)for(let F=0;F<u;F++){let x=D[O*u+(F+1)%u]-D[O*u+(F-1+u)%u],f=D[(O+1)%u*u+F]-D[(O-1+u)%u*u+F],C=-x*T,Q=-f*T,X=Math.hypot(C,Q,1),j=(O*u+F)*4;z[j]=(C/X*.5+.5)*255,z[j+1]=(Q/X*.5+.5)*255,z[j+2]=(1/X*.5+.5)*255,z[j+3]=255}return z}function Je(D,u,T,z){let O=new Uint8Array(u*u*4);for(let F=0;F<u*u;F++){let x=(T+(z-T)*D[F])*255;O[F*4]=O[F*4+1]=O[F*4+2]=x,O[F*4+3]=255}return O}function Mt(D,u){let T=l.p,z=Math.pow(Math.abs(D.x)**T+Math.abs(D.y)**T+Math.abs(D.z)**T,-1/T);return u.set(l.a*D.x*z,l.b*D.y*z,l.c*D.z*z),D.y>0&&(u.y+=l.bump*t(.72,.05,Math.hypot(D.x*.9,D.z*1.1))),u}function at(D,u){let T=l.p;return l.c*Math.pow(Math.max(0,1-Math.abs(D/l.a)**T-Math.abs(u/l.b)**T),1/T)}function Nt(D,u,T,z,O){let F=at(D,u),x=.001,f=(at(D+x,u)-at(D-x,u))/(2*x),C=(at(D,u+x)-at(D,u-x))/(2*x);return O.set(-f,-C,1).normalize(),z.set(D+O.x*T,u+O.y*T,F+O.z*T)}function Ct(D,u,T,z,O,F=3e-4,x=36,f=240){let C=[],Q=[],X=[],j=[],$=new M,B=new M,k=new M,se=new M;for(let y=0;y<=x;y++){let P=y/x,W=P<.7?P/.7*.92:.92+.08*t(0,1,(P-.7)/.3),te=W>.92?(W-.92)/.08*Math.PI*.5:0,ee=F+(z-F)*Math.cos(te),ce=.24*Math.sin(te);for(let ye=0;ye<=f;ye++){let Ae=2*Math.PI*ye/f,ne=Math.cos(Ae),be=Math.sin(Ae),Ce=Math.sign(ne)*Math.abs(ne)**(2/T),xe=Math.sign(be)*Math.abs(be)**(2/T);Nt(W*Ce*D/2,W*xe*u/2+O,ee,$,B),ce>0&&(k.set(Ce*D,xe*u,0).normalize(),se.copy(k).addScaledVector(B,-k.dot(B)).normalize(),B.addScaledVector(se,ce).normalize()),C.push($.x,$.y,$.z),Q.push(B.x,B.y,B.z),X.push(W*Ce*.5+.5,W*xe*.5+.5)}}for(let y=0;y<x;y++)for(let P=0;P<f;P++){let W=y*(f+1)+P,te=W+1,ee=W+f+1,ce=ee+1;j.push(W,ee,te,te,ee,ce)}return{position:new Float32Array(C),normal:new Float32Array(Q),uv:new Float32Array(X),index:_(j)}}function Yt(D,u){let T=1+p.k*D.y;return u.set(D.x*p.rx*T,p.cy+D.y*p.ry,D.z*p.rz*T)}function Tt(D,u){return u.set(D.x/p.rx**2,(D.y-p.cy)/p.ry**2,D.z/p.rz**2).normalize()}function Ai(){let D=(1+Math.sqrt(5))/2,u=[];for(let y of[[0,1,3*D],[1,2+D,2*D],[D,2,D**3]])for(let P of y[0]?[1,-1]:[1])for(let W of[1,-1])for(let te of[1,-1]){let ee=[y[0]*P,y[1]*W,y[2]*te];u.push(new M(ee[0],ee[1],ee[2]),new M(ee[1],ee[2],ee[0]),new M(ee[2],ee[0],ee[1]))}let T=[];for(let y=0;y<u.length;y++)for(let P=y+1;P<u.length;P++)u[y].distanceTo(u[P])<2.01&&T.push([y,P]);let z=new M(0,.12,1).normalize(),O=new M(1,0,0).addScaledVector(z,-z.x).normalize(),F=new M().crossVectors(z,O),x=new L().setFromUnitVectors(new M(0,1,D).normalize(),z),f=u.map(y=>y.clone().normalize().applyQuaternion(x)),C=y=>Math.atan2(y.dot(F),y.dot(O)),Q=[...f].sort((y,P)=>P.dot(z)-y.dot(z)).slice(0,5),X=new L().setFromAxisAngle(z,Math.PI/2-C(Q[0]));f.forEach(y=>y.applyQuaternion(X)),Q.sort((y,P)=>C(y)-C(P));let j=f.map(()=>[]);for(let[y,P]of T)j[y].push(P),j[P].push(y);let $=[z.clone().divideScalar(z.dot(Q[0]))],B=new M,k=new M,se=new M;for(let y=0;y<f.length;y++)for(let P of j[y])for(let W of j[y])if(P<W){k.subVectors(f[P],f[y]),se.subVectors(f[W],f[y]),B.crossVectors(k,se).normalize(),B.dot(f[y])<0&&B.negate();let te=B.dot(f[y]);te>.85&&f.every(ee=>B.dot(ee)<=te+1e-4)&&$.every(ee=>ee.clone().normalize().dot(B)<.99)&&$.push(B.clone().divideScalar(te))}return{faces:$,n0:z,right:O,up:F}}function zt(D,u,T,z){let O=D.position,F=D.normal,x=O.length/3,f=new M,C=new M,Q=new M,X=new M,j=new M,$=new M;for(let B=0;B<x;B++){let k=B*3,se=O[k]*T,y=O[k+1]*T,P=(O[k+2]+z)*T;f.copy(u.n0).addScaledVector(u.right,se/p.rx).addScaledVector(u.up,y/p.rx).normalize(),We(Yt,f,C,Q),C.addScaledVector(Q,6e-4+P),X.copy(u.right).addScaledVector(Q,-u.right.dot(Q)).normalize(),j.crossVectors(Q,X),$.set(0,0,0).addScaledVector(X,F[k]).addScaledVector(j,F[k+1]).addScaledVector(Q,F[k+2]).normalize(),O[k]=C.x,O[k+1]=C.y,O[k+2]=C.z,F[k]=$.x,F[k+1]=$.y,F[k+2]=$.z}return d(D),D}function gi(D,u,T=128,z=20){let O=Math.min(u*.46,D*.46),F=[new h(1e-4,-u/2)];for(let x=0;x<=z;x++){let f=-Math.PI/2+x/z*Math.PI/2;F.push(new h(D-O+O*Math.cos(f),-u/2+O+O*Math.sin(f)))}for(let x=0;x<=z;x++){let f=x/z*Math.PI/2;F.push(new h(D-O+O*Math.cos(f),u/2-O+O*Math.sin(f)))}return F.push(new h(1e-4,u/2)),A(F,T)}function _i(D,u,T=40,z=14,O=128){let F=[],x=D*.09,f=D-x*.5;for(let $=0;$<=T;$++){let B=u*(1-$/T);F.push(new h(Math.max(1e-4,(D-x)*Math.sin(B)),(D-x)*Math.cos(B)))}for(let $=1;$<=T;$++){let B=u*$/T;F.push(new h(Math.max(1e-4,D*Math.sin(B)),D*Math.cos(B)))}let C=Math.sin(u),Q=Math.cos(u),X=Q,j=-C;for(let $=1;$<=z;$++){let B=Math.PI*$/z,k=f+x*.5*Math.cos(B),se=x*.5*Math.sin(B);F.push(new h(Math.max(1e-4,k*C+se*X),k*Q+se*j))}return A(F,O)}let xi=(D,u,T=24,z=144)=>E(oe(D,u,T,z),Math.PI/2);function Z(D){let u=D.position;for(let T=0;T<u.length;T+=3){let z=u[T+2];z>.08&&(u[T+1]=u[T+1]+.9*(z-.08)**2)}return D}function vi(D={}){let u=D?.lod==="mobile",T=u?128:256,z=Oe(it(T,2,u?64:128,2,23),T,5),O=D?.smudge?Je(it(T,3,3,4,37),T,.88,1):null,F=Ai(),x=[[5e-4,.045],[.14,.045],[.151,.054],[.156,.074],[.153,.094],[.145,.107],[.131,.114],[.118,.116],[.112,.112],[5e-4,.11]].map(([q,J])=>new h(q,J)),f=(q,J)=>gi(q,J,u?36:128,u?7:20),C=(q,J)=>_i(q,J,u?14:40,u?6:14,u?36:128),Q=(q,J)=>xi(q,J,u?10:24,u?48:144),X=(q,J,ue,Se)=>Ne(q,J,ue,Se,u?24:72,u?36:112),j=(q,J,ue)=>{let Se=g(1,u?64:192,u?10:20,0,Math.PI*2,Math.acos(J),Math.acos(q)-Math.acos(J)),pe=new M;return Ue(Se,(He,Re)=>{Yt(He,Re);let De=e((He.y-q)/(J-q),0,1);return Re.addScaledVector(Tt(Re,pe),ue*Math.pow(Math.sin(Math.PI*De),.35))},!u)},{bowl:$,stem:B}=ge(u),k=u?4:10,se=(q,J,ue=0)=>zt(Ee(q,{...J,bevelSegments:k}),F,m,J.bevelThickness+ue),y=g(.085,u?24:64,u?18:48),P=C(.108,.6*Math.PI),W=Q((.108-.108*.045)*Math.sin(.6*Math.PI),.006),te=X(.074,.08,.225,7),ee=f(.088,.024),ce=Q(.088*.7,.0042),ye=g(.08,u?24:64,u?18:48),Ae=X(.08,.09,.24,6),ne=f(.0905,.03),be=Q(.0905,.0036),Ce=g(.05,u?18:48,u?14:32),xe=Q(.049,.004),Xe=fe(.05,.082,.1,u?2:6,.024),Ke=oe(.0132,.0024,u?6:10,u?16:32),ot=[1,1.08,1,.86],jt=[.024,.02,.016],Mi=u?4:8,Et=u?12:24,ei={},si=[];for(let q=0;q<4;q++){let J=ot[q],ue=ei[J]??=jt.map((Se,pe)=>I(.0122-6e-4*pe,Se*J,Mi,Et));si.push(...ue)}let Wt=[I(.0135,.019,Mi,Et),I(.0125,.015,Mi,Et)],Rt={shoulderBall:y,pauldronCup:P,pauldronRing:W,upperArm:te,elbowPuckA:ee,elbowRingA:ce,elbowPuckB:ee,elbowRingB:ce,elbowCore:ye,forearm:Ae,cuff:ne,cuffRing:be,wristBall:Ce,wristRing:xe,palm:Xe,fingerRing:Ke,fingerCaps:si,thumbCaps:Wt},Jt=C(.13,.62*Math.PI),we=Q((.13-.13*.045)*Math.sin(.62*Math.PI),.006),ke=g(.118,u?24:64,u?18:48),st=X(.112,.108,.13,7),Qe=f(.095,.024),Ye=Q(.095*.7,.0042),At=g(.1,u?24:64,u?18:48),ut=X(.096,.095,.13,6),Dt=f(.085,.03),Qt=Q(.0862,.003),Gt=Q(.0858,.004),Pt=[[5e-4,.03],[.124,.03],[.129,.08],[.124,.22],[.127,.31],[.13,.332],[.122,.348],[.106,.352],[.091,.347],[.083,.34],[5e-4,.338]].map(([q,J])=>new h(q,J)),Ut=A(et(Pt,u?28:80),u?40:128),S=K(.085,.085,.006,u?32:96),H=Q(.118,.02),le=Z(U(Fe(.142,.1,.19,2.4,u?32:96,u?22:64,!u),0,.1,.05)),ie=Z(U(V(K(1,1,.034,u?36:128),.152,1,.207),0,.017,.05)),ae=Z(U(V(E(oe(1,.02,u?8:10,u?48:160),Math.PI/2),.153,.11,.208),0,.035,.05)),Le={hipCup:Jt,hipCupRing:we,hipBall:ke,thigh:st,kneePuckA:Qe,kneeRingA:Ye,kneePuckB:Qe,kneeRingB:Ye,kneeCore:At,shin:ut,ankleRing:Dt,ankleGlow:Qt,ankleMetal:Gt,boot:Ut,bootCap:S,bootCollar:H,toe:le,sole:ie,soleGlow:ae},Ge=u?10:36,Pe=u?64:240,Ie={headShell:Ue(g(1,u?56:144,u?42:108),Mt,!u),bezel:Ct(v.bezelW,v.bezelH,v.bezelExp,.0065,v.cy,3e-4,Ge,Pe),glass:Ct(v.glassW,v.glassH,v.glassExp,.0082,v.cy,.0066,Ge,Pe),earCup:A(et(x,u?28:80),u?40:128),earCollar:K(.152,.16,.07,u?36:128),earDisc:K(.108,.108,.008,u?36:128),earRing:oe(.124,.0042,u?8:12,u?48:160),neck:f(.15,a+.05),neckCup:E(oe(.162,.024,u?10:24,u?44:128),Math.PI/2),neckRing:Q(.152,.0045),dotGeo:g(.0075,u?10:16,u?8:12),torsoShell:Ue(g(1,u?64:192,u?48:144),Yt,!u),collar:j(.76,.92,.012),waistBand:j(-.82,-.62,.01),emblemChevron:se($,{depth:.15,bevelThickness:.052,bevelSize:.048}),emblemRim:se(B,{depth:.085,bevelThickness:.042,bevelSize:.078}),emblemFill:se(B,{depth:.155,bevelThickness:.048,bevelSize:.015},.012),armL:Rt,armR:Rt,legL:Le,legR:Le,contactShadow:Y(1.38,.92),soleShadow:Y(.46,.54)},ze=new Float64Array(F.faces.length*3);F.faces.forEach((q,J)=>{ze[J*3]=q.x,ze[J*3+1]=q.y,ze[J*3+2]=q.z});let lt=new Float64Array([F.n0.x,F.n0.y,F.n0.z]),b=[z.buffer,ze.buffer,lt.buffer];O&&b.push(O.buffer);let N=new Set,G=q=>{if(!(!q||typeof q!="object"||N.has(q))){if(N.add(q),q.position instanceof Float32Array){q.bbox||d(q),b.push(q.position.buffer,q.normal.buffer),q.uv&&b.push(q.uv.buffer),q.sDir&&b.push(q.sDir.buffer),q.index&&b.push(q.index.buffer),q.bbox&&b.push(q.bbox.buffer),q.bsphere&&b.push(q.bsphere.buffer);return}Array.isArray(q)?q.forEach(G):Object.values(q).forEach(G)}};return G(Ie),{payload:{brushedPixels:z,smudgePixels:O,patFacesFlat:ze,patN0:lt,geos:Ie},transfer:b}}return{buildProboData:vi}}function Rm(n={}){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL>"u"||typeof URL.createObjectURL!="function"){let a=!1;return{promise:Promise.resolve().then(()=>a?null:Wr().buildProboData(n).payload),cancel(){a=!0}}}let e=null,t=null,i=!1,r=null,o=()=>{e&&(e.onmessage=null,e.onerror=null,e.terminate(),e=null),t&&(URL.revokeObjectURL(t),t=null)};return{promise:new Promise(a=>{r=a;try{let c=`const api=(${Wr.toString()})();self.onmessage=e=>{const r=api.buildProboData(e.data);self.postMessage(r.payload,r.transfer)};`;t=URL.createObjectURL(new Blob([c],{type:"text/javascript"})),e=new Worker(t),e.onmessage=l=>{i||(i=!0,o(),a(l.data))},e.onerror=()=>{i||(i=!0,o(),a(Wr().buildProboData(n).payload))},e.postMessage(n)}catch{i=!0,o(),a(Wr().buildProboData(n).payload)}}),cancel(){i||(i=!0,o(),r?.(null))}}}var pn=new Map;function Am(n={}){let e=!!n?.smudge,t=n?.lod==="mobile"?"mobile":"high",i=`${e}:${t}`,r=pn.get(i);if(!r){let o=Rm({smudge:e,lod:t});r={key:i,task:o,refs:0,settled:!1,data:null,promise:null},r.promise=o.promise.then(s=>s?(r.settled=!0,r.data=s,s):(pn.get(i)===r&&pn.delete(i),null)).catch(()=>(pn.get(i)===r&&pn.delete(i),null)),pn.set(i,r)}return r}typeof window<"u"&&window.addEventListener("pagehide",n=>{if(!n.persisted){for(let e of pn.values())e.task?.cancel?.();pn.clear()}});function Zh(n={}){let e=Am(n);if(e.settled){let o=!1;return{promise:Promise.resolve().then(()=>o?null:e.data),cancel(){o=!0}}}e.refs+=1;let t=!1,i=null;return{promise:new Promise(o=>{i=o,e.promise.then(s=>{t||o(s)})}),cancel(){t||(t=!0,i?.(null),e.settled||(e.refs-=1,e.refs<=0&&(pn.get(e.key)===e&&pn.delete(e.key),e.task.cancel())))}}}var _t={colors:{pearl:"#ECEAF0",sheen:"#CBBFEA",metal:"#A39BBB",metalLight:"#C9C2DC",black:"#08080b",glass:"#020203",glow:"#EFE6FF",halo:"#B9A6FF",floor:"#0b0b0f"},height:2,proportions:{head:.41,neck:.025,torso:.25,legs:.3},headExponent:2.6,headWidthRatio:1.3,screen:{bezelW:.74,bezelH:.6,bezelExp:3.6,glassW:.65,glassH:.488,glassExp:4.2,cy:-.015},seamWarp:.62,socketDepth:.008,emblemScale:.124,glow:{eyes:3.2,seams:2.3,rings:2.2},bloom:{strength:.34,radius:.5,threshold:1.5},springs:{elbow:[16,.42],wrist:[13,.38],head:[7.5,.55]},toneMapping:"AgX",exposure:1.75,surface:{orangePeel:0,brushed:.12,smudge:!1},camera:{fov:26,theta:-11,phi:-2.8,targetY:.96,frameHalfHeight:1.12,frameHalfWidth:.72},follow:{strength:1,yaw:25,pitch:12,damping:5.5},poseTime:.48,exprTime:.18},mn=Math.PI/180,na=je,rr=re,Qi=(n,e,t)=>Math.min(t,Math.max(e,n)),Xa=(n,e,t)=>{let i=Qi((t-n)/(e-n),0,1);return i*i*(3-2*i)},wm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Cm=n=>wm(n)+.22*n*Math.sin(Math.PI*n)**2,sa=_t.height,aa=_t.proportions,Jh=sa*aa.legs,nr=sa*aa.torso,Qh=sa*aa.neck,od=sa*aa.head,Vn={p:_t.headExponent,bump:od*.07};Vn.b=(od-Vn.bump)/2;Vn.a=Vn.b*_t.headWidthRatio;Vn.c=Vn.b*1.1;var $h={rx:nr*.58,ry:nr*.54,rz:nr*.5,k:.12,cy:nr*.5,shX:nr*.66,shY:nr*.74},jh=["hips","torso","neck","head","shoulderL","shoulderR","elbowL","elbowR","wristL","wristR","hipL","hipR","kneeL","kneeR","ankleL","ankleR"],Zi={shoulderL:[3,0,8],shoulderR:[3,0,-8],elbowL:[-14,0,0],elbowR:[-14,0,0],wristL:[0,-8,0],wristR:[0,8,0],hipL:[0,0,1],hipR:[0,0,-1]},ra={idle:{expression:"neutral",hands:["relaxed","relaxed"],joints:{...Zi}},wave:{expression:"happy",hands:["open","relaxed"],joints:{...Zi,torso:[0,-4,2],head:[-3,6,4],shoulderL:[-14,0,76],elbowL:[-6,0,54],wristL:[0,90,12]}},present:{expression:"happy",hands:["open","relaxed"],joints:{...Zi,torso:[0,8,0],head:[8,24,-5],shoulderL:[-22,0,70],elbowL:[0,0,14],wristL:[0,180,0]}},thumbsUp:{expression:"wink",hands:["thumbsUp","relaxed"],joints:{...Zi,torso:[0,-6,0],head:[-3,8,-7],shoulderL:[-38,0,12],elbowL:[-92,0,0],wristL:[0,-20,0]}},think:{expression:"thinking",hands:["relaxed","point"],joints:{...Zi,torso:[4,0,0],head:[-8,-12,9],shoulderR:[-40,0,-6],elbowR:[-82,0,16],wristR:[-14,24,6]}},celebrate:{expression:"happy",hands:["open","open"],joints:{...Zi,torso:[-3,0,0],head:[-10,0,0],shoulderL:[-8,0,125],shoulderR:[-8,0,-125],elbowL:[0,0,22],elbowR:[0,0,-22],wristL:[0,90,0],wristR:[0,-90,0]}},crouch:{expression:"curious",hands:["relaxed","relaxed"],lift:-.02,joints:{...Zi,torso:[8,0,0],head:[-6,4,0],shoulderL:[14,0,14],shoulderR:[14,0,-14],elbowL:[-30,0,0],elbowR:[-30,0,0],hipL:[-24,0,2],hipR:[-24,0,-2],kneeL:[46,0,0],kneeR:[46,0,0],ankleL:[-22,0,0],ankleR:[-22,0,0]}},launch:{expression:"wide",hands:["relaxed","relaxed"],lift:.015,joints:{...Zi,torso:[-4,0,0],head:[-4,2,0],shoulderL:[-18,0,24],shoulderR:[-18,0,-24],elbowL:[-24,0,0],elbowR:[-24,0,0],hipL:[4,0,2],hipR:[4,0,-2],kneeL:[6,0,0],kneeR:[6,0,0],ankleL:[10,0,0],ankleR:[10,0,0]}},tuck:{expression:"wide",hands:["relaxed","relaxed"],lift:0,joints:{...Zi,torso:[5,0,0],head:[-5,0,0],shoulderL:[-14,0,28],shoulderR:[-14,0,-28],elbowL:[-28,0,0],elbowR:[-28,0,0],hipL:[-26,0,3],hipR:[-26,0,-3],kneeL:[52,0,0],kneeR:[52,0,0],ankleL:[-14,0,0],ankleR:[-14,0,0]}},descend:{expression:"wide",hands:["open","open"],lift:0,joints:{...Zi,torso:[3,0,0],head:[5,0,0],shoulderL:[-12,0,24],shoulderR:[-12,0,-24],elbowL:[-22,0,4],elbowR:[-22,0,-4],hipL:[-10,0,2],hipR:[-10,0,-2],kneeL:[20,0,0],kneeR:[20,0,0],ankleL:[-8,0,0],ankleR:[-8,0,0]}},land:{expression:"happy",hands:["relaxed","relaxed"],lift:-.02,joints:{...Zi,torso:[7,0,0],head:[4,0,0],shoulderL:[8,0,18],shoulderR:[8,0,-18],elbowL:[-30,0,0],elbowR:[-30,0,0],hipL:[-18,0,2],hipR:[-18,0,-2],kneeL:[32,0,0],kneeR:[32,0,0],ankleL:[-14,0,0],ankleR:[-14,0,0]}},rebound:{expression:"happy",hands:["relaxed","relaxed"],lift:.01,joints:{...Zi,torso:[-2,0,0],head:[-2,0,0],shoulderL:[-4,0,12],shoulderR:[-4,0,-12],elbowL:[-20,0,0],elbowR:[-20,0,0],hipL:[-3,0,1.5],hipR:[-3,0,-1.5],kneeL:[6,0,0],kneeR:[6,0,0],ankleL:[-3,0,0],ankleR:[-3,0,0]}}},ed={open:[0,0,0,0,0],relaxed:[.22,.3,.36,.42,.2],fist:[1,1,1,1,.85],thumbsUp:[1,1,1,1,0],point:[0,1,1,1,.75]},Ji=(n,e,t=0,i=0,r=0,o=0)=>({w:n,h:e,x:t,y:i,r,arc:o}),oa={neutral:{L:Ji(50,104),R:Ji(50,104),smile:0},happy:{L:Ji(52,96,0,-8,0,1),R:Ji(52,96,0,-8,0,1),smile:1},curious:{L:Ji(56,122,-4,-6),R:Ji(62,132,4,-10,-9),smile:0},wide:{L:Ji(58,128,0,-6),R:Ji(58,128,0,-6),smile:.2},thinking:{L:Ji(44,62,24,-34),R:Ji(50,100,24,-34),smile:0},wink:{L:Ji(50,104),R:Ji(52,90,0,-6,0,1),smile:.55}},Pm=["hop","wave","present","thumbsUp","think","celebrate"],qa=n=>[n.L.w,n.L.h,n.L.x,n.L.y,n.L.r,n.L.arc,n.R.w,n.R.h,n.R.x,n.R.y,n.R.r,n.R.arc,n.smile];function sd(n,e){let t=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(n,e);return t.width=n,t.height=e,t}function Ya(n,e,t,i=!0){let r=sd(n,e);t(r.getContext("2d"),n,e);let o=new Cr(r);return i&&(o.colorSpace=ii),o}var td=n=>(e,t,i)=>{let r=e.createRadialGradient(t/2,i/2,0,t/2,i/2,t/2);n.forEach(([o,s])=>r.addColorStop(o,s)),e.fillStyle=r,e.fillRect(0,0,t,i)};function id(n,e,t){let i=e||Math.round(Math.sqrt(n.length/4)),r=new er(n,i,i);return r.wrapS=r.wrapT=Pn,r.minFilter=Si,r.magFilter=kt,r.generateMipmaps=!0,r.anisotropy=4,r.repeat.set(...t),r.needsUpdate=!0,r}function Lm(n){let e=new ni;if(e.setAttribute("position",new ci(n.position,3)),e.setAttribute("normal",new ci(n.normal,3)),n.uv&&e.setAttribute("uv",new ci(n.uv,2)),n.sDir&&e.setAttribute("sDir",new ci(n.sDir,3)),n.index&&e.setIndex(new ci(n.index,1)),n.groups)for(let t of n.groups)e.addGroup(t.start,t.count,t.materialIndex);return n.bbox&&(e.boundingBox=new Ui(new rr(n.bbox[0],n.bbox[1],n.bbox[2]),new rr(n.bbox[3],n.bbox[4],n.bbox[5]))),n.bsphere&&(e.boundingSphere=new nn(new rr(n.bsphere[0],n.bsphere[1],n.bsphere[2]),n.bsphere[3])),e}function nd(n,e=1.6){let t=new qi({color:n});return t.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vGN, vGV;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vGN = normalize(normalMatrix * normal); vGV = -mvPosition.xyz;`),i.fragmentShader=`varying vec3 vGN, vGV;
`+i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
float gf = pow(clamp(abs(dot(normalize(vGN), normalize(vGV))), 0.0, 1.0), ${e.toFixed(2)}); gl_FragColor.rgb = mix(vec3(0.06, 0.05, 0.09), gl_FragColor.rgb, gf);`)},t.customProgramCacheKey=()=>"sg"+e,t}function Dm(n,e,t,i,r,o){n.save(),n.translate(e,t),n.rotate(o*mn);let s=Math.min(i,r)/2,a=-i/2,c=-r/2;n.beginPath(),n.moveTo(a+s,c),n.arcTo(a+i,c,a+i,c+r,s),n.arcTo(a+i,c+r,a,c+r,s),n.arcTo(a,c+r,a,c,s),n.arcTo(a,c,a+i,c,s),n.closePath(),n.fill(),n.restore()}var Im=[.13,.045,-.045,-.13];function rd(n,e){let t=n.s;n.fingers.forEach((r,o)=>{let s=Qi(e[o],0,1.05);r[0].rotation.set(-Im[o]*(1-s),0,-t*s*1.25),r[1].rotation.z=-t*s*1.5,r[2].rotation.z=-t*s*1.15});let i=Qi(e[4],0,1.05);n.thumb[0].rotation.set(-.6+i*.85,0,-t*.15-t*i*.6),n.thumb[1].rotation.z=-t*i*1}var qt=()=>new Promise(n=>setTimeout(()=>n(),0));async function ad(n,e={}){let t=n,i=e.extraPoses?{...ra,...e.extraPoses}:ra,r=e.extraExpressions?{...oa,...e.extraExpressions}:oa,o=()=>e.mobile??(globalThis.matchMedia?.("(pointer: coarse)").matches||globalThis.innerWidth<=768),s=o(),a=e.lod?e.lod==="mobile":s,c=e.workerTask||Zh({smudge:_t.surface.smudge,lod:a?"mobile":"high"}),l=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")||{},p=e.reducedMotion??l.matches??!1,v=b=>{p=b.matches,ke()};l.addEventListener?.("change",v);let m=()=>e.pixelRatio||Math.min(globalThis.devicePixelRatio||1,a?1.25:2),h=e.canvas||document.createElement("canvas");!e.canvas&&t&&t.appendChild(h);let M=!a,L=a?"default":"high-performance",_=!!e.preserveDrawingBuffer||!!e.manualLoop,d={alpha:!0,depth:!0,stencil:!1,antialias:M,premultipliedAlpha:!0,preserveDrawingBuffer:_,powerPreference:L};performance.mark("probo:context:start");let R=h.getContext("webgl2",d)||h.getContext("webgl",d);if(performance.mark("probo:context:created"),R&&e.acceptContext&&!e.acceptContext(R))return l.removeEventListener?.("change",v),c.cancel(),R.getExtension("WEBGL_lose_context")?.loseContext(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),performance.mark("probo:context:declined"),null;for(let b of["EXT_color_buffer_float","WEBGL_clip_cull_distance","OES_texture_float_linear","EXT_color_buffer_half_float","WEBGL_multisampled_render_to_texture","WEBGL_render_shared_exponent","EXT_texture_filter_anisotropic","KHR_parallel_shader_compile"])R?.getExtension(b);if(performance.mark("probo:context:end"),performance.measure("probo:context","probo:context:start","probo:context:end"),await qt(),e.signal?.aborted)return l.removeEventListener?.("change",v),c.cancel(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),null;let w=null;performance.mark("probo:renderer:start");try{w=new Vo({canvas:h,context:R||void 0,antialias:M,alpha:!0,powerPreference:L,preserveDrawingBuffer:_})}catch{w=null}if(performance.mark("probo:renderer:end"),performance.measure("probo:renderer","probo:renderer:start","probo:renderer:end"),R=R||w?.getContext?.()||null,!w||!R)return w?.dispose?.(),l.removeEventListener?.("change",v),c.cancel(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),e.onContextLost?.("unavailable"),null;let E=null,V=!1,U=b=>{b.preventDefault(),E&&(E.paused=!0),V=!1,w.setAnimationLoop(null),e.onContextLost?.("lost")};if(h.addEventListener("webglcontextlost",U,!1),typeof process<"u"&&(w.debug.checkShaderErrors=!1),w.setClearColor(0,0),w.setPixelRatio(m()),w.toneMapping=_t.toneMapping==="AgX"?qn:Xn,w.toneMappingExposure=_t.exposure,w.shadowMap.enabled=!1,await qt(),e.signal?.aborted)return h.removeEventListener("webglcontextlost",U,!1),l.removeEventListener?.("change",v),c.cancel(),w.dispose(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h),null;let g=new Br,A={..._t.camera,...e.camera},oe=new ui(A.fov,1,.1,60),K=new rr(A.targetX||0,A.targetY,A.targetZ||0),I={},fe=[],_e={},Y={},me={},Me=[],he=new WeakMap,de=b=>{let N=he.get(b);return N||(N=Lm(b),he.set(b,N)),N},ge,Ee,Te=!1,We=!1,Ue=()=>We||!!e.signal?.aborted,ve=5,Fe=()=>{let b={lift:0,shiftX:0,handL:[0,0,0,0,0],handR:[0,0,0,0,0]};for(let N of jh)b[N]=[0,0,0];return b},Ve=b=>JSON.parse(JSON.stringify(b)),et=b=>Array.isArray(b)?[...b]:[...ed[b]||ed.relaxed];function Ne(b){let N=typeof b=="object"&&b?b:i[b]||ra.idle,G=Fe();if(N.joints)for(let[J,ue]of Object.entries(N.joints))G[J]=[...ue];G.lift=N.lift||0,G.shiftX=N.shiftX||0;let q=N.hands||["relaxed","relaxed"];return G.handL=et(q[0]),G.handR=et(q[1]),G}function rt(b,N,G,q){for(let J in N)if(Array.isArray(N[J]))for(let ue=0;ue<N[J].length;ue++)q[J][ue]=b[J][ue]+(N[J][ue]-b[J][ue])*G;else q[J]=b[J]+(N[J]-b[J])*G;return q}E={pose:"idle",poseStart:0,poseDur:_t.poseTime,tw:{t:1,from:Ne("idle"),to:Ne("idle")},composed:Ne("idle"),expression:"neutral",nextBlink:2.2,blinkStart:-9,doubleBlinkArmed:!1,saccadeX:0,saccadeY:0,saccadeTargetX:0,saccadeTargetY:0,nextSaccade:1.8,lastPointerMoveClock:-10,paused:!1,visible:!0,docVisible:!globalThis.document?.hidden,hopStart:-99,nodStart:-99,emote:null,lastEmote:null,flight:{pitch:0,yaw:0,scaleX:1,scaleY:1,scaleZ:1,airRatio:0,cameraDip:0}};let it=Fe(),Oe={yaw:0,pitch:0,targetYaw:0,targetPitch:0,overrideYaw:null,overridePitch:null},Je=0;function Mt(){let b=A.theta*mn,N=A.phi*mn,G=Math.cos(N);K.x=A.targetX||0,K.y=A.targetY-E.flight.cameraDip*.008,K.z=A.targetZ||0,oe.position.set(K.x+ve*G*Math.sin(b),K.y+ve*Math.sin(N),K.z+ve*G*Math.cos(b)),oe.lookAt(K)}function at(){s=o();let b=!e.fixedSize&&t?t.getBoundingClientRect():{width:0,height:0},N=Math.max(1,(e.fixedSize?e.width:b.width)||e.width||520),G=Math.max(1,(e.fixedSize?e.height:b.height)||e.height||560),q=e.overscan??0,J=N*(1+q*2),ue=G*(1+q*2),Se=m();w.setPixelRatio(Se),w.setSize(J,ue,!1),!e.overscan&&h.style&&(h.style.width="100%",h.style.height="100%",h.style.display="block"),e.trueAspect&&(oe.aspect=N/G),oe.setViewOffset(N,G,-N*q,-G*q,J,ue);let pe=Math.tan(A.fov*mn/2);ve=Math.max(A.frameHalfHeight/pe,A.frameHalfWidth/(pe*oe.aspect)),Mt()}at();let Nt=typeof ResizeObserver<"u"?new ResizeObserver(at):null;t&&Nt?.observe(t);let Ct=typeof IntersectionObserver<"u"?new IntersectionObserver(b=>{for(let N of b)E.visible=N.isIntersecting;ke()},{threshold:.02}):null,Yt=t?.closest?.("[data-hero]")||t;Yt&&Ct?.observe(Yt);let Tt=()=>{E.docVisible=!globalThis.document?.hidden,ke()};globalThis.document?.addEventListener("visibilitychange",Tt);async function Ai(b,N,G,q=null){let J=new Set,ue=performance.now();for(let Se=0;Se<b.length;Se++){let pe=b[Se];if(Ue())return J;if(q&&w.setRenderTarget(q),w.compile(pe,N,G),q&&w.setRenderTarget(null),R?.flush(),pe.material){let He=w.properties.get(pe.material)?.currentProgram;He&&J.add(He)}Se<b.length-1&&performance.now()-ue>=5&&(await qt(),ue=performance.now())}return J}async function zt(b,N=!0,G=null){if(!b||b.size===0)return;let q=new Set(b),J=performance.now()+1800;for(N&&(G&&G(),await new Promise(ue=>setTimeout(()=>ue(),8)));q.size>0&&!(Ue()||R?.isContextLost?.()||performance.now()>=J);){let ue=performance.now(),Se=!1,pe=0;for(let He of q){if(R?.isContextLost?.())break;if(He.isReady()){if(q.delete(He),He.getUniforms(),R?.flush(),Se=!0,performance.now()-ue>=4.5)break}else if(++pe>=4)break}if(Ue()||R?.isContextLost?.()||performance.now()>=J)break;!Se&&G&&G(),Se?q.size>0&&await qt():q.size>0&&await new Promise(He=>setTimeout(()=>He(),8))}}function gi(b){let N=b.index?b.index.array.byteLength:0;for(let G in b.attributes)N+=b.attributes[G].array.byteLength;return N}async function _i(b,N,G){let q=b.map(De=>De.visible);for(let De=0;De<b.length;De++)b[De].visible=!1;for(let De=0;De<G.length;De++)G[De].setDrawRange(0,0);let J=()=>{},ue=g.onBeforeRender,Se=w.autoClear,pe=w.info.autoReset;g.onBeforeRender=J,w.autoClear=!1,w.info.autoReset=!1;let He=new Set,Re=0;for(;Re<N.length&&!Ue()&&!R?.isContextLost?.();){let De=[],ct=0;for(;Re<N.length;){let nt=N[Re],bt=He.has(nt.geometry)?0:gi(nt.geometry);if(De.length>0&&(ct+bt>36e5||De.length>=28))break;He.add(nt.geometry),ct+=bt,nt.visible=!0,De.push(nt),Re++}w.render(g,oe),R?.flush();for(let nt=0;nt<De.length;nt++)De[nt].visible=!1;if(Re<N.length){if(g.onBeforeRender=ue,w.autoClear=Se,w.info.autoReset=pe,await qt(),Ue())break;g.onBeforeRender=J,w.autoClear=!1,w.info.autoReset=!1}}for(let De=0;De<G.length;De++)G[De].setDrawRange(0,1/0);for(let De=0;De<b.length;De++)b[De].visible=q[De];g.onBeforeRender=ue,w.autoClear=Se,w.info.autoReset=pe}async function xi(b){let N=_t.colors,G=_t.surface,q=Math.round(Math.sqrt(b.brushedPixels.length/4)),J=id(b.brushedPixels,q,[3,1]);w.initTexture(J);let ue=b.smudgePixels?Math.round(Math.sqrt(b.smudgePixels.length/4)):q,Se=G.smudge&&b.smudgePixels?id(b.smudgePixels,ue,[2,2]):null;if(Se&&w.initTexture(Se),R?.flush(),await qt(),Ue())return;let pe=(Re,De)=>(Re.onBeforeCompile=ct=>{ct.fragmentShader=ct.fragmentShader.replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.35));
#include <dithering_fragment>`)},Re.customProgramCacheKey=()=>De,Re);a?(I.pearl=pe(new Yi({color:N.pearl,roughness:.22,metalness:.02,envMapIntensity:.9,roughnessMap:Se}),"pearl_m"),I.metal=pe(new Yi({color:N.metal,metalness:.85,roughness:.32,normalMap:J,normalScale:new na(G.brushed,G.brushed)}),"metal_m"),I.pearlDS=I.pearl.clone(),I.pearlDS.side=ti,pe(I.pearlDS,"pearlds_m"),I.metalLight=pe(new Yi({color:N.metalLight,metalness:.55,roughness:.28,normalMap:J,normalScale:new na(G.brushed*.5,G.brushed*.5)}),"metallight_m"),I.black=pe(new Yi({color:N.black,roughness:.2,metalness:.04}),"black_m"),I.glass=new Yi({color:N.glass,roughness:.1,metalness:0,envMapIntensity:.55,emissive:16777215,emissiveIntensity:_t.glow.eyes})):(I.pearl=pe(new bn({color:N.pearl,roughness:.24,metalness:0,clearcoat:1,clearcoatRoughness:.07,sheen:.28,sheenColor:new qe(N.sheen),sheenRoughness:.42,envMapIntensity:.85,roughnessMap:Se}),"pearl"),I.metal=pe(new bn({color:N.metal,metalness:.85,roughness:.32,anisotropy:.6,normalMap:J,normalScale:new na(G.brushed,G.brushed)}),"metal"),I.pearlDS=I.pearl.clone(),I.pearlDS.side=ti,pe(I.pearlDS,"pearlds"),I.metalLight=pe(new bn({color:N.metalLight,metalness:.55,roughness:.28,anisotropy:.5,normalMap:J,normalScale:new na(G.brushed*.5,G.brushed*.5)}),"metallight"),I.black=pe(new bn({color:N.black,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.06}),"black"),I.glass=new bn({color:N.glass,roughness:.1,metalness:0,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.55,emissive:16777215,emissiveIntensity:_t.glow.eyes})),I.glass.onBeforeCompile=Re=>{Re.fragmentShader=Re.fragmentShader.replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.1)) + totalEmissiveRadiance;
#include <dithering_fragment>`)},I.glass.customProgramCacheKey=()=>a?"glass_m":"glass";let He=new qe(N.glow).lerp(new qe(N.halo),.3);I.glow=nd(He.clone().multiplyScalar(_t.glow.rings),1.5),I.seam=nd(new qe(N.glow).lerp(new qe(N.halo),.45).multiplyScalar(_t.glow.seams),1.4),I.groove=new Yi({color:1446942,roughness:.55}),I.emblemMetal=pe(I.metal.clone(),a?"emetal_m":"emetal"),I.emblemMetal.emissive=new qe(N.halo),I.emblemMetal.emissiveIntensity=.38,I.emblemMetal.color.set(N.metalLight),I.emblemMetal.roughness=.26,a||(I.emblemMetal.clearcoat=.5,I.emblemMetal.clearcoatRoughness=.1),I.emblemRim=I.metal.clone(),I.emblemRim.emissive=new qe(N.halo),I.emblemRim.emissiveIntensity=1.65,I.emblemRim.onBeforeCompile=Re=>{Re.fragmentShader=Re.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance *= pow(clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 1.35);`).replace("#include <dithering_fragment>",`gl_FragColor.rgb = min(gl_FragColor.rgb - totalEmissiveRadiance, vec3(1.2)) + totalEmissiveRadiance;
#include <dithering_fragment>`)},I.emblemRim.customProgramCacheKey=()=>a?"erim_m":"erim",fe.push(...Object.values(I))}let Z=null;async function vi(){let b=new Br;b.background=new qe(328966);let N=Ya(128,128,(Ze,ft,wt)=>{Ze.fillStyle="#000",Ze.fillRect(0,0,ft,wt),Ze.shadowColor="#fff",Ze.shadowBlur=18,Ze.fillStyle="#fff",Ze.fillRect(20,20,ft-40,wt-40);let $i=Ze.createRadialGradient(ft/2,wt/2,0,ft/2,wt/2,ft/2);$i.addColorStop(0,"rgba(255,255,255,0.25)"),$i.addColorStop(1,"rgba(0,0,0,0.25)"),Ze.shadowBlur=0,Ze.fillStyle=$i,Ze.fillRect(0,0,ft,wt)},!1),G=[],q=(Ze,ft,wt,$i,Xo=16777215)=>{let qo=new It(new Mn(Ze,ft),new qi({map:N,color:new qe(Xo).multiplyScalar($i),side:ti}));qo.position.set(...wt),qo.lookAt(0,0,0),b.add(qo),G.push(qo)};q(5,3.6,[4.5,4,5],2.4),q(.7,6.5,[-6,1,1.5],2.8),q(2.4,2.4,[0,7,.5],1.8),q(.8,5.5,[1.5,1.5,-6],.9,15262463);let J=new It(new Oo(9,32),new qi({color:new qe(10130600).multiplyScalar(.03),side:ti}));J.rotation.x=-Math.PI/2,J.position.y=-3,b.add(J),G.push(J);let ue=new It(new Bo(12,32,16),new qi({color:new qe(1710114).multiplyScalar(.18),side:Lt}));if(b.add(ue),G.push(ue),await qt(),Ue())return b.traverse(Ze=>{Ze.geometry?.dispose(),Ze.material?.dispose()}),N.dispose(),!1;let Se=new kn(w),pe=!1;Z=()=>{pe||(pe=!0,Se.dispose(),b.traverse(Ze=>{Ze.geometry?.dispose(),Ze.material?.dispose()}),N.dispose())},Se._setSize(256);let He=Se._allocateTarget(),Re=Se._getSourceTarget(!0);Ee=He,g.environment=He.texture,w.initTexture(N),w.initRenderTarget(He),w.initRenderTarget(Re),Se._renderCube=()=>{},Se._blur(Re,.02),Se._applyPMREM({texture:{mipmaps:[1]}}),delete Se._renderCube;let De=[Se._blurMaterial,Se._ggxMaterial,Se._integrationMaterial].filter(Boolean).map(Ze=>{let ft=new It(Se._boxMesh.geometry,Ze);return b.add(ft),ft});if(R?.flush(),await qt(),Ue())return Z(),!1;let ct=await Ai([G[0],J,ue,...De],Se._cubeCamera.children[0],b,Re);for(let Ze of De)b.remove(Ze);if(Ue()||(await zt(ct,!0,e.onIdlePoll),Ue())||(await qt(),Ue()))return Z(),!1;Re.texture.mipmapsAutoUpdate=!1;let nt=w.autoClear,bt=w.autoClearColor,St=w.autoClearDepth,ht=w.autoClearStencil;if(w.autoClear=w.autoClearColor=w.autoClearDepth=w.autoClearStencil=!0,new hn(.1,100,Re).update(w,b),w.autoClear=nt,w.autoClearColor=bt,w.autoClearDepth=St,w.autoClearStencil=ht,Re.texture.mipmapsAutoUpdate=!0,R?.flush(),await qt(),Ue())return Z(),!1;let Xt=Se._renderCube;return Se._renderCube=(Ze,ft,wt)=>{Ze===He&&Xt.call(Se,Ze,ft,wt)},Se._blur(He,.02),delete Se._renderCube,R?.flush(),await qt(),Ue()||(Se._renderCube=(Ze,ft,wt)=>{Ze===Re&&Xt.call(Se,Ze,ft,wt)},Se._blur(He,.02),delete Se._renderCube,R?.flush(),await qt(),Ue())||(Se._renderCube=(Ze,ft,wt)=>{ft<=1&&Xt.call(Se,Ze,ft,wt)},Se._applyPMREM(He),delete Se._renderCube,R?.flush(),await qt(),Ue())?(Z(),!1):(Se._renderCube=(Ze,ft,wt)=>{ft>1&&Xt.call(Se,Ze,ft,wt)},Se._applyPMREM(He),delete Se._renderCube,Z(),R?.flush(),await qt(),!0)}function D(b,N,G=0,q=0,J=0){let ue=new Zt;return ue.name=b,ue.position.set(G,q,J),N.add(ue),_e[b]=ue,ue}function u(b,N,G,q){let J=new It(b,N);return J.castShadow=J.receiveShadow=!0,G.add(J),q&&(J.name=q,Y[q]=J),J}function T(b,N,G,q,J){ge??=de(J);let ue=I.glow.clone();fe.push(ue);let Se=u(ge,ue,b);Se.position.set(N,G,q),Se.castShadow=!1,Me.push({mat:ue,base:ue.color.clone(),phase:Me.length*1.9})}function z(b,N,G,q,J,ue,Se,pe=0,He){for(let Re of[1,-1]){let De=new Zt;De.position.x=Re*G,De.rotation.z=-Re*Math.PI/2,b.add(De),u(de(Re>0?q:ue),I.black,De,N+(Re>0?"DiscA":"DiscB")),u(de(Re>0?J:Se),I.metal,De).position.y=.0115,(!pe||Re===pe)&&T(De,0,.012,0,He)}}function O(b,N,G,q,J,ue){u(de(G),I.pearl,b,N),u(de(q),I.metal,b).position.y=(J-J*.045)*Math.cos(ue)}let F={ctx:null,tex:null,cur:qa(oa.neutral),from:null,to:null,t:1,last:[]};function x(b,N,G,q){let J=F.ctx;J.save(),a&&J.scale(.5,.5),J.globalAlpha=1,J.shadowBlur=0,J.fillStyle="#000",J.fillRect(0,0,512,384),J.fillStyle="rgba(190,175,255,0.045)";for(let ue=0;ue<384;ue+=4)J.fillRect(0,ue,512,1.5);J.fillStyle=J.strokeStyle="#F2ECFF",J.shadowColor="rgba(185,166,255,0.95)",J.shadowBlur=a?13:26,J.lineCap="round";for(let ue=0;ue<2;ue++){let[Se,pe,He,Re,De,ct]=b.slice(ue*6,ue*6+6),nt=256+(ue?105:-105)+He+G,bt=184+Re+q;if(ct<.999&&(J.globalAlpha=1-ct,Dm(J,nt,bt,Se,Math.max(6,pe*N),De)),ct>.001){J.globalAlpha=ct;let St=Se*.95;J.lineWidth=Se*.42,J.beginPath(),J.arc(nt,bt+St*.5,St,Math.PI*1.2,Math.PI*1.8),J.stroke()}}b[12]>.001&&(J.globalAlpha=b[12],J.lineWidth=12,J.beginPath(),J.arc(256+G*.7,226+q*.7,34,Math.PI*.2,Math.PI*.8),J.stroke()),J.globalAlpha=1,J.restore()}function f(b,N){let G=new Zt;G.position.y=Vn.b-.015,b.add(G),u(de(N.headShell),I.pearl,G,"headShell");let ue=sd(a?256:512,a?192:384);F.ctx=ue.getContext("2d"),F.tex=new Cr(ue),F.tex.colorSpace=ii,F.tex.anisotropy=a?2:4,u(de(N.bezel),I.black,G,"bezel"),I.glass.emissiveMap=F.tex,u(de(N.glass),I.glass,G,"glass"),x(F.cur,1,0,0),F.last=[...F.cur,1,0,0],w.initTexture(F.tex),R?.flush();let Se=de(N.earCup),pe=de(N.earCollar),He=de(N.earDisc),Re=de(N.earRing);for(let De of["L","R"]){let ct=De==="L"?1:-1,nt=new Zt;nt.position.set(ct*(Vn.a-.045),0,-.01),nt.rotation.z=-ct*Math.PI/2,G.add(nt),u(pe,I.pearl,nt,"earCollar"+De).position.y=.02,u(Se,I.metal,nt,"earCup"+De),u(He,I.metalLight,nt).position.y=.111;let bt=u(Re,I.glow,nt);bt.rotation.x=Math.PI/2,bt.position.y=.1165}return G}function C(b,N){let{geos:G,patFacesFlat:q,patN0:J}=N,ue=u(de(G.torsoShell),I.pearl,b,"torsoShell");if(u(de(G.collar),I.metal,b,"collar"),u(de(G.waistBand),I.metal,b,"waistBand"),!a&&G.torsoShell.sDir){let Se=[];for(let De=0;De<q.length;De+=3)Se.push(new rr(q[De],q[De+1],q[De+2]));let pe=new rr(J[0],J[1],J[2]),He=I.pearl.clone(),Re=new qe(_t.colors.glow).lerp(new qe(_t.colors.halo),.42).multiplyScalar(_t.glow.seams);He.onBeforeCompile=De=>{De.uniforms.uFaces={value:Se},De.uniforms.uN0={value:pe},De.uniforms.uWarp={value:_t.seamWarp},De.uniforms.uSeamCol={value:Re},De.vertexShader=`attribute vec3 sDir;
varying vec3 vSDir;
`+De.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSDir = sDir;`),De.fragmentShader=`uniform vec3 uFaces[32], uN0, uSeamCol;
uniform float uWarp;
varying vec3 vSDir;
`+De.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
#include <dithering_fragment>`)},He.customProgramCacheKey=()=>"torsoSeams",fe.push(He),ue.material=He}Y.seams=ue,u(de(G.emblemChevron),I.emblemMetal,b,"emblemChevron"),u(de(G.emblemRim),I.emblemRim,b,"emblemRim"),u(de(G.emblemFill),I.pearl,b,"emblemFill")}function Q(b,N){u(de(N.neck),I.black,b,"neck").position.y=Qh/2,u(de(N.neckCup),I.pearl,b,"neckCup").position.y=-.006,u(de(N.neckRing),I.metal,b).position.y=.022,T(b,0,.033,.151,N.dotGeo)}function X(b,N,G){let q=b==="L"?1:-1,J=new Zt;J.name="hand"+b,J.scale.setScalar(1.55),N.add(J),u(de(G.palm),I.pearl,J,"palm"+b).position.y=-.047;let ue=de(G.fingerRing),Se=[.0345,.0115,-.0115,-.0345],pe=[1,1.08,1,.86],He=[.024,.02,.016],Re=[],De=0;for(let St=0;St<4;St++){let ht=[],Ft=J,Xt=0;for(let Ze=0;Ze<3;Ze++){let ft=new Zt;ft.position.set(Ze?0:-q*.002,Ze?-Xt:-.086,Ze?0:Se[St]),Ft.add(ft);let wt=He[Ze]*pe[St],$i=.0122-6e-4*Ze;if(u(de(G.fingerCaps[De++]),I.pearl,ft,Ze?null:`finger${b}${St}`).position.y=-wt/2-$i*.2,!Ze){let Xo=u(ue,I.glow,ft);Xo.rotation.x=Math.PI/2,Xo.position.y=-.004}ht.push(ft),Ft=ft,Xt=wt+$i*.6}Re.push(ht)}let ct=[],nt=J,bt=0;for(let St=0;St<2;St++){let ht=new Zt;ht.position.set(St?0:-q*.011,St?-bt:-.03,St?0:.05),nt.add(ht);let Ft=[.019,.015][St],Xt=.0135-.001*St;u(de(G.thumbCaps[St]),I.pearl,ht,St?null:"thumb"+b).position.y=-Ft/2-Xt*.2,ct.push(ht),nt=ht,bt=Ft+Xt*.6}return{s:q,fingers:Re,thumb:ct}}function j(b,N,G,q){let J=b==="L"?1:-1,ue=D("shoulder"+b,N,J*$h.shX,$h.shY,0),Se=.085;u(de(G.shoulderBall),I.black,ue,"shoulderBall"+b);let pe=new Zt;pe.position.set(J*.018,.014,0),ue.add(pe),O(pe,"pauldron"+b,G.pauldronCup,G.pauldronRing,.108,.6*Math.PI);let He=new rr(J*.55,-.36,.75).normalize().multiplyScalar(Se);T(ue,He.x,He.y,He.z,q),u(de(G.upperArm),I.pearl,ue,"upperArm"+b).position.y=-.005;let Re=new Zt;Re.position.y=-.2,ue.add(Re),z(Re,"elbow"+b,.082,G.elbowPuckA,G.elbowRingA,G.elbowPuckB,G.elbowRingB,J,q);let De=D("elbow"+b,ue,0,-.2,0);u(de(G.elbowCore),I.black,De,"elbowCore"+b),u(de(G.forearm),I.pearl,De,"forearm"+b).position.y=.02,u(de(G.cuff),I.metal,De,"cuff"+b).position.y=-.15,u(de(G.cuffRing),I.glow,De).position.y=-.166;let ct=D("wrist"+b,De,0,-.205,0);u(de(G.wristBall),I.black,ct,"wristBall"+b),u(de(G.wristRing),I.metal,ct).position.y=-.012,me[b]=X(b,ct,G)}function $(b,N,G,q){let J=b==="L"?1:-1,ue=.165,Se=Jh/.61,pe=new Zt;pe.position.set(J*ue,0,0),pe.scale.setScalar(Se),N.add(pe),O(pe,"hipCup"+b,G.hipCup,G.hipCupRing,.13,.62*Math.PI);let He=D("hip"+b,N,J*ue,0,0);He.scale.setScalar(Se),u(de(G.hipBall),I.black,He,"hipBall"+b),T(He,J*.02,-.052,.104,q),u(de(G.thigh),I.pearl,He,"thigh"+b).position.y=-.055;let Re=new Zt;Re.position.y=-.16,He.add(Re),z(Re,"knee"+b,.11,G.kneePuckA,G.kneeRingA,G.kneePuckB,G.kneeRingB,J,q);let De=D("knee"+b,He,0,-.16,0);u(de(G.kneeCore),I.black,De,"kneeCore"+b),u(de(G.shin),I.pearl,De,"shin"+b).position.y=.025;let ct=D("ankle"+b,De,0,-.065,0);u(de(G.ankleRing),I.black,ct,"ankleRing"+b).position.y=-.02,u(de(G.ankleGlow),I.glow,ct).position.y=-.012,u(de(G.ankleMetal),I.metal,ct).position.y=-.03,T(ct,0,-.022,.087,q);let nt=new Zt;nt.position.y=-.385,ct.add(nt),u(de(G.boot),I.pearl,nt,"boot"+b),u(de(G.bootCap),I.black,nt).position.y=.34,u(de(G.bootCollar),I.pearl,nt).position.y=.345,u(de(G.toe),I.pearl,nt,"toe"+b),u(de(G.sole),I.black,nt,"sole"+b),u(de(G.soleGlow),I.glow,nt)}async function B(b){let{geos:N}=b,G=D("root",g),q=D("hips",G,0,Jh,0),J=D("torso",q),ue=D("neck",J,0,nr,0),Se=D("head",ue,0,Qh,0);return f(Se,N),Q(ue,N),await qt(),Ue()||(C(J,b),j("L",J,N.armL,N.dotGeo),j("R",J,N.armR,N.dotGeo),await qt(),Ue())||($("L",q,N.legL,N.dotGeo),$("R",q,N.legR,N.dotGeo)),G}let k=new Map;function se(b){if(k.has(b))return k.get(b);let N=b.clone(),G=b.onBeforeCompile,q=b.customProgramCacheKey?b.customProgramCacheKey():"";return N.transparent=!0,N.onBeforeCompile=J=>{G&&G(J),J.vertexShader=`varying float vMirY;
`+J.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vMirY = (modelMatrix * vec4(transformed, 1.0)).y;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
{ vec3 wn = (vec4(transformedNormal, 0.0) * viewMatrix).xyz; wn.y = -wn.y; transformedNormal = normalize((viewMatrix * vec4(wn, 0.0)).xyz); }`),J.fragmentShader=`varying float vMirY;
`+J.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a *= smoothstep(-0.14, -0.005, vMirY) * 0.24;`)},N.customProgramCacheKey=()=>"mirror_"+q,k.set(b,N),fe.push(N),N}let y=null,P=null,W=null,te=null,ee=null,ce=[],ye=[],Ae=[],ne=[];function be(b,N=_t.poseTime){let G=typeof b=="object"&&b!==null,q=G?b:i[b];q&&(E.tw={t:0,from:Ve(E.composed),to:Ne(q)},E.pose=G?q.name||"custom":b,E.poseStart=Je,E.poseDur=Math.max(.06,N),q.expression&&Ce(q.expression))}function Ce(b){let N=typeof b=="object"&&b!==null,G=N?b:r[b];G&&(F.from=F.cur.slice(),F.to=qa(G),F.t=0,E.expression=N?G.name||"custom":b)}function xe(b,N){let G=typeof b=="object"&&b!==null,q=G?b:i[b];if(!q)return;let J=Ne(q);E.tw={t:1,from:Ve(J),to:Ve(J)},E.composed=Ve(J),E.pose=G?q.name||"custom":b,E.poseStart=Je-2,E.poseDur=.06;for(let pe of Object.keys(ot))delete ot[pe];let ue=N||q.expression,Se=typeof ue=="object"&&ue?ue:r[ue];Se&&(F.cur=qa(Se),F.from=F.cur.slice(),F.to=F.cur.slice(),F.t=1,E.expression=typeof ue=="string"?ue:"custom")}function Xe(b,N,G,q,J){let ue=p?.25:1;switch(b){case"idle":{let Se=Math.sin(G*2*Math.PI/5.5),pe=2.2*Se*ue*J,He=Math.sin(G*1.42)*ue*J;for(let Re of["L","R"])q["hip"+Re][2]+=pe,q["ankle"+Re][2]-=pe;q.shiftX-=Math.sin(pe*mn)*.22,q.torso[2]-=pe*.7,q.head[2]-=pe*.4,q.shoulderL[2]+=1*He,q.shoulderR[2]-=1*He,q.kneeL[0]+=Math.max(0,Se)*5*ue*J,q.kneeR[0]+=Math.max(0,-Se)*5*ue*J,q.wristL[2]+=Math.sin(G*1.1)*4*ue*J,q.wristR[2]+=Math.sin(G*1.1+1.3)*4*ue*J,q.elbowL[0]+=Math.sin(G*.8)*2.5*ue*J,q.elbowR[0]+=Math.sin(G*.8+1)*2.5*ue*J;break}case"wave":{let Se=Xa(.18,.42,N),pe=Math.max(0,N-.2)*(Math.PI*2);q.elbowL[2]-=Math.sin(pe)*14*ue*J*Se,q.wristL[2]-=Math.sin(pe-.5)*15*ue*J*Se;break}case"present":q.shoulderL[2]+=Math.sin(G*1.2)*1.5*ue*J;break;case"thumbsUp":q.elbowL[0]+=Math.sin(N*3)*3*ue*J;break;case"think":q.head[2]+=Math.sin(G*1.3)*2*ue*J;break;case"inspect":case"listen":case"analyze":case"organize":case"point":case"pointLeft":case"deploy":{let Se=Math.sin(G*1.42)*ue*J;q.shoulderL[2]+=.8*Se,q.shoulderR[2]-=.8*Se,q.wristL[2]+=Math.sin(G*1.05)*1.6*ue*J,q.wristR[2]+=Math.sin(G*1.05+1.1)*1.6*ue*J;break}}}let Ke={elbowL:"elbow",elbowR:"elbow",wristL:"wrist",wristR:"wrist",head:"head"},ot={};function jt(b){if(b!==0)for(let[N,G]of Object.entries(Ke)){let[q,J]=_t.springs[G],ue=it[N],Se=ot[N]??={p:[...ue],v:[0,0,0]};if(p||b<=0){Se.p=[...ue],Se.v=[0,0,0];continue}let pe=Math.max(1,Math.ceil(b*120)),He=b/pe;for(let Re=0;Re<pe;Re++)for(let De=0;De<3;De++)Se.v[De]+=(q*q*(ue[De]-Se.p[De])-2*J*q*Se.v[De])*He,Se.p[De]+=Se.v[De]*He;for(let Re=0;Re<3;Re++)ue[Re]=Se.p[Re]}}function Mi(){for(let b of Me){let N=p?.95:.7+.45*(.5+.5*Math.sin(Je*2.2+b.phase));b.mat.color.copy(b.base).multiplyScalar(N),b.mmat?.color.copy(b.base).multiplyScalar(N)}}function Et(b){if(!_e.root)return;if(E.emote){let nt=Je-E.emote.start;!E.emote.returning&&nt>=E.emote.hold&&(E.emote.returning=!0,be("idle",.48),Ce("neutral")),nt>=E.emote.hold+.48&&(E.emote=null)}let N=E.tw;N.t=Math.min(1,N.t+b/E.poseDur),rt(N.from,N.to,Cm(N.t),it);let G=Je-E.poseStart;Xe(E.pose,G,Je,it,Xa(0,1,G/E.poseDur)),rt(it,it,0,E.composed);let q=Je-E.hopStart;if(q>=0&&q<.65&&!p){let nt=Math.exp(-(((q-.08)/.06)**2))+.65*Math.exp(-(((q-.54)/.07)**2)),bt=q>.14&&q<.48?Math.sin(Math.PI*(q-.14)/.34):0;it.lift+=.16*bt-.045*nt;for(let St of["L","R"])it["hip"+St][0]-=26*nt,it["knee"+St][0]+=48*nt,it["ankle"+St][0]-=22*nt;it.shoulderL[2]+=22*bt,it.shoulderR[2]-=22*bt}let J=Je-E.nodStart;J>=0&&J<.55&&(it.head[0]+=Math.sin(J/.55*Math.PI*2)*8.5*(1-J/.55));let ue=p?0:1;it.head[1]+=Math.sin(Je*.46)*1.8*ue,it.head[2]+=Math.sin(Je*.35+1)*1.1*ue;let Se=Oe.overrideYaw!==null?Oe.overrideYaw:Oe.targetYaw,pe=Oe.overridePitch!==null?Oe.overridePitch:Oe.targetPitch,He=b>0?1-Math.exp(-b*_t.follow.damping):1;Oe.yaw+=(Se-Oe.yaw)*He,Oe.pitch+=(pe-Oe.pitch)*He,it.torso[1]+=Oe.yaw*.22,it.torso[0]-=Oe.pitch*.12,it.neck[1]+=Oe.yaw*.14,it.neck[0]-=Oe.pitch*.08,it.head[1]+=Oe.yaw*.72,it.head[0]-=Oe.pitch*.82,jt(b);for(let nt of jh)_e[nt].rotation.set(it[nt][0]*mn,it[nt][1]*mn,it[nt][2]*mn);let Re=E.flight;_e.root.position.set(it.shiftX,it.lift,0),_e.root.rotation.set(Re.pitch*mn,Re.yaw*mn,0),_e.root.scale.set(Re.scaleX,Re.scaleY,Re.scaleZ);let De=Math.sin(Je*1.42)*ue;_e.torso.scale.set(1+.0045*De,1+.01*De,1+.0045*De),rd(me.L,it.handL),rd(me.R,it.handR);let ct=Math.max(0,it.lift)+Re.airRatio*.5;if(W){let nt=Qi(1-ct*1.65,.08,1);if(W.position.x=it.shiftX,W.material.opacity=.88*nt,W.scale.setScalar(Qi(1-Re.airRatio*.45+Math.max(0,it.lift)*1.2,.45,1.3)),te&&ee){let bt=Qi(1-ct*2.4,0,1);te.position.x=it.shiftX+.165,ee.position.x=it.shiftX-.165,te.material.opacity=.94*bt,ee.material.opacity=.94*bt}}P&&(P.visible=Re.airRatio<.08)}function ei(b){if(!F.ctx)return;if(F.t<1){F.t=Math.min(1,F.t+(b||.016)/_t.exprTime);let Se=Xa(0,1,F.t);for(let pe=0;pe<F.cur.length;pe++)F.cur[pe]=F.from[pe]+(F.to[pe]-F.from[pe])*Se}Je>E.nextBlink&&(E.blinkStart=Je,!E.doubleBlinkArmed&&Math.random()<.18?(E.doubleBlinkArmed=!0,E.nextBlink=Je+.22):(E.doubleBlinkArmed=!1,E.nextBlink=Je+3.4+Math.random()*3));let N=(Je-E.blinkStart)/.155,G=1;if(N>=0&&N<1&&(G=1-.93*(N<.36?Math.sin(N/.36*(Math.PI*.5)):Math.cos((N-.36)/.64*(Math.PI*.5)))),!p&&b>0){let Se=Je-E.lastPointerMoveClock>.65&&Oe.overrideYaw===null;Se&&Je>E.nextSaccade?(E.saccadeTargetX=(Math.random()*2-1)*5,E.saccadeTargetY=(Math.random()*2-1)*3.4,E.nextSaccade=Je+2.4+Math.random()*2.4):Se||(E.saccadeTargetX=0,E.saccadeTargetY=0);let pe=Math.min(1,b*14);E.saccadeX+=(E.saccadeTargetX-E.saccadeX)*pe,E.saccadeY+=(E.saccadeTargetY-E.saccadeY)*pe}else p&&(E.saccadeX=0,E.saccadeY=0);let q=Qi(Oe.yaw/_t.follow.yaw,-1,1)*20+E.saccadeX,J=Qi(-Oe.pitch/_t.follow.pitch,-1,1)*12+E.saccadeY,ue=[...F.cur,G,q,J];ue.some((Se,pe)=>!(Math.abs(Se-F.last[pe])<.02))&&(x(F.cur,G,q,J),F.last=ue,F.tex.needsUpdate=!0)}let si=new Ui;function Wt(){if(!(!P||!P.visible)){for(let b=0;b<Ae.length;b++){let[N,G]=Ae[b];G.position.copy(N.position),G.quaternion.copy(N.quaternion),G.scale.copy(N.scale)}P.position.set(y.position.x,-y.position.y,y.position.z),P.quaternion.copy(y.quaternion),P.scale.set(E.flight.scaleX,-E.flight.scaleY,E.flight.scaleZ)}}function Rt(){if(!(!P||!P.visible))for(let b=0;b<ne.length;b++){let N=ne[b];N.geometry.boundingBox||N.geometry.computeBoundingBox();let G=si.copy(N.geometry.boundingBox).applyMatrix4(N.matrixWorld).max.y>-.14;N.visible=G,G&&!N.userData.mirrored&&(N.material=se(N.material),N.userData.mirrored=!0)}}g.onBeforeRender=Rt;function Jt(b){Je+=b,Mt(),Et(b),Mi(),ei(b),e.onBeforeRenderStep?.(Je,b),Wt(),w.render(g,oe),e.onAfterRenderStep?.(E)}let we=performance.now();function ke(){let b=Te&&!We&&!e.manualLoop&&!E.paused&&(!p||!!E.emote)&&E.visible&&E.docVisible;b!==V&&(V=b,we=performance.now(),w.setAnimationLoop(b?st:null))}function st(b){if(a&&E.pose==="idle"&&E.tw.t>=1&&!E.emote&&E.flight.airRatio===0&&Je-E.hopStart>.7&&b-we<31)return;let N=Math.max(0,Math.min(.05,(b-we)/1e3));we=b,!E.paused&&(!p||E.emote)&&E.visible&&E.docVisible&&(Jt(N),ke())}function Qe(){if(We)return;We=!0,E.paused=!0,c.cancel(),Z?.(),w.setAnimationLoop(null),h.removeEventListener("webglcontextlost",U,!1),Nt?.disconnect(),Ct?.disconnect(),l.removeEventListener?.("change",v),globalThis.document?.removeEventListener("visibilitychange",Tt),Ee?.dispose();let b=new Set,N=new Set(fe),G=new Set;F.tex&&G.add(F.tex),g.traverse(q=>{q.geometry&&b.add(q.geometry),q.material&&N.add(q.material)}),N.forEach(q=>{for(let J of Object.values(q))J?.isTexture&&G.add(J);q.dispose()}),b.forEach(q=>q.dispose()),G.forEach(q=>q.dispose()),w.dispose(),!e.canvas&&h.parentNode&&h.parentNode.removeChild(h)}let Ye={canvas:h,renderer:w,scene:g,camera:oe,state:E,POSES:ra,EXPR:oa,poseLib:i,exprLib:r,materials:I,joints:_e,parts:Y,hands:me,get mirror(){return P},mobileLite:a,setPose:be,setExpression:Ce,resetPoseImmediate:xe,setPointerNormalized(b,N){let G=Qi(b*_t.follow.yaw,-_t.follow.yaw,_t.follow.yaw),q=Qi(N*_t.follow.pitch,-_t.follow.pitch,_t.follow.pitch);(Math.abs(G-Oe.targetYaw)>.15||Math.abs(q-Oe.targetPitch)>.15)&&(E.lastPointerMoveClock=Je),Oe.targetYaw=G,Oe.targetPitch=q},glanceAt(b,N,G=!1){Oe.overrideYaw=b===null?null:Qi(b,-_t.follow.yaw,_t.follow.yaw),Oe.overridePitch=N===null?null:Qi(N,-_t.follow.pitch,_t.follow.pitch),G&&(E.nodStart=Je)},triggerBlink(){E.blinkStart=Je,E.nextBlink=Je+3.4+Math.random()*3},triggerHop(){E.hopStart=Je,Ce("happy")},triggerEmote(){if(E.emote||E.paused||!E.docVisible||!E.visible)return null;let b=Pm.filter(q=>q!==E.lastEmote),N=b[Math.floor(Math.random()*b.length)],G=N==="hop"?.65:1.35;return Oe.overrideYaw=null,Oe.overridePitch=null,E.lastEmote=N,E.emote={name:N,start:Je,hold:G,returning:!1},N==="hop"?(E.hopStart=Je,Ce("happy")):be(N,.34),ke(),N},setFlight(b){Object.assign(E.flight,b)},setCamera(b,N){b&&Object.assign(A,b),N!==void 0&&(e.overscan=N),oe.fov=A.fov,at()},setContainer(b,N,G){if(!We){if(t&&t!==b&&(Nt?.unobserve(t),Ct?.unobserve(t)),t=b||null,N!==void 0&&(e.width=N),G!==void 0&&(e.height=G),!e.canvas&&t&&h.parentNode!==t&&t.appendChild(h),t){Nt?.observe(t),Ct?.observe(t);let q=t.getBoundingClientRect();E.visible=q.bottom>-120&&q.top<(globalThis.innerHeight||900)+120}at(),ke()}},setPaused(b){E.paused=!!b,ke()},setVisibility(b,N){E.visible=!!b,E.docVisible=!!N,ke()},setReducedMotion(b){p=!!b,ke()},resizeView(b,N,G,q){Object.assign(e,{width:b,height:N,pixelRatio:G,mobile:q}),at()},renderOnce(b=.016,N=1){if(!We){for(let G=0;G<N-1;G++)Je+=b,Mt(),Et(b),Mi(),ei(b),e.onBeforeRenderStep?.(Je,b);Jt(b)}},resize:at,destroy:Qe};if(Ue())return Qe(),Ye;performance.mark("probo:env:start");let At=await vi();if(performance.mark("probo:env:end"),performance.measure("probo:env","probo:env:start","probo:env:end"),Ue()||!At)return Qe(),Ye;let ut=await c.promise;if(Ue()||!ut||(performance.mark("probo:materials:start"),await xi(ut),performance.mark("probo:materials:end"),performance.measure("probo:materials","probo:materials:start","probo:materials:end"),await qt(),Ue())||(performance.mark("probo:geometry:start"),y=await B(ut),Ue()))return Qe(),Ye;let Dt=!e.posterCutout;if(!a&&!e.posterCutout&&e.mirror!==!1){P=y.clone(!0),y.traverse(b=>ce.push(b)),P.traverse(b=>{ye.push(b),b.isMesh&&(b.castShadow=b.receiveShadow=!1,b.material=se(b.material),b.userData.mirrored=!0,b.visible=!0,ne.push(b))});for(let b=1;b<ce.length;b++)ce[b].isMesh||Ae.push([ce[b],ye[b]]);if(g.add(P),Et(0),Wt(),P.updateMatrixWorld(!0),Me.forEach(b=>{b.mmat=k.get(b.mat)}),await qt(),Ue())return Qe(),Ye}else Et(0);if(Dt){let{geos:b}=ut,N=Ya(256,256,td([[0,"rgba(0,0,0,0.88)"],[.42,"rgba(0,0,0,0.52)"],[.75,"rgba(0,0,0,0.18)"],[1,"rgba(0,0,0,0)"]]));w.initTexture(N),W=new It(de(b.contactShadow),new qi({map:N,transparent:!0,depthWrite:!1,opacity:.88})),W.rotation.x=-Math.PI/2,W.position.set(0,.002,.04),W.renderOrder=2,g.add(W);let G=Ya(128,128,td([[0,"rgba(0,0,0,0.96)"],[.55,"rgba(0,0,0,0.78)"],[.82,"rgba(0,0,0,0.28)"],[1,"rgba(0,0,0,0)"]]));w.initTexture(G),R?.flush();let q=de(b.soleShadow);te=new It(q,new qi({map:G,transparent:!0,depthWrite:!1,opacity:.94})),te.rotation.x=-Math.PI/2,te.position.set(.165,.004,.045),te.renderOrder=3,g.add(te),ee=new It(q,te.material),ee.rotation.x=-Math.PI/2,ee.position.set(-.165,.004,.045),ee.renderOrder=3,g.add(ee)}let Gt=new On(16775924,2.35);Gt.position.set(2.8,4.6,3.4),Gt.target.position.set(0,1,0);let Pt=new On(14470143,1.62);Pt.position.set(-3.2,3,-3.6);let Ut=new On(12166911,.82);Ut.position.set(3.2,1.8,-3);let S=new On(12166911,.38);S.position.set(0,-2.4,1.8);let H=new zo(16184319,723220,.3);if(g.add(Gt,Gt.target,Pt,Ut,S,H),performance.mark("probo:geometry:end"),performance.measure("probo:geometry","probo:geometry:start","probo:geometry:end"),await qt(),Ue())return Qe(),Ye;performance.mark("probo:compile:start");let le=[],ie=[],ae=[],Le=[],Ge=new Set,Pe=new Set,Ie=new Set,ze=new Set;g.traverse(b=>{if(b.isMesh&&(le.push(b),b.geometry&&!Ie.has(b.geometry)&&(Ie.add(b.geometry),Le.push(b.geometry)),b.visible&&b.material)){let N=`${b.material.type}:${!!b.material.map}:${b.material.side}:${b.material.customProgramCacheKey()}`;Ge.has(N)||(Ge.add(N),ie.push(b));let G=`${b.geometry.id}:${N}`;(!ze.has(G)||!Pe.has(b.material))&&(ze.add(G),Pe.add(b.material),ae.push(b))}}),y.visible=!1,P&&(P.visible=!1);let lt=await Ai(ie,oe,g);return y.visible=!0,P&&(P.visible=!0),(Ue()||(await zt(lt,!0,e.onIdlePoll),Ue())||(await qt(),Ue())||(await _i(le,ae,Le),Ue())||(P&&(P.visible=!0,P.updateMatrixWorld(!0),Rt(),P.visible=E.flight.airRatio<.08),performance.mark("probo:compile:end"),performance.measure("probo:compile","probo:compile:start","probo:compile:end"),await qt(),Ue())||(performance.mark("probo:first-submit:start"),Jt(0),performance.mark("probo:first-submit"),performance.measure("probo:first-submit","probo:first-submit:start","probo:first-submit"),Te=!0,E.paused=!!e.startPaused,ke(),await qt(),Ue()))&&Qe(),Ye}var Nm=/SwiftShader|llvmpipe|Software|Basic Render Driver|Mali-400|Mali-450|Mali-T|Mali-G31|Mali-G51|Mali-G52|Mali-G57|Mali-G61|Mali-G68|Mali-G71|Mali-G72|Adreno \(TM\) [345]|Adreno \(TM\) 61[0-9]|PowerVR|IMG GE|IMG BXM|Unisoc|Spreadtrum/i;function Um(){return!!window.matchMedia?.("(pointer: coarse)")?.matches}function Fm(){return Um()||window.innerWidth<=768}function ld(n,e=typeof window<"u"&&Fm()){if(!n||!e)return!1;try{let t=n.getExtension?.("WEBGL_debug_renderer_info");if(!t)return!1;let i=n.getParameter?.(t.UNMASKED_RENDERER_WEBGL);return typeof i=="string"&&Nm.test(i)}catch{return!1}}var hi=null,Wo=null,Ci=null,Ka=[!0,!0],la=!1,cd="",Om=new Set(["setPose","setExpression","glanceAt","setPointerNormalized","setFlight","setPaused","triggerEmote","renderOnce"]);function Za(n,e=!1){let t={emote:n.emote,lastEmote:n.lastEmote,paused:n.paused,pose:n.pose,expression:n.expression},i=JSON.stringify(t);(i!==cd||e)&&(cd=i,self.postMessage({type:"state",state:t}))}async function Bm(n){if(typeof self.requestAnimationFrame!="function"){self.postMessage({type:"unsupported"});return}Wo=new AbortController;let{canvas:e,options:t}=n;Ci=n.view,la=t.reducedMotion;let i=!1,r=0,o=Promise.resolve().then(()=>Wo.signal.aborted?null:Wr().buildProboData({smudge:_t.surface.smudge,lod:t.lod}).payload);if(hi=await ad(null,{...t,canvas:e,width:Ci.width,height:Ci.height,pixelRatio:Ci.pixelRatio,mobile:Ci.mobile,fixedSize:!0,signal:Wo.signal,workerTask:{promise:o,cancel(){}},acceptContext:s=>(i=!t.allowWeakRenderer&&ld(s,Ci.mobile),!i),onContextLost:s=>self.postMessage({type:"context-lost",reason:s}),onIdlePoll:()=>{r++<8&&self.postMessage({type:"idle"})},onAfterRenderStep:Za}),Wo.signal.aborted){hi?.destroy();return}if(!hi){self.postMessage({type:i?"declined":"unsupported"});return}hi.resizeView(Ci.width,Ci.height,Ci.pixelRatio,Ci.mobile),hi.setVisibility(...Ka),hi.setReducedMotion(la),self.postMessage({type:"ready",marks:performance.getEntriesByType("mark").map(s=>({name:s.name,time:performance.timeOrigin+s.startTime}))}),Za(hi.state)}self.onmessage=n=>{let e=n.data;if(e.type==="init")Bm(e).catch(t=>self.postMessage({type:"error",message:String(t?.message||t)}));else if(e.type==="resize")Ci=e.view,hi?.resizeView(Ci.width,Ci.height,Ci.pixelRatio,Ci.mobile);else if(e.type==="visibility")Ka=e.value,hi?.setVisibility(...Ka);else if(e.type==="reduced-motion")la=e.value,hi?.setReducedMotion(la);else if(e.type==="clear-emote")hi&&(hi.state.emote=null);else if(e.type==="call"&&hi&&Om.has(e.method))try{let t=hi[e.method](...e.args);Za(hi.state,e.method==="triggerEmote"),e.id&&self.postMessage({type:"reply",id:e.id,value:t})}catch(t){self.postMessage({type:"error",message:String(t?.message||t)})}else if(e.type==="destroy"){if(Wo?.abort(),hi){let t=hi.renderer.getContext();hi.destroy(),t.getExtension("WEBGL_lose_context")?.loseContext()}self.close()}};self.postMessage({type:"booted"});})();
