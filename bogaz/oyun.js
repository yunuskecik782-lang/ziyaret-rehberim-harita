/*! three.js r188, (c) 2010-2026 three.js authors, MIT License: https://github.com/mrdoob/three.js/blob/dev/LICENSE | Yazi tipi: Plus Jakarta Sans, SIL OFL 1.1 */
/* three.js r188 — MIT Lisansı — © 2010-2026 three.js authors — https://threejs.org */
(()=>{var ml=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var fh=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mc(){let i=Yi("canvas");return i.style.display="block",i}function zo(...i){let t="THREE."+i.shift();Ei?Ei("log",t,...i):console.log(t,...i)}function Sc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Et(...i){i=Sc(i);let t="THREE."+i.shift();if(Ei)Ei("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=Sc(i);let t="THREE."+i.shift();if(Ei)Ei("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mn(...i){let t=i.join(" ");t in gl||(gl[t]=!0,Et(...i))}function bc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function Fa(i,t,e){return(1-e)*i+e*t}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function yh(){let i={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Xi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ni]:{primaries:t,whitePoint:n,transfer:Xi,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}function Wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Qa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Oh(i,t,e,n,s,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function Qs(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ws),i.getVertexAttribute("position",l,Xs),i.getVertexAttribute("position",c,qs);let h=Oh(i,t,e,n,Ws,Xs,qs,Dl);if(h){let p=new U;ji.getBarycoord(Dl,Ws,Xs,qs,p),s&&(i.getVertexAttribute("uv",o,Ys),i.getVertexAttribute("uv",l,Zs),i.getVertexAttribute("uv",c,Js),h.uv=new Ft().addScaledVector(Ys,p.x).addScaledVector(Zs,p.y).addScaledVector(Js,p.z)),r&&(i.getVertexAttribute("uv1",o,Ys),i.getVertexAttribute("uv1",l,Zs),i.getVertexAttribute("uv1",c,Js),h.uv1=new Ft().addScaledVector(Ys,p.x).addScaledVector(Zs,p.y).addScaledVector(Js,p.z)),a&&(i.getVertexAttribute("normal",o,Il),i.getVertexAttribute("normal",l,Pl),i.getVertexAttribute("normal",c,Ll),h.normal=new U().addScaledVector(Il,p.x).addScaledVector(Pl,p.y).addScaledVector(Ll,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};ji.getNormal(Ws,Xs,qs,u.normal),h.face=u,h.barycoord=p}return h}function Fl(i,t,e,n,s,r,a){let o=uo.distanceSqToPoint(i);if(o<e){let l=new U;uo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Vo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zl(s))s.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ee(i){let t={};for(let e=0;e<i.length;e++){let n=ci(i[e]);for(let s in n)t[s]=n[s]}return t}function zl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Go(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}function yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Gh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function kl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Qh(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function jh(i){Math.abs(i)>65504&&Et("DataUtils.toHalfFloat(): Value out of range."),i=zt(i,-65504,65504),wn.floatView[0]=i;let t=wn.uint32View[0],e=t>>23&511;return wn.baseTable[e]+((t&8388607)>>wn.shiftTable[e])}function tu(i){let t=i>>10;return wn.uint32View[0]=wn.mantissaTable[wn.offsetTable[t]+(i&1023)]+wn.exponentTable[t],wn.floatView[0]}function Xo(i,t,e,n){let s=eu(n);switch(e){case Do:return i*t;case xs:return i*t/s.components*s.byteLength;case Xr:return i*t/s.components*s.byteLength;case Yn:return i*t*2/s.components*s.byteLength;case qr:return i*t*2/s.components*s.byteLength;case No:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case Yr:return i*t*4/s.components*s.byteLength;case vs:case ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ms:case Ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:case Kr:return Math.max(i,16)*Math.max(t,8)/4;case Zr:case $r:return Math.max(i,8)*Math.max(t,8)/2;case Qr:case jr:case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:case bs:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xa:case va:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ts:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eu(i){switch(i){case Ie:case Co:return{byteLength:1,components:1};case Ui:case Io:case Ge:return{byteLength:2,components:1};case Hr:case Wr:return{byteLength:2,components:4};case Ve:case Gr:case De:return{byteLength:4,components:1};case Po:case Lo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Wl,mo,Xl,fs,ql,Di,Xn,Ce,je,oi,Ni,ps,go,_o,zr,Pn,Yl,Zl,Jl,$l,Kl,kr,Ql,jl,xo,ms,tc,ec,nc,ic,sc,rc,ac,oc,lc,lr,cr,hr,Ti,ur,dr,fr,pr,vo,cc,hc,tn,yo,Mo,So,bo,To,Ao,Eo,wo,Ln,qn,gs,_s,Ai,pn,mr,ne,Vr,Ro,ye,uc,Dn,Ie,Co,Io,Ui,Gr,Ve,De,Ge,Hr,Wr,li,Po,Lo,Do,No,He,gn,vn,xs,Xr,Yn,qr,Yr,vs,ys,Ms,Ss,Zr,Jr,$r,Kr,Qr,jr,ta,ea,na,bs,ia,sa,ra,aa,oa,la,ca,ha,ua,da,fa,pa,ma,ga,_a,xa,va,ya,Ma,Sa,Ts,ba,Wi,gr,ar,oo,lo,co,ho,dc,Uo,fc,Nn,Oe,ni,Xi,Zt,or,pc,mc,gc,_c,As,xc,vc,Fo,Oo,yc,Bo,Es,Je,qi,mh,gl,Ei,Tc,_n,be,Ua,_r,Ft,$e,U,Oa,_l,Lt,Ba,xl,vl,Wt,hi,xr,Mh,wi,Sh,ka,Pe,Kt,vr,Ae,Zi,Ji,$i,jt,ui,rn,bh,Th,Fn,Ds,Ue,yl,Ml,xn,Ki,Ah,Sl,di,Sn,Ns,ki,Eh,wh,bl,Tl,Al,El,Rh,fi,Va,Ga,Ha,ze,Rn,Ch,Ri,Ac,an,Kn,Xt,Te,Qi,on,bn,Xa,Tn,pi,mi,wl,qa,Ya,Za,Ja,$a,Ka,ji,kn,An,ln,Us,gi,_i,xi,On,Bn,Qn,Vi,Fs,Os,jn,Ih,ue,Bs,Ph,Be,ii,ts,de,Lh,Gi,ja,In,Dh,Ze,to,vi,Fe,Hi,dn,zs,ks,Le,eo,Nh,Uh,cn,Fh,Vn,En,no,Vs,Gs,es,yr,Rl,ti,Hs,Cl,Ws,Xs,qs,Il,Pl,Ll,Ys,Zs,Js,io,$s,Dl,Ks,Ke,Ci,ns,ei,Bh,js,si,Nl,Mr,Sr,Ul,uo,tr,er,is,ss,hn,rs,as,Ii,br,Tr,Ol,Bl,so,ro,ao,os,ls,ri,cs,Ec,kh,Vh,Qe,Ar,Er,wr,Gn,Rr,Cr,Ir,Pr,ke,Hn,Lr,Dr,Nr,hs,Wn,Ur,Fr,Rc,Or,ir,sr,fn,ai,zn,Gl,Hl,Re,Pi,us,Mi,Si,Li,Br,Ho,Wh,Wo,Xh,qh,Yh,Zh,Jh,$h,Kh,rr,fo,ee,Zm,po,wn,ds,qo=ml(()=>{Wl=0,mo=1,Xl=2,fs=1,ql=2,Di=3,Xn=0,Ce=1,je=2,oi=0,Ni=1,ps=2,go=3,_o=4,zr=5,Pn=100,Yl=101,Zl=102,Jl=103,$l=104,Kl=200,kr=201,Ql=202,jl=203,xo=204,ms=205,tc=206,ec=207,nc=208,ic=209,sc=210,rc=211,ac=212,oc=213,lc=214,lr=0,cr=1,hr=2,Ti=3,ur=4,dr=5,fr=6,pr=7,vo=0,cc=1,hc=2,tn=0,yo=1,Mo=2,So=3,bo=4,To=5,Ao=6,Eo=7,wo=300,Ln=301,qn=302,gs=303,_s=304,Ai=1e3,pn=1001,mr=1002,ne=1003,Vr=1004,Ro=1005,ye=1006,uc=1007,Dn=1008,Ie=1009,Co=1010,Io=1011,Ui=1012,Gr=1013,Ve=1014,De=1015,Ge=1016,Hr=1017,Wr=1018,li=1020,Po=35902,Lo=35899,Do=1021,No=1022,He=1023,gn=1026,vn=1027,xs=1028,Xr=1029,Yn=1030,qr=1031,Yr=1033,vs=33776,ys=33777,Ms=33778,Ss=33779,Zr=35840,Jr=35841,$r=35842,Kr=35843,Qr=36196,jr=37492,ta=37496,ea=37488,na=37489,bs=37490,ia=37491,sa=37808,ra=37809,aa=37810,oa=37811,la=37812,ca=37813,ha=37814,ua=37815,da=37816,fa=37817,pa=37818,ma=37819,ga=37820,_a=37821,xa=36492,va=36494,ya=36495,Ma=36283,Sa=36284,Ts=36285,ba=36286,Wi=2300,gr=2301,ar=2302,oo=2303,lo=2400,co=2401,ho=2402,dc=3200,Uo=0,fc=1,Nn="",Oe="srgb",ni="srgb-linear",Xi="linear",Zt="srgb",or=7680,pc=519,mc=512,gc=513,_c=514,As=515,xc=516,vc=517,Fo=518,Oo=519,yc=35044,Bo=35048,Es="300 es",Je=2e3,qi=2001;mh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mh.Float16Array=Float16Array);gl={},Ei=null;Tc={[lr]:lr,[hr]:fr,[ur]:ur,[Ti]:dr,[cr]:cr,[fr]:hr,[pr]:pr,[dr]:Ti},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ua=Math.PI/180,_r=180/Math.PI;Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==u||c!==m||h!==_){let g=l*u+c*m+h*_+p*b;g<0&&(u=-u,m=-m,_=-_,b=-b,g=-g);let f=1-o;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);f=Math.sin(f*y)/w,o=Math.sin(o*y)/w,l=l*f+u*o,c=c*f+m*o,h=h*f+_*o,p=p*f+b*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+_*o,p=p*f+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*p+l*m-c*u,t[e+1]=l*_+h*u+c*p-o*m,t[e+2]=c*_+h*m+o*u-l*p,t[e+3]=h*_-o*p-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*m*_,this._y=c*m*p-u*h*_,this._z=c*h*_+u*m*p,this._w=c*h*p-u*m*_;break;case"YXZ":this._x=u*h*p+c*m*_,this._y=c*m*p-u*h*_,this._z=c*h*_-u*m*p,this._w=c*h*p+u*m*_;break;case"ZXY":this._x=u*h*p-c*m*_,this._y=c*m*p+u*h*_,this._z=c*h*_+u*m*p,this._w=c*h*p-u*m*_;break;case"ZYX":this._x=u*h*p-c*m*_,this._y=c*m*p+u*h*_,this._z=c*h*_-u*m*p,this._w=c*h*p+u*m*_;break;case"YZX":this._x=u*h*p+c*m*_,this._y=c*m*p+u*h*_,this._z=c*h*_-u*m*p,this._w=c*h*p-u*m*_;break;case"XZY":this._x=u*h*p-c*m*_,this._y=c*m*p-u*h*_,this._z=c*h*_+u*m*p,this._w=c*h*p+u*m*_;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new U,_l=new $e,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],m=n[5],_=n[8],b=s[0],g=s[3],f=s[6],y=s[1],w=s[4],A=s[7],E=s[2],S=s[5],d=s[8];return r[0]=a*b+o*y+l*E,r[3]=a*g+o*w+l*S,r[6]=a*f+o*A+l*d,r[1]=c*b+h*y+p*E,r[4]=c*g+h*w+p*S,r[7]=c*f+h*A+p*d,r[2]=u*b+m*y+_*E,r[5]=u*g+m*w+_*S,r[8]=u*f+m*A+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=e*p+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=p*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new Lt,xl=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=yh();xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hi===void 0&&(hi=Yi("canvas")),hi.width=t.width,hi.height=t.height;let s=hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mh=0,wi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(za(s[a].image)):r.push(za(s[a]))}else r=za(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Sh=0,ka=new U,Pe=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=ye,a=Dn,o=He,l=Ie,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=ws(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Et(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Et(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=wo;Pe.DEFAULT_ANISOTROPY=1;Kt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],m=l[5],_=l[9],b=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,A=(m+1)/2,E=(f+1)/2,S=(h+u)/4,d=(p+b)/4,M=(_+g)/4;return w>A&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=d/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-_)*(g-_)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(p-b)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vr=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ae=class extends vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zi=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ne,this.minFilter=ne,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ji=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ne,this.minFilter=ne,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},$i=class extends Ae{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ji(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,p,u,m,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,m,_,b,g)}set(t,e,n,s,r,a,o,l,c,h,p,u,m,_,b,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=m,f[7]=_,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),a=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*p,_=o*h,b=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=m+_*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*p,_=c*h,b=c*p;e[0]=u+b*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*p,_=c*h,b=c*p;e[0]=u-b*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*p,_=o*h,b=o*p;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+b,e[1]=l*p,e[5]=b*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=b-u*p,e[8]=_*p+m,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*p+_,e[10]=u-b*p}else if(t.order==="XZY"){let u=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+b,e[5]=a*h,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*h,e[10]=b*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bh,t,Th)}lookAt(t,e,n){let s=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Fn.crossVectors(n,Ue),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Fn.crossVectors(n,Ue)),Fn.normalize(),Ds.crossVectors(Ue,Fn),s[0]=Fn.x,s[4]=Ds.x,s[8]=Ue.x,s[1]=Fn.y,s[5]=Ds.y,s[9]=Ue.y,s[2]=Fn.z,s[6]=Ds.z,s[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],m=n[13],_=n[2],b=n[6],g=n[10],f=n[14],y=n[3],w=n[7],A=n[11],E=n[15],S=s[0],d=s[4],M=s[8],L=s[12],C=s[1],N=s[5],z=s[9],D=s[13],k=s[2],H=s[6],$=s[10],G=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*S+o*C+l*k+c*K,r[4]=a*d+o*N+l*H+c*W,r[8]=a*M+o*z+l*$+c*Q,r[12]=a*L+o*D+l*G+c*gt,r[1]=h*S+p*C+u*k+m*K,r[5]=h*d+p*N+u*H+m*W,r[9]=h*M+p*z+u*$+m*Q,r[13]=h*L+p*D+u*G+m*gt,r[2]=_*S+b*C+g*k+f*K,r[6]=_*d+b*N+g*H+f*W,r[10]=_*M+b*z+g*$+f*Q,r[14]=_*L+b*D+g*G+f*gt,r[3]=y*S+w*C+A*k+E*K,r[7]=y*d+w*N+A*H+E*W,r[11]=y*M+w*z+A*$+E*Q,r[15]=y*L+w*D+A*G+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],m=t[14],_=t[3],b=t[7],g=t[11],f=t[15],y=l*m-c*u,w=o*m-c*p,A=o*u-l*p,E=a*m-c*h,S=a*u-l*h,d=a*p-o*h;return e*(b*y-g*w+f*A)-n*(_*y-g*E+f*S)+s*(_*w-b*E+f*d)-r*(_*A-b*S+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],m=t[11],_=t[12],b=t[13],g=t[14],f=t[15],y=e*o-n*a,w=e*l-s*a,A=e*c-r*a,E=n*l-s*o,S=n*c-r*o,d=s*c-r*l,M=h*b-p*_,L=h*g-u*_,C=h*f-m*_,N=p*g-u*b,z=p*f-m*b,D=u*f-m*g,k=y*D-w*z+A*N+E*C-S*L+d*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return t[0]=(o*D-l*z+c*N)*H,t[1]=(s*z-n*D-r*N)*H,t[2]=(b*d-g*S+f*E)*H,t[3]=(u*S-p*d-m*E)*H,t[4]=(l*C-a*D-c*L)*H,t[5]=(e*D-s*C+r*L)*H,t[6]=(g*A-_*d-f*w)*H,t[7]=(h*d-u*A+m*w)*H,t[8]=(a*z-o*C+c*M)*H,t[9]=(n*C-e*z-r*M)*H,t[10]=(_*S-b*A+f*y)*H,t[11]=(p*A-h*S-m*y)*H,t[12]=(o*L-a*N-l*M)*H,t[13]=(e*N-n*L+s*M)*H,t[14]=(b*w-_*E-g*y)*H,t[15]=(h*E-p*w+u*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,m=r*h,_=r*p,b=a*h,g=a*p,f=o*p,y=l*c,w=l*h,A=l*p,E=n.x,S=n.y,d=n.z;return s[0]=(1-(b+f))*E,s[1]=(m+A)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(m-A)*S,s[5]=(1-(u+f))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(_+w)*d,s[9]=(g-y)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ui.set(s[0],s[1],s[2]).length(),o=ui.set(s[4],s[5],s[6]).length(),l=ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/o,p=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=p,rn.elements[9]*=p,rn.elements[10]*=p,e.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Je,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Je)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===qi)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Je,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Je)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===qi)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ui=new U,rn=new jt,bh=new U(0,0,0),Th=new U(1,1,1),Fn=new U,Ds=new U,Ue=new U,yl=new jt,Ml=new $e,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";Ki=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ah=0,Sl=new U,di=new $e,Sn=new jt,Ns=new U,ki=new U,Eh=new U,wh=new $e,bl=new U(1,0,0),Tl=new U(0,1,0),Al=new U(0,0,1),El={type:"added"},Rh={type:"removed"},fi={type:"childadded",child:null},Va={type:"childremoved",child:null},Ga=!0,Ha=!0,ze=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new xn,n=new $e,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Lt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Ga,this.matrixWorldAutoUpdate=Ha,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(ki,Ns,this.up):Sn.lookAt(Ns,ki,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),di.setFromRotationMatrix(Sn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),fi.child=t,this.dispatchEvent(fi),fi.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rh),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,t,Eh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ha=t}};ze.DEFAULT_UP=new U(0,1,0);Rn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ch={type:"move"},Ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),f=this._getHandJoint(c,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ch)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},Kn={h:0,s:0,l:0};Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=_h(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wa(a,r,t+1/3),this.g=Wa(a,r,t),this.b=Wa(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&Et("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Et("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Et("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Ac[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Et("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Wt.workingToColorSpace(Te.copy(this),t),Math.round(zt(Te.r*255,0,255))*65536+Math.round(zt(Te.g*255,0,255))*256+Math.round(zt(Te.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Oe){Wt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(Kn),an.s===0&&(an.h=Kn.h),Kn.s===0&&(Kn.h=an.h);let n=Fa(an.h,Kn.h,e),s=Fa(an.s,Kn.s,e),r=Fa(an.l,Kn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Xt;Xt.NAMES=Ac;Qi=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},on=new U,bn=new U,Xa=new U,Tn=new U,pi=new U,mi=new U,wl=new U,qa=new U,Ya=new U,Za=new U,Ja=new Kt,$a=new Kt,Ka=new Kt,ji=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),bn.subVectors(n,e),Xa.subVectors(t,e);let a=on.dot(on),o=on.dot(bn),l=on.dot(Xa),c=bn.dot(bn),h=bn.dot(Xa),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ja.setScalar(0),$a.setScalar(0),Ka.setScalar(0),Ja.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ja,r.x),a.addScaledVector($a,r.y),a.addScaledVector(Ka,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),bn.subVectors(t,e),on.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),on.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),qa.subVectors(t,n);let l=pi.dot(qa),c=mi.dot(qa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,s);let h=pi.dot(Ya),p=mi.dot(Ya);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(pi,a);Za.subVectors(t,r);let m=pi.dot(Za),_=mi.dot(Za);if(_>=0&&m<=_)return e.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(mi,o);let g=h*_-m*p;if(g<=0&&p-h>=0&&m-_>=0)return wl.subVectors(r,s),o=(p-h)/(p-h+(m-_)),e.copy(s).addScaledVector(wl,o);let f=1/(g+b+u);return a=b*f,o=u*f,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vi),Fs.subVectors(this.max,Vi),gi.subVectors(t.a,Vi),_i.subVectors(t.b,Vi),xi.subVectors(t.c,Vi),!Qa(Ih,gi,_i,xi,Fs)))return!1;On.subVectors(_i,gi),Bn.subVectors(xi,_i),Qn.subVectors(gi,xi);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-Qn.z,Qn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,Qn.z,0,-Qn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-Qn.y,Qn.x,0];return Qa(e,gi,_i,xi,Fs)?(Os.crossVectors(On,Bn),e=[Os.x,Os.y,Os.z],Qa(e,gi,_i,xi,Fs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},An=[new U,new U,new U,new U,new U,new U,new U,new U],ln=new U,Us=new kn,gi=new U,_i=new U,xi=new U,On=new U,Bn=new U,Qn=new U,Vi=new U,Fs=new U,Os=new U,jn=new U,Ih=[1,0,0,0,1,0,0,0,1];ue=new U,Bs=new Ft,Ph=0,Be=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ph++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=De,this.version=0,this._normalizationScale=t!==void 0?ko(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vh(t,this.array)}},ii=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ts=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}},de=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lh=new kn,Gi=new U,ja=new U,In=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);let e=Gi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(ja)),this.expandByPoint(Gi.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dh=0,Ze=new jt,to=new ze,vi=new U,Fe=new kn,Hi=new kn,dn=new U,zs=new U,ks=new U,Le=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?ts:ii)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(zs.addVectors(this.boundingBox.min,Fe.min),ks.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(zs),this.boundingBox.expandByPoint(ks)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hi.setFromBufferAttribute(o),this.morphTargetsRelative?(zs.addVectors(Fe.min,Hi.min),ks.addVectors(Fe.max,Hi.max),Fe.expandByPoint(zs),Fe.expandByPoint(ks)):(Fe.expandByPoint(Hi.min),Fe.expandByPoint(Hi.max))}Fe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),dn.add(vi)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;let h=new U,p=new U,u=new U,m=new Ft,_=new Ft,b=new Ft,g=new U,f=new U;function y(L,C,N){c[L]=c[C]=c[N]=1,h.fromBufferAttribute(n,L),p.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),m.fromBufferAttribute(r,L),_.fromBufferAttribute(r,C),b.fromBufferAttribute(r,N),p.sub(h),u.sub(h),_.sub(m),b.sub(m);let z=1/(_.x*b.y-b.x*_.y);isFinite(z)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(z),f.copy(u).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(z),o[L].add(g),o[C].add(g),o[N].add(g),l[L].add(f),l[C].add(f),l[N].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,C=w.length;L<C;++L){let N=w[L],z=N.start,D=N.count;for(let k=z,H=Math.min(t.count,z+D);k<H;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let A=new U,E=new U,S=new U,d=new U;function M(L){S.fromBufferAttribute(s,L),d.copy(S);let C=o[L];A.copy(C),A.sub(S.multiplyScalar(S.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),E.crossVectors(d,C);let z=E.dot(l[L])<0?-1:1;a.setXYZW(L,A.x,A.y,A.z,z)}for(let L=0,C=n.count;L<C;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),b=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*h;for(let f=0;f<h;f++)u[_++]=c[m++]}return new Be(u,h,p)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let m=c[p];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eo=new U,Nh=new U,Uh=new Lt,cn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eo.subVectors(n,e).cross(Nh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uh.getNormalMatrix(t),s=this.coplanarPoint(eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fh=0,Vn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Ni,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=ms,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Et(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Et(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},En=new U,no=new U,Vs=new U,Gs=new U,es=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){no.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Gs.copy(this.origin).sub(no);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vs),o=Gs.dot(this.direction),l=-Gs.dot(Vs),c=Gs.lengthSq(),h=Math.abs(1-a*a),p,u,m,_;if(h>0)if(p=a*l-o,u=a*o-l,_=r*h,p>=0)if(u>=-_)if(u<=_){let b=1/h;p*=b,u*=b,m=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(no).addScaledVector(Vs,u),m}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,b=e.y-a.y,g=e.z-a.z,f=n.x-a.x,y=n.y-a.y,w=n.z-a.z,A=Math.abs(l),E=Math.abs(c),S=Math.abs(h),d,M,L,C,N,z,D,k,H,$,G,K;if(A>=E&&A>=S?(L=l,z=p,H=_,K=f,l>=0?(d=c,M=h,C=u,N=m,D=b,k=g,$=y,G=w):(d=h,M=c,C=m,N=u,D=g,k=b,$=w,G=y)):E>=S?(L=c,z=u,H=b,K=y,c>=0?(d=h,M=l,C=m,N=p,D=g,k=_,$=w,G=f):(d=l,M=h,C=p,N=m,D=_,k=g,$=f,G=w)):(L=h,z=m,H=g,K=w,h>=0?(d=l,M=c,C=p,N=u,D=_,k=b,$=f,G=y):(d=c,M=l,C=u,N=p,D=b,k=_,$=y,G=f)),L===0)return null;let W=d/L,Q=M/L,gt=1/L,_t=C-W*z,Vt=N-Q*z,Z=D-W*H,ft=k-Q*H,vt=$-W*K,At=G-Q*K,pt=vt*ft-At*Z,Nt=_t*At-Vt*vt,ce=Z*Vt-ft*_t;if(s){if(pt<0||Nt<0||ce<0)return null}else if((pt<0||Nt<0||ce<0)&&(pt>0||Nt>0||ce>0))return null;let wt=pt+Nt+ce;if(wt===0)return null;let Jt=gt*(pt*z+Nt*H+ce*K);return(wt>0?Jt<0:Jt>0)?null:this.at(Jt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yr=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rl=new jt,ti=new es,Hs=new In,Cl=new U,Ws=new U,Xs=new U,qs=new U,Il=new U,Pl=new U,Ll=new U,Ys=new Ft,Zs=new Ft,Js=new Ft,io=new Kt,$s=new Kt,Dl=new U,Ks=new U,Ke=class extends ze{constructor(t=new Le,e=new yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$s.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(io.fromBufferAttribute(a[c],e),o?$s.addScaledVector(io,p):$s.addScaledVector(io.sub(n),p))}n.add($s)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Hs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Hs,Cl)===null||ti.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let g=u[_],f=a[g.materialIndex],y=Math.max(g.start,m.start),w=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let A=y,E=w;A<E;A+=3){let S=o.getX(A),d=o.getX(A+1),M=o.getX(A+2);s=Qs(this,f,t,n,c,h,p,S,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=_,f=b;g<f;g+=3){let y=o.getX(g),w=o.getX(g+1),A=o.getX(g+2);s=Qs(this,a,t,n,c,h,p,y,w,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let g=u[_],f=a[g.materialIndex],y=Math.max(g.start,m.start),w=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let A=y,E=w;A<E;A+=3){let S=A,d=A+1,M=A+2;s=Qs(this,f,t,n,c,h,p,S,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=_,f=b;g<f;g+=3){let y=g,w=g+1,A=g+2;s=Qs(this,a,t,n,c,h,p,y,w,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ci=class extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ne,h=ne,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ei=new In,Bh=new Ft(.5,.5),js=new U,si=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Je,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],m=r[7],_=r[8],b=r[9],g=r[10],f=r[11],y=r[12],w=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,f-_,E-y).normalize(),s[1].setComponents(c+a,m+h,f+_,E+y).normalize(),s[2].setComponents(c+o,m+p,f+b,E+w).normalize(),s[3].setComponents(c-o,m-p,f-b,E-w).normalize(),n)s[4].setComponents(l,u,g,A).normalize(),s[5].setComponents(c-l,m-u,f-g,E-A).normalize();else if(s[4].setComponents(c-l,m-u,f-g,E-A).normalize(),e===Je)s[5].setComponents(c+l,m+u,f+g,E+A).normalize();else if(e===qi)s[5].setComponents(l,u,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Bh.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(js.x=s.normal.x>0?t.max.x:t.min.x,js.y=s.normal.y>0?t.max.y:t.min.y,js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nl=new jt,Mr=class i{constructor(){this.coordinateSystem=Je,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new si),n[s].setFromProjectionMatrix(Nl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Sr=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ul=new jt,uo=new es,tr=new In,er=new U,is=class extends ze{constructor(t=new Le,e=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;Ul.copy(s).invert(),uo.copy(t.ray).applyMatrix4(Ul);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=u,b=m;_<b;_++){let g=c.getX(_);er.fromBufferAttribute(p,g),Fl(er,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let _=u,b=m;_<b;_++)er.fromBufferAttribute(p,_),Fl(er,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ss=class extends Pe{constructor(t=[],e=Ln,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends Pe{constructor(t,e,n=Ve,s,r,a,o=ne,l=ne,c,h=gn,p=1){if(h!==gn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rs=class extends hn{constructor(t,e=Ve,n=Ln,s,r,a=ne,o=ne,l,c=gn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},as=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ii=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(p,2));function _(b,g,f,y,w,A,E,S,d,M,L){let C=A/d,N=E/M,z=A/2,D=E/2,k=S/2,H=d+1,$=M+1,G=0,K=0,W=new U;for(let Q=0;Q<$;Q++){let gt=Q*N-D;for(let _t=0;_t<H;_t++){let Vt=_t*C-z;W[b]=Vt*y,W[g]=gt*w,W[f]=k,c.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[f]=S>0?1:-1,h.push(W.x,W.y,W.z),p.push(_t/d),p.push(1-Q/M),G+=1}}for(let Q=0;Q<M;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+H*Q,Vt=u+gt+H*(Q+1),Z=u+(gt+1)+H*(Q+1),ft=u+(gt+1)+H*Q;l.push(_t,Vt,ft),l.push(Vt,Z,ft),K+=6}o.addGroup(m,K,L),m+=K,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},br=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new U,A=new U,E=new U;for(let S=0;S<e.length;S+=3)m(e[S+0],w),m(e[S+1],A),m(e[S+2],E),l(w,A,E,y)}function l(y,w,A,E){let S=E+1,d=[];for(let M=0;M<=S;M++){d[M]=[];let L=y.clone().lerp(A,M/S),C=w.clone().lerp(A,M/S),N=S-M;for(let z=0;z<=N;z++)z===0&&M===S?d[M][z]=L:d[M][z]=L.clone().lerp(C,z/N)}for(let M=0;M<S;M++)for(let L=0;L<2*(S-M)-1;L++){let C=Math.floor(L/2);L%2===0?(u(d[M][C+1]),u(d[M+1][C]),u(d[M][C])):(u(d[M][C+1]),u(d[M+1][C+1]),u(d[M+1][C]))}}function c(y){let w=new U;for(let A=0;A<r.length;A+=3)w.x=r[A+0],w.y=r[A+1],w.z=r[A+2],w.normalize().multiplyScalar(y),r[A+0]=w.x,r[A+1]=w.y,r[A+2]=w.z}function h(){let y=new U;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let A=g(y)/2/Math.PI+.5,E=f(y)/Math.PI+.5;a.push(A,1-E)}_(),p()}function p(){for(let y=0;y<a.length;y+=6){let w=a[y+0],A=a[y+2],E=a[y+4],S=Math.max(w,A,E),d=Math.min(w,A,E);S>.9&&d<.1&&(w<.2&&(a[y+0]+=1),A<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,w){let A=y*3;w.x=t[A+0],w.y=t[A+1],w.z=t[A+2]}function _(){let y=new U,w=new U,A=new U,E=new U,S=new Ft,d=new Ft,M=new Ft;for(let L=0,C=0;L<r.length;L+=9,C+=6){y.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),A.set(r[L+6],r[L+7],r[L+8]),S.set(a[C+0],a[C+1]),d.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),E.copy(y).add(w).add(A).divideScalar(3);let N=g(E);b(S,C+0,y,N),b(d,C+2,w,N),b(M,C+4,A,N)}}function b(y,w,A,E){E<0&&y.x===1&&(a[w]=y.x-1),A.x===0&&A.z===0&&(a[w]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Tr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new jt;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};Ol=new U,Bl=new U,so=new Vo,ro=new Vo,ao=new Vo,os=class extends Tr{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bl.subVectors(s[0],s[1]).add(s[0]),c=Bl);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),m),b=Math.pow(p.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);b<1e-4&&(b=1),_<1e-4&&(_=b),g<1e-4&&(g=b),so.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,_,b,g),ro.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,_,b,g),ao.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,_,b,g)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),ro.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),ao.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(so.calc(l),ro.calc(l),ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}},ls=class i extends br{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ri=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,m=[],_=[],b=[],g=[];for(let f=0;f<h;f++){let y=f*u-a;for(let w=0;w<c;w++){let A=w*p-r;_.push(A,-y,0),b.push(0,0,1),g.push(w/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let w=y+c*f,A=y+c*(f+1),E=y+1+c*(f+1),S=y+1+c*f;m.push(w,A,S),m.push(A,E,S)}this.setIndex(m),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},cs=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new U,u=new U,m=[],_=[],b=[],g=[];for(let f=0;f<=n;f++){let y=[],w=f/n,A=a+w*o,E=t*Math.cos(A),S=Math.sqrt(t*t-E*E),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let L=M/e,C=s+L*r;p.x=-S*Math.cos(C),p.y=E,p.z=S*Math.sin(C),_.push(p.x,p.y,p.z),u.copy(p).normalize(),b.push(u.x,u.y,u.z),g.push(L+d,1-w),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let w=h[f][y+1],A=h[f][y],E=h[f+1][y],S=h[f+1][y+1];(f!==0||a>0)&&m.push(w,A,S),(f!==n-1||l<Math.PI)&&m.push(A,E,S)}this.setIndex(m),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Ec={clone:ci,merge:Ee},kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ci(t.uniforms),this.uniformsGroups=zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ar=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Er=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wr=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Gn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case co:r=t,o=2*e-n;break;case ho:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case co:a=t,l=2*n-e;break;case ho:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),b=_*_,g=b*_,f=-u*g+2*u*b-u*_,y=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*_+1,w=(-1-m)*g+(1.5+m)*b+.5*_,A=m*g-m*b;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+y*a[c+E]+w*a[l+E]+A*a[p+E];return r}},Cr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Ir=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pr=class extends Gn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-e)/(s-e),b=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*_;return r}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let b=a[c+_],g=a[l+_],f=m*u+_*2,y=p[f],w=p[f+1],A=t*u+_*2,E=h[A],S=h[A+1],d=Hh(n,e,y,E,s);r[_]=wc(d,b,w,S,g)}return r}};ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yi(e,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yi(t.times,Array),values:yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nr(t.settings)&&(n.settings={inTangents:yi(t.settings.inTangents,Array),outTangents:yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wi:e=this.InterpolantFactoryMethodDiscrete;break;case gr:e=this.InterpolantFactoryMethodLinear;break;case ar:e=this.InterpolantFactoryMethodSmooth;break;case oo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Et("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wi;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return ar;case this.InterpolantFactoryMethodBezier:return oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nr(this.settings)&&(kl(this.settings.inTangents,t),kl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nr(this.settings)&&(Vl(this.settings.inTangents,t),Vl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,m=p+n;for(let _=0;_!==n;++_){let b=e[p+_];if(b!==e[u+_]||b!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ke.prototype.ValueTypeName="";ke.prototype.TimeBufferType=Float32Array;ke.prototype.ValueBufferType=Float32Array;ke.prototype.DefaultInterpolation=gr;Hn=class extends ke{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Wi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;Lr=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Lr.prototype.ValueTypeName="color";Dr=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Dr.prototype.ValueTypeName="number";Nr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},hs=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nr(this.times,this.values,this.getValueSize(),t)}};hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;Wn=class extends ke{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Wi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;Ur=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="vector";Fr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let m=c[p],_=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rc=new Fr,Or=class{constructor(t){this.manager=t!==void 0?t:Rc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Or.DEFAULT_MATERIAL_NAME="__DEFAULT";ir=new U,sr=new $e,fn=new U,ai=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ir,sr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ir,sr,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ir,sr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ir,sr,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zn=new U,Gl=new Ft,Hl=new Ft,Re=class extends ai{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Hl),e.subVectors(Hl,Gl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pi=class extends ai{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},us=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Mi=-90,Si=1,Li=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Mi,Si,t,e);s.layers=this.layers,this.add(s);let r=new Re(Mi,Si,t,e);r.layers=this.layers,this.add(r);let a=new Re(Mi,Si,t,e);a.layers=this.layers,this.add(a);let o=new Re(Mi,Si,t,e);o.layers=this.layers,this.add(o);let l=new Re(Mi,Si,t,e);l.layers=this.layers,this.add(l);let c=new Re(Mi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Br=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ho="\\[\\]\\.:\\/",Wh=new RegExp("["+Ho+"]","g"),Wo="[^"+Ho+"]",Xh="[^"+Ho.replace("\\.","")+"]",qh=/((?:WC+[\/:])*)/.source.replace("WC",Wo),Yh=/(WCOD+)?/.source.replace("WCOD",Xh),Zh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),Jh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),$h=new RegExp("^"+qh+Yh+Zh+Jh+"$"),Kh=["material","materials","bones","map"],rr=["__proto__","constructor","prototype"],fo=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wh,"")}static parseTrackName(t){let e=$h.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et("PropertyBinding: No target node found for track: "+this.path+".");return}if(rr.includes(n)||rr.includes(e.objectIndex)||rr.includes(s)||rr.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=fo;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Zm=new Float32Array(1),po=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},wn=Qh();ds=class{static toHalfFloat(t){return jh(t)}static fromHalfFloat(t){return tu(t)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function $c(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function iu(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let b=u[m],g=u[_];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++m,u[m]=g)}u.length=m+1;for(let _=0,b=u.length;_<b;_++){let g=u[_];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Ra(i,t,e){return new Is(i,{minFilter:Dn,generateMipmaps:t,type:Ge,colorSpace:ni,depthBuffer:e})}function Oi(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:Ce,blending:oi,depthTest:!1,depthWrite:!1})}function Cc(i){return Oi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ic(i){return Oi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function kf(){return Oi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Gf(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,m=new WeakMap,_=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Ln||d===qn||d===gs||d===_s)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=t.get(S)}return S}function g(E){let S=E.background,d=m.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(E,d));let M=E.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==M){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new Jo(i)),d.renderTarget=_.fromTexture(S,M,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(E){let S=!1,d=b(E);d===null?w(a,o):d&&d.isColor&&(w(d,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,S){let d=b(S);d&&d.isCubeTexture?(c===void 0&&(c=new Ke(new Ii(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ci(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vf.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kc),c.material.toneMapped=Wt.getTransfer(d.colorSpace)!==Zt,(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ke(new ri(2,2),new Qe({name:"BackgroundMaterial",uniforms:ci(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(d.colorSpace)!==Zt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,S){E.getRGB(Aa,Go(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,S,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:f,addToRenderList:y,dispose:A}}function Hf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,z,D,k,H){let $=!1,G=p(N,k,D,z);r!==G&&(r=G,c(r.object)),$=m(N,k,D,H),$&&_(N,k,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(N,z,D,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,z,D,k){let H=k.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let G=N.isInstancedMesh===!0?N.id:0,K=$[G];K===void 0&&(K={},$[G]=K);let W=K[D.id];W===void 0&&(W={},K[D.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(N){let z=[],D=[],k=[];for(let H=0;H<e;H++)z[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:k,object:N,attributes:{},index:null}}function m(N,z,D,k){let H=r.attributes,$=z.attributes,G=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=$[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function _(N,z,D,k){let H={},$=z.attributes,G=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let gt=$[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,G++}r.attributes=H,r.attributesNum=G,r.index=k}function b(){let N=r.newAttributes;for(let z=0,D=N.length;z<D;z++)N[z]=0}function g(N){f(N,0)}function f(N,z){let D=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),H[N]!==z&&(i.vertexAttribDivisor(N,z),H[N]=z)}function y(){let N=r.newAttributes,z=r.enabledAttributes;for(let D=0,k=z.length;D<k;D++)z[D]!==N[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function w(N,z,D,k,H,$,G){G===!0?i.vertexAttribIPointer(N,z,D,H,$):i.vertexAttribPointer(N,z,D,k,H,$)}function A(N,z,D,k){b();let H=k.attributes,$=D.getAttributes(),G=z.defaultAttributeValues;for(let K in $){let W=$[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let Z=Vt.buffer,ft=Vt.type,vt=Vt.bytesPerElement,At=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Gr;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)f(W.location+wt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<W.locationSize;wt++)g(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let wt=0;wt<W.locationSize;wt++)w(W.location+wt,_t/W.locationSize,ft,gt,Nt*vt,(ce+_t/W.locationSize*wt)*vt,At)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)w(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,At)}}else if(G!==void 0){let gt=G[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}y()}function E(){L();for(let N in n){let z=n[N];for(let D in z){let k=z[D];for(let H in k){let $=k[H];for(let G in $)h($[G].object),delete $[G];delete k[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let D in z){let k=z[D];for(let H in k){let $=k[H];for(let G in $)h($[G].object),delete $[G];delete k[H]}}delete n[N.id]}function d(N){for(let z in n){let D=n[z];for(let k in D){let H=D[k];if(H[N.id]===void 0)continue;let $=H[N.id];for(let G in $)h($[G].object),delete $[G];delete H[N.id]}}}function M(N){for(let z in n){let D=n[z],k=N.isInstancedMesh===!0?N.id:0,H=D[k];if(H!==void 0){for(let $ in H){let G=H[$];for(let K in G)h(G[K].object),delete G[K];delete H[$]}delete D[k],Object.keys(D).length===0&&delete n[z]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function Wf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==He&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ie&&d!==De&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:A,maxSamples:E,samples:S}}function qf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||n!==0||s;return s=u,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,m){let _=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,w=y*4,A=f.clippingState||null;l.value=A,A=h(_,u,w,m);for(let E=0;E!==w;++E)A[E]=e[E];f.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,m,_){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let f=m+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,A=m;w!==b;++w,A+=4)a.copy(p[w]).applyMatrix4(y,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function Qf(){return Oi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qc}u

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
	`)}function jf(){return Oi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jc}},`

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
	`)}function tp(){return Oi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zf}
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
	`)}function ep(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===gs||m===_s)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new Is(_.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===gs||m===_s,b=m===Ln||m===qn;if(_||b){let g=e.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ca(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return _&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new Ca(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===gs?u.mapping=Ln:m===_s&&(u.mapping=qn),u}function l(u){let m=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function np(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function ip(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(_){let b=_.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function p(_){let b=_.index,g=_.attributes.position,f=0;if(g===void 0)return;let y=b!==null?b.count:g.count-1,w=g.count>=65535?ts:ii,A=new w(Math.ceil(y/3)*6,1),E=A.array;if(b!==null){let d=b.array;f=b.version;for(let M=0,L=0;M<y;M+=3){let C=d[M+0],N=d[M+1],z=d[M+2];E[L++]=C,E[L++]=N,E[L++]=N,E[L++]=z,E[L++]=z,E[L++]=C}}else{f=g.version;for(let d=0,M=0;d<y;d+=3){let L=d+0,C=d+1,N=d+2;E[M++]=L,E[M++]=C,E[M++]=C,E[M++]=N,E[M++]=N,E[M++]=L}}A.version=f;let S=r.get(_);S&&t.remove(S),r.set(_,A)}function u(_){let b=r.get(_);if(b){let g=_.index;g!==null&&b.version<g.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function sp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*a,m),e.update(u,n,m))}function h(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let b=0;for(let g=0;g<m;g++)b+=u[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ap(i,t,e){let n=new WeakMap,s=new Kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let L=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),b===!0&&(w=3);let A=o.attributes.position.count*w,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let S=new Float32Array(A*E*4*p),d=new Zi(S,A,E,p);d.type=De,d.needsUpdate=!0;let M=w*4;for(let C=0;C<p;C++){let N=g[C],z=f[C],D=y[C],k=A*E*4*C;for(let H=0;H<N.count;H++){let $=H*M;m===!0&&(s.fromBufferAttribute(N,H),S[k+$+0]=s.x,S[k+$+1]=s.y,S[k+$+2]=s.z,S[k+$+3]=0),_===!0&&(s.fromBufferAttribute(z,H),S[k+$+4]=s.x,S[k+$+5]=s.y,S[k+$+6]=s.z,S[k+$+7]=0),b===!0&&(s.fromBufferAttribute(D,H),S[k+$+8]=s.x,S[k+$+9]=s.y,S[k+$+10]=s.z,S[k+$+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new Ft(A,E)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function op(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function cp(i,t,e,n,s,r){let a=new Ae(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let p=new Ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(h,p),m=new Pi(-1,1,1,-1,0,1),_=null,b=null,g=!1,f,y=null,w=[],A=!1,E=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),l!==null&&l.setSize(S,d);for(let M=0;M<w.length;M++){let L=w[M];L.setSize&&L.setSize(S,d)}},this.setEffects=function(S){w=S,A=w.length>0&&w[0].isRenderPass===!0;let d=a.width,M=a.height;w.length>0&&o===null&&(o=new Ae(d,M,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),l=new Ae(d,M,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new hn(d,M),r===!0&&(c.format=vn,c.type=li)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<w.length;C++){let N=w[C];N.setSize&&N.setSize(d,M),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,d){if(g||S.toneMapping===tn&&w.length===0)return!1;if(y=d,d!==null){let M=d.width,L=d.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return A===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=tn,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=f,g=!0;let d=performance.now(),M=(d-E)/1e3;E=d;let L=a,C=o;for(let N=0;N<w.length;N++){let z=w[N];z.enabled!==!1&&(z.render(S,C,L,M),z.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(_!==S.outputColorSpace||b!==S.toneMapping){_=S.outputColorSpace,b=S.toneMapping,p.defines={},Wt.getTransfer(_)===Zt&&(p.defines.SRGB_TRANSFER="");let N=lp[b];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(y),S.render(u,m),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}function Bi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function pp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),ge(e,n)}}function mp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),ge(e,n)}}function gp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),ge(e,n)}}function _p(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function Mp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function La(i){return i.version===0&&(i.compareFunction=Oo,i.needsUpdate=!0),i}function Ap(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=La(eh):r=th,e.setTexture2D(t||r,s)}function Ep(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sh,s)}function wp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=La(nh):r=rh,e.setTextureCube(t||r,s)}function Rp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ih,s)}function Cp(i){switch(i){case 5126:return hp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return yp;case 5125:return Mp;case 36294:return Sp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Rp}}function Ip(i,t){i.uniform1fv(this.addr,t)}function Pp(i,t){let e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function Lp(i,t){let e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function Dp(i,t){let e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function Np(i,t){let e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Up(i,t){let e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fp(i,t){let e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Op(i,t){i.uniform1iv(this.addr,t)}function Bp(i,t){i.uniform2iv(this.addr,t)}function zp(i,t){i.uniform3iv(this.addr,t)}function kp(i,t){i.uniform4iv(this.addr,t)}function Vp(i,t){i.uniform1uiv(this.addr,t)}function Gp(i,t){i.uniform2uiv(this.addr,t)}function Hp(i,t){i.uniform3uiv(this.addr,t)}function Wp(i,t){i.uniform4uiv(this.addr,t)}function Xp(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=La(eh):a=th;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qp(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sh,r[a])}function Yp(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=La(nh):a=rh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Zp(i,t,e){let n=this.cache,s=t.length,r=Pa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ih,r[a])}function Jp(i){switch(i){case 5126:return Ip;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Np;case 35675:return Up;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Vp;case 36294:return Gp;case 36295:return Hp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}function Bc(i,t){i.seq.push(t),i.map[t.id]=t}function $p(i,t,e){let n=i.name,s=n.length;for(Yo.lastIndex=0;;){let r=Yo.exec(n),a=Yo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bc(e,c===void 0?new $o(o,i,t):new Ko(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Qo(o),Bc(e,p)),e=p}}}function zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function jp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function tm(i){Wt._getMatrix(kc,Wt.workingColorSpace,i);let t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Xi:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jp(i.getShaderSource(t),o)}else return r}function em(i,t){let e=tm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function im(i,t){let e=nm[t];return e===void 0?(Et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function sm(){Wt.getLuminanceCoefficients(Ea);let i=Ea.x.toFixed(4),t=Ea.y.toFixed(4),e=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function am(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function om(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cs(i){return i!==""}function Gc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function jo(i){return i.replace(lm,cm)}function cm(i,t){let e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jo(e)}function Wc(i){return i.replace(hm,um)}function um(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fm(i){return dm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function mm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function _m(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gm[i.combine]||"ENVMAP_BLENDING_NONE"}function xm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mm(e),p=_m(e),u=rm(e),m=am(r),_=s.createProgram(),b,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cs).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cs).join(`
`),g.length>0&&(g+=`
`)):(b=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),g=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tn?"#define TONE_MAPPING":"",e.toneMapping!==tn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==tn?im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,em("linearToOutputTexel",e.outputColorSpace),sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),a=jo(a),a=Gc(a,e),a=Hc(a,e),o=jo(o),o=Gc(o,e),o=Hc(o,e),a=Wc(a),o=Wc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===Es?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=f+b+a,w=f+g+o,A=zc(s,s.VERTEX_SHADER,y),E=zc(s,s.FRAGMENT_SHADER,w);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(E)||"",k=N.trim(),H=z.trim(),$=D.trim(),G=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let W=Vc(s,A,"vertex"),Q=Vc(s,E,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+W+`
`+Q)}else k!==""?Et("WebGLProgram: Program Info Log:",k):(H===""||$==="")&&(K=!1);K&&(C.diagnostics={runnable:G,programLog:k,vertexShader:{log:H,prefix:b},fragmentShader:{log:$,prefix:g}})}s.deleteShader(A),s.deleteShader(E),d=new Fi(s,_),M=om(s,_)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Kp)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}function ym(i){return i===Yn||i===bs||i===Ts}function Mm(i,t,e,n,s,r){let a=new Ki,o=new tl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,L,C,N,z){let D=C.fog,k=N.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||H,$),K=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Et("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Vt,Z,ft,vt;if(K){let ut=Mn[K];Vt=ut.vertexShader,Z=ut.fragmentShader}else{Vt=d.vertexShader,Z=d.fragmentShader;let ut=o.getVertexShaderStage(d),Ot=o.getFragmentShaderStage(d);o.update(d,ut,Ot),ft=ut.id,vt=Ot.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ce=N.isBatchedMesh===!0,wt=!!d.map,Jt=!!d.matcap,ie=!!G,Gt=ie&&G.isPMREMTexture===!0,xe=!!d.aoMap,oe=!!d.lightMap,We=!!d.bumpMap&&d.wireframe===!1,se=!!d.normalMap,en=!!d.displacementMap,ve=!!d.emissiveMap,Ne=!!d.metalnessMap,Xe=!!d.roughnessMap,qe=d.anisotropy>0,P=d.clearcoat>0,Ye=d.diffuseRoughness>0,re=d.dispersion>0,ae=d.retroreflectivity>0,rt=d.iridescence>0,fe=d.sheen>0,Rt=d.transmission>0,Dt=qe&&!!d.anisotropyMap,T=P&&!!d.clearcoatMap,x=P&&!!d.clearcoatNormalMap,F=P&&!!d.clearcoatRoughnessMap,j=Ye&&!!d.diffuseRoughnessMap,J=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=fe&&!!d.sheenColorMap,q=fe&&!!d.sheenRoughnessMap,Y=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,R=Rt&&!!d.transmissionMap,X=Rt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Ct=!!d.extensions,et=tn;d.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=Gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,bt={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Vt,fragmentShader:Z,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ce,batchingColor:ce&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:wt,matcap:Jt,envMap:ie,envMapMode:ie&&G.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Ut.length-1:null,envMapSize:Gt?Ut[0].width:null,aoMap:xe,lightMap:oe,bumpMap:We,normalMap:se,displacementMap:en,emissiveMap:ve,normalMapObjectSpace:se&&d.normalMapType===fc,normalMapTangentSpace:se&&d.normalMapType===Uo,packedNormalMap:se&&d.normalMapType===Uo&&ym(d.normalMap.format),metalnessMap:Ne,roughnessMap:Xe,anisotropy:qe,anisotropyMap:Dt,clearcoat:P,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Ye,diffuseRoughnessMap:j,dispersion:re,retroreflection:ae,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:Rt,transmissionMap:R,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===Ni&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:wt&&m(d.map.channel),aoMapUv:xe&&m(d.aoMap.channel),lightMapUv:oe&&m(d.lightMap.channel),bumpMapUv:We&&m(d.bumpMap.channel),normalMapUv:se&&m(d.normalMap.channel),displacementMapUv:en&&m(d.displacementMap.channel),emissiveMapUv:ve&&m(d.emissiveMap.channel),metalnessMapUv:Ne&&m(d.metalnessMap.channel),roughnessMapUv:Xe&&m(d.roughnessMap.channel),anisotropyMapUv:Dt&&m(d.anisotropyMap.channel),clearcoatMapUv:T&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&m(d.sheenRoughnessMap.channel),specularMapUv:Y&&m(d.specularMap.channel),specularColorMapUv:st&&m(d.specularColorMap.channel),specularIntensityMapUv:xt&&m(d.specularIntensityMap.channel),transmissionMapUv:R&&m(d.transmissionMap.channel),thicknessMapUv:X&&m(d.thicknessMap.channel),alphaMapUv:nt&&m(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(se||qe),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(wt||nt),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&se===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:wt&&d.map.isVideoTexture===!0&&Wt.getTransfer(d.map.colorSpace)===Zt,decodeVideoTextureEmissive:ve&&d.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(d.emissiveMap.colorSpace)===Zt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===je,flipSided:d.side===Ce,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ct&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&d.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function b(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)M.push(L),M.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(g(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function g(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let M=u[d.type],L;if(M){let C=Mn[M];L=Ec.clone(C.uniforms)}else L=d.uniforms;return L}function w(d,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new xm(i,M,d,s),c.push(L),h.set(M,L)),L}function A(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:S}}function Sm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,b,g,f){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:f},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=_,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=g,y.group=f),t++,y}function l(u,m,_,b,g,f,y){y.reversedDepth===!0&&(g=-g);let w=o(u,m,_,b,g,f);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,m,_,b,g,f){let y=o(u,m,_,b,g,f);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||bm),n.length>1&&n.sort(m||qc),s.length>1&&s.sort(m||qc)}function p(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Tm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yc,i.set(n,[a])):s>=r.length?(a=new Yc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Am(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Em(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cm(i){let t=new Am,e=Em(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new jt,a=new jt;function o(c){let h=0,p=0,u=0,m=0,_=0,b=0,g=0,f=0,y=0,w=0,A=0,E=0,S=0,d=0,M=0,L=0;c.sort(Rm);for(let N=0,z=c.length;N<z;N++){let D=c[N],k=D.color,H=D.intensity,$=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yn?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*H,p+=k.g*H,u+=k.b*H;else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=G;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[b+_t]=W.getMatrix(_t),n.sunShadowCascade[b+_t]=W._cascadeData[_t];b+=gt,_++}n.sun[m]=K,m++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=K,g++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(k).multiplyScalar(H),K.distance=$,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[y]=K;let W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=W.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=G,d++}y++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(k).multiplyScalar(H),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=K,w++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=D.shadow.matrix,S++}n.point[f]=K,f++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(H),K.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[A]=K,A++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let C=n.hash;(C.sunLength!==m||C.directionalLength!==g||C.pointLength!==f||C.spotLength!==y||C.rectAreaLength!==w||C.hemiLength!==A||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==d||C.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=f,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,C.sunLength=m,C.directionalLength=g,C.pointLength=f,C.spotLength=y,C.rectAreaLength=w,C.hemiLength=A,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=d,C.numSpotMaps=M,n.version=wm++)}function l(c,h){let p=0,u=0,m=0,_=0,b=0,g=0,f=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let A=c[y];if(A.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(f),p++}else if(A.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(A.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(A.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(A.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(f),m++}else if(A.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function Zc(i){let t=new Cm(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Im(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zc(i),t.set(s,[o])):r>=a.length?(o=new Zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Um(i,t,e){let n=new si,s=new Ft,r=new Ft,a=new Kt,o=new Er,l=new wr,c={},h=e.maxTextureSize,p={[Xn]:Ce,[Ce]:Xn,[je]:je},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Pm,fragmentShader:Lm}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Le;_.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let f=this.type;this.render=function(S,d,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ql&&(Et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(oi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=f!==this.type;D&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=S.length;k<H;k++){let $=S[k],G=$.shadow;if(G===void 0){Et("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Di){if($.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ae(s.x,s.y,{format:Yn,type:Ge,minFilter:ye,magFilter:ye,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new hn(s.x,s.y,De),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=gn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ne,G.map.depthTexture.magFilter=ne}else $.isPointLight?(G.map=new Is(s.x),G.map.depthTexture=new rs(s.x,Ve)):(G.map=new Ae(s.x,s.y),G.map.depthTexture=new hn(s.x,s.y,Ve)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=gn,this.type===fs?(G.map.depthTexture.compareFunction=W?Fo:As,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ne,G.map.depthTexture.magFilter=ne);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,M);let gt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let _t=0;_t<Q;_t++){let Vt=G.getCamera(_t);if($.isPointLight){let Z=G.camera,ft=G.matrix,vt=$.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Rs.setFromMatrixPosition($.matrixWorld),Z.position.copy(Rs),Zo.copy(Z.position),Zo.add(Dm[_t]),Z.up.copy(Nm[_t]),Z.lookAt(Zo),Z.updateMatrixWorld(),ft.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Jc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Jc,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}n=G.getFrustum(_t),A(d,M,Vt,$,gt,this.type)}G.isPointLightShadow!==!0&&this.type===Di&&y(G,M),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(L,C,N)};function y(S,d){let M=t.update(b);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ae(s.x,s.y,{format:Yn,type:Ge}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,b,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,M,m,b,null)}function w(S,d,M,L){let C=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=C.uuid,D=d.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let H=k[D];H===void 0&&(H=C.clone(),k[D]=H,d.addEventListener("dispose",E)),C=H}if(C.visible=d.visible,C.wireframe=d.wireframe,L===Di?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:p[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=M}return C}function A(S,d,M,L,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Di)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let k=t.update(S),H=S.material;if(Array.isArray(H)){let $=k.groups;for(let G=0,K=$.length;G<K;G++){let W=$[G],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=w(S,Q,L,N);S.onBeforeShadow(i,S,d,M,k,gt,W),i.renderBufferDirect(M,null,k,gt,S,W),S.onAfterShadow(i,S,d,M,k,gt,W)}}}else if(H.visible){let $=w(S,H,L,N);S.onBeforeShadow(i,S,d,M,k,$,null),i.renderBufferDirect(M,null,k,$,S,null),S.onAfterShadow(i,S,d,M,k,$,null)}}let D=S.children;for(let k=0,H=D.length;k<H;k++)A(D[k],d,M,L,C,N)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let L=c[M],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Fm(i,t){function e(){let R=!1,X=new Kt,tt=null,nt=new Kt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!R&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){R=ct},setClear:function(ct,ht,Ct,et,Ut){Ut===!0&&(ct*=et,ht*=et,Ct*=et),X.set(ct,ht,Ct,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Ct,et),nt.copy(X))},reset:function(){R=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let R=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Ct=t.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!R&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Tc[ht]),nt!==ht){switch(ht){case lr:i.depthFunc(i.NEVER);break;case cr:i.depthFunc(i.ALWAYS);break;case hr:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case ur:i.depthFunc(i.EQUAL);break;case dr:i.depthFunc(i.GEQUAL);break;case fr:i.depthFunc(i.GREATER);break;case pr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){R=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){R=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let R=!1,X=null,tt=null,nt=null,ct=null,ht=null,Ct=null,et=null,Ut=null;return{setTest:function(bt){R||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!R&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ot){(tt!==bt||nt!==ut||ct!==Ot)&&(i.stencilFunc(bt,ut,Ot),tt=bt,nt=ut,ct=Ot)},setOp:function(bt,ut,Ot){(ht!==bt||Ct!==ut||et!==Ot)&&(i.stencilOp(bt,ut,Ot),ht=bt,Ct=ut,et=Ot)},setLocked:function(bt){R=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){R=!1,X=null,tt=null,nt=null,ct=null,ht=null,Ct=null,et=null,Ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},m=new WeakMap,_=[],b=null,g=!1,f=null,y=null,w=null,A=null,E=null,S=null,d=null,M=new Xt(0,0,0),L=0,C=!1,N=null,z=null,D=null,k=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Z=new Kt().fromArray(_t),ft=new Kt().fromArray(Vt);function vt(R,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(R,ht),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<tt;Ct++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Ti),se(!1),en(mo),pt(i.CULL_FACE),oe(oi);function pt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ce(R,X){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[R]===X?!1:(i.bindFramebuffer(R,X),u[R]=X,!0)}function wt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function Jt(R,X){let tt=_,nt=!1;if(R){tt=m.get(X),tt===void 0&&(tt=[],m.set(X,tt));let ct=R.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ct=ct.length;ht<Ct;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ie(R){return b!==R?(i.useProgram(R),b=R,!0):!1}let Gt={[Pn]:i.FUNC_ADD,[Yl]:i.FUNC_SUBTRACT,[Zl]:i.FUNC_REVERSE_SUBTRACT};Gt[Jl]=i.MIN,Gt[$l]=i.MAX;let xe={[Kl]:i.ZERO,[kr]:i.ONE,[Ql]:i.SRC_COLOR,[xo]:i.SRC_ALPHA,[sc]:i.SRC_ALPHA_SATURATE,[nc]:i.DST_COLOR,[tc]:i.DST_ALPHA,[jl]:i.ONE_MINUS_SRC_COLOR,[ms]:i.ONE_MINUS_SRC_ALPHA,[ic]:i.ONE_MINUS_DST_COLOR,[ec]:i.ONE_MINUS_DST_ALPHA,[rc]:i.CONSTANT_COLOR,[ac]:i.ONE_MINUS_CONSTANT_COLOR,[oc]:i.CONSTANT_ALPHA,[lc]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(R,X,tt,nt,ct,ht,Ct,et,Ut,bt){if(R===oi){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),R!==zr){if(R!==f||bt!==C){if((y!==Pn||E!==Pn)&&(i.blendEquation(i.FUNC_ADD),y=Pn,E=Pn),bt)switch(R){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _o:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",R);break}else switch(R){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case go:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _o:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",R);break}w=null,A=null,S=null,d=null,M.set(0,0,0),L=0,f=R,C=bt}return}ct=ct||X,ht=ht||tt,Ct=Ct||nt,(X!==y||ct!==E)&&(i.blendEquationSeparate(Gt[X],Gt[ct]),y=X,E=ct),(tt!==w||nt!==A||ht!==S||Ct!==d)&&(i.blendFuncSeparate(xe[tt],xe[nt],xe[ht],xe[Ct]),w=tt,A=nt,S=ht,d=Ct),(et.equals(M)===!1||Ut!==L)&&(i.blendColor(et.r,et.g,et.b,Ut),M.copy(et),L=Ut),f=R,C=!1}function We(R,X){R.side===je?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=R.side===Ce;X&&(tt=!tt),se(tt),R.blending===Ni&&R.transparent===!1?oe(oi):oe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let nt=R.stencilWrite;o.setTest(nt),nt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function en(R){R!==Wl?(pt(i.CULL_FACE),R!==z&&(R===mo?i.cullFace(i.BACK):R===Xl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),z=R}function ve(R){R!==D&&(G&&i.lineWidth(R),D=R)}function Ne(R,X,tt){R?(pt(i.POLYGON_OFFSET_FILL),(k!==X||H!==tt)&&(k=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function Xe(R){R?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function qe(R){R===void 0&&(R=i.TEXTURE0+$-1),Q!==R&&(i.activeTexture(R),Q=R)}function P(R,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+$-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==R||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(R,X||At[R]),nt.type=R,nt.texture=X)}function Ye(){let R=gt[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function rt(){try{i.texSubImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function fe(){try{i.texSubImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function T(){try{i.texStorage2D(...arguments)}catch(R){It("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){It("WebGLState:",R)}}function F(){try{i.texImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function j(){try{i.texImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function J(R){return p[R]!==void 0?p[R]:i.getParameter(R)}function it(R,X){p[R]!==X&&(i.pixelStorei(R,X),p[R]=X)}function at(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function q(R){ft.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ft.copy(R))}function Y(R,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(R);nt===void 0&&(nt=i.getUniformBlockIndex(X,R.name),i.uniformBlockBinding(X,nt,nt),tt.set(R,nt))}function st(R,X,tt){let ct=c.get(X).get(R);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Q=null,gt={},u={},l={},m=new WeakMap,_=[],b=null,g=!1,f=null,y=null,w=null,A=null,E=null,S=null,d=null,M=new Xt(0,0,0),L=0,C=!1,N=null,z=null,D=null,k=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:ce,getBoundFramebuffer:wt,drawBuffers:Jt,useProgram:ie,setBlending:oe,setMaterial:We,setFlipSided:se,setCullFace:en,setLineWidth:ve,setPolygonOffset:Ne,setScissorTest:Xe,activeTexture:qe,bindTexture:P,unbindTexture:Ye,compressedTexImage2D:re,compressedTexImage3D:ae,texImage2D:F,texImage3D:j,pixelStorei:it,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:T,texStorage3D:x,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:xt}}function Om(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,p=new Set,u,m=new WeakMap,_=new Set,b=new FinalizationRegistry(T=>_.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,x){return g?new OffscreenCanvas(T,x):Yi("canvas")}function y(T,x,F){let j=1,J=Dt(T);if((J.width>F||J.height>F)&&(j=F/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let it=Math.floor(j*J.width),at=Math.floor(j*J.height);u===void 0&&(u=f(it,at));let q=x?f(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(T,0,0,it,at),Et("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+it+"x"+at+")."),q}else return"data"in T&&Et("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function w(T){return T.type===De&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,x,F,j,J,it=!1){if(T!==null){if(i[T]!==void 0)return i[T];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8),F===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),F===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),x===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8),F===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),F===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),F===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?Xi:Wt.getTransfer(J);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Y===Zt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),F===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(T,x){let F;return T?x===null||x===Ve||x===li?F=i.DEPTH24_STENCIL8:x===De?F=i.DEPTH32F_STENCIL8:x===Ui&&(F=i.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ve||x===li?F=i.DEPTH_COMPONENT24:x===De?F=i.DEPTH_COMPONENT32F:x===Ui&&(F=i.DEPTH_COMPONENT16),F}function M(T,x){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==ne&&T.minFilter!==ye?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function L(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),b.register(T,x,x)}function C(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function N(T){D(T.target)}function z(T){k(T.target)}function D(T){T.removeEventListener("dispose",N),C(T),$(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&p.delete(T)}function k(T){T.removeEventListener("dispose",z),C(T),K(T)}function H(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):D(x))}_.clear(),p.clear()}function $(T){let x=n.get(T);if(x.__webglInit===void 0)return;let F=T.source,j=m.get(F);if(j){let J=j[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(T),Object.keys(j).length===0&&m.delete(F)}n.remove(T)}function G(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let F=T.source,j=m.get(F);delete j[x.__cacheKey],a.memory.textures--}function K(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&D(F),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let it=0;it<x.__webglFramebuffer[J].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[J][it]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=T.textures;for(let J=0,it=j.length;J<it;J++){let at=n.get(j[J]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[J])}n.remove(T)}let W=0;function Q(){W=0}function gt(){return W}function _t(T){W=T}function Vt(){let T=W;return T>=s.maxTextures&&Et("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function Z(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ft(T,x){let F=n.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let j=T.image;if(j===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Et("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(F,T,x);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function vt(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){oe(F,T,x);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function At(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){oe(F,T,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function pt(T,x){let F=n.get(T);if(T.version>0&&F.__version!==T.version){We(F,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Nt={[Ai]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},ce={[ne]:i.NEAREST,[Vr]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},wt={[mc]:i.NEVER,[Oo]:i.ALWAYS,[gc]:i.LESS,[As]:i.LEQUAL,[_c]:i.EQUAL,[Fo]:i.GEQUAL,[xc]:i.GREATER,[vc]:i.NOTEQUAL};function Jt(T,x){let F=x.magFilter,j=x.minFilter;if(x.type===De&&x.format!==gn&&x.format!==vn&&t.has("OES_texture_float_linear")===!1&&((F!==ne||j!==ne&&j!==Vr)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ne,j=j!==ne&&j!==ye&&x.mipmaps.length>0?Vr:ne),i.texParameteri(T,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[F]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[j]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ne||x.minFilter!==Ro&&x.minFilter!==Dn||x.type===De&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),L(x));let j=x.source,J=m.get(j);J===void 0&&(J={},m.set(j,J));let it=Z(x);if(it!==T.__cacheKey){J[it]===void 0&&(J[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[it].usedTimes++;let at=J[T.__cacheKey];at!==void 0&&(J[T.__cacheKey].usedTimes--,at.usedTimes===0&&G(x)),T.__cacheKey=it,T.__webglTexture=J[it].texture}return F}function Gt(T,x,F){return Math.floor(Math.floor(T/F)/x)}function xe(T,x,F,j){let it=T.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,j,x.data);else{it.sort((xt,R)=>xt.start-R.start);let at=0;for(let xt=1;xt<it.length;xt++){let R=it[at],X=it[xt],tt=R.start+R.count,nt=Gt(X.start,x.width,4),ct=Gt(R.start,x.width,4);X.start<=tt+1&&nt===ct&&Gt(X.start+X.count-1,x.width,4)===nt?R.count=Math.max(R.count,X.start+X.count-R.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,R=it.length;xt<R;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Ct=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Ct,et,F,j,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(T,x,F){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let J=ie(T,x),it=x.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+F);let at=n.get(it);if(it.version!==at.__version||J===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Wt.getPrimaries(Wt.workingColorSpace),Ut=x.colorSpace===Nn?null:Wt.getPrimaries(x.colorSpace),bt=x.colorSpace===Nn||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=y(x.image,!1,s.maxTextureSize);Y=Rt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),R=S(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Jt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||J===!0,ht=it.dataReady,Ct=M(x,Y);if(x.isDepthTexture)R=d(x.format===vn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,R,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,R,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,R,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ct,R,Y.width,Y.height),ht&&xe(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,R,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],x.format!==He)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=Xo(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Ot=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,X.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,R,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],x.format!==He?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,R,X.width,X.height,0,X.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,R,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,R,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=Xo(Y.width,Y.height,x.format,x.type);for(let Ut of x.layerUpdates){let bt=Y.data.subarray(Ut*et/Y.data.BYTES_PER_ELEMENT,(Ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ct,R,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Ct,R,Y.width,Y.height);else{let et=Y.width,Ut=Y.height;for(let bt=0;bt<Ct;bt++)e.texImage2D(i.TEXTURE_2D,bt,R,et,Ut,0,st,xt,null),et>>=1,Ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),p.add(x),et.onpaint=Ot=>{let he=Ot.changedElements;for(let nn of p)he.includes(nn.image)&&(nn.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Y)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||T.__width!==bt||T.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=bt,T.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,R,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,R,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Y);e.texStorage2D(i.TEXTURE_2D,Ct,R,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,R,st,xt,Y);w(x)&&x.mipmapsAutoUpdate===!0&&A(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function We(T,x,F){if(x.image.length!==6)return;let j=ie(T,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let it=n.get(J);if(J.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+F);let at=Wt.getPrimaries(Wt.workingColorSpace),q=x.colorSpace===Nn?null:Wt.getPrimaries(x.colorSpace),Y=x.colorSpace===Nn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let ut=0;ut<6;ut++)!st&&!xt?R[ut]=y(x.image[ut],!0,s.maxCubemapSize):R[ut]=xt?x.image[ut].image:x.image[ut],R[ut]=Rt(x,R[ut]);let X=R[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=S(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Ct=it.__version===void 0||j===!0,et=J.dataReady,Ut=M(x,X);Jt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===vn,x.type),Ct)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=R[ut].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];x.format!==He?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,he.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=x.mipmaps,ht&&Ct){bt.length>0&&Ut++;let ut=Dt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,R[ut].width,R[ut].height,tt,nt,R[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,R[ut].width,R[ut].height,0,tt,nt,R[ut].data);for(let Ot=0;Ot<bt.length;Ot++){let nn=bt[Ot].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,nn.width,nn.height,tt,nt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,nn.width,nn.height,0,tt,nt,nn.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,R[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,R[ut]);for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,tt,nt,he.image[ut])}}}w(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),it.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function se(T,x,F,j,J,it){let at=r.convert(F.format,F.colorSpace),q=r.convert(F.type),Y=S(F.internalFormat,at,q,F.normalized,F.colorSpace),st=n.get(x),xt=n.get(F);if(xt.__renderTarget=x,!st.__hasExternalTextures){let R=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,it,Y,R,X,x.depth,0,at,q,null):e.texImage2D(J,it,Y,R,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,xt.__webglTexture,0,ae(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(T,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let j=x.depthTexture,J=j&&j.isDepthTexture?j.type:null,it=d(x.stencilBuffer,J),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(x),it,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,T)}else{let j=x.textures;for(let J=0;J<j.length;J++){let it=j[J],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=S(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(x),Y,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(T,x,F){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=J.__webglTexture,q=ae(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,st=x.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===gn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===vn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(T){let x=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=j}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)ve(x.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?ve(x.__webglFramebuffer[0],T,0):ve(x.__webglFramebuffer,T,0);else if(F){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),en(x.__webglDepthbuffer[j],T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),en(x.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,x,F){let j=n.get(T);x!==void 0&&se(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ne(T)}function qe(T){let x=T.texture,F=n.get(T),j=n.get(x);T.addEventListener("dispose",z),L(T);let J=T.textures,it=T.isWebGLCubeRenderTarget===!0,at=J.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)F.__webglFramebuffer[q][Y]=i.createFramebuffer()}else F.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)F.__webglFramebuffer[q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=J.length;q<Y;q++){let st=n.get(J[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];F.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),R=S(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),X=ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,R,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,F.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),en(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)se(F.__webglFramebuffer[q][Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else se(F.__webglFramebuffer[q],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=J.length;q<Y;q++){let st=J[q],xt=n.get(st),R=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,xt.__webglTexture),Jt(R,st),se(F.__webglFramebuffer,T,st,i.COLOR_ATTACHMENT0+q,R,0),w(st)&&A(R)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Jt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)se(F.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,q,Y);else se(F.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,q,0);w(x)?A(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Ne(T)}function P(T){let x=T.textures;for(let F=0,j=x.length;F<j;F++){let J=x[F];if(w(J)&&J.mipmapsAutoUpdate===!0){let it=E(T),at=n.get(J).__webglTexture;e.bindTexture(it,at),A(it),e.unbindTexture()}}}let Ye=[];function re(T){if(T.samples>0){if(rt(T)===!1){let x=T.textures,F=T.width,j=T.height,J=i.COLOR_BUFFER_BIT,it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(T),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,J,i.NEAREST),l===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+st),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ye.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ae(T){return Math.min(s.maxSamples,T.samples)}function rt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Rt(T,x){let F=T.colorSpace,j=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==ni&&F!==Nn&&(Wt.getTransfer(F)===Zt?(j!==He||J!==Ie)&&Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",F)),x}function Dt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=Xe,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=se,this.useMultisampledRTT=rt,this.dispose=H}function Bm(i,t){function e(n,s=Nn){let r,a=Wt.getTransfer(s);if(n===Ie)return i.UNSIGNED_BYTE;if(n===Hr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Po)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Co)return i.BYTE;if(n===Io)return i.SHORT;if(n===Ui)return i.UNSIGNED_SHORT;if(n===Gr)return i.INT;if(n===Ve)return i.UNSIGNED_INT;if(n===De)return i.FLOAT;if(n===Ge)return i.HALF_FLOAT;if(n===Do)return i.ALPHA;if(n===No)return i.RGB;if(n===He)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===xs)return i.RED;if(n===Xr)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===qr)return i.RG_INTEGER;if(n===Yr)return i.RGBA_INTEGER;if(n===vs||n===ys||n===Ms||n===Ss)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zr||n===Jr||n===$r||n===Kr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qr||n===jr||n===ta||n===ea||n===na||n===bs||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qr||n===jr)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ea)return r.COMPRESSED_R11_EAC;if(n===na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bs)return r.COMPRESSED_RG11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===va||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ma||n===Sa||n===Ts||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ts)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Gm(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Go(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,w,A){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),p(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&m(g,f,A)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),b(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,y,w):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ce&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ce&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=t.get(f),w=y.envMap,A=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ah),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=w*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,y){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ce&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function b(g,f){let y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hm(i,t,e,n){let s={},r={};function a(y,w){let A=w.program;n.uniformBlockBinding(y,A,s[y.id])}function o(y,w){let A=s[y.id];A===void 0&&(_(y),A=l(y),s[y.id]=A,y.addEventListener("dispose",g));let E=w.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let w=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],A=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,d=A.length;S<d;S++){let M=A[S];if(Array.isArray(M))for(let L=0,C=M.length;L<C;L++)h(M[L],S,L,E);else h(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,A,E){if(u(y,w,A,E)===!0){let S=y.__offset,d=y.value;if(Array.isArray(d)){let M=0;for(let L=0;L<d.length;L++){let C=d[L],N=b(C,!0);p(C,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function p(y,w,A){typeof y=="number"||typeof y=="boolean"?w[A]=y:y.isMatrix3?(w[A]=y.elements[0],w[A+1]=y.elements[1],w[A+2]=y.elements[2],w[A+3]=0,w[A+4]=y.elements[3],w[A+5]=y.elements[4],w[A+6]=y.elements[5],w[A+7]=0,w[A+8]=y.elements[6],w[A+9]=y.elements[7],w[A+10]=y.elements[8],w[A+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-A),A):y.toArray(w,A)}function u(y,w,A,E){let S=y.value,d=w+"_"+A;if(Array.isArray(S)){E[d]===void 0&&(E[d]=[]);let M=E[d],L=!1;for(let C=0;C<S.length;C++)m(S[C],M,C)===!0&&(L=!0);return L}return m(S,E,d)}function m(y,w,A){if(w[A]===void 0)return typeof y=="number"||typeof y=="boolean"?w[A]=y:ArrayBuffer.isView(y)?w[A]=y.slice():w[A]=y.clone(),!0;{let E=w[A];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function _(y){let w=y.uniforms,A=0,E=16;for(let d=0,M=w.length;d<M;d++){let L=Array.isArray(w[d])?w[d]:[w[d]];for(let C=0,N=L.length;C<N;C++){let z=L[C],D=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(w[d])||Array.isArray(z.value),H=A;for(let G=0,K=D.length;G<K;G++){let W=D[G],Q=b(W,k),gt=A%E,_t=gt%Q.boundary,Vt=gt+_t;A+=_t,Vt!==0&&E-Vt<Q.storage&&(A+=E-Vt),G===0&&(H=A),A+=Q.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((A-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let S=A%E;return S>0&&(A+=E-S),y.__size=A,y.__cache={},this}function b(y,w){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):Et("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}function Xm(){return yn===null&&(yn=new Ci(Wm,16,16,Yn,Ge),yn.name="DFG_LUT",yn.minFilter=ye,yn.magFilter=ye,yn.wrapS=pn,yn.wrapT=pn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var su,ru,au,ou,lu,cu,hu,uu,du,fu,pu,mu,gu,_u,xu,vu,yu,Mu,Su,bu,Tu,Au,Eu,wu,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,Bu,zu,ku,Vu,Gu,Hu,Wu,Xu,qu,Yu,Zu,Ju,$u,Ku,Qu,ju,td,ed,nd,id,sd,rd,ad,od,ld,cd,hd,ud,dd,fd,pd,md,gd,_d,xd,vd,yd,Md,Sd,bd,Td,Ad,Ed,wd,Rd,Cd,Id,Pd,Ld,Dd,Nd,Ud,Fd,Od,Bd,zd,kd,Vd,Gd,Hd,Wd,Xd,qd,Yd,Zd,Jd,$d,Kd,Qd,jd,tf,ef,nf,sf,rf,af,of,lf,cf,hf,uf,df,ff,pf,mf,gf,_f,xf,vf,yf,Mf,Sf,bf,Tf,Af,Ef,wf,Rf,Cf,If,Pf,Lf,Df,Nf,Uf,Ff,Of,Bt,Is,wa,Bf,Pc,zf,Jo,dt,Mn,Aa,Vf,Kc,Lc,Yf,Zf,Qc,jc,Jf,$f,Kf,Ca,lp,th,eh,nh,ih,sh,rh,Dc,Nc,Uc,Fc,Oc,$o,Ko,Qo,Yo,Fi,Kp,Qp,kc,nm,Ea,lm,hm,dm,pm,gm,vm,tl,el,wm,Pm,Lm,Dm,Nm,Jc,Rs,Zo,zm,km,nl,il,Vm,ah,Wm,yn,Ia,oh=ml(()=>{qo();qo();su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ru=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,du=`#ifdef USE_BATCHING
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
#endif`,fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wu=`#define PI 3.141592653589793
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
} // validated`,Ru=`vec3 transformedNormal = objectNormal;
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
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Du="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ju=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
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
#endif`,ed=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,nd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_d=`#if defined( USE_MORPHCOLORS )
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
#endif`,xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vd=`#ifdef USE_MORPHTARGETS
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
#endif`,yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ed=`#ifdef USE_NORMALMAP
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
#endif`,wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Hd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wd=`#ifdef USE_SKINNING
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
#endif`,Xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qd=`#ifdef USE_SKINNING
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
#endif`,Yd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$d=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rf=`uniform sampler2D t2D;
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
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,of=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`#include <common>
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
}`,uf=`#if DEPTH_PACKING == 3200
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
}`,df=`#define DISTANCE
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
}`,ff=`#define DISTANCE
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gf=`uniform float scale;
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
}`,_f=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,vf=`uniform vec3 diffuse;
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
}`,yf=`#define LAMBERT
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
}`,Mf=`#define LAMBERT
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
}`,Sf=`#define MATCAP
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
}`,bf=`#define MATCAP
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
}`,Tf=`#define NORMAL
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
}`,Af=`#define NORMAL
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
}`,Ef=`#define PHONG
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
}`,wf=`#define PHONG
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
}`,Rf=`#define STANDARD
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
}`,Cf=`#define STANDARD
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
}`,If=`#define TOON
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
}`,Pf=`#define TOON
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
}`,Lf=`uniform float size;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Uf=`uniform vec3 color;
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
}`,Ff=`uniform float rotation;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:su,alphahash_pars_fragment:ru,alphamap_fragment:au,alphamap_pars_fragment:ou,alphatest_fragment:lu,alphatest_pars_fragment:cu,aomap_fragment:hu,aomap_pars_fragment:uu,batching_pars_vertex:du,batching_vertex:fu,begin_vertex:pu,beginnormal_vertex:mu,bsdfs:gu,iridescence_fragment:_u,bumpmap_pars_fragment:xu,clipping_planes_fragment:vu,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:Mu,clipping_planes_vertex:Su,color_fragment:bu,color_pars_fragment:Tu,color_pars_vertex:Au,color_vertex:Eu,common:wu,defaultnormal_vertex:Ru,displacementmap_pars_vertex:Cu,displacementmap_vertex:Iu,emissivemap_fragment:Pu,emissivemap_pars_fragment:Lu,colorspace_fragment:Du,colorspace_pars_fragment:Nu,envmap_fragment:Uu,envmap_common_pars_fragment:Fu,envmap_pars_fragment:Ou,envmap_pars_vertex:Bu,envmap_physical_pars_fragment:Ju,envmap_vertex:zu,fog_vertex:ku,fog_pars_vertex:Vu,fog_fragment:Gu,fog_pars_fragment:Hu,gradientmap_pars_fragment:Wu,lightmap_pars_fragment:Xu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Yu,lights_pars_begin:Zu,lights_toon_fragment:$u,lights_toon_pars_fragment:Ku,lights_phong_fragment:Qu,lights_phong_pars_fragment:ju,lights_physical_fragment:td,lights_physical_pars_fragment:ed,lights_fragment_begin:nd,lights_fragment_maps:id,lights_fragment_end:sd,lightprobes_pars_fragment:rd,logdepthbuf_fragment:ad,logdepthbuf_pars_fragment:od,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:cd,map_fragment:hd,map_pars_fragment:ud,map_particle_fragment:dd,map_particle_pars_fragment:fd,metalnessmap_fragment:pd,metalnessmap_pars_fragment:md,morphinstance_vertex:gd,morphcolor_vertex:_d,morphnormal_vertex:xd,morphtarget_pars_vertex:vd,morphtarget_vertex:yd,normal_fragment_begin:Md,normal_fragment_maps:Sd,normal_pars_fragment:bd,normal_pars_vertex:Td,normal_vertex:Ad,normalmap_pars_fragment:Ed,clearcoat_normal_fragment_begin:wd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Cd,iridescence_pars_fragment:Id,opaque_fragment:Pd,packing:Ld,premultiplied_alpha_fragment:Dd,project_vertex:Nd,dithering_fragment:Ud,dithering_pars_fragment:Fd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:Bd,shadowmap_pars_fragment:zd,shadowmap_pars_vertex:kd,shadowmap_vertex:Vd,shadowmask_pars_fragment:Gd,skinbase_vertex:Hd,skinning_pars_vertex:Wd,skinning_vertex:Xd,skinnormal_vertex:qd,specularmap_fragment:Yd,specularmap_pars_fragment:Zd,tonemapping_fragment:Jd,tonemapping_pars_fragment:$d,transmission_fragment:Kd,transmission_pars_fragment:Qd,uv_pars_fragment:jd,uv_pars_vertex:tf,uv_vertex:ef,worldpos_vertex:nf,background_vert:sf,background_frag:rf,backgroundCube_vert:af,backgroundCube_frag:of,cube_vert:lf,cube_frag:cf,depth_vert:hf,depth_frag:uf,distance_vert:df,distance_frag:ff,equirect_vert:pf,equirect_frag:mf,linedashed_vert:gf,linedashed_frag:_f,meshbasic_vert:xf,meshbasic_frag:vf,meshlambert_vert:yf,meshlambert_frag:Mf,meshmatcap_vert:Sf,meshmatcap_frag:bf,meshnormal_vert:Tf,meshnormal_frag:Af,meshphong_vert:Ef,meshphong_frag:wf,meshphysical_vert:Rf,meshphysical_frag:Cf,meshtoon_vert:If,meshtoon_frag:Pf,points_vert:Lf,points_frag:Df,shadow_vert:Nf,shadow_frag:Uf,sprite_vert:Ff,sprite_frag:Of},Is=class extends Ae{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:oi});r.uniforms.tEquirect.value=e;let a=new Ke(s,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=ye),new Li(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Li(1,10,null),this._boxMesh=new Ke(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ln||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Bf=256,Pc=256,zf=512,Jo=class{constructor(t){this._cubeMapGenerator=new wa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ta(6/r),16),Bf),o=Math.min(2*a,Pc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ra(a,!1,!1),n.texture.minFilter=ye);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kf());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ln||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ta(s),Pc),zf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ra(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ee([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ee([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ee([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ee([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ee([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ee([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ee([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ee([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ee([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ee([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ee([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Ee([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Ee([dt.lights,dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Mn.physical={uniforms:Ee([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};Aa={r:0,b:0,g:0},Vf=new jt,Kc=new Lt;Kc.set(-1,0,0,0,1,0,0,0,1);Lc=256,Yf=3,Zf=20,Qc=256,jc=16,Jf=3,$f=new U,Kf=new Xt,Ca=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$f}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Kf));let g=new Li(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lc,Ta(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===qn?this._setSize(t.image.length===0?Lc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ra(t,!1,!1),n=Math.log2(t)-Yf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ra(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qf(),this._integrationMaterial=jf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jf)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};lp={[yo]:"LINEAR_TONE_MAPPING",[Mo]:"REINHARD_TONE_MAPPING",[So]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Eo]:"NEUTRAL_TONE_MAPPING",[To]:"CUSTOM_TONE_MAPPING"};th=new Pe,eh=new hn(1,1),nh=new rs(1),ih=new Zi,sh=new Ji,rh=new ss,Dc=[],Nc=[],Uc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);$o=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cp(e.type)}},Ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jp(e.type)}},Qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yo=/(\w+)(\])?(\[|\.)?/g;Fi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$p(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Kp=37297,Qp=0;kc=new Lt;nm={[yo]:"Linear",[Mo]:"Reinhard",[So]:"Cineon",[bo]:"ACESFilmic",[Ao]:"AgX",[Eo]:"Neutral",[To]:"Custom"};Ea=new U;lm=/^[ \t]*#include +<([\w\d./]+)>/gm;hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;dm={[fs]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};pm={[qn]:"ENVMAP_MODE_REFRACTION"};gm={[vo]:"ENVMAP_BLENDING_MULTIPLY",[cc]:"ENVMAP_BLENDING_MIX",[hc]:"ENVMAP_BLENDING_ADD"};vm=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=vm++,this.code=t,this.usedTimes=0}};wm=0;Pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dm=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Nm=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Jc=new jt,Rs=new U,Zo=new U;zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,km=`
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

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new as(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:zm,fragmentShader:km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,m=null,_=null,b=typeof XRWebGLBinding<"u",g=new nl,f={},y=e.getContextAttributes(),w=null,A=null,E=[],S=[],d=new Ft,M=null,L=null,C=new Re;C.viewport=new Kt;let N=new Re;N.viewport=new Kt;let z=[C,N],D=new Br,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Ri,E[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Ri,E[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Ri,E[Z]=ft),ft.getHandSpace()};function $(Z){let ft=S.indexOf(Z.inputSource);if(ft===-1)return;let vt=E[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let ft=S[Z];ft!==null&&(S[Z]=null,E[Z].disconnect(ft))}k=null,H=null,g.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(w),m=null,u=null,p=null,s=null,A=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?vn:gn,At=y.stencil?li:Ve);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Ae(u.textureWidth,u.textureHeight,{format:He,type:Ie,depthTexture:new hn(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new Ae(m.framebufferWidth,m.framebufferHeight,{format:He,type:Ie,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],At=S.indexOf(vt);At>=0&&(S[At]=null,E[At].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],At=S.indexOf(vt);if(At===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=S.length){S.push(vt),At=Nt;break}else if(S[Nt]===null){S[Nt]=vt,At=Nt;break}if(At===-1)break}let pt=E[At];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),D.near=N.near=C.near=ft,D.far=N.far=C.far=vt,(k!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=Z.layers.mask|6,C.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let At=Z.parent,pt=D.cameras;W(D,At);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],At);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,D,At)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_r*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let gt=null;function _t(Z,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let At=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let wt=0;wt<vt.length;wt++){let Jt=vt[wt],ie=null;if(m!==null)ie=m.getViewport(Jt);else{let xe=p.getViewSubImage(u,Jt);ie=xe.viewport,wt===0&&(t.setRenderTargetTextures(A,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(A))}let Gt=z[wt];Gt===void 0&&(Gt=new Re,Gt.layers.enable(wt),Gt.viewport=new Kt,z[wt]=Gt),Gt.matrix.fromArray(Jt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Jt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ie.x,ie.y,ie.width,ie.height),wt===0&&(D.matrix.copy(Gt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Gt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let wt=p.getDepthInformation(vt[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),p=n.getBinding();for(let wt=0;wt<vt.length;wt++){let Jt=vt[wt].camera;if(Jt){let ie=f[Jt];ie||(ie=new as,f[Jt]=ie);let Gt=p.getCameraImage(Jt);ie.sourceTexture=Gt}}}}for(let vt=0;vt<E.length;vt++){let At=S[vt],pt=E[vt];At!==null&&pt!==void 0&&pt.update(At,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Vt=new $c;Vt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},Vm=new jt,ah=new Lt;ah.set(-1,0,0,0,1,0,0,0,1);Wm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;Ia=class{constructor(t={}){let{canvas:e=Mc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ie}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=m,g=new Set([Yr,qr,Xr]),f=new Set([Ie,Ve,Ui,li,Hr,Wr]),y=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,d=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,z=null,D=null,k=null,H=null;this._outputColorSpace=Oe;let $=0,G=0,K=null,W=-1,Q=null,gt=new Kt,_t=new Kt,Vt=null,Z=new Xt(0),ft=0,vt=e.width,At=e.height,pt=1,Nt=null,ce=null,wt=new Kt(0,0,vt,At),Jt=new Kt(0,0,vt,At),ie=!1,Gt=new si,xe=new Mr,oe=!1,We=!1,se=new jt,en=new U,ve=new Kt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function qe(){return K===null?pt:1}let P=n;function Ye(v,I){return e.getContext(v,I)}let re,ae,rt,fe,Rt,Dt,T,x,F,j,J,it,at,q,Y,st,xt,R,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){let I="webgl2";if(P=Ye(I,v),P===null)throw Ye(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(v){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),It("WebGLRenderer: "+v.message),v}function Ct(){re=new np(P),re.init(),nt=new Bm(P,re),ae=new Xf(P,re,t,nt),rt=new Fm(P,re),ae.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),D=P.createFramebuffer(),k=P.createFramebuffer(),H=P.createFramebuffer(),fe=new rp(P),Rt=new Sm,Dt=new Om(P,re,rt,Rt,ae,nt,fe),T=new ep(C),x=new iu(P),ct=new Hf(P,x),F=new ip(P,x,fe,ct),j=new op(P,F,x,ct,fe),R=new ap(P,ae,Dt),Y=new qf(Rt),J=new Mm(C,T,re,ae,ct,Y),it=new Gm(C,Rt),at=new Tm,q=new Im(re),xt=new Gf(C,T,rt,j,_,l),st=new Um(C,j,ae),ht=new Hm(P,fe,ae,rt),X=new Wf(P,re,fe),tt=new sp(P,re,fe),fe.programs=J.programs,C.capabilities=ae,C.extensions=re,C.properties=Rt,C.renderLists=at,C.shadowMap=st,C.state=rt,C.info=fe}b!==Ie&&(L=new cp(b,e.width,e.height,o,s,r));let et=new il(C,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=re.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=re.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,At,!1))},this.getSize=function(v){return v.set(vt,At)},this.setSize=function(v,I,V=!0){if(et.isPresenting){Et("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,At=I,e.width=Math.floor(v*pt),e.height=Math.floor(I*pt),V===!0&&(e.style.width=v+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(v,I,V){vt=v,At=I,pt=V,e.width=Math.floor(v*V),e.height=Math.floor(I*V),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(b===Ie){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(wt)},this.setViewport=function(v,I,V,O){v.isVector4?wt.set(v.x,v.y,v.z,v.w):wt.set(v,I,V,O),rt.viewport(gt.copy(wt).multiplyScalar(qe()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,I,V,O){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,I,V,O),rt.scissor(_t.copy(Jt).multiplyScalar(qe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(v){rt.setScissorTest(ie=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,V=!0){let O=0;if(v){let B=!1;if(K!==null){let ot=K.texture.format;B=g.has(ot)}if(B){let ot=K.texture.type,yt=f.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,Pt=lt.g,Ht=lt.b;yt?(y[0]=Tt,y[1]=Pt,y[2]=Ht,y[3]=mt,P.clearBufferuiv(P.COLOR,0,y)):(w[0]=Tt,w[1]=Pt,w[2]=Ht,w[3]=mt,P.clearBufferiv(P.COLOR,0,w))}else O|=P.COLOR_BUFFER_BIT}I&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),z=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),L!==null&&L.dispose(),xt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),Rt.dispose(),T.dispose(),j.dispose(),F.dispose(),ct.dispose(),ht.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",rl),et.removeEventListener("sessionend",al),Zn.stop()};function Ut(v){v.preventDefault(),zo("WebGLRenderer: Context Lost."),N=!0}function bt(){zo("WebGLRenderer: Context Restored."),N=!1;let v=fe.autoReset,I=st.enabled,V=st.autoUpdate,O=st.needsUpdate,B=st.type;Ct(),fe.autoReset=v,st.enabled=I,st.autoUpdate=V,st.needsUpdate=O,st.type=B}function ut(v){It("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ot(v){let I=v.target;I.removeEventListener("dispose",Ot),he(I)}function he(v){nn(v),Rt.remove(v)}function nn(v){let I=Rt.get(v).programs;I!==void 0&&(I.forEach(function(V){J.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,V,O,B,ot){I===null&&(I=Ne);let yt=B.isMesh&&B.matrixWorld.determinantAffine()<0,lt=hh(v,I,V,O,B);rt.setMaterial(O,yt);let mt=V.index,Tt=1;if(O.wireframe===!0){if(mt=F.getWireframeAttribute(V),mt===void 0)return;Tt=2}let Pt=V.drawRange,Ht=V.attributes.position,St=Pt.start*Tt,kt=(Pt.start+Pt.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),kt=Math.min(kt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),kt=Math.min(kt,mt.count)):Ht!=null&&(St=Math.max(St,0),kt=Math.min(kt,Ht.count));let le=kt-St;if(le<0||le===1/0)return;ct.setup(B,O,lt,V,mt);let Qt,$t=X;if(mt!==null&&(Qt=x.get(mt),$t=tt,$t.setIndex(Qt)),B.isMesh)O.wireframe===!0?(rt.setLineWidth(O.wireframeLinewidth*qe()),$t.setMode(P.LINES)):$t.setMode(P.TRIANGLES);else if(B.isLine){let Me=O.linewidth;Me===void 0&&(Me=1),rt.setLineWidth(Me*qe()),B.isLineSegments?$t.setMode(P.LINES):B.isLineLoop?$t.setMode(P.LINE_LOOP):$t.setMode(P.LINE_STRIP)}else B.isPoints?$t.setMode(P.POINTS):B.isSprite&&$t.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(re.get("WEBGL_multi_draw"))$t.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Me=B._multiDrawStarts,Mt=B._multiDrawCounts,we=B._multiDrawCount,Yt=mt?x.get(mt).bytesPerElement:1,Jn=Rt.get(O).currentProgram.getUniforms();for(let Se=0;Se<we;Se++)Jn.setValue(P,"_gl_DrawID",Se),$t.render(Me[Se]/Yt,Mt[Se])}else if(B.isInstancedMesh)$t.renderInstances(St,le,B.count);else if(V.isInstancedBufferGeometry){let Me=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Mt=Math.min(V.instanceCount,Me);$t.renderInstances(St,le,Mt)}else $t.render(St,le)};function sl(v,I,V,O){z!==null&&v.isNodeMaterial&&z.setObject(O,v),oe===!0&&Y.setState(v,V,!1),v.transparent===!0&&v.side===je&&v.forceSinglePass===!1?(v.side=Ce,v.needsUpdate=!0,zi(v,I,O),v.side=Xn,v.needsUpdate=!0,zi(v,I,O),v.side=je):zi(v,I,O)}this.compile=function(v,I,V=null){V===null&&(V=v),z!==null&&z.renderStart(v,I,V),S=q.get(V),S.init(I),M.push(S),V.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),v!==V&&v.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),We=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,We),oe===!0&&Y.setGlobalState(this.clippingPlanes,I),z!==null&&st.render(S.state.shadowsArray,V,I);let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];sl(lt,V,I,B),O.add(lt)}else sl(ot,V,I,B),O.add(ot)}),S=M.pop(),z!==null&&z.renderEnd(),O},this.compileAsync=function(v,I,V=null){let O=this.compile(v,I,V);return new Promise(B=>{function ot(){if(O.forEach(function(yt){let mt=Rt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&O.delete(yt)}),O.size===0){B(v);return}setTimeout(ot,10)}re.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Da=null;function lh(v){Da&&Da(v)}function rl(){Zn.stop()}function al(){Zn.start()}let Zn=new $c;Zn.setAnimationLoop(lh),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(v){Da=v,et.setAnimationLoop(v),v===null?Zn.stop():Zn.start()},et.addEventListener("sessionstart",rl),et.addEventListener("sessionend",al),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(v,I);let V=et.enabled===!0&&et.isPresenting===!0,O=L!==null&&(K===null||V)&&L.begin(C,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,I,K),S=q.get(v,M.length),S.init(I),S.state.textureUnits=Dt.getTextureUnits(),M.push(S),se.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?xe.setFromArrayCamera(I):Gt.setFromProjectionMatrix(se,Je,I.reversedDepth),We=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,We),E=at.get(v,d.length),E.init(),d.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=C.xr.getDepthSensingMesh();yt!==null&&Na(yt,I,-1/0,C.sortObjects)}Na(v,I,0,C.sortObjects),E.finish(),z!==null&&z.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(Nt,ce),Xe=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Xe&&xt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Y.beginShadows();let B=S.state.shadowsArray;if(st.render(B,v,I),oe===!0&&Y.endShadows(),(O&&L.hasRenderPass())===!1){let yt=E.opaque,lt=E.transmissive;if(S.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Ht=mt[Tt];ll(yt,lt,v,Ht)}Xe&&xt.render(v);for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Ht=mt[Tt];ol(E,v,Ht,Ht.viewport)}}else lt.length>0&&ll(yt,lt,v,I),Xe&&xt.render(v),ol(E,v,I)}K!==null&&G===0&&(Dt.updateMultisampleRenderTarget(K),Dt.updateRenderTargetMipmap(K)),O&&L.end(C),v.isScene===!0&&v.onAfterRender(C,v,I),ct.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(S=M[M.length-1],Dt.setTextureUnits(S.state.textureUnits),oe===!0&&Y.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,z!==null&&z.renderEnd()};function Na(v,I,V,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let yt=I.isArrayCamera?xe:Gt;if(!v.frustumCulled||v.intersectsFrustum(yt)){O&&ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(se);let lt=j.update(v),mt=v.material;mt.visible&&E.push(v,lt,mt,V,ve.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=I.isArrayCamera?xe:Gt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ve.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ve.copy(lt.boundingSphere.center)),ve.applyMatrix4(v.matrixWorld).applyMatrix4(se)),Array.isArray(mt)){let Tt=lt.groups;for(let Pt=0,Ht=Tt.length;Pt<Ht;Pt++){let St=Tt[Pt],kt=mt[St.materialIndex];kt&&kt.visible&&E.push(v,lt,kt,V,ve.z,St,I)}}else mt.visible&&E.push(v,lt,mt,V,ve.z,null,I)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)Na(ot[yt],I,V,O)}function ol(v,I,V,O){let{opaque:B,transmissive:ot,transparent:yt}=v;S.setupLightsView(V),oe===!0&&Y.setGlobalState(C.clippingPlanes,V),O&&rt.viewport(gt.copy(O)),B.length>0&&Ps(B,I,V),ot.length>0&&Ps(ot,I,V),yt.length>0&&Ps(yt,I,V),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function ll(v,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let St=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new Ae(1,1,{generateMipmaps:!0,type:St?Ge:Ie,minFilter:Dn,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ot=S.state.transmissionRenderTarget[O.id],yt=O.viewport||gt;ot.setSize(yt.z*C.transmissionResolutionScale,yt.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),mt=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(ot),C.getClearColor(Z),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),Xe&&xt.render(V);let Pt=C.toneMapping;C.toneMapping=tn;let Ht=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),oe===!0&&Y.setGlobalState(C.clippingPlanes,O),Ps(v,V,O),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),re.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let kt=0,le=I.length;kt<le;kt++){let Qt=I[kt],{object:$t,geometry:Me,material:Mt,group:we}=Qt;if(Mt.side===je&&$t.layers.test(O.layers)){let Yt=Mt.side;Mt.side=Ce,Mt.needsUpdate=!0,cl($t,V,O,Me,Mt,we),Mt.side=Yt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}C.setRenderTarget(lt,mt,Tt),C.setClearColor(Z,ft),Ht!==void 0&&(O.viewport=Ht),C.toneMapping=Pt}function Ps(v,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,ot=v.length;B<ot;B++){let yt=v[B],{object:lt,geometry:mt,group:Tt}=yt,Pt=yt.material;Pt.allowOverride===!0&&O!==null&&(Pt=O),lt.layers.test(V.layers)&&cl(lt,I,V,mt,Pt,Tt)}}function cl(v,I,V,O,B,ot){z!==null&&B.isNodeMaterial&&z.setObject(v,B),v.onBeforeRender(C,I,V,O,B,ot),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(C,I,V,O,v,ot),B.transparent===!0&&B.side===je&&B.forceSinglePass===!1?(B.side=Ce,B.needsUpdate=!0,C.renderBufferDirect(V,I,O,B,v,ot),B.side=Xn,B.needsUpdate=!0,C.renderBufferDirect(V,I,O,B,v,ot),B.side=je):C.renderBufferDirect(V,I,O,B,v,ot),v.onAfterRender(C,I,V,O,B,ot)}function hl(v){let I=0;for(let V of v)V.texture!==null&&I++;return I}function zi(v,I,V){I.isScene!==!0&&(I=Ne);let O=Rt.get(v),B=S.state.lights,ot=S.state.shadowsArray,yt=B.state.version,lt=J.getParameters(v,B.state,ot,I,V,S.state.lightProbeGridArray),mt=J.getProgramCacheKey(lt),Tt=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=T.get(v.envMap||O.environment,Pt),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Ot),Tt=new Map,O.programs=Tt,O.programVariants=new Map);let Ht=Tt.get(mt);if(Ht!==void 0){if(O.currentProgram===Ht&&O.lightsStateVersion===yt)return dl(v,lt),Ht}else lt.uniforms=J.getUniforms(v),z!==null&&v.isNodeMaterial&&z.build(v,V,lt),v.onBeforeCompile(lt,C),Ht=J.acquireProgram(lt,mt),Tt.set(mt,Ht),O.uniforms=lt.uniforms;let St=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),dl(v,lt),O.needsLights=dh(v),O.lightsStateVersion=yt,O.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.sunLights.value=B.state.sun,St.sunLightShadows.value=B.state.sunShadow,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.sunShadowMatrix.value=B.state.sunShadowMatrix,St.sunShadowCascade.value=B.state.sunShadowCascade,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=hl(S.state.lightProbeGridArray),O.currentProgram=Ht,O.uniformsList=null,Ht}function ch(v,I,V,O,B){let ot=Rt.get(v),yt=ot.currentProgram.id+","+O+","+B,lt=ot.programVariants.get(yt);return lt===void 0?(lt=zi(v,I,V),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=O,ot.toneMapping=B),lt}function ul(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Fi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function dl(v,I){let V=Rt.get(v);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function hh(v,I,V,O,B){I.isScene!==!0&&(I=Ne),Dt.resetTextureUnits();let ot=I.fog,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,lt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Wt.workingColorSpace,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Tt=T.get(O.envMap||yt,mt),Pt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!V.morphAttributes.position,kt=!!V.morphAttributes.normal,le=!!V.morphAttributes.color,Qt=tn;O.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qt=C.toneMapping);let $t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=$t!==void 0?$t.length:0,Mt=Rt.get(O),we=S.state.lights;if(oe===!0&&(We===!0||v!==Q)){let te=v===Q&&O.id===W;Y.setState(O,v,te)}let Yt=!1,Jn=!1;O.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==we.state.version||B.isBatchedMesh&&Mt.batching===!1||!B.isBatchedMesh&&Mt.batching===!0||B.isBatchedMesh&&Mt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Mt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Mt.instancing===!1||!B.isInstancedMesh&&Mt.instancing===!0||B.isSkinnedMesh&&Mt.skinning===!1||!B.isSkinnedMesh&&Mt.skinning===!0||B.isInstancedMesh&&Mt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Mt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Mt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Mt.instancingMorph===!1&&B.morphTexture!==null||Mt.envMap!==Tt||O.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Ht||Mt.morphTargets!==St||Mt.morphNormals!==kt||Mt.morphColors!==le||Mt.morphTargetsCount!==Me||Mt.numLightProbeGrids!==hl(S.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==Qt)&&(Jn=!0):(Yt=!0,Mt.__version=O.version);let Se=Mt.currentProgram;(Yt===!0||Jn===!0)&&(Se=Jn===!0?ch(O,I,B,lt,Qt):zi(O,I,B),z&&O.isNodeMaterial&&z.onUpdateProgram(O,Se,Mt));let Ls=!1,Un=!1,$n=!1,qt=Se.getUniforms(),_e=Mt.uniforms;if(rt.useProgram(Se.program)&&(Ls=!0,Un=!0,$n=!0),O.id!==W&&(W=O.id,Un=!0),Ls||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(P,"projectionMatrix",v.projectionMatrix),qt.setValue(P,"viewMatrix",v.matrixWorldInverse);let pe=qt.map.cameraPosition;pe!==void 0&&pe.setValue(P,en.setFromMatrixPosition(v.matrixWorld)),ae.logarithmicDepthBuffer&&qt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&qt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Un=!0,$n=!0)}if(Mt.needsLights&&(we.state.sunShadowMap.length>0&&qt.setValue(P,"sunShadowMap",we.state.sunShadowMap,Dt),we.state.directionalShadowMap.length>0&&qt.setValue(P,"directionalShadowMap",we.state.directionalShadowMap,Dt),we.state.spotShadowMap.length>0&&qt.setValue(P,"spotShadowMap",we.state.spotShadowMap,Dt),we.state.pointShadowMap.length>0&&qt.setValue(P,"pointShadowMap",we.state.pointShadowMap,Dt)),B.isSkinnedMesh){qt.setOptional(P,B,"bindMatrix"),qt.setOptional(P,B,"bindMatrixInverse");let te=B.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),qt.setValue(P,"boneTexture",te.boneTexture,Dt))}B.isBatchedMesh&&(qt.setOptional(P,B,"batchingTexture"),qt.setValue(P,"batchingTexture",B._matricesTexture,Dt),qt.setOptional(P,B,"batchingIdTexture"),qt.setValue(P,"batchingIdTexture",B._indirectTexture,Dt),qt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&qt.setValue(P,"batchingColorTexture",B._colorsTexture,Dt));let sn=V.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&R.update(B,V,Se),(Un||Mt.receiveShadow!==B.receiveShadow)&&(Mt.receiveShadow=B.receiveShadow,qt.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(_e.envMapIntensity.value=I.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=Xm()),Un){if(qt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Mt.needsLights&&uh(_e,$n),ot&&O.fog===!0&&it.refreshFogUniforms(_e,ot),it.refreshMaterialUniforms(_e,O,pt,At,S.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let te=A,pe=0;for(let un of S.state.lightProbeGridArray)un.texture!==null&&(te.textures[pe]=un.texture,te.min[pe]=un.boundingBox.min,te.max[pe]=un.boundingBox.max,te.resolution[pe]=un.resolution,te.intensity[pe]=un.intensity,pe++);for(let un in te)te[un].length=pe;_e.probesSH.value=te.textures,_e.probesMin.value=te.min,_e.probesMax.value=te.max,_e.probesResolution.value=te.resolution,_e.probesIntensity.value=te.intensity}Fi.upload(P,ul(Mt),_e,Dt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Fi.upload(P,ul(Mt),_e,Dt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&qt.setValue(P,"center",B.center),qt.setValue(P,"modelViewMatrix",B.modelViewMatrix),qt.setValue(P,"normalMatrix",B.normalMatrix),qt.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let te=O.uniformsGroups;for(let pe=0,un=te.length;pe<un;pe++){let pl=te[pe];ht.update(pl,Se),ht.bind(pl,Se)}}return Se}function uh(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function dh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,I,V){let O=Rt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Rt.get(v.texture).__webglTexture=I,Rt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let V=Rt.get(v);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,V=0){K=v,$=I,G=V;let O=null,B=!1,ot=!1;if(v){let lt=Rt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Vt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Vt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Dt.rebindTextures(v,Rt.get(v.texture).__webglTexture,Rt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&Rt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=Rt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?O=Tt[I][V]:O=Tt[I],B=!0):v.samples>0&&Dt.useMultisampledRTT(v)===!1?O=Rt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?O=Tt[V]:O=Tt,gt.copy(v.viewport),_t.copy(v.scissor),Vt=v.scissorTest}else gt.copy(wt).multiplyScalar(pt).round(),_t.copy(Jt).multiplyScalar(pt).round(),Vt=ie;if(V!==0&&(O=D),rt.bindFramebuffer(P.FRAMEBUFFER,O)&&rt.drawBuffers(v,O),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Vt),B){let lt=Rt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,V)}else if(ot){let lt=I;for(let mt=0;mt<v.textures.length;mt++){let Tt=Rt.get(v.textures[mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,V,lt)}}else if(v!==null&&V!==0){let lt=Rt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,V)}W=-1};function fl(v){let I=Rt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=ae.textureFormatReadable(v.format),I.__typeReadable=ae.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,V,O,B,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],Ht=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let kt=fl(Pt);if(kt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&V>=0&&V<=v.height-B&&P.readPixels(I,V,O,B,nt.convert(Ht),nt.convert(St),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,I,V,O,B,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=v.width-O&&V>=0&&V<=v.height-B){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],Ht=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let kt=fl(Pt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(I,V,O,B,nt.convert(Ht),nt.convert(St),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt);let Qt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bc(P,Qt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(le),P.deleteSync(Qt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,V=0){let O=Math.pow(2,-V),B=Math.floor(v.image.width*O),ot=Math.floor(v.image.height*O),yt=I!==null?I.x:0,lt=I!==null?I.y:0;Dt.setTexture2D(v,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,yt,lt,B,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,I,V=null,O=null,B=0,ot=0){let yt,lt,mt,Tt,Pt,Ht,St,kt,le,Qt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(V!==null)yt=V.max.x-V.min.x,lt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Tt=V.min.x,Pt=V.min.y,Ht=V.isBox3?V.min.z:0;else{let qt=Math.pow(2,-B);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=Qt.depth:v.isData3DTexture?mt=Math.floor(Qt.depth*qt):mt=1,Tt=0,Pt=0,Ht=0}O!==null?(St=O.x,kt=O.y,le=O.z):(St=0,kt=0,le=0);let $t=nt.convert(I.format),Me=nt.convert(I.type),Mt;I.isData3DTexture?(Dt.setTexture3D(I,0),Mt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Dt.setTexture2DArray(I,0),Mt=P.TEXTURE_2D_ARRAY):(Dt.setTexture2D(I,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let we=rt.getParameter(P.UNPACK_ROW_LENGTH),Yt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),Jn=rt.getParameter(P.UNPACK_SKIP_PIXELS),Se=rt.getParameter(P.UNPACK_SKIP_ROWS),Ls=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Qt.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Qt.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht);let Un=v.isDataArrayTexture||v.isData3DTexture,$n=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let qt=Rt.get(v),_e=Rt.get(I),sn=Rt.get(qt.__renderTarget),te=Rt.get(_e.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let pe=0;pe<mt;pe++)Un&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(v).__webglTexture,B,Ht+pe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,ot,le+pe)),P.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,kt,St+yt,kt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||Rt.has(v)){let qt=Rt.get(v),_e=Rt.get(I);rt.bindFramebuffer(P.READ_FRAMEBUFFER,k),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let sn=0;sn<mt;sn++)Un?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,B,Ht+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,B),$n?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.__webglTexture,ot,le+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,ot),B!==0?P.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,kt,St+yt,kt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):$n?P.copyTexSubImage3D(Mt,ot,St,kt,le+sn,Tt,Pt,yt,lt):P.copyTexSubImage2D(Mt,ot,St,kt,Tt,Pt,yt,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Mt,ot,St,kt,le,yt,lt,mt,$t,Me,Qt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,St,kt,le,Qt.width,Qt.height,mt,$t,Qt.data):P.texSubImage3D(Mt,ot,St,kt,le,yt,lt,mt,$t,Me,Qt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,St,kt,yt,lt,$t,Me,Qt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,St,kt,Qt.width,Qt.height,$t,Qt.data):P.texSubImage2D(P.TEXTURE_2D,ot,St,kt,yt,lt,$t,Me,Qt);rt.pixelStorei(P.UNPACK_ROW_LENGTH,we),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Jn),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Se),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ls),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){Rt.get(v).__webglFramebuffer===void 0&&Dt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Dt.setTextureCube(v,0):v.isData3DTexture?Dt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Dt.setTexture2DArray(v,0):Dt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){$=0,G=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}});var qm=fh(()=>{oh();window.THREE={ShaderMaterial:Qe,GLSL3:Es,BufferGeometry:Le,BufferAttribute:Be,Mesh:Ke,Scene:Qi,Camera:ai,WebGLRenderTarget:Ae,HalfFloatType:Ge,RGBAFormat:He,LinearFilter:ye,NearestFilter:ne,RepeatWrapping:Ai,UnsignedByteType:Ie,LinearMipmapLinearFilter:Dn,WebGL3DRenderTarget:$i,DataTexture:Ci,FloatType:De,DoubleSide:je,Group:Rn,Float32BufferAttribute:de,DataUtils:ds,Points:is,InstancedBufferGeometry:us,IcosahedronGeometry:ls,Sphere:In,InstancedBufferAttribute:ns,DepthTexture:hn,UnsignedIntType:Ve,LessEqualCompare:As,RedFormat:xs,OrthographicCamera:Pi,PerspectiveCamera:Re,CatmullRomCurve3:os,SphereGeometry:cs,Uint16BufferAttribute:ii,Object3D:ze,DynamicDrawUsage:Bo,CustomBlending:zr,AddEquation:Pn,OneFactor:kr,OneMinusSrcAlphaFactor:ms,PlaneGeometry:ri,AdditiveBlending:ps,Euler:xn,WebGLRenderer:Ia,LinearSRGBColorSpace:ni,NoToneMapping:tn,Vector2:Ft,Vector3:U,Vector4:Kt,Matrix4:jt,Quaternion:$e}});qm();})();

(() => {
'use strict';
// ─────────────────────────────────────────────────────────────
//  SÜRÜM: sayfa ile bu dosya aynı kurulumdan mı?
//  Tarayıcı eski /bogaz/ sayfasını 10 dakika saklar; yeni yayından hemen sonra eski sayfa yeni kodla buluşabilir.
//  Uymuyorsa saklanan kopyalar atılır ve sayfa yeni bir adresle (?t=) açılır. Damgayı yap.py koyar.
// ─────────────────────────────────────────────────────────────
const SURUM = '9079cf15';
if (window.SEYIR_SURUM !== SURUM) {
  const a = new URL(location.href), n = +a.searchParams.get('t') || 0, y = document.getElementById('yukT'), kod = document.currentScript?.src;
  if (n < 6) {
    if (y) y.textContent = n ? 'Yeni sürüm hazırlanıyor, birazdan açılacak' : 'Yeni sürüm açılıyor';
    (async () => {
      try { for (const ad of await caches.keys()) { const c = await caches.open(ad); for (const k of await c.keys()) if (new URL(k.url).pathname.startsWith('/bogaz/')) await c.delete(k); } } catch (e) {}
      await Promise.allSettled([location.pathname, kod].filter(Boolean).map(u => fetch(u, { cache: 'reload' })));
      if (n) await new Promise(r => setTimeout(r, 10000));
      a.searchParams.set('t', n + 1); location.replace(a);
    })();
    return;
  }
}
if (/[?&]t=/.test(location.search)) try { const a = new URL(location.href); a.searchParams.delete('t'); history.replaceState(history.state, '', a); } catch (e) {}

// ─────────────────────────────────────────────────────────────
//  TEMEL: matematik, rastgelelik, gürültü
// ─────────────────────────────────────────────────────────────
const { Vector2: V2, Vector3: V3, Vector4: V4, Matrix4: M4, Quaternion: Quat } = THREE;
let R, SAHNE, KAM;                                  // çizici, sahne, kamera
const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const sat = x => x < 0 ? 0 : x > 1 ? 1 : x;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(ix, iy) { let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function vnoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy;
  fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10); fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
function fbm(x, y, o = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; a *= .5; const t = x * 1.6 - y * 1.2; y = x * 1.2 + y * 1.6; x = t + 7.3; } return s / n; }

// Kalite: 0 düşük · 1 orta · 2 yüksek · 3 ultra
const QS = new URLSearchParams(location.search);
const KALITE = [
  { ad: 'Düşük',  pr: .62, msaa: 0, sh: 1024, fft: 128, bulut: .30, bAdim: 44, yans: .30, evMenzil: .34, agac: .35, sis: 8,  suHalka: 140, suDilim: 180 },
  { ad: 'Orta',   pr: .82, msaa: 2, sh: 1536, fft: 128, bulut: .38, bAdim: 60, yans: .40, evMenzil: .56, agac: .6,  sis: 12, suHalka: 220, suDilim: 300 },
  { ad: 'Yüksek', pr: 1,   msaa: 4, sh: 2048, fft: 256, bulut: .58, bAdim: 96, yans: .50, evMenzil: 1,   agac: 1,   sis: 18, suHalka: 280, suDilim: 400 },
  { ad: 'Ultra',  pr: 1,   msaa: 4, sh: 3072, fft: 256, bulut: .75, bAdim: 128, yans: .75, evMenzil: 1.5, agac: 1,  sis: 26, suHalka: 320, suDilim: 480 },
];
let EKRAN_KARTI = '';
function kaliteSec() { // ekran kartına bakıp güvenli bir başlangıç seçer; oyun içinde değiştirilebilir
  try { if (matchMedia('(pointer:coarse)').matches) return 0; const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'), a = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext(); EKRAN_KARTI = (a.match(/(Apple [^,)(]*|(NVIDIA|GeForce|AMD|Radeon|Intel)[^,(]*)/i)?.[0] || a).replace(/ANGLE Metal Renderer:|Direct3D.*|OpenGL.*/g, '').trim().slice(0, 40); if (/swiftshader|llvmpipe|basic render|mali|adreno|powervr/i.test(a)) return 0; return /nvidia|geforce|radeon (rx|pro)|apple m\d+ (pro|max|ultra)/i.test(a) ? 2 : 1; } catch (e) { return 1; }
}
let kaliteNo = kaliteSec();
try { const k = QS.get('q') ?? localStorage.getItem('zr.bogaz.kalite'); if (k !== null && KALITE[+k]) kaliteNo = +k; } catch (e) {}
const Q = KALITE[kaliteNo];
const HAFIF = kaliteNo < 2; // düşük ve orta: bulut iki karede bir, sis daha seyrek, hareket bulanıklığı yok

// ─────────────────────────────────────────────────────────────
//  COĞRAFYA: gerçek enlem/boylamdan Boğaz kıyısı, tepeler, yükseklik
// ─────────────────────────────────────────────────────────────
const OLCEK = .62;                                  // gerçek İstanbul'un yatay ölçeği
const LL = (lat, lon) => [(lon - 29.0041) * 83800 * OLCEK, -(lat - 41.0211) * 111000 * OLCEK]; // merkez: Kız Kulesi
// İstanbul verisi (istanbul.bin, 2. biçim): bina biçimleri Overture Maps / OpenStreetMap, ağaçlar Meta-WRI 1 m ağaç boyu haritası,
// yükseklikler Terrain Tiles. Paketi kaynak/bogaz/veri/paket2.py üretir; dizilerin sırası aşağıdadır
let VERI;
const VB = Object.fromEntries('satir x z tur aci w d pu pv maske kat yakin uzak yuk yesil yog ufukSD ufukH yol1 yol2 alan1 alan2 vap1 vap2 saha cami agac'.split(' ').map((k, i) => [k, i]));
function paketAc(buf) {
  const dv = new DataView(buf), u = o => dv.getUint32(o, true); if (u(0) !== 0x32545349) throw Error('İstanbul verisi okunamadı'); const n = u(16), b = []; let o = 20 + 4 * n; for (let i = 0; i < n; i++) { const l = u(20 + 4 * i); b.push(new Uint8Array(buf, o, l)); o += l; }
  VERI = { n: [u(4), u(8), u(12)], b, al: k => b[VB[k]] };
}
// Çizgi ve alanlar: her biri [tür, Int16Array(x, z, x, z…)], köşeler ızgaranın sol üstünden birim cinsinden
function cizgiler(k1, k2) {
  const a = VERI.al(k1), b = VERI.al(k2), S = []; let o = 0, x = 0, z = 0; const v = () => { let r = 0, s = 0, q; do { q = b[o++]; r |= (q & 127) << s; s += 7; } while (q > 127); return r & 1 ? -(r + 1 >> 1) : r >> 1; };
  for (let i = 0; i < a.length; i += 2) { const n = a[i + 1], P = new Int16Array(n * 2); for (let j = 0; j < n; j++) { x += v(); z += v(); P[j * 2] = x; P[j * 2 + 1] = z; } S.push([a[i], P]); } return S;
}
function duzlem(b, w, h, olc) { // düzlemsel öngörüyle sıkıştırılmış ızgara
  const n = w * h, a = new Int32Array(n), r = new Float32Array(n); for (let k = 0; k < n; k++) { const q = b[k] | b[k + n] << 8, d = q & 1 ? -(q + 1 >> 1) : q >> 1, i = k % w; a[k] = d + (k < w ? (i ? a[k - 1] : 0) : i ? a[k - 1] + a[k - w] - a[k - w - 1] : a[k - w]); r[k] = a[k] * olc; } return r;
}
const ikili = (A, w, h, x, y) => { x = clamp(x, 0, w - 1.001); y = clamp(y, 0, h - 1.001); const i = x | 0, j = y | 0, u = x - i, v = y - j, k = j * w + i; return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + w] * (1 - u) + A[k + w + 1] * u) * v; };
const DIKEY = .8; // tepelerin gerçek yüksekliğe oranı
const araziYuk = (d, e) => d <= 0 ? Math.max(-58, d * .32 - 1.2 * sat(-d / 6)) : .4 + Math.min(d * .34, 1.9) + Math.max(e - 2, 0) * DIKEY * smooth(3, 70, d);
// Harita ızgarası
const G = { x0: -3900, z0: -8700, c: 12, nx: 751, nz: 1051 };
G.x1 = G.x0 + (G.nx - 1) * G.c; G.z1 = G.z0 + (G.nz - 1) * G.c;
let HM, SD, PM, DN, OBS;         // yükseklik, kıyıya uzaklık, yeşillik, yapı yoğunluğu, engel yüksekliği
function haritaKur() {
  const { nx, nz } = G, N = nx * nz, B = VERI.b, A = VERI.al, yk = duzlem(A('yakin'), nx, nz, .5), uw = 151, uh = 211, uz = duzlem(A('uzak'), uw, uh, 2), ew = 376, eh = 526, el = duzlem(A('yuk'), ew, eh, .25), yw = 188, yh = 263;
  HM = new Float32Array(N); SD = yk; PM = new Float32Array(N); DN = new Float32Array(N); OBS = new Float32Array(N);
  const Ye = A('yesil'), Yo = A('yog'), E = (i, j) => el[clamp(j, 0, eh - 1) * ew + clamp(i, 0, ew - 1)], kb = (a, b, c, d) => (9 * (b + c) - a - d) / 16;
  for (let j = 0; j < nz; j++) { const J = j >> 1; for (let i = 0; i < nx; i++) {
    const k = j * nx + i, I = i >> 1; let d = SD[k]; const a = Math.abs(d); if (a > 50) { const f = ikili(uz, uw, uh, i / 5, j / 5); d = SD[k] = lerp(d, f, smooth(50, 62, a)); }
    let e; if (i & 1) { const s = q => kb(E(I - 1, q), E(I, q), E(I + 1, q), E(I + 2, q)); e = j & 1 ? kb(s(J - 1), s(J), s(J + 1), s(J + 2)) : s(J); } else e = j & 1 ? kb(E(I, J - 1), E(I, J), E(I, J + 1), E(I, J + 2)) : E(I, J);
    HM[k] = OBS[k] = araziYuk(d, e);
    const x2 = Math.min(i / 2, ew - 1.001), y2 = Math.min(j / 2, eh - 1.001), xi = x2 | 0, yi = y2 | 0, uu = x2 - xi, vv = y2 - yi, q = yi * ew + xi, P = Ye, g = z => (P[z] & 15) / 15 + (P[z] >> 4) / 15 * .42; const p = Math.min(1, (g(q) * (1 - uu) + g(q + 1) * uu) * (1 - vv) + (g(q + ew) * (1 - uu) + g(q + ew + 1) * uu) * vv);
    PM[k] = p; DN[k] = d > 4 ? sat(ikili(Yo, yw, yh, i / 4, j / 4) / 40 * 1.9) * (1 - p * .7) : 0; } }
}
// Zemin haritaları. YOL.tex her pikselde "en yakın yola, yaya yoluna, duvara kaç birim var" bilgisini tutar; kenarlar bu yüzden yakından da keskin kalır.
// kırmızı: taşıt yolu, yeşil: ana yol, mavi: yaya yolu, alfa: bina duvarı. YOL.alan: kırmızı yeşil alan, yeşil taş döşeme, mavi toprak ve su
const tuval = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const YOL = { tex: null, uTex: { value: null }, R: new V4(), mini: null, alan: null, L: [], KAL: [19, 12, 8.6, 5, 3.2, 5, 1.7, 2.6], cad: null, mez: null };
function yolKur() {
  const W0 = G.x1 - G.x0, H0 = G.z1 - G.z0; YOL.R.set(G.x0, G.z0, 1 / W0, 1 / H0); const L = YOL.L = Array.from({ length: 8 }, () => []); for (const [t, P] of cizgiler('yol1', 'yol2')) { P.kopru = t > 7; L[t & 7].push(P); }
  const AL = cizgiler('alan1', 'alan2'), tuval = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, yolu = (g, P, k) => { g.moveTo(P[0] * k, P[1] * k); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i] * k, P[i + 1] * k); g.closePath(); };
  // alanlar: park, meydan, otopark, şantiye, mezarlık
  { const k = 1 / (kaliteNo ? 4.2 : 7), c = tuval(Math.round(W0 * k), Math.round(H0 * k)), g = c.getContext('2d', { alpha: false }); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); const RN = { 1: '#f00', 2: '#c10', 4: '#0f0', 5: '#070', 6: '#007', 8: '#0f0', 9: '#006', 10: '#00f', 11: '#e00', 12: '#a02' };
    for (let i = 0; i < AL.length; i++) { const t = AL[i][0] & 15; g.fillStyle = RN[t] || '#000'; g.beginPath(); yolu(g, AL[i][1], k); g.fill(); }
    const t = YOL.alan = new (Object.getPrototypeOf(THREE.DataTexture))(c); t.needsUpdate = true; t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.onUpdate = () => { c.width = c.height = 1; };
    // mezarlık: servi dikilecek yerler (24 birimlik ızgara)
    const m = tuval(376, 526), q = m.getContext('2d', { willReadFrequently: true }); q.fillStyle = '#f00'; for (const [t2, P] of AL) if (t2 === 2) { q.beginPath(); yolu(q, P, 1 / 24); q.fill(); } const d = q.getImageData(0, 0, 376, 526).data; YOL.mez = new Uint8Array(376 * 526); for (let i = 0; i < YOL.mez.length; i++) YOL.mez[i] = d[i * 4] > 90; }
  // cadde ızgarası: dükkânlar ve sokak lambaları buradan bilir (12 birim)
  { const C = YOL.cad = new Uint8Array(G.nx * G.nz); for (let s = 0; s < 3; s++) for (const P of L[s]) for (let i = 2; i < P.length; i += 2) { const dx = P[i] - P[i - 2], dz = P[i + 1] - P[i - 1], n = Math.ceil(Math.hypot(dx, dz) / 6); for (let j = 0; j <= n; j++) { const a = Math.round((P[i - 2] + dx * j / n) / 12), b = Math.round((P[i - 1] + dz * j / n) / 12); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const q = (b + v) * G.nx + a + u; if (C[q] < 3 - s) C[q] = 3 - s; } } } }
  miniCiz(L, AL, tuval, yolu);
}
// Mini harita ve büyük harita aynı çizimi kullanır
function miniCiz(L, AL, tuval, yolu) {
  const mk = kaliteNo ? .22 : .15, a0 = .085, W0 = G.x1 - G.x0, H0 = G.z1 - G.z0, M = tuval(Math.round(W0 * mk), Math.round(H0 * mk)), M0 = tuval(Math.round(W0 * a0), Math.round(H0 * a0)), m = M.getContext('2d'), m0 = M0.getContext('2d'), im = m0.createImageData(M0.width, M0.height);
  for (let j = 0; j < M0.height; j++) for (let i = 0; i < M0.width; i++) { const x = G.x0 + i / a0, z = G.z0 + j / a0, d = kiyi(x, z), p = orn(PM, x, z), o = (j * M0.width + i) * 4, y = orn(HM, x, z) / 260, su = smooth(2, -4, d), kr = smooth(-14, -2, d) * su; im.data[o] = lerp(lerp(222, 158, p) - y * 34, 38 + kr * 60, su); im.data[o + 1] = lerp(lerp(214, 186, p) - y * 30, 92 + kr * 62, su); im.data[o + 2] = lerp(lerp(200, 136, p) - y * 30, 128 + kr * 40, su); im.data[o + 3] = 255; } m0.putImageData(im, 0, 0);
  m.imageSmoothingQuality = 'high'; m.drawImage(M0, 0, 0, M.width, M.height); m.lineCap = m.lineJoin = 'round'; const RN = { 1: '#a9cf8f', 2: '#b9c79c', 4: '#e6dfd0', 5: '#d8d3c8', 6: '#d9cbb0', 10: '#5d93b3', 11: '#98bf80', 12: '#b5c792' }; for (const [t, P] of AL) { const r = RN[t & 15]; if (!r || t > 15) continue; m.fillStyle = r; m.globalAlpha = .75; m.beginPath(); yolu(m, P, mk); m.fill(); } m.globalAlpha = 1;
  for (let s = 3; s >= 0; s--) { m.strokeStyle = s === 3 ? 'rgba(255,255,255,.55)' : s ? '#fbf7ec' : '#f2b84b'; m.lineWidth = Math.max(YOL.KAL[s] * mk * (s === 3 ? .6 : s ? 1.1 : 1.6), .7); let i = 0; m.beginPath(); for (const P of L[s]) { m.moveTo(P[0] * mk, P[1] * mk); for (let j = 2; j < P.length; j += 2) m.lineTo(P[j] * mk, P[j + 1] * mk); if (++i % 400 === 0) { m.stroke(); m.beginPath(); } } m.stroke(); }
  YOL.mini = M; YOL.mk = mk;
}
// Uzaklık haritası ekran kartında çizilir: her yol parçası ve her duvar bir dikdörtgen, pikselde en yakın olan kalır
function uzaklikHaritasi(duvarlar) {
  const px = kaliteNo > 1 ? 2.6 : kaliteNo ? 3.2 : 4.8, mx = R.capabilities.maxTextureSize, W = Math.min(mx, Math.round((G.x1 - G.x0) / px)), H = Math.min(mx, Math.round((G.z1 - G.z0) / px));
  const rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: Math.min(8, R.capabilities.getMaxAnisotropy()) });
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, side: THREE.DoubleSide, transparent: true, blending: THREE.CustomBlending, blendEquation: 104 /* MAX */, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { uB: { value: new V4() }, uO: { value: new V4(0, 0, 1, 1) }, uW: { value: new V3() }, uK: { value: new V4() } },
    vertexShader: `in vec4 iA;uniform vec4 uB,uO;uniform vec3 uW;out vec2 vP;flat out vec4 vS;void main(){vec4 s=iA*uO.z+uO.xyxy;vec2 d=s.zw-s.xy;float l=max(length(d),1e-3);d/=l;vec2 n=vec2(-d.y,d.x);float m=uW.x+uW.y;vec2 p=mix(s.xy-d*m,s.zw+d*m,position.x)+n*(position.y*2.-1.)*m;vP=p;vS=s;gl_Position=vec4(p*uB.xy*2.-1.,0.,1.);}`,
    fragmentShader: `precision highp float;in vec2 vP;flat in vec4 vS;uniform vec3 uW;uniform vec4 uK;out vec4 o;void main(){vec2 a=vP-vS.xy,b=vS.zw-vS.xy;float d=length(a-b*clamp(dot(a,b)/max(dot(b,b),1e-4),0.,1.));o=uK*clamp(uW.z+(uW.x-d)/(uW.y/(uW.z>.6?1.:.5)),0.,1.);}` });
  mat.uniforms.uB.value.set(1 / (G.x1 - G.x0), 1 / (G.z1 - G.z0), 0, 0);
  const kare4 = new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3), sah = new THREE.Scene(), cam = new THREE.Camera(), mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat); mesh.frustumCulled = false; sah.add(mesh);
  const ciz = (iA, n, ox, oz, olc, yari, pay, taban, K) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', kare4); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iA', iA); g.instanceCount = n; mesh.geometry = g; mat.uniforms.uO.value.set(ox, oz, olc, 0); mat.uniforms.uW.value.set(yari, pay, taban); mat.uniforms.uK.value.set(...K); mat.uniformsNeedUpdate = true; R.render(sah, cam); };
  const ac = R.autoClear; R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.autoClear = false; const gen = rt.texture.generateMipmaps; rt.texture.generateMipmaps = false;
  YOL.L.forEach((l, s) => { if (s === 7) return; let n = 0; for (const P of l) n += P.length / 2 - 1; const a = new Int16Array(n * 4); let o = 0; for (const P of l) for (let i = 2; i < P.length; i += 2) { a[o++] = P[i - 2]; a[o++] = P[i - 1]; a[o++] = P[i]; a[o++] = P[i + 1]; } if (n) ciz(new THREE.InstancedBufferAttribute(a, 4), n, 0, 0, 1, YOL.KAL[s] / 2, s > 4 ? 8 : 16, .5, s > 4 ? [0, 0, 1, 0] : s < 3 ? [1, 1, 0, 0] : [1, 0, 0, 0]); });
  for (const q of duvarlar) ciz(q.a, q.n, q.x - G.x0, q.z - G.z0, 1 / 32, 0, 6, 1, [0, 0, 0, 1]);
  rt.texture.generateMipmaps = gen; mesh.geometry = kare4 && new THREE.BufferGeometry(); mesh.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); R.render(sah, cam); // mip katmanlarını üretmek için boş çizim
  R.setRenderTarget(null); R.setClearColor(0, 1); R.autoClear = ac; YOL.tex = YOL.uTex.value = rt.texture; mat.dispose();
}
function orn(A, x, z) { // çift doğrusal örnekleme
  const fx = clamp((x - G.x0) / G.c, 0, G.nx - 1.001), fz = clamp((z - G.z0) / G.c, 0, G.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * G.nx + i;
  return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + G.nx] * (1 - u) + A[k + G.nx + 1] * u) * v;
}
const yuk = (x, z) => orn(HM, x, z), kiyi = (x, z) => orn(SD, x, z);
function engel(x, z) { const i = clamp(Math.round((x - G.x0) / G.c), 0, G.nx - 1), j = clamp(Math.round((z - G.z0) / G.c), 0, G.nz - 1); return OBS[j * G.nx + i]; }
function engelYaz(x, z, r, h) { const a = Math.ceil(r / G.c), ci = Math.round((x - G.x0) / G.c), cj = Math.round((z - G.z0) / G.c); for (let j = cj - a; j <= cj + a; j++) for (let i = ci - a; i <= ci + a; i++) if (i >= 0 && j >= 0 && i < G.nx && j < G.nz && Math.hypot(i - ci, j - cj) * G.c <= r + G.c * .6) { const k = j * G.nx + i; if (h > OBS[k]) OBS[k] = h; } }
function kiyiYon(x, z) { const e = 14, dx = kiyi(x + e, z) - kiyi(x - e, z), dz = kiyi(x, z + e) - kiyi(x, z - e); return Math.atan2(dz, dx); } // karaya bakan yön

// ─────────────────────────────────────────────────────────────
//  ORTAK GLSL: ışık, gölge, sis, gökyüzü örnekleme
// ─────────────────────────────────────────────────────────────
const U = { // bütün malzemelerin paylaştığı değerler
  uTime: { value: 0 }, uGece: { value: 0 }, uGecis: { value: 0 }, uSuKes: { value: 0 },
  uCam: { value: new V3() }, uKeyDir: { value: new V3(0, 1, 0) }, uKeyCol: { value: new V3(1, 1, 1) },
  uSunDir: { value: new V3(0, 1, 0) }, uMoonDir: { value: new V3(0, 1, 0) }, uSunCol: { value: new V3() }, uCloudCol: { value: new V3() }, uCirrusCol: { value: new V3() },
  uYakin: { value: new V4(0, 0, 0, 1) }, uStil: { value: 0 }, uKatman: { value: 0 }, uTakip: { value: new V4() },
  uGuc: { value: 0 },
  tSky: { value: null }, tAmb: { value: null }, tDome: { value: null }, tNoise: { value: null }, tGeo: { value: null }, tShadow: { value: null },
  uShM: { value: [new M4(), new M4(), new M4()] }, uShTex: { value: new V3(.05, .4, 3) },
  uGeoR: { value: new V4() }, uBulut: { value: new V4(.62, 0, 0, 1) }, uSis: { value: new V4(1 / 9000, 260, 0, 0) },
};
const GL = {};
GL.temel = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp sampler2DShadow;
#define PI 3.14159265359
#define sat(x) clamp(x,0.,1.)
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float remap(float x,float a,float b,float c,float d){return c+(x-a)/(b-a)*(d-c);}
`;
GL.gok = /* glsl */`
uniform sampler2D tSky,tAmb,tDome,tNoise; uniform vec3 uCam,uKeyDir,uKeyCol,uSunDir,uMoonDir,uSunCol,uCloudCol,uCirrusCol; uniform float uTime,uGece; uniform vec4 uBulut,uSis;
vec2 skyUV(vec3 d){float a=atan(d.x,-d.z)/(2.*PI)+.5,e=asin(clamp(d.y,-1.,1.));return vec2(a,.5+.5*sign(e)*sqrt(abs(e)/(PI*.5)));}
vec3 gokRenk(vec3 d){return textureLod(tSky,skyUV(d),0.).rgb;}
vec2 domeUV(vec3 d){float a=atan(d.x,-d.z)/(2.*PI)+.5,e=asin(clamp(d.y,0.,1.));return vec2(a,clamp(sqrt(e/(PI*.5)),.01,.99));}
vec3 kubbe(vec3 d,float lod){return textureLod(tDome,domeUV(d),lod).rgb;}
vec3 ambient(vec3 n){vec3 s=n*n;return s.x*texelFetch(tAmb,ivec2(n.x<0.?1:0,0),0).rgb+s.y*texelFetch(tAmb,ivec2(n.y<0.?3:2,0),0).rgb+s.z*texelFetch(tAmb,ivec2(n.z<0.?5:4,0),0).rgb;}
float bulutOrtu(vec2 xz){vec2 p=(xz+uBulut.yz)/8200.;float a=textureLod(tNoise,p,0.).r,b=textureLod(tNoise,p*2.3+.37,0.).r;return sat((a*.7+b*.3-(1.-uBulut.x))/.30);}
float bulutGolge(vec3 p){if(uKeyDir.y<.01)return 1.;vec3 q=p+uKeyDir*max(0.,(930.-p.y)/max(uKeyDir.y,.06));float f=exp(-length(q.xz-p.xz)/9000.);return 1.-.78*uBulut.w*f*smoothstep(.15,.75,bulutOrtu(q.xz));}
// yükseklikle seyrelen pus: optik derinlik kapalı formda
float pusOD(vec3 a,vec3 d,float t){float H=uSis.y,k=d.y/H;float e=abs(k*t)<1e-3?t:(1.-exp(-k*t))/k;return uSis.x*exp(-max(a.y,0.)/H)*min(e,1e6);}
vec3 pusRenk(vec3 d){return gokRenk(normalize(vec3(d.x,max(d.y,.012),d.z)));}
`;
GL.golge = /* glsl */`
uniform sampler2DShadow tShadow; uniform mat4 uShM[3]; uniform vec3 uShTex;
const vec2 ATL[3]=vec2[3](vec2(0.),vec2(.5,0.),vec2(0.,.5));
float golgeTap(int i,vec3 c){return texture(tShadow,vec3(c.xy*.5+ATL[i],c.z));}
float golgeHizli(vec3 P){for(int i=1;i<3;i++){vec3 c=(uShM[i]*vec4(P,1.)).xyz;if(all(lessThan(abs(c.xy-.5),vec2(.49))))return golgeTap(i,c);}return 1.;}
// Vogel diski: önce dıştaki dört nokta; hepsi aynıysa nokta gölge kenarında değildir, kalan dördü okunmaz
const vec2 DISK[8]=vec2[8](vec2(-.7378,-.1354),vec2(.6974,-.4445),vec2(-.2342,.8705),vec2(-.4470,-.8590),vec2(.2500,0.),vec2(-.3193,.2925),vec2(.0489,-.5569),vec2(.4024,.5250));
float golge(vec3 P,vec3 N,vec2 fc){
  float j=ign(fc),sl=1.-sat(dot(N,uKeyDir));
  for(int i=0;i<3;i++){
    vec3 c=(uShM[i]*vec4(P+N*uShTex[i]*(1.+2.2*sl)*1.3,1.)).xyz; float m=max(abs(c.x-.5),abs(c.y-.5));
    if(m<.49-.05*j&&c.z<1.){ c.z-=i==0?.00004:.0001; float s=0.,a=j*6.2831; float r=i==0?2.6:i==1?1.7:1.3;
      float ca=cos(a)*r/2048.,sa=sin(a)*r/2048.;mat2 M=mat2(ca,sa,-sa,ca);
      for(int k=0;k<4;k++)s+=golgeTap(i,vec3(c.xy+M*DISK[k],c.z));if(s<.01||s>3.99)return s*.25;
      for(int k=4;k<8;k++)s+=golgeTap(i,vec3(c.xy+M*DISK[k],c.z));return s*.125; }
  } return 1.;}
`;
GL.isik = /* glsl */`
uniform float uGuc; uniform sampler2D tGeo; uniform vec4 uGeoR;
vec4 geo(vec2 xz){return texture(tGeo,(xz-uGeoR.xy)*uGeoR.zw);}
// şehir ışığı: x=güç, y=dalga cephesi (kullanılmıyor)
vec2 sehirGucu(vec2 xz){return vec2(uGuc,0.);}
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float gv(float nv,float nl,float a){float k=a*.5;return .25/((nv*(1.-k)+k)*(nl*(1.-k)+k));}
vec3 isikla(vec3 P,vec3 N,vec3 V,vec3 alb,float ro,vec3 F0,float ao,float sh){
  vec3 L=uKeyDir,H=normalize(L+V);float nl=sat(dot(N,L)),nv=max(dot(N,V),.03),nh=sat(dot(N,H)),vh=sat(dot(V,H)),a=max(ro*ro,.004);
  vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 c=uKeyCol*nl*sh*(alb/PI+F*min(ggx(nh,a)*gv(nv,nl,a),40.));
  vec3 am=ambient(N)*ao;am=mix(vec3(dot(am,vec3(.3,.5,.2))),am,.52)+uKeyCol*(.030+.022*N.y)*ao; c+=am*alb/PI;
  vec3 R=reflect(-V,N); vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
  vec3 env=mix(ambient(vec3(0.,-1.,0.))/PI,kubbe(vec3(R.x,abs(R.y),R.z),1.+ro*5.),smoothstep(-.25,.1,R.y)); c+=env*Fe*ao*(1.-ro*.55);
  return c;}
`;
// Görünüm biçemleri. 0 gerçekçi · 1 harita: açık renkli kartografik maket · 2 ışıklı gece: siyah şehir, parlayan yollar
GL.stilZemin = /* glsl */`if(uStil>.5){float ry=smoothstep(-s1,s1,dY),ra=ry*smoothstep(-.6,.6,dA),pw=smoothstep(-s1,s1,dP),gr=max(smoothstep(.25,.6,an.r),smoothstep(.2,.6,park)),hv2=smoothstep(.66,.82,an.b);
  if(uStil<1.5){float ko=vP.y/8.,kw=max(fwidth(ko),.02),kl=smoothstep(kw*1.4,kw*.3,abs(fract(ko-.5)-.5))*step(3.,vP.y);al=mix(vec3(.47,.50,.35),vec3(.60,.575,.52),max(yk,.25));al=mix(al,vec3(.30,.45,.20)*(.92+.16*b),gr*.9);al*=1.-.20*kl*(1.-ry)*(1.-.6*yk);al=mix(al,vec3(.66,.63,.58),smoothstep(.55,.85,an.g));al=mix(al,vec3(.74,.70,.62),pw*.8);al=mix(al,vec3(.36,.56,.66),hv2);
   al=mix(al,vec3(.42,.40,.37),smoothstep(-.55-s1,-.55+s1,dY)*.55);al=mix(al,vec3(.88,.87,.84),ry);al=mix(al,vec3(.90,.60,.18),ra*.95);
   if(uKatman>.5){float g1=dot(al,vec3(.33));al=mix(vec3(g1),al,.25)*.92;if(uKatman>2.5&&uKatman<3.5)al=mix(al,vec3(.10,.52,.16)*(.85+.3*b),gr*.95);if(uKatman>3.5){al*=.72;al=mix(al,vec3(.93,.93,.90),ry);al=mix(al,vec3(.98,.42,.06),ra);}}}
  else{al=mix(vec3(.012,.016,.026),vec3(.010,.034,.028),gr);float gl=exp(-max(-dY,0.)*.55),kn=smoothstep(1.4+s1,0.,abs(dY));vec3 rk=mix(vec3(.05,.42,.85),vec3(1.,.40,.08),smoothstep(-2.,0.,dA));stE=rk*(ry*.030+kn*.16+gl*.022)*mix(1.,2.2,smoothstep(-2.,0.,dA))*mix(.35,1.,ry+gl*.4);stE+=vec3(.0,.10,.075)*gr*.05+vec3(.45,.35,.9)*pw*.018;al=mix(al,vec3(.006,.008,.012),ry);}}`;
GL.stilYapi = /* glsl */`if(uStil>.5){float ust=step(.5,kk);if(uStil<1.5){float g=dot(al,vec3(.3,.5,.2));vec3 t=ust>.5?(duz?vec3(.66,.645,.61):vec3(.66,.50,.40)):vec3(.70,.67,.61);if(tip==2)t*=vec3(.93,.96,1.02);if(tip==3)t*=vec3(1.02,.96,.86);al=mix(t,t*clamp(g/.30,.55,1.25),ust>.5?.35:.42);em*=.0;F0=vec3(.03);ro=.9;if(uKatman>.5){vec3 q=vec3(.62,.62,.60);if(uKatman<1.5)q=tip==0?vec3(.86,.68,.36):tip==1?vec3(.36,.36,.44):tip==2?vec3(.12,.40,.74):tip==3?vec3(.66,.16,.34):vec3(.46,.24,.10);else if(uKatman<2.5){float n=vS.w/2.35;q=mix(vec3(.90,.86,.62),vec3(.96,.66,.24),smoothstep(1.,4.,n));q=mix(q,vec3(.88,.26,.14),smoothstep(4.,8.,n));q=mix(q,vec3(.50,.07,.32),smoothstep(8.,16.,n));q=mix(q,vec3(.20,.08,.46),smoothstep(16.,40.,n));}else q*=uKatman<3.5?1.05:.70;al=q*mix(.82,1.,ust)*clamp(g/.30,.75,1.12);}}
  else{float H=vS.w,ke=max(fwidth(vU.y)*1.2,.10),kn=ust<.5?smoothstep(ke*2.,0.,abs(vU.y-H+.2))+.55*smoothstep(ke*2.,0.,min(vU.x,vT.x-vU.x)):0.;vec3 rk=tip==2?vec3(1.,.36,.62):tip==3?vec3(1.,.62,.16):tip==1?vec3(.35,.45,.62):mix(vec3(.05,.46,.92),vec3(.10,.80,.74),step(.55,sd));al=vec3(.012,.016,.027);ro=mix(.35,.95,ust);F0=vec3(mix(.05,.004,ust));em=em*.55+rk*kn*(.10+.16*s2)*smoothstep(2600.,300.,dist)+rk*.0022*(ust<.5?1.:1.8);}}`;
GL.stilAgac = /* glsl */`if(uStil>.5){if(uStil<1.5){al=vU.x>.5?vec3(.35,.27,.19):mix(vec3(.24,.40,.15),vec3(.36,.52,.24),b)*(vC.r>.15?1.15:1.);if(uKatman>.5)al=uKatman>2.5&&uKatman<3.5?mix(vec3(.05,.44,.10),vec3(.16,.66,.20),b):mix(vec3(dot(al,vec3(.33))),al,.2)*1.15;}else al=vec3(.008,.040,.034);}`;
GL.stilArac = /* glsl */`if(uStil>1.5&&k<2)al*=.15;`;
GL.stilSimge = /* glsl */`if(uStil>.5){if(uStil<1.5){al=mix(al,vec3(dot(al,vec3(.33)))*vec3(1.12,.98,.80),.35)*1.12;em*=.3;if(uKatman>.5)al=mix(al,uKatman<1.5?vec3(.05,.56,.52):vec3(.66,.65,.62),.72);}else{al*=.30;em+=vec3(1.,.50,.14)*(.05+.10*smoothstep(.2,1.,abs(N.y)))*(.6+.6*a);}}`;
GL.stilSu = /* glsl */`if(uStil>.5){vec3 is=(uKeyCol*max(uKeyDir.y,.0)+ambient(vec3(0.,1.,0.)))/PI;if(uStil<1.5)c=mix(vec3(.30,.50,.60)*is,c,.22);else c=c*.30+vec3(.0008,.004,.008);}`;
GL.hepsi = GL.temel + GL.gok + GL.golge + GL.isik;
// uGecis: 0 ana · 1 gölge · 2 yansıma
GL.fragBas = GL.hepsi + /* glsl */`uniform float uGecis,uSuKes,uStil,uKatman; layout(location=0) out vec4 oC; in vec3 vP;
#define GOLGE_CIK if(uGecis==1.){oC=vec4(1.);return;}
`;
function malzeme(o) {
  const m = new THREE.ShaderMaterial(Object.assign({ glslVersion: THREE.GLSL3 }, o));
  m.uniforms = Object.assign({}, U, o.uniforms || {}); return m;
}
// Tam ekran geçiş
const FS = (() => {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const mesh = new THREE.Mesh(g); mesh.frustumCulled = false; const scene = new THREE.Scene(); scene.matrixWorldAutoUpdate = false; scene.add(mesh); const cam = new THREE.Camera();
  return { mesh, scene, cam };
})();
const FSV = `out vec2 vUv; void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
function fsMat(frag, uniforms = {}, extra = {}) { return malzeme({ vertexShader: FSV, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, ...extra }); }
function fsCiz(mat, hedef, katman = 0) { FS.mesh.material = mat; R.setRenderTarget(hedef, katman); R.render(FS.scene, FS.cam); }
function hedef(w, h, o = {}) {
  return new THREE.WebGLRenderTarget(w, h, Object.assign({ type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false }, o));
}

// ─────────────────────────────────────────────────────────────
//  ATMOSFER: Hillaire (2020) — geçirgenlik, çoklu saçılma, gökyüzü tabloları
// ─────────────────────────────────────────────────────────────
const GUNES_E = 20, AY_E = .055;
const GL_ATM = GL.temel + /* glsl */`
const float RG=6360.,RT=6460.; uniform float uPus;
void ortam(float h,out vec3 sR,out float sM,out vec3 ext){float dR=exp(-h/8.),dM=exp(-h/1.2)*uPus,dO=max(0.,1.-abs(h-25.)/15.);
 sR=vec3(5.802,13.558,33.1)*1e-3*dR;sM=3.996e-3*dM;ext=sR+sM+.444e-3*dM+vec3(.650,1.881,.085)*1e-3*dO;}
float kure(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,q=b*b-c;if(q<0.)return -1.;q=sqrt(q);float t=-b-q;return t>0.?t:-b+q;}
float kureYer(vec3 o,vec3 d){float b=dot(o,d),c=dot(o,o)-RG*RG,q=b*b-c;if(q<0.||b>0.)return -1.;return -b-sqrt(q);}
vec2 tUV(float h,float mu){return vec2(.5+.5*sign(mu)*sqrt(abs(mu)),h/(RT-RG));}
float fR(float c){return 3./(16.*PI)*(1.+c*c);}
float fM(float c,float g){return 3./(8.*PI)*(1.-g*g)*(1.+c*c)/((2.+g*g)*pow(max(1.+g*g-2.*g*c,1e-4),1.5));}
`;
class Atmosfer {
  constructor() {
    this.uPus = { value: 3.0 };
    this.tT = hedef(256, 64); this.tM = hedef(32, 32); this.tS = hedef(384, 192); this.tA = hedef(6, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.tS.texture.wrapS = THREE.RepeatWrapping;
    const tm = fsMat(GL_ATM + `in vec2 vUv;out vec4 o;void main(){float s=vUv.x*2.-1.,mu=sign(s)*s*s,h=vUv.y*(RT-RG);vec3 p=vec3(0.,RG+h,0.),d=vec3(sqrt(max(0.,1.-mu*mu)),mu,0.);
      if(kureYer(p,d)>0.){o=vec4(0.);return;}float T=kure(p,d,RT);vec3 od=vec3(0.);float t0=0.;for(int i=0;i<48;i++){float t1=T*pow(float(i+1)/48.,2.);vec3 q=p+d*(t0+t1)*.5;vec3 sR,e;float sM;ortam(length(q)-RG,sR,sM,e);od+=e*(t1-t0);t0=t1;}o=vec4(exp(-od),1.);}`, { uPus: this.uPus });
    const mm = fsMat(GL_ATM + `in vec2 vUv;out vec4 o;uniform sampler2D tT;void main(){float s=vUv.x*2.-1.,mu=sign(s)*s*s,h=max(vUv.y*(RT-RG),.02);vec3 sd=vec3(sqrt(max(0.,1.-mu*mu)),mu,0.),p=vec3(0.,RG+h,0.);vec3 L=vec3(0.),F=vec3(0.);
      for(int a=0;a<8;a++)for(int b=0;b<8;b++){float th=PI*2.*(float(a)+.5)/8.,ph=acos(1.-2.*(float(b)+.5)/8.);vec3 d=vec3(cos(th)*sin(ph),cos(ph),sin(th)*sin(ph));float g=kureYer(p,d),T=g>0.?g:kure(p,d,RT);vec3 tr=vec3(1.);float dt=T/20.;
       for(int i=0;i<20;i++){vec3 q=p+d*(float(i)+.3)*dt;float H=length(q)-RG;vec3 sR,e;float sM;ortam(H,sR,sM,e);vec3 st=exp(-e*dt),sc=sR+sM,sf=(sc-sc*st)/e;F+=tr*sf;vec3 up=normalize(q);L+=tr*sf*texture(tT,tUV(H,dot(up,sd))).rgb/(4.*PI);tr*=st;}
       if(g>0.){vec3 up=normalize(p+d*g);L+=tr*.12/PI*sat(dot(up,sd))*texture(tT,tUV(0.,dot(up,sd))).rgb;}}
      L/=64.;F/=64.;o=vec4(L/(1.-F),1.);}`, { uPus: this.uPus, tT: { value: this.tT.texture } });
    this.uSehir = { value: new V3() }; this.uE = { value: new V2(GUNES_E, 0) };
    this.sm = fsMat(GL_ATM + `in vec2 vUv;out vec4 o;uniform sampler2D tT,tM;uniform vec3 uSunDir,uMoonDir,uSehir;uniform vec2 uE;
      vec3 kat(vec3 q,vec3 d,vec3 l,vec3 sR,float sM,float H){float mu=dot(normalize(q),l),c=dot(d,l);vec2 uv=tUV(H,mu);return (sR*fR(c)+sM*fM(c,.8))*texture(tT,uv).rgb+(sR+sM)*texture(tM,uv).rgb;}
      void main(){float az=(vUv.x-.5)*2.*PI,s=vUv.y*2.-1.,el=sign(s)*s*s*PI*.5;vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el)),p=vec3(0.,RG+.28,0.);
      float g=kureYer(p,d),T=g>0.?g:kure(p,d,RT);vec3 L=vec3(0.),tr=vec3(1.);float t0=0.;
      for(int i=0;i<40;i++){float t1=T*pow(float(i+1)/40.,1.8),dt=t1-t0;vec3 q=p+d*(t0+dt*.4);float H=max(length(q)-RG,0.);vec3 sR,e;float sM;ortam(H,sR,sM,e);vec3 st=exp(-e*dt);vec3 S=kat(q,d,uSunDir,sR,sM,H)*uE.x+kat(q,d,uMoonDir,sR,sM,H)*uE.y;L+=tr*(S-S*st)/e;tr*=st;t0=t1;}
      L+=uSehir*exp(-max(el,0.)*5.5)+vec3(.00035,.0005,.001)*smoothstep(-.1,.4,el);o=vec4(L,1.);}`, { uPus: this.uPus, tT: { value: this.tT.texture }, tM: { value: this.tM.texture }, uSehir: this.uSehir, uE: this.uE });
    this.am = fsMat(GL.temel + `out vec4 o;uniform sampler2D tSky;uniform vec3 uKeyDir,uKeyCol;vec2 skyUV(vec3 d){float a=atan(d.x,-d.z)/(2.*PI)+.5,e=asin(clamp(d.y,-1.,1.));return vec2(a,.5+.5*sign(e)*sqrt(abs(e)/(PI*.5)));}
      void main(){int i=int(gl_FragCoord.x);vec3 n=vec3(i==0?1.:i==1?-1.:0.,i==2?1.:i==3?-1.:0.,i==4?1.:i==5?-1.:0.);vec3 S=vec3(0.),up=vec3(0.);
      for(int k=0;k<256;k++){float y=1.-2.*(float(k)+.5)/256.,a=float(k)*2.39996,r=sqrt(1.-y*y);vec3 d=vec3(cos(a)*r,y,sin(a)*r);vec3 c=d.y>0.?textureLod(tSky,skyUV(d),0.).rgb:vec3(0.);up+=c*max(d.y,0.);S+=c*max(dot(d,n),0.);}
      S*=4.*PI/256.;up*=4.*PI/256.;vec3 zem=(up+uKeyCol*max(uKeyDir.y,0.))*vec3(.16,.15,.13);S+=zem*(n.y<-.5?1.:n.y>.5?0.:.5);o=vec4(S,1.);}`);
    fsCiz(tm, this.tT); fsCiz(mm, this.tM); U.tSky.value = this.tS.texture; U.tAmb.value = this.tA.texture;
  }
  gecirgen(h, mu) { // işlemci tarafında güneş rengi
    const RG = 6360, RT = 6460, r = RG + h, s = Math.sqrt(Math.max(0, 1 - mu * mu)); const b = r * mu, T = -b + Math.sqrt(b * b - r * r + RT * RT); const od = [0, 0, 0]; let t0 = 0;
    for (let i = 0; i < 60; i++) { const t1 = T * ((i + 1) / 60) ** 2, t = (t0 + t1) / 2, dt = t1 - t0, H = Math.max(0, Math.hypot(s * t, r + mu * t) - RG); const dR = Math.exp(-H / 8), dM = Math.exp(-H / 1.2) * this.uPus.value, dO = Math.max(0, 1 - Math.abs(H - 25) / 15); od[0] += (.005802 * dR + .00444 * dM + .00065 * dO) * dt; od[1] += (.013558 * dR + .00444 * dM + .001881 * dO) * dt; od[2] += (.0331 * dR + .00444 * dM + .000085 * dO) * dt; t0 = t1; }
    return od.map(x => Math.exp(-x));
  }
  guncelle() { fsCiz(this.sm, this.tS); fsCiz(this.am, this.tA); }
}

// ─────────────────────────────────────────────────────────────
//  GÜRÜLTÜ DOKULARI: hepsi açılışta GPU'da üretilir
// ─────────────────────────────────────────────────────────────
const GL_GUR = GL.temel + /* glsl */`
vec3 hp(vec3 p,float per){return h33(mod(p,per)+vec3(17.1,3.7,9.2))*2.-1.;}
float perlin(vec3 p,float per){vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;
 vec4 a,b;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);float v=dot(hp(i+o,per),f-o);if(k<4)a[k]=v;else b[k-4]=v;}
 vec4 m=mix(a,b,u.z);vec2 n=mix(m.xy,m.zw,u.y);return mix(n.x,n.y,u.x);}
float worley(vec3 p,float per){vec3 i=floor(p),f=fract(p);float d=1e9;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 o=vec3(x,y,z);vec3 q=o+h33(mod(i+o,per))-f;d=min(d,dot(q,q));}return 1.-sat(sqrt(d));}
float pfbm(vec3 p,float per,int o){float s=0.,a=.5,n=0.;for(int i=0;i<o;i++){s+=a*perlin(p*per,per);n+=a;a*=.5;per*=2.;}return s/n;}
float wfbm(vec3 p,float per){return worley(p*per,per)*.625+worley(p*per*2.,per*2.)*.25+worley(p*per*4.,per*4.)*.125;}
`;
function gurultuKur() {
  const n2 = hedef(512, 512, { type: THREE.UnsignedByteType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 8 });
  fsCiz(fsMat(GL_GUR + `in vec2 vUv;out vec4 o;void main(){vec3 p=vec3(vUv,.5);float a=pfbm(p,4.,6)*.95+.5,b=wfbm(vec3(vUv,.2),7.);float c=pfbm(p,32.,3)*.9+.5,r=1.-abs(pfbm(vec3(vUv,.8),6.,5))*3.;o=vec4(sat(a),sat(b*1.1-.05),sat(c),sat(r));}`), n2);
  U.tNoise.value = n2.texture;
  const vol = (n, frag) => {
    const t = new THREE.WebGL3DRenderTarget(n, n, n, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, depthBuffer: false, generateMipmaps: true });
    t.texture.wrapR = THREE.RepeatWrapping; const m = fsMat(GL_GUR + frag, { uZ: { value: 0 } });
    for (let i = 0; i < n; i++) { t.texture.generateMipmaps = i === 0 || i === n - 1; m.uniforms.uZ.value = (i + .5) / n; fsCiz(m, t, i); }
    return t.texture;
  };
  const N = kaliteNo > 0 ? 128 : 64;
  const tVol = vol(N, `in vec2 vUv;uniform float uZ;out vec4 o;void main(){vec3 p=vec3(vUv,uZ);float pn=pfbm(p,4.,5)*.5+.5;float w=wfbm(p,4.);float pw=remap(mix(1.,pn,.75)*1.,0.,1.,w*.62,1.);pw=sat(remap(pn*1.15,w*-.55+.42,1.,0.,1.));float dt=wfbm(p,8.);o=vec4(pw,dt,w,1.);}`);
  // pul dokusu: rgb = eğim, a = kabartma (3B hücre)
  const tPul = vol(96, `in vec2 vUv;uniform float uZ;out vec4 o;
   vec2 F(vec3 p){float per=12.;p*=per;vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 u=vec3(x,y,z);vec3 q=u+.15+h33(mod(i+u,per))*.7-f;float d=length(q);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
   float K(vec3 p){vec2 f=F(p);float e=f.y-f.x;return smoothstep(0.,.32,e)*(.62+.38*(1.-f.x));}
   void main(){vec3 p=vec3(vUv,uZ);float e=.0055,h=K(p);vec3 g=vec3(K(p+vec3(e,0,0))-K(p-vec3(e,0,0)),K(p+vec3(0,e,0))-K(p-vec3(0,e,0)),K(p+vec3(0,0,e))-K(p-vec3(0,0,e)));o=vec4(g*.5+.5,h);}`);
  return { tVol, tPul };
}

// ─────────────────────────────────────────────────────────────
//  DENİZ: JONSWAP tayfı + GPU'da ters FFT, 3 ölçek
// ─────────────────────────────────────────────────────────────
class Okyanus {
  constructor() {
    const N = this.N = Q.fft; this.L = [347, 71, 14.7]; this.flip = 0;
    const sinir = [1e-4, TAU / this.L[1] * 5, TAU / this.L[2] * 5, 1e9], rnd = mulberry(77), gs = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(TAU * rnd());
    const g = 9.81, wp = 1.62, yon = Math.atan2(.80, -.55); let varT = 0; const H = [];
    for (let c = 0; c < 3; c++) {
      const L = this.L[c], dk = TAU / L, h = new Float32Array(N * N * 2);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const kx = (i < N / 2 ? i : i - N) * dk, kz = (j < N / 2 ? j : j - N) * dk, k = Math.hypot(kx, kz), id = (j * N + i) * 2; if (k < sinir[c] || k >= sinir[c + 1] || k < 1e-6) continue;
        const w = Math.sqrt(g * k), s = w <= wp ? .07 : .09, r = Math.exp(-((w - wp) ** 2) / (2 * s * s * wp * wp));
        const S = .0081 * g * g / w ** 5 * Math.exp(-1.25 * (wp / w) ** 4) * 3.3 ** r; const th = Math.atan2(kz, kx) - yon, cs = Math.cos(th);
        const D = .72 * (cs > 0 ? cs * cs * cs * cs * .85 : 0) + .055 + .10 * cs * cs, A = Math.sqrt(S * D * (.5 * g / w) / k * 2) * dk * Math.exp(-k * k * .0004) / Math.SQRT2;
        h[id] = gs() * A; h[id + 1] = gs() * A; varT += (h[id] ** 2 + h[id + 1] ** 2);
      } H.push(h);
    }
    const olc = .92 / (4 * Math.sqrt(varT * 2)); // belirgin dalga boyu ≈ .9 m
    this.h0 = H.map(h => { const d = new Float32Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = (j * N + i), b = ((N - j) % N) * N + (N - i) % N; d[a * 4] = h[a * 2] * olc; d[a * 4 + 1] = h[a * 2 + 1] * olc; d[a * 4 + 2] = h[b * 2] * olc; d[a * 4 + 3] = -h[b * 2 + 1] * olc; } return d; });
    { this.tayf = this.h0; const d = new Float32Array(N * N * 12); this.h0.forEach((h, c) => { for (let j = 0; j < N; j++) d.set(h.subarray(j * N * 4, (j + 1) * N * 4), (j * N * 3 + c * N) * 4); }); this.h0 = new THREE.DataTexture(d, N * 3, N, THREE.RGBAFormat, THREE.FloatType); this.h0.needsUpdate = true; }
    // üç ölçek yan yana tek dokuda durur; FFT geçişleri üçünü birden işler
    const ft = () => new THREE.WebGLRenderTarget(N * 3, N, { count: 2, type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.a = ft(); this.b = ft();
    const ct = () => new THREE.WebGLRenderTarget(N, N, { count: 2, type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, anisotropy: 16, depthBuffer: false });
    this.out = [0, 1, 2].map(() => [ct(), ct()]);
    this.mT = fsMat(GL.temel + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tH;uniform vec3 uL;uniform float uTime,uN;vec2 mi(vec2 a){return vec2(-a.y,a.x);}
     void main(){ivec2 q=ivec2(gl_FragCoord.xy);int c_=q.x/int(uN);vec2 n=vec2(q.x-c_*int(uN),q.y);n-=step(uN*.5,n)*uN;vec2 k=n*2.*PI/uL[c_];float K=length(k);if(K<1e-5){o0=o1=vec4(0.);return;}
     float w=sqrt(9.81*K),c=cos(w*uTime),s=sin(w*uTime);vec4 h0=texelFetch(tH,q,0);vec2 h=vec2(h0.x*c-h0.y*s,h0.x*s+h0.y*c)+vec2(h0.z*c+h0.w*s,-h0.z*s+h0.w*c);
     vec2 ih=mi(h),u=k/K;vec2 Dx=ih*u.x,Dz=ih*u.y,Dy=h,xz=-h*k.x*u.y,yx=ih*k.x,yz=ih*k.y,xx=-h*k.x*u.x,zz=-h*k.y*u.y;
     o0=vec4(Dx+mi(Dz),Dy+mi(xz));o1=vec4(yx+mi(yz),xx+mi(zz));}`, { tH: { value: this.h0 }, uL: { value: new V3(...this.L) }, uN: { value: N } });
    this.mF = fsMat(GL.temel + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tA,tB;uniform float uN,uSub;uniform int uYon;vec4 cm(vec4 a,vec2 w){return vec4(a.x*w.x-a.y*w.y,a.x*w.y+a.y*w.x,a.z*w.x-a.w*w.y,a.z*w.y+a.w*w.x);}
     void main(){ivec2 q=ivec2(gl_FragCoord.xy);int b_=q.x/int(uN)*int(uN);float i=float(uYon==0?q.x-b_:q.y),e=floor(i/uSub)*(uSub*.5)+mod(i,uSub*.5);ivec2 E=uYon==0?ivec2(int(e)+b_,q.y):ivec2(q.x,int(e)),O=uYon==0?E+ivec2(int(uN*.5),0):E+ivec2(0,int(uN*.5));
     float a=2.*PI*(i/uSub);vec2 w=vec2(cos(a),sin(a));o0=texelFetch(tA,E,0)+cm(texelFetch(tA,O,0),w);o1=texelFetch(tB,E,0)+cm(texelFetch(tB,O,0),w);}`, { tA: { value: null }, tB: { value: null }, uN: { value: N }, uSub: { value: 2 }, uYon: { value: 0 } });
    this.mO = fsMat(GL.temel + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tA,tB,tP;uniform float uLam,uDt;uniform int uKay;void main(){ivec2 q=ivec2(gl_FragCoord.xy),q3=q+ivec2(uKay,0);vec4 a=texelFetch(tA,q3,0),b=texelFetch(tB,q3,0);
     float J=(1.+uLam*b.z)*(1.+uLam*b.w)-uLam*uLam*a.w*a.w;float f=texelFetch(tP,q,0).w;f=max(f*exp(-uDt*.55),sat((.62-J)*2.2));vec2 s=b.xy/max(vec2(1.)+uLam*b.zw,.35);o0=vec4(a.x*uLam,a.z,a.y*uLam,f);o1=vec4(s,s*s);}`, { tA: { value: null }, tB: { value: null }, tP: { value: null }, uLam: { value: 1.15 }, uDt: { value: .016 }, uKay: { value: 0 } });
    this.tD = [0, 1, 2].map(() => ({ value: null })); this.tS = [0, 1, 2].map(() => ({ value: null }));
  }
  guncelle(dt) {
    this.flip ^= 1; const N = this.N; fsCiz(this.mT, this.a); let s = this.a, d = this.b;
    for (let y = 0; y < 2; y++) for (let n = 2; n <= N; n *= 2) { const u = this.mF.uniforms; u.tA.value = s.textures[0]; u.tB.value = s.textures[1]; u.uSub.value = n; u.uYon.value = y; fsCiz(this.mF, d);[s, d] = [d, s]; }
    const u = this.mO.uniforms; u.tA.value = s.textures[0]; u.tB.value = s.textures[1]; u.uDt.value = dt;
    for (let c = 0; c < 3; c++) { const O = this.out[c][this.flip]; u.uKay.value = c * N; u.tP.value = this.out[c][this.flip ^ 1].textures[0]; fsCiz(this.mO, O); this.tD[c].value = O.textures[0]; this.tS[c].value = O.textures[1]; }
  }
}
// Martının çevresindeki etkileşimli su: halkalar, dümen suyu, köpük
class Dalgacik {
  constructor() {
    this.n = 512; this.boy = 300; this.a = hedef(512, 512); this.b = hedef(512, 512); this.m = new V2(); this.kaynak = Array.from({ length: 12 }, () => new V4()); this.nk = 0;
    this.uM = { value: new V4(0, 0, 1 / this.boy, this.boy) }; this.tex = { value: this.a.texture };
    this.mat = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tP;uniform vec2 uOff;uniform vec4 uM,uK[12];uniform int uNk;uniform float uDt;
     void main(){vec2 px=vec2(1./512.),u=vUv+uOff;vec4 c=texture(tP,u);float l=texture(tP,u-vec2(px.x,0.)).r+texture(tP,u+vec2(px.x,0.)).r+texture(tP,u-vec2(0.,px.y)).r+texture(tP,u+vec2(0.,px.y)).r;
     float fb=(texture(tP,u+px*1.5).b+texture(tP,u-px*1.5).b+texture(tP,u+px*vec2(-1.5,1.5)).b+texture(tP,u+px*vec2(1.5,-1.5)).b)*.25;
     float v=c.g+(l*.25-c.r)*.62;v*=.988;float h=(c.r+v)*.997,f=mix(c.b,fb,.10)*exp(-uDt*.34)-uDt*.015;
     vec2 w=(vUv-.5)*uM.w+uM.xy;for(int i=0;i<12;i++){if(i>=uNk)break;vec4 k=uK[i];float d=distance(w,k.xy)/k.z;float g=exp(-d*d*1.6);h-=g*k.w*uDt*(1.-d*d*.9);f+=g*abs(k.w)*uDt*.55;}
     float e=smoothstep(0.,.04,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));o=vec4(clamp(h,-2.,2.)*e,clamp(v,-1.,1.)*e,clamp(f,0.,1.3)*e,1.);}`, { tP: { value: null }, uOff: { value: new V2() }, uM: this.uM, uK: { value: this.kaynak }, uNk: { value: 0 }, uDt: { value: .016 } });
  }
  ekle(x, z, r, g) { if (this.nk < 12) this.kaynak[this.nk++].set(x, z, r, g); }
  guncelle(x, z, dt) {
    const t = this.boy / this.n, mx = Math.round(x / t) * t, mz = Math.round(z / t) * t, u = this.mat.uniforms; u.uOff.value.set((mx - this.uM.value.x) / this.boy, (mz - this.uM.value.y) / this.boy); this.uM.value.x = mx; this.uM.value.y = mz;
    u.tP.value = this.a.texture; u.uNk.value = this.nk; u.uDt.value = dt; fsCiz(this.mat, this.b);[this.a, this.b] = [this.b, this.a]; this.tex.value = this.a.texture; this.nk = 0;
  }
}
const TEKNE_N = 14;
function suKur(ok, dl) {
  const nr = Q.suHalka, na = Q.suDilim, p = new Float32Array((nr + 1) * na * 3), ix = new Uint32Array(nr * na * 6), k = Math.pow(16000, 1 / nr);
  for (let r = 0; r <= nr; r++) { const rr = r === 0 ? 0 : 2.4 * Math.pow(k, r); for (let a = 0; a < na; a++) { const o = (r * na + a) * 3, t = (a + (r & 1) * .5) / na * TAU; p[o] = Math.cos(t) * rr; p[o + 1] = rr * (k - 1); p[o + 2] = Math.sin(t) * rr; } }
  let q = 0; for (let r = 0; r < nr; r++) for (let a = 0; a < na; a++) { const b = (a + 1) % na, A = r * na + a, B = r * na + b, C = A + na, D = B + na; ix.set([A, B, C, B, D, C], q); q += 6; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  const u = { tD0: ok.tD[0], tD1: ok.tD[1], tD2: ok.tD[2], tS0: ok.tS[0], tS1: ok.tS[1], tS2: ok.tS[2], uL: { value: new V3(...ok.L) }, uN: { value: ok.N }, tYans: { value: null }, uYM: { value: new M4() }, tDal: dl.tex, uDal: dl.uM, uTekne: { value: Array.from({ length: TEKNE_N }, () => new V4(0, 0, 0, 0)) }, uTekneH: { value: new Float32Array(TEKNE_N) } };
  const m = malzeme({
    uniforms: u, side: THREE.DoubleSide,
    vertexShader: GL.temel + `uniform sampler2D tD0,tD1,tDal,tGeo;uniform vec3 uL,uCam;uniform float uN;uniform vec4 uDal,uGeoR;out vec3 vP;out vec2 vQ;
     void main(){vec3 w=vec3(uCam.x+position.x,0.,uCam.z+position.z);vQ=w.xz;float gr=max(position.y,.4),d=length(w-uCam);vec2 gu=(w.xz-uGeoR.xy)*uGeoR.zw;float sd=all(lessThan(abs(gu-.5),vec2(.5)))?textureLod(tGeo,gu,0.).g:-300.;float sk=mix(.18,1.,sat(-sd/120.));
     vec3 D=textureLod(tD0,w.xz/uL.x,max(0.,log2(gr*uN/uL.x)+.5)).xyz*(1.-smoothstep(900.,2600.,d))+textureLod(tD1,w.xz/uL.y,max(0.,log2(gr*uN/uL.y)+.5)).xyz*(1.-smoothstep(150.,520.,d));w+=D*sk;
     vec2 q=(vQ-uDal.xy)*uDal.z+.5;if(all(lessThan(abs(q-.5),vec2(.49))))w.y+=textureLod(tDal,q,0.).r*.9;vP=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: GL.hepsi + /* glsl */`layout(location=0) out vec4 oC;in vec3 vP;in vec2 vQ;uniform sampler2D tD0,tD1,tS0,tS1,tS2,tYans,tDal;uniform vec3 uL;uniform mat4 uYM;uniform vec4 uDal,uTekne[${TEKNE_N}];uniform float uTekneH[${TEKNE_N}],uStil;
    vec4 yansi(vec3 P,vec3 r,float D){vec4 q=uYM*vec4(P+r*D,1.);vec2 u=q.xy/q.w;if(q.w<=0.)return vec4(0.);u=clamp(u,vec2(.002),vec2(.998));return textureLod(tYans,u,0.);}
    void main(){
      vec3 V=uCam-vP;float dist=length(V);V/=dist;vec2 gu=(vP.xz-uGeoR.xy)*uGeoR.zw;vec4 ge=vec4(-40.,-400.,0.,0.);if(all(lessThan(abs(gu-.5),vec2(.5))))ge=texture(tGeo,gu);float sd=ge.g,dep=max(-ge.r,0.);if(ge.r>3.)discard;
      float sk=mix(.3,1.,sat(-sd/140.));
      // akıntı çizgileri ve rüzgâr yamaları: suyun parlak/mat bölgeleri
      float ya=texture(tNoise,vQ/2300.+uTime*.0006).r,yb=texture(tNoise,vec2(vQ.x*.0016+vQ.y*.0004,vQ.y*.00035)+uTime*.0004).r;float ruz=mix(.55,1.25,smoothstep(.3,.7,ya*.6+yb*.4));
      vec4 s0=texture(tS0,vQ/uL.x),s1=texture(tS1,vQ/uL.y),s2=texture(tS2,vQ/uL.z);
      float k2=ruz*(1.-.35*smoothstep(400.,3000.,dist));vec2 sl=(s0.xy*mix(1.,.75,smoothstep(500.,2500.,dist))+s1.xy*ruz+s2.xy*k2)*sk;
      vec2 va=((s0.zw-s0.xy*s0.xy)+(s1.zw-s1.xy*s1.xy)*ruz*ruz+(s2.zw-s2.xy*s2.xy)*k2*k2)*sk*sk;va=max(va,0.)+.00045*ruz+.0012*smoothstep(300.,4000.,dist);
      float kf=texture(tD0,vQ/uL.x).w*.9+texture(tD1,vQ/uL.y).w*.65;kf*=sk*smoothstep(.45,.8,ya*.55+yb*.5)*1.1;
      // etkileşimli halka
      vec2 q=(vQ-uDal.xy)*uDal.z+.5;float dk=0.;if(all(lessThan(abs(q-.5),vec2(.49)))){float e=1./512.;float hx=texture(tDal,q+vec2(e,0.)).r-texture(tDal,q-vec2(e,0.)).r,hz=texture(tDal,q+vec2(0.,e)).r-texture(tDal,q-vec2(0.,e)).r;vec2 ds=vec2(hx,hz)/(2.*300./512.);sl+=clamp(ds,-.7,.7);dk=texture(tDal,q).b;}
      // tekne izleri (Kelvin V + pervane köpüğü)
      float nT=texture(tNoise,vQ/19.).b;for(int i=0;i<${TEKNE_N};i++){vec4 t=uTekne[i];vec2 r=vQ-t.xy;if(uTekneH[i]<.1||dot(r,r)>t.w*t.w*90.)continue;float c=cos(t.z),s=sin(t.z);vec2 l=vec2(r.x*c+r.y*s,-r.x*s+r.y*c);float L=t.w,b=-l.x+L*.42;if(b<0.||b>L*9.||abs(l.y)>b*.42+L*.25)continue;
        float z=b/(L*9.),n=nT;float ic=exp(-pow(abs(l.y)/(L*.10+b*.035),2.))*exp(-z*3.)*smoothstep(0.,L*.2,b);float arm=exp(-pow((abs(l.y)-b*.30-L*.06)/(L*.05+b*.03),2.))*exp(-z*3.6);
        dk+=uTekneH[i]*(ic*(.55+n*.8)+arm*(.25+n*.7));sl+=uTekneH[i]*arm*.35*sign(l.y)*vec2(-s,c)*sin(b*.5)*(1.-z);sl*=1.-.55*ic;}
      vec3 N=normalize(vec3(-sl.x,1.,-sl.y));float nv=max(dot(N,V),.02);if(dot(N,V)<0.02)N=normalize(N+V*(.02-dot(N,V)));
      float sg=sqrt(va.x+va.y);float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
      float sh=golge(vP,vec3(0.,1.,0.),gl_FragCoord.xy)*bulutGolge(vP);
      // yansıma: düzlemsel şehir + gökyüzü kubbesi, dalga eğimine göre dikey çizgiler hâlinde
      vec2 vh=normalize(V.xz+1e-5);float D=clamp(dist*.5,14.,700.);vec3 rf=vec3(0.);float jt=ign(gl_FragCoord.xy)-.5;
      int nR=dist>900.?${HAFIF ? 3 : 5}:${HAFIF ? 5 : 7};float wR=0.;for(int i=0;i<nR;i++){float o=(float(i)+.5+jt)*2./float(nR)-1.;vec3 n=normalize(N+vec3(vh.x,0.,vh.y)*sg*o*1.5);vec3 r=reflect(-V,n);r.y=abs(r.y)+.004;r=normalize(r);float w=exp(-o*o*1.4);vec4 y=yansi(vP,r,D);rf+=w*y.rgb;if(y.a<.99)rf+=w*(1.-y.a)*kubbe(r,1.5+sg*9.);wR+=w;}rf/=wR;
      // suyun kendi rengi
      vec3 am=ambient(vec3(0.,1.,0.));vec3 derin=vec3(.0035,.026,.034),sig=vec3(.028,.125,.115);float sg2=exp(-dep*.28);vec3 wc=mix(derin,sig,sg2*.8+.12*smoothstep(-160.,0.,sd));
      vec3 up=(am+uKeyCol*max(uKeyDir.y,0.05)*sh)*wc;float tepe=sat(vP.y*.9+.15);up+=uKeyCol*sh*vec3(.012,.085,.07)*pow(sat(dot(V,-uKeyDir)*.5+.5),6.)*tepe*(.35+sat(dot(-uKeyDir.xz,sl)*2.))*sk;
      vec3 c=mix(up,rf,F);
      // güneş/ay yolu: eğim varyansından Cox–Munk
      {vec3 H=normalize(V+uKeyDir);vec2 z=-H.xz/H.y-sl;vec2 v2=va+.0009;float P=exp(-.5*(z.x*z.x/v2.x+z.y*z.y/v2.y))/(2.*PI*sqrt(v2.x*v2.y));float f=.02+.98*pow(1.-sat(dot(V,H)),5.);float hy=H.y*H.y;c+=uKeyCol*sh*min(f*P/(4.*nv*hy*hy),60.)*smoothstep(-.01,.03,uKeyDir.y);}
      // köpük
      float n1=texture(tNoise,vQ/9.+uTime*.012).b,n2=texture(tNoise,vQ/31.-uTime*.006).g;float kiyiK=smoothstep(-9.+n2*6.,-1.,sd)*(.45+.55*sin(sd*.75+uTime*1.1+n2*7.))*.8;
      float fo=kf+dk+max(kiyiK,0.);fo=sat(fo);float m=smoothstep(1.-fo,1.35-fo*.6,n1*.62+n2*.55)*smoothstep(0.,.08,fo);m=mix(m,fo*.6,smoothstep(150.,900.,dist));
      vec3 kc=vec3(.80,.86,.88)*(am*.9+uKeyCol*sh*max(uKeyDir.y,.12))/PI;c=mix(c,kc,m*.88);
      STIL_SU oC=vec4(min(c,vec3(90.)),1.);}`.replace('STIL_SU', GL.stilSu)
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5; mesh.layers.set(0); return mesh;
}

// ─────────────────────────────────────────────────────────────
//  ARAZİ + RIHTIM
// ─────────────────────────────────────────────────────────────
// katmanlar: 0 ana görüntü · 1 gölge düşüren · 2 suda yansıyan
function katman(m, ...l) { m.layers.disableAll(); for (const k of l) m.layers.enable(k); return m; }
let PUL;
function araziKur() {
  const grup = new THREE.Group();
  const mat = malzeme({ uniforms: { tYol: YOL.uTex, tAlan: { value: YOL.alan }, uYolR: { value: YOL.R } },
    vertexShader: `in vec3 aGeo;out vec3 vP,vN,vG;void main(){vP=position;vN=normal;vG=aGeo;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vG;uniform sampler2D tYol,tAlan;uniform vec4 uYolR;
    void main(){GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;vec2 x=vP.xz;float sd=vG.x,park=vG.y,yogun=vG.z;
     float a=texture(tNoise,x/137.).r,b=texture(tNoise,x/23.).b,c=texture(tNoise,x/760.).r;
     vec2 yu=(x-uYolR.xy)*uYolR.zw;bool ice=yu.x>0.&&yu.y>0.&&yu.x<1.&&yu.y<1.;vec4 yo=ice?texture(tYol,yu):vec4(0.);vec3 an=ice?texture(tAlan,yu).rgb:vec3(0.);
     float dY=(yo.r-.5)*32.,dA=(yo.g-.5)*32.,dP=(yo.b-.5)*16.,dD=(1.-yo.a)*6.,ay=max(fwidth(x.x),fwidth(x.y)),yak=smoothstep(900.,120.,dist),s1=max(ay,.12);
     float d_=texture(tNoise,x/7.3).g,e_=texture(tNoise,x/2.9).b;
     vec3 cim=mix(vec3(.030,.052,.016),vec3(.085,.088,.032),smoothstep(.35,.7,a*.6+c*.4))*(.7+.6*b);cim*=mix(1.,.72+.56*e_,yak);cim=mix(cim,vec3(.022,.042,.014),park*.65);
     // yapı adasının içi: beton avlu, toprak, küçük bahçeler; her parsel kendi yüzeyini seçer
     vec2 pc=x/11.+(vec2(a,c)-.5)*1.4;float ph=h12(floor(pc)),pz=h12(floor(pc)+17.);vec2 pf=abs(fract(pc)-.5);float cz_=smoothstep(.5,.47,max(pf.x,pf.y));
     vec3 bet=mix(vec3(.150,.143,.132),vec3(.232,.219,.197),b)*(.74+.42*a)*(.86+.28*pz);bet*=mix(1.,.80+.38*d_,yak);vec2 kg=abs(fract(x/2.2)-.5);bet*=1.-.20*smoothstep(.47,.5,max(kg.x,kg.y))*smoothstep(200.,50.,dist);
     vec3 top_=mix(vec3(.135,.105,.072),vec3(.20,.165,.12),d_)*(.7+.5*b);float bah=smoothstep(.02,.10,dD/6.-.10)*cz_;
     vec3 kent=mix(bet,mix(top_,cim*1.25,smoothstep(.35,.62,b*.6+d_*.4)),bah*step(.46,ph)*(.55+.45*step(.72,ph)));kent*=mix(1.,.86,(1.-cz_)*yak);
     float yk=smoothstep(.04,.26,yogun)*(1.-.9*smoothstep(.25,.7,park));vec3 al=mix(cim,kent,yk);al=mix(al,vec3(.17,.14,.105)*(.7+.5*b),smoothstep(.80,.62,N.y)*.7);
     // park, meydan, otopark, şantiye, havuz
     { float cz2=smoothstep(.25,.6,an.r+(b-.5)*.12);al=mix(al,mix(cim,vec3(.052,.095,.026)*(.65+.6*b)*(.8+.35*e_),.62),cz2);
       vec2 tg=fract(x/1.9),tb=fract(x/vec2(3.8,7.6));vec3 tas=mix(vec3(.27,.255,.235),vec3(.36,.345,.315),h12(floor(x/1.9)))*(.72+.45*a);tas*=1.-.22*smoothstep(.07,.0,min(tg.x,tg.y))*smoothstep(160.,40.,dist);al=mix(al,tas,smoothstep(.55,.85,an.g));
       float ot=smoothstep(.2,.35,an.g)*smoothstep(.62,.5,an.g);vec3 as=vec3(.078,.079,.082)*(.75+.5*b);float cg=smoothstep(.42,.47,abs(fract(x.x/3.)-.5))*step(.35,fract(x.y/11.));as=mix(as,vec3(.42),cg*smoothstep(240.,70.,dist)*.55);al=mix(al,as,ot*.9);
       float tp=smoothstep(.18,.38,an.b)*(1.-smoothstep(.55,.7,an.b));al=mix(al,mix(top_*1.25,bet,.3+.4*a),tp*.85);float hv=smoothstep(.66,.82,an.b);al=mix(al,vec3(.02,.075,.095),hv); }
     // uzak mahalleler: gerçek ev çizilmeyen yerde çatı mozaiği
     float uz=smoothstep(4200.,7000.,dist)*yk*smoothstep(300.,900.,sd)*(ice?smoothstep(5200.,7600.,dist):1.);if(uz>0.){float r=.5+floor(c*4.)*.35;mat2 M=mat2(cos(r),-sin(r),sin(r),cos(r));vec2 g=M*x/15.;vec2 id=floor(g),f=abs(fract(g)-.5);float h=h12(id);vec3 ca=h<.55?vec3(.36,.13,.065):h<.8?vec3(.38,.34,.30):vec3(.22,.21,.21);ca*=.6+.7*h12(id+7.);float ic=smoothstep(.46,.38,max(f.x,f.y));al=mix(al,mix(vec3(.05),ca,ic),uz*.85);}
     // yaya yolu ve parkların patikaları
     { float g=smoothstep(-s1,s1,dP);vec2 tt=fract(x/vec2(1.1,.7)+vec2(floor(x.y/.7)*.5,0.));vec3 py=mix(vec3(.25,.232,.205),vec3(.335,.315,.285),b)*(.78+.4*a);py*=1.-.25*smoothstep(.10,.0,min(tt.x,tt.y))*smoothstep(70.,20.,dist);al=mix(al,py,g*.92); }
     // kaldırım, bordür, asfalt; ana yolda şerit çizgisi
     { float kd=smoothstep(-2.5-s1,-2.5+s1,dY)*yk*(1.-smoothstep(.5,.8,an.r));vec2 kf=abs(fract(x/1.25)-.5);vec3 kl=mix(vec3(.255,.245,.228),vec3(.315,.302,.280),h12(floor(x/1.25)))*(.76+.4*a);kl*=1.-.22*smoothstep(.45,.5,max(kf.x,kf.y))*smoothstep(110.,30.,dist);al=mix(al,kl,kd);
       float bo=smoothstep(-.42-s1,-.42+s1,dY);al=mix(al,vec3(.40,.385,.36)*(.8+.3*b),bo*yk*smoothstep(500.,150.,dist));
       float ro=smoothstep(-s1*.8,s1*.8,dY);float an_=smoothstep(-.6,.6,dA);vec3 as=mix(vec3(.088,.087,.087),vec3(.060,.062,.066),an_)*(.72+.52*b);as*=mix(1.,.82+.34*d_,yak);as=mix(as,vec3(.125,.118,.108)*(.75+.5*e_),(1.-an_)*smoothstep(.56,.62,c)*.7);as=mix(as,as*.72,smoothstep(.9,.1,dY)*.6);
       float cl=smoothstep(.16+s1*.6,.10,abs(dA-1.15))*an_;as=mix(as,vec3(.50,.49,.46)*(.7+.4*e_),cl*.75*smoothstep(520.,160.,dist));al=mix(al,as,ro); }
     // duvar dibi koyulaşır: binalar zemine oturur
     float dip=mix(1.,mix(.58,1.,smoothstep(0.,3.4,dD)),yk*smoothstep(1800.,500.,dist));vec2 yol=vec2(smoothstep(-.4,.4,dY),smoothstep(-.4,.4,dA));vec3 stE=vec3(0.);STIL_ZEMIN
     float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,.93,vec3(.03),mix(1.,.66,yk)*dip,sh)+stE;
     // sokak lambaları
     vec2 gu=sehirGucu(x);vec2 sg=x/34.;vec2 sid=floor(sg);vec2 sf=fract(sg)-.5-(h22(sid)-.5)*.6;float sl=exp(-dot(sf,sf)*70.)*2.6+.07;vec3 lr=mix(vec3(1.,.50,.17),vec3(1.,.74,.42),step(.6,h12(sid)));
     r+=al*lr*sl*yk*(gu.x*uGece*.85)+lr*gu.y*yk*.35*uGece*(.2+sl*.3);r+=vec3(1.,.60,.24)*uGece*gu.x*(yol.g*(.10+.34*pow(texture(tNoise,x/61.).r,2.))+yol.r*.030);
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(r,1.);}`.replace('STIL_ZEMIN', GL.stilZemin)
  });
  const C = 50, kur = (ci, cj, ad) => {
    const n = C / ad + 1, tot = n * n + n * 4, p = new Float32Array(tot * 3), no = new Float32Array(tot * 3), ge = new Float32Array(tot * 3), ix = []; let mx = -1e9, mn = 1e9, k = 0;
    const koy = (i, j, dy) => { i = Math.min(i, G.nx - 1); j = Math.min(j, G.nz - 1); const q = j * G.nx + i, h = HM[q]; const l = HM[j * G.nx + Math.max(i - 1, 0)], r = HM[j * G.nx + Math.min(i + 1, G.nx - 1)], u = HM[Math.max(j - 1, 0) * G.nx + i], d = HM[Math.min(j + 1, G.nz - 1) * G.nx + i]; let a = (l - r) / (2 * G.c), b = (u - d) / (2 * G.c); const L = 1 / Math.hypot(a, 1, b); p.set([G.x0 + i * G.c, h - dy, G.z0 + j * G.c], k * 3); no.set([a * L, L, b * L], k * 3); ge.set([SD[q], PM[q], DN[q]], k * 3); if (h > mx) mx = h; if (h < mn) mn = h; return k++; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) koy(ci + i * ad, cj + j * ad, 0);
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; ix.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    if (mx < -14) return null;
    const et = (f, g2) => { let o = -1; for (let i = 0; i < n; i++) { const t = f(i), s = koy(ci + t[0] * ad, cj + t[1] * ad, 14); if (o >= 0) { const a = g2(i - 1), b = g2(i); ix.push(a, b, o, b, s, o, a, o, b, b, o, s); } o = s; } };
    et(i => [i, 0], i => i); et(i => [i, n - 1], i => (n - 1) * n + i); et(i => [0, i], i => i * n); et(i => [n - 1, i], i => i * n + n - 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(no, 3)); g.setAttribute('aGeo', new THREE.BufferAttribute(ge, 3)); g.setIndex(ix); g.computeBoundingSphere(); return g;
  };
  // Yakında 1'er hücrelik parçalar, uzakta 5 hücrede bir örneklenen kaba parçalar. Kaba parçalar 4 × 4'lük öbekler hâlinde tek seferde de çizilir (çizim çağrısı azalır).
  const parcalar = [], obek = new Map(), OB = 4;
  const birles = L => { let nv = 0, ni = 0; for (const g of L) { nv += g.attributes.position.count; ni += g.index.count; } const g = new THREE.BufferGeometry(), ix = new Uint32Array(ni); for (const k of ['position', 'normal', 'aGeo']) { const a = new Float32Array(nv * 3); let o = 0; for (const q of L) { a.set(q.attributes[k].array, o); o += q.attributes[k].array.length; } g.setAttribute(k, new THREE.BufferAttribute(a, 3)); } let o = 0, b = 0; for (const q of L) { const A = q.index.array; for (let i = 0; i < A.length; i++) ix[o + i] = A[i] + b; o += A.length; b += q.attributes.position.count; } g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere(); return g; };
  for (let j = 0; j < G.nz - 1; j += C) for (let i = 0; i < G.nx - 1; i += C) {
    const a = kur(i, j, 1); if (!a) continue; const b = kur(i, j, 5); const ma = katman(new THREE.Mesh(a, mat), 0, 1, 2), mb = katman(new THREE.Mesh(b, mat), 0, 1, 2); grup.add(ma, mb); const q = { x: G.x0 + (i + C / 2) * G.c, z: G.z0 + (j + C / 2) * G.c, ma, mb }; parcalar.push(q);
    const k = Math.floor(i / C / OB) * 100 + Math.floor(j / C / OB); let o = obek.get(k); if (!o) obek.set(k, o = []); o.push(q);
  }
  const obekler = [...obek.values()].map(L => { const m = katman(new THREE.Mesh(birles(L.map(q => q.mb.geometry)), mat), 0, 1, 2); grup.add(m); return { L, m }; });
  // binalar önce çizilir, arazi onların kapattığı pikselleri boşuna hesaplamaz
  for (const m of grup.children) m.renderOrder = 2;
  // ufka kadar kaba arazi
  { const n = 251, s = 230, p = [], no = [], ge = [], ix = []; const ox = 600, oz = -2400, H = new Float32Array(n * n), D = duzlem(VERI.al('ufukSD'), n, n, 4), EL = duzlem(VERI.al('ufukH'), n, n, 1); const px = i => ox + (i - (n - 1) / 2) * s, ic = (x, z, m) => x > G.x0 + m && x < G.x1 - m && z > G.z0 + m && z < G.z1 - m;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = px(i), z = oz + (j - (n - 1) / 2) * s, q = j * n + i, d = D[q], h = araziYuk(d, EL[q]); H[q] = ic(x, z, 60) ? -60 : h - (ic(x, z, -260) ? 1.5 : 0); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = j * n + i, I = clamp(i, 1, n - 2), J = clamp(j, 1, n - 2); const a = clamp((H[J * n + I - 1] - H[J * n + I + 1]) / (2 * s), -.5, .5), b = clamp((H[(J - 1) * n + I] - H[(J + 1) * n + I]) / (2 * s), -.5, .5), L = 1 / Math.hypot(a, 1, b); const x = px(i), z = oz + (j - (n - 1) / 2) * s; p.push(x, H[q], z); no.push(a * L, L, b * L); const pk = Math.max(smooth(.5, .62, fbm(x / 900, z / 900, 3)), smooth(-8200, -9800, z) * .9); ge.push(D[q], pk, D[q] > 30 && z > -11000 ? (1 - pk) * .8 : 0); if (i < n - 1 && j < n - 1 && Math.max(H[q], H[q + 1], H[q + n], H[q + n + 1]) > -20) ix.push(q, q + n, q + 1, q + 1, q + n, q + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(no, 3)); g.setAttribute('aGeo', new THREE.Float32BufferAttribute(ge, 3)); g.setIndex(ix); const m = katman(new THREE.Mesh(g, mat), 0, 2); m.frustumCulled = false; m.renderOrder = 3; grup.add(m); }
  // rıhtım: kıyı eş yükselti çizgisinden çıkarılan taş set
  { const p = [], no = [], uv = []; const { nx, nz, c, x0, z0 } = G; const gr = (x, z) => { const e = 10, a = kiyi(x + e, z) - kiyi(x - e, z), b = kiyi(x, z + e) - kiyi(x, z - e), L = 1 / (Math.hypot(a, b) || 1); return [a * L, b * L]; };
    const Hh = 2.35, W = 7.5; const quad = (A, B, C2, D2, n, k) => { for (const q of [A, B, C2, B, D2, C2]) { p.push(...q); no.push(...n); uv.push(k); } };
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const q = j * nx + i, a = SD[q], b = SD[q + 1], d = SD[q + nx], e = SD[q + nx + 1]; const m = (a > 0) + (b > 0) + (d > 0) + (e > 0); if (m === 0 || m === 4) continue; const x = x0 + i * c, z = z0 + j * c, P = [];
      if ((a > 0) !== (b > 0)) P.push([x + c * a / (a - b), z]); if ((d > 0) !== (e > 0)) P.push([x + c * d / (d - e), z + c]); if ((a > 0) !== (d > 0)) P.push([x, z + c * a / (a - d)]); if ((b > 0) !== (e > 0)) P.push([x + c, z + c * b / (b - e)]);
      for (let k = 0; k + 1 < P.length; k += 2) { const A = P[k], B = P[k + 1], ga = gr(...A), gb = gr(...B); const n = [-(ga[0] + gb[0]) / 2, 0, -(ga[1] + gb[1]) / 2]; const o = (Q2, g2, t, y) => [Q2[0] + g2[0] * t, y, Q2[1] + g2[1] * t];
        quad(o(A, ga, 0, -3), o(B, gb, 0, -3), o(A, ga, .25, Hh), o(B, gb, .25, Hh), n, 0); quad(o(A, ga, .25, Hh), o(B, gb, .25, Hh), o(A, ga, W, Hh), o(B, gb, W, Hh), [0, 1, 0], 1); quad(o(A, ga, W, Hh), o(B, gb, W, Hh), o(A, ga, W + .1, 0), o(B, gb, W + .1, 0), [-n[0], 0, -n[2]], 0); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(no, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(uv, 1));
    const m = katman(new THREE.Mesh(g, malzeme({ side: THREE.DoubleSide, vertexShader: `in float aK;out vec3 vP,vN;out float vK;void main(){vP=position;vN=normal;vK=aK;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: GL.fragBas + `in vec3 vN;in float vK;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);float b=texture(tNoise,vP.xz/11.).b,c=texture(tNoise,vP.xz/90.).r;vec3 al=mix(vec3(.23,.21,.18),vec3(.34,.31,.27),b)*(.7+.5*c);float isl=vK<.5?smoothstep(1.3,-.3,vP.y):0.;al=mix(al,vec3(.045,.055,.035),isl);
       float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,mix(.85,.35,isl),vec3(.04),.9,sh);vec2 gu=sehirGucu(vP.xz);float s=texture(tNoise,vP.xz/170.).g;r+=al*vec3(1.,.6,.27)*(gu.x*uGece*(.06+.9*s*s*s*s)+gu.y*uGece*1.4);if(uGecis==2.){float d=distance(uCam,vP);r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,d)*.6));}oC=vec4(r,1.);}` })), 0, 2); grup.add(m); }
  SAHNE.add(grup);
  return { mat, lod(x, z) { for (const o of obekler) { let y = false; for (const q of o.L) { q.ma.visible = Math.max(Math.abs(q.x - x), Math.abs(q.z - z)) < 1700; if (q.ma.visible) y = true; } o.m.visible = !y; for (const q of o.L) q.mb.visible = y && !q.ma.visible; } } };
}
function geoDoku() {
  const N = G.nx * G.nz, d = new Uint16Array(N * 4), h = THREE.DataUtils.toHalfFloat; for (let i = 0; i < N; i++) { d[i * 4] = h(HM[i]); d[i * 4 + 1] = h(clamp(SD[i], -3000, 3000)); d[i * 4 + 2] = h(PM[i]); d[i * 4 + 3] = h(DN[i]); }
  const t = new THREE.DataTexture(d, G.nx, G.nz, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U.tGeo.value = t;
  const w = G.nx * G.c, H = G.nz * G.c; U.uGeoR.value.set(G.x0 - G.c / 2, G.z0 - G.c / 2, 1 / w, 1 / H);
}

// ─────────────────────────────────────────────────────────────
//  YAPICI: simge yapıları, tekneleri kuran küçük mimari dil
// ─────────────────────────────────────────────────────────────
const MZ = { TAS: 0, KURSUN: 1, ALTIN: 2, KEMER: 3, CAM: 4, ISIK: 5, CELIK: 6, YOL: 7, KIREMIT: 8, ALEV: 9, PENCERE: 10, BOYA: 11 };
class Yapici {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.M = new M4(); this.N = new M4(); this.y = []; this.f = 0; }
  yer(x, y, z, r = 0, s = 1) { this.y.push(this.M.clone()); this.M.multiply(new M4().compose(new V3(x, y, z), new Quat().setFromAxisAngle(new V3(0, 1, 0), r), new V3(s, s, s))); return this; }
  geri() { this.M.copy(this.y.pop()); return this; }
  tri(a, b, c, na, nb, nc, renk, m, ua, ub, uc) {
    const v = new V3(), T = (q, w) => { v.set(q[0], q[1], q[2]).applyMatrix4(this.M); this.p.push(v.x, v.y, v.z); v.set(w[0], w[1], w[2]).transformDirection(this.M); this.n.push(v.x, v.y, v.z); this.c.push(renk[0], renk[1], renk[2]); };
    T(a, na); T(b, nb); T(c, nc); this.u.push(ua[0], ua[1], m, this.f, ub[0], ub[1], m, this.f, uc[0], uc[1], m, this.f);
  }
  dort(a, b, c, d, renk, m = 0, w, h) { const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l); w ??= Math.hypot(...e1); h ??= Math.hypot(...e2); this.tri(a, b, c, n, n, n, renk, m, [0, 0], [w, 0], [w, h]); this.tri(a, c, d, n, n, n, renk, m, [0, 0], [w, h], [0, h]); return this; }
  kutu(x, y, z, sx, sy, sz, renk, m = 0, mu) { // taban ortası (x,y,z)
    const a = x - sx / 2, b = x + sx / 2, c = z - sz / 2, d = z + sz / 2, e = y, f = y + sy; mu ??= m;
    this.dort([a, e, d], [b, e, d], [b, f, d], [a, f, d], renk, m); this.dort([b, e, c], [a, e, c], [a, f, c], [b, f, c], renk, m); this.dort([b, e, d], [b, e, c], [b, f, c], [b, f, d], renk, m); this.dort([a, e, c], [a, e, d], [a, f, d], [a, f, c], renk, m); this.dort([a, f, d], [b, f, d], [b, f, c], [a, f, c], renk, mu === m && m === MZ.KEMER ? 0 : mu); this.dort([a, e, c], [b, e, c], [b, e, d], [a, e, d], renk, 0); return this; }
  torna(x, y, z, pr, seg, renk, m = 0, o = {}) { // profil döndürme; o.duz: düz yüzeyli, o.a0..a1: açı aralığı
    const a0 = o.a0 ?? 0, a1 = o.a1 ?? TAU; let boy = 0;
    for (let i = 0; i + 1 < pr.length; i++) { const [r0, h0] = pr[i], [r1, h1] = pr[i + 1], dr = r1 - r0, dh = h1 - h0, l = Math.hypot(dr, dh); if (l < 1e-6) continue; const ny = -dr / l, nr = dh / l;
      let n0 = [nr, ny], n1 = [nr, ny]; if (o.yum) { const P = pr[i - 1], S = pr[i + 2]; const f = (a, b) => { const q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / q, -(b[0] - a[0]) / q]; }; if (P) { const g = f(P, pr[i]); n0 = [n0[0] + g[0], n0[1] + g[1]]; const L = Math.hypot(...n0) || 1; n0 = n0.map(q => q / L); } if (S) { const g = f(pr[i + 1], S); n1 = [n1[0] + g[0], n1[1] + g[1]]; const L = Math.hypot(...n1) || 1; n1 = n1.map(q => q / L); } }
      for (let k = 0; k < seg; k++) { const t0 = a0 + (a1 - a0) * k / seg, t1 = a0 + (a1 - a0) * (k + 1) / seg, tm = (t0 + t1) / 2; const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1), C0 = o.duz ? Math.cos(tm) : c0, S0 = o.duz ? Math.sin(tm) : s0, C1 = o.duz ? C0 : c1, S1 = o.duz ? S0 : s1; const R = Math.max(r0, r1);
        const A = [x + r0 * c0, y + h0, z + r0 * s0], B = [x + r0 * c1, y + h0, z + r0 * s1], C = [x + r1 * c1, y + h1, z + r1 * s1], D = [x + r1 * c0, y + h1, z + r1 * s0]; const uA = [R * t0, boy], uB = [R * t1, boy], uC = [R * t1, boy + l], uD = [R * t0, boy + l]; const nA = [C0 * n0[0], n0[1], S0 * n0[0]], nB = [C1 * n0[0], n0[1], S1 * n0[0]], nC = [C1 * n1[0], n1[1], S1 * n1[0]], nD = [C0 * n1[0], n1[1], S0 * n1[0]];
        if (r0 > 1e-4) this.tri(B, A, D, nB, nA, nD, renk, m, uB, uA, uD); if (r1 > 1e-4) this.tri(B, D, C, nB, nD, nC, renk, m, uB, uD, uC); } boy += l; } return this; }
  silindir(x, y, z, r0, r1, h, seg, renk, m = 0, o = {}) { return this.torna(x, y, z, [[r0, 0], [r1, h], [0, h]], seg, renk, m, o); }
  kubbe(x, y, z, r, yk = .8, seg = 28, m = MZ.KURSUN, renk = [.30, .33, .37], o = {}) { const pr = []; for (let i = 0; i <= 9; i++) { const t = i / 9 * PI / 2; pr.push([Math.cos(t) * r, Math.sin(t) * r * yk]); } return this.torna(x, y, z, pr, seg, renk, m, { yum: true, ...o }); }
  alem(x, y, z, s = 1) { this.torna(x, y, z, [[.14 * s, 0], [.14 * s, .8 * s], [.42 * s, 1.2 * s], [.14 * s, 1.6 * s], [.12 * s, 2 * s], [.3 * s, 2.3 * s], [.08 * s, 2.6 * s], [.05 * s, 3.6 * s]], 6, [.9, .62, .2], MZ.ALTIN, { yum: true }); return this.torna(x, y + 3.6 * s, z, [[.05 * s, 0], [.42 * s, .3 * s], [.42 * s, .5 * s], [0, .9 * s]], 6, [.9, .62, .2], MZ.ALTIN); }
  kirma(x, y, z, sx, sz, h, renk = [.36, .13, .07], m = MZ.KIREMIT, sac = .8) { sx += sac * 2; sz += sac * 2; const a = sx / 2, b = sz / 2; if (sx >= sz) { const r = a - b; this.dort([x - a, y, z + b], [x + a, y, z + b], [x + r, y + h, z], [x - r, y + h, z], renk, m); this.dort([x + a, y, z - b], [x - a, y, z - b], [x - r, y + h, z], [x + r, y + h, z], renk, m); this.dort([x + a, y, z + b], [x + a, y, z - b], [x + r, y + h, z], [x + r, y + h, z], renk, m); this.dort([x - a, y, z - b], [x - a, y, z + b], [x - r, y + h, z], [x - r, y + h, z], renk, m); } else { const r = b - a; this.dort([x + a, y, z + b], [x + a, y, z - b], [x, y + h, z - r], [x, y + h, z + r], renk, m); this.dort([x - a, y, z - b], [x - a, y, z + b], [x, y + h, z + r], [x, y + h, z - r], renk, m); this.dort([x - a, y, z + b], [x + a, y, z + b], [x, y + h, z + r], [x, y + h, z + r], renk, m); this.dort([x + a, y, z - b], [x - a, y, z - b], [x, y + h, z - r], [x, y + h, z - r], renk, m); } return this; }
  // üçgenleri konumlarına göre karelere ayırır: görünmeyen semt ekran kartına gitmez
  parcala(b) { const K = new Map(), n = this.p.length / 9; for (let i = 0; i < n; i++) { const o = i * 9, x = Math.floor((this.p[o] + this.p[o + 3] + this.p[o + 6]) / 3 / b), z = Math.floor((this.p[o + 2] + this.p[o + 5] + this.p[o + 8]) / 3 / b), k = x * 1000 + z; let l = K.get(k); if (!l) K.set(k, l = []); l.push(i); } const al = (a, u, l) => { const d = new Float32Array(l.length * u); l.forEach((i, j) => { for (let q = 0; q < u; q++) d[j * u + q] = a[i * u + q]; }); return new THREE.BufferAttribute(d, u / 3); }; return [...K.values()].map(l => { const g = new THREE.BufferGeometry(); g.setAttribute('position', al(this.p, 9, l)); g.setAttribute('normal', al(this.n, 9, l)); g.setAttribute('aC', al(this.c, 9, l)); g.setAttribute('aU', al(this.u, 12, l)); g.computeBoundingSphere(); return g; }).concat((this.p = this.n = this.c = this.u = [], [])); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aU', new THREE.Float32BufferAttribute(this.u, 4)); g.computeBoundingSphere(); return g; }
}
const YM = []; // yapı malzemesi: tekil ve çoğaltılan
function yapiMalzemesi(cok = 0) {
  return YM[cok] ??= malzeme({
    side: THREE.DoubleSide,
    vertexShader: `in vec3 aC;in vec4 aU;${cok ? 'in vec4 iA;' : ''}out vec3 vP,vN,vC;out vec4 vU;void main(){${cok ? `float c=${Math.cos(KIBLE).toFixed(5)},s=${Math.sin(KIBLE).toFixed(5)};mat3 M=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec4 w=vec4(iA.xyz+M*position*iA.w,1.);vP=w.xyz;vN=M*normal;` : 'vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;'}vC=aC;vU=aU;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vC;in vec4 vU;
    float kem(vec2 f,float w,float h,float e){float d=f.y<h?abs(f.x-.5)-w:length(vec2(f.x-.5,(f.y-h)*.8))-w;d=max(d,.16-f.y);return smoothstep(e,-e,d);}
    void main(){GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;if(!gl_FrontFacing)N=-N;int m=int(vU.z+.5);vec3 al=vC,em=vec3(0.),F0=vec3(.04);float ro=.85,ao=1.;vec2 gu=sehirGucu(vP.xz);float gec=smoothstep(.05,.8,uGece);
     float a=texture(tNoise,(vP.xz+vP.yx*.7)/19.).b,b=texture(tNoise,(vP.xz*.8+vP.yz)/73.).r;float g0=max(fwidth(vU.x),fwidth(vU.y));
     if(m==0||m==3||m==10){al*=.62+.5*a+.22*b;vec2 t=vU.xy/vec2(1.6,.8);t.x+=.5*mod(floor(t.y),2.);vec2 f=abs(fract(t)-.5);float dz=smoothstep(.44,.5,max(f.x,f.y*.98))*(1.-smoothstep(.1,.5,g0));al*=1.-.16*dz;al*=mix(.75,1.,smoothstep(.0,.6,texture(tNoise,vec2((vP.x+vP.z)*.06,vP.y*.009)).r));}
     if(m==1){float s=smoothstep(.08,.0,abs(fract(vU.x/1.5)-.5))*(1.-smoothstep(.2,.7,g0));al*=(.7+.5*a)*(1.-.22*s);al*=1.12;F0=vec3(.085,.095,.11);ro=.60+.2*a;}
     if(m==2){F0=vec3(1.,.70,.28);al=vec3(0.);ro=.26;em+=vec3(1.,.6,.2)*gec*gu.x*.10;}
     if(m==3){vec2 c=vec2(3.6,5.4),g=vU.xy/c,f=fract(g);float e=max(g0/c.x*.8,.012),cz=smoothstep(.25,.8,g0/c.x);float w=kem(f,.20,.55,e);float ce=kem(f,.27,.56,e)-w;w=mix(w,.22,cz);al=mix(al*(1.+.25*ce*(1.-cz)),vec3(.03,.035,.04),w);F0=mix(F0,vec3(.09),w);ro=mix(ro,.2,w);em+=vec3(1.,.62,.26)*w*gec*(.05+gu.x*.42);}
     if(m==10){vec2 c=vec2(3.1,3.9),g=vU.xy/c,f=fract(g),id=floor(g);float cz=smoothstep(.25,.8,g0/c.x);vec2 k=smoothstep(vec2(.27,.22)-.02,vec2(.27,.22)+.02,f)*(1.-smoothstep(vec2(.73,.80)-.02,vec2(.73,.80)+.02,f));float w=mix(k.x*k.y,.26,cz);al=mix(al,vec3(.025,.03,.036),w);F0=mix(F0,vec3(.09),w);ro=mix(ro,.18,w);float y=mix(step(h12(id+floor(vP.xz/40.)),.62),.62,cz);em+=vec3(1.,.66,.32)*w*y*gec*(.04+gu.x*.42);}
     if(m==4){vec2 c=vec2(1.7,3.7),g=vU.xy/c,f=fract(g),id=floor(g);float cz=smoothstep(.25,.8,g0/c.x);float k=mix(max(smoothstep(.06,.02,f.x),smoothstep(.16,.10,f.y)),.18,cz);al=mix(vec3(.02,.03,.035),al*.5,k);F0=mix(vec3(.16,.19,.21),vec3(.05),k);ro=mix(.08+.24*cz,.6,k);N=normalize(N+(h33(vec3(id,1.))-.5)*.022*(1.-cz));float y=mix(step(h12(id*1.3+floor(vP.x/50.)),.05+.32*gu.x),(.02+.16*gu.x)*(.4+1.2*smoothstep(.4,.6,texture(tNoise,vU.xy/vec2(47.,31.)).b)),cz);em+=mix(vec3(1.,.78,.5),vec3(.7,.85,1.),h12(id.yy+3.))*(1.-k)*y*gec*.30;}
     if(m==5){em+=vC*(.03+gec*max(gu.x,.15))*3.;al=vec3(.3);}
     if(m==6||m==11){al*=.86+.25*b;F0=vec3(m==6?.10:.05);ro=.42;}
     if(m==7){al=vec3(.055,.055,.058)*(.8+.4*a);float s=smoothstep(.12,.08,abs(abs(vU.x)-3.6))*step(.5,fract(vU.y/12.))+smoothstep(.12,.08,abs(abs(vU.x)-7.3))+smoothstep(.10,.06,abs(abs(vU.x)-.35));al=mix(al,vec3(.6),s*.8);ro=.7;em+=al*vec3(1.,.66,.34)*gec*gu.x*1.1;}
     if(m==8){vec2 t=vU.xy*vec2(3.2,2.6);float ol=mix(.5+.5*sin(t.x*6.283),.5,smoothstep(.2,.7,g0*3.));al*=(.6+.5*ol)*(.6+.75*a);}
     if(m==9){em+=vC*(4.+2.*sin(uTime*9.+vP.y*2.));}
     // gece alttan aydınlatma
     em+=al*vec3(1.,.63,.30)*vU.w*gec*(gu.x*.36+gu.y*1.2)*(.35+.65*sat(.7-N.y*.5))*(.7+.5*a);
     STIL_SIMGE float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,ro,F0,ao,sh)+em;
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(min(r,vec3(80.)),1.);}`.replace('STIL_SIMGE', GL.stilSimge)
  });
}
// İnce teller: ekranda en az bir piksel kalır, uzakta kırpışmaz
class Teller {
  constructor() { this.p = []; this.d = []; this.k = []; this.c = []; this.ix = []; }
  ekle(a, b, r, renk, e = 0, t = 0) { const i = this.p.length / 3, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; for (const [q, s] of [[a, -1], [a, 1], [b, 1], [b, -1]]) { this.p.push(...q); this.d.push(...d); this.k.push(s, r, e, t); this.c.push(...renk); } this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  mesh() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('aD', new THREE.Float32BufferAttribute(this.d, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(this.k, 4)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.ix); g.computeBoundingSphere(); g.boundingSphere.radius += 5;
    const m = Teller.m ??= malzeme({ side: THREE.DoubleSide, uniforms: { uPx: Teller.px }, vertexShader: GL.temel + `uniform vec3 uCam;uniform float uPx,uGecis;in vec3 aD,aC;in vec4 aS;out vec3 vP,vN,vC;out vec3 vE;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 d=normalize(mat3(modelMatrix)*aD),v=uGecis==1.?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):uCam*vec3(1.,uGecis==2.?-1.:1.,1.)-w.xyz;float D=length(v);v/=D;vec3 s=normalize(cross(d,v)+1e-5);float r0=aS.y,r=uGecis==1.?r0:max(r0,uPx*D*.62);vP=w.xyz+s*aS.x*r;vN=s*aS.x*.9+v*.45;vC=aC;vE=vec3(aS.z*r0/r,aS.w,r0/r);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader: GL.fragBas + `in vec3 vN,vC,vE;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);float sh=golge(vP,vec3(0.,1.,0.),gl_FragCoord.xy);vec3 r=isikla(vP,N,V,vC,.5,vec3(.06),1.,sh);if(vE.x>0.){vec2 gu=sehirGucu(vP.xz);float t=vE.y*3.-uTime*.35;vec3 k=mix(vec3(.10,.25,1.),vec3(1.,.06,.12),smoothstep(-.35,.35,sin(t)));k=mix(k,vec3(.65,.2,1.),smoothstep(.5,1.,sin(t*1.7+uTime*.2))*.7);r+=k*vE.x*smoothstep(.05,.8,uGece)*max(gu.x,gu.y)*2.2;}
      if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,distance(uCam,vP))*.6));oC=vec4(r,1.);}` });
    return katman(new THREE.Mesh(g, m), 0, 1, 2);
  }
}
Teller.px = { value: .001 };
// Nokta ışıklar: mahya, köprü trafiği, fenerler (derinliğe yazan küçük parlak daireler)
class Isiklar {
  constructor() { this.a = []; this.b = []; this.c = []; }
  ekle(a, renk, boy = .35, o = {}) { const b = o.b || a; this.a.push(a[0], a[1], a[2], boy); this.b.push(b[0] - a[0], b[1] - a[1], b[2] - a[2], o.hiz || 0); this.c.push(renk[0], renk[1], renk[2], o.t ?? Math.random()); return this; }
  mesh(o = {}) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(this.a.length / 4 * 3), 3)); g.setAttribute('iA', new THREE.Float32BufferAttribute(this.a, 4)); g.setAttribute('iB', new THREE.Float32BufferAttribute(this.b, 4)); g.setAttribute('iC', new THREE.Float32BufferAttribute(this.c, 4));
    const m = malzeme({ uniforms: { uPx: Teller.px, uAc: o.ac || { value: 1 } }, vertexShader: GL.temel + `uniform sampler2D tGeo;uniform vec4 uGeoR;uniform float uGuc,uPx,uTime,uGece,uAc;uniform vec3 uCam;in vec4 iA,iB,iC;out vec4 vC;
       void main(){float t=fract(iC.w+uTime*iB.w);vec3 p=iA.xyz+iB.xyz*(iB.w!=0.?t:0.);p=(modelMatrix*vec4(p,1.)).xyz;float g=uGuc;
       vec4 v=viewMatrix*vec4(p,1.);float D=max(-v.z,.1),r=iA.w,px=2.*r/(uPx*D),q=max(px,1.9);float e=min(1.,px*px/(q*q)*2.+.10);vC=vec4(iC.rgb*e*uAc*smoothstep(.0,.55,uGece)*g*(iB.w==0.?.85+.15*sin(uTime*7.+iC.w*99.):1.),1.);gl_Position=projectionMatrix*v;gl_PointSize=q;if(vC.r+vC.g+vC.b<.002)gl_Position=vec4(2.,2.,2.,1.);}`,
      fragmentShader: GL.temel + `layout(location=0) out vec4 oC;in vec4 vC;void main(){vec2 q=gl_PointCoord*2.-1.;if(dot(q,q)>1.)discard;oC=vC;}` });
    const s = katman(new THREE.Points(g, m), 0, 2); s.frustumCulled = false; return s;
  }
}

// ─────────────────────────────────────────────────────────────
//  SİMGE YAPILAR
// ─────────────────────────────────────────────────────────────
const YER = {}; // oyunun kullandığı noktalar
let OYNAR = {}; const CARP = []; // çarpma kapsülleri: [x,z,r,yAlt,yUst]
const TASR = [.62, .55, .44], KIREC = [.72, .66, .55], AKMER = [.80, .78, .72];
function minare(B, x, y, z, h, r = 1.7, ser = 2, renk = KIREC) {
  B.f = .8; const pr = [[r * 1.7, 0], [r * 1.7, h * .16], [r * 1.05, h * .21]]; const ust = h * .80; for (let i = 0; i < ser; i++) { const q = lerp(h * .44, h * .74, ser === 1 ? 1 : i / (ser - 1)), k = r * (1 - i * .09); pr.push([k, q - 2.2], [k * 1.35, q - 1.2], [k * 1.75, q - .3], [k * 1.85, q], [k * 1.85, q + 1.15], [k * 1.72, q + 1.15], [k * 1.72, q + .1], [k * .92, q + .1]); } pr.push([r * .80, ust], [r * 1.0, ust + .3], [r * 1.0, ust + .8]);
  B.torna(x, y, z, pr, 14, renk, MZ.TAS); B.torna(x, y + ust + .8, z, [[r * 1.05, 0], [r * .55, h * .10], [.06, h * .185]], 14, [.27, .30, .34], MZ.KURSUN); B.f = 0; B.alem(x, y + ust + h * .183, z, .8); CARP.push([...new V3(x, 0, z).applyMatrix4(B.M).toArray().filter((_, i) => i !== 1), r * 1.6, -99, new V3(0, y + h, 0).applyMatrix4(B.M).y]);
}
function cami(B, o) { // o: r kubbe yarıçapı, h gövde yüksekliği, min: [[x,z,h,şerefe]], yarim: yarım kubbe sayısı, avlu
  const { r, h, renk = KIREC, yarim = 4, tam = false } = o, W = r * 2.75; B.f = .75;
  B.kutu(0, -14, 0, W + 7, 15.2, W + 7, TASR); B.kutu(0, 1, 0, W, h * .52, W, renk, MZ.KEMER, 0); B.kutu(0, 1 + h * .52, 0, W * .80, h * .22, W * .80, renk, MZ.KEMER, 0);
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { B.torna(a * W * .40, h * .52, b * W * .40, [[r * .30, 0], [r * .30, r * .22]], 10, renk, MZ.TAS, { duz: true }); B.kubbe(a * W * .40, h * .52 + r * .22, b * W * .40, r * .31, .85, 16); B.torna(a * W * .30, h * .5, b * W * .30, [[r * .20, 0], [r * .20, r * .95], [0, r * 1.25]], 8, renk, MZ.TAS, { duz: true }); }
  const yk = h * .72; for (let i = 0; i < 4; i++) { if (yarim === 2 && i % 2) { const t = i * PI / 2; B.yer(0, 0, 0, t); B.kutu(0, h * .55, r * .98, r * 2.0, r * .95, r * .34, renk, MZ.KEMER, 0); B.geri(); continue; } const t = i * PI / 2, c = Math.cos(t), s = Math.sin(t); B.yer(c * r * .92, yk, s * r * .92, -t); B.torna(0, -r * .28, 0, [[r * .80, 0], [r * .80, r * .28]], 18, renk, MZ.KEMER); B.kubbe(0, 0, 0, r * .82, .80, 24); for (const q of [-1, 0, 1]) { B.kubbe(Math.cos(q * .95) * r * .86, -r * .42, Math.sin(q * .95) * r * .86, r * .34, .85, 14); } B.geri(); }
  B.torna(0, yk, 0, [[r * 1.10, 0], [r * 1.10, r * .22], [r * 1.02, r * .24], [r * 1.02, r * .52], [r * 1.06, r * .54]], 32, renk, MZ.KEMER, { duz: true }); for (let i = 0; i < 24; i++) { const t = i / 24 * TAU; B.yer(Math.cos(t) * r * 1.05, yk + r * .2, Math.sin(t) * r * 1.05, -t); B.kutu(0, 0, 0, r * .10, r * .36, r * .07, renk); B.geri(); }
  B.kubbe(0, yk + r * .54, 0, r * 1.02, o.basik || .80, 40); B.f = 0; B.alem(0, yk + r * .54 + r * 1.02 * (o.basik || .80) - .2, 0, r / 8);
  if (o.avlu) { B.f = .5; const L = W * .95, D = W * .72, z0 = W / 2 + D / 2; B.kutu(-L / 2, -10, z0, 1.2, 16.5, D, renk, MZ.KEMER, 0); B.kutu(L / 2, -10, z0, 1.2, 16.5, D, renk, MZ.KEMER, 0); B.kutu(0, -10, W / 2 + D, L, 16.5, 1.2, renk, MZ.KEMER, 0); B.kutu(0, -10, z0, L, 11, D, TASR); const k = Math.round(L / 6.4); for (let i = 0; i <= k; i++) { const x = lerp(-L / 2 + 3, L / 2 - 3, i / k); B.kubbe(x, 6.3, W / 2 + D - 3.2, 2.9, .7, 12); B.kubbe(x, 6.3, W / 2 + 3.2, 2.9, .7, 12); } const m = Math.round(D / 6.4); for (let i = 1; i < m; i++) { const z = lerp(W / 2 + 3, W / 2 + D - 3, i / m); B.kubbe(-L / 2 + 3.2, 6.3, z, 2.9, .7, 12); B.kubbe(L / 2 - 3.2, 6.3, z, 2.9, .7, 12); } B.torna(0, 1, z0, [[2.4, 0], [2.4, 4], [2.8, 4.2]], 6, AKMER, 0, { duz: true }); B.kubbe(0, 5.2, z0, 2.8, .6, 12); B.f = 0; }
  for (const q of o.min) minare(B, q[0], 0, q[1], q[2], q[4] || r * .125, q[3], renk);
  const v = new V3().applyMatrix4(B.M); CARP.push([v.x, v.z, W * .55, -99, v.y + yk + r * .5], [v.x, v.z, r * .8, -99, v.y + yk + r * 1.3]);
}
function kopru(B, T, L, P0, P1, o) { // asma köprü
  const dx = P1[0] - P0[0], dz = P1[1] - P0[1], S = Math.hypot(dx, dz), ux = dx / S, uz = dz / S, nx = -uz, nz = ux, { kule: H, gv, w, renk, egik } = o, Y = t => gv + 5 * (1 - (2 * t - 1) ** 2) * (t > 0 && t < 1 ? 1 : 0); const pt = (t, s, y) => [P0[0] + dx * t + nx * s, y, P0[1] + dz * t + nz * s];
  const yak = 250 / S; // tabliye
  const n = 90; for (let i = 0; i < n; i++) { const t0 = lerp(-yak, 1 + yak, i / n), t1 = lerp(-yak, 1 + yak, (i + 1) / n), y0 = Y(t0), y1 = Y(t1); B.f = 0; const q = (s0, h0, s1, h1, r, m, uv) => { const A = pt(t0, s0, y0 + h0), Bq = pt(t1, s0, y1 + h0), C = pt(t1, s1, y1 + h1), D = pt(t0, s1, y0 + h1); const e1 = new V3(...Bq).sub(new V3(...A)), e2 = new V3(...D).sub(new V3(...A)), N = e1.cross(e2).normalize().toArray(); const Lg = (t1 - t0) * S, l0 = t0 * S; if (uv) { B.tri(A, Bq, C, N, N, N, r, m, [s0, l0], [s0, l0 + Lg], [s1, l0 + Lg]); B.tri(A, C, D, N, N, N, r, m, [s0, l0], [s1, l0 + Lg], [s1, l0]); } else { B.tri(A, Bq, C, N, N, N, r, m, [l0, 0], [l0 + Lg, 0], [l0 + Lg, 3]); B.tri(A, C, D, N, N, N, r, m, [l0, 0], [l0 + Lg, 3], [l0, 3]); } };
    q(-w / 2, 0, w / 2, 0, [.1, .1, .1], MZ.YOL, true); q(w / 2, 0, w / 2 + 2, -.6, renk, MZ.CELIK); q(-w / 2 - 2, -.6, -w / 2, 0, renk, MZ.CELIK); q(w / 2 + 2, -.6, w / 2 - 3, -3, renk, MZ.CELIK); q(-w / 2 + 3, -3, -w / 2 - 2, -.6, renk, MZ.CELIK); q(w / 2 - 3, -3, -w / 2 + 3, -3, renk, MZ.CELIK); for (const s of [-w / 2 - .2, w / 2 + .2]) { q(s, .9, s + .12, 1.15, renk, MZ.CELIK); } }
  const kb = w / 2 + 1.2; for (const [t, sg] of [[0, -1], [1, 1]]) { const c = pt(t, 0, 0), r = Math.atan2(-dz, dx); B.yer(c[0], 0, c[2], r); for (const s of [-1, 1]) { B.f = .55; B.torna(0, -8, s * kb, [[4.6, 0], [4.6, 11]], 4, [.5, .48, .45], 0, { duz: true, a0: PI / 4, a1: TAU + PI / 4 }); const kp = [[3.9, 3], [3.2, H]]; B.torna(0, 0, s * kb, kp, 4, renk, MZ.CELIK, { duz: true, a0: PI / 4, a1: TAU + PI / 4 }); B.kutu(0, H, s * kb, 5.2, 1.8, 5.2, renk, MZ.CELIK); } for (const y of [gv - 9, gv + (H - gv) * .42, H - 5]) B.kutu(0, y, 0, 3.6, 4.6, kb * 2 - 3, renk, MZ.CELIK); B.f = 0; B.geri(); for (const s of [-1, 1]) { const q = pt(t, s * kb, 0); CARP.push([q[0], q[2], 4.5, -99, H]); L.ekle([q[0], H + 2.6, q[2]], [6, .5, .3], .7); } }
  const ky = t => { const m = gv + 5 + 5.5; return m + (H - m) * (2 * t - 1) ** 2; }; const ka = [.42, .42, .42]; for (const s of [-kb, kb]) { const N2 = 48; for (let i = 0; i < N2; i++) T.ekle(pt(i / N2, s, ky(i / N2)), pt((i + 1) / N2, s, ky((i + 1) / N2)), .34, ka, .5, i / N2); T.ekle(pt(0, s, H), pt(-yak * .92, s, Math.max(yuk(...pt(-yak * .92, s, 0).filter((_, i) => i !== 1)), gv)), .34, ka, .5, 0); T.ekle(pt(1, s, H), pt(1 + yak * .92, s, Math.max(yuk(...pt(1 + yak * .92, s, 0).filter((_, i) => i !== 1)), gv)), .34, ka, .5, 1);
    const as = o.aski; for (let i = 1; i < as; i++) { const t = i / as; if (egik) { const e = .5 / as; T.ekle(pt(t, s, ky(t)), pt(t - e, s, Y(t - e)), .075, ka, 1, t); T.ekle(pt(t, s, ky(t)), pt(t + e, s, Y(t + e)), .075, ka, 1, t); } else T.ekle(pt(t, s, ky(t)), pt(t, s, Y(t)), .085, ka, 1, t); } }
  for (const e of [0, 1]) for (let i = 1; i < 6; i++) { const t = e ? 1 + yak * i / 6 : -yak * i / 6, q = pt(t, 0, 0), h = yuk(q[0], q[2]); if (h < gv - 6) for (const s of [-w * .3, w * .3]) { const a = pt(t, s, 0); B.torna(a[0], h - 4, a[2], [[1.9, 0], [1.6, gv - h + 1]], 8, [.5, .48, .45]); } }
  for (let i = 0; i < 26; i++) { const t = (i + .5) / 26; for (const s of [-w / 2 - 1, w / 2 + 1]) L.ekle(pt(t, s, Y(t) + 6), [2.2, 1.5, .8], .32); }
  const say = o.arac; for (let i = 0; i < say; i++) { const yon = i % 2, s = (yon ? 1 : -1) * (2 + Math.floor(Math.random() * 3) * 3.4), a = pt(-yak, s, gv + 1.6), b = pt(1 + yak, s, gv + 1.6), h = (.022 + Math.random() * .010) * 1.0, r = Math.random(); L.ekle(yon ? b : a, [3, 2.7, 2.1], .55, { b: yon ? a : b, hiz: h, t: r }); L.ekle(yon ? b : a, [2.6, .12, .06], .42, { b: yon ? a : b, hiz: h, t: r - 4.4 / (S * (1 + 2 * yak)) }); }
  o.sonuc = { pt, Y, S, yak, kb, r: Math.atan2(-dz, dx) }; return o;
}

// Semt camileri: haritadaki 900'den fazla cami, gerçek yerinde; sade model, hepsi kıbleye döner
const KIBLE = -2.42;
function camilerKur() {
  const c = VERI.al('cami').slice(), u = new Uint16Array(c.buffer), n = VERI.n[2], B = new Yapici(), P = [.58, .53, .44]; B.f = .55;
  B.kutu(0, -7, 0, 14.6, 8, 14.6, TASR); B.kutu(0, 1, 0, 13, 7.4, 13, P, MZ.KEMER, 0); B.kutu(0, 8.4, 0, 10.6, 2.6, 10.6, P, MZ.PENCERE, 0); B.torna(0, 11, 0, [[5.1, 0], [5.1, 1.7]], 12, P, MZ.KEMER); B.torna(0, 12.7, 0, [[5.2, 0], [4.9, 1.7], [3.7, 3.3], [1.9, 4.2], [0, 4.5]], 12, [.30, .33, .37], MZ.KURSUN, { yum: true }); B.kutu(0, 1, 8.6, 13, 4.6, 4.2, P, MZ.KEMER, MZ.KURSUN);
  B.torna(7.2, 0, 5.6, [[1.5, 0], [1.5, 6], [.92, 7.6], [.88, 22], [1.5, 22.9], [1.5, 24], [.74, 24], [.7, 29]], 7, P, MZ.TAS); B.torna(7.2, 29, 5.6, [[.95, 0], [.06, 6.8]], 7, [.27, .30, .34], MZ.KURSUN); B.f = 0;
  const g0 = B.geo(), D = new Map(); const tam = [];
  for (let i = 0; i < n; i++) { const x = G.x0 + u[i], z = G.z0 + u[i + n], r = u[i + 2 * n] / 100; if (!bosMu(x, z, 6)) continue; if (r > 4.6 && kiyi(x, z) < 620 && tam.length < (kaliteNo > 1 ? 90 : 40)) { tam.push([x, z, r]); continue; } const k = Math.floor(x / 1500) * 100 + Math.floor(z / 1500); let l = D.get(k); if (!l) D.set(k, l = []); l.push(x, yuk(x, z) + .3, z, r / 4.6); const y = yuk(x, z); engelYaz(x, z, r * 1.4, y + r * 4); CARP.push([x, z, r * 1.2, -99, y + r * 3.4]); }
  for (const l of D.values()) { const g = new THREE.InstancedBufferGeometry(); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(l), 4)); g.instanceCount = l.length / 4; let a = 1e9, b = -1e9, e = 1e9, f = -1e9; for (let i = 0; i < l.length; i += 4) { a = Math.min(a, l[i]); b = Math.max(b, l[i]); e = Math.min(e, l[i + 2]); f = Math.max(f, l[i + 2]); } g.boundingSphere = new THREE.Sphere(new V3((a + b) / 2, 90, (e + f) / 2), Math.hypot(b - a, f - e) / 2 + 160); SAHNE.add(katman(new THREE.Mesh(g, yapiMalzemesi(1)), 0, 1, 2)); }
  return tam;
}
// Haritada yüksekliği yazan 40 metreden yüksek binalar: gerçek yerinde, gerçek boyunda cam kuleler
function gokdelenler(B, T, L, gr, CR) {
  const V = binaCoz(); for (let i = 0; i < V.n; i++) { const k = V.kat[i]; if (k < 128) continue; const hm = (k - 128) * 2.5, h = hm * .78; if (Math.round(hm / 3.1) <= 17) continue;
    const x = V.x[i], z = V.z[i]; if (!bosMu(x, z, 0)) continue; const sd = gr(), c = CR[Math.floor(sd * 4.99)], m = sd < .72 || h > 120 ? MZ.CAM : MZ.PENCERE, rk = m === MZ.CAM ? c : AKMER.map(v => v * (.8 + sd * .2)), np = V.ilk[i + 1] - V.ilk[i], y = yuk(x, z); let en = null;
    for (let p = V.ilk[i]; p < V.ilk[i + 1]; p++) { const E = eksenBul(V.k, V.po[p], V.pn[p]).slice(), w = E[4] / 4, d = E[5] / 4, co = Math.cos(V.aci[i]), si = Math.sin(V.aci[i]), px = x + (E[0] * co - E[1] * si) / 4, pz = z + (E[0] * si + E[1] * co) / 4, r = -(V.aci[i] + Math.atan2(E[3], E[2])), kis = np > 1 && p > V.ilk[i] ? .99 : 1; if (w < 3 || d < 2) continue; if (!en || w * d > en) en = w * d;
      B.yer(px, y - 6, pz, r); B.kutu(0, 0, 0, w, (h + 6) * kis, d, rk, m, 0); if (p === V.ilk[i]) { if (w > 9 && d > 7) B.kutu(0, h + 6, 0, w * .55, 3.4, d * .55, rk, 0); if (h > 125) T.ekle(new V3(0, h + 8, 0).applyMatrix4(B.M).toArray(), new V3(0, h * 1.13 + 8, 0).applyMatrix4(B.M).toArray(), .35, [.6, .6, .6]); if (h > 80) L.ekle([px, y + h + 5, pz], [6, .3, .2], .8); } B.geri(); CARP.push([px, pz, Math.max(w, d) * .5, -99, y + h]); engelYaz(px, pz, Math.max(w, d) * .5, y + h); } }
}
// Kıyıdan ve havadan görünen öteki yapılar
function ekYapilar(B, L, kon) {
  let q; const mz = (ad, la, lo, bos, r, h, o) => { q = kon(ad, la, lo, bos); B.yer(q.x, q.y + 1, q.z, o.don ?? KIBLE); cami(B, { r, h, ...o }); B.geri(); }, iki = (a, b, h, s = 2) => [[-a, b, h, s], [a, b, h, s]];
  mz('mihrimah', 41.02682, 29.01597, 26, 6.6, 18, { yarim: 4, min: iki(10.5, 9, 42, 1) }); mz('yenivalide', 41.02478, 29.01506, 34, 7.4, 19, { avlu: true, don: -2.37, min: iki(12, 11, 46) }); mz('semsi', 41.02594, 29.01130, 12, 3.4, 9, { yarim: 2, min: [[5, 5, 21, 1, .8]] });
  mz('rustem', 41.01767, 28.96872, 17, 6, 17, { yarim: 2, min: [[9.4, 8, 42, 1]] }); mz('beyazit', 41.01028, 28.96530, 40, 9.4, 21, { yarim: 2, avlu: true, don: -2.45, min: iki(20, 13, 52, 1) }); mz('nuruosmaniye', 41.01034, 28.97039, 27, 8.6, 23, { yarim: 2, don: -2.34, min: iki(12, 11, 50) }); mz('sehzade', 41.01388, 28.95709, 38, 8.6, 21, { avlu: true, don: -2.41, min: iki(12.5, 12, 52) });
  mz('kilicali', 41.02642, 28.98097, 20, 6, 17, { yarim: 2, don: -2.29, min: [[9.5, 9, 40, 1]] }); mz('nusretiye', 41.02740, 28.98313, 20, 5.6, 19, { yarim: 2, renk: AKMER, min: iki(9, 9, 46, 2) }); mz('taksim', 41.03695, 28.98402, 24, 6.8, 20, { yarim: 2, don: -2.42, renk: AKMER, min: iki(11, 10, 48, 1) }); mz('selimiyecamii', 41.00965, 29.01637, 22, 6.2, 20, { yarim: 2, min: iki(10, 9, 46, 1) }); mz('eyup', 41.04801, 28.93372, 30, 7.2, 18, { avlu: true, don: -2.57, renk: AKMER, min: iki(11, 10, 46) }); mz('hamidiye', 41.04941, 29.00998, 16, 4.6, 16, { yarim: 2, renk: AKMER, min: [[7, 6, 34, 1]] });
  const ku = (x, y, z, w, h, d, c, m = MZ.PENCERE) => { B.kutu(x, y, z, w, h, d, c, m, 0); }, kursun = (x, y, z, w, d, h) => B.kirma(x, y, z, w, d, h, [.30, .33, .37], MZ.KURSUN, .5), kiremit = (x, y, z, w, d, h) => B.kirma(x, y, z, w, d, h);
  const yer = (ad, x, z, r, bos, o = {}) => { const y = yuk(x, z); for (const b of bos) BOSLUK.push([x + Math.cos(r) * b[0] + Math.sin(r) * b[1], z - Math.sin(r) * b[0] + Math.cos(r) * b[1], b[2]]); YER[ad] = { x, y, z }; B.yer(x, y - .5, z, r); B.f = o.f ?? .6; return y; }, bit = () => { B.f = 0; B.geri(); };
  // Selimiye Kışlası: dört kanat, dört köşe kulesi
  yer('selimiye', 616, 892, -.51, [[0, 0, 62], [-52, -34, 34], [52, -34, 34], [-52, 34, 34], [52, 34, 34]]); { const c = [.70, .60, .44]; for (const s of [-1, 1]) { ku(0, -9, s * 51, 152, 27, 15, c); kiremit(0, 18, s * 51, 152, 15, 4); ku(s * 72, -9, 0, 15, 27, 110, c); kiremit(s * 72, 18, 0, 15, 110, 4); for (const t of [-1, 1]) { ku(s * 73, -9, t * 52, 13, 47, 13, c); B.torna(s * 73, 38, t * 52, [[7, 0], [6, 2], [3.4, 3], [3.2, 7], [.1, 15]], 8, [.30, .33, .37], MZ.KURSUN, { duz: true }); } } } bit();
  // Kuleli: kıyıda uzun cephe, iki sivri kule
  yer('kuleli', 2607, -2570, .16, [[0, 0, 44], [-34, 0, 34], [34, 0, 34]]); { const c = AKMER; for (const s of [-1, 1]) { ku(0, -7, s * 29, 88, 22, 13, c); kiremit(0, 15, s * 29, 88, 13, 3.4); ku(s * 39, -7, 0, 13, 22, 52, c); kiremit(s * 39, 15, 0, 13, 52, 3.4); ku(-43, -7, s * 30, 9.5, 38, 9.5, c); B.torna(-43, 31, s * 30, [[5.8, 0], [4.6, 3], [.1, 17]], 8, [.24, .27, .31], MZ.KURSUN, { duz: true }); } } bit();
  // Beşiktaş stadı ve Kadıköy stadı: çanak ve saçak
  for (const [ad, x, z, r, w, d, c] of [['besiktas', -503, -1262, -.87, 128, 100, [.62, .63, .65]], ['kadikoystat', 1707, 2303, -1.13, 124, 100, [.10, .14, .34]]]) { yer(ad, x, z, r, [[0, 0, 56], [-34, 0, 44], [34, 0, 44]], { f: .4 }); const n = 40; for (let i = 0; i < n; i++) { const t0 = i / n * TAU, t1 = (i + 1) / n * TAU, p = (t, a, b, y) => { const u = Math.cos(t), v = Math.sin(t), k = Math.pow(Math.pow(Math.abs(u), 3.4) + Math.pow(Math.abs(v), 3.4), -1 / 3.4); return [u * k * a, y, v * k * b]; }, h = ad === 'besiktas' ? 24 : 27; const a = w / 2, b = d / 2; B.dort(p(t1, a, b, -8), p(t0, a, b, -8), p(t0, a, b, h), p(t1, a, b, h), c, i % 2 ? MZ.CAM : MZ.CELIK); B.dort(p(t0, a + 1, b + 1, h), p(t0, a * .66, b * .60, h + 3), p(t1, a * .66, b * .60, h + 3), p(t1, a + 1, b + 1, h), [.80, .81, .83], MZ.CELIK); B.dort(p(t0, a * .92, b * .92, h - 4), p(t1, a * .92, b * .92, h - 4), p(t1, a * .56, b * .50, 1), p(t0, a * .56, b * .50, 1), ad === 'besiktas' ? (i % 3 ? [.05, .05, .055] : [.7, .7, .7]) : (i % 3 ? [.03, .06, .22] : [.75, .62, .06]), MZ.BOYA); } B.kutu(0, -4, 0, w * .56, 5.2, d * .50, [.05, .16, .035], MZ.BOYA); bit(); }
  // Bozdoğan Kemeri: iki katlı su kemeri
  { const a = LL(41.0181, 28.9530), b = LL(41.0142, 28.9574), S = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(S / 7.2), r = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); let ust = 0; for (let i = 0; i <= n; i++) ust = Math.max(ust, yuk(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n))); ust = Math.max(ust + 5, yuk((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) + 23); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t), y = yuk(x, z); BOSLUK.push([x, z, 8]); B.yer(x, y - 2, z, r); B.f = .7; B.kutu(0, 0, 0, S / n, ust - y + 2, 5, [.56, .47, .36], MZ.KEMER, 0); bit(); } YER.bozdogan = { x: (a[0] + b[0]) / 2, y: ust - 18, z: (a[1] + b[1]) / 2 }; }
  // Kapalıçarşı: yüzlerce küçük kubbe
  yer('kapalicarsi', -1886, 712, -2.4, [[0, 0, 40], [-34, 0, 32], [34, 0, 32]], { f: .3 }); ku(0, -6, 0, 104, 13, 72, [.60, .50, .38], 0); for (let i = 0; i < 13; i++) for (let j = 0; j < 9; j++) B.kubbe(-48 + i * 8, 7, -32 + j * 8, 3.2, .62, 8, MZ.KURSUN, (i * 7 + j * 3) % 5 ? [.38, .20, .13] : [.30, .33, .37]); bit();
  // Mısır Çarşısı
  yer('misir', -1700, 318, -.58, [[-20, 14, 26], [20, 14, 26], [30, -10, 24]], { f: .5 }); for (const [x, z, w, d] of [[0, 27, 88, 15], [37, -8, 15, 56]]) { ku(x, -4, z, w, 12, d, [.66, .54, .40]); const n = Math.round(Math.max(w, d) / 7); for (let i = 0; i < n; i++) B.kubbe(w > d ? x - w / 2 + (i + .5) * w / n : x, 8, w > d ? z : z - d / 2 + (i + .5) * d / n, 3, .7, 10); } bit();
  // Beyazıt Kulesi
  { const [x, z] = LL(41.0128, 28.96493); yer('beyazitkulesi', x, z, 0, [[0, 0, 13]], { f: .9 }); B.torna(0, -6, 0, [[7, 0], [6.6, 9], [4.2, 11], [3.5, 52], [6, 55], [6.2, 61], [4.6, 61.5], [4.5, 67], [3.4, 67.4], [3.3, 72], [2.2, 72.4], [2.1, 76], [.2, 80]], 20, AKMER, MZ.TAS); bit(); CARP.push([x, z, 7, -99, yuk(x, z) + 78]); }
  // Aya İrini
  yer('ayairini', -1200, 772, -2.29 + PI / 2, [[0, 0, 30]], { f: .5 }); { const c = [.63, .44, .34]; ku(0, -4, 0, 52, 17, 26, c, MZ.KEMER); kursun(0, 13, 0, 52, 26, 5); B.torna(9, 12, 0, [[9.4, 0], [9.4, 7]], 24, c, MZ.KEMER); B.kubbe(9, 19, 0, 9.4, .5, 28); } bit();
  // Galatasaray Üniversitesi, Atatürk Kültür Merkezi, Fener Rum Lisesi, Sirkeci Garı, İstanbul Modern
  yer('gsu', 872, -1733, .45, [[0, 0, 18]]); ku(0, -6, 0, 50, 20, 14, AKMER); kursun(0, 14, 0, 50, 14, 3); ku(0, 0, 0, 14, 17, 18, AKMER); bit();
  yer('akm', -823, -1065, -.26, [[-16, 0, 26], [16, 0, 26]], { f: .2 }); ku(0, -8, 0, 72, 32, 40, [.40, .42, .45], MZ.CAM); B.torna(-6, 8, 0, [[12, -8], [12, 6], [9, 13], [0, 16]], 24, [.55, .05, .035], MZ.CELIK, { yum: true }); bit();
  yer('fenerlisesi', -2844, -558, -.93, [[0, 0, 24]], { f: .7 }); { const c = [.50, .115, .075]; ku(0, -6, 0, 44, 30, 17, c); kursun(0, 24, 0, 44, 17, 4); ku(0, -6, 6, 14, 42, 12, c); B.torna(0, 36, 6, [[5.4, 0], [5.4, 6], [5.6, 6.4]], 16, c, MZ.PENCERE); B.kubbe(0, 42.4, 6, 5.6, .85, 20); for (const s of [-1, 1]) { ku(s * 20, 20, 0, 6, 12, 8, c); B.torna(s * 20, 32, 0, [[4, 0], [.1, 5]], 6, [.3, .33, .37], MZ.KURSUN); } } bit();
  yer('sirkeci', -1407, 402, .02, [[-18, 0, 17], [18, 0, 17]]); { const c = [.66, .36, .27]; ku(0, -3, 0, 60, 13, 13, c, MZ.KEMER); kursun(0, 10, 0, 60, 13, 3); ku(0, -3, 0, 15, 18, 16, c, MZ.KEMER); B.kubbe(0, 15, 0, 7, .6, 16); for (const s of [-1, 1]) { ku(s * 10, -3, 5, 5, 22, 5, c); B.torna(s * 10, 19, 5, [[3, 0], [.1, 6]], 4, [.3, .33, .37], MZ.KURSUN); } } bit();
  yer('modern', -1105, -335, -2.59 + PI, [[-18, 0, 18], [18, 0, 18]], { f: .2 }); ku(0, -5, 0, 66, 17, 25, [.55, .58, .60], MZ.CAM); bit();
  // Küçüksu Kasrı, Hıdiv Kasrı
  yer('kucuksu', 3156, -3944, .35, [[0, 0, 17]], { f: .9 }); ku(0, -4, 0, 17, 15, 13, AKMER); B.kutu(0, 11, 0, 18, .8, 14, AKMER); kursun(0, 11.8, 0, 16, 12, 1.6); ku(-9.5, -4, 0, 4, 9, 7, AKMER); bit();
  yer('hidiv', 3624, -5779, .36, [[0, 0, 26]], { f: .7 }); ku(0, -5, 0, 30, 15, 22, [.76, .70, .56]); kiremit(0, 10, 0, 30, 22, 4); ku(9, -5, 7, 7, 31, 7, [.76, .70, .56]); B.kirma(9, 26, 7, 7, 7, 3, [.3, .33, .37], MZ.KURSUN, 1.2); bit();
}
function yapilarKur() {
  const B = new Yapici(), T = new Teller(), L = new Isiklar(); const kon = (ad, lat, lon, r, o = {}) => { const [x, z] = LL(lat, lon), X = x + (o.dx || 0), Z = z + (o.dz || 0); BOSLUK.push([X, Z, r]); const y = o.y ?? yuk(X, Z); return YER[ad] = { x: X, y, z: Z }; };
  let q;
  // KIZ KULESİ
  q = kon('kiz', 41.02109, 29.00414, 30, { y: 0 }); B.yer(q.x, 0, q.z, .5, 1.45); B.f = .25; B.torna(0, -7, 0, [[19, 0], [17, 8.4], [0, 8.4]], 14, [.40, .37, .32], 0, { duz: true }); B.f = 1; B.kutu(-1, 1.4, 0, 21, 6.2, 13, AKMER, MZ.PENCERE, 0); B.kirma(-1, 7.6, 0, 21, 13, 2.6); B.kutu(9, 1.4, 4, 6, 4, 6, AKMER, MZ.PENCERE, 0); B.kirma(9, 5.4, 4, 6, 6, 1.8); B.kutu(4, 1.4, 0, 8.4, 14.6, 8.4, AKMER, MZ.PENCERE, 0); B.kutu(4, 16, 0, 9.8, .7, 9.8, TASR); for (const s of [[1, 0], [-1, 0], [0, 1], [0, -1]]) B.kutu(4 + s[0] * 4.7, 16.7, s[1] * 4.7, s[0] ? .3 : 9.6, 1, s[0] ? 9.6 : .3, AKMER); B.torna(4, 16.7, 0, [[3, 0], [3, 4.6], [3.5, 4.8]], 8, AKMER, MZ.KEMER, { duz: true }); B.f = .3; B.torna(4, 21.5, 0, [[3.7, 0], [3.3, 1.4], [2, 2.5], [1.2, 3.1], [1.2, 4.1], [1.4, 4.2], [.9, 5], [.1, 6.6]], 16, [.26, .29, .33], MZ.KURSUN, { yum: true }); T.ekle(new V3(4, 28, 0).applyMatrix4(B.M).toArray(), new V3(4, 37, 0).applyMatrix4(B.M).toArray(), .1, [.8, .8, .8]); B.f = 0; const byr = [new V3(4, 33.6, 0), new V3(4, 36.6, 0), new V3(8.2, 36.4, .8), new V3(8.2, 33.5, .8)].map(v => v.toArray()); B.dort(...byr, [.75, .02, .03], MZ.BOYA); B.geri(); CARP.push([q.x + 5, q.z - 2, 10, -99, 40], [q.x, q.z, 25, -99, 13]);
  // GALATA KULESİ
  q = kon('galata', 41.02563, 28.97421, 20); B.yer(q.x, q.y, q.z, 0, 1.12); B.f = .9; B.torna(0, -10, 0, [[9.4, 0], [8.9, 12], [8.4, 14], [8.2, 47]], 32, [.60, .51, .39], MZ.TAS); B.torna(0, 37, 0, [[8.9, 0], [9.2, .6], [8.6, 1], [8.6, 7.4], [9.4, 8], [9.4, 9.3], [9.1, 9.3], [9.1, 8.3], [7.3, 8.3], [7.3, 13]], 32, [.62, .53, .41], MZ.KEMER); for (let i = 0; i < 14; i++) { const t = i / 14 * TAU; B.yer(Math.cos(t) * 8.45, 40, Math.sin(t) * 8.45, -t + PI / 2); B.f = 0; B.kutu(0, 0, 0, 1.6, 3.6, .5, [1, .62, .25], MZ.ISIK); B.geri(); } B.f = .9; B.torna(0, 50, 0, [[8.2, 0], [7.9, .7], [.25, 17.5]], 32, [.22, .255, .30], MZ.KURSUN); B.f = 0; B.alem(0, 67, 0, 1.3); B.geri(); CARP.push([q.x, q.z, 11, -99, q.y + 60], [q.x, q.z, 4, -99, q.y + 76]);
  // TARİHİ YARIMADA
  q = kon('sultanahmet', 41.00538, 28.97665, 66); B.yer(q.x, q.y + 1, q.z, -2.33); cami(B, { r: 13.5, h: 26, avlu: true, renk: [.66, .64, .60], min: [[-22, -20, 66, 3], [22, -20, 66, 3], [-22, 20, 66, 3], [22, 20, 66, 3], [-20, 47, 54, 2], [20, 47, 54, 2]] }); const smM = B.M.clone(); B.geri();
  q = kon('ayasofya', 41.00851, 28.97996, 60); B.yer(q.x, q.y + 1, q.z, -2.16); { const P = [.58, .45, .37]; cami(B, { r: 16.5, h: 27, yarim: 2, basik: .62, renk: P, min: [[-31, -29, 62, 1, 2.3], [31, -29, 62, 1, 2.3], [-31, 29, 58, 1, 2.9], [31, 29, 60, 1, 2.3]] }); B.f = .7; for (const a of [-1, 1]) for (const b of [-1, 1]) { B.kutu(a * 26, 0, b * 11, 11, 29, 6.5, P, MZ.TAS); B.kirma(a * 26, 29, b * 11, 11, 6.5, 2, [.3, .33, .37], MZ.KURSUN, .3); } B.kutu(0, 0, 34, 54, 11, 12, P, MZ.KEMER, 0); B.f = 0; } B.geri();
  q = kon('suleymaniye', 41.01624, 28.96382, 62); B.yer(q.x, q.y + 1, q.z, -2.41); cami(B, { r: 14.5, h: 28, yarim: 2, avlu: true, min: [[-21, 22, 76, 3], [21, 22, 76, 3], [-20, 48, 60, 2], [20, 48, 60, 2]] }); const suM = B.M.clone(); B.geri();
  q = kon('yenicami', 41.01695, 28.97208, 42); B.yer(q.x, q.y + 1, q.z, -2.42); cami(B, { r: 9, h: 21, avlu: true, min: [[-14, 14, 52, 3], [14, 14, 52, 3]] }); B.geri();
  q = kon('fatih', 41.01975, 28.94976, 52); B.yer(q.x, q.y + 1, q.z, -2.49); cami(B, { r: 12.5, h: 24, avlu: true, min: [[-19, 19, 62, 2], [19, 19, 62, 2]] }); B.geri();
  q = kon('yavuz', 41.02661, 28.9513, 42); B.yer(q.x, q.y + 1, q.z, -2.43); cami(B, { r: 11, h: 19, yarim: 2, min: [[-16, 16, 46, 1], [16, 16, 46, 1]] }); B.geri();
  // TOPKAPI SARAYI
  q = kon('topkapi', 41.0122, 28.9837, 92); B.yer(q.x, q.y, q.z, 1.01); B.f = .45; for (const k of [[-46, -30, 40, 12], [-40, 14, 14, 52], [30, -34, 46, 14], [44, 10, 14, 60], [0, 40, 58, 14], [-8, -8, 26, 18], [14, 12, 16, 12], [-60, 34, 18, 18]]) { B.kutu(k[0], -8, k[1], k[2], 16.5, k[3], KIREC, MZ.PENCERE, 0); B.kirma(k[0], 8.5, k[1], k[2], k[3], 3.2, [.28, .31, .35], MZ.KURSUN, 1.2); } for (let i = 0; i < 9; i++) { B.torna(-52 + i * 9, 8, -44, [[1.1, 0], [1.1, 5], [1.5, 5.2], [.8, 6.5]], 8, KIREC); B.kubbe(-48 + i * 9, 8, -38, 3.6, .8, 12); } B.kutu(-18, 0, -22, 8, 30, 8, KIREC, MZ.KEMER, 0); B.torna(-18, 30, -22, [[4.6, 0], [4.4, 1], [2.8, 6], [.1, 17]], 8, [.27, .30, .34], MZ.KURSUN, { duz: true }); B.f = 0; B.alem(-18, 47, -22, 1); B.geri(); for (let i = 0; i < 26; i++) { const t = -.9 + i * .1, R = 175, x = q.x + Math.cos(t) * R, z = q.z + Math.sin(t) * R * 1.05; if (kiyi(x, z) > 10) { const y = yuk(x, z); B.yer(x, y - 5, z, -t); B.f = .2; B.kutu(0, 0, 0, 2.4, 13, 19, [.46, .40, .32]); for (let k = -4; k <= 4; k++) B.kutu(.8, 13, k * 2.1, .8, 1.3, 1.1, [.46, .40, .32]); if (i % 4 === 0) B.kutu(0, 0, 0, 7, 17, 7, [.48, .42, .33]); B.f = 0; B.geri(); } }
  // ORTAKÖY CAMİİ
  q = kon('ortakoy', 41.04729, 29.02679, 28); { const yy = kiyiYon(q.x, q.z), d = kiyi(q.x, q.z); q.x -= Math.cos(yy) * (d - 13); q.z -= Math.sin(yy) * (d - 13); BOSLUK.push([q.x, q.z, 30]); B.yer(q.x, 1.2, q.z, KIBLE, 1.05); B.f = .9; B.kutu(0, -8, 0, 27, 9, 27, TASR); B.kutu(0, 1, 0, 17, 17, 17, AKMER, MZ.KEMER, 0); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.torna(a * 8.2, 1, b * 8.2, [[1.5, 0], [1.5, 20], [1.8, 20.4], [.9, 23], [0, 25]], 10, AKMER); B.kutu(0, 1, -14, 26, 10, 12, AKMER, MZ.PENCERE, 0); B.torna(0, 18, 0, [[8.9, 0], [8.9, 1.2], [8, 1.3], [8, 4.4], [8.4, 4.8]], 24, AKMER, MZ.KEMER, { duz: true }); B.kubbe(0, 22.6, 0, 8.3, .82, 32); B.f = 0; B.alem(0, 29.3, 0, 1.1); minare(B, -10.5, 1, -10, 42, 1.15, 1, AKMER); minare(B, 10.5, 1, -10, 42, 1.15, 1, AKMER); B.geri(); CARP.push([q.x, q.z, 14, -99, 26]); }
  // DOLMABAHÇE
  { const a = LL(41.03815, 28.9982), b = LL(41.04015, 29.0034), L0 = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); let x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; const yy = kiyiYon(x, z), d = kiyi(x, z); x -= Math.cos(yy) * (d - 34); z -= Math.sin(yy) * (d - 34); for (let i = -4; i <= 4; i++) BOSLUK.push([x + Math.cos(r) * i * 30, z - Math.sin(r) * i * 30, 32]); YER.dolmabahce = { x, y: 3, z }; B.yer(x, 1.6, z, r); B.f = .9; B.kutu(0, -6, 0, L0 + 18, 7, 46, TASR); const Pl = (cx, w, h, d2) => { B.kutu(cx, 1, 0, w, h, d2, AKMER, MZ.PENCERE, 0); B.kutu(cx, 1 + h, 0, w + 1.2, 1, d2 + 1.2, AKMER); B.kirma(cx, 2 + h, 0, w - 2, d2 - 2, 2.4, [.30, .33, .36], MZ.KURSUN, .2); }; Pl(0, 46, 22, 34); Pl(-L0 * .30, L0 * .30, 14, 20); Pl(L0 * .30, L0 * .30, 14, 20); Pl(-L0 * .48, 22, 16, 27); Pl(L0 * .48, 22, 16, 27); for (const s of [-1, 1]) for (let i = -4; i <= 4; i++) B.torna(i * 4.6, 1, s * 18, [[.8, 0], [.62, 15], [1, 16]], 8, AKMER); B.kutu(0, 17, 0, 42, 2.4, 38, AKMER); B.kubbe(0, 25, 0, 11, .45, 24); B.torna(-L0 * .64, 1, 0, [[4, 0], [4, 8], [3, 8.4], [3, 15], [2.4, 15.4], [2.4, 22], [2.7, 22.4], [0, 26]], 4, AKMER, MZ.PENCERE, { duz: true, a0: PI / 4, a1: TAU + PI / 4 }); B.f = 0; B.geri(); CARP.push([x, z, 24, -99, 28]); q = { x: x - Math.cos(r) * (L0 * .64 + 46), z: z + Math.sin(r) * (L0 * .64 + 46) }; BOSLUK.push([q.x, q.z, 26]); B.yer(q.x, yuk(q.x, q.z), q.z, r); cami(B, { r: 6.6, h: 17, yarim: 2, renk: AKMER, min: [[-10, -9, 40, 1], [10, -9, 40, 1]] }); B.geri(); }
  // BEYLERBEYİ + ÇIRAĞAN
  for (const [la, lo, w] of [[41.04272, 29.04004, 62], [41.04347, 29.01531, 90]]) { let [x, z] = LL(la, lo); const yy = kiyiYon(x, z), d = kiyi(x, z); x -= Math.cos(yy) * (d - 26); z -= Math.sin(yy) * (d - 26); for (let i = -2; i <= 2; i++) BOSLUK.push([x - Math.sin(yy) * i * w / 5, z + Math.cos(yy) * i * w / 5, 26]); B.yer(x, 1.6, z, PI / 2 - yy); B.f = .85; B.kutu(0, -6, 0, w + 8, 7, 34, TASR); B.kutu(0, 1, 0, w, 14, 22, AKMER, MZ.PENCERE, 0); B.kutu(0, 1, 0, w * .4, 17, 26, AKMER, MZ.PENCERE, 0); B.kutu(0, 15, 0, w + 1.4, .9, 23.4, AKMER); B.kirma(0, 18, 0, w * .4, 25, 2.6, [.3, .33, .36], MZ.KURSUN, .4); B.kirma(0, 15.9, 0, w - 3, 19, 2, [.3, .33, .36], MZ.KURSUN, .2); B.f = 0; B.geri(); }
  // RUMELİ HİSARI
  { const [cx, cz] = LL(41.08492, 29.0562); let x = cx, z = cz; const yy = kiyiYon(x, z), d = kiyi(x, z); x -= Math.cos(yy) * (d - 72); z -= Math.sin(yy) * (d - 72); YER.hisar = { x, y: yuk(x, z), z }; const HR = [.50, .45, .37]; const pt = (u, v) => [x + Math.cos(yy) * u - Math.sin(yy) * v, z + Math.sin(yy) * u + Math.cos(yy) * v]; for (const a of [[0, 0, 62], [40, -60, 40], [40, 60, 40], [70, 0, 40], [0, 70, 34], [0, -70, 34]]) BOSLUK.push([...pt(a[0], a[1]), a[2]]);
    const kl = (u, v, r, h) => { const p = pt(u, v), y = yuk(...p); B.yer(p[0], y - 6, p[1]); B.f = .8; B.torna(0, 0, 0, [[r * 1.06, 0], [r, 8], [r * .98, h], [r * .84, h], [r * .84, h - 1.6], [r * .66, h - 1.6], [r * .64, h + 6], [r * .5, h + 6]], 20, HR); B.torna(0, h + 6, 0, [[r * .7, 0], [.1, r * .75]], 20, [.27, .29, .32], MZ.KURSUN); const n = Math.round(r * 1.5); for (let i = 0; i < n; i++) { const t = i / n * TAU; B.yer(Math.cos(t) * r * .92, h, Math.sin(t) * r * .92, -t); B.kutu(0, 0, 0, r * .14, 1.7, 1.7, HR); B.geri(); } B.f = 0; B.geri(); CARP.push([p[0], p[1], r + 1, -99, y + h]); return p; };
    const K = [[-44, 2, 12.5, 28], [56, -62, 13, 33], [50, 66, 13, 31], [-40, -46, 5, 17], [-38, 50, 5, 17], [6, -60, 5, 16], [8, 66, 5, 16], [70, 2, 6, 18], [-54, 24, 4, 12]]; K.forEach(k => kl(...k)); const dv = (a, b) => { const A = pt(a[0], a[1]), C = pt(b[0], b[1]), L1 = Math.hypot(A[0] - C[0], A[1] - C[1]), n = Math.ceil(L1 / 6); for (let i = 0; i < n; i++) { const t = (i + .5) / n, X = lerp(A[0], C[0], t), Z = lerp(A[1], C[1], t), y = yuk(X, Z); B.yer(X, y - 6, Z, Math.atan2(-(C[1] - A[1]), C[0] - A[0])); B.f = .6; B.kutu(0, 0, 0, L1 / n + .3, 16.5, 3.2, HR); B.kutu(-1.6, 16.5, .9, 1.7, 1.5, .8, HR); B.kutu(1.6, 16.5, .9, 1.7, 1.5, .8, HR); B.f = 0; B.geri(); } };
    dv(K[0], K[3]); dv(K[3], K[5]); dv(K[5], K[1]); dv(K[1], K[7]); dv(K[7], K[2]); dv(K[2], K[6]); dv(K[6], K[4]); dv(K[4], K[0]);
    // ANADOLU HİSARI
    let [ax, az] = LL(41.0821, 29.06703); const y2 = kiyiYon(ax, az), d2 = kiyi(ax, az); ax -= Math.cos(y2) * (d2 - 26); az -= Math.sin(y2) * (d2 - 26); BOSLUK.push([ax, az, 34]); YER.anadoluhisari = { x: ax, y: 4, z: az }; B.yer(ax, yuk(ax, az) - 4, az, .4); B.f = .8; B.kutu(4, 0, 0, 13, 30, 13, HR); for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) { B.kutu(4 + i * 3, 30, s * 6, 1.6, 1.6, .9, HR); B.kutu(4 + s * 6, 30, i * 3, .9, 1.6, 1.6, HR); } for (const c of [[-16, -14], [-16, 14], [20, -14], [20, 15]]) B.torna(c[0], 0, c[1], [[4.4, 0], [4.1, 17], [3.4, 17], [3.4, 16]], 14, HR); B.kutu(2, 0, -14, 36, 13, 2.4, HR); B.kutu(2, 0, 14, 36, 13, 2.4, HR); B.kutu(-16, 0, 0, 2.4, 13, 28, HR); B.f = 0; B.geri(); CARP.push([ax + 4, az, 10, -99, 32]); }
  // ÇAMLICA: cami + televizyon kulesi
  q = kon('camlica', 41.03442, 29.0703, 88); B.yer(q.x, q.y + 2, q.z, -2.65, 1.25); cami(B, { r: 17, h: 30, avlu: true, renk: AKMER, min: [[-27, -25, 86, 3], [27, -25, 86, 3], [-27, 25, 86, 3], [27, 25, 86, 3], [-25, 57, 72, 2], [25, 57, 72, 2]] }); B.geri();
  q = kon('kule', 41.01637, 29.06554, 40); B.yer(q.x, q.y, q.z); B.f = .25; const kpr = []; for (let i = 0; i <= 30; i++) { const t = i / 30; let r = lerp(13, 5.4, Math.pow(t, .5)); if (t > .5) r += 10.5 * Math.pow(Math.sin(sat((t - .5) / .34) * PI), .8) * (1 - (t - .5) * .4); kpr.push([Math.max(r, 3.2), t * 205]); } B.torna(0, -8, 0, kpr, 28, [.62, .64, .66], MZ.CAM, { yum: true }); B.torna(0, 197, 0, [[3.2, 0], [2.4, 30], [1.5, 32], [1.1, 78], [.4, 80], [.3, 108]], 10, [.75, .75, .75], MZ.CELIK); for (let i = 0; i < 4; i++) L.ekle([q.x, q.y + 200 + i * 34, q.z], [7, .4, .3], 1.1); B.f = 0; B.geri(); CARP.push([q.x, q.z, 18, -99, q.y + 200]);
  // HAYDARPAŞA
  { let [x, z] = LL(40.9966, 29.0189); const yy = kiyiYon(x, z), d = kiyi(x, z); x -= Math.cos(yy) * (d - 34); z -= Math.sin(yy) * (d - 34); BOSLUK.push([x, z, 52]); YER.haydarpasa = { x, y: 3, z }; B.yer(x, 2, z, PI / 2 - yy + PI); B.f = .85; B.kutu(0, -6, 0, 78, 7, 46, TASR); const HP = [.60, .50, .36]; B.kutu(0, 1, 0, 62, 19, 26, HP, MZ.PENCERE, 0); B.kirma(0, 20, 0, 62, 26, 11, [.20, .23, .27], MZ.KURSUN, 1); for (const s of [-1, 1]) { B.torna(s * 32, 1, 11, [[4.6, 0], [4.6, 23], [5, 23.4]], 16, HP, MZ.PENCERE); B.torna(s * 32, 24.4, 11, [[5.4, 0], [3.4, 5], [.1, 14]], 16, [.20, .23, .27], MZ.KURSUN); } B.f = 0; B.geri(); CARP.push([x, z, 30, -99, 34]); }
  // LEVENT + MASLAK gökdelenleri, Süzer Plaza
  const gr = mulberry(34), CR = [[.30, .36, .40], [.24, .27, .30], [.42, .44, .46], [.26, .33, .38], [.5, .46, .40]]; gokdelenler(B, T, L, gr, CR);
  // KÖPRÜLER
  const kiyida = (la, lo, d0) => { let [x, z] = LL(la, lo); for (let i = 0; i < 5; i++) { const d = kiyi(x, z), y = kiyiYon(x, z); x -= Math.cos(y) * (d - d0); z -= Math.sin(y) * (d - d0); } return [x, z]; };
  const kB = kopru(B, T, L, LL(41.04941, 29.03031), LL(41.04179, 29.03825), { kule: 132, gv: 50, w: 30, renk: [.50, .53, .55], egik: true, aski: 58, arac: 150 }), kF = kopru(B, T, L, LL(41.0913, 29.05496), LL(41.09123, 29.06803), { kule: 112, gv: 50, w: 34, renk: [.50, .53, .55], egik: false, aski: 52, arac: 120 });
  YER.kopru1 = kB; YER.kopru2 = kF; for (const k of [kB, kF]) for (const e of [-1, 1]) for (let i = 1; i < 6; i++) { const t = e < 0 ? -k.sonuc.yak * i / 6 : 1 + k.sonuc.yak * i / 6, p = k.sonuc.pt(t, 0, 0); BOSLUK.push([p[0], p[2], 26]); }
  for (const k of [kB, kF]) for (const t of [0, 1]) { const p = k.sonuc.pt(t, 0, 0); BOSLUK.push([p[0], p[2], 30]); }
  // GALATA KÖPRÜSÜ + METRO KÖPRÜSÜ
  { const a = kiyida(41.0226, 28.9734, 4), b = kiyida(41.0180, 28.9724, 4), S = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; YER.galatakoprusu = { x: mx, y: 9, z: mz }; B.yer(mx, 0, mz, r); B.f = .4; B.kutu(0, 7, 0, S + 40, 1.6, 26, [.42, .44, .46], MZ.CELIK, MZ.YOL); for (const s of [-1, 1]) { B.kutu(s * S * .30, 1.5, 0, S * .36, 5.5, 24, [.40, .42, .44], MZ.PENCERE, 0); for (const u of [-1, 1]) { B.kutu(s * 26, 8, u * 13, 5, 9, 4, [.45, .47, .5], MZ.PENCERE, 0); } } for (let i = -4; i <= 4; i++) if (Math.abs(i) > 0) B.kutu(i * S / 9, -10, 0, 4, 18, 20, [.35, .35, .35]); B.f = 0; const M = B.M.clone(); B.geri(); const rn = mulberry(5); for (let i = 0; i < 150; i++) { const u = (rn() - .5) * S * .95, s = rn() < .5 ? -1 : 1, p0 = new V3(u, 9.8, s * 12.7).applyMatrix4(M), p1 = new V3(u + (rn() - .5) * 1.5, 12.8 + rn(), s * 17).applyMatrix4(M); T.ekle(p0.toArray(), p1.toArray(), .03, [.1, .09, .08]); B.yer(p0.x, p0.y - 1.4, p0.z, rn() * 6); B.kutu(0, 0, 0, .5, 1.35, .35, [rn() * .3, rn() * .25, rn() * .3], MZ.BOYA); B.kutu(0, 1.4, 0, .26, .3, .26, [.45, .28, .2], MZ.BOYA); B.geri(); } for (let i = 0; i < 40; i++) L.ekle(new V3((i / 39 - .5) * S, 14, (i % 2 - .5) * 25).applyMatrix4(M).toArray(), [2.4, 1.5, .7], .4); for (let i = 0; i < 3; i++) CARP.push([lerp(a[0], b[0], (i + .5) / 3), lerp(a[1], b[1], (i + .5) / 3), S / 6, -99, 10]);
    const c = kiyida(41.0262, 28.9663, 4), d = kiyida(41.0212, 28.9640, 4), S2 = Math.hypot(d[0] - c[0], d[1] - c[1]), r2 = Math.atan2(-(d[1] - c[1]), d[0] - c[0]), x2 = (c[0] + d[0]) / 2, z2 = (c[1] + d[1]) / 2; B.yer(x2, 0, z2, r2); B.f = .7; B.kutu(0, 12, 0, S2 + 60, 1.8, 11, [.75, .76, .77], MZ.CELIK); for (const s of [-1, 1]) { B.torna(s * S2 * .18, -8, 0, [[2.4, 0], [2, 30], [.7, 68]], 12, [.78, .79, .80], MZ.CELIK); for (let i = 1; i <= 7; i++) for (const k of [-1, 1]) for (const w of [-4, 4]) T.ekle(new V3(s * S2 * .18, 56 - i * 1.4, 0).applyMatrix4(B.M).toArray(), new V3(s * S2 * .18 + k * i * 7.4, 13.6, w).applyMatrix4(B.M).toArray(), .09, [.8, .8, .8]); } for (let i = -3; i <= 3; i++) B.torna(i * S2 / 7, -8, 0, [[1.5, 0], [1.3, 21]], 8, [.6, .6, .6]); B.f = 0; B.geri(); }
  // öteki camiler ve yapılar: yerleri, yönleri haritadan
  ekYapilar(B, L, kon);
  for (const [x, z, r] of camilerKur()) { BOSLUK.push([x, z, r * 1.5]); B.yer(x, yuk(x, z) + .5, z, KIBLE); const g = hash2(x | 0, z | 0); cami(B, { r, h: 13 + r * .6, yarim: g < .5 ? 2 : 4, renk: g < .5 ? KIREC : AKMER, min: r < 6 ? [[r * 1.5, r * 1.3, 30 + g * 10, 1, .95]] : [[r * 1.5, r * 1.3, 38, 1, .95], [-r * 1.5, r * 1.3, 38, 1, .95]] }); B.geri(); }
  // bayrak direği: Çamlıca
  { const [x, z] = LL(41.0276, 29.0688), y = yuk(x, z); BOSLUK.push([x, z, 14]); T.ekle([x, y, z], [x, y + 96, z], .5, [.8, .8, .8]); YER.bayrak = { x, y: y + 96, z }; }
  // MAHYA: iki minare arasına ışıkla yazılan yazı
  const mahya = (M, yazi, x0, x1, y, z) => { const c = document.createElement('canvas'); c.width = 260; c.height = 22; const g = c.getContext('2d', { willReadFrequently: true }); g.font = 'bold 19px Arial, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff'; const w = Math.min(258, g.measureText(yazi).width); g.fillText(yazi, 130, 12); const d = g.getImageData(0, 0, 260, 22).data, X0 = 130 - w / 2; for (let j = 0; j < 22; j++) for (let i = 0; i < 260; i++) if (d[(j * 260 + i) * 4 + 3] > 120) { const u = (i - X0) / w; const p = new V3(lerp(x0, x1, .04 + .92 * u), y - j * .42 - 3 * Math.sin(u * PI), z).applyMatrix4(M); L.ekle(p.toArray(), [2.6, 1.7, .75], .12); } const a = new V3(x0, y + 1, z).applyMatrix4(M), b = new V3(x1, y + 1, z).applyMatrix4(M); for (let i = 0; i < 12; i++) { const f = t => { const p = a.clone().lerp(b, t); p.y -= 3 * Math.sin(t * PI); return p.toArray(); }; T.ekle(f(i / 12), f((i + 1) / 12), .02, [.1, .1, .1]); } };
  mahya(smM, 'HOŞ GELDİN', 20, -20, 40, 47); mahya(suM, 'İYİ UÇUŞLAR', 20, -20, 44, 48);
  for (const g of B.parcala(620)) SAHNE.add(katman(new THREE.Mesh(g, yapiMalzemesi()), 0, 1, 2)); SAHNE.add(T.mesh(), L.mesh()); OYNAR.uc = B.p.length / 9;
}

// ─────────────────────────────────────────────────────────────
//  ŞEHİR: gerçek biçimiyle binalar, gerçek yerinde ağaçlar
// ─────────────────────────────────────────────────────────────
const BOSLUK = [];                                   // simge yapıların kapladığı yer: [x, z, r]
const bosMu = (x, z, p = 0) => { for (const b of BOSLUK) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] + p) ** 2) return false; return true; };
const PARCA = []; const PB = 600;                   // görünürlük parçaları
const KATY = 2.35;                                  // bir katın yüksekliği (dikey ölçek 0,75)
const PALET = ['e8dcc4', 'f0e6d2', 'ddd0b4', 'd9c3a0', 'e6cfae', 'd8b48c', 'cfa27a', 'c98f6b', 'd9a08a', 'e3b8a4', 'c7785a', 'b9c3c4', 'a9b8bd', 'c8ccc4', 'eeeae0', 'f4f1e8', 'bfb8aa', '9fae9c', 'c4c9b0', 'd9cba0', 'b0675a', 'e9e4da', 'dad6cc', 'ccc6ba', /* yalılar */ 'e4e0d8', 'e4e0d8', 'e2dcd2', '8f3a2f', 'bb9470', '9dadaa', 'd0bc96', /* sanayi */ 'aab2b8'].map(h => [0, 2, 4].map(i => (parseInt(h.substr(i, 2), 16) / 255) ** 2.2));
// Uzun işler ekranı dondurmasın: ara ara tarayıcıya soluk verir
let sonSoluk = 0; const soluk = async (ms = 12) => { const t = performance.now(); if (t - sonSoluk > ms) { await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); }); sonSoluk = performance.now(); } };
// Paketteki binaları tek geçişte açar. Köşeler binanın kendi ekseninde, çeyrek birim
let BINA;
function binaCoz() {
  if (BINA) return BINA; const A = VERI.al, n = VERI.n[0], np = VERI.n[1], st = new Uint16Array(A('satir').slice().buffer), X = A('x'), Zz = A('z'), T = A('tur'), Ac = A('aci'), Wb = A('w'), Db = A('d'), pu = A('pu'), pv = A('pv'), mk = A('maske'), kt = A('kat');
  const B = BINA = { n, x: new Float32Array(n), z: new Float32Array(n), aci: new Float32Array(n), kat: kt, tur: new Uint8Array(n), ilk: new Uint32Array(n + 1), pn: new Uint8Array(np), po: new Uint32Array(np), pm: new Uint16Array(np), k: new Int16Array(np * 6 + pu.length * 2) };
  let xo = 0, i = 0, p = 0, w = 0, u = 0, v = 0, m = 0, o = 0, ac = 0; const vz = (b, q) => { let r = 0, s = 0, c; do { c = b[q.i++]; r |= (c & 127) << s; s += 7; } while (c > 127); return r & 1 ? -(r + 1 >> 1) : r >> 1; }, qu = { i: 0 }, qv = { i: 0 };
  for (let s = 0; s < st.length; s++) { let xq = 0; for (let e = i + st[s]; i < e; i++) { let q; do { q = X[xo++]; xq += q; } while (q === 255); B.x[i] = G.x0 + xq / 2; B.z[i] = G.z0 + s * 16 + Zz[i] / 4 + .125; ac = (ac + Ac[i]) % 180; B.aci[i] = ac / 360 * PI; B.tur[i] = T[p] >> 5; B.ilk[i] = p;
    do { const t = T[p], c = t & 15; B.po[p] = o; if (!c) { const a = Wb[w] / 2, b = Db[w] / 2; w++; B.pn[p] = 4; B.k.set([-a, -b, a, -b, a, b, -a, b], o); o += 8; } else { B.pn[p] = c; let x = 0, y = 0; for (let j = 0; j < c; j++) { x += vz(pu, qu); y += vz(pv, qv); B.k[o++] = x; B.k[o++] = y; } B.pm[p] = mk[m] | mk[m + 1] << 8; m += 2; } p++; } while (p < np && T[p] & 16); } }
  B.ilk[n] = p; return B;
}
// Parçanın en küçük çevreleyen dikdörtgeni: [merkez u, v, yön c, s, uzun kenar, kısa kenar]
const _ek = [0, 0, 1, 0, 0, 0];
function eksenBul(K, o, n) {
  if (n === 4 && K[o] === -K[o + 4] && K[o + 1] === K[o + 3] && K[o] === K[o + 6]) { const w = Math.abs(K[o + 2]) * 2, d = Math.abs(K[o + 5]) * 2; _ek[0] = _ek[1] = 0; if (w >= d) { _ek[2] = 1; _ek[3] = 0; _ek[4] = w; _ek[5] = d; } else { _ek[2] = 0; _ek[3] = 1; _ek[4] = d; _ek[5] = w; } return _ek; }
  let en = 1e18; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = K[o + j * 2] - K[o + i * 2], dy = K[o + j * 2 + 1] - K[o + i * 2 + 1], l = Math.hypot(dx, dy); if (l < 1.6) continue; const c = dx / l, s = dy / l; let a = 1e9, b = -1e9, e = 1e9, f = -1e9; for (let q = 0; q < n; q++) { const x = K[o + q * 2], y = K[o + q * 2 + 1], u = x * c + y * s, v = -x * s + y * c; if (u < a) a = u; if (u > b) b = u; if (v < e) e = v; if (v > f) f = v; } const w = b - a, d = f - e; if (w * d < en) { en = w * d; const um = (a + b) / 2, vm = (e + f) / 2; _ek[0] = um * c - vm * s; _ek[1] = um * s + vm * c; if (w >= d) { _ek[2] = c; _ek[3] = s; _ek[4] = w; _ek[5] = d; } else { _ek[2] = -s; _ek[3] = c; _ek[4] = d; _ek[5] = w; } } } return _ek;
}
// Bir duvar kenarının örneklenen parçaları. z: 0 duvar, 1 çatı yaması, 2 saçak altı ya da korkuluk üstü, 3 alın ya da korkuluk içi
function kenarGeo(yakin) { const p = [], ix = []; for (let k = 0; k < (yakin ? 4 : 2); k++) { const o = p.length / 3; p.push(1, 0, k, 0, 0, k, 0, 1, k, 1, 1, k); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); } const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; }
function agacGeo(d) {
  const g0 = d < 0 ? null : new THREE.IcosahedronGeometry(1, d), S8 = [], a = g0 ? g0.attributes.position : (() => { for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const f = [[x, 0, 0], [0, y, 0], [0, 0, z]]; S8.push(...(x * y * z > 0 ? f : f.reverse()).flat()); } return new THREE.BufferAttribute(new Float32Array(S8), 3); })(), p = [], n = [], k = []; const v = new V3();
  const L = []; for (let i = 0; i < 13; i++) { const y = 1 - 1.75 * (i + .5) / 13, t = i * 2.4, r = Math.sqrt(1 - y * y); L.push(new V3(Math.cos(t) * r, y, Math.sin(t) * r)); }
  const yz = v => { let m = 0; L.forEach((l, i) => { const q = Math.exp(-(1 - v.dot(l)) * 13) * (.9 + .2 * (i * .37 % 1)); if (q > m) m = q; }); return .80 + .30 * m; }, dd = d > 0, nk = v => v.clone().multiplyScalar(dd ? yz(v) : d < 0 ? 1.12 : 1);
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const q = nk(v); p.push(q.x, q.y, q.z); if (dd) { const t = new V3(v.y, -v.x + .3, v.z + .2).cross(v).normalize(), b = v.clone().cross(t), e = .06; const A = nk(v.clone().addScaledVector(t, e).normalize()).sub(q), B = nk(v.clone().addScaledVector(b, e).normalize()).sub(q); A.cross(B).normalize(); if (A.dot(v) < 0) A.negate(); n.push(A.x, A.y, A.z); } else n.push(v.x, v.y, v.z); k.push(0); }
  const s = d > 1 ? 5 : d < 0 ? 0 : 3; for (let i = 0; i < s; i++) { const t0 = i / s * TAU, t1 = (i + 1) / s * TAU, A = [Math.cos(t0), 0, Math.sin(t0)], B = [Math.cos(t1), 0, Math.sin(t1)], C = [B[0], 1, B[2]], D = [A[0], 1, A[2]]; for (const q of [A, C, B, A, D, C]) { p.push(...q); n.push(q[0], 0, q[2]); k.push(1); } }
  const yp = []; if (dd) { while (yp.length < k.length * 2) yp.push(0, 0); const N = d > 1 ? 150 : 30, wk = d > 1 ? 1 : 1.75, uk = d > 1 ? 1 : .62, r = mulberry(11); for (let i = 0; i < N; i++) { const y = 1 - 1.86 * (i + .5) / N, t = i * 2.39996, q = Math.sqrt(1 - y * y), c = new V3(Math.cos(t) * q, y, Math.sin(t) * q), e = nk(c).multiplyScalar(.93 + .12 * r()), a1 = new V3(r() - .5, r() - .5, r() - .5).cross(c).normalize(), b1 = c.clone().addScaledVector(new V3(r() - .5, r() - .5, r() - .5), 1.3).normalize().cross(a1).normalize(), w = (.26 + .12 * r()) * wk; for (const [u, v2] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { p.push(e.x + (a1.x * u + b1.x * v2) * w, e.y + (a1.y * u + b1.y * v2) * w, e.z + (a1.z * u + b1.z * v2) * w); n.push(c.x, c.y + .25, c.z); k.push(.25); yp.push(u + (i % 7) * 4 + 3, v2 + (i % 5) * 4 + 3); } } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1)); if (dd) g.setAttribute('aL', new THREE.Float32BufferAttribute(yp, 2)); return g;
}
const inst = (taban, at, n, kure, mat, kat = [0, 1, 2]) => { const g = new THREE.InstancedBufferGeometry(); for (const k in taban.attributes) g.setAttribute(k, taban.attributes[k]); if (taban.index) g.setIndex(taban.index); for (const k in at) g.setAttribute(k, at[k]); g.instanceCount = n; g.boundingSphere = kure; const m = katman(new THREE.Mesh(g, mat), ...kat); m.matrixAutoUpdate = false; SAHNE.add(m); return m; };
const yerlestir = (m, x, y, z, s = 1, sy = 1) => { m.matrix.makeScale(s, sy, s).setPosition(x, y, z); m.matrixWorld.copy(m.matrix); };
const SEHIR = { eM: null, aM: null, parca: new Map(), agacN: 0 };
async function sehirKur() {
  const B = binaCoz(), pni = Math.ceil((G.x1 - G.x0) / PB), pk = (x, z) => Math.floor((x - G.x0) / PB) * 100 + Math.floor((z - G.z0) / PB), L = new Map(); await soluk();
  // simge yapıların boş bıraktığı yer için kaba arama ızgarası
  const bz = new Map(); BOSLUK.forEach(b => { for (let i = Math.floor((b[0] - b[2] - 14) / 80); i <= Math.floor((b[0] + b[2] + 14) / 80); i++) for (let j = Math.floor((b[1] - b[2] - 14) / 80); j <= Math.floor((b[1] + b[2] + 14) / 80); j++) { const k = i * 4096 + j; let l = bz.get(k); if (!l) bz.set(k, l = []); l.push(b); } }); const bos = (x, z, p) => { const l = bz.get(Math.floor(x / 80) * 4096 + Math.floor(z / 80)); if (l) for (const b of l) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] + p) ** 2) return false; return true; };
  // 1. geçiş: hangi bina hangi karede, kaç kenar, ne kadar büyük
  const al = new Float32Array(B.n); for (let i = 0; i < B.n; i++) { let k = B.kat[i]; if (k > 127 && Math.round((k - 128) * 2.5 / 3.1) > 17) continue; let a = 0, e = 0, r = 0; for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const o = B.po[p], n = B.pn[p]; e += n; for (let j = 0; j < n; j++) { const q = (j + 1) % n; a += B.k[o + j * 2] * B.k[o + q * 2 + 1] - B.k[o + q * 2] * B.k[o + j * 2 + 1]; } } a /= 32; if (!bos(B.x[i], B.z[i], Math.min(6, Math.sqrt(a) * .35))) continue; al[i] = a; const c = pk(B.x[i], B.z[i]); let q = L.get(c); if (!q) L.set(c, q = { i: c / 100 | 0, j: c % 100, b: [], e: 0 }); q.b.push(i); q.e += e; if (!(i & 4095)) await soluk(); }
  const cad = (x, z) => YOL.cad[clamp(Math.round((z - G.z0) / 12), 0, G.nz - 1) * G.nx + clamp(Math.round((x - G.x0) / 12), 0, G.nx - 1)], U4 = new Float32Array(64), duv = [], K = B.k;
  SEHIR.eM = evMalzemesi(); SEHIR.aM = agacMalzemesi(); const gY = kenarGeo(true), gU = kenarGeo(false);
  for (const c of L.values()) {
    c.b.sort((a, b) => al[b] - al[a]); const x0 = G.x0 + (c.i + .5) * PB, z0 = G.z0 + (c.j + .5) * PB, iA = new Int16Array(c.e * 4), iR = new Int16Array(c.e * 4), iH = new Uint16Array(c.e * 4), iC = new Uint8Array(c.e * 4), ilk = new Uint32Array(c.b.length + 1); let e = 0, bi = 0, ty = 0;
    for (const i of c.b) {
      ilk[bi++] = e; const h1 = hash2(i, 7), h2 = hash2(i, 31), h3 = hash2(i, 59), x = B.x[i], z = B.z[i], co = Math.cos(B.aci[i]), si = Math.sin(B.aci[i]), a = al[i], tur = B.tur[i]; let k = B.kat[i], mn = 1e9, mx = -1e9; if (k > 127) k = Math.round((k - 128) * 2.5 / 3.1); const kd = kiyi(x, z);
      for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) for (let j = 0, o = B.po[p]; j < B.pn[p]; j++, o += 2) { const y = yuk(x + (K[o] * co - K[o + 1] * si) / 4, z + (K[o] * si + K[o + 1] * co) / 4); if (y < mn) mn = y; if (y > mx) mx = y; }
      if (mn < .65) mn = .65; const yali = kd < 30 && z < -900 && x > -400 && k < 5 && a < 700 && tur === 0, tarihi = x < -900 && z > -300, sanayi = tur === 1, y0 = mn - .6, H = k * KATY + .95 + Math.min((mx - mn) * .7, 7) + (sanayi ? 1.4 : 0), duz = !yali && (sanayi && a > 90 || k > 7 || a > 560 || tur === 2 && k > 4 || h1 < (tarihi ? .18 : .34)), dk = !sanayi && !yali && (tur === 2 || cad(x, z) > 0 && h2 < .82 || h2 < .16);
      const renk = yali ? 24 + Math.floor(h3 * 6.99) : sanayi ? h3 < .6 ? 31 : Math.floor(h3 * 24) : Math.floor(h3 * 24), hq = Math.round(H * 64), yq = Math.round(y0 * 64); if (y0 + H > ty) ty = y0 + H; engelYaz(x, z, Math.sqrt(a) * .45, y0 + H + 2);
      for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const n = B.pn[p], o = B.po[p], E = eksenBul(K, o, n), Lm = Math.max(0, (E[4] - E[5]) / 2), ch = duz ? 0 : Math.min(3.4, E[5] / 8 * (.40 + .22 * h2)), m = B.pm[p];
        for (let j = 0; j < n; j++) { const u = K[o + j * 2], v = K[o + j * 2 + 1], t = clamp((u - E[0]) * E[2] + (v - E[1]) * E[3], -Lm, Lm), ru = E[0] + t * E[2], rv = E[1] + t * E[3], q = j * 4; U4[q] = x - x0 + (u * co - v * si) / 4; U4[q + 1] = z - z0 + (u * si + v * co) / 4; U4[q + 2] = x - x0 + (ru * co - rv * si) / 4; U4[q + 3] = z - z0 + (ru * si + rv * co) / 4; }
        for (let j = 0; j < n; j++) { const q = j * 4, r = (j + 1) % n * 4, f = e * 4; iA[f] = Math.round(U4[q] * 32); iA[f + 1] = Math.round(U4[q + 1] * 32); iA[f + 2] = Math.round(U4[r] * 32); iA[f + 3] = Math.round(U4[r + 1] * 32); iR[f] = Math.round(U4[q + 2] * 32); iR[f + 1] = Math.round(U4[q + 3] * 32); iR[f + 2] = Math.round(U4[r + 2] * 32); iR[f + 3] = Math.round(U4[r + 3] * 32);
          iH[f] = yq; iH[f + 1] = hq; iH[f + 2] = Math.round(ch * 256); iH[f + 3] = clamp(Math.round((yuk(x0 + (U4[q] + U4[r]) / 2, z0 + (U4[q + 1] + U4[r + 1]) / 2) - y0) * 64), 0, 65535); iC[f] = renk; iC[f + 1] = h1 * 255; iC[f + 2] = (yali ? 4 : tur) | (duz ? 8 : 0) | (m >> j & 1 ? 16 : 0) | (dk ? 32 : 0) | (tarihi ? 64 : 0); iC[f + 3] = h2 * 255; e++; } }
      if (!(bi & 255)) await soluk();
    }
    ilk[bi] = e; const kure = new THREE.Sphere(new V3(0, 80, 0), 520), A = new THREE.InstancedBufferAttribute(iA, 4), at = { iA: A, iR: new THREE.InstancedBufferAttribute(iR, 4), iH: new THREE.InstancedBufferAttribute(iH, 4), iC: new THREE.InstancedBufferAttribute(iC, 4) }; const q = parcaAl(c.i, c.j);
    q.eY = inst(gY, at, e, kure, SEHIR.eM, [0]); q.eU = inst(gU, at, e, kure, SEHIR.eM); yerlestir(q.eY, x0, 0, z0, 1, 2); yerlestir(q.eU, x0, 0, z0); q.ne = e; duv.push({ a: A, n: e, x: x0, z: z0 }); if (kaliteNo) q.ayr = { iA, iH, iC, ilk }; await soluk();
  }
  uzaklikHaritasi(duv); await soluk(); await agacKur();
}
function parcaAl(i, j) { const k = i * 100 + j; let q = SEHIR.parca.get(k); if (!q) { SEHIR.parca.set(k, q = { i, j, x: G.x0 + (i + .5) * PB, z: G.z0 + (j + .5) * PB }); PARCA.push(q); } return q; }
// ── Ağaçlar ── 8 birimlik (gerçekte 13 m) her hücrede haritanın gördüğü en yüksek ağaç
const AG = { w: 1125, h: 1575, b: 8, BOY: [0, 2.8, 4.1, 5.8, 8, 11, 15, 18.5] };
function agacAt(i, j, o) { // hücrenin ağacını o dizisine yazar: x, z, y, dönüş, r, h, t, tip, renk×3, rasgele
  const D = VERI.al('agac'), q = D[j * AG.w + i]; if (!q) return false; const s = q & 7, d = q >> 3, h = hash2(i, j), h2 = hash2(i + 7000, j), h3 = hash2(i, j + 9000), dolu = !d && i && j && i < AG.w - 1 && j < AG.h - 1 && D[j * AG.w + i - 1] && D[j * AG.w + i + 1] && D[(j - 1) * AG.w + i] && D[(j + 1) * AG.w + i];
  const x = G.x0 + (i + (dolu ? .5 + (h2 - .5) * .7 : (d & 1 ? .75 : .25) + (h2 - .5) * .22)) * 8, z = G.z0 + (j + (dolu ? .5 + (h3 - .5) * .7 : (d & 2 ? .75 : .25) + (h3 - .5) * .22)) * 8, mz = YOL.mez[clamp((z - G.z0) / 24 | 0, 0, 525) * 376 + clamp((x - G.x0) / 24 | 0, 0, 375)]; let H = AG.BOY[s] * (.88 + .26 * h), r, t, tip = 0, c0, c1, c2 = .016;
  const g = vnoise(x / 150 + 9, z / 150); if (mz ? h2 < .72 : h2 < .035 && s < 6) { tip = 1; H *= 1.15; r = .75 + H * .055; t = .5; c0 = .012; c1 = .030; c2 = .012; } else if (h2 > .93 && s > 3 && !mz) { tip = 2; r = Math.min(5, 1.6 + H * .22); t = H * .55; c0 = .022; c1 = .052; } else if (!mz && s < 5 && g > .60 && h3 < .42) { tip = 3; r = 1 + H * .27; t = H * .22; const u = h > .5; c0 = u ? .33 : .40; c1 = u ? .095 : .15; c2 = u ? .20 : .27; } else { r = Math.min(4.8, .7 + H * .30); if (dolu && r < 4.2) r = 4.2 + h; t = H * (dolu ? .16 : .26); const m = h3 * .7 + g * .3; c0 = lerp(.026, .085, m * m); c1 = lerp(.058, .105, m); }
  const ch = tip === 1 ? (H - t) / 1.9 : (H - t) / 1.6; o[0] = x; o[1] = z; o[2] = h * TAU; o[3] = r; o[4] = ch; o[5] = t; o[6] = tip; o[7] = c0; o[8] = c1; o[9] = c2; o[10] = h2; return true;
}
const _ag = new Float32Array(12);
function agacYaz(a, b, r, k, x0, z0) { const o = _ag, f = k * 4; a[f] = Math.round((o[0] - x0) * 32); a[f + 1] = Math.round((yuk(o[0], o[1]) - .3) * 64); a[f + 2] = Math.round((o[1] - z0) * 32); a[f + 3] = o[2] * 5000; b[f] = o[3] * 40; b[f + 1] = Math.min(255, o[4] * 16); b[f + 2] = Math.min(255, o[5] * 16); b[f + 3] = o[6]; r[f] = Math.sqrt(o[7]) * 340; r[f + 1] = Math.sqrt(o[8]) * 340; r[f + 2] = Math.sqrt(o[9]) * 340; r[f + 3] = o[10] * 255; }
async function agacKur() {
  const D = VERI.al('agac'), sey = [.5, .22, 0, 0][kaliteNo], g0 = agacGeo(0), g1 = kaliteNo ? agacGeo(1) : null, gu = agacGeo(-1), nb = PB / 8; let top = 0;
  for (let I = 0; I < Math.ceil(AG.w / nb); I++) for (let J = 0; J < Math.ceil(AG.h / nb); J++) {
    const L = []; for (let j = J * nb; j < Math.min(AG.h, (J + 1) * nb); j++) for (let i = I * nb; i < Math.min(AG.w, (I + 1) * nb); i++) if (D[j * AG.w + i] && hash2(i + 333, j + 77) >= sey) L.push(j * AG.w + i); if (!L.length) continue;
    const q = parcaAl(I, J), n = L.length, a = new Int16Array(n * 4), b = new Uint8Array(n * 4), rk = new Uint8Array(n * 4); for (let i = n - 1; i > 0; i--) { const j = Math.floor(hash2(L[i], i) * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } let k = 0; for (const c of L) { if (!agacAt(c % AG.w, c / AG.w | 0, _ag)) continue; if (!bosMu2(_ag[0], _ag[1])) continue; agacYaz(a, b, rk, k++, q.x, q.z); const y = yuk(_ag[0], _ag[1]); if (_ag[3] > 2.5) engelYaz(_ag[0], _ag[1], 3, y + _ag[5] + _ag[4] * 1.4); if (!(k & 511)) await soluk(); }
    if (!k) continue; const at = { iA: new THREE.InstancedBufferAttribute(a, 4), iB: new THREE.InstancedBufferAttribute(b, 4), iC: new THREE.InstancedBufferAttribute(rk, 4) }, kure = new THREE.Sphere(new V3(0, 80, 0), 500);
    q.aY = inst(g0, at, k, kure, SEHIR.aM); if (g1) { q.aO = inst(g1, at, k, kure, SEHIR.aM, [0]); yerlestir(q.aO, q.x, 0, q.z); } q.aU = inst(gu, at, k, kure, SEHIR.aM); yerlestir(q.aY, q.x, 0, q.z); q.na = k; top += k; await soluk();
  }
  SEHIR.agacN = top;
}
const bosMu2 = (() => { let bz; return (x, z) => { if (!bz) { bz = new Map(); BOSLUK.forEach(b => { for (let i = Math.floor((b[0] - b[2]) / 80); i <= Math.floor((b[0] + b[2]) / 80); i++) for (let j = Math.floor((b[1] - b[2]) / 80); j <= Math.floor((b[1] + b[2]) / 80); j++) { const k = i * 4096 + j; let l = bz.get(k); if (!l) bz.set(k, l = []); l.push(b); } }); } const l = bz.get(Math.floor(x / 80) * 4096 + Math.floor(z / 80)); if (l) for (const b of l) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] * .82) ** 2) return false; return true; }; })();
function evMalzemesi() {
  return malzeme({ uniforms: { uPal: { value: PALET.map(c => new V3(...c)) } },
    vertexShader: GL.temel + /* glsl */`uniform vec3 uPal[32];in vec4 iA,iR,iH,iC;out vec3 vP,vN;out vec3 vU;flat out vec3 vC;flat out vec4 vS;flat out vec4 vT;
    void main(){vec4 A=iA/32.,Q=iR/32.;vec4 h=iH*vec4(1./64.,1./64.,1./256.,1./64.);int f=int(iC.z+.5);bool duz=(f&8)!=0,ic=(f&16)!=0;float k=position.z;
      vec2 e=A.zw-A.xy;float L=max(length(e),.01);e/=L;vec2 o=vec2(e.y,-e.x);bool son=position.x>.5;vec2 p=son?A.zw:A.xy,r=son?Q.zw:Q.xy,ds=p-r;float dl=max(length(ds),.01);ds/=dl;vec3 l,n;vec2 uv=vec2(son?L:0.,0.);
      float par=duz?.62:0.,run=max(dot(mix(A.xy,A.zw,.5)-mix(Q.xy,Q.zw,.5),o),.25);vec3 cn=normalize(vec3(o.x*h.z,run,o.y*h.z));
      if(k<.5){float y=position.y*(h.y+par);l=vec3(p.x,h.x+y,p.y);n=vec3(o.x,0.,o.y);uv.y=y;if(ic)l.xz=A.xy;}
      else if(k<1.5){n=duz?vec3(0.,1.,0.):cn;if(position.y>.5)l=vec3(r.x,h.x+h.y+h.z,r.y);else{float s=YAKIN>.5?(duz?-min(.42,dl*.5):.55):0.;l=vec3(p.x+ds.x*s,h.x+h.y-(duz?0.:h.z*s/max(dl,.6)*step(.5,YAKIN)),p.y+ds.y*s);}uv.y=-9.;}
      else if(k<2.5){float s=position.y>.5?0.:.55;if(duz){s=position.y>.5?-min(.42,dl*.5):0.;l=vec3(p.x+ds.x*s,h.x+h.y+par,p.y+ds.y*s);n=vec3(0.,1.,0.);}else{l=vec3(p.x+ds.x*(.55-s),h.x+h.y-.20,p.y+ds.y*(.55-s));n=vec3(0.,-1.,0.);}uv.y=-20.;if(ic)l=vec3(p.x,h.x,p.y);}
      else{if(duz){float s=-min(.42,dl*.5);l=vec3(p.x+ds.x*s,h.x+h.y+par*(1.-position.y),p.y+ds.y*s);n=-vec3(o.x,0.,o.y);}else{l=vec3(p.x+ds.x*.55,h.x+h.y-.22+position.y*.20-h.z*.55/max(dl,.6)*position.y,p.y+ds.y*.55);n=vec3(o.x,0.,o.y);}uv.y=-20.;if(ic)l=vec3(p.x,h.x,p.y);}
      vP=l+modelMatrix[3].xyz;vN=n;vU=vec3(uv,k);vC=uPal[int(iC.x+.5)];vS=vec4(iC.y/255.,float(f),iC.w/255.,h.y);vT=vec4(L,h.w,duz?0.:1.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`.replace(/YAKIN/g, '(modelMatrix[1].y-1.)'),
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;in vec3 vU;flat in vec3 vC;flat in vec4 vS,vT;
    float kut(vec2 f,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));return s.x*s.y;}
    void main(){GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;float kk=vU.z,sd=vS.x,s2=vS.z;int f=int(vS.y+.5);int tip=f&7;bool duz=(f&8)!=0,dk=(f&32)!=0,tar=(f&64)!=0;vec3 al,em=vec3(0.),F0=vec3(.04);float ro=.88,ao=1.;vec2 gu=sehirGucu(vP.xz);
     float gr=texture(tNoise,vP.xz*.027+vP.y*.013).b;
     if(kk>.5&&kk<1.5){ // çatı
       vec3 t=normalize(vec3(N.z,0.,-N.x)+vec3(1e-4,0.,0.));if(duz){t=vec3(1.,0.,0.);}vec2 q=vec2(dot(vP,t),duz?vP.z:dot(vP,cross(N,t)));
       if(duz){float r=h11(sd*53.);vec3 a=r<.34?vec3(.40,.385,.36):r<.56?vec3(.55,.53,.50):r<.74?vec3(.36,.19,.13):r<.88?vec3(.21,.215,.22):vec3(.30,.36,.33);float b=texture(tNoise,vP.xz/19.+sd).g,c=texture(tNoise,vP.xz/5.3).b;al=a*(.58+.5*gr)*(.80+.36*b)*(.9+.2*c);vec2 g=abs(fract(q/vec2(3.1,3.1)+sd)-.5);al*=1.-.22*smoothstep(.485,.5,max(g.x,g.y))*smoothstep(260.,90.,dist);ro=.9;if(tip==1){al=mix(vec3(.34,.37,.40),vec3(.42,.30,.25),step(.7,h11(sd*17.)))*(.7+.45*gr);float s=q.x*2.2,w=fwidth(s);al*=mix(.82+.3*abs(fract(s)-.5)*2.,1.,smoothstep(.3,.8,w));ro=.5;}}
       else{vec2 g=q*vec2(3.4,2.5);float fw=max(fwidth(g.x),fwidth(g.y));float ol=mix(.5+.5*sin(g.x*6.283),.5,smoothstep(.25,.7,fw)),sr=mix(fract(g.y),.5,smoothstep(.3,.8,fw));
        float yz=h12(floor(vec2(g.x*.5,g.y*.25))+sd*99.);vec3 kr=mix(vec3(.43,.145,.066),vec3(.27,.088,.048),h11(sd*91.));kr=mix(kr,vec3(.49,.245,.14),h11(sd*37.)*.65);kr*=(.62+.42*ol)*(.74+.38*sr)*(.60+.78*gr)*mix(1.,.82+.36*yz,smoothstep(.9,.2,fw));kr=mix(kr,vec3(.10,.10,.07),.35*smoothstep(.55,.8,texture(tNoise,vP.xz/31.+sd*3.).r));al=kr;ro=.84;if(tip==4)al=mix(al,vec3(.15,.12,.11),.25);}
       ao=duz?.9:1.;
     }else if(vU.y<-5.){al=duz?mix(vC,vec3(.45),.5)*.85:vC*(N.y<-.5?.55:.8);ro=.85;if(N.y<-.5)ao=.45;}
     else{ // cephe
       float L=vT.x,y=vU.y-.95,yer=vU.y-vT.y;float yas=.74+.46*gr;al=vC*yas;al*=mix(1.,.74,smoothstep(.55,.95,texture(tNoise,vec2((vP.x+vP.z)*.09,vU.y*.012)+sd*9.).r)*.8);al*=mix(.80,1.,smoothstep(0.,1.6,yer));
       float kat=float(${KATY});bool cam_=tip==2&&vS.w>14.;
       if(tip==1){ // sanayi: oluklu sac, üstte ince pencere şeridi
         float s=vU.x*2.6,w=fwidth(s);al*=mix(.84+.3*abs(fract(s)-.5),1.,smoothstep(.3,.8,w));float b=smoothstep(.1,.0,abs(vU.y-(vS.w-1.7))-.45)*step(.12,fract(vU.x/1.7));al=mix(al,vec3(.05,.06,.07),b*.8);F0=mix(F0,vec3(.1),b);ro=mix(.6,.2,b);
         float kp=step(abs(fract(vU.x/9.+sd)-.5),.17)*step(yer,2.6)*step(6.,L);al=mix(al,vec3(.16,.18,.2)*(.8+.3*step(.5,fract(yer*3.))),kp);em+=vec3(1.,.72,.42)*b*step(.72,h12(vec2(floor(vU.x/9.),sd*77.)))*uGece*gu.x*.5;
       }else{
       float hn=max(1.,floor(L/(cam_?1.15:tar?1.75:1.95)));float cw=L/hn;vec2 g=vec2(vU.x/cw,y/kat);vec2 id=floor(g),q=fract(g);vec2 fw=max(fwidth(g),1e-4);float cz=smoothstep(.30,.85,max(fw.x,fw.y));vec2 w=fw*.7;float ust=step(0.,g.y)*step(vU.y,vS.w-.35)*step(1.5,L)*step(.25,yer);float ks=h12(vP.xz*0.+vec2(floor(N.x*7.+N.z*13.)+.5,sd*331.));
       bool sagir=!cam_&&tip!=3&&L>3.&&ks<.24; // komşuya bakan pencere açılmamış duvar
       float ww=cam_?.45:.25+.07*h11(sd*29.);vec2 a=vec2(.5-ww,cam_?.10:.27),b=vec2(.5+ww,cam_?.96:.80);
       float bh=h12(vec2(id.x,sd*57.));bool balk=!cam_&&!tar&&tip==0&&s2<.72&&bh<(hn<3.?.6:.38)&&id.y>0.;if(balk){a=vec2(.13,.08);b=vec2(.87,.82);}
       float ca=kut(q,a,b,w)*ust,cer=kut(q,a-vec2(.05,.035),b+vec2(.05,.035),w)*ust-ca;if(sagir){ca*=0.;cer*=0.;}
       if(!cam_){float ktc=smoothstep(.055,.0,abs(q.y-.985))*ust*(1.-cz);al*=1.-.16*ktc;float sv=step(.62,h11(sd*23.));al=mix(al,al*vec3(.74,.70,.68),sv*step(q.y,.2)*ust*(1.-cz)*.7);al=mix(al,vec3(.72,.70,.66)*yas,cer*(1.-cz)*.85);}
       else al=mix(vec3(.10,.12,.14),vC*.8,.35);
       if(tip==4){float bd=fract(vU.y*3.4);al*=mix(.86+.2*smoothstep(0.,.25,bd),.97,smoothstep(.2,.6,fwidth(vU.y*3.4)));}
       float hs=h12(id+floor(sd*977.)+floor(N.xz*13.));vec3 cam=vec3(.018,.022,.026)*(.5+hs);if(cam_)cam=mix(vec3(.02,.035,.05),vec3(.03,.05,.055),h11(sd*7.));float pk=h12(id*1.7+sd*311.);if(!cam_&&pk<.34)cam=mix(cam,vec3(.55,.52,.46),.45*step(q.y,.8-pk*1.5));
       if(!cam_){cam=mix(cam,vec3(.62,.61,.58),step(abs(q.x-.5),.018)*(1.-cz));cam*=mix(1.,.45,smoothstep(.10,.0,b.y-q.y)*(1.-cz));} // orta kayıt ve lento gölgesi
       float cv=ca*(1.-cz)+cz*ust*ww*1.05*(sagir?0.:1.);al=mix(al,cam,cv);F0=mix(vec3(.04),cam_?vec3(.16):vec3(.10),cv);ro=mix(.88,cam_?.10:.16,cv*(1.-cz*.7));
       if(balk&&!sagir){float kr=smoothstep(w.y,-w.y,q.y-.40)*step(.04,q.x)*step(q.x,.96)*ust;float cb=fract(q.x*13.);float dm=mix(smoothstep(.28,.18,abs(cb-.5)),.4,smoothstep(.2,.7,fw.x*13.));float ds=smoothstep(.06,.0,abs(q.y-.40))+smoothstep(.09,.0,q.y);vec3 br=h11(sd*67.)<.5?vC*.9:vec3(.08,.085,.09);float kl=(h11(sd*67.)<.5?.92:clamp(dm+ds,0.,1.))*kr*(1.-cz);al=mix(al,br,kl);ro=mix(ro,.7,kl);F0=mix(F0,vec3(.04),kl);al*=1.-.35*smoothstep(.98,.86,q.y)*step(.82,q.y)*(1.-cz);}
       // klima ve çanak: rasgele pencerelerin yanında
       if(!cam_&&!tar&&!sagir&&cz<.9){float kh=h12(id*2.3+sd*71.);if(kh<.20){float k1=kut(q,vec2(.80,.22),vec2(.99,.40),w)*ust;vec2 u=(q-vec2(.895,.31))/vec2(.095,.09);al=mix(al,mix(vec3(.70),vec3(.22),smoothstep(.75,.6,length(u*vec2(1.,.9)))),k1*(1.-cz));}}
       // zemin kat: dükkân vitrini, tente ve tabela
       float zm=step(yer,2.5)*step(.0,yer);if(dk&&tip!=4){float dn=max(1.,floor(L/3.4));vec2 z=vec2(vU.x/(L/dn),yer/2.5);float di=floor(z.x);z.x=fract(z.x);vec2 zw=max(fwidth(z),1e-4)*.7;float dh=h12(vec2(di,sd*401.)+floor(N.xz*9.));float vt=kut(z,vec2(.07,.06),vec2(.93,.70),zw)*zm,tb=kut(z,vec2(.03,.74),vec2(.97,.97),zw)*zm;vec3 tr=.5+.5*cos(6.283*(dh+vec3(0.,.33,.67)));tr=mix(vec3(dot(tr,vec3(.33))),tr,.75)*.55+.03;float kep=step(.80,dh);al=mix(al,mix(vec3(.028,.030,.034)*(1.+2.*texture(tNoise,vP.xz*.6+vP.y).b),vec3(.36,.37,.38)*(.8+.3*step(.5,fract(yer*5.))),kep),vt);F0=mix(F0,vec3(.10),vt*(1.-kep));ro=mix(ro,.2,vt*(1.-kep));al=mix(al,tr,tb);
        float gz=uGece*gu.x;em+=mix(vec3(1.,.80,.52),vec3(.8,.92,1.),step(.6,h11(dh*9.)))*vt*(1.-kep)*gz*.85*(.5+.5*h11(dh*31.));em+=(tr*2.2+.25)*tb*gz*.8;}
       else{ if(zm>.5&&tip<2&&h11(sd*41.)<.45)al=mix(al,vec3(.12,.11,.10),.45);float kx=abs(vU.x-L*.5);float kp=smoothstep(.62,.55,kx)*step(yer,1.9)*zm*step(2.6,L);al=mix(al,h11(sd*83.)<.5?vec3(.10,.06,.04):vec3(.12,.14,.15),kp*(1.-cz)*.9);em+=vec3(1.,.7,.38)*kp*uGece*gu.x*.16;}
       // geceleyin yanan pencereler
       float gec=smoothstep(.05,.75,uGece);float yo=cam_?.10+.30*gu.x:.05+.27*gu.x;float yn=step(h12(id*3.1+sd*613.+floor(N.zx*7.)),yo);float isk=sagir?0.:mix(yn*ca,yo*ust*ww*1.05*(h11(sd*71.)<.30?1.9:.16),cz);vec3 rk=mix(vec3(1.,.55,.20),vec3(1.,.80,.52),h11(hs*7.));rk=mix(rk,vec3(.55,.75,1.),step(cam_?.5:.93,hs));em+=rk*isk*gec*(.15+.95*h11(hs*19.+3.))*(1.+gu.y*5.)*.80;}
       ao=mix(.46,1.,smoothstep(0.,8.,yer));
       em+=al*vec3(1.,.50,.18)*uGece*gu.x*exp(-max(yer,0.)*.34)*.26;em+=al*vec3(1.,.62,.3)*gu.y*uGece*.8;
     }
     STIL_YAPI
     float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,ro,F0,ao,sh)+em;
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(min(r,vec3(60.)),1.);}`.replace('STIL_YAPI', GL.stilYapi)
  });
}
function agacMalzemesi() {
  return malzeme({
    vertexShader: GL.temel + /* glsl */`uniform float uTime,uGecis;uniform vec4 uYakin;in float aK;in vec2 aL;in vec4 iA,iB,iC;out vec3 vP,vN,vC;out vec2 vU,vL;void main(){vL=aL;vec3 o=vec3(iA.x/32.,iA.y/64.,iA.z/32.);o.xz+=modelMatrix[3].xz;float bk=length(modelMatrix[0].xyz);float r=iB.x/40.*bk,h=iB.y/16.*mix(1.,bk,.5),t=iB.z/16.,tip=iB.w,ac=iA.w/5000.;vec3 l,n;if(aK<.5){vec3 p=position;float y=p.y;if(tip==1.){float k=sqrt(sat(.5-.5*y))*1.05*smoothstep(-1.05,-.6,y);l=vec3(p.x*r*(k+.15),t+h*(y+1.)*.5*1.9,p.z*r*(k+.15));}else l=vec3(p.x*r,t+h*(y*(y<0.?.75:1.)+.6),p.z*r);n=normalize(normal*vec3(1./r,1./h,1./r));l.xz+=sin(uTime*1.3+o.x*.2+o.z*.13)*.05*l.y*.12;}else{l=vec3(position.x*(.14+r*.05),position.y*(t+h*.7),position.z*(.14+r*.05));n=normal;}
     float c=cos(ac),s=sin(ac);mat3 M=mat3(c,0.,-s,0.,1.,0.,s,0.,c);if(uYakin.w>modelMatrix[3].y-.5&&uGecis<.5&&distance(o.xz,uYakin.xy)<uYakin.z)l*=0.;vP=o+M*l;vN=M*n;vC=aK<.5?pow(iC.rgb/340.,vec3(2.)):vec3(.09,.07,.05);vU=vec2(aK,sat((l.y-t)/(h*1.6)));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`uniform vec4 uYakin;in vec3 vN,vC;in vec2 vU,vL;
    // yaprak kümesi: karenin içinde dönük küçük yapraklar, gerisi boş
    float yaprak(vec2 q,float sd){vec2 id=floor(q),f=fract(q)-.5;float h=h12(id+sd),a=h*6.283;f+=(vec2(h,fract(h*7.7))-.5)*.35;f=mat2(cos(a),-sin(a),sin(a),cos(a))*f;return length(f*vec2(1.25,2.7));}
    void main(){float yh=1.;if(vL.x>0.){vec2 u=mod(vL-1.,4.)-2.;float k=min(yaprak(vL*4.6,3.),yaprak(vL*4.6+.5,8.));if(k>.52||length(u)>1.02)discard;yh=.72+.62*(1.-k);}GOLGE_CIK vec3 V=uCam-vP;float dist=length(V);V/=dist;vec3 N=normalize(vN);float a=texture(tNoise,vP.xz*.11+vP.y*.17).b,b=texture(tNoise,vec2(vP.x+vP.z,vP.y*1.7)*.043).g;float yk=smoothstep(900.,200.,dist);if(vU.x<.1&&dist<240.&&dist>uYakin.z){float s=abs(dot(N,V)),y=texture(tNoise,vP.xz*.21+vP.y*.13).b*.5+texture(tNoise,vec2(vP.x-vP.z,vP.y)*.47).b*.5;if(s+y*.75<.62*smoothstep(240.,140.,dist))discard;}N=normalize(N+(vec3(a,b,texture(tNoise,vP.zy*.13).b)-.5)*2.1*yk);
     vec3 al=vC*(.55+1.0*b)*(.75+.5*a)*yh;if(vU.x<.1&&dist<uYakin.z)al*=.55;if(vU.x>.5)al=vC;float ao=mix(.38,1.,vU.y)*mix(1.,.55+.7*b,yk);STIL_AGAC float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,.85,vec3(.03),ao,sh);
     r+=uKeyCol*sh*al*vec3(1.1,1.2,.5)*(.10+.5*pow(sat(dot(-V,uKeyDir)),3.))*ao*.32*(1.-vU.x);vec2 gu=sehirGucu(vP.xz);r+=al*vec3(1.,.6,.25)*uGece*(gu.x*.05*(1.-vU.y*.8)+gu.y*.6);
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(r,1.);}`.replace('STIL_AGAC', GL.stilAgac)
  });
}
// En yakın gölge haritası birkaç on metreyi kapsar ama alçak güneşte uzun bir koridora bakar: gölgesi oraya yetişmeyen mahalleler o geçişte çizilmez
function golgeKis(o, kis) {
  for (const q of PARCA) { if (kis && Math.hypot(Math.max(0, Math.abs(q.x - o.x) - 300), Math.max(0, Math.abs(q.z - o.z) - 300)) < 330) { q._gk = 0; continue; } if (!kis && !q._gk) continue; q._gk = kis; for (const m of [q.eU, q.eY, q.aU, q.aY, q.aO, q.cati]) if (m?.layers) { if (kis) { m._g2 = m.layers.mask & 2; m.layers.mask &= ~2; } else m.layers.mask |= m._g2; } }
}
function sehirLod(k) {
  const m = Q.evMenzil, y = k.y * .6;
  for (const q of PARCA) {
    const d = Math.hypot(Math.max(0, Math.abs(q.x - k.x) - 300), Math.max(0, Math.abs(q.z - k.z) - 300), y);
    if (q.eU) { const yk = d < 330 * m + 60; q.eY.visible = yk; q.eU.visible = d < Math.max(4000, 9000 * m); q.eU.layers.mask = yk ? 6 : d < 2400 * m ? 7 : 3; q.eU.geometry.instanceCount = Math.ceil(q.ne * lerp(1, kaliteNo ? .42 : .34, smooth(2400 * m, 6500 * m, d))); }
    if (q.aY) { const yk = d < 700 * m; const o = q.aO && d < 210 * m; q.aY.visible = yk; q.aY.layers.mask = o ? 6 : d < 500 * m ? 7 : 5; if (q.aO) q.aO.visible = o; q.aU.visible = !yk && d < 7000 * m; if (q.aU.visible) { const s = lerp(1, .20, smooth(700 * m, 3000 * m, d)), n = Math.ceil(q.na * s), b = Math.pow(s, -.42); q.aU.geometry.instanceCount = n; if (Math.abs((q.bk || 0) - b) > .02) { q.bk = b; yerlestir(q.aU, q.x, 0, q.z, b); } q.aU.layers.mask = d < 1500 ? 7 : 5; } }
  }
}

// ─────────────────────────────────────────────────────────────
//  SOKAK YAŞAMI: yalnızca kameranın çevresinde kurulan ayrıntı
//  giden ve park etmiş araçlar, sokak lambaları, yürüyenler, çatı bacaları, yapraklı ağaçlar
// ─────────────────────────────────────────────────────────────
const YAKIN = { T: 260, R: [150, 290, 560, 760][kaliteNo], Ry: [180, 300, 330, 330][kaliteNo], rA: [0, 60, 95, 130][kaliteNo], kare: new Map(), bina: new Map(), seg: null, bas: null, agac: null, ax: 1e9, az: 1e9, acik: true, mA: null, mY: null, mK: null };
// Köşeli küçük parçalar: her yüz kendi normaliyle. a: parça türü
function parcaGeo(yap) {
  const p = [], n = [], a = [], ix = [], q = new V3(), r = new V3(), dort = (A, B, C, D, t) => { const o = a.length; q.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); r.set(D[0] - A[0], D[1] - A[1], D[2] - A[2]); q.cross(r).normalize(); for (const k of [A, B, C, D]) { p.push(...k); n.push(q.x, q.y, q.z); a.push(t); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  // alt dikdörtgenden üst dikdörtgene uzanan gövde: [x0,x1,z0,z1]
  const kasa = (y0, y1, A, B, t, ust = t, o = {}) => { const [a0, a1, c0, c1] = A, [b0, b1, d0, d1] = B, k = [[a0, y0, c0], [a1, y0, c0], [a1, y0, c1], [a0, y0, c1]], u = [[b0, y1, d0], [b1, y1, d0], [b1, y1, d1], [b0, y1, d1]]; dort(k[1], k[0], u[0], u[1], o.yan ?? t); dort(k[3], k[2], u[2], u[3], o.yan ?? t); dort(k[2], k[1], u[1], u[2], o.on ?? t); dort(k[0], k[3], u[3], u[0], o.ark ?? t); if (ust != null) dort(u[0], u[3], u[2], u[1], ust); };
  yap(kasa, dort); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(a, 1)); g.setIndex(ix); return g;
}
GL.yolda = /* glsl */`uniform float uTime;in float aK;in vec4 iA,iB,iC;in vec2 iD;
// yol kesitinde bir yolcunun yeri: konum, yön ve büyüklük; araçlar kesitten kesite kesintisiz geçer
vec4 yolda(out vec2 yon,out float id,out float egim){vec2 a=iA.xy+modelMatrix[3].xz,b=iA.zw+modelMatrix[3].xz;float len=max(distance(a,b),.01),s=iC.x,ok=1.;yon=(b-a)/len;egim=(iB.y-iB.x)/len;id=iD.y;
 if(iC.y>0.){float n=floor((iB.z-iC.z*uTime)/iC.y)+iC.x,m=mod(n,1013.);id=h11(m+iD.x);s=(n+.62*h11(m*1.7+iD.x+3.))*iC.y+iC.z*uTime-iB.z;ok=step(0.,s)*step(s,len)*step(h11(m*2.3+iD.x+9.),iD.y);}
 float uc=min(iB.z+s,iB.w-iB.z-s);if(iC.y>0.)ok*=smoothstep(0.,3.5,uc);return vec4(a+yon*s+vec2(-yon.y,yon.x)*iC.w,mix(iB.x,iB.y,s/len),ok);}
`;
function sokakMalzemeleri() {
  // Araç: 0 boya · 1 cam · 2 lastik ve alt · 3 ön far · 4 arka far
  YAKIN.mA = malzeme({ vertexShader: GL.temel + GL.yolda + /* glsl */`out vec3 vP,vN;flat out vec3 vC;flat out vec2 vK;void main(){vec2 d;float id,eg;vec4 q=yolda(d,id,eg);float r=fract(id*17.31),t=fract(id*5.77);vec3 o=vec3(2.72,1.12,1.16),c;bool tr=iD.y>1.5;
     bool taksi=r<.13,mini=r>.95,oto=iC.y>0.&&iC.z>6.&&r>.90&&!mini;
     c=t<.34?vec3(.62,.62,.60):t<.50?vec3(.30,.31,.33):t<.68?vec3(.035,.036,.04):t<.80?vec3(.11,.12,.14):t<.88?vec3(.30,.025,.02):t<.95?vec3(.03,.07,.20):vec3(.16,.10,.05);
     vec3 p=position;float kab=step(.5,p.y);if(tr){o=vec3(13.,1.62,2.6);c=vec3(.60,.61,.62);}else if(oto){o=vec3(7.4,1.62,2.35);c=t<.6?vec3(.50,.09,.03):vec3(.62,.50,.10);}else if(mini){o=vec3(3.6,1.35,1.75);c=vec3(.55,.55,.53);}else if(taksi)c=vec3(.72,.42,.02);
     if(tr||oto||mini){p.x=mix(p.x,sign(p.x)*.5,kab);p.z=mix(p.z,sign(p.z)*.5,kab*.9);if(p.y>.5&&p.y<.62)p.y=.40;}
     p*=o.xzy;p*=q.w;vec3 X=normalize(vec3(d.x,eg,d.y)),Z=vec3(-d.y,0.,d.x),Y=normalize(cross(Z,X));vP=vec3(q.x,q.z+.05,q.y)+X*p.x+Y*p.y+Z*p.z;vec3 n=normal;vN=X*n.x+Y*n.y+Z*n.z;vC=c;vK=vec2(aK,iC.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;flat in vec3 vC;flat in vec2 vK;void main(){GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;int k=int(vK.x+.5);vec3 al=vC,F=vec3(.05),em=vec3(0.);float ro=.32;if(k==1){al=vec3(.018,.022,.026);F=vec3(.09);ro=.10;}else if(k==2){al=vec3(.016);ro=.8;}else if(k==3){al=vec3(.5);em=vec3(1.,.93,.78)*7.;}else if(k==4){al=vec3(.25,.01,.008);em=vec3(1.,.03,.015)*3.2;}
      STIL_ARAC float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,ro,F,.85,sh)+em*uGece*(vK.y>0.?1.:0.)+(k==1?vec3(.02,.016,.01)*uGece:vec3(0.));if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(r,1.);}`.replace('STIL_ARAC', GL.stilArac || '') });
  // Yürüyen: 0 gövde · 1 baş · 2 sağ bacak · 3 sol bacak
  YAKIN.mY = malzeme({ vertexShader: GL.temel + GL.yolda + /* glsl */`out vec3 vP,vN;flat out vec3 vC;void main(){vec2 d;float id,eg;vec4 q=yolda(d,id,eg);float t=fract(id*7.9),u=fract(id*23.7),w=fract(id*51.3);vec3 p=position;float f=uTime*(5.4+u)+id*40.;if(aK>1.5)p.x+=sin(f+(aK>2.5?PI:0.))*.20*(.62-p.y);p.y+=abs(cos(f))*.018;p*=(1.12+.22*u)*q.w;
     vec3 c=aK>1.5?mix(vec3(.02,.025,.04),vec3(.12,.10,.08),step(.6,t)):aK>.5?mix(vec3(.42,.27,.18),vec3(.02,.015,.01),step(.68,p.y/1.2)*.0+step(.55,w)*.8):t<.2?vec3(.55,.53,.50):t<.4?vec3(.03,.03,.035):t<.55?vec3(.06,.10,.22):t<.7?vec3(.35,.05,.04):t<.82?vec3(.10,.17,.09):vec3(.42,.33,.20);
     vec3 X=vec3(d.x,0.,d.y),Z=vec3(-d.y,0.,d.x);float yl=(w-.5)*.9;vP=vec3(q.x,q.z+.04,q.y)+X*p.x+Z*(p.z+yl);vP.y+=p.y;vN=X*normal.x+vec3(0.,normal.y,0.)+Z*normal.z;vC=c;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;flat in vec3 vC;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,vC,.8,vec3(.03),.85,sh)+vC*vec3(1.,.6,.3)*uGece*.10;oC=vec4(r,1.);}` });
  // Küçük kutular: 0 baca · 1 güneş ısıtıcısı · 2 su deposu · 3 merdiven evi · 4 lamba direği · 5 lamba başı · 6 çanak
  YAKIN.mK = malzeme({ vertexShader: GL.temel + /* glsl */`in vec4 iA,iB;out vec3 vP,vN;flat out vec4 vC;out float vY;void main(){float t=iB.w,c=cos(iA.w/5000.),s=sin(iA.w/5000.);vec3 p=position*iB.xyz/24.,n=normal;if(t==1.){p.y+=(.5-position.z)*iB.z/24.*.62*step(.5,position.y);n=position.y>.5&&normal.y>.5?normalize(vec3(0.,1.,.62)):normal;}if(t==6.){p.y+=.35;n=normalize(vec3(.0,.4,1.));}
     vP=vec3(iA.x/64.,iA.y/64.,iA.z/64.)+vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+vec3(modelMatrix[3].x,0.,modelMatrix[3].z);vN=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);vY=position.y;float h=h12(iA.xz);
     vC=vec4(t==0.?mix(vec3(.34,.15,.09),vec3(.42,.40,.37),step(.5,h)):t==1.?vec3(.012,.022,.055):t==2.?vec3(.52,.53,.54):t==3.?vec3(.46,.44,.40):t==4.?vec3(.11,.115,.12):t==5.?vec3(.2):vec3(.62),t);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;flat in vec4 vC;in float vY;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);bool g=vC.a==1.;vec3 al=vC.rgb;if(vC.a==0.&&vY>.93)al=vec3(.03);vec3 r=isikla(vP,N,V,al,g?.12:vC.a==4.?.5:.85,g?vec3(.08):vec3(.04),.9,sh);if(vC.a==5.)r+=vec3(1.,.66,.34)*6.*uGece*max(uGuc,.4)*step(N.y,.5);oC=vec4(r,1.);}` });
  YAKIN.gA = parcaGeo(k => { k(.0, .16, [-.46, .46, -.42, .42], [-.46, .46, -.42, .42], 2, null); k(.16, .56, [-.5, .5, -.5, .5], [-.49, .47, -.48, .48], 0, 0); k(.56, 1, [-.38, .26, -.45, .45], [-.27, .10, -.36, .36], 1, 0); k(.32, .46, [.44, .506, -.44, -.22], [.44, .506, -.44, -.22], 3, null); k(.32, .46, [.44, .506, .22, .44], [.44, .506, .22, .44], 3, null); k(.34, .48, [-.506, -.45, -.46, -.26], [-.506, -.45, -.46, -.26], 4, null); k(.34, .48, [-.506, -.45, .26, .46], [-.506, -.45, .26, .46], 4, null); });
  YAKIN.gY = parcaGeo(k => { k(.46, .92, [-.09, .09, -.17, .17], [-.10, .10, -.21, .21], 0, 0); k(.94, 1.14, [-.08, .08, -.08, .08], [-.07, .07, -.07, .07], 1, 1); k(0, .48, [-.06, .06, .02, .14], [-.07, .07, .01, .16], 2, null); k(0, .48, [-.06, .06, -.14, -.02], [-.07, .07, -.16, -.01], 3, null); });
  YAKIN.gK = parcaGeo(k => k(0, 1, [-.5, .5, -.5, .5], [-.5, .5, -.5, .5], 0, 0));
}
// Harita yolları kavşaklarda bölünmüş gelir; düz devam edenleri uç uca ekle ki araçlar kesintisiz aksın
async function yakinKur() {
  if (!kaliteNo && YAKIN.R < 1) return; sokakMalzemeleri(); const P = [], uc = new Map(), an = (x, z) => x * 16384 + z; for (let s = 0; s < 8; s++) for (const p of YOL.L[s]) if (!p.kopru) { const i = P.length; P.push({ p, s, k: 0 }); for (const e of [0, 1]) { const o = e ? p.length - 2 : 0, a = an(p[o], p[o + 1]); let l = uc.get(a); if (!l) uc.set(a, l = []); l.push(i * 2 + e); } }
  await soluk(); const sinif = s => s < 4 ? 0 : s, X = [], S0 = [], LT = [], C = [], ID = []; let id = 0;
  const uzat = (z, k) => { for (let g = 0; g < 400; g++) { const n = z.length, x = z[n - 2], y = z[n - 1], dx = x - z[n - 4], dy = y - z[n - 3], d = Math.hypot(dx, dy) || 1; let en = .72, b = -1; for (const c of uc.get(an(x, y)) || []) { const q = P[c >> 1]; if (q.k || sinif(q.s) !== sinif(k.at(-1)) || Math.abs(q.s - k.at(-1)) > 1) continue; const p = q.p, m = p.length, e = c & 1, ex = e ? p[m - 4] - x : p[2] - x, ey = e ? p[m - 3] - y : p[3] - y, w = (ex * dx + ey * dy) / d / (Math.hypot(ex, ey) || 1); if (w > en) { en = w; b = c; } } if (b < 0) return; const q = P[b >> 1], p = q.p; q.k = 1; if (b & 1) for (let i = p.length - 4; i >= 0; i -= 2) { z.push(p[i], p[i + 1]); k.push(q.s); } else for (let i = 2; i < p.length; i += 2) { z.push(p[i], p[i + 1]); k.push(q.s); } } };
  const ters = (z, k) => { const a = []; for (let i = z.length - 2; i >= 0; i -= 2) a.push(z[i], z[i + 1]); return [a, k.reverse()]; };
  for (let i = 0; i < P.length; i++) { const q = P[i]; if (q.k) continue; q.k = 1; let z = [...q.p], k = Array(q.p.length / 2 - 1).fill(q.s); uzat(z, k);[z, k] = ters(z, k); uzat(z, k); let L = 0; for (let j = 2; j < z.length; j += 2) L += Math.hypot(z[j] - z[j - 2], z[j + 1] - z[j - 1]); let s = 0; id++; for (let j = 2; j < z.length; j += 2) { const l = Math.hypot(z[j] - z[j - 2], z[j + 1] - z[j - 1]); if (l < .5) continue; X.push(z[j - 2], z[j - 1], z[j], z[j + 1]); S0.push(s); LT.push(L); C.push(k[j / 2 - 1]); ID.push(id); s += l; } if (!(i & 4095)) await soluk(); }
  const n = S0.length, T = YAKIN.T, bas = YAKIN.bas = new Map(), sira = new Uint32Array(n), kr = new Uint32Array(n); for (let i = 0; i < n; i++) { kr[i] = Math.floor((X[i * 4] + X[i * 4 + 2]) / 2 / T) * 100 + Math.floor((X[i * 4 + 1] + X[i * 4 + 3]) / 2 / T); sira[i] = i; } sira.sort((a, b) => kr[a] - kr[b]); for (let i = 0; i < n; i++) { const k = kr[sira[i]]; if (!bas.has(k)) bas.set(k, [i, 0]); bas.get(k)[1] = i + 1; }
  YAKIN.seg = { X: new Int16Array(X), S: new Float32Array(S0), L: new Float32Array(LT), C: new Uint8Array(C), I: new Uint32Array(ID), sira }; await soluk();
  if (YAKIN.rA) { const g = agacGeo(2), mx = [180, 320, 700, 1100][kaliteNo], a = new Int16Array(mx * 4), b = new Uint8Array(mx * 4), c = new Uint8Array(mx * 4), at = {}; for (const [k, d] of [['iA', a], ['iB', b], ['iC', c]]) at[k] = new THREE.InstancedBufferAttribute(d, 4).setUsage(THREE.DynamicDrawUsage); const m = inst(g, at, 0, new THREE.Sphere(new V3(0, 80, 0), 400), SEHIR.aM, [0]); m.visible = false; YAKIN.agac = { m, a, b, c, at, mx }; }
}
const sokakInst = (g0, L, mat, q, kat, uz) => { const n = L.length / uz; if (!n) return null; const f = new Float32Array(L), g = new THREE.InstancedBufferGeometry(); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); g.setIndex(g0.index); const s = uz / 14, bol = (o, b) => { const d = new Float32Array(n * b); for (let i = 0; i < n; i++) for (let j = 0; j < b; j++) d[i * b + j] = f[i * uz + o + j]; return new THREE.InstancedBufferAttribute(d, b); }; g.setAttribute('iA', bol(0, 4)); g.setAttribute('iB', bol(4, 4)); g.setAttribute('iC', bol(8, 4)); g.setAttribute('iD', bol(12, 2)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new V3(0, q.y, 0), 215); const m = katman(new THREE.Mesh(g, mat), ...kat); m.matrixAutoUpdate = false; yerlestir(m, q.x, 0, q.z); SAHNE.add(m); return m; };
const kutuInst = (A, B, q, r, kat) => { const n = A.length / 4; if (!n) return null; const g = new THREE.InstancedBufferGeometry(), g0 = YAKIN.gK; for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); g.setIndex(g0.index); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Int16Array(A), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Uint8Array(B), 4)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new V3(0, q.y, 0), r); const m = katman(new THREE.Mesh(g, YAKIN.mK), ...kat); m.matrixAutoUpdate = false; yerlestir(m, q.x, 0, q.z); SAHNE.add(m); return m; };
//            hız     aralık   doluluk (sınıfa göre: otoyol, ana, orta, sokak)
const TRAFIK = [[15, 21, .85], [8.4, 19, .72], [6.6, 34, .62], [4.2, 88, .5]];
function sokakKaresi(k) {
  const S = YAKIN.seg, T = YAKIN.T, q = { x: G.x0 + (Math.floor(k / 100) + .5) * T, z: G.z0 + (k % 100 + .5) * T, y: 0, m: [], y_: null }, A = [], Y = [], KA = [], KB = [], h = YAKIN.bas.get(k); q.y = yuk(q.x, q.z); if (!h) return q;
  const kesit = (L, x0, z0, x1, z1, y0, y1, s0, Lt, a, D, v, lat, sd, dol) => L.push(x0 - q.x, z0 - q.z, x1 - q.x, z1 - q.z, y0, y1, s0, Lt, a, D, v, lat, sd, dol);
  for (let e = h[0]; e < h[1]; e++) {
    const i = S.sira[e], c = S.C[i], ax = G.x0 + S.X[i * 4], az = G.z0 + S.X[i * 4 + 1], bx = G.x0 + S.X[i * 4 + 2], bz = G.z0 + S.X[i * 4 + 3], len = Math.hypot(bx - ax, bz - az), W = YOL.KAL[c] / 2, id = S.I[i], sd = id * 7.13 % 977, Lt = S.L[i]; if (yuk(ax, az) < .7 && kiyi(ax, az) < -6) continue; const uy = (bx - ax) / len, vy = (bz - az) / len;
    let pr = 1; for (; pr < 8 && len / pr > 9; pr++) { let k2 = 0; for (let j = 0; j < pr; j++) { const t = (j + .5) / pr, a = yuk(lerp(ax, bx, j / pr), lerp(az, bz, j / pr)), b = yuk(lerp(ax, bx, (j + 1) / pr), lerp(az, bz, (j + 1) / pr)); k2 = Math.max(k2, Math.abs(yuk(lerp(ax, bx, t), lerp(az, bz, t)) - (a + b) / 2)); } if (k2 < .16) break; }
    for (let j = 0; j < pr; j++) { const x0 = lerp(ax, bx, j / pr), z0 = lerp(az, bz, j / pr), x1 = lerp(ax, bx, (j + 1) / pr), z1 = lerp(az, bz, (j + 1) / pr), y0 = yuk(x0, z0), y1 = yuk(x1, z1), l = len / pr, s0 = S.S[i] + l * j, sT = Lt - s0 - l;
      const yolcu = (L, D, v, lat, dol, sq) => { const n = Math.ceil(l / D) + 1; for (let w = -1; w < n; w++) { kesit(L, x0, z0, x1, z1, y0, y1, s0, Lt, w, D, v, lat, sq, dol); } }, yolcuT = (L, D, v, lat, dol, sq) => { const n = Math.ceil(l / D) + 1; for (let w = -1; w < n; w++) kesit(L, x1, z1, x0, z0, y1, y0, sT, Lt, w, D, v, lat, sq, dol); };
      if (c < 4 && Lt > 26) { const [v, D, dol] = TRAFIK[c], se = c === 0 ? [W * .28, W * .68] : c === 1 ? [W * .26, W * .66] : [Math.min(W * .45, 1.7)]; se.forEach((o, u) => { yolcu(A, D, v * (1 - u * .14), o, dol, sd + u * 31); yolcuT(A, D, v * (1 - u * .14), o, dol, sd + 211 + u * 31); }); }
      if (c === 7 && Lt > 200) yolcu(A, 460, 6.5, 0, 1.6, sd);
      if (c < 4) { const D = c < 3 ? 13 : 24; yolcu(Y, D, .78, W + .95, .62, sd + 5); yolcuT(Y, D, .86, W + .95, .62, sd + 9); yolcu(Y, D * 1.6, -.0 + .70, -(W + 1.2), .5, sd + 15); } else if (c === 5) { for (const o of [-1.6, -.5, .6, 1.7]) { yolcu(Y, 6.5, .7, o, .7, sd + o * 9); yolcuT(Y, 7.5, .8, o * .9, .7, sd + 60 + o * 9); } } else if (c === 6) { yolcu(Y, 26, .72, .2, .6, sd + 5); yolcuT(Y, 30, .8, .2, .6, sd + 8); }
      if ((c === 2 || c === 3) && Lt > 30) { const yn = c === 2 ? [1, -1] : id & 1 ? [1] : [-1]; for (const o of yn) for (let s = 1.6 - (s0 % 3.3 + 3.3) % 3.3 + 1.65; s < l - 1.2; s += 3.3) { const g = s0 + s; if (s < 1.2 || g < 7 || Lt - g < 7) continue; const r = hash2(Math.round(g / 3.3) + id * 31, o + 7); if (r > (c === 2 ? .50 : .56)) continue; kesit(A, x0, z0, x1, z1, y0, y1, s0, Lt, s, 0, 0, o * (W - .62), sd, r * 1.7); } }
    }
    if (c < 4 && Lt > 24) { const ar = c < 2 ? 21 : 26, sg = S.S[i], y = c < 3 ? 7 : 5.4; for (let s = ar / 2 - (sg % ar); s < len; s += ar) { if (s < 0 || sg + s < 5) continue; for (const o of c < 2 ? [1, -1] : [(Math.floor((sg + s) / ar) & 1) * 2 - 1]) { const x = ax + uy * s - vy * o * (W + .45), z = az + vy * s + uy * o * (W + .45), yy = yuk(x, z), r = Math.atan2(-vy, uy) + (o > 0 ? 0 : Math.PI), X = Math.round((x - q.x) * 64), Z = Math.round((z - q.z) * 64), R5 = Math.round(((r % TAU) + TAU) % TAU * 5000); KA.push(X, Math.round(yy * 64), Z, R5); KB.push(3, y * 24, 3, 4); const kx = x + vy * o * .75, kz = z - uy * o * .75; KA.push(Math.round((kx - q.x) * 64), Math.round((yy + y - .06) * 64), Math.round((kz - q.z) * 64), R5); KB.push(7, 3, 27, 5); } } }
  }
  const a = sokakInst(YAKIN.gA, A, YAKIN.mA, q, [0, 1], 14); q.y_ = sokakInst(YAKIN.gY, Y, YAKIN.mY, q, [0], 14); const kk = kutuInst(KA, KB, q, 215, [0, 1]); q.a_ = a; q.k_ = kk; q.m = [a, q.y_, kk].filter(Boolean); return q;
}
// Çatıların üstü: baca, güneş ısıtıcısı, depo, merdiven evi, çanak
function catiKaresi(p) {
  const { iA, iH, iC, ilk } = p.ayr, A = [], B = [], q = { x: p.x, z: p.z, y: 60 }, ek = (x, y, z, r, w, h, d, t) => { A.push(Math.round(x * 64), Math.round(y * 64), Math.round(z * 64), Math.round((r % TAU + TAU) % TAU * 5000)); B.push(Math.min(255, w * 24), Math.min(255, h * 24), Math.min(255, d * 24), t); };
  for (let b = 0; b < ilk.length - 1; b++) {
    const e0 = ilk[b], e1 = ilk[b + 1]; if (e1 <= e0) continue; const o = e0 * 4, f = iC[o + 2], tip = f & 7; if (tip === 1) continue; let n = 0, cx = 0, cz = 0, al = 0; const bx = iA[o], bz = iA[o + 1]; for (let e = e0; e < e1; e++) { const j = e * 4; cx += iA[j]; cz += iA[j + 1]; al += (iA[j] - bx) * (iA[j + 3] - bz) - (iA[j + 2] - bx) * (iA[j + 1] - bz); n++; if (iA[j + 2] === bx && iA[j + 3] === bz) break; } al = Math.abs(al) / 2048; if (al < 18) continue; cx /= n * 32; cz /= n * 32; const y = (iH[o] + iH[o + 1]) / 64, ch = iH[o + 2] / 256, duz = f & 8, r = Math.atan2(-(iA[o + 3] - iA[o + 1]), iA[o + 2] - iA[o]), h = n2 => hash2(b * 13 + n2, p.i * 91 + p.j), nk = t => { const j = (e0 + Math.floor(h(t) * n)) * 4, u = .22 + .5 * h(t + 1), mx = (iA[j] + iA[j + 2]) / 64, mz = (iA[j + 1] + iA[j + 3]) / 64; return [lerp(mx, cx, u), lerp(mz, cz, u)]; };
    if (!duz) { const m = al > 90 ? 2 : 1; for (let i = 0; i < m; i++) { const [x, z] = nk(20 + i * 3); ek(x, y, z, r, .62, ch * .72 + .95, .62, 0); } if (h(3) < .34) { const [x, z] = nk(41); ek(x, y + ch * .5, z, h(5) * 1.2 - .6, .75, .75, .06, 6); } }
    else { if (al > 55) ek(cx, y, cz, r, 2.6, 1.95, 2, 3); const m = h(7) < .62 ? 1 + (al > 120) + (al > 260) : 0; for (let i = 0; i < m; i++) { const [x, z] = nk(50 + i * 4); ek(x, y + .1, z, .25 * (h(i + 60) - .5), 1.05, .10, 1.2, 1); ek(x, y + .92, z - .62, .25 * (h(i + 60) - .5), 1.15, .42, .42, 2); } if (h(9) < .5) { const [x, z] = nk(71); ek(x, y, z, r, .55, 1.25, .55, 0); } if (h(11) < .55) { const [x, z] = nk(81); ek(x, y, z, h(12) - .5, .8, .8, .06, 6); } if (al > 200 && h(13) < .5) { const [x, z] = nk(91); ek(x, y, z, r, 1.6, .95, 1.1, 2); } }
  }
  return kutuInst(A, B, q, 420, [0, 1]);
}
const yakinSil = l => { for (const m of l) { SAHNE.remove(m); const a = m.geometry.attributes; for (const k of ['iA', 'iB', 'iC', 'iD']) if (a[k]) a[k].array = null; m.geometry.dispose(); } };
let _yk = 0;
function yakinGuncelle(k) {
  if (!YAKIN.seg) return; const R0 = YAKIN.R, T = YAKIN.T, yer = Math.max(0, k.y - yuk(k.x, k.z)), kat = yer > R0 * 1.5 ? 0 : 1; let is = 1; _yk++;
  if (kat) { const n = Math.ceil(R0 / T), ci = Math.floor((k.x - G.x0) / T), cj = Math.floor((k.z - G.z0) / T); let en = 1e9, ek = -1; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const a = ci + i, b = cj + j; if (a < 0 || b < 0 || b > 99) continue; const d = Math.hypot(G.x0 + (a + .5) * T - k.x, G.z0 + (b + .5) * T - k.z), kk = a * 100 + b; if (d > R0 + 120) continue; const q = YAKIN.kare.get(kk); if (q) q.t = _yk; else if (d < en && YAKIN.bas.has(kk)) { en = d; ek = kk; } } if (ek >= 0) { const q = sokakKaresi(ek); q.t = _yk; YAKIN.kare.set(ek, q); is = 0; } }
  for (const [kk, q] of YAKIN.kare) { const d = Math.hypot(q.x - k.x, q.z - k.z, yer); if (_yk - (q.t || 0) > 240) { yakinSil(q.m); YAKIN.kare.delete(kk); continue; } if (q.a_) q.a_.visible = d < R0 + [30, 60, 100, 100][kaliteNo]; if (q.y_) q.y_.visible = d < YAKIN.Ry; if (q.k_) q.k_.visible = d < R0 + 60; if (q.a_) q.a_.layers.mask = kaliteNo && d < 420 ? 3 : 1; }
  const m = Q.evMenzil; for (const p of PARCA) { if (!p.ayr) continue; const d = Math.hypot(Math.max(0, Math.abs(p.x - k.x) - 260), Math.max(0, Math.abs(p.z - k.z) - 260), k.y * .6), ac = d < 300 * m + 40; if (ac && !p.cati && is) { p.cati = catiKaresi(p) || { visible: 0, yok: 1 }; is = 0; } if (p.cati) p.cati.visible = ac; if (p.cati && !p.cati.yok && d > 1500) { yakinSil([p.cati]); p.cati = null; } }
  const a = YAKIN.agac; if (a) { const r = YAKIN.rA, u = U.uYakin.value; if (yer > r * 1.2) { a.m.visible = false; u.z = 0; YAKIN.ax = 1e9; } else if (Math.hypot(k.x - YAKIN.ax, k.z - YAKIN.az) > 14) {
    YAKIN.ax = k.x; YAKIN.az = k.z; const mx = Math.round(k.x), mz = Math.round(k.z); let n = 0; const sey = [.5, .22, 0, 0][kaliteNo], rr = r + 16; for (let j = Math.max(0, Math.floor((mz - G.z0 - r) / 8)); j <= Math.min(AG.h - 1, (mz - G.z0 + r) / 8) && n < a.mx; j++) for (let i = Math.max(0, Math.floor((mx - G.x0 - r) / 8)); i <= Math.min(AG.w - 1, (mx - G.x0 + r) / 8) && n < a.mx; i++) { if (hash2(i + 333, j + 77) < sey || !agacAt(i, j, _ag)) continue; if (Math.hypot(_ag[0] - mx, _ag[1] - mz) >= r || !bosMu2(_ag[0], _ag[1])) continue; agacYaz(a.a, a.b, a.c, n++, mx, mz); }
    for (const g of ['iA', 'iB', 'iC']) a.at[g].needsUpdate = true; a.m.geometry.instanceCount = n; a.m.visible = n > 0; a.m.matrix.makeTranslation(mx, 2, mz); a.m.matrixWorld.copy(a.m.matrix); u.set(mx, mz, r, 1); } }
}

// ─────────────────────────────────────────────────────────────
//  GÜN IŞIĞI, AY, GÖLGE HARİTALARI, YANSIMA KAMERASI
// ─────────────────────────────────────────────────────────────
const RAD = PI / 180;
const yonVek = (el, az, v = new V3()) => v.set(Math.sin(az * RAD) * Math.cos(el * RAD), Math.sin(el * RAD), -Math.cos(az * RAD) * Math.cos(el * RAD));
class Isik {
  constructor(atm) {
    this.atm = atm; this.el = 9; this.az = 262; this.ayEl = -20; this.ayAz = 118; this.son = 1e9; this.poz = .2; this.sehir = 0;
    const n = Q.sh; const dt = new THREE.DepthTexture(n * 2, n * 2, THREE.UnsignedIntType); dt.compareFunction = THREE.LessEqualCompare; dt.minFilter = dt.magFilter = THREE.LinearFilter;
    this.rt = new THREE.WebGLRenderTarget(n * 2, n * 2, { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthTexture: dt, depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.rt.scissorTest = true; U.tShadow.value = this.dt = dt; this.n = n; this.bos = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); this.bos.compareFunction = THREE.LessEqualCompare; this.bos.needsUpdate = true;
    this.cam = [0, 1, 2].map(() => { const c = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 7000); c.layers.set(1); return c; }); this.r = [58, 430, 2900]; U.uShTex.value.set(...this.r.map(r => 2 * r / n));
    this.B = new M4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); this.kare = 0; this.yc = new THREE.PerspectiveCamera(); this.yc.layers.set(2); this.ilk = true;
  }
  guncelle(zorla) {
    const { el, az } = this; yonVek(el, az, U.uSunDir.value); yonVek(this.ayEl, this.ayAz, U.uMoonDir.value);
    const A = this.atm, mu = Math.sin(el * RAD), T = A.gecirgen(.05, mu), f = smooth(-1.6, .6, el), g = smooth(-1.7, -5, el); U.uGece.value = smooth(2.5, -6.5, el);
    const ayG = g * smooth(-1, 6, this.ayEl), Tm = A.gecirgen(.05, Math.max(.02, Math.sin(this.ayEl * RAD)));
    U.uSunCol.value.set(...T).multiplyScalar(GUNES_E * f); A.uE.value.set(GUNES_E, AY_E * smooth(-3, 6, this.ayEl) * smooth(3, -5, el));
    if (el > -1.7) { U.uKeyDir.value.copy(U.uSunDir.value); if (el < .6) { U.uKeyDir.value.y = Math.max(U.uKeyDir.value.y, .0105); U.uKeyDir.value.normalize(); } U.uKeyCol.value.copy(U.uSunCol.value).multiplyScalar(1.3); }
    else { U.uKeyDir.value.copy(U.uMoonDir.value); U.uKeyDir.value.y = Math.max(U.uKeyDir.value.y, .05); U.uKeyDir.value.normalize(); U.uKeyCol.value.set(Tm[0] * .86, Tm[1] * .95, Tm[2] * 1.15).multiplyScalar(AY_E * 3.4 * ayG); }
    const Tb = A.gecirgen(1.1, mu), fb = smooth(-2.6, .2, el), Tc = A.gecirgen(8, mu), fc = smooth(-5.5, -1, el);
    U.uCloudCol.value.set(...Tb).multiplyScalar(GUNES_E * fb); if (el < -1.7) { const k = AY_E * 1.5 * ayG; U.uCloudCol.value.x += Tm[0] * k * .9; U.uCloudCol.value.y += Tm[1] * k; U.uCloudCol.value.z += Tm[2] * k * 1.2; }
    U.uCirrusCol.value.set(...Tc).multiplyScalar(GUNES_E * fc);
    const s = this.sehir * U.uGece.value; A.uSehir.value.set(.0017 * s, .0013 * s, .0012 * s);
    this.poz = Math.exp(lerp(Math.log(lerp(.36, .17, smooth(2, 25, el))), Math.log(8.4), smooth(2.4, -5.4, el)));
    const im = Math.abs(el - this.son) > .03 || zorla || this.sonS !== this.sehir; if (im) { A.guncelle(); this.son = el; this.sonS = this.sehir; } return im;
  }
  menzil(a, b) { if (this.r[0] === a && this.r[1] === b) return; this.r[0] = a; this.r[1] = b; U.uShTex.value.set(...this.r.map(r => 2 * r / this.n)); this.ilk = true; }
  golgeler(odak, cam) {
    this.kare++; U.uGecis.value = 1; U.tShadow.value = this.bos; const d = U.uKeyDir.value, ileri = new V3(); cam.getWorldDirection(ileri); ileri.y = 0; ileri.normalize(); const n = this.n;
    const ozSah = SAHNE.matrixWorldAutoUpdate; const ac = R.autoClear; R.autoClear = true;
    for (let i = 0; i < 3; i++) {
      if (i === 2 && !this.ilk && this.kare % 8 !== 3) continue; if (i === 1 && !this.ilk && this.kare % [4, 3, 2, 2][kaliteNo]) continue;
      const c = this.cam[i], r = this.r[i], m = i === 0 ? odak.clone() : cam.position.clone().addScaledVector(ileri, r * .72); if (i) m.y = i === 1 ? clamp(m.y, 0, 400) : 60;
      c.left = c.bottom = -r; c.right = c.top = r; c.position.copy(d); c.up.set(0, Math.abs(d.y) > .98 ? 0 : 1, Math.abs(d.y) > .98 ? 1 : 0); c.lookAt(0, 0, 0); c.updateMatrixWorld();
      const q = c.quaternion.clone().invert(), p = m.applyQuaternion(q), t = 2 * r / n; p.x = Math.round(p.x / t) * t; p.y = Math.round(p.y / t) * t; p.applyQuaternion(c.quaternion); c.position.copy(p).addScaledVector(d, 3200); c.updateProjectionMatrix(); c.updateMatrixWorld();
      const ox = i === 1 ? n : 0, oy = i === 2 ? n : 0; this.rt.viewport.set(ox, oy, n, n); this.rt.scissor.set(ox, oy, n, n); R.setRenderTarget(this.rt); if (!i) golgeKis(odak, 1); R.render(SAHNE, c); if (!i) golgeKis(odak, 0);
      U.uShM.value[i].copy(this.B).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    } this.ilk = false; U.uGecis.value = 0; U.tShadow.value = this.dt; R.autoClear = ac;
  }
  // Yansımada suyun altı, yakın kesme düzlemi su yüzeyine yatırılarak atılır (Lengyel, eğik yakın düzlem); gölgelendiricide piksel atmak ekran kartının gizli yüzey elemesini kapatır
  suKes(y) {
    const p = this.kp || (this.kp = [new THREE.Object3D(), new V4(), new V4()]), n = new V3(0, 1, 0).transformDirection(y.matrixWorldInverse), o = new V3(0, -.15, 0).applyMatrix4(y.matrixWorldInverse), k = p[1].set(n.x, n.y, n.z, -o.dot(n)), e = y.projectionMatrix.elements, q = p[2];
    q.set((Math.sign(k.x) + e[8]) / e[0], (Math.sign(k.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); k.multiplyScalar(2 / k.dot(q)); e[2] = k.x; e[6] = k.y; e[10] = k.z + 1; e[14] = k.w;
  }
  yansit(cam, rt, su) {
    const y = this.yc; y.projectionMatrix.copy(cam.projectionMatrix); y.projectionMatrixInverse.copy(cam.projectionMatrixInverse); const f = new V3(); cam.getWorldDirection(f); const u = new V3(0, 1, 0).applyQuaternion(cam.quaternion);
    y.position.set(cam.position.x, -cam.position.y, cam.position.z); y.up.set(-u.x, u.y, -u.z); y.lookAt(y.position.x + f.x, y.position.y - f.y, y.position.z + f.z); y.updateMatrixWorld();
    su.uYM.value.copy(this.B).multiply(y.projectionMatrix).multiply(y.matrixWorldInverse); U.uGecis.value = 2; this.suKes(y); R.setRenderTarget(rt); R.setClearColor(0, 0); R.render(SAHNE, y); U.uGecis.value = 0; su.tYans.value = rt.texture;
  }
}

// ─────────────────────────────────────────────────────────────
//  MARTI: gövde SDF ile yontulur, kemiklere bağlanır; kanat ve kuyruk telekleri her karede hesaplanır
//  ileri = −Z, yukarı = +Y. Boy ≈ 11 m, kanat açıklığı ≈ 25 m (gümüş martının oranları, efsane boyunda)
// ─────────────────────────────────────────────────────────────
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const kaps = (x, y, z, a, b, r0, r1) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = sat((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)); return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - lerp(r0, r1, t); };
const elip = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k = Math.hypot(a, b, d); return (k - 1) * Math.min(r[0], r[1], r[2]); };
// gövde: göğüs dolgun, kuyruk sokumuna doğru incelir
function sGovde(x, y, z) {
  x = Math.abs(x); let d = elip(x, y, z, [0, -.10, -.55], [1.12, 1.10, 2.35]);
  d = smin(d, elip(x, y, z, [0, .02, 1.15], [.80, .66, 1.95]), .7); d = smin(d, elip(x, y, z, [0, .10, 2.5], [.46, .26, 1.15]), .5);
  d = smin(d, kaps(x, y, z, [0, .10, -1.7], [0, .40, -3.55], .92, .66), .55); d = smin(d, elip(x, y, z, [0, .47, -3.95], [.66, .67, .88]), .22);
  d = smin(d, elip(x, y, z, [0, .40, -4.62], [.30, .30, .36]), .30); d = smin(d, elip(x, y, z, [.30, .24, -4.15], [.32, .32, .50]), .2);
  d = smin(d, elip(x, y, z, [.78, .44, -.72], [.50, .44, 1.45]), .5);
  d = smin(d, elip(x, y, z, [.42, -.72, 1.05], [.34, .36, .72]), .3);
  return smax(d, -(Math.hypot(x - .60, y - .62, z + 4.32) - .10), .06);
}
const GZ0 = -4.62, GAGA = 1.72, agiz = z => { const t = sat((GZ0 - z) / GAGA); return .30 - .03 * t - .09 * Math.pow(t, 6); };
function sGagaUst(x, y, z) { const t = (GZ0 - z) / GAGA, q = sat(t), u = Math.sqrt(Math.max(.0001, 1 - Math.pow(q, 7))), sx = lerp(.25, .115, q) * u, sy = lerp(.29, .20, q) * u, cy = .33 - .02 * q - .14 * Math.pow(q, 5); let d = (Math.hypot(x / sx, (y - cy) / sy) - 1) * Math.min(sx, sy); d = smax(d, agiz(z) - .12 * Math.pow(q, 9) - y, .025); return Math.max(d, (t - 1) * GAGA, z - GZ0 - .30); }
function sGagaAlt(x, y, z) { const t = (GZ0 - z) / (GAGA * .90), q = sat(t), u = Math.sqrt(Math.max(.0001, 1 - Math.pow(q, 6))), sx = lerp(.22, .09, q) * u, sy = (lerp(.19, .13, q) + .055 * Math.exp(-Math.pow((q - .68) / .13, 2))) * u, a = agiz(z); let d = (Math.hypot(x / sx, (y - a) / sy) - 1) * Math.min(sx, sy); d = smax(d, y - a + .012, .02); return Math.max(d, (t - 1) * GAGA * .9, z - GZ0 - .28); }
function yuzeyAgi(f, a, b, h) { // naive surface nets
  const nx = Math.ceil((b[0] - a[0]) / h) + 1, ny = Math.ceil((b[1] - a[1]) / h) + 1, nz = Math.ceil((b[2] - a[2]) / h) + 1, V = new Float32Array(nx * ny * nz), sy = nx, sz = nx * ny; let q = 0; for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[q++] = f(a[0] + i * h, a[1] + j * h, a[2] + k * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = []; const c = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const o = k * sz + j * sy + i; let m = 0; for (let t = 0; t < 8; t++) if (V[o + c[t]] < 0) m |= 1 << t; if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, n = 0; for (const [u, v] of E) { if ((m >> u & 1) === (m >> v & 1)) continue; const A = V[o + c[u]], B = V[o + c[v]], t = A / (A - B); x += lerp(u & 1, v & 1, t); y += lerp(u >> 1 & 1, v >> 1 & 1, t); z += lerp(u >> 2 & 1, v >> 2 & 1, t); n++; } id[o] = P.length / 3; P.push(a[0] + (i + x / n) * h, a[1] + (j + y / n) * h, a[2] + (k + z / n) * h); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = k * sz + j * sy + i, A = V[o] < 0; const yz = (n, a1, b1, d1, e1) => { if (A !== (V[n] < 0)) { const w = [id[a1], id[b1], id[d1], id[e1]]; if (w.some(t => t < 0)) return; if (A) I.push(w[0], w[1], w[2], w[0], w[2], w[3]); else I.push(w[0], w[2], w[1], w[0], w[3], w[2]); } }; yz(o + 1, o - sy - sz, o - sz, o, o - sy); yz(o + sy, o - 1 - sz, o - 1, o, o - sz); yz(o + sz, o - 1 - sy, o - sy, o, o - 1); }
  const N = [], AO = [], e = h * .5; for (let i = 0; i < P.length; i += 3) { let [x, y, z] = [P[i], P[i + 1], P[i + 2]]; for (let t = 0; t < 2; t++) { const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), L = Math.hypot(gx, gy, gz) || 1; const n = [gx / L, gy / L, gz / L]; if (t) { N.push(...n); let o = 0; for (const [r, w] of [[h * 2, .5], [h * 5, .35], [h * 11, .25]]) o += w * sat((r - f(x + n[0] * r, y + n[1] * r, z + n[2] * r)) / r); AO.push(clamp(1 - o, .15, 1)); } else { const d = clamp(f(x, y, z), -h * .5, h * .5); x -= n[0] * d; y -= n[1] * d; z -= n[2] * d; P[i] = x; P[i + 1] = y; P[i + 2] = z; } } } return { P, N, I, AO };
}
// ── kemikler ──
const KEM = [], KID = {}; const kem = (ad, x, y, z, u) => { KID[ad] = KEM.length; KEM.push({ ad, p: [x, y, z], u: u === undefined ? -1 : KID[u] }); };
kem('gogus', 0, 0, -.6); kem('boyun', 0, .15, -2.3, 'gogus'); kem('kafa', 0, .40, -3.45, 'boyun'); kem('cene', 0, .28, -4.45, 'kafa'); kem('bel', 0, 0, 1, 'gogus'); kem('kuyruk', 0, .10, 2.5, 'bel');
const KAN = { S: [.78, .52, -1.15], E: [3.5, .72, -.35], W: [6.7, .72, -1.95], H: [8.75, .72, -1.55] }, BACAK = [.42, -.88, 1.15];
for (const [s, a] of [[1, 'R'], [-1, 'L']]) { const m = p => [p[0] * s, p[1], p[2]]; kem('S' + a, ...m(KAN.S), 'gogus'); kem('E' + a, ...m(KAN.E), 'S' + a); kem('W' + a, ...m(KAN.W), 'E' + a); kem('bacak' + a, ...m(BACAK), 'bel'); }
const BOLGE = [[-20, -3.45, 'kafa'], [-3.45, -2.3, 'boyun'], [-2.3, 1, 'gogus'], [1, 2.5, 'bel'], [2.5, 20, 'kuyruk']];
function omurgaAgirlik(z) { let i = BOLGE.findIndex(b => z < b[1]); if (i < 0) i = BOLGE.length - 1; const b = BOLGE[i], L = Math.min(b[1] - b[0], 1.6), t0 = (z - b[0]) / L, t1 = (b[1] - z) / L; if (t0 < .5 && i > 0) return [KID[b[2]], .5 + t0, KID[BOLGE[i - 1][2]], .5 - t0]; if (t1 < .5 && i < BOLGE.length - 1) return [KID[b[2]], .5 + t1, KID[BOLGE[i + 1][2]], .5 - t1]; return [KID[b[2]], 1, 0, 0]; }
// derili ağ toplayıcı — tür: 0 tüy 1 gaga 2 göz 3 ağız içi 5 düz renk (ayak)
class Et {
  constructor() { this.p = []; this.n = []; this.r = []; this.c = []; this.i = []; this.w = []; this.x = []; }
  v(p, n, r, c, w, ao = 1) { this.p.push(...p); this.n.push(...n); this.r.push(r[0], r[1], r[2], ao); this.c.push(...c); this.i.push(w[0], w[2] || 0, 0, 0); this.w.push(w[1], w[3] || 0, 0, 0); return this.p.length / 3 - 1; }
  tup(yol, yar, seg, tur, renk, wf, o = {}) { // yol: noktalar, yar: yarıçaplar
    const h = []; let u = new V3(0, 1, 0); for (let i = 0; i < yol.length; i++) { const a = new V3(...yol[Math.max(0, i - 1)]), b = new V3(...yol[Math.min(yol.length - 1, i + 1)]), d = b.sub(a).normalize(); let s = new V3().crossVectors(d, Math.abs(d.y) > .95 ? new V3(0, 0, 1) : u).normalize(); const t = new V3().crossVectors(s, d); const r = yar[i], R = [], w = wf(yol[i], i / (yol.length - 1)); for (let k = 0; k <= seg; k++) { const q = k / seg * TAU, c = Math.cos(q), e = Math.sin(q) * (o.yas || 1), n = s.clone().multiplyScalar(c).addScaledVector(t, e); const p = [yol[i][0] + n.x * r, yol[i][1] + n.y * r, yol[i][2] + n.z * r]; n.normalize(); R.push(this.v(p, n.toArray(), o.uv ? [k / seg, i / (yol.length - 1), 0] : p, [...renk, tur], w, o.ao ?? 1)); } h.push(R); }
    for (let i = 0; i + 1 < h.length; i++) for (let k = 0; k < seg; k++) this.x.push(h[i][k], h[i][k + 1], h[i + 1][k], h[i][k + 1], h[i + 1][k + 1], h[i + 1][k]); }
  ag(g, tur, renk, wf, tr) { const t0 = this.p.length / 3; for (let i = 0; i < g.P.length; i += 3) { const r = [g.P[i], g.P[i + 1], g.P[i + 2]], p = tr ? tr(r) : r; this.v(p, [g.N[i], g.N[i + 1], g.N[i + 2]], p, [...(typeof renk === 'function' ? renk(r) : renk), typeof tur === 'function' ? tur(r) : tur], wf(p, r), g.AO[i / 3]); } for (const k of g.I) this.x.push(k + t0); }
}
let MARTIGEO;
function martiGeo() {
  if (MARTIGEO) return MARTIGEO; const E = new Et(), iyi = kaliteNo > 0;
  E.ag(yuzeyAgi(sGovde, [-1.6, -1.6, -5.3], [1.6, 1.5, 3.9], iyi ? .07 : .10), 0, [0, 0, 0], p => omurgaAgirlik(p[2]));
  const kf = [KID.kafa, 1], cn = [KID.cene, 1], hg = iyi ? .032 : .045, ic = r => Math.abs(r[1] - agiz(r[2])) < .03 && r[2] > GZ0 - GAGA * .86 ? 3 : 1;
  E.ag(yuzeyAgi(sGagaUst, [-.4, -.25, -6.5], [.4, .85, -4.2], hg), ic, [0, 0, 0], () => kf); E.ag(yuzeyAgi(sGagaAlt, [-.4, -.25, -6.4], [.4, .5, -4.2], hg), ic, [0, 1, 0], () => cn);
  for (const s of [-1, 1]) {
    { const R0 = .118, g = new THREE.SphereGeometry(R0, 28, 20), a = g.attributes.position, b = g.attributes.normal, t0 = E.p.length / 3; for (let i = 0; i < a.count; i++) E.v([a.getX(i) + .523 * s, a.getY(i) + .625, a.getZ(i) - 4.32], [b.getX(i), b.getY(i), b.getZ(i)], [a.getX(i) * s / R0, a.getY(i) / R0, a.getZ(i) / R0], [0, 0, 0, 2], kf); for (const k of g.index.array) E.x.push(k + t0); }
    // ayak: uçarken kuyruğun altına uzanır, yavaşlayınca iner
    const w = () => [KID['bacak' + (s > 0 ? 'R' : 'L')], 1], c = [.80, .40, .05], [bx, by, bz] = [BACAK[0] * s, BACAK[1], BACAK[2]], uc = [[-.34, -.10, 1.02], [0, -.14, 1.20], [.32, -.10, 1.00]].map(q => [bx + q[0], by + q[1], bz + 1.42 + q[2]]), bil = [bx, by - .02, bz + 1.42];
    E.tup([[bx, by + .10, bz - .2], [bx, by, bz + .35], [bx, by - .03, bz + .9], bil], [.16, .105, .075, .095], 8, 5, c, w); for (const u of uc) E.tup([bil, [lerp(bil[0], u[0], .5), lerp(bil[1], u[1], .5) + .04, lerp(bil[2], u[2], .5)], u, [u[0], u[1] - .05, u[2] + .13]], [.07, .055, .045, .008], 6, 5, c, w);
    for (let i = 0; i < 2; i++) for (const y of [1, -1]) { const A = bil, B = uc[i], C = uc[i + 1], M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2, (B[2] + C[2]) / 2 - .20], k = [A, B, M, C].map(p => E.v(p, [0, y, 0], p, [.70, .33, .05, 5], w())); E.x.push(...(y > 0 ? [k[0], k[2], k[1], k[0], k[3], k[2]] : [k[0], k[1], k[2], k[0], k[2], k[3]])); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(E.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(E.n, 3)); g.setAttribute('aR', new THREE.Float32BufferAttribute(E.r, 4)); g.setAttribute('aC', new THREE.Float32BufferAttribute(E.c, 4)); g.setAttribute('aI', new THREE.Uint16BufferAttribute(E.i, 4)); g.setAttribute('aW', new THREE.Float32BufferAttribute(E.w, 4)); g.setIndex(E.x); return MARTIGEO = g;
}
// Poyraz gümüş martı, Lodos kara sırtlı martı
const RENK = { poyraz: { sirt: [.150, .180, .222] }, lodos: { sirt: [.040, .046, .056] } };
// telekler: t = kanat boyunca kök yeri (1 omuz, 2 dirsek, 3 bilek, 4 el ucu), L boy, g yarı en, no 0..9 el teleği, 20 kol teleği, 40 kuyruk
const TELEK = []; { const L = [3.95, 4.05, 3.95, 3.72, 3.45, 3.18, 2.95, 2.76, 2.62, 2.52]; for (let i = 0; i < 10; i++) TELEK.push({ t: 4 - i * .108, L: L[i], g: lerp(.27, .36, sat(i / 5)), no: i, a: i / 9 }); for (let i = 0; i < 14; i++) TELEK.push({ t: 2.96 - i * .072, L: 2.42 + .10 * Math.sin(i * .5), g: .33, no: 20, a: 0 }); for (let i = 0; i < 9; i++) TELEK.push({ t: 1.96 - i * .105, L: lerp(2.45, 2.75, i / 8), g: .40, no: 20, a: 0 }); }
 // örtü telekleri: el ve kol teleklerinin dibini örten kısa sıralar
{ const n1 = 22, n2 = 26; for (let i = 0; i < n1; i++) { const t = 3.62 - i * .116; TELEK.push({ t, L: lerp(.78, 1.06, sat(i / 9)), g: .185, no: 21, ust: lerp(.10, .19, sat((3.6 - t) / 1.4)), ko: lerp(.34, .74, smooth(0, 9, i)), i }); } for (let i = 0; i < n2; i++) { const t = 3.34 - i * .092; TELEK.push({ t, L: .62, g: .15, no: 22, ust: lerp(.15, .27, sat((3.3 - t) / 1.2)), ko: lerp(.16, .36, smooth(0, 9, i)), i }); }
  for (let i = 0; i < 3; i++) TELEK.push({ t: 3.10 + i * .07, L: 1.05 - i * .2, g: .11, no: 23, ust: .12 + i * .015, ko: .02, i }); for (let i = 0; i < 9; i++) TELEK.push({ t: 1.28 - i * .10, L: lerp(1.35, 1.9, i / 8), g: .27, no: 24, ust: .30 - .012 * i, ko: lerp(.55, .30, i / 8), i }); }
const TU = kaliteNo > 1 ? 5 : 3, TV = kaliteNo > 1 ? 11 : 9, KS = 40, KR = 14, KT = 12; // telek örgüsü, kol kesitleri, kuyruk telekleri
// Gerçek martının kanadı 1,4 metredir; ekranda seçilebilsin diye yaklaşık üç katı, bir otomobilin boyu kadar çizilir
const MARTI_OLCEK = .105, _mo = new V3(MARTI_OLCEK, MARTI_OLCEK, MARTI_OLCEK);
class Marti {
  constructor(renk) {
    const c = RENK[renk]; this.kok = new THREE.Object3D(); this.kok.matrixAutoUpdate = false; this.b = KEM.map(k => { const o = new THREE.Object3D(); const u = k.u < 0 ? [0, 0, 0] : KEM[k.u].p; o.position.set(k.p[0] - u[0], k.p[1] - u[1], k.p[2] - u[2]); return o; }); KEM.forEach((k, i) => (k.u < 0 ? this.kok : this.b[k.u]).add(this.b[i]));
    this.mat = new Float32Array(KEM.length * 16); this.inv = KEM.map(k => new M4().makeTranslation(-k.p[0], -k.p[1], -k.p[2])); this.kor = { value: 0 }; this.agiz = { value: 0 }; const u = { uB: { value: this.mat }, uSirt: { value: new V3(...c.sirt) }, uKor: this.kor, uAgiz: this.agiz };
    this.gm = malzeme({ uniforms: u, side: THREE.DoubleSide, vertexShader: `uniform mat4 uB[${KEM.length}];in vec4 aR,aC,aI,aW;out vec3 vP,vN,vNR;out vec4 vR,vC;out mat3 vM;void main(){mat4 B=uB[int(aI.x)]*aW.x+uB[int(aI.y)]*aW.y;mat4 M=modelMatrix*B;vec4 w=M*vec4(position,1.);vP=w.xyz;vM=mat3(M);vN=vM*normal;vNR=normal;vR=aR;vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vNR;in vec4 vR,vC;in mat3 vM;uniform vec3 uSirt;uniform float uKor,uAgiz;
      #define KORG (uKor*mix(1.,.16,uGece))
      // üst üste binen küçük tüyler: x,y eğim, z kenar gölgesi
      vec3 tuy(vec2 q){float s=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(s,2.))-.5,fract(q.y));float d=length(vec2(f.x*1.25,f.y*.95));return vec3(f.x,f.y-.4,smoothstep(.98,.70,d));}
      void main(){if(uGecis==0.&&distance(vP,uCam)<.05)discard;GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP),nr=normalize(vNR);int t=int(vC.a+.5);vec3 al=vC.rgb,em=vec3(0.),F0=vec3(.035);float ro=.6,ao=vR.a;vec3 r=vR.xyz;
       if(t==0){float bas=smoothstep(-2.6,-3.6,r.z),uz=distance(vP,uCam)*8.,ince=smoothstep(60.,14.,uz);float a=atan(r.x,r.y+.15);vec3 k=tuy(vec2(a*mix(7.5,11.,bas),-r.z*mix(4.8,11.,bas)+(texture(tNoise,vec2(a*.9,r.z*.28)).r-.5)*2.6));k.y=-k.y;float ip=texture(tNoise,vec2(a*3.2,r.z*.55)).b-.5,ip2=texture(tNoise,vec2(a*7.,r.z*1.3)).g-.5;
         N=normalize(N+vM*(vec3(k.x,0.,k.y)-nr*dot(vec3(k.x,0.,k.y),nr))*.10*k.z*ince*mix(1.,.45,bas)+vM*vec3(ip+ip2*.7,0.,0.)*.16*ince);
         float n=texture(tNoise,vec2(a*.4,r.z*.35)).r-.5;float m=smoothstep(.02,.34,nr.y+n*.22)*smoothstep(-2.45,-1.95,r.z+n*.5)*smoothstep(1.75,1.2,r.z+n*.4);
         al=mix(vec3(.80,.80,.79),uSirt,m);al*=mix(1.,mix(.94,.90,m)+mix(.06,.10,m)*k.z,ince*mix(1.,.55,bas));al*=.95+.10*texture(tNoise,r.xz*.7+r.y).b;al*=1.+(ip*.16+ip2*.10)*ince;float gz=length(vec2(r.z+4.32,(r.y-.62)*1.05));al*=mix(1.,.62,smoothstep(.30,.17,gz)*smoothstep(.30,.42,abs(r.x)));ro=.88;F0=vec3(.02);
         float bg=smoothstep(.6,-1.6,r.z)*smoothstep(.35,-.6,nr.y);em=vec3(1.,.66,.26)*KORG*(bg*.55+bas*.30);
       }else if(t==1){float u=sat((${GZ0.toFixed(2)}-r.z)/${GAGA.toFixed(2)});al=mix(vec3(.80,.43,.030),vec3(.86,.55,.10),smoothstep(.55,1.,u));if(vC.g>.5)al=mix(al,vec3(.68,.035,.012),smoothstep(.17,.10,length(vec2((u-.60)*1.25,(r.y-.13)*1.1))));else al*=1.-.85*smoothstep(.035,.015,length(vec2((u-.34)*.45,r.y-.43)));al*=.84+.30*texture(tNoise,r.zy*vec2(.5,2.4)).b;al*=1.-.22*smoothstep(.02,.0,abs(fract(u*3.+.2)-.5)*.1)*(1.-u);ro=mix(.38,.24,u);F0=vec3(.045);ao=max(ao,.75);}
       else if(t==2){float d=length(r.zy);float ga=atan(r.y,r.z);al=mix(vec3(.006),vec3(.86,.64,.20)*(.78+.34*texture(tNoise,vec2(ga*1.6,d*.35)).b)*mix(.72,1.12,smoothstep(.52,.80,d)),smoothstep(.50,.55,d));al=mix(al,vec3(.05,.025,.01),smoothstep(.80,.88,d));em+=vec3(1.)*(ambient(vec3(0.,1.,0.))*.5+uKeyCol*.10)*smoothstep(.17,.09,length(r.zy-vec2(-.24,.36)));al=mix(al,vec3(.42,.06,.02),smoothstep(.92,.95,d));ro=.05;F0=vec3(.05);ao=1.;}
       else if(t==3){al=vec3(.50,.10,.045);ro=.4;ao=.7;em=vec3(1.,.72,.34)*uAgiz*5.;}
       else{ro=.48;ao=1.;vec2 pu=fract(r.xz*vec2(16.,14.)+vec2(.5*floor(r.z*14.),0.))-.5;al*=(.80+.3*texture(tNoise,r.xz*2.).b)*mix(.72,1.05,smoothstep(.52,.34,length(pu)));}
       float sh=golge(vP,normalize(vN),gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al,ro,F0,ao,sh)+em;if(t==0){float hv=pow(1.-sat(dot(N,V)),2.5);c+=al*(ambient(N)*.13+uKeyCol*sh*.09*sat(dot(-V,uKeyDir)+.45))*hv;}
       oC=vec4(min(c,vec3(70.)),0.);}` });
    this.govde = katman(new THREE.Mesh(martiGeo(), this.gm), 0, 1, 2); this.govde.frustumCulled = false;
    // telekler ve kol örtüsü. aU: x enine −1..1 (kolda 0..1 ön kenardan arkaya), y boyuna 0..1, z tür (telek no; 60 kol), w kol üstünde +1 altında −1
    const nT = TELEK.length * 2 + KT, tot = nT * TU * TV + 2 * KS * KR; this.zp = new Float32Array(tot * 3); this.zn = new Float32Array(tot * 3); const zu = new Float32Array(tot * 4), ix = []; let k = 0;
    const ag = (n, m, f) => { const t0 = k; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) zu.set(f(i, j), k++ * 4); for (let i = 0; i + 1 < n; i++) for (let j = 0; j + 1 < m; j++) { const a = t0 + i * m + j, b = a + m; ix.push(a, b, a + 1, b, b + 1, a + 1); } };
    for (let s = 0; s < 2; s++) { TELEK.forEach((q, i) => ag(TV, TU, (a, b) => [b / (TU - 1) * 2 - 1, a / (TV - 1), q.no, i * .137])); ag(KS, KR, (i, j) => { const a = j / (KR - 1); return [Math.abs(a * 2 - 1), i / (KS - 1), 60, a < .5 ? 1 : -1]; }); } for (let i = 0; i < KT; i++) ag(TV, TU, (a, b) => [b / (TU - 1) * 2 - 1, a / (TV - 1), 40, i * .21]);
    const zg = new THREE.BufferGeometry(); zg.setAttribute('position', new THREE.BufferAttribute(this.zp, 3).setUsage(THREE.DynamicDrawUsage)); zg.setAttribute('normal', new THREE.BufferAttribute(this.zn, 3).setUsage(THREE.DynamicDrawUsage)); zg.setAttribute('aU', new THREE.BufferAttribute(zu, 4)); zg.setIndex(ix); this.zg = zg;
    this.zm = malzeme({ uniforms: u, side: THREE.DoubleSide, vertexShader: `in vec4 aU;out vec3 vP,vN;out vec4 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vU=aU;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;in vec4 vU;uniform vec3 uSirt;uniform float uKor;
      void main(){if(uGecis==0.&&distance(vP,uCam)<.05)discard;float u=vU.x,v=vU.y;int no=int(vU.z+.5);bool kol=no==60;
       if(!kol){float b=no<10?.70:no>20&&no<24?.62:.80,q=max(0.,(v-b)/(1.-b));float en=sqrt(max(0.,1.-q*q));float yr=texture(tNoise,vec2(v*1.7+vU.w*3.,vU.w*7.+step(0.,u)*.5)).r;en*=1.-.16*smoothstep(.60,.72,yr)*smoothstep(.25,.6,v);if(abs(u)>en||v>.995)discard;}
       GOLGE_CIK vec3 V=normalize(uCam-vP),N=normalize(vN);float yz=dot(N,V);bool ust=kol?vU.w>0.:yz>0.;if(yz<0.)N=-N;float uz=distance(vP,uCam)*8.,ince=smoothstep(70.,16.,uz);
       vec3 ak=vec3(.80,.80,.79),al;float gec=0.;
       if(kol){float s=v*26.,x=u*3.6;float sr=floor(x);float d=length(vec2((fract(s+.5*mod(sr,2.))-.5)*1.15,fract(x)*.95));float ke=smoothstep(1.02,.72,d);N=normalize(N+cross(N,V)*(fract(x)-.5)*.12*ince);al=ust?mix(ak,uSirt,smoothstep(.02,.09,u)):ak*vec3(.95,.96,.98);al*=mix(1.,.86+.14*ke,ince);al*=.96+.08*texture(tNoise,vec2(v*3.,u*.6)).b;}
       else{al=ust?uSirt:mix(ak,uSirt,.18)*.92;if(no==40)al=ak*(ust?1.:.93);if(no>20&&no<30){al=ust?uSirt*(no==22?1.05:no==24?.97:1.)*(.94+.12*fract(vU.w*17.3)):ak*.94;float uc=smoothstep(.70,.97,length(vec2(u*.8,v)));al=mix(al,mix(al,ak,.42),uc*(no==24?1.:.6));}
        if(no==20)al=mix(al,ak,smoothstep(.80,.85,v));
        if(no<10){float f=float(no);float b=.30+.105*f;float s=no<6?smoothstep(b-.015,b+.03,v+abs(u)*.05):0.;al=mix(al,vec3(.016,.017,.020)*(ust?1.:1.6),s);
          float ay=no==0?smoothstep(.115,.095,abs(v-.80)):no==1?smoothstep(.075,.055,abs(v-.86)):0.;al=mix(al,ak,ay);al=mix(al,ak,smoothstep(.950,.965,v)*step(1.,f));if(no>=6)al=mix(al,ak,smoothstep(.86,.90,v));}
        float yak=smoothstep(34.,12.,uz),bar=sin((v*46.-abs(u)*9.)*(no>20&&no<30?2.:4.2)+vU.w*40.);al*=1.+.032*bar*ince;N=normalize(N+cross(N,V)*bar*.022*yak);al=mix(al,al*1.5+.02,smoothstep(.030,.012,abs(u))*yak*(1.-v));al*=mix(1.,mix(.72,1.,smoothstep(.02,.07,abs(u))),ince*.7*(1.-smoothstep(.85,1.,v)));al*=mix(1.,mix(1.,.80,smoothstep(.72,1.,abs(u))),ince);gec=(1.-smoothstep(0.,.45,1.-v)*.35);}
       float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al,.90,vec3(.018),kol?1.:mix(.78,1.,smoothstep(.0,.5,v)),sh);
       // arkadan gelen güneş telekleri aydınlatır
       if(!kol){float ar=sat(dot(-N,uKeyDir));vec3 tr=al*vec3(1.,.93,.80);c+=uKeyCol*sh*tr*gec*(ar*.13+pow(sat(dot(-V,uKeyDir)),6.)*.05);c+=ambient(-N)*tr*.10;}
       {float hv=pow(1.-abs(yz),3.);c+=al*(ambient(N)*.10+uKeyCol*sh*.05*sat(dot(-V,uKeyDir)+.35))*hv;}oC=vec4(min(c,vec3(60.)),0.);}` });
    this.zar = katman(new THREE.Mesh(zg, this.zm), 0, 1, 2); this.zar.frustumCulled = false; SAHNE.add(this.govde, this.zar); for (const m of [this.govde, this.zar]) m.matrixAutoUpdate = false;
    this.poz = new V3(); this.yon = new Quat(); this.M = new M4(); this.atIlk = true; this.s = { fold: 0, yuk: 1, cene: 0, bakY: 0, bakX: 0, ayak: 0, donus: 0, dikme: 0, yay: 0 }; this.ucR = new V3(); this.ucL = new V3(); this.agizP = new V3(); this.agizD = new V3(0, 0, -1); this.kuyP = new V3(); this.ayakP = new V3(); this.zaman = Math.random() * 9;
  }
  // d: {faz, amp, fold, yuk, donus, dikme, cene, bakY, bakX, ayak, fren, hiz}
  guncelle(dt, d) {
    const B = this.b, s = this.s; this.zaman += dt; const k = (n, x, y, z) => B[KID[n]].rotation.set(x, y, z), f = d.faz, A = d.amp, sn = Math.sin(f), cs = Math.cos(f), t = this.zaman, W = d.fren || 0;
    for (const q of ['fold', 'yuk', 'cene', 'bakY', 'bakX', 'ayak', 'donus', 'dikme']) s[q] = damp(s[q], d[q] || 0, q === 'cene' ? 14 : q === 'fold' ? 5 : 6, dt); s.yay = damp(s.yay, Math.max(W, sat(Math.abs(d.donus || 0) * .9)), 4, dt); const vur = sat(sn) * A, kal = sat(-sn) * A;
    // gövde vuruşla salınır, kafa ufukta sabit kalır
    k('gogus', -.03 * cs * A, 0, 0); k('bel', .04 * Math.cos(f - .7) * A + W * .08, -s.donus * .05, 0); k('boyun', .10 * (1 - s.fold) + .03 * cs * A + s.bakX * .22 - W * .22, s.bakY * .30 + .02 * Math.sin(t * .53), -s.bakY * .06);
    k('kafa', -.12 * (1 - s.fold) + s.bakX * .26 - W * .24 + s.cene * .10, s.bakY * .42 + .03 * Math.sin(t * .37), -s.bakY * .12 + .02 * Math.sin(t * .7)); k('cene', -s.cene * .46, 0, 0);
    k('kuyruk', s.dikme * .28 + .05 * Math.cos(f - 1.2) * A - W * .30 + .02 * Math.sin(t * 1.1), -s.donus * .16, s.donus * .38); for (const a of 'RL') k('bacak' + a, -.10 + s.ayak * 1.15 + .02 * Math.sin(t * 1.7 + (a === 'R' ? 0 : 2)), 0, 0);
    // kanat iskeleti: süzülürken iç kanat yukarı, el hafif aşağı; yukarı çekişte bilek kırılır
    for (const [sg, a, tr] of [[1, 'R', d.kR || 0], [-1, 'L', d.kL || 0]]) {
      const fo = clamp(s.fold * .96 + kal * .42 + tr * .16 + .05, 0, 1), yk = s.yuk, titre = (1 - A) * .018 * Math.sin(t * 2.1 + sg) * (d.hiz || 1);
      B[KID['S' + a]].rotation.set(-.04 - .16 * vur + .16 * kal + W * .22, -sg * (.55 * fo - .10 * vur - .05 * W), sg * (lerp(.26 + .05 * (yk - 1), .12, s.fold) + A * (.66 * cs + .02) + titre), 'YZX');
      B[KID['E' + a]].rotation.set(0, sg * .86 * fo, sg * (.24 * A * Math.cos(f - .6) - .16 - .04 * s.fold), 'YZX'); B[KID['W' + a]].rotation.set(-.10 * vur, -sg * (1.12 * fo), sg * (.46 * A * Math.cos(f - 1.05) - .13 + .04 * yk + .02 * Math.sin(t * 1.3 + sg)), 'YZX');
    }
    this.kok.updateMatrixWorld(true); const m = new M4(); for (let i = 0; i < B.length; i++) { m.multiplyMatrices(B[i].matrixWorld, this.inv[i]); m.toArray(this.mat, i * 16); }
    this.M.compose(this.poz, this.yon, _mo); for (const q of [this.govde, this.zar]) { q.matrix.copy(this.M); q.matrixWorld.copy(this.M); }
    this.telekHesap(d, vur, kal, cs * A); const P = (n, x, y, z, o) => o.set(x, y, z).applyMatrix4(B[KID[n]].matrixWorld).applyMatrix4(this.M); P('kafa', 0, -.12, -2.85, this.agizP); P('kuyruk', 0, 0, 2.6, this.kuyP); P('bacakR', -BACAK[0], -.1, 2.3, this.ayakP); const a0 = P('kafa', 0, 0, 0, new V3()); this.agizD.copy(P('kafa', 0, -.10, -3, new V3())).sub(a0).normalize(); this.atIlk = false;
  }
  telekHesap(d, vur, kal, sal) {
    const B = this.b, zp = this.zp, zn = this.zn, T = this.zaman, hz = d.hiz || 1, s = this.s; let k = 0;
    const nk = (n, x = 0, y = 0, z = 0) => { const e = B[KID[n]].matrixWorld.elements; return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; }, ek = (n, c) => { const e = B[KID[n]].matrixWorld.elements; return [e[c * 4], e[c * 4 + 1], e[c * 4 + 2]]; };
    const bi = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, top = (a, x, b, y) => [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y], car = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cr = (P, t) => { const n = P.length - 1, i = Math.min(n - 1, Math.max(0, t | 0)), u = t - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(n, i + 2)], r = [0, 0, 0]; for (let q = 0; q < 3; q++) r[q] = b[q] + .5 * u * (c[q] - a[q] + u * (2 * a[q] - 5 * b[q] + 4 * c[q] - e[q] + u * (3 * (b[q] - c[q]) + e[q] - a[q]))); return r; };
    const dg = (P, t) => { const i = Math.min(P.length - 2, Math.max(0, t | 0)), u = t - i; return top(P[i], 1 - u, P[i + 1], u); };
    // tek telek: kökten yön boyunca, uca doğru yük altında kıvrılır
    const telek = (o, yon, yuk0, L, g, kiv, geri, sg, egik) => {
      const [yx, yy, yz] = yon, [ox, oy, oz] = o, [gx, gy, gz] = geri; let ex = yuk0[1] * yz - yuk0[2] * yy, ey = yuk0[2] * yx - yuk0[0] * yz, ez = yuk0[0] * yy - yuk0[1] * yx, l = 1 / (Math.sqrt(ex * ex + ey * ey + ez * ez) || 1); ex *= l; ey *= l; ez *= l;
      let ux = yy * ez - yz * ey, uy = yz * ex - yx * ez, uz = yx * ey - yy * ex; l = 1 / (Math.sqrt(ux * ux + uy * uy + uz * uz) || 1); ux *= l; uy *= l; uz *= l;
      for (let i = 0; i < TV; i++) {
        const v = i / (TV - 1), q = v * v, dar = g * (v < .25 ? .45 + 2.2 * v : 1), K = 2 * kiv * v, V = 2 * v; let tx = yx * L + ux * K + gx * V, ty = yy * L + uy * K + gy * V, tz = yz * L + uz * K + gz * V; l = 1 / (Math.sqrt(tx * tx + ty * ty + tz * tz) || 1); tx *= l; ty *= l; tz *= l;
        let wx = uy * tz - uz * ty, wy = uz * tx - ux * tz, wz = ux * ty - uy * tx; l = 1 / (Math.sqrt(wx * wx + wy * wy + wz * wz) || 1); wx *= l; wy *= l; wz *= l; const nx = ty * wz - tz * wy, ny = tz * wx - tx * wz, nz = tx * wy - ty * wx, Lv = L * v, kq = kiv * q;
        for (let m = 0; m < TU; m++) { const j = m / (TU - 1) * 2 - 1, y = kq + j * sg * egik - .018 * j * j, jd = j * dar, js = j * .16, p = k * 3; zp[p] = ox + yx * Lv + ux * y + gx * q + wx * jd; zp[p + 1] = oy + yy * Lv + uy * y + gy * q + wy * jd; zp[p + 2] = oz + yz * Lv + uz * y + gz * q + wz * jd; zn[p] = nx + wx * js; zn[p + 1] = ny + wy * js; zn[p + 2] = nz + wz * js; k++; }
      }
    };
    for (let e = 0; e < 2; e++) {
      const a = e ? 'L' : 'R', sg = e ? -1 : 1, fo = clamp(s.fold + kal * .40, 0, 1), zG = ek('gogus', 2), yG = ek('gogus', 1), yS = ek('S' + a, 1), yE = ek('E' + a, 1), yW = ek('W' + a, 1), zW = ek('W' + a, 2), hv = [(KAN.H[0] - KAN.W[0]) * sg, 0, KAN.H[2] - KAN.W[2]], H = nk('W' + a, ...hv), Wp = nk('W' + a), Ep = nk('E' + a), Sp = nk('S' + a);
      const yol = [nk('gogus', .22 * sg, .14, -.50), Sp, Ep, Wp, H], ust = [yG, bi(top(yG, .5, yS, .5)), bi(top(yS, .5, yE, .5)), bi(top(yE, .5, yW, .5)), yW], el = bi(top(H, 1, Wp, -1)), eg = bi(top(zW, 1, el, -ic(zW, el))), bur = -.06 + .20 * vur - .12 * kal;
      const aci = q => { const x = lerp(lerp(.10, .02, fo), lerp(1.18, .62, fo), Math.pow(q, .85)); return bi(top(el, Math.cos(x), eg, Math.sin(x))); }, arka = bi(top(zG, 1, yG, bur)), geriY = t => { if (t >= 3) return aci(4 - t); const q = smooth(1.7, 3, t), z = bi([arka[0] + sg * .10, arka[1], arka[2]]); return bi(top(z, 1 - q, aci(1), q)); };
      TELEK.forEach((q, i) => { const t = q.t, up = bi(dg(ust, t)), yo = geriY(t), kor = lerp(1.05, .12, sat((t - 3) * 1.1)) * (t < 3 ? 1 : 1), o = cr(yol, Math.min(t, 4)), ort = q.no > 20, ko = ort ? q.ko * (1 - .35 * fo) : lerp(.80, .10, smooth(2.7, 4, t)); for (let c = 0; c < 3; c++) o[c] += yo[c] * ko * (ort ? 1 : kor) + up[c] * (ort ? q.ust + .045 - .012 * (q.i % 2) : -.05 - .010 * (i % 2)); const elt = sat(t - 2.9), es = q.no < 10 ? 1 - q.no / 12 : .25; const kiv = (.10 + .10 * s.yuk + .95 * vur - .42 * kal) * es * lerp(.35, 1, elt) + .02 * hz * Math.sin(T * 9 + i * 1.3 + e) - (q.no >= 10 ? .16 : 0); if (ort) { const kal2 = (d.fren || 0) * (q.no === 23 ? .55 : .10) + .012 * hz * Math.sin(T * 11 + i * 2.1); telek(o, q.no === 23 ? bi(top(el, .82, eg, .57)) : yo, up, q.L, q.g, (q.no === 24 ? -.20 : -.11) + kal2, [0, 0, 0], sg, .012); return; } const L = q.L * (1 - .10 * fo * (q.no >= 20 ? 1 : 0)); const ge = top(eg, q.no < 10 ? .42 * es * (1 - fo * .7) : 0, eg, 0); telek(o, yo, up, L, q.g, kiv, ge, sg, .030); if (q.no === 1) { const p = (k - 1 - (TU >> 1)) * 3; (e ? this.ucL : this.ucR).set(zp[p], zp[p + 1], zp[p + 2]).applyMatrix4(this.M); } });
      // kol örtüsü: ön kenar yuvarlak, arkaya incelen kesit
      const t0 = k, yr = (KR - 1) / 2; for (let i = 0; i < KS; i++) { const t = i / (KS - 1) * 4.06, tt = Math.min(t, 4), o = cr(yol, tt), up = bi(dg(ust, tt)), yo = geriY(tt), ilr = bi(top(cr(yol, Math.min(4, tt + .06)), 1, cr(yol, Math.max(0, tt - .06)), -1)); let ar = bi(top(yo, 1, ilr, -ic(yo, ilr) * smooth(2.4, 3.6, tt))); const son = 1 - Math.pow(sat((t - 3.5) / .56), 3) * .92, ch = (tt < 2 ? lerp(2.25, 1.92, tt / 2) : tt < 3 ? lerp(1.92, 1.62, tt - 2) : lerp(1.62, .62, tt - 3)) * son, on = lerp(.42, .16, sat(tt / 4)) * lerp(.15, 1, smooth(.4, 2.1, tt)) * son * (1 - .75 * fo * smooth(2.3, 2.9, tt)), ka = lerp(.40, .085, Math.pow(sat(tt / 3.8), .8)) * lerp(.45, 1, smooth(.5, 1.9, tt)) * son; for (let j = 0; j < KR; j++) { const h = j / (KR - 1) * 2 - 1, x = Math.pow(Math.abs(h), 1.55), yy = h < 0 ? 1 : -1, ks = ka * (2.6 * Math.sqrt(x) * (1 - x) * .72 + .06 * (1 - x)) * (yy > 0 ? 1 : .62), cam = .10 * Math.sin(PI * x) * ch * .5, p = k * 3; for (let c = 0; c < 3; c++) zp[p + c] = o[c] + ar[c] * (x * ch - on) + up[c] * (yy * ks + cam); k++; } }
      for (let i = 0; i < KS; i++) for (let j = 0; j < KR; j++) { const q = (x, y) => (t0 + clamp(x, 0, KS - 1) * KR + clamp(y, 0, KR - 1)) * 3, a0 = q(i - 1, j), a1 = q(i + 1, j), b0 = q(i, j - 1), b1 = q(i, j + 1), n = car([zp[b1] - zp[b0], zp[b1 + 1] - zp[b0 + 1], zp[b1 + 2] - zp[b0 + 2]], [zp[a1] - zp[a0], zp[a1 + 1] - zp[a0 + 1], zp[a1 + 2] - zp[a0 + 2]]), l = (Math.hypot(...n) || 1) * -sg, o = q(i, j); zn[o] = n[0] / l; zn[o + 1] = n[1] / l; zn[o + 2] = n[2] / l; }
    }
    // kuyruk yelpazesi: dönüşte ve frende açılır
    const x = ek('kuyruk', 0), y = ek('kuyruk', 1), z = ek('kuyruk', 2), ac = lerp(.20, .62, s.yay) * (1 - s.fold * .55); for (let i = 0; i < KT; i++) { const u = (i / (KT - 1) * 2 - 1), sr = i % 2 ? u : -u, r = Math.sin(sr * ac), o = nk('kuyruk', sr * .30, .02 - Math.abs(sr) * .05, .10), yo = bi([z[0] * Math.cos(sr * ac) + x[0] * r, z[1] * Math.cos(sr * ac) + x[1] * r, z[2] * Math.cos(sr * ac) + x[2] * r]), up = bi(top(y, 1, x, sr * .10)); for (let c = 0; c < 3; c++) o[c] -= y[c] * Math.abs(sr) * .05; telek(o, yo, up, 2.75 - .12 * Math.abs(sr), .34, -.05 + .03 * Math.sin(T * 7 + i) * hz * .5, [0, 0, 0], sr < 0 ? 1 : -1, .02); }
    this.zg.attributes.position.needsUpdate = true; this.zg.attributes.normal.needsUpdate = true;
  }
}

// ─────────────────────────────────────────────────────────────
//  BULUTLAR: içinden uçulabilen hacimsel katman
// ─────────────────────────────────────────────────────────────
const BY0 = 600, BY1 = 1380;
const GL_CIRRUS = /* glsl */`
// yüksek ince bulut: güneş battıktan sonra bile alttan kızarır
vec3 sirrus(vec3 c,vec3 d){if(d.y<.015)return c;vec2 p=(uCam.xz*.2+d.xz/(d.y+.045)*6200.);vec2 w=vec2(texture(tNoise,p/52000.).r,texture(tNoise,p/47000.+.4).r)-.5;p+=w*2600.;p+=uBulut.yz*2.;
 float a=textureLod(tNoise,vec2(p.x*.32+p.y*.2,p.y-p.x*.3)/21000.,0.).r,b=textureLod(tNoise,vec2(p.x*.5+p.y*.4,p.y*1.3-p.x*.6)/7600.,0.).a,e=textureLod(tNoise,p/60000.,0.).r;float k=smoothstep(.50,.98,a*.66+b*.12+e*.34)*smoothstep(.015,.16,d.y);
 float m=dot(d,uKeyDir);vec3 l=uCirrusCol*(mix(.045,.13,smoothstep(.1,.6,uGece))+.10*pow(sat(m*.5+.5),6.)+.35*pow(sat(m),60.))+gokRenk(vec3(0.,1.,0.))*.9;return mix(c,l,k*.72);}
`;
const GL_BUL = GL.hepsi + /* glsl */`
uniform sampler3D tVol; const float Y0=${BY0}.,Y1=${BY1}.;
float yog(vec3 p,bool ince,float uz){float h=(p.y-Y0)/(Y1-Y0);if(h<=0.||h>=1.)return 0.;float o=bulutOrtu(p.xz);if(o<=.02)return 0.;
 float ust=.30+.68*o;float prof=smoothstep(0.,.07,h)*(1.-smoothstep(ust*.45,ust,h));if(prof<=0.)return 0.;vec3 q=vec3(p.x+uBulut.y,p.y*1.1,p.z+uBulut.z);float n=textureLod(tVol,q/2300.,0.).r,m=textureLod(tVol,q/1130.+.31,0.).b;n=sat((n*.72+m*.42-.30)/.52);
 float d=sat(remap(n*(.35+.65*prof),1.-o,1.,0.,1.))*prof;if(d<=0.)return 0.;
 if(ince){float w=textureLod(tVol,q/520.+vec3(0.,-uTime*.0012,0.),0.).g,w2=textureLod(tVol,q/170.+.5,0.).g;float e=w*.60+w2*.40;if(uz<4200.){float w3=textureLod(tVol,q/61.+vec3(uTime*.004,.2,0.),0.).g;e=mix(e,w3,.34*smoothstep(4200.,900.,uz));}e=mix(1.-e,e,sat(h*5.))*.52;d=sat(remap(d,e*(1.-d*.55),1.,0.,1.));}
 return d;}
float hg(float c,float g){float g2=g*g;return (1.-g2)/(4.*PI*pow(1.+g2-2.*g*c,1.5));}
vec4 yuruyus(vec3 ro,vec3 rd,float tm,float j,int adim,float mz){
 float a=(Y0-ro.y)/rd.y,b=(Y1-ro.y)/rd.y;float t0=max(min(a,b),0.),t1=min(max(a,b),min(tm,mz));if(abs(rd.y)<1e-4){if(ro.y<Y0||ro.y>Y1)return vec4(0.,0.,0.,1.);t0=0.;t1=min(tm,mz);}if(t1<=t0)return vec4(0.,0.,0.,1.);
 float T=1.;vec3 S=vec3(0.);float c=dot(rd,uKeyDir);vec3 au=ambient(vec3(0.,1.,0.))/PI,ad=ambient(vec3(0.,-1.,0.))/PI;vec3 puf=pusRenk(rd);
 float ds0=24.;float t=t0+j*ds0*(1.+t0/1400.)*2.2;
 bool ince=false;int bos=0;
 for(int i=0;i<adim;i++){if(t>t1||T<.012)break;vec3 p=ro+rd*t;float ds=ds0*(1.+t/1400.);float d=yog(p,ince,t);
  if(!ince){if(d>0.){ince=true;bos=0;t=max(t-ds*2.05,t0);}else t+=ds*2.2;continue;}
  if(d<=.001){if(++bos>3)ince=false;t+=ds;continue;}bos=0;
  float od=0.,st=26.;vec3 q=p;for(int k=0;k<5;k++){q+=uKeyDir*st;od+=yog(q,k<2,1e4)*st;st*=1.75;}od*=.052;
  float h=(p.y-Y0)/(Y1-Y0);vec3 L=vec3(1.,.50,.22)*uGuc*uGece*.012*(1.-h)*(1.-h);float A=1.,B=1.,C=1.;for(int k=0;k<3;k++){L+=uCloudCol*A*(hg(c,.78*C)*.65+hg(c,-.22*C)*.35)*exp(-od*B);A*=.55;B*=.32;C*=.5;}
  L*=mix(1.,1.-exp(-d*26.),.55)*2.5;vec3 gk=mix(ad*.9,au*1.35,sat(h*1.35+.12));gk=mix(vec3(dot(gk,vec3(.3,.5,.2))),gk,.75);L+=gk*mix(vec3(1.),vec3(.40,.47,.60),uGece*uGece*uGece)*(.45+.55*exp(-d*3.))*.86;
  float af=exp(-pusOD(ro,rd,t)*.9-t*2.4e-5);L=mix(puf,L,af);
  float sg=d*.052*ds,tr=exp(-sg);S+=T*(1.-tr)*L;T*=tr;t+=ds;}
 T=T<.02?0.:T;return vec4(S,T);}
`;
class Bulutlar {
  constructor(tVol) {
    this.sira = 0; this.tVol = { value: tVol }; const K = this.K = { tVol: this.tVol, tDepth: { value: null }, uInvP: { value: new M4() }, uCamW: { value: new M4() }, uPVP: { value: new M4() }, uNF: { value: new V2() }, tGec: { value: null }, uKar: { value: 0 }, uSifir: { value: 1 }, uAtla: { value: 0 }, uRes: { value: new V2() } };
    this.mat = fsMat(GL_BUL + `in vec2 vUv;out vec4 o;uniform sampler2D tDepth;uniform mat4 uInvP,uCamW;uniform vec2 uNF;uniform float uKar;
     void main(){vec4 v=uInvP*vec4(vUv*2.-1.,1.,1.);vec3 vd=normalize(v.xyz/v.w);vec3 rd=normalize(mat3(uCamW)*vd);float z=texture(tDepth,vUv).r;float tm=1e9;if(z<1.){float vz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));tm=vz/-vd.z;if(tm<260.)tm=1e9;}
     float j=fract(ign(gl_FragCoord.xy)+uKar*.61803);o=yuruyus(uCam,rd,tm,j,${Q.bAdim},19000.);}`, K);
    this.tem = fsMat(GL_BUL + `in vec2 vUv;out vec4 o;uniform sampler2D tDepth,tGec;uniform mat4 uInvP,uCamW,uPVP;uniform float uSifir,uAtla;uniform vec2 uRes;
     vec4 kesk(sampler2D t,vec2 u,vec2 R){vec2 p=u*R,c=floor(p-.5)+.5,f=p-c,f2=f*f,f3=f2*f;vec2 a=-.5*f3+f2-.5*f,b=1.5*f3-2.5*f2+1.,d=-1.5*f3+2.*f2+.5*f,e=.5*f3-.5*f2,m=b+d;vec2 q0=(c-1.)/R,q1=(c+d/m)/R,q2=(c+2.)/R;vec4 s=texture(t,vec2(q1.x,q0.y))*(m.x*a.y)+texture(t,vec2(q0.x,q1.y))*(a.x*m.y)+texture(t,q1)*(m.x*m.y)+texture(t,vec2(q2.x,q1.y))*(e.x*m.y)+texture(t,vec2(q1.x,q2.y))*(m.x*e.y);float w=m.x*a.y+a.x*m.y+m.x*m.y+e.x*m.y+m.x*e.y;return max(s/w,0.);}
     void main(){vec4 c=texture(tDepth,vUv);if(uSifir>.5){o=c;return;}vec4 a=c,b=c,m1=c,m2=c*c;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){if(x==0&&y==0)continue;vec4 s=texture(tDepth,vUv+vec2(x,y)/uRes);m1+=s;m2+=s*s;}m1/=9.;m2/=9.;vec4 sd=sqrt(max(m2-m1*m1,0.));a=m1-sd*1.6;b=m1+sd*1.6;
     vec4 v=uInvP*vec4(vUv*2.-1.,1.,1.);vec3 rd=normalize(mat3(uCamW)*(v.xyz/v.w));float t=5000.;if(uCam.y<Y0)t=(Y0+150.-uCam.y)/max(rd.y,.03);else if(uCam.y>Y1)t=(uCam.y-Y1+150.)/max(-rd.y,.03);else t=900.;t=clamp(t,200.,12000.);
     vec4 q=uPVP*vec4(uCam+rd*t,1.);vec2 u=q.xy/q.w*.5+.5;if(q.w<=0.||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))){o=m1;return;}vec4 h=kesk(tGec,u,uRes);if(uAtla>.5){o=vec4(h.rgb,min(h.a,1.));return;}o=mix(clamp(h,a,b),c,${HAFIF ? '.14' : '.09'});}`, K);
    // su ve pul yansımaları için gökyüzü kubbesi
    this.kub = hedef(768, 192, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping }); U.tDome.value = this.kub.texture; this.dilim = 0;
    this.kubM = fsMat(GL_BUL + GL_CIRRUS + `in vec2 vUv;out vec4 o;void main(){float az=(vUv.x-.5)*2.*PI,el=vUv.y*vUv.y*PI*.5;vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));vec3 c=gokRenk(d);c=sirrus(c,d);vec4 b=yuruyus(vec3(uCam.x,min(uCam.y,500.),uCam.z),d,1e9,.5,48,15000.);o=vec4(c*b.a+b.rgb,1.);}`, { tVol: this.tVol });
  }
  boyut(w, h) { // çözünürlük değişince biriken bulut görüntüsü yeni boya taşınır, gökyüzü kumlanmaz
    const W = Math.max(64, Math.round(w * Q.bulut)), H = Math.max(36, Math.round(h * Q.bulut)), e = this.g0; if (e && e.width === W && e.height === H) return; this.ham?.dispose(); this.g1?.dispose(); for (const k of ['ham', 'g0', 'g1']) this[k] = hedef(W, H); this.K.uRes.value.set(W, H);
    if (e && !this.K.uSifir.value) { this.kopM ||= fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;void main(){o=texture(tMain,vUv);}`, { tMain: { value: null } }); this.kopM.uniforms.tMain.value = e.texture; fsCiz(this.kopM, this.g0); fsCiz(this.kopM, this.ham); } else this.K.uSifir.value = 1; e?.dispose();
  }
  kubbe(hepsi) {
    const n = hepsi ? 1 : 8, w = 768 / n; this.kub.scissorTest = !hepsi; this.kub.scissor.set(this.dilim * w, 0, w, 192); this.kub.texture.generateMipmaps = hepsi || this.dilim === n - 1 || this.dilim === 3;
    fsCiz(this.kubM, this.kub); this.dilim = (this.dilim + 1) % n; }
  guncelle(depth, cam, pvp, kare) {
    const u = this.K; u.uKar.value = kare % 64; u.uInvP.value.copy(cam.projectionMatrixInverse); u.uCamW.value.copy(cam.matrixWorld); u.uNF.value.set(cam.near, cam.far); u.uPVP.value.copy(pvp);
    const atla = HAFIF && this.sira++ & 1 && !u.uSifir.value; u.uAtla.value = atla ? 1 : 0; u.tDepth.value = depth; if (!atla) fsCiz(this.mat, this.ham); u.tDepth.value = this.ham.texture; u.tGec.value = this.g0.texture; fsCiz(this.tem, this.g1);[this.g0, this.g1] = [this.g1, this.g0]; u.uSifir.value = 0; }
}

// ─────────────────────────────────────────────────────────────
//  PARÇACIKLAR: ateş, duman, serpinti, kıvılcım, havai fişek, rüzgâr
// ─────────────────────────────────────────────────────────────
const PR = { ATES: 0, DUMAN: 1, KOR: 2, SERPINTI: 3, DAMLA: 4, RUZGAR: 5, FISEK: 6, BUHAR: 7, KIYMIK: 8, ALEV: 9, ISIN: 10 };
class Parcaciklar {
  constructor(n = 7000) {
    this.n = n; this.i = 0; this.d = Array.from({ length: n }, () => ({ a: 2, o: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, b: 0, t: 0, h: 0, sr: 0, g: 0, c: 0 })); const I = k => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); return a; };
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = I(); this.B = I(); this.C = I(); g.setAttribute('iA', this.A); g.setAttribute('iB', this.B); g.setAttribute('iC', this.C); g.instanceCount = 0;
    this.m = malzeme({ uniforms: { tDepth: { value: null }, uNF: { value: new V2() }, uRes: { value: new V2() } }, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: GL.temel + `uniform vec3 uCam;in vec4 iA,iB,iC;out vec2 vQ;out vec4 vK;out vec3 vP;out float vZ;void main(){vec3 p=iA.xyz;float s=iA.w;int t=int(iC.x+.5);vec4 v=viewMatrix*vec4(p,1.);vQ=position.xy;vec2 q=position.xy;
        if(t==2||t==4||t==5||t==6){vec3 d=mat3(viewMatrix)*iB.xyz;vec2 e=d.xy;float L=length(e);vec2 a=L>1e-4?e/L:vec2(1.,0.),b=vec2(-a.y,a.x);float uz=t==5?1.:t==4?.030:.045;v.xyz+=d*(q.x*.5)*uz;v.xy+=b*q.y*s+a*q.x*s;}else{if(t==8)q.y*=.10+.16*fract(iC.y*7.);float r=iC.y*6.28+iB.w*(iC.y-.5)*(t==0?2.5:t==8?46.:t==9?.9:1.2);if(t==9)r=(iC.y-.5)*1.1;float c=cos(r),n=sin(r);v.xy+=mat2(c,n,-n,c)*q*s;}
        vK=vec4(iC.x,iC.y,iB.w,iC.z);vP=p;vZ=-v.z;gl_Position=projectionMatrix*v;}`,
      fragmentShader: GL.hepsi + /* glsl */`layout(location=0) out vec4 oC;in vec2 vQ;in vec4 vK;in vec3 vP;in float vZ;uniform sampler2D tDepth;uniform vec2 uNF,uRes;
      void main(){int t=int(vK.x+.5);float a=vK.z,sd=vK.y;vec2 u=gl_FragCoord.xy/uRes;float z=texture(tDepth,u).r;float sz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));float yum=t==0||t==7||t==3||t==9||t==10?2.2:t==1?4.:.15;float f=sat((sz-vZ)/yum)*smoothstep(.6,3.5,vZ);if(f<=0.)discard;float r=length(vQ);vec4 o=vec4(0.);
       if(t==0){float n=texture(tNoise,vQ*.17+vec2(sd*7.,sd*3.-a*.55)).g,n2=texture(tNoise,vQ*.42+vec2(sd*3.,-a*1.1)).b;float k=1.-r;float e=smoothstep(a*1.05-.12,a*1.05+.42,k*.9+n*.55+n2*.22-.32)*smoothstep(1.,.55,r);float T=sat(e*1.15-a*1.05+.30*n-.08);vec3 c=mix(vec3(.70,.030,.002),vec3(1.,.20,.016),smoothstep(.1,.5,T));c=mix(c,vec3(1.,.60,.17),smoothstep(.45,1.,T));o=vec4(c*e*(1.25+3.4*T*T)*vK.w*smoothstep(1.,.75,a),e*.52*(1.-a));}
       else if(t==1||t==7){float n=texture(tNoise,vQ*.14+sd*5.+a*.05).r,n2=texture(tNoise,vQ*.3-sd*3.).g;float k=smoothstep(1.,.15,r+ (n-.5)*.7)*(.45+.8*n2);float al=k*(t==1?(vK.w>1.25?.34:.20):.26)*smoothstep(0.,.12,a)*(1.-a)*vK.w;vec3 l=ambient(vec3(0.,1.,0.))/PI*.8+uKeyCol*.11*(.4+.6*pow(sat(dot(normalize(vP-uCam),uKeyDir)),4.)*3.);o=vec4(l*(t==1?vec3(.24,.22,.21)*(vK.w>1.25?.17:1.):vec3(.95))*al,al);}
       else if(t==2){float k=smoothstep(1.,.0,r);o=vec4(mix(vec3(1.,.5,.12),vec3(1.,.12,.02),a)*k*(1.-a)*14.*vK.w,0.);}
       else if(t==3){float n=texture(tNoise,vQ*.3+sd*9.).b,n2=texture(tNoise,vQ*.11+sd*4.+a*.1).g;float n3=texture(tNoise,vQ*.62+sd*13.+vec2(0.,a*.2)).b;float k=smoothstep(1.,.0,r+(n2-.5)*1.1);k*=k*.35+.65*smoothstep(.42+a*.22,.78,n*.55+n3*.62);float al=k*.62*(1.-a)*(1.-a)*vK.w;vec3 l=ambient(vec3(0.,1.,0.))/PI*1.35+uKeyCol*(.13+.60*pow(sat(dot(normalize(vP-uCam),uKeyDir)),5.));o=vec4(l*al,al);}
       else if(t==4){float k=smoothstep(1.,.1,r);vec3 l=ambient(vec3(0.,1.,0.))/PI*1.3+uKeyCol*(.20+1.1*pow(sat(dot(normalize(vP-uCam),uKeyDir)),7.));float al=k*.6*(1.-a);o=vec4(l*al,al);}
       else if(t==5){float k=smoothstep(1.,0.,abs(vQ.y))*smoothstep(1.,.2,abs(vQ.x));float al=k*sin(a*PI)*.055*vK.w;vec3 l=ambient(vec3(0.,1.,0.))/PI*1.8+uKeyCol*.05;o=vec4(l*al,al);}
       else if(t==9){vec2 w=vQ*.21+vec2(sd*7.,sd*3.);float n=texture(tNoise,w+vec2(0.,-a*.42)).g,n2=texture(tNoise,vQ*.55+vec2(sd*5.,sd*11.-a*1.3)).b,n3=texture(tNoise,vQ*.09+sd*9.).r;vec2 q=vQ*vec2(1.+.35*max(vQ.y,0.),.92);float d=1.-length(q)+(n-.5)*1.25+(n2-.5)*.55+(n3-.5)*.4;d*=smoothstep(1.,.72,r);float e=smoothstep(.12+a*.62,.42+a*.75,d);float T=sat((d-.30-a*.75)*1.5+.10);vec3 c=mix(vec3(.42,.018,.002),vec3(1.,.17,.012),smoothstep(.0,.32,T));c=mix(c,vec3(1.,.52,.12),smoothstep(.30,.95,T));o=vec4(c*e*(.55+4.2*T*T)*vK.w*smoothstep(1.,.7,a),e*.62*(1.-a*.8)*smoothstep(1.,.8,a));}
       else if(t==10){float n=texture(tNoise,vQ*.16+vec2(sd*7.,sd*3.-a*.4)).g;float k=smoothstep(1.,0.,r);k=k*k*(.55+.9*n);vec3 c=mix(vec3(1.,.70,.28),vec3(1.,.40,.07),smoothstep(.0,.6,a));float g=smoothstep(0.,.06,a)*(1.-a)*(1.-a);o=vec4(c*k*g*2.3*vK.w,k*g*.12);}
       else if(t==8){vec3 l=ambient(vec3(0.,1.,0.))/PI+uKeyCol*.12*(.4+sd);float n=texture(tNoise,vQ*vec2(.05,.4)+sd*7.).b;float al=1.-smoothstep(.8,1.,a);o=vec4((vec3(.16,.105,.062)*(.45+1.1*n)*l+vec3(1.,.22,.03)*step(.72,sd)*smoothstep(.55,.0,a)*n*1.4)*al,al);}
       else{float k=smoothstep(1.,0.,r);vec3 c=.5+.5*cos(6.283*(vK.w+vec3(0.,.33,.67)));c=mix(c,vec3(1.,.72,.35),.35);float b=(1.-a)*(1.-a);float ti=.65+.35*sin(uTime*40.+sd*90.);o=vec4(c*k*b*ti*26.,0.);}
       oC=vec4(min(o.rgb*f,vec3(60.)),o.a*f);}` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.sahne = new THREE.Scene(); this.sahne.add(this.mesh);
  }
  ekle(t, x, y, z, vx, vy, vz, omur, s, b = 0, sr = 0, g = 0, c = 1) { const p = this.d[this.i]; this.i = (this.i + 1) % this.n; p.t = t; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.a = 0; p.o = omur; p.s = s; p.b = b; p.sr = sr; p.g = g; p.h = Math.random(); p.c = c; return p; }
  guncelle(dt) {
    let k = 0; const A = this.A.array, B = this.B.array, C = this.C.array; for (const p of this.d) { if (p.a >= 1) continue; p.a += dt / p.o; if (p.a >= 1) continue; const e = Math.exp(-p.sr * dt); p.vx *= e; p.vy = p.vy * e - p.g * dt; p.vz *= e; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < .2 && p.t !== 0) { if (p.t === 4) { p.a = 1; continue; } p.y = .2; p.vy = Math.abs(p.vy) * .1; } p.s += p.b * dt; const o = k * 4; A[o] = p.x; A[o + 1] = p.y; A[o + 2] = p.z; A[o + 3] = p.s; B[o] = p.vx; B[o + 1] = p.vy; B[o + 2] = p.vz; B[o + 3] = p.a; C[o] = p.t; C[o + 1] = p.h; C[o + 2] = p.c; k++; }
    this.g.instanceCount = k; for (const a of [this.A, this.B, this.C]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * 4); a.needsUpdate = true; }
  }
  ciz() { if (!this.g.instanceCount) return; const u = this.m.uniforms; u.tDepth.value = SON.ana.depthTexture; u.uNF.value.set(KAM.near, KAM.far); u.uRes.value.set(SON.w, SON.h); const a = R.autoClear; R.autoClear = false; R.setRenderTarget(SON.comp); R.render(this.sahne, KAM); R.autoClear = a; }
}
let PRC; function parcacikCiz() { PRC?.ciz(); }

// ─────────────────────────────────────────────────────────────
//  BOĞAZ'IN HAYATI: vapurlar, tankerler, yelkenliler, martılar, yunuslar
// ─────────────────────────────────────────────────────────────
function tekneGovde(B, L, W, H, ust, alt, su = -1.6) { const n = 22, K = []; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, x = t * L / 2, k = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), t > 0 ? 2.3 : 5)), .62), w = W / 2 * k + .02, y = H + (t > 0 ? Math.pow(t, 2.4) * H * .55 : t * t * H * .12); K.push([x + (t > .7 ? (t - .7) * L * .05 : 0), w, y, x]); } for (let i = 0; i < n; i++) { const a = K[i], b = K[i + 1]; for (const s of [-1, 1]) { const q = (p0, p1, p2, p3, r) => s > 0 ? B.dort(p0, p1, p2, p3, r, MZ.BOYA) : B.dort(p1, p0, p3, p2, r, MZ.BOYA); const m = H * .22; q([a[3], su, s * a[1] * .72], [b[3], su, s * b[1] * .72], [b[3], m, s * b[1] * .95], [a[3], m, s * a[1] * .95], alt); q([a[3], m, s * a[1] * .95], [b[3], m, s * b[1] * .95], [b[0], b[2], s * b[1]], [a[0], a[2], s * a[1]], ust); } B.dort([a[0], a[2] - .5, a[1]], [b[0], b[2] - .5, b[1]], [b[0], b[2] - .5, -b[1]], [a[0], a[2] - .5, -a[1]], [.36, .28, .20], MZ.BOYA); } }
const TEKNE_TIP = {
  vapur(B) { const Bz = [.86, .85, .82]; B.f = .10; tekneGovde(B, 58, 11.5, 3.6, Bz, [.035, .04, .06]); B.kutu(-1, 3.1, 0, 46, 3.1, 10.4, Bz, MZ.PENCERE, 0); B.kutu(-1, 6.2, 0, 50, .3, 11.4, Bz, MZ.BOYA); B.kutu(-2, 6.5, 0, 38, 2.9, 9.2, Bz, MZ.PENCERE, 0); B.kutu(-2, 9.4, 0, 43, .3, 10.6, [.80, .78, .72], MZ.BOYA); B.kutu(13, 9.7, 0, 6.5, 2.7, 7.4, Bz, MZ.PENCERE, 0); B.kutu(13, 12.4, 0, 7.6, .3, 8.4, Bz, MZ.BOYA); B.torna(-1, 9.6, 0, [[2.1, 0], [1.9, 6.2], [2.0, 6.3]], 18, [.78, .50, .06], MZ.BOYA); B.torna(-1, 15.8, 0, [[2.05, 0], [1.95, 1.5], [1.2, 1.6]], 18, [.03, .03, .035], MZ.BOYA); B.kutu(-17, 9.7, 0, 7, .15, 8, [.7, .2, .06], MZ.BOYA); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { B.kutu(-20 + i * 4.6, 6.9, s * 5.75, 1, 1, .1, [.8, .20, .04], MZ.BOYA); } for (let i = 0; i < 14; i++) for (const s of [-1, 1]) B.kutu(-24 + i * 3.6, 5.7, s * 5.75, .5, .22, .12, [1, .72, .38], MZ.ISIK); B.kutu(10, 9.7, 0, .16, 9, .16, Bz, MZ.BOYA); B.dort([-26.5, 6.8, 0], [-29.5, 6.6, .5], [-29.5, 8.4, .5], [-26.5, 8.6, 0], [.75, .02, .03], MZ.BOYA); B.kutu(-26.5, 3, 0, .1, 5.7, .1, Bz, MZ.BOYA); B.f = 0; },
  tanker(B) { B.f = .1; tekneGovde(B, 168, 26, 9, [.07, .10, .16], [.30, .045, .035], -3); B.kutu(-62, 8, 0, 20, 16, 22, [.82, .82, .80], MZ.PENCERE, 0); B.kutu(-64, 24, 0, 12, 4, 25, [.82, .82, .80], MZ.PENCERE, 0); B.torna(-74, 8, 0, [[3, 0], [2.6, 19]], 12, [.10, .22, .42], MZ.BOYA); const kr = [[.42, .10, .06], [.10, .22, .34], [.38, .30, .08], [.30, .32, .32], [.10, .28, .16]]; const r = mulberry(8); for (let i = 0; i < 9; i++) for (let j = -2; j <= 2; j++) { const h = 1 + Math.floor(r() * 4); for (let k = 0; k < h; k++) B.kutu(-43 + i * 13, 8.6 + k * 2.9, j * 4.5, 12.2, 2.75, 4.2, kr[Math.floor(r() * 5)], MZ.BOYA); } B.f = 0; },
  balikci(B) { tekneGovde(B, 12, 4, 1.5, [.10, .28, .46], [.45, .06, .04], -.6); B.kutu(-1.5, 1, 0, 3.2, 2.4, 2.4, [.85, .84, .80], MZ.PENCERE, 0); B.kutu(-1.5, 3.4, 0, 3.8, .15, 2.9, [.6, .12, .06], MZ.BOYA); B.kutu(1.5, 1, 0, .12, 5, .12, [.4, .3, .2], MZ.BOYA); B.kutu(1.5, 5.6, 0, .4, .4, .4, [1, .8, .5], MZ.ISIK); },
  yelkenli(B) { tekneGovde(B, 13, 3.8, 1.3, [.88, .87, .84], [.05, .09, .22], -.7); B.kutu(-.5, .9, 0, 5, .9, 2.2, [.85, .84, .8], MZ.PENCERE, 0); B.kutu(.6, 1, 0, .16, 17, .16, [.7, .7, .7], MZ.BOYA); const y = [.93, .91, .86]; B.dort([.3, 2.4, 0], [-5.6, 2.3, 1.1], [-2.2, 8.5, .8], [.3, 17.4, 0], y, MZ.BOYA); B.dort([.9, 15.5, 0], [6.2, 1.8, 0], [3.0, 2.4, .9], [1.6, 8, .5], y, MZ.BOYA); },
};
const ORTA = [[40.965,28.992],[41.000,28.9975],[41.016,28.9965],[41.029,29.004],[41.0385,29.017],[41.0447,29.0335],[41.0545,29.0425],[41.0660,29.0500],[41.0745,29.0512],[41.0830,29.0612],[41.0915,29.0630],[41.1015,29.0610],[41.1140,29.0745],[41.1290,29.0800],[41.1400,29.0665],[41.1480,29.0610],[41.1700,29.0735],[41.1950,29.1085]];
class Canlilar {
  constructor() {
    const geo = {}; for (const k in TEKNE_TIP) { const B = new Yapici(); TEKNE_TIP[k](B); geo[k] = B.geo(); } this.t = []; const ek = (tip, yol, hiz, bas, olc = tip === 'vapur' ? .8 : 1) => { const c = new THREE.CatmullRomCurve3(yol.map(p => new V3(p[0], 0, p[1])), true, 'centripetal'); c.arcLengthDivisions = 400; const m = katman(new THREE.Mesh(geo[tip], yapiMalzemesi()), 0, 1, 2); m.scale.setScalar(olc); m.frustumCulled = true; SAHNE.add(m); this.t.push({ tip, c, L: c.getLength(), hiz, u: bas, m, boy: { vapur: 58, tanker: 168, balikci: 12, yelkenli: 13 }[tip] * olc, kor: 0, x: 0, z: 0, yon: 0 }); };
    const gidis = (a, b, g) => { const A = LL(...a), B = LL(...b), dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), nx = -dz / l * g, nz = dx / l * g; const q = t => [A[0] + dx * t, A[1] + dz * t]; return [[q(.06)[0] + nx, q(.06)[1] + nz], [q(.35)[0] + nx, q(.35)[1] + nz], [q(.65)[0] + nx, q(.65)[1] + nz], [q(.94)[0] + nx, q(.94)[1] + nz], [q(.98)[0], q(.98)[1]], [q(.94)[0] - nx, q(.94)[1] - nz], [q(.65)[0] - nx, q(.65)[1] - nz], [q(.35)[0] - nx, q(.35)[1] - nz], [q(.06)[0] - nx, q(.06)[1] - nz], [q(.02)[0], q(.02)[1]]]; };
    const h = [[[41.0278,29.0095],[41.0195,28.9785],36],[[40.9945,29.0090],[41.0236,28.9850],40],[[41.0395,29.0070],[41.0290,29.0110],30],[[41.0235,28.9990],[41.0395,29.0110],34],[[41.0430,29.0290],[41.0340,29.0120],30],[[41.0600,29.0440],[41.0470,29.0350],30],[[41.0735,29.0500],[41.0830,29.0605],26],[[41.0050,28.9960],[41.0370,29.0085],44]]; h.forEach((q, i) => { ek('vapur', gidis(...q), 8.5 + (i % 3), i * .13); if (i < 4) ek('vapur', gidis(q[0], q[1], q[2] + 22), 8, i * .13 + .5); });
    const o = ORTA.map(p => LL(...p)), serit = g => o.map((p, i) => { const a = o[Math.max(0, i - 1)], b = o[Math.min(o.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / l * g, p[1] + (b[0] - a[0]) / l * g]; }); const tur = [...serit(48), ...serit(-48).reverse()]; for (let i = 0; i < 5; i++) ek('tanker', tur, 6.5, i * .2 + .06, .92);
    const r = mulberry(61); for (let i = 0; i < 46; i++) { const k = 1 + Math.floor(r() * 11), t = r(), x = lerp(o[k][0], o[k + 1][0], t) + (r() - .5) * 460, z = lerp(o[k][1], o[k + 1][1], t) + (r() - .5) * 460; if (kiyi(x, z) > -55) continue; const R0 = 24 + r() * 40; if ([0, 1, 2, 3].some(q => kiyi(x + Math.cos(q * PI / 2) * R0 * 1.4, z + Math.sin(q * PI / 2) * R0 * 1.4) > -12)) continue; ek(r() < .5 ? 'yelkenli' : 'balikci', [0, 1, 2, 3, 4, 5].map(q => [x + Math.cos(q / 6 * TAU) * R0 * 1.3, z + Math.sin(q / 6 * TAU) * R0]), 1.5 + r() * 2.5, r()); }
    this.isik = new Isiklar(); // gemi fenerleri ayrı ağda değil, MZ.ISIK ile
    // martılar
    { const p = [], n = [], kk = []; const u = (a, b, c, no, k) => { for (const q of [a, b, c]) { p.push(...q); n.push(...no); kk.push(k); } }; const G2 = [[0, .02, -.34], [.09, 0, -.08], [0, .09, -.05], [-.09, 0, -.08], [0, -.08, -.04], [0, .02, .36]]; for (const [a, b] of [[1, 2], [2, 3], [3, 4], [4, 1]]) { const m = G2[a].map((q, i) => (q + G2[b][i]) / 2), l = Math.hypot(m[0], m[1]); const no = [m[0] / l, m[1] / l, 0]; u(G2[0], G2[a], G2[b], no, 0); u(G2[5], G2[b], G2[a], no, 0); } u([-.10, .02, .46], [.10, .02, .46], [0, .03, .22], [0, 1, 0], 0); for (const s of [-1, 1]) { u([.05 * s, .04, -.12], [.05 * s, .04, .12], [.38 * s, .04, -.10], [0, 1, 0], 1); u([.05 * s, .04, .12], [.38 * s, .04, .08], [.38 * s, .04, -.10], [0, 1, 0], 1); u([.38 * s, .04, -.10], [.38 * s, .04, .08], [.82 * s, .04, .10], [0, 1, 0], 2); }
      const N = 150, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(kk, 1)); this.mA = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); this.mB = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); g.setAttribute('iA', this.mA); g.setAttribute('iB', this.mB); g.instanceCount = N;
      const m = malzeme({ side: THREE.DoubleSide, vertexShader: `in float aK;in vec4 iA,iB;out vec3 vP,vN;out float vK;void main(){vec3 l=position*1.5;vec3 n=normal;if(aK>.5){float s=sign(l.x),x=abs(l.x),f=iB.x,e=iB.y;float a=e*sin(f)*.75+.12,b=e*sin(f-.9)*.7-.22;float x1=min(x,.8),x2=max(x-.8,0.);l.x=s*(x1*cos(a)+x2*cos(a+b));l.y+=x1*sin(a)+x2*sin(a+b);n=vec3(-s*sin(a),cos(a),0.);}float c=cos(iB.z),q=sin(iB.z);l.xy=mat2(c,q,-q,c)*l.xy;c=cos(iA.w);q=sin(iA.w);mat3 M=mat3(c,0.,-q,0.,1.,0.,q,0.,c);vP=iA.xyz+M*l;vN=M*n;vK=aK+abs(position.x);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
        fragmentShader: GL.fragBas + `in vec3 vN;in float vK;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;vec3 al=vK<.9?vec3(.86):mix(vec3(.52,.55,.58),vec3(.03),smoothstep(2.62,2.72,vK));vec3 c=isikla(vP,N,V,al,.8,vec3(.03),1.,golgeHizli(vP));c+=uKeyCol*al*.05*sat(dot(-N,uKeyDir))*step(.9,vK);oC=vec4(c,1.);}` }); const me = katman(new THREE.Mesh(g, m), 0, 2); me.frustumCulled = false; SAHNE.add(me); const rr = mulberry(12); this.mr = Array.from({ length: N }, (_, i) => ({ p: new V3(rr() * 900 - 300, 30 + rr() * 40, rr() * 900 - 500), v: new V3(9, 0, 0), f: rr() * 6, e: .5, k: rr(), k2: rr(), g: i < 46 ? -1 : i % 12, r: 0 })); }
    // yunuslar
    { const f = (x, y, z) => { x = Math.abs(x); let d = elip(x, y, z, [0, 0, 0], [.30, .33, 1.15]); d = smin(d, kaps(x, y, z, [0, .02, .7], [0, .05, 1.55], .19, .07), .25); d = smin(d, kaps(x, y, z, [0, -.06, -.9], [0, -.08, -1.38], .13, .055), .14); d = smin(d, Math.max(kaps(x, y, z, [0, .30, .02], [0, .62, .34], .16, .03), Math.abs(x) - .035), .06); d = smin(d, elip(x, y, z, [.40, -.20, -.28], [.27, .035, .11]), .06); return smin(d, elip(x, y, z, [.22, .05, 1.62], [.30, .035, .13]), .08); }; const a = yuzeyAgi(f, [-.8, -.6, -1.6], [.8, .8, 1.9], .055), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(a.N, 3)); g.setIndex(a.I); const m = malzeme({ vertexShader: `out vec3 vP,vN,vR;uniform float uTime;void main(){vec3 l=position;l.y+=sin(uTime*9.+l.z*1.6)*.10*l.z;vec4 w=modelMatrix*vec4(l,1.);vP=w.xyz;vR=position;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: GL.fragBas + `in vec3 vN,vR;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);vec3 al=mix(vec3(.55,.56,.56),vec3(.055,.075,.095),smoothstep(-.16,.06,vR.y+vR.z*.05));oC=vec4(isikla(vP,N,V,al,.16,vec3(.05),1.,golge(vP,N,gl_FragCoord.xy)),1.);}` }); this.yn = Array.from({ length: 6 }, (_, i) => { const q = katman(new THREE.Mesh(g, m), 0, 1, 2); q.scale.setScalar(1.35); q.visible = false; SAHNE.add(q); return { m: q, t: -1, yan: (i % 2 ? 1 : -1) * (13 + (i >> 1) * 5.5), on: 3 - (i >> 1) * 6 + (i % 2) * 3, b: .3 + i * .33, sudan: false }; }); this.yunus = 0; }
  }
  guncelle(dt, D, su) {
    const T = U.uTime.value; const v = new V3(), w = new V3(); this.t.forEach((t, i) => { t.u = (t.u + t.hiz * dt / t.L) % 1; t.c.getPointAt(t.u, v); t.c.getPointAt((t.u + .0015) % 1, w); const y = Math.atan2(w.z - v.z, w.x - v.x); t.x = v.x; t.z = v.z; t.yon = y; const k = t.boy < 20 ? 1 : .22; t.m.position.set(v.x, Math.sin(T * .9 + i) * .28 * k, v.z); t.m.rotation.set(Math.sin(T * .8 + i * 2) * .055 * k, -y, Math.sin(T * .65 + i) * .045 * k, 'YXZ'); t.d2 = (v.x - KAM.position.x) ** 2 + (v.z - KAM.position.z) ** 2; t.m.visible = t.d2 < (t.boy > 20 ? 6e7 : 5e6); });
    const s = [...this.t].sort((a, b) => a.d2 / a.boy - b.d2 / b.boy).slice(0, TEKNE_N), uT = su.uTekne.value, uH = su.uTekneH.value; for (let i = 0; i < TEKNE_N; i++) { const t = s[i]; uT[i].set(t.x, t.z, t.yon, t.boy); uH[i] = sat(t.hiz / 6) * (t.boy > 100 ? .7 : .95); }
    // yakın geçen vapura düdük
    for (const t of this.t) { t.kor -= dt; if (t.tip === 'vapur' && t.kor <= 0 && D.poz.distanceTo(t.m.position) < 85) { t.kor = 26; SES?.vapur(t.m.position); this.duduk = t; } }
    // martılar
    const mA = this.mA.array, mB = this.mB.array, vp2 = this.t.filter(t => t.tip === 'vapur'); this.mr.forEach((m, i) => { let hx, hy, hz, taban = 11; const a = T * (.28 + m.k * .25) * (m.k2 < .5 ? 1 : -1) + m.k * 6.28; if (m.g < 0) { const R0 = 26 + m.k * 34; const alcak = D.poz.y < 260; if (!alcak || m.p.distanceTo(D.poz) > 420) { const t = vp2[i % vp2.length]; hx = t.x + Math.cos(a) * 40; hz = t.z + Math.sin(a) * 40; hy = 18 + m.k2 * 16; } else { hx = D.poz.x + D.hv.x * (.9 + m.k) + Math.cos(a) * R0; hz = D.poz.z + D.hv.z * (.9 + m.k) + Math.sin(a) * R0; hy = Math.max(5, D.poz.y + (m.k2 - .35) * 26); taban = Math.min(44, D.hv.length() * .97 + 5); } } else { const t = vp2[m.g % vp2.length], R0 = 12 + m.k * 26; hx = t.x - Math.cos(t.yon) * 26 + Math.cos(a) * R0; hz = t.z - Math.sin(t.yon) * 26 + Math.sin(a) * R0; hy = 13 + m.k2 * 15 + Math.sin(a * 2) * 3; }
      if (m.p.distanceTo(w.set(hx, hy, hz)) > 1500) m.p.set(hx + 60, hy + 10, hz); w.sub(m.p); const dl = w.length(); w.multiplyScalar(Math.min(taban + dl * .12, taban * 1.8) / (dl || 1)); const hy0 = Math.atan2(m.v.x, m.v.z); m.v.lerp(w, 1 - Math.exp(-1.5 * dt)); m.p.addScaledVector(m.v, dt); if (m.p.y < 2.2) m.p.y = 2.2; const e = D.poz.distanceTo(m.p); if (e < 15) { v.copy(m.p).sub(D.poz).normalize(); m.v.addScaledVector(v, 90 * dt); m.p.addScaledVector(v, 16 * dt); }
      const yy = Math.atan2(m.v.x, m.v.z); m.r = damp(m.r, clamp(angDiff(hy0, yy) / Math.max(dt, .001) * .7, -1, 1), 4, dt); const caba = sat(m.v.y * .15 + .42 + .5 * Math.sin(T * .7 + m.k * 20) + (taban > 20 ? .4 : 0)); m.e = damp(m.e, caba, 3, dt); m.f += dt * (9 + m.k * 3) * (.4 + m.e); mA.set([m.p.x, m.p.y, m.p.z, yy + PI], i * 4); mB.set([m.f, m.e, -m.r, 0], i * 4); }); this.mA.needsUpdate = this.mB.needsUpdate = true;
    // yunuslar: suya yakın ve hızlı uçunca yanında sıçrarlar
    const uygun = su && D.poz.y < 15 && D.hiz > (D.gemi ? 13 : 26) && D.deniz && kiyi(D.poz.x, D.poz.z) < -45; this.yunus = clamp(this.yunus + (uygun ? dt : -dt * 1.5), 0, 4); if (this.yunus > 2.2 && !this.yVar) { this.yVar = true; this.yunusGeldi = true; } if (this.yunus <= 0) this.yVar = false; const il = v.set(D.hv.x, 0, D.hv.z).normalize().clone(), sg = new V3(-il.z, 0, il.x);
    this.yn.forEach((y, i) => { if (y.t < 0) { y.b -= dt; if (this.yVar && this.yunus > .5 && y.b <= 0) { y.t = 0; y.px = D.poz.x + il.x * (y.on + 6) + sg.x * y.yan; y.pz = D.poz.z + il.z * (y.on + 6) + sg.z * y.yan; y.v = Math.min(D.hiz * 1.05, 60); y.h = 3.4 + Math.random() * 2.2; y.sur = 1.25 + Math.random() * .3; y.ix = il.x; y.iz = il.z; y.m.visible = true; y.sudan = false; } else { y.m.visible = false; return; } }
      y.t += dt / y.sur; const t = y.t, yy = -1.5 + Math.sin(t * PI) * (y.h + 1.5), dy = Math.cos(t * PI) * PI * (y.h + 1.5) / y.sur; y.px += y.ix * y.v * dt; y.pz += y.iz * y.v * dt; y.m.position.set(y.px, yy, y.pz); y.m.rotation.set(Math.atan2(dy, y.v * .55), Math.atan2(-y.ix, -y.iz), 0, 'YXZ'); const dis = yy > 0; if (dis !== y.sudan) { y.sudan = dis; DAL.ekle(y.px, y.pz, 2.2, 9); for (let k = 0; k < 16; k++) { const a = Math.random() * TAU, r = Math.random(); PRC.ekle(k % 3 ? PR.DAMLA : PR.SERPINTI, y.px, .3, y.pz, Math.cos(a) * r * 4 + y.ix * y.v * .5, 3 + Math.random() * 5, Math.sin(a) * r * 4 + y.iz * y.v * .5, .7 + Math.random() * .4, k % 3 ? .06 : .7, k % 3 ? 0 : 1.6, .4, 9); } if (!dis) SES?.sicrat(y.m.position, .35); }
      if (y.t >= 1) { y.t = -1; y.b = .5 + Math.random() * 1.3; y.m.visible = false; } });
  }
}

// ─────────────────────────────────────────────────────────────
//  SON İŞLEM: hava perspektifi, ışık huzmeleri, bloom, AgX, FXAA
// ─────────────────────────────────────────────────────────────
const GL_RAY = `uniform mat4 uInvP,uCamW;uniform vec2 uNF;vec3 isin(vec2 uv,out float cz){vec4 v=uInvP*vec4(uv*2.-1.,1.,1.);vec3 d=normalize(v.xyz/v.w);cz=-d.z;return normalize(mat3(uCamW)*d);}float dogr(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}`;
class SonIslem {
  constructor(tVol, bulut) {
    this.bulut = bulut; const K = this.K = { tMain: { value: null }, tDepth: { value: null }, tBul: { value: null }, tFog: { value: null }, tVol: { value: tVol }, uInvP: bulut.K.uInvP, uCamW: bulut.K.uCamW, uNF: bulut.K.uNF, uFR: { value: new V2() }, uKar: bulut.K.uKar };
    this.fogM = fsMat(GL.hepsi + GL_RAY + `in vec2 vUv;out vec4 o;uniform sampler2D tDepth;void main(){float cz;vec3 d=isin(vUv,cz);float z=texture(tDepth,vUv).r,t=z>=1.?9000.:min(dogr(z)/cz,9000.);
      float j=ign(floor(gl_FragCoord.xy)),s=0.,w=0.,T=1.;const int N=${Q.sis};float t0=0.;for(int i=0;i<N;i++){float t1=t*pow(float(i+1)/float(N),1.8);float ts=mix(t0,t1,j);vec3 p=uCam+d*ts;float b=exp(-max(p.y,0.)/uSis.y*.8)*(t1-t0);float v=golgeHizli(p)*bulutGolge(p);float a=b*T;s+=v*a;w+=a;T*=exp(-uSis.x*b);t0=t1;}
      o=vec4(w>0.?s/w:1.,z>=1.?9000.:t,0.,1.);}`, K);
    this.compM = fsMat(GL_BUL + GL_CIRRUS + GL_RAY + /* glsl */`in vec2 vUv;out vec4 o;uniform sampler2D tMain,tDepth,tBul,tFog;uniform vec2 uFR;
      float yildiz(vec3 d){float s=0.;for(int k=0;k<2;k++){float R=k==0?190.:420.;vec3 q=d*R,i=floor(q);vec3 h=h33(i+float(k)*31.);if(h.x>(k==0?.972:.980)){vec3 f=fract(q)-.5-(h-.5)*.4;s+=smoothstep(.22,.0,length(f))*pow(h.y,5.)*(k==0?3.:1.2)*(.75+.25*sin(uTime*(2.+h.z*5.)+h.x*60.));}}return s;}
      void main(){ivec2 px=ivec2(gl_FragCoord.xy);vec4 m=texelFetch(tMain,px,0);float z=texelFetch(tDepth,px,0).r,cz;vec3 d=isin(vUv,cz);bool gk=z>=1.;float t=gk?1e5:dogr(z)/cz;vec3 c=m.rgb;
      if(gk){c=gokRenk(d);if(uGece>.02){float ho=smoothstep(.0,.25,d.y);c+=vec3(.8,.9,1.)*yildiz(d)*uGece*uGece*ho*.085;const vec3 ga=vec3(.6017,.5014,.6217);float gy=dot(d,ga);vec3 g1=normalize(cross(ga,vec3(0.,1.,0.))),g2=cross(ga,g1);vec2 gq=vec2(atan(dot(d,g1),dot(d,g2)),gy*1.1);float mn=texture(tNoise,gq*vec2(.33,.55)).r*.62+texture(tNoise,gq*vec2(.9,1.3)+.3).r*.38;float mw=exp(-gy*gy*16.)*smoothstep(.28,.78,mn)*(1.-.75*exp(-pow(gy*9.-(mn-.5)*3.,2.)));c+=vec3(.0085,.0090,.0125)*mw*uGece*uGece*ho*.42;}
        float ms=dot(d,uMoonDir);if(ms>.99985&&uGece>.0){float r=acos(min(ms,1.))/.0145;vec3 u=normalize(cross(uMoonDir,vec3(0.,1.,0.))),v=cross(u,uMoonDir);vec2 q=vec2(dot(d,u),dot(d,v))/.0145;float lb=sqrt(max(0.,1.-r*r));float cr=.62+.55*texture(tNoise,q*.16+.3).r-.35*smoothstep(.45,.62,texture(tNoise,q*.09+.7).r);c+=vec3(1.,.95,.86)*smoothstep(1.,.93,r)*cr*(.55+.45*lb)*.85*smoothstep(-.02,.05,uMoonDir.y);}
        c=sirrus(c,d);float ss=dot(d,uSunDir);if(ss>.9995){float r=acos(min(ss,1.))/.0105;c+=uSunCol*7.5*smoothstep(1.,.88,r)*(1.-.55*(1.-sqrt(max(0.,1.-r*r))));}}
      // huzmeler
      float V=0.,W=0.;vec2 fp=vUv*uFR-.5;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 q=clamp(ivec2(floor(fp+.5))+ivec2(x,y),ivec2(0),ivec2(uFR)-1);vec2 f=texelFetch(tFog,q,0).rg;float w=exp(-abs(f.g-min(t,9000.))/(min(t,9000.)*.12+2.))+1e-3;V+=f.r*w;W+=w;}V/=W;
      float od=pusOD(uCam,d,min(t,60000.));vec3 T=exp(-od*vec3(.80,1.,1.28));float hz=mix(.42,1.08,V);float ks=smoothstep(-.03,.08,uKeyDir.y);hz=mix(1.,hz,ks*(1.-uGece*.6));
      if(gk)c*=mix(1.,hz,1.-T.g);else c=c*T+pusRenk(d)*hz*(1.-T);
      if(t>260.){vec4 b=texture(tBul,vUv);c=c*b.a+b.rgb;}
      else{float y=0.;for(int i=0;i<3;i++)y+=yog(uCam+d*min(t,60.)*(float(i)+.3)/3.,true,10.);if(y>0.){float a=1.-exp(-y/3.*.035*t);c=mix(c,(ambient(vec3(0.,1.,0.))*.5/PI+uCloudCol*.10)*.9,a);}}
      o=vec4(min(c,vec3(400.)),m.a);}`, K);
    this.mbM = fsMat(GL.temel + GL_RAY + `in vec2 vUv;out vec4 o;uniform sampler2D tMain,tDepth;uniform mat4 uPVP;uniform vec3 uCam;uniform float uGuc2;void main(){vec4 c=texture(tMain,vUv);float z=texture(tDepth,vUv).r;float cz;vec3 d=isin(vUv,cz);float t=z>=1.?20000.:dogr(z)/cz;
      vec4 q=uPVP*vec4(uCam+d*t,1.);vec2 v=(vUv-(q.xy/q.w*.5+.5))*uGuc2;float L=length(v);v*=min(1.,.035/max(L,1e-5));v*=c.a;if(L<.0006){o=c;return;}float j=ign(gl_FragCoord.xy)-.5;vec3 s=c.rgb;float w=1.;for(int i=0;i<8;i++){vec2 u=vUv+v*((float(i)+j+.5)/8.-.5);vec4 k=texture(tMain,u);float a=k.a;s+=k.rgb*a;w+=a;}o=vec4(s/w,c.a);}`, { ...K, uPVP: bulut.K.uPVP, uGuc2: { value: .5 } });
    this.dM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;uniform float uIlk;vec3 S(vec2 u){vec3 c=texture(tMain,u).rgb;return uIlk>.5?c/(1.+max(c.r,max(c.g,c.b))*.03):c;}void main(){vec2 p=uPx;vec3 a=S(vUv)*.125;a+=(S(vUv+p*vec2(-1,-1))+S(vUv+p*vec2(1,-1))+S(vUv+p*vec2(-1,1))+S(vUv+p))*.125;a+=(S(vUv+p*vec2(-2,0))+S(vUv+p*vec2(2,0))+S(vUv+p*vec2(0,2))+S(vUv+p*vec2(0,-2)))*.0625;a+=(S(vUv+p*vec2(-2,-2))+S(vUv+p*vec2(2,-2))+S(vUv+p*vec2(-2,2))+S(vUv+p*2.))*.03125;o=vec4(max(a,0.),1.);}`, { tMain: { value: null }, uPx: { value: new V2() }, uIlk: { value: 0 } });
    this.uM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;void main(){vec2 p=uPx;vec3 a=texture(tMain,vUv).rgb*4.;a+=(texture(tMain,vUv+vec2(p.x,0)).rgb+texture(tMain,vUv-vec2(p.x,0)).rgb+texture(tMain,vUv+vec2(0,p.y)).rgb+texture(tMain,vUv-vec2(0,p.y)).rgb)*2.;a+=texture(tMain,vUv+p).rgb+texture(tMain,vUv-p).rgb+texture(tMain,vUv+p*vec2(1,-1)).rgb+texture(tMain,vUv+p*vec2(-1,1)).rgb;o=vec4(a/16.,1.);}`, { tMain: { value: null }, uPx: { value: new V2() } }, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation });
    this.eM = fsMat(GL.temel + `out vec4 o;uniform sampler2D tMain,tE;uniform float uDt,uBas;void main(){float l=0.;for(int i=0;i<36;i++){vec2 u=(vec2(i%6,i/6)+.5)/6.;vec3 c=texture(tMain,u).rgb;l+=log(max(dot(c,vec3(.25,.6,.15)),1e-4));}l=exp(l/36.);float p=texelFetch(tE,ivec2(0),0).r;o=vec4(uBas>.5||!(p>0.)?l:mix(p,l,1.-exp(-uDt*1.1)),0.,0.,1.);}`, { tMain: { value: null }, tE: { value: null }, uDt: { value: .016 }, uBas: { value: 1 } });
    this.e0 = hedef(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.e1 = this.e0.clone();
    this.F = { tMain: { value: null }, tBl: { value: null }, tE: { value: null }, uPoz: { value: 1 }, uHedef: { value: .30 }, uBloom: { value: .038 }, uGS: { value: new V3() }, uAsp: { value: 1 }, uIslak: { value: 0 }, uHiz: { value: 0 }, uKara: { value: 0 }, uKir: { value: 0 }, uFoto: { value: new V4(0, .5, 0, 0) }, uTane: { value: 1 }, tDepth: K.tDepth };
    this.sonM = fsMat(GL.temel + /* glsl */`in vec2 vUv;out vec4 o;uniform sampler2D tMain,tBl,tE,tDepth,tNoise;uniform float uPoz,uHedef,uBloom,uAsp,uIslak,uHiz,uTime,uKara,uGece,uKir,uStil,uTane;uniform vec3 uGS,uSunCol;uniform vec4 uFoto;
      vec3 agx(vec3 c){const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 B=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
        c=A*max(c,1e-10);c=clamp((log2(c)+12.47393)/(4.026069+12.47393),0.,1.);vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
        float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.34));l=pow(max(l,0.),1.34);c=l+(c-l)*1.26;c=B*c;return pow(max(c,0.),vec3(2.2));}
      vec2 damla(vec2 uv,float s,float k){vec2 g=uv*vec2(uAsp,1.)*s;vec2 id=floor(g);vec3 h=h33(vec3(id,k));vec2 f=fract(g)-.5-(h.xy-.5)*.5;float yas=fract(h.z+uTime*.12);float r=(.10+.26*h.x)*smoothstep(1.,.3,yas);float d=length(f*vec2(1.,.8))/max(r,.001);return step(h.y,uIslak*.8)*f*pow(max(0.,1.-d*d),1.5)*2.2/s;}
      void main(){vec2 u=vUv;vec2 k=vec2(0.);if(uIslak>.01){k=damla(u,11.,1.)+damla(u,23.,2.);u-=k*1.6;}
       vec2 q=u-.5;float r2=dot(q*vec2(uAsp,1.),q*vec2(uAsp,1.));vec2 ca=q*r2*(.0012+.0035*uHiz);vec3 c=vec3(texture(tMain,u+ca).r,texture(tMain,u).g,texture(tMain,u-ca).b);
       if(uFoto.x>.001){float r=smoothstep(.06,.55,abs(vUv.y-uFoto.y))*uFoto.x*.016;float w=1.;for(int i=1;i<34;i++){float a=float(i)*2.39996,f=sqrt(float(i)/33.)*r;vec3 s=min(texture(tMain,u+vec2(cos(a)/uAsp,sin(a))*f).rgb,vec3(60.));c+=s;w+=1.;}c/=w;}
       vec3 b=texture(tBl,u).rgb;c=mix(c,b,uBloom);
       if(uGS.z>0.){float gor=0.;for(int i=0;i<8;i++){vec2 s=uGS.xy+vec2(cos(float(i)*.785),sin(float(i)*.785)*uAsp)*.006;gor+=step(1.,texture(tDepth,clamp(s,0.,1.)).r);}gor/=8.;vec2 e=max(abs(uGS.xy-.5)-.5,0.);gor*=exp(-length(e)*14.);vec2 l=(vec2(.5)-uGS.xy);vec3 F=vec3(0.);
         for(int i=0;i<5;i++){float f=.35+float(i)*.42;vec2 p=uGS.xy+l*f*1.25;float d=length((vUv-p)*vec2(uAsp,1.));float R=.02+.035*h11(float(i)*3.1);F+=smoothstep(R,R*.75,d)*(.35+.65*smoothstep(R*.4,R,d))*mix(vec3(1.,.45,.2),vec3(.25,.7,1.),h11(float(i)+.5))*.012;}
         vec2 sd=(vUv-uGS.xy)*vec2(uAsp,1.);F+=vec3(1.,.55,.28)*exp(-abs(sd.y)*190.)*exp(-abs(sd.x)*3.2)*.045;F+=vec3(1.,.7,.42)*exp(-length(sd)*5.)*.05;c+=F*gor*uSunCol*uGS.z;}
       float L=texelFetch(tE,ivec2(0),0).r;float ex=uPoz*clamp(pow(uHedef/max(L*uPoz,1e-4),.55),.5,3.2);c*=ex;
       c*=1.-smoothstep(.2,1.3,r2)*.45;c=agx(c);
       float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c*vec3(.955,.995,1.06),c*vec3(1.035,1.,.955),smoothstep(.02,.55,l));
       if(uStil>.5&&uStil<1.5){ivec2 p=ivec2(gl_FragCoord.xy);float w=max(1.,floor(float(textureSize(tDepth,0).y)/1000.));int W=int(w);float z=texelFetch(tDepth,p,0).r,e=abs(texelFetch(tDepth,p+ivec2(W,0),0).r+texelFetch(tDepth,p-ivec2(W,0),0).r+texelFetch(tDepth,p+ivec2(0,W),0).r+texelFetch(tDepth,p-ivec2(0,W),0).r-4.*z)/max(1.-z,1e-7);c=mix(c,c*vec3(.34,.30,.30),smoothstep(.012,.05,e)*.62*step(z,.999999));c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.94)*vec3(1.03,1.,.94);}
       if(uStil>1.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.18);
       if(uStil>.5&&uStil<1.5&&texelFetch(tDepth,ivec2(gl_FragCoord.xy),0).r>.999999)c=mix(c,mix(vec3(.86,.85,.80),vec3(.56,.72,.80),smoothstep(.45,1.,vUv.y)),.78);
       if(uFoto.z>.5){float g=dot(c,vec3(.3,.59,.11));if(uFoto.z<1.5)c=mix(vec3(g),c,1.35);else if(uFoto.z<2.5)c=mix(vec3(g),c,.9)*vec3(1.14,1.,.80);else if(uFoto.z<3.5)c=mix(vec3(g),c,.85)*vec3(.84,.98,1.20);else c=vec3(g)*vec3(1.03,1.,.95)*1.05;}
       c=mix(c,vec3(0.),uKara);c=pow(max(c,0.),vec3(1./2.2));if(uTane>.5){float gr=h12(gl_FragCoord.xy+fract(uTime)*311.)-.5;c+=gr*(.011*(1.-l)+.004);}o=vec4(c,dot(c,vec3(.299,.587,.114)));}`, this.F);
    this.fxM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;void main(){vec4 M=texture(tMain,vUv);float m=M.a,nw=texture(tMain,vUv+vec2(-1,-1)*uPx).a,ne=texture(tMain,vUv+vec2(1,-1)*uPx).a,sw=texture(tMain,vUv+vec2(-1,1)*uPx).a,se=texture(tMain,vUv+uPx).a;float mn=min(m,min(min(nw,ne),min(sw,se))),mx=max(m,max(max(nw,ne),max(sw,se)));if(mx-mn<max(.05,mx*.11)){o=vec4(M.rgb,1.);return;}
      vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float r=max((nw+ne+sw+se)*.03125,.0078);float k=1./(min(abs(d.x),abs(d.y))+r);d=clamp(d*k,-8.,8.)*uPx;vec3 A=.5*(texture(tMain,vUv+d*(1./3.-.5)).rgb+texture(tMain,vUv+d*(2./3.-.5)).rgb),B=A*.5+.25*(texture(tMain,vUv-d*.5).rgb+texture(tMain,vUv+d*.5).rgb);float lb=dot(B,vec3(.299,.587,.114));o=vec4(lb<mn||lb>mx?A:B,1.);}`, { tMain: { value: null }, uPx: { value: new V2() } });
    // Akıllı büyütme: şehir daha az pikselle çizilir, burada ekran boyuna çıkar. Catmull-Rom (5 okuma) ve kontrasta göre sınırlanan keskinleştirme (4 okuma); film tanesi en son, tam boyda eklenir
    this.byM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;uniform float uTime,uKes;void main(){vec2 R=1./uPx,p=vUv*R,c=floor(p-.5)+.5,f=p-c,f2=f*f,f3=f2*f;vec2 a=-.5*f3+f2-.5*f,b=1.5*f3-2.5*f2+1.,d=-1.5*f3+2.*f2+.5*f,e=.5*f3-.5*f2,m=b+d,q0=(c-1.)*uPx,q1=(c+d/m)*uPx,q2=(c+2.)*uPx;
      float w0=m.x*a.y,w1=a.x*m.y,w2=m.x*m.y,w3=e.x*m.y,w4=m.x*e.y;vec3 s=(texture(tMain,vec2(q1.x,q0.y)).rgb*w0+texture(tMain,vec2(q0.x,q1.y)).rgb*w1+texture(tMain,q1).rgb*w2+texture(tMain,vec2(q2.x,q1.y)).rgb*w3+texture(tMain,vec2(q1.x,q2.y)).rgb*w4)/(w0+w1+w2+w3+w4);
      vec3 n0=texture(tMain,vUv+vec2(0.,-uPx.y)).rgb,n1=texture(tMain,vUv+vec2(-uPx.x,0.)).rgb,n2=texture(tMain,vUv+vec2(uPx.x,0.)).rgb,n3=texture(tMain,vUv+vec2(0.,uPx.y)).rgb;vec3 mn=min(min(min(n0,n1),min(n2,n3)),s),mx=max(max(max(n0,n1),max(n2,n3)),s);mn=max(mn,0.);
      vec3 k=sqrt(clamp(min(mn,1.-mx)/max(mx,1e-3),0.,1.))*uKes;vec3 r=clamp((s-(n0+n1+n2+n3)*k)/(1.-4.*k),0.,1.);float l=dot(r,vec3(.2126,.7152,.0722));l*=l;r+=(h12(gl_FragCoord.xy+fract(uTime)*311.)-.5)*(.011*(1.-l)+.004);o=vec4(r,1.);}`, { tMain: { value: null }, uPx: { value: new V2() }, uKes: { value: .12 } });
    // Oda ışığı: karenin 32 × 20 piksellik özeti; ekran kartı bitirince okunur, kimse beklemez
    this.odM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;void main(){vec3 c=vec3(0.);for(int i=0;i<25;i++)c+=texture(tMain,vUv+(vec2(i%5,i/5)-2.)/vec2(160.,100.)).rgb;o=vec4(c/25.,1.);}`, { tMain: { value: null } });
  }
  // w × h: çizilen boy · W × H: ekrana verilen boy
  boyut(w, h, W = w, H = h) {
    this.W = W; this.H = H; this.F.uTane.value = W === w ? 1 : 0;
    for (const k of ['ana', 'comp', 'mb', 'ldr', 'ara', 'fog', 'yans']) this[k]?.dispose(); this.ana?.depthTexture?.dispose(); this.bl?.forEach(b => b.dispose());
    const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.ana = hedef(w, h, { depthBuffer: true, samples: h > 1700 ? Math.min(2, Q.msaa) : Q.msaa, depthTexture: dt, ...(HAFIF ? { format: 1022, type: 35899 } : {}) }); this.comp = hedef(w, h); this.mb = HAFIF ? null : hedef(w, h); /* 1022, 35899: R11F_G11F_B10F, piksel başına yarı bellek */ this.ldr = hedef(w, h, { type: THREE.UnsignedByteType }); this.ara = W === w ? null : hedef(w, h, { type: THREE.UnsignedByteType });
    const fb = HAFIF ? 3 : 2, fw = Math.ceil(w / fb), fh = Math.ceil(h / fb); this.fog = hedef(fw, fh, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.yans = hedef(Math.round(w * Q.yans), Math.round(h * Q.yans), { depthBuffer: true, samples: kaliteNo > 1 ? 2 : 0 });
    this.bl = []; let a = w >> 1, b = h >> 1; for (let i = 0; i < 7 && b > 4; i++) { this.bl.push(hedef(a, b)); a >>= 1; b >>= 1; }
    this.w = w; this.h = h; this.K.uFR.value.set(fw, fh); this.F.uAsp.value = w / h; this.bulut.boyut(w, h);
  }
  birlestir() { const K = this.K; K.tMain.value = this.ana.texture; K.tDepth.value = this.ana.depthTexture; fsCiz(this.fogM, this.fog); K.tFog.value = this.fog.texture; K.tBul.value = this.bulut.g0.texture; fsCiz(this.compM, this.comp); }
  bitir(dt) {
    this.K.tMain.value = this.comp.texture; const s = this.mb || this.comp; if (this.mb) fsCiz(this.mbM, this.mb);
    let src = s; const D = this.dM.uniforms; this.bl.forEach((b, i) => { D.tMain.value = src.texture; D.uPx.value.set(1 / src.width, 1 / src.height); D.uIlk.value = i ? 0 : 1; fsCiz(this.dM, b); src = b; });
    const ac = R.autoClear; R.autoClear = false; const Uu = this.uM.uniforms; for (let i = this.bl.length - 1; i > 0; i--) { Uu.tMain.value = this.bl[i].texture; Uu.uPx.value.set(1 / this.bl[i].width, 1 / this.bl[i].height); fsCiz(this.uM, this.bl[i - 1]); } R.autoClear = ac;
    const E = this.eM.uniforms; E.tMain.value = s.texture; E.tE.value = this.e0.texture; E.uDt.value = dt; fsCiz(this.eM, this.e1);[this.e0, this.e1] = [this.e1, this.e0]; E.uBas.value = 0;
    const F = this.F; F.tMain.value = s.texture; F.tBl.value = this.bl[0].texture; F.tE.value = this.e0.texture; fsCiz(this.sonM, this.ldr); this.fxM.uniforms.tMain.value = this.ldr.texture; this.fxM.uniforms.uPx.value.set(1 / this.w, 1 / this.h); fsCiz(this.fxM, this.ara);
    if (this.ara) { const B = this.byM.uniforms; B.tMain.value = this.ara.texture; B.uPx.value.set(1 / this.w, 1 / this.h); fsCiz(this.byM, null); }
  }
  oda(ver) {
    if (this.odaMesgul) return; this.od ||= hedef(32, 20, { type: THREE.UnsignedByteType }); this.odB ||= new Uint8Array(32 * 20 * 4); this.odM.uniforms.tMain.value = this.ldr.texture; fsCiz(this.odM, this.od); this.odaMesgul = true;
    R.readRenderTargetPixelsAsync(this.od, 0, 0, 32, 20, this.odB).then(() => { this.odaMesgul = false; ver(this.odB); }, () => {});
  }
}

// ─────────────────────────────────────────────────────────────
//  SES: her şey WebAudio ile anında üretilir
// ─────────────────────────────────────────────────────────────
let SES = null;
class Ses {
  constructor() {
    const C = this.C = new (window.AudioContext || window.webkitAudioContext)(); const g = this.g = C.createGain(); g.gain.value = .85; const k = C.createDynamicsCompressor(); k.threshold.value = -16; k.ratio.value = 4; g.connect(k).connect(C.destination); this.acik = true;
    const n = C.sampleRate * 4, b = this.gr = C.createBuffer(1, n, C.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const kb = this.kb = C.createBuffer(1, n, C.sampleRate), e = kb.getChannelData(0); let s = 0; for (let i = 0; i < n; i++) { s = (s + .02 * (Math.random() * 2 - 1)) / 1.02; e[i] = s * 3.5; }
    const ir = C.createBuffer(2, C.sampleRate * 4.2, C.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); let l = 0; for (let i = 0; i < q.length; i++) { const t = i / C.sampleRate, a = Math.exp(-t * 1.25) * (t < .02 ? t / .02 : 1); l += (Math.random() * 2 - 1 - l) * lerp(.55, .10, sat(t / 3)); q[i] = l * a; } } const rv = this.rv = C.createConvolver(); rv.buffer = ir; const rg = C.createGain(); rg.gain.value = .9; rv.connect(rg).connect(g);
    // rüzgâr
    const w = C.createBufferSource(); w.buffer = b; w.loop = true; const f = this.rf = C.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = .6; const wg = this.rg = C.createGain(); wg.gain.value = 0; w.connect(f).connect(wg).connect(g); w.start(); const w2 = C.createBufferSource(); w2.buffer = kb; w2.loop = true; const g2 = this.rg2 = C.createGain(); g2.gain.value = 0; w2.connect(g2).connect(g); w2.start();
    // deniz
    const dz = C.createBufferSource(); dz.buffer = b; dz.loop = true; dz.playbackRate.value = .6; const df = C.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 900; const dg = this.dg = C.createGain(); dg.gain.value = 0; dz.connect(df).connect(dg).connect(g); dz.start(1);
    // müzik: "Boğaz'da sabah" (özgün parça, kayıttan çalar)
    const mz = this.mz = C.createGain(); mz.gain.value = 0; mz.connect(g); this.muzikAc();
    // fener çıngırağı: aynı tonda kanun ve ney
    const mg = this.mg = C.createGain(); mg.gain.value = .55; mg.connect(g); const mr = C.createGain(); mr.gain.value = .75; mg.connect(mr).connect(rv); this.kok = 174.61;
    // tekne motoru: Karasu'nun ses dizilimi, daha tok ve kısık
    { const f = this.mf = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 170; const m = this.mk = C.createGain(); m.gain.value = 0; f.connect(m).connect(g); this.mo = [1, 1.018, 2.03, 3.01, 4.04, 6.22].map((r, i) => { const o = C.createOscillator(), a = C.createGain(); o.type = i % 2 ? 'triangle' : 'sawtooth'; o.frequency.value = 35 * r; a.gain.value = [.42, .34, .26, .15, .09, .05][i]; o.connect(a).connect(f); o.start(); return [o, r]; }); const s = C.createBufferSource(); s.buffer = b; s.loop = true; const sf = C.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 900; sf.Q.value = .5; const sg = this.sk = C.createGain(); sg.gain.value = 0; s.connect(sf).connect(sg).connect(g); s.start(); }
  }
  async muzikAc() { try { const b = await this.C.decodeAudioData(await veri('muzik')), cal = () => { const s = this.C.createBufferSource(); s.buffer = b; s.connect(this.mz); s.start(this.C.currentTime + .3); s.onended = () => setTimeout(cal, 5000); }; cal(); } catch (e) { console.warn('Müzik açılamadı', e); } }
  sus(d) { this.g.gain.setTargetAtTime(d ? .4 : .85, this.C.currentTime, .25); }
  konum(p) { const v = p.clone().applyMatrix4(KAM.matrixWorldInverse), d = v.length(); return { pan: clamp(v.x / (Math.abs(v.z) + Math.abs(v.x) + 1), -.9, .9), k: 1 / (1 + d / 60) }; }
  cikis(vol, pan = 0, yank = .2) { const C = this.C, g = C.createGain(); g.gain.value = vol; const p = C.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(this.g); if (yank) { const r = C.createGain(); r.gain.value = yank; p.connect(r).connect(this.rv); } return g; }
  gurultu(o, t, sure, f0, f1, Q0, tip, bz = this.gr) { const C = this.C, s = C.createBufferSource(); s.buffer = bz; const f = C.createBiquadFilter(); f.type = tip; f.Q.value = Q0; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + sure); s.connect(f).connect(o); s.start(t, Math.random() * 2, sure + .1); return f; }
  // kanat vuruşu: teleklerin havayı iten yumuşak hışırtısı
  kanat(g) { if (!this.acik) return; const C = this.C, t = C.currentTime, z = (a, b, c) => { const e = C.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(a, t + b); e.gain.exponentialRampToValueAtTime(.0001, t + c); return e; }; const e = z(.75 * g, .10, .38); e.connect(this.cikis(1, 0, .1)); this.gurultu(e, t, .38, 420, 150, .7, 'lowpass'); const e2 = z(.32 * g, .08, .30); e2.connect(this.cikis(1, 0, .1)); this.gurultu(e2, t, .32, 1900, 700, .8, 'bandpass'); }
  sicrat(p, g = .5) { if (!this.acik) return; const { pan, k } = this.konum(p), C = this.C, t = C.currentTime, e = C.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(g * k * 1.4, t + .02); e.gain.exponentialRampToValueAtTime(.0001, t + .7); e.connect(this.cikis(1, pan, .1)); this.gurultu(e, t, .7, 2600, 500, .4, 'bandpass'); }
  vapur(p) { if (!this.acik) return; const { pan, k } = this.konum(p), C = this.C, t = C.currentTime, o = this.cikis(.55 * Math.min(1, k * 2.2), pan, .9), cal = (t0, s) => { const e = C.createGain(); e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(1, t0 + .14); e.gain.setValueAtTime(1, t0 + s); e.gain.linearRampToValueAtTime(0, t0 + s + .3); const f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(e).connect(o); for (const [h, a] of [[138, .5], [174, .4], [277, .12], [69, .3]]) { const q = C.createOscillator(); q.type = 'sawtooth'; q.frequency.setValueAtTime(h * .97, t0); q.frequency.linearRampToValueAtTime(h, t0 + .2); const gg = C.createGain(); gg.gain.value = a * .35; q.connect(gg).connect(f); q.start(t0); q.stop(t0 + s + .4); } }; cal(t, .45); cal(t + .95, 1.5); }
  marti() { if (!this.acik) return; const C = this.C, t = C.currentTime, o = this.cikis(.035 + Math.random() * .03, Math.random() * 1.6 - .8, .5), n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const a = t + i * .26, q = C.createOscillator(); q.type = 'sawtooth'; const f = C.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2100; f.Q.value = 3; const b = 1150 + Math.random() * 180; q.frequency.setValueAtTime(b * .8, a); q.frequency.linearRampToValueAtTime(b * 1.25, a + .06); q.frequency.linearRampToValueAtTime(b * .78, a + .22); const e = C.createGain(); e.gain.setValueAtTime(0, a); e.gain.linearRampToValueAtTime(1, a + .03); e.gain.linearRampToValueAtTime(0, a + .23); q.connect(f).connect(e).connect(o); q.start(a); q.stop(a + .25); } }
  // martının uzun çağrısı: iki uzun nota, ardından hızlanan kahkaha
  kukre(p, inc = 1) { if (!this.acik) return; const C = this.C, t0 = C.currentTime + .02, kn = p ? this.konum(p) : { pan: 0, k: 1 }, o = this.cikis(.60 * Math.min(1, kn.k * 1.6), kn.pan, .7), sh = C.createWaveShaper(), cv = new Float32Array(512); for (let i = 0; i < 512; i++) cv[i] = Math.tanh((i / 256 - 1) * 2.2); sh.curve = cv; for (const [f, q, a] of [[1250, 3, 1], [2350, 5, .75], [3500, 6, .28]]) { const b = C.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f * inc; b.Q.value = q; const g = C.createGain(); g.gain.value = a; sh.connect(b).connect(g).connect(o); }
    let a = t0; for (const [s, f, v] of [[.46, 1, .8], [.40, 1.06, 1], [.20, 1.12, .95], [.19, 1.12, .95], [.18, 1.09, .9], [.18, 1.05, .8], [.19, 1, .65], [.21, .95, .45]]) { const b = 760 * f / inc, e = C.createGain(); e.gain.setValueAtTime(.0001, a); e.gain.exponentialRampToValueAtTime(v, a + .035); e.gain.setValueAtTime(v, a + s * .55); e.gain.exponentialRampToValueAtTime(.0001, a + s * .96); e.connect(sh); const vb = C.createOscillator(), vg = C.createGain(); vb.frequency.value = 58; vg.gain.value = 34; vb.connect(vg); vb.start(a); vb.stop(a + s); for (const [h, k] of [[1, .7], [1.006, .35], [.5, .12]]) { const q = C.createOscillator(), g = C.createGain(); q.type = 'sawtooth'; q.frequency.setValueAtTime(b * h * .74, a); q.frequency.linearRampToValueAtTime(b * h * 1.22, a + Math.min(.09, s * .35)); q.frequency.exponentialRampToValueAtTime(b * h * .80, a + s * .95); vg.connect(q.frequency); g.gain.value = k; q.connect(g).connect(e); q.start(a); q.stop(a + s); } a += s + .035; } }
  carp() { if (!this.acik) return; const C = this.C, t = C.currentTime, e = C.createGain(); e.gain.setValueAtTime(.9, t); e.gain.exponentialRampToValueAtTime(.0001, t + .5); e.connect(this.cikis(.8, 0, .4)); this.gurultu(e, t, .5, 420, 60, .7, 'lowpass'); }
  // makine kolunun tıkırtısı ve radarın yakın gemi uyarısı
  tik() { if (!this.acik) return; const C = this.C, t = C.currentTime, e = C.createGain(); e.gain.setValueAtTime(.5, t); e.gain.exponentialRampToValueAtTime(.0001, t + .07); e.connect(this.cikis(.35, .3, .1)); this.gurultu(e, t, .07, 1900, 700, 2, 'bandpass'); }
  bip() { if (!this.acik) return; const C = this.C, t = C.currentTime, o = this.cikis(.10, -.3, .1); for (const a of [0, .16]) { const q = C.createOscillator(), e = C.createGain(); q.frequency.value = 1180; e.gain.setValueAtTime(0, t + a); e.gain.linearRampToValueAtTime(1, t + a + .01); e.gain.setValueAtTime(1, t + a + .08); e.gain.linearRampToValueAtTime(0, t + a + .11); q.connect(e); e.connect(o); q.start(t + a); q.stop(t + a + .13); } }
  korna() { if (!this.acik) return; const C = this.C, t = C.currentTime, o = this.cikis(.42, 0, .8); for (const [a, s] of [[0, .35], [.55, 1.2]]) { const e = C.createGain(); e.gain.setValueAtTime(0, t + a); e.gain.linearRampToValueAtTime(1, t + a + .06); e.gain.setValueAtTime(1, t + a + s); e.gain.linearRampToValueAtTime(0, t + a + s + .22); const f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1300; f.connect(e).connect(o); for (const [h, v] of [[220, .4], [277.2, .34], [329.6, .2], [110, .25]]) { const q = C.createOscillator(), g = C.createGain(); q.type = 'sawtooth'; q.frequency.setValueAtTime(h * .97, t + a); q.frequency.linearRampToValueAtTime(h, t + a + .12); g.gain.value = v * .4; q.connect(g).connect(f); q.start(t + a); q.stop(t + a + s + .3); } } }
  nota(d) { const S = [0, 2, 4, 5, 7, 9, 11], o = Math.floor(d / 7); return this.kok * Math.pow(2, o + S[((d % 7) + 7) % 7] / 12); }
  ney(d, t, s, v = 1) { const C = this.C, f = this.nota(d), e = C.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v * .20, t + .16); e.gain.setValueAtTime(v * .17, t + s * .6); e.gain.linearRampToValueAtTime(0, t + s); e.connect(this.mg); const vb = C.createOscillator(); vb.frequency.value = 5.1; const vg = C.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .009, t + s * .7); vb.connect(vg); vb.start(t); vb.stop(t + s); for (const [h, a] of [[1, .75], [2, .30], [3, .16], [4, .05]]) { const o = C.createOscillator(); o.frequency.setValueAtTime(f * h * .982, t); o.frequency.linearRampToValueAtTime(f * h, t + .11); vg.connect(o.frequency); const g = C.createGain(); g.gain.value = a; o.connect(g).connect(e); o.start(t); o.stop(t + s + .05); } const ng = C.createGain(); ng.gain.value = .16; ng.connect(e); this.gurultu(ng, t, s, f * 2, f * 2.05, 5, 'bandpass'); }
  tel(d, t, v = 1) { const C = this.C, f = this.nota(d), n = Math.floor(C.sampleRate * 2.2), b = C.createBuffer(1, n, C.sampleRate), x = b.getChannelData(0), P = Math.max(2, Math.round(C.sampleRate / f)); for (let i = 0; i < P; i++) x[i] = Math.random() * 2 - 1; for (let i = P; i < n; i++) x[i] = (x[i - P] * .5 + x[Math.max(0, i - P - 1)] * .5) * .9965; const s = C.createBufferSource(); s.buffer = b; const g = C.createGain(); g.gain.value = .15 * v; s.connect(g).connect(this.mg); s.start(t); }
  guncelle(dt, u) {
    const C = this.C, t = C.currentTime, s = (p, v, k = .12) => p.setTargetAtTime(this.acik ? v : 0, t, k); const h = sat((u.hiz - 18) / 85); s(this.rg.gain, .03 + h * h * .34); this.rf.frequency.setTargetAtTime(260 + h * 1150, t, .2); s(this.rg2.gain, .04 + h * .22); s(this.dg.gain, sat(1 - u.irt / 45) * .20); s(this.mz.gain, .50, .6);
    const m = u.motor, v = m ? sat(m.hiz / 32) : 0; s(this.mk.gain, m ? .055 + .10 * v + .05 * Math.abs(m.gaz) : 0, .2); s(this.sk.gain, m ? .13 * v * v + .01 : 0, .2); if (m) { const f = 35 * (1 + v * 1.25 + .22 * Math.abs(m.gaz)); for (const [o, r] of this.mo) o.frequency.setTargetAtTime(f * r, t, .15); this.mf.frequency.setTargetAtTime(168 + 300 * v + 90 * Math.abs(m.gaz), t, .15); }
    if (this.acik && u.alt < 140 && u.gunduz > .3 && Math.random() < dt * .16) this.marti();
  }
}
// ─────────────────────────────────────────────────────────────
//  UÇUŞ: enerjisi, ataleti ve kanat vuruşu olan bir gövde
// ─────────────────────────────────────────────────────────────
const zemin = (x, z) => Math.max(engel(x, z), 0);
class Ucus {
  constructor(renk) { this.e = new Marti(renk); this.poz = this.e.poz; this.hv = new V3(); this.il = new V3(0, 0, -1); this.hiz = 42; this.yaw = 0; this.pitch = 0; this.roll = 0; this.rv = 0; this.pv = 0; this.faz = 0; this.amp = 0; this.fold = 0; this.yuk = 1; this.suz = 1; this.kac = 0; this.cene = 0; this.kukre = 0; this.fren = 0; this.vurus = 0; this.carpma = 0; this.p = new V3(); this.bakX = 0; this.bakY = 0; }
  goster(g) { this.e.govde.visible = this.e.zar.visible = g; }
  koy(x, y, z, yaw) { this.p.set(x, y, z); this.poz.copy(this.p); this.yaw = yaw; this.pitch = this.roll = this.rv = this.pv = 0; this.hiz = 44; this.e.atIlk = true; }
  adim(dt, g) { // g: x (sağ+), y (yukarı+), kanat, dal, fren, ates
    const v = this.hiz, dal = g.dal ? 1 : 0; this.fren = damp(this.fren, g.fren ? 1 : 0, 3, dt); this.vurus = 0; this.carpma = 0;
    // yatış: ağır gövde komutu geç alır, biraz taşar
    this.rv += ((-g.x * 1.18 * (1 - .3 * dal) - this.roll) * 8.2 - this.rv * 4.5) * dt; this.roll += this.rv * dt; const yr = this.roll * .68 * Math.pow(45 / Math.max(v, 24), .55); this.yaw += yr * dt;
    // yunuslama
    let pt = g.y > 0 ? g.y * .95 : g.y * 1.02; if (Math.abs(g.y) < .02) pt = .012; if (dal) pt = Math.min(pt, 0) * .4 - .92 + Math.max(0, g.y) * .9; pt = Math.min(pt, lerp(-.05, 1, smooth(15, 31, v)));
    const cp = Math.cos(this.pitch); this.il.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp); const p = this.p; let enYk = -1e9; for (const s of [.35, .8, 1.4]) { const x = p.x + this.il.x * v * s, z = p.z + this.il.z * v * s; const zz = zemin(x, z) + 2.2 - (p.y + this.il.y * v * s * .5); if (zz > enYk) enYk = zz; } if (enYk > 0) pt = Math.max(pt, sat(enYk / 24) * .95);
    this.pv += ((pt - this.pitch) * 5.4 - this.pv * 3.7) * dt; this.pitch = clamp(this.pitch + this.pv * dt, -1.35, 1.25);
    // kanat vuruşu kararı
    let ha; if (dal) ha = 0; else if (g.kanat) ha = 1; else if (this.fren > .3) ha = .95; else if (v < 33 || this.pitch > .14) ha = .76; else { this.suz -= dt; if (this.suz < -2.3) this.suz = 2.8 + Math.random() * 2.6; ha = this.suz < 0 ? .52 : 0; } if (ha > .3 && this.amp < .14) this.faz = TAU * .93; this.amp = damp(this.amp, ha, ha > this.amp ? 4.2 : 2.4, dt); const f0 = this.faz;
    if (this.amp > .02) { this.faz += TAU * (.92 + .50 * this.amp + .15 * this.fren) * (Math.sin(this.faz) > 0 ? .94 : 1.10) * dt; } if (this.faz >= TAU) this.faz -= TAU; if (this.amp > .28 && (f0 < .42 || f0 > 5.5) && this.faz >= .42 && this.faz < 2) this.vurus = this.amp;
    const itki = Math.pow(this.amp, 1.5) * 10 * 1.57 * Math.max(0, Math.sin(this.faz)) * (1 - this.fren * .8) * lerp(1.75, 1, smooth(20, 52, v)); this.fold = damp(this.fold, dal ? .94 : smooth(62, 105, v) * .22, dal ? 5 : 3.2, dt);
    this.hiz += (itki - 9.8 * Math.sin(this.pitch) * (this.pitch < 0 ? 1.15 : .92) - lerp(.0012, .00055, this.fold) * v * v - Math.abs(yr) * v * .025 - this.fren * Math.max(0, v - 1.5) * 1.25) * dt; this.hiz = clamp(this.hiz, this.fren > .4 ? 1.5 : 9, 135);
    // hareket
    this.hv.copy(this.il).multiplyScalar(this.hiz); this.hv.y -= Math.max(0, 29 - this.hiz) * .32 * (1 - this.amp * .8) * (1 - this.fren); this.hv.y += g.y * 9 * this.fren; this.hv.x *= 1 - this.fren * .25; this.hv.z *= 1 - this.fren * .25; this.hv.y += this.termal || 0; p.addScaledVector(this.hv, dt);
    const zm = zemin(p.x, p.z), alt = zm + (zm > .5 ? 1.5 : 1.3); this.deniz = kiyi(p.x, p.z) < -4 && p.x > G.x0 && p.x < G.x1 && p.z > G.z0 && p.z < G.z1; if (p.y < alt) { const d = alt - p.y; if (d > 9) { p.addScaledVector(this.il, -d * .35); this.hiz *= .72; this.carpma = 1; this.yaw += (Math.random() - .5) * .3; p.y += Math.min(d, 40 * dt + 1); this.pitch = Math.max(this.pitch, .5); } else { p.y = damp(p.y, alt, 14, dt); if (this.pitch < 0) { if (zm > .5 && this.pitch < -.25) this.carpma = .5; this.pitch *= .8; this.pv *= .6; } } }
    if (p.y > 2150) { p.y = 2150; this.pitch = Math.min(this.pitch, 0); }
    // simge yapılar ve köprü tabliyesi
    for (const c of CARP) { if (p.y < c[4] + 1.2 && p.y > c[3]) { const dx = p.x - c[0], dz = p.z - c[1], r = c[2] + 1.6, d = Math.hypot(dx, dz); if (d < r) { const k = r - d; p.x += dx / (d || 1) * k; p.z += dz / (d || 1) * k; if (k > .6 && this.kac <= 0) { this.carpma = .8; this.hiz *= .8; this.kac = .6; this.yaw += .25 * Math.sign(dx * this.il.z - dz * this.il.x || 1); } } } } this.kac -= dt;
    for (const k of [YER.kopru1, YER.kopru2]) { const o = k.sonuc, a = o.pt(0, 0, 0), b = o.pt(1, 0, 0), ux = (b[0] - a[0]) / o.S, uz = (b[2] - a[2]) / o.S, rx = p.x - a[0], rz = p.z - a[2], t = (rx * ux + rz * uz) / o.S, s = -rx * uz + rz * ux; if (t > -o.yak && t < 1 + o.yak && Math.abs(s) < o.kb + 2) { const y = o.Y(t) - 1.2, dy = p.y - y; if (Math.abs(dy) < 2) { p.y = y + Math.sign(dy || 1) * 2; this.pitch *= .5; if (this.kac <= 0) { this.carpma = .5; this.kac = .8; } } if (Math.abs(s) < 9 && dy < -5 && t > 0 && t < 1) this.kopruAlti = (this.kopruAlti || 0) + 1; } }
    this.yuk = damp(this.yuk, clamp(1 + (this.pv * v * .55 + Math.abs(yr) * v * .5) / 9.8, .1, 3.2) * (1 - this.fold * .5), 6, dt);
    // görünen gövde: vuruşta yükselir, toplanırken çöker
    const A = this.amp, hv = -A * .07 * Math.cos(this.faz - .8); this.irt = p.y - zm; this.poz.set(p.x, p.y + hv * (this.irt < 6 ? .5 : 1), p.z); if (this.poz.y < 1.1) this.poz.y = 1.1;
    this.e.yon.setFromEuler(new THREE.Euler(this.pitch + .035 * A * Math.cos(this.faz + .5) + this.fren * .42, this.yaw, this.roll, 'YXZ')); this.kukre = Math.max(0, this.kukre - dt); const cn = Math.max(0, this.kukre > 0 ? sat(this.kukre * 2) * (.55 + .45 * Math.sin(this.kukre * 24)) : 0);
    this.bakY = damp(this.bakY, clamp(-g.x * .9 + (g.bakY || 0), -1, 1), 2.6, dt); this.bakX = damp(this.bakX, clamp(g.y * .7, -.8, .8), 2.6, dt);
    this.e.guncelle(dt, { faz: this.faz, amp: Math.max(A, .03), fold: this.fold, yuk: this.yuk, donus: yr, dikme: this.pv, cene: cn, bakY: this.bakY, bakX: this.bakX, ayak: Math.max(this.fren, sat((9 - this.irt) / 8) * .3), fren: this.fren, hiz: sat(v / 45) + .3, hizMs: v, kR: sat(g.x), kL: sat(-g.x) });
  }
}
function otopilot(u, h, o = {}) { const dx = h.x - u.p.x, dy = h.y - u.p.y, dz = h.z - u.p.z, d = Math.hypot(dx, dz), hy = Math.atan2(-dx, -dz), e = angDiff(u.yaw, hy); return { x: clamp(-e * 1.5, -1, 1) * (o.yum || 1), y: clamp(Math.atan2(dy, Math.max(d, 60)) * 1.2, -.8, .8), kanat: o.hiz ? u.hiz < o.hiz : u.hiz < 40, dal: false, fren: o.hiz ? u.hiz > o.hiz + 9 : false }; }

// ─────────────────────────────────────────────────────────────
//  GEMİ: Karasu'daki teknenin gövdesi ve sürüşü, Boğaz'ın dalgasına ve ölçeğine uyarlandı
//  ileri = −Z. Tekne boyu ≈ 11 m, uygulamada 1,3 kat
// ─────────────────────────────────────────────────────────────
const GEMI_OLCEK = 1.3;
// Denizin işlemcideki karşılığı: ekran kartındaki aynı spektrumun en güçlü bileşenleri
class Dalga {
  constructor(ok, adet = 72) {
    const N = ok.N, hepsi = [];
    for (let c = 0; c < 2; c++) {
      const d = ok.tayf[c], dk = TAU / ok.L[c];
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const q = (j * N + i) * 4, e = d[q] ** 2 + d[q + 1] ** 2 + d[q + 2] ** 2 + d[q + 3] ** 2; if (e < 1e-9) continue;
        const kx = (i < N / 2 ? i : i - N) * dk, kz = (j < N / 2 ? j : j - N) * dk; hepsi.push([e, kx, kz, Math.sqrt(9.81 * Math.hypot(kx, kz)), d[q], d[q + 1], d[q + 2], d[q + 3]]);
      }
    }
    hepsi.sort((a, b) => b[0] - a[0]); this.k = hepsi.slice(0, adet); this.re = new Float64Array(adet); this.im = new Float64Array(adet);
  }
  zaman(t) { this.k.forEach((k, i) => { const c = Math.cos(k[3] * t), s = Math.sin(k[3] * t); this.re[i] = k[4] * c - k[5] * s + k[6] * c + k[7] * s; this.im[i] = k[4] * s + k[5] * c - k[6] * s + k[7] * c; }); }
  y(x, z) { let h = 0; const K = this.k; for (let i = 0; i < K.length; i++) { const f = K[i][1] * x + K[i][2] * z; h += this.re[i] * Math.cos(f) - this.im[i] * Math.sin(f); } return h * lerp(.18, 1, sat(-kiyi(x, z) / 120)); }
}
// gövde boyaları: Karasu'nun malzeme sırasıyla [kırmızı, yeşil, mavi, pürüz, metal]
const GEMI_BOYA = { 0: [.012, .040, .125, .26, .10], 1: [.80, .79, .75, .30, .03], 3: [.80, .79, .74, .36, .04], 4: [.030, .040, .052, .40, .5], 7: [.010, .022, .034, .07, .3], 15: [.235, .115, .050, .62, 0] };
function gemiAgi(ham) {
  const p = GEMI_PAKET, dv = new DataView(ham), P = new Float32Array(p.v * 3), N = new Float32Array(p.v * 3), A = new Float32Array(p.v), I = new Uint16Array(ham, p.v * 10, p.t); let o = 0;
  for (let i = 0; i < p.v; i++) { const x = dv.getInt16(o, true), y = dv.getInt16(o + 2, true), z = dv.getInt16(o + 4, true); o += 6; P[i * 3] = z * p.s; P[i * 3 + 1] = y * p.s; P[i * 3 + 2] = -x * p.s; }
  for (let i = 0; i < p.v; i++) { const x = dv.getInt8(o), y = dv.getInt8(o + 1), z = dv.getInt8(o + 2); o += 3; N[i * 3] = z / 126; N[i * 3 + 1] = y / 126; N[i * 3 + 2] = -x / 126; }
  for (let i = 0; i < p.v; i++) A[i] = dv.getUint8(o++);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('aM', new THREE.BufferAttribute(A, 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}
const GEMI_PAKET = {"v":31707,"t":142656,"s":0.0001843719482421875,"m":[[0.005,0.014,0.024,0.32,0.53,0,0,0],[1,0.095,0.002,0.33,0.25,0,0,0],[0.01,0.014,0.017,0.52,0.22,0,0,0],[1,0.863,0.617,0.4,0.34,0,0,0],[0.017,0.022,0.026,0.44,0.63,0,0,0],[0.008,0.011,0.014,0.61,0.1,0,0,0],[0.323,0.392,0.407,0.3,0.84,0,0,0],[0.005,0.02,0.033,0.143,0.64,0,0,0],[0.003,0.005,0.007,0.51,0.4,0,0,0],[1,0.015,0.002,0.52,0.22,3.2,0.048,0.0064],[1,0.413,0.01,0.42,0.33,0,0,0],[1,0.434,0.08,0.52,0.22,3.7,1.6058000000000001,0.29600000000000004],[0.002,1,0.216,0.52,0.22,0.0056,2.8,0.6048],[0.305,0.06,0.021,0.69,0.55,0,0,0],[1,0.913,0.73,0.52,0.22,6,5.478,4.38],[0.191,0.082,0.031,0.86,0,0,0,0]]};
class Gemi {
  constructor(ham) {
    const m = GEMI_PAKET.m.map((q, i) => GEMI_BOYA[i] ? [...GEMI_BOYA[i], ...q.slice(5)] : q), S = GEMI_OLCEK; this.g = new THREE.Group(); this.g.rotation.order = 'YXZ';
    const mat = malzeme({ side: THREE.DoubleSide, uniforms: { uA: { value: m.map(q => new V4(q[0], q[1], q[2], q[3])) }, uB: { value: m.map(q => new V4(q[4], q[5], q[6], q[7])) } },
      vertexShader: `in float aM;uniform vec4 uA[${m.length}],uB[${m.length}];out vec3 vP,vN,vL;flat out vec4 vA,vB;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vL=position;vN=mat3(modelMatrix)*normal;int i=int(aM+.5);vA=uA[i];vB=uB[i];gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: GL.fragBas + `in vec3 vN,vL;flat in vec4 vA,vB;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;vec3 al=vA.rgb;float ro=vA.a,me=vB.x;
       float n=texture(tNoise,vL.zy*.9+vL.x*.3).b;al*=.93+.14*n;if(ro>.6&&al.r>al.b*2.){float t=abs(fract(vL.x*5.)-.5);al*=mix(.45,1.,smoothstep(.03,.09,t))*(.8+.4*texture(tNoise,vL.xz*vec2(3.,.35)).r);}
       float is=smoothstep(.25,-.05,vL.y);al*=1.-.35*is;ro=mix(ro,.12,is*.7);
       float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al*(1.-me),ro,mix(vec3(.045),max(al,vec3(.02)),me),1.,sh)+vB.yzw*mix(.06,.75,uGece);c+=al*(1.-me)*vec3(1.,.72,.42)*uGece*.16*exp(-max(length(vL-vec3(0.,1.6,1.6))-1.,0.)*.55);oC=vec4(min(c,vec3(60.)),1.);}` });
    const a = katman(new THREE.Mesh(gemiAgi(ham), mat), 0, 1, 2); a.scale.setScalar(S); a.frustumCulled = false; this.g.add(a);
    // Türk bayrağı: kıç direğinde, ölçüleri 2983 sayılı kanundaki oranlarla
    { const g = new THREE.PlaneGeometry(1.5, 1, 24, 10); g.translate(.75, 0, 0); const f = malzeme({ side: THREE.DoubleSide, uniforms: { uR: this.uR = { value: .6 } }, vertexShader: `uniform float uTime,uR;out vec3 vP,vN;out vec2 vQ;void main(){vQ=uv*vec2(1.5,1.);float x=position.x,f=x*4.2-uTime*(5.+uR*5.),a=.13*x;vec3 l=vec3(position.x*(1.-.03*x),position.y-(1.-uR)*x*x*.16,sin(f)*a);vec4 w=modelMatrix*vec4(l,1.);vP=w.xyz;vN=mat3(modelMatrix)*normalize(vec3(-cos(f)*a*4.2,0.,1.));gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader: GL.fragBas + `in vec3 vN;in vec2 vQ;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;float e=fwidth(vQ.x)*.8+.002;float ay=smoothstep(e,-e,length(vQ-vec2(.5,.5))-.25)*smoothstep(-e,e,length(vQ-vec2(.5625,.5))-.2);
         vec2 y=vec2(.8208-vQ.x,vQ.y-.5);float a=atan(y.y,y.x),k=PI*2./5.;a=mod(a+k*.5,k)-k*.5;vec2 q=length(y)*vec2(cos(a),abs(sin(a)));vec2 A=vec2(.125,0.),B=.125*.38197*vec2(cos(PI/5.),sin(PI/5.));vec2 d=B-A,r=q-A;float s=(r.x*d.y-r.y*d.x)/length(d);float yl=smoothstep(e,-e,s);
         vec3 al=mix(vec3(.72,.008,.014),vec3(.88),max(ay,yl));float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al,.85,vec3(.03),1.,sh);c+=uKeyCol*al*.10*sh*sat(dot(-N,uKeyDir));oC=vec4(c,1.);}` });
      const b = katman(new THREE.Mesh(g, f), 0, 1, 2); b.frustumCulled = false; b.rotation.y = -PI / 2 + .62; b.scale.setScalar(1.55); b.position.set(0, 2.55 * S, 4.05 * S); const T = new Teller(); T.ekle([0, .9 * S, 4.05 * S], [0, 3.1 * S, 4.05 * S], .045, [.7, .7, .68]); this.g.add(b, T.mesh()); }
    this.anten = antenKur(this.g); SAHNE.add(this.g); this.dalga = new Dalga(OKY); this.gemi = true; this.poz = new V3(); this.p = new V3(); this.hv = new V3(); this.il = new V3(0, 0, -1); this.hiz = 0; this.v = 0; this.yaw = this.pitch = this.roll = 0; this.dumen = 0; this.gaz = 0; this.yat = 0; this.deniz = true; this.irt = 1; this.vurus = this.carpma = this.fold = this.fren = this.kukre = this.termal = 0; this.turbo = 0; this.kopruAlti = 0; this.top = [0, 0, 0];
  }
  goster(g) { this.g.visible = g; }
  koy(x, z, yaw, v = 0) { this.p.set(x, 0, z); this.yaw = yaw; this.v = this.hiz = v; this.dumen = this.yat = this.pitch = this.roll = 0; this.ilk = true; }
  adim(dt, g) { // g: x dümen (sağ+), y gaz (ileri+), kanat = turbo, fren
    const v = this.v, CAP = 21; this.carpma = 0; this.kukre = Math.max(0, this.kukre - dt); this.turbo = damp(this.turbo, g.kanat ? 1 : 0, 2.2, dt); this.fren = damp(this.fren, g.fren ? 1 : 0, 5, dt);
    const gaz = g.kanat ? 1 : clamp(g.y, -1, 1); this.gaz = damp(this.gaz, gaz, 4, dt); const cap = CAP * (1 + .52 * this.turbo);
    if (g.fren) this.v = damp(v, 0, 1.5, dt); else if (gaz > .05) this.v = damp(v, cap * gaz, v > cap * gaz ? .5 : .62, dt); else if (gaz < -.05) this.v = damp(v, v > .5 ? -2 : -6 * -gaz, v > .5 ? 1.1 : .8, dt); else this.v = damp(v, 0, .20, dt);
    this.dumen = damp(this.dumen, g.x, 4.4, dt); const av = Math.abs(this.v), yr = -this.dumen * (.10 + .62 * sat(av / 9)) * (1 - .30 * sat(av / 32)) * (this.v < -.3 ? -1 : 1); this.yaw += yr * dt; this.v -= Math.abs(yr) * av * .10 * dt * Math.sign(this.v); this.yat = damp(this.yat, yr * sat(av / 16) * .36, 3.2, dt);
    this.il.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); const p = this.p, S = GEMI_OLCEK; p.x += this.il.x * this.v * dt; p.z += this.il.z * this.v * dt;
    // kıyı: burun, orta ve kıç ayrı ayrı bakılır
    const vur = (nx, nz, k) => { p.x += nx * k; p.z += nz * k; const ic = nx * this.il.x + nz * this.il.z, s = this.v * ic; if (s < -1.2) { this.carpma = Math.min(1, -s / 14); this.v *= -.22; } else this.v *= 1 - .8 * dt; const kr = this.il.x * nz - this.il.z * nx; this.yaw -= Math.sign(kr || 1) * dt * .9 * sat(av / 5 + .2); };
    for (const q of [5.3, 0, -4.4]) { const x = p.x + this.il.x * q * S, z = p.z + this.il.z * q * S, d = kiyi(x, z) + 7; if (d > 0) { const y = kiyiYon(x, z); vur(-Math.cos(y), -Math.sin(y), Math.min(d, 6)); } for (const c of CARP) if (c[3] < 0 && c[4] > 0) { const dx = x - c[0], dz = z - c[1], r = c[2] + 3.4, u = Math.hypot(dx, dz); if (u < r) vur(dx / (u || 1), dz / (u || 1), r - u); } }
    for (const t of CN.t) { const dx = p.x - t.x, dz = p.z - t.z; if (dx * dx + dz * dz > (t.boy * .5 + 14) ** 2) continue; const c = Math.cos(t.yon), s = Math.sin(t.yon), a = dx * c + dz * s, b = -dx * s + dz * c, A = t.boy * .5 + 6, B = t.boy * (t.boy > 30 ? .10 : .17) + 5.5, e = Math.hypot(a / A, b / B); if (e < 1) { const na = a / (A * A), nb = b / (B * B), l = Math.hypot(na, nb) || 1, nx = (na * c - nb * s) / l, nz = (na * s + nb * c) / l; vur(nx, nz, Math.min((1 - e) * B, 1.5)); } }
    // dalgaya oturuş: baş, kıç, sancak, iskele yükseklikleri
    const D0 = this.dalga; D0.zaman(U.uTime.value); const yx = -this.il.z, yz = this.il.x, h = (a, b) => D0.y(p.x + this.il.x * a * S + yx * b * S, p.z + this.il.z * a * S + yz * b * S), hb = h(4.2, 0), hk = h(-3.8, 0), hr = h(0, 1.5), hl = h(0, -1.5), ho = h(0, 0), kay = sat(av / 20), kR = this.ilk ? 1e3 : 1; this.ilk = false;
    p.y = damp(p.y, (hb + hk + hr + hl + ho) / 5 + .10 + kay * .38, 5.5 * kR, dt); this.pitch = damp(this.pitch, Math.atan2(hb - hk, 8 * S) * 1.15 + .012 + .075 * kay * (1 - .45 * kay) + this.gaz * .018, 4.6 * kR, dt); this.roll = damp(this.roll, Math.atan2(hr - hl, 3 * S) * .75 + this.yat, 4.4 * kR, dt);
    this.poz.copy(p); this.g.position.copy(p); this.g.rotation.set(this.pitch, this.yaw, this.roll); this.hiz = Math.abs(this.v); this.hv.copy(this.il).multiplyScalar(this.v); this.uR.value = damp(this.uR.value, sat(.35 + av / 22), 2, dt);
    for (const k of [YER.kopru1, YER.kopru2]) { const o = k.sonuc, a = o.pt(0, 0, 0), b = o.pt(1, 0, 0), ux = (b[0] - a[0]) / o.S, uz = (b[2] - a[2]) / o.S, rx = p.x - a[0], rz = p.z - a[2], t = (rx * ux + rz * uz) / o.S, s = -rx * uz + rz * ux; if (t > 0 && t < 1 && Math.abs(s) < 9) this.kopruAlti = 9; }
    this.anten.rotation.y -= dt * TAU / 2.5; this.iz(dt, av, hb);
  }
  iz(dt, av, hb) { // pruva dalgası, kıç köpüğü, serpinti
    if (av < .6) return; const S = GEMI_OLCEK, p = this.p, r = () => Math.random() - .5, il = this.il, yx = -il.z, yz = il.x, k = sat(av / 20), yer = (a, b) => [p.x + il.x * a * S + yx * b * S, p.z + il.z * a * S + yz * b * S];
    { const [x, z] = yer(-4.6 * Math.sign(this.v), 0); DAL.ekle(x, z, 2.5, 5 + 12 * k); } for (const s of [-1, 1]) { const [x, z] = yer(2.6, 1.7 * s); DAL.ekle(x, z, 1.7, 4 + 9 * k); }
    const carp = sat((hb - p.y + .3) * 1.2), say = n => { let q = n * dt; q = Math.floor(q) + (Math.random() < q % 1 ? 1 : 0); return q; };
    for (const s of [-1, 1]) { for (let i = say((46 + 90 * carp) * k * k); i--;) { const a = lerp(3.6, .8, Math.random()), [x, z] = yer(a, (1.2 + .5 * (1 - a / 4)) * s), d = 3 + 6 * k * Math.random(); PRC.ekle(PR.SERPINTI, x, p.y + .4, z, this.hv.x * .55 + yx * s * d + r() * 2, 1.2 + 3.4 * k * Math.random() + 2.5 * carp, this.hv.z * .55 + yz * s * d + r() * 2, .6 + Math.random() * .7, .32, 1.9, 1.2, 6, .55 + .4 * k); } for (let i = say(70 * k * k); i--;) { const [x, z] = yer(3 * Math.random() + .5, 1.45 * s), d = 4 + 8 * k * Math.random(); PRC.ekle(PR.DAMLA, x, p.y + .4, z, this.hv.x * .7 + yx * s * d, 2 + 5 * k * Math.random(), this.hv.z * .7 + yz * s * d, 1, .03 + .03 * Math.random(), 0, .25, 9.8, 1); } }
    for (let i = say(60 * k); i--;) { const [x, z] = yer(-4.7, r() * 1.7); PRC.ekle(PR.SERPINTI, x, p.y + .15, z, this.hv.x * .15 + r() * 4, 1 + 3.2 * k * Math.random(), this.hv.z * .15 + r() * 4, .7 + Math.random() * .8, .4, 2.2, 1.2, 5, .6 * k + .15); }
  }
}
// açık denizde nokta: verilen konumu kıyıdan en az d metre açığa taşır
function aciga(la, lo, d) { let [x, z] = LL(la, lo); for (let i = 0; i < 40 && kiyi(x, z) > -d; i++) { const y = kiyiYon(x, z), s = Math.min(14, kiyi(x, z) + d + 1); x -= Math.cos(y) * s; z -= Math.sin(y) * s; } return [x, z]; }
const DURAK = [
  { ad: 'Kız Kulesi', lat: 41.0222, lon: 29.0012, d: 60, soz: 'Kız Kulesi', alt: 'Salacak açığında, suyun ortasında. Birinci fener yandı.' },
  { ad: 'Sarayburnu', lat: 41.0168, lon: 28.9915, d: 60, soz: 'Sarayburnu', alt: 'Topkapı Sarayı tam üstünde. İkinci fener yandı.' },
  { ad: 'Karaköy', lat: 41.0234, lon: 28.9815, d: 48, soz: 'Karaköy', alt: 'Tepede Galata Kulesi, 1348. Üçüncü fener yandı.' },
  { ad: 'Dolmabahçe', lat: 41.0372, lon: 29.0020, d: 60, soz: 'Dolmabahçe', alt: 'Sarayın rıhtım kapıları denize açılır. Dördüncü fener yandı.' },
  { ad: 'Ortaköy', lat: 41.0462, lon: 29.0290, d: 50, soz: 'Ortaköy', alt: 'Cami 1856’dan beri tam kıyıda. Beşinci fener yandı.' },
  { ad: 'Rumeli Hisarı', lat: 41.0838, lon: 29.0590, d: 55, soz: 'Rumeli Hisarı', alt: '1452’de, dört ayda yapıldı. Altıncı fener yandı.' },
  { ad: 'Anadolu Hisarı', lat: 41.0822, lon: 29.0650, d: 48, soz: 'Anadolu Hisarı', alt: 'Boğaz’ın en dar yeri. Yedi fener de yandı.' },
];

// ─────────────────────────────────────────────────────────────
//  SEYİR RADARI: dönen antenin gördüğü kıyı, köprü ve gemi yankıları (kuzey yukarıda)
//  Yankılar uydurma değildir: kıyı uzaklık haritasından, köprü ve gemilerin gerçek yerinden hesaplanır
// ─────────────────────────────────────────────────────────────
const RADAR_MENZIL = [310, 620, 1240]; // birim; yatayda 500 m, 1 km, 2 km
class Radar {
  constructor(cv) { this.cv = cv; this.c = cv.getContext('2d'); this.m = 1; this.a = 0; this.kx = this.kz = 0; this.hedef = null; this.yakin = 0; this.boyut(); }
  boyut() { const n = Math.round(Math.min(2, devicePixelRatio || 1) * 210); this.n = this.cv.width = this.cv.height = n; this.b = tuval(n, n); this.g = this.b.getContext('2d'); this.b2 = tuval(n, n); this.g2 = this.b2.getContext('2d'); this.zemin(); }
  get R() { return RADAR_MENZIL[this.m]; }
  menzil() { this.m = (this.m + 1) % 3; this.g.clearRect(0, 0, this.n, this.n); this.zemin(); return ['500 metre', '1 kilometre', '2 kilometre'][this.m]; }
  zemin() {
    const n = this.n, h = n / 2, z = this.z = tuval(n, n), c = z.getContext('2d'), u = n / 210; c.beginPath(); c.arc(h, h, h, 0, 7); c.clip(); const d = c.createRadialGradient(h, h, 0, h, h, h); d.addColorStop(0, '#072420'); d.addColorStop(1, '#020b0d'); c.fillStyle = d; c.fillRect(0, 0, n, n); c.strokeStyle = 'rgba(96,255,206,.20)'; c.lineWidth = u;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(h, h, (h - 13 * u) * i / 3, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(h, 13 * u); c.lineTo(h, n - 13 * u); c.moveTo(13 * u, h); c.lineTo(n - 13 * u, h); c.stroke();
    c.fillStyle = 'rgba(170,255,226,.72)'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let a = 0; a < 360; a += 10) { const s = Math.sin(a * RAD), k = -Math.cos(a * RAD), r = h - 13 * u, q = a % 30 ? 3 : 6; c.strokeStyle = `rgba(120,255,214,${a % 30 ? .28 : .6})`; c.beginPath(); c.moveTo(h + s * r, h + k * r); c.lineTo(h + s * (r + q * u), h + k * (r + q * u)); c.stroke(); } c.font = `700 ${9.5 * u}px Seyir,system-ui,sans-serif`; for (const [t, a] of [['K', 0], ['D', 90], ['G', 180], ['B', 270]]) c.fillText(t, h + Math.sin(a * RAD) * (h - 21 * u), h - Math.cos(a * RAD) * (h - 21 * u));
    c.font = `600 ${7.5 * u}px Seyir,system-ui,sans-serif`; c.fillStyle = 'rgba(150,255,220,.55)'; for (let i = 1; i < 3; i++) c.fillText(mesafe(this.R * METRE * i / 3), h + 15 * u, h - (h - 13 * u) * i / 3 + 6 * u);
  }
  // tek ışın: kıyıya kadar boş, kıyıda parlak, arkasında sönen kara yankısı
  isin(a, D) {
    const n = this.n, h = n / 2, u = n / 210, r1 = h - 13 * u, k = r1 / this.R, s = Math.sin(a), c = -Math.cos(a), g = this.g, ad = this.R / 78; let ic = 0, once = false;
    for (let r = ad * 1.4; r < this.R; r += ad) { const x = D.p.x + s * r, z = D.p.z + c * r, kd = kiyi(x, z); if (kd > 0) { ic += ad; const nz = hash2(Math.round(x / 9), Math.round(z / 9)), g0 = once ? Math.exp(-ic / 95) * (.25 + .75 * nz) * (nz > .42 ? 1 : .28) : 1; once = true; if (g0 > .05) { g.fillStyle = `rgba(255,${176 + 40 * nz | 0},${70 + 50 * nz | 0},${g0.toFixed(2)})`; const w = Math.max(1.6 * u, r * k * .034); g.fillRect(h + s * r * k - w / 2, h + c * r * k - w / 2, w, w); } } else { if (once) ic += ad * .5; if (r < this.R * .16 && Math.random() < .10) { g.fillStyle = 'rgba(110,255,205,.35)'; g.fillRect(h + s * r * k, h + c * r * k, 1.3 * u, 1.3 * u); } } }
  }
  adim(dt, D) {
    const n = this.n, h = n / 2, u = n / 210, r1 = h - 13 * u, k = r1 / this.R, g = this.g, c = this.c; // geminin yer değiştirmesi eski yankıları kaydırır
    if (this.sx !== undefined) { this.kx += (D.p.x - this.sx) * k; this.kz += (D.p.z - this.sz) * k; const a = Math.trunc(this.kx), b = Math.trunc(this.kz); if (Math.abs(a) > n || Math.abs(b) > n) { g.clearRect(0, 0, n, n); this.kx = this.kz = 0; } else if (a || b) { this.kx -= a; this.kz -= b; this.g2.clearRect(0, 0, n, n); this.g2.drawImage(this.b, -a, -b); g.clearRect(0, 0, n, n); g.drawImage(this.b2, 0, 0); } } this.sx = D.p.x; this.sz = D.p.z;
    this.so = (this.so || 0) + dt; if (this.so > .1) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = `rgba(0,0,0,${(1 - Math.exp(-this.so * .48)).toFixed(3)})`; g.fillRect(0, 0, n, n); g.globalCompositeOperation = 'source-over'; this.so = 0; }
    const a0 = this.a, a1 = a0 + dt * TAU / 2.5; for (let a = a0; a < a1; a += .022) this.isin(a, D); this.a = a1 % TAU; const icinde = b => { const q = ((b - a0) % TAU + TAU) % TAU; return q < a1 - a0; };
    const yanki = (x, z, b, w) => { const dx = x - D.p.x, dz = z - D.p.z, r = Math.hypot(dx, dz); if (r > this.R || r < 4) return; const y = Math.atan2(dx, -dz); if (!icinde(y)) return; g.save(); g.translate(h + dx * k, h + dz * k); g.rotate(y); g.fillStyle = 'rgba(255,238,168,1)'; g.shadowColor = '#ffc24a'; g.shadowBlur = 5 * u; const e = Math.max(4.5 * u, b * k), q = Math.max(2.6 * u, w * k); g.beginPath(); g.ellipse(0, 0, e / 2, q / 2, 0, 0, 7); g.fill(); g.restore(); };
    let en = 1e9; this.hedef = null; for (const t of CN.t) { yanki(t.x, t.z, t.boy, t.boy * .3); const d = Math.hypot(t.x - D.p.x, t.z - D.p.z) - t.boy * .4; if (t.boy > 20 && d < en) { en = d; this.hedef = t; } } this.yakin = en; if (YER.kiz) yanki(YER.kiz.x, YER.kiz.z, 26, 20);
    for (const q of [YER.kopru1, YER.kopru2, YER.galatakoprusu]) { const o = q?.sonuc; if (!o) continue; for (let i = 0; i <= 26; i++) { const p = o.pt(i / 26, 0, 0); yanki(p[0], p[2], 16, 8); } }
    // ekran: zemin, yankılar, tarayan ışın, pruva çizgisi
    c.clearRect(0, 0, n, n); c.drawImage(this.z, 0, 0); c.save(); c.beginPath(); c.arc(h, h, r1, 0, 7); c.clip(); c.drawImage(this.b, 0, 0); if (c.createConicGradient) { const w = c.createConicGradient(this.a - PI / 2 - .9, h, h), son = .9 / TAU; w.addColorStop(0, 'rgba(80,255,200,0)'); w.addColorStop(son * .98, 'rgba(80,255,200,.30)'); w.addColorStop(son, 'rgba(190,255,232,.85)'); w.addColorStop(Math.min(1, son + .004), 'rgba(80,255,200,0)'); w.addColorStop(1, 'rgba(80,255,200,0)'); c.fillStyle = w; c.fillRect(0, 0, n, n); }
    c.restore(); c.save(); c.translate(h, h); c.rotate(-D.yaw); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.2 * u; c.setLineDash([5 * u, 4 * u]); c.beginPath(); c.moveTo(0, -7 * u); c.lineTo(0, -r1); c.stroke(); c.setLineDash([]); c.fillStyle = '#eafff8'; c.beginPath(); c.moveTo(0, -7.5 * u); c.lineTo(3.6 * u, 5 * u); c.lineTo(-3.6 * u, 5 * u); c.closePath(); c.fill(); c.restore();
  }
}
// Köprü üstünde dönen açık anten
function antenKur(g) {
  const B = new Yapici(), S = GEMI_OLCEK; B.kutu(0, 0, 0, .34, .26, .34, [.78, .79, .80], MZ.CELIK); const ayak = katman(new THREE.Mesh(B.geo(), yapiMalzemesi()), 0, 1); const C = new Yapici(); C.kutu(0, 0, 0, 1.75, .17, .20, [.86, .87, .88], MZ.CELIK); C.kutu(0, .02, .105, 1.60, .12, .02, [.60, .10, .07], MZ.BOYA); const kol = katman(new THREE.Mesh(C.geo(), yapiMalzemesi()), 0, 1);
  const G2 = new THREE.Group(); G2.add(ayak, kol); kol.position.y = .27; G2.position.set(0, 3.62 * S, -1.1 * S); G2.scale.setScalar(S * .92); for (const m of [ayak, kol]) m.frustumCulled = false; g.add(G2); return kol;
}

// ─────────────────────────────────────────────────────────────
//  GİRDİ: klavye, fare, dokunma ve oyun kolu tek bir komuta çevrilir
//  Martı:  W hızlan · S yavaşla, asılı kal · A D dön · yukarı aşağı oklar ya da fare: yüksel, alçal · Boşluk yüksel · Shift dal
//  Gemi:   W S makine kolu (kademe kademe) · A D dümen · Boşluk tam yol · Q dur
// ─────────────────────────────────────────────────────────────
const TUS = {}; const FARE = { x: 0, y: 0, kilit: false, sol: false, sag: false, konum: false, et: 0, yol: 0 }; const DOK = { x: 0, y: 0, kanat: false, dal: false, bak: false, var: false };
const kayit = { al(k) { try { return localStorage.getItem('zr.bogaz.' + k); } catch (e) { return null; } }, yaz(k, v) { try { localStorage.setItem('zr.bogaz.' + k, v); return true; } catch (e) { return false; } } };
let KILIT = kayit.al('kilit') === '1', TERS = kayit.al('ters') === '1', HASSAS = clamp(+(kayit.al('hassas') || 1), .4, 1.8), oyunKolu = !!navigator.getGamepads, kolSes = false, kolD = 0, kolU = false;
// Gömülü sayfalarda oyun kolu yasak olabilir: ilk hatada bir daha sorulmaz
function kollar() { if (!oyunKolu) return []; try { return navigator.getGamepads() || []; } catch (e) { oyunKolu = false; return []; } }
// Makine kolu: -1 tornistan, 0 dur, 1 ağır yol, 2 yarım yol, 3 yol, 4 tam yol
const KADEME = [['Tornistan', -.6], ['Dur', 0], ['Ağır yol', .3], ['Yarım yol', .55], ['Yol', .8], ['Tam yol', 1]];
function kademe(k) { k = clamp(Math.round(k), -1, 4); if (k === O.kademe) return; O.kademe = k; SES?.tik?.(); kolYaz(); }
function kolYaz() { const k = O.kademe ?? 0, y = $('kolS'); if (!y) return; $('kolA').textContent = KADEME[k + 1][0]; for (const e of $$('#kolS button')) e.setAttribute('aria-pressed', +e.dataset.k === k); }
const olu = (v, d) => { const a = Math.abs(v); return a < d ? 0 : Math.sign(v) * Math.min(1, (a - d) / (1 - d)); };
function girdi(dt) {
  const t = k => TUS[k] ? 1 : 0, gemi = O.mod === 'gemi', ts = TERS ? -1 : 1; let x = t('KeyD') + t('ArrowRight') - t('KeyA') - t('ArrowLeft'), y = 0, kanat = false, dal = false, fren = false;
  if (gemi) { y = KADEME[(O.kademe ?? 0) + 1][1]; if (TUS.Space || DOK.kanat) { kanat = true; y = 1; } x += DOK.x; }
  else {
    y = t('ArrowUp') - t('ArrowDown'); kanat = !!(TUS.KeyW || FARE.sol || DOK.kanat); fren = !!(TUS.KeyS || TUS.KeyQ); dal = !!(TUS.ShiftLeft || TUS.ShiftRight || DOK.dal); if (TUS.Space) { y = Math.max(y, .85); kanat = true; }
    // fare: imlecin ortadan uzaklığı kadar döner; klavyeyle yön verilince fare susar, oynatılınca geri gelir
    if (x || y) { FARE.et = 0; FARE.yol = 0; } else if (FARE.yol > 26) FARE.et = damp(FARE.et, 1, 6, dt);
    if (FARE.kilit) { const s = Math.exp(-dt * .9); FARE.x *= s; FARE.y *= s; } const acik = FARE.kilit || FARE.konum && !FARE.ust && !FARE.sag, e = acik ? FARE.et : 0; FARE.gx = damp(FARE.gx || 0, FARE.x * e, 9, dt); FARE.gy = damp(FARE.gy || 0, FARE.y * e, 9, dt);
    x += clamp(olu(FARE.gx, .07) * 1.25 * HASSAS, -1, 1) + DOK.x; y += (clamp(olu(FARE.gy, .07) * 1.25 * HASSAS, -1, 1) + DOK.y) * ts;
  }
  for (const p of kollar()) if (p && p.connected) {
    const o = a => olu(a || 0, .13), b = i => !!p.buttons[i]?.pressed; x += o(p.axes[0]);
    if (gemi) { const a = -o(p.axes[1]); if (a) y = a; const d = (b(12) || b(7) ? 1 : 0) - (b(13) || b(6) ? 1 : 0); if (d && d !== kolD) kademe((O.kademe ?? 0) + d); kolD = d; }
    else { y -= o(p.axes[1]) * ts; kanat ||= b(0) || b(7); dal ||= b(6); fren ||= b(4) || b(1); }
    const rx = o(p.axes[2]), ry = o(p.axes[3]); if (rx || ry) { O.kam.bx += rx * dt * 2.6; O.kam.by += ry * dt * 1.6; O.bakT = O.t; }
    if (b(3) && !kolSes) kukret(); kolSes = b(3); if (b(2) && !kolU) kameraGec(); kolU = b(2); break;
  }
  x = clamp(x, -1, 1); y = clamp(y, -1, 1); if (Math.abs(x) > .06 || !gemi && (Math.abs(y) > .06 || kanat || dal || fren)) O.elle = O.t;
  return { x: Math.sign(x) * Math.pow(Math.abs(x), 1.3), y: gemi ? y : Math.sign(y) * Math.pow(Math.abs(y), 1.25), kanat, dal, fren };
}

// ─────────────────────────────────────────────────────────────
//  OYUN
// ─────────────────────────────────────────────────────────────
const $ = i => document.getElementById(i), $$ = s => [...document.querySelectorAll(s)];
// ─────────────────────────────────────────────────────────────
//  EKRANDAKİ ARAÇLAR: pusula, mini harita, mekân adları, göstergeler, araç çubuğu, büyük harita
// ─────────────────────────────────────────────────────────────
const METRE = 1 / OLCEK; // oyun birimi yatayda gerçek metreye çevrilir
// ad, kısa bilgi, YER anahtarı ya da [enlem, boylam], tanıma uzaklığı, yazının yüksekliği, öncelik
const MEKAN = [
  ['Kız Kulesi', 'Salacak açığında, suyun ortasında', 'kiz', 330, 44, 9], ['Galata Kulesi', '1348, Cenevizlilerden', 'galata', 300, 84, 9], ['Sultanahmet Camii', '1617, altı minare', 'sultanahmet', 230, 72, 9], ['Ayasofya', '537', 'ayasofya', 230, 68, 9], ['Süleymaniye Camii', '1557, Mimar Sinan', 'suleymaniye', 330, 82, 9], ['Topkapı Sarayı', 'Sarayburnu', 'topkapi', 260, 52, 8],
  ['Dolmabahçe Sarayı', '1856', 'dolmabahce', 330, 34, 8], ['Ortaköy Camii', 'Büyük Mecidiye, 1856, tam kıyıda', 'ortakoy', 230, 48, 8], ['Rumeli Hisarı', '1452, dört ayda yapıldı', 'hisar', 380, 48, 9], ['Anadolu Hisarı', 'Boğaz’ın en dar yeri', 'anadoluhisari', 280, 36, 8], ['Büyük Çamlıca Camii', 'Şehrin en yüksek tepesinde', 'camlica', 420, 112, 8], ['Çamlıca Kulesi', '369 metre', 'kule', 400, 310, 8],
  ['Haydarpaşa Garı', '1909', 'haydarpasa', 330, 44, 8], ['Galata Köprüsü', 'Balıkçılar yine yerinde', 'galatakoprusu', 200, 16, 6], ['15 Temmuz Şehitler Köprüsü', '1973, Boğaz’ın ilk köprüsü', 'kopru1', 260, 140, 8], ['Fatih Sultan Mehmet Köprüsü', '1988', 'kopru2', 260, 120, 8],
  ['Yeni Cami', 'Eminönü, 1665', 'yenicami', 170, 58, 7], ['Rüstem Paşa Camii', 'Mimar Sinan, çinileriyle ünlü', 'rustem', 120, 48, 5], ['Mısır Çarşısı', '1664', 'misir', 120, 16, 5], ['Kapalıçarşı', 'Beş yüz yılı aşan çarşı', 'kapalicarsi', 170, 16, 7], ['Beyazıt Kulesi', '1828', 'beyazitkulesi', 170, 84, 6], ['Beyazıt Camii', '1506', 'beyazit', 150, 58, 5], ['Nuruosmaniye Camii', '1755', 'nuruosmaniye', 130, 56, 5], ['Şehzade Camii', '1548, Mimar Sinan', 'sehzade', 170, 58, 6], ['Bozdoğan Kemeri', '4. yüzyıldan su kemeri', 'bozdogan', 180, 26, 7], ['Fatih Camii', 'Fatih Sultan Mehmet’in külliyesi', 'fatih', 230, 68, 8], ['Yavuz Selim Camii', 'Haliç’e bakan tepede, 1522', 'yavuz', 210, 52, 7], ['Fener Rum Lisesi', 'Kırmızı tuğlalı okul, 1881', 'fenerlisesi', 170, 50, 6], ['Eyüp Sultan Camii', 'Ebû Eyyûb el-Ensârî’nin yanında', 'eyup', 230, 54, 9], ['Aya İrini', 'Topkapı’nın ilk avlusunda', 'ayairini', 120, 30, 5], ['Sirkeci Garı', '1890', 'sirkeci', 130, 26, 5],
  ['Kılıç Ali Paşa Camii', '1580, Mimar Sinan', 'kilicali', 120, 46, 5], ['Nusretiye Camii', 'Tophane, 1826', 'nusretiye', 110, 52, 5], ['İstanbul Modern', 'Karaköy kıyısında', 'modern', 120, 18, 5], ['Taksim Camii', '2021', 'taksim', 170, 54, 6], ['Atatürk Kültür Merkezi', 'Taksim', 'akm', 130, 32, 5], ['Beşiktaş Stadı', 'Dolmabahçe’nin arkasında', 'besiktas', 200, 34, 6], ['Çırağan Sarayı', '1871', [41.04347, 29.01531], 190, 24, 7], ['Yıldız Hamidiye Camii', '1886', 'hamidiye', 150, 40, 6], ['Galatasaray Üniversitesi', 'Boğaz kıyısında', 'gsu', 120, 24, 4],
  ['Mihrimah Sultan Camii', 'Üsküdar, 1548, Mimar Sinan', 'mihrimah', 170, 48, 7], ['Yeni Valide Camii', 'Üsküdar, 1710', 'yenivalide', 140, 52, 6], ['Şemsi Paşa Camii', 'Mimar Sinan’ın kıyıdaki küçük camisi', 'semsi', 110, 26, 6], ['Büyük Selimiye Camii', 'Üsküdar, 1805', 'selimiyecamii', 170, 52, 6], ['Selimiye Kışlası', 'Dört köşesinde dört kule', 'selimiye', 260, 56, 8], ['Beylerbeyi Sarayı', '1865', [41.04272, 29.04004], 190, 24, 8], ['Kuleli', 'Kıyıda iki sivri kule', 'kuleli', 240, 50, 8], ['Küçüksu Kasrı', '1857', 'kucuksu', 170, 18, 7], ['Hıdiv Kasrı', 'Çubuklu korusunda, 1907', 'hidiv', 220, 32, 6], ['Kadıköy Stadı', 'Kurbağalıdere kıyısında', 'kadikoystat', 210, 34, 5],
].map(m => ({ ad: m[0], soz: m[1], yk: m[2], tani: m[3], h: m[4], on: m[5] }));
const SEMT = [['Eminönü', 41.0168, 28.9735], ['Karaköy', 41.0234, 28.9772], ['Beyoğlu', 41.0330, 28.9770], ['Beşiktaş', 41.0428, 29.0075], ['Ortaköy', 41.0500, 29.0245], ['Arnavutköy', 41.0672, 29.0415], ['Bebek', 41.0775, 29.0420], ['Emirgân', 41.1040, 29.0530], ['İstinye', 41.1120, 29.0560], ['Yeniköy', 41.1215, 29.0680], ['Tarabya', 41.1390, 29.0560], ['Üsküdar', 41.0255, 29.0190], ['Kuzguncuk', 41.0360, 29.0305], ['Çengelköy', 41.0510, 29.0545], ['Kandilli', 41.0745, 29.0610], ['Kanlıca', 41.1005, 29.0690], ['Çubuklu', 41.1080, 29.0840], ['Beykoz', 41.1330, 29.0960], ['Kadıköy', 40.9905, 29.0270], ['Moda', 40.9800, 29.0260], ['Balat', 41.0300, 28.9480], ['Fener', 41.0295, 28.9525], ['Kasımpaşa', 41.0320, 28.9680], ['Levent', 41.0800, 29.0130], ['Maslak', 41.1100, 29.0180], ['Yenikapı', 41.0040, 28.9510], ['Harem', 41.0125, 29.0110]].map(s => ({ ad: s[0], semt: true, la: s[1], lo: s[2], h: 34, on: 3 }));
const HUD = { ad: [], hazir: false, sayac: 0, yer: '', secT: 0 };
const SIMGE = { kamera: 'M4 8h3l2-3h6l2 3h3v11H4z M12 10a3.4 3.4 0 1 0 0 6.800a3.4 3.4 0 1 0 0-6.800', saat: 'M12 3.500v2 M12 18.500v2 M3.500 12h2 M18.500 12h2 M6 6l1.400 1.400 M16.600 16.600L18 18 M18 6l-1.400 1.400 M7.400 16.600L6 18 M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8', harita: 'M9 4L3.500 6.200v13.600L9 17.600l6 2.200 5.500-2.200V4L15 6.200z M9 4v13.600 M15 6.200v13.600', adlar: 'M12 21c4.500-5 6.500-8.200 6.500-11.200a6.500 6.500 0 1 0-13 0c0 3 2 6.200 6.500 11.200z M12 7.600a2.200 2.200 0 1 0 0 4.400a2.200 2.200 0 1 0 0-4.400', foto: 'M4 4h16v16H4z M4 15.500l4.500-4.500 4 4 3-3 4.500 4.500 M15.500 7.500h.01', ses: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z M15.500 9a4.200 4.200 0 0 1 0 6 M18 6.500a7.800 7.800 0 0 1 0 11', ekran: 'M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5', gemi: 'M3 14.500h18l-2.500 5h-13z M7 14.500V9h7l3 5.500 M10 9V5', marti: 'M2.500 9.500c4-3.200 7.500-2.200 9.500 2 2-4.200 5.500-5.200 9.500-2 M12 11.500l-2 5 2-.8 2 .8z', net: 'M3 5h18v11H3z M9 20h6 M12 16v4', tur: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17 M10 8.500l5.500 3.500-5.500 3.500z', stil: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17 M12 3.500v17 M12 7.500h5.500 M12 12h8 M12 16.500h5.500', gez: 'M3 8l9-4.500L21 8l-9 4.500z M3 12.500l9 4.500 9-4.500 M3 17l9 4.500 9-4.500', duraklat: 'M8 5v14 M16 5v14' };
const mesafe = m => m >= 1000 ? (m / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(m / 10) * 10 + ' m';
const YERLER = ['Boğaz turu', 'Sultanahmet Camii', 'Ayasofya', 'Süleymaniye Camii', 'Galata Kulesi', 'Kız Kulesi', 'Eyüp Sultan Camii', 'Fatih Camii', 'Dolmabahçe Sarayı', 'Ortaköy Camii', 'Rumeli Hisarı', 'Büyük Çamlıca Camii', '15 Temmuz Şehitler Köprüsü'];
const simge = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SIMGE[k]}"/></svg>`;
let RDR = null;
function aracKur() {
  for (const m of [...MEKAN, ...SEMT]) { let y = m.yk && !Array.isArray(m.yk) ? YER[m.yk] : null; if (y?.sonuc) { const p = y.sonuc.pt(.5, 0, 0); y = { x: p[0], y: 0, z: p[2] }; } if (!y) { const [x, z] = m.semt ? LL(m.la, m.lo) : LL(...m.yk); y = { x, z, y: Math.max(0, yuk(x, z)) }; } m.x = y.x; m.z = y.z; m.y = y.y + m.h; m.gor = 0; }
  const s = $('pusS'), A = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB']; for (let i = 0; i <= 24; i++) { const e = document.createElement('span'); e.textContent = A[i % 8]; if (i % 2 === 0) e.className = 'a'; e.style.left = i * 135 + 'px'; s.append(e); }
  const kap = $('adlar'); for (let i = 0; i < (DOK.var ? 7 : 14); i++) { const e = document.createElement('div'); e.innerHTML = '<i></i><span><b></b><small></small></span>'; kap.append(e); HUD.ad.push({ e, b: e.querySelector('b'), s: e.querySelector('small'), m: null }); }
  const T = $('takim'), ek = (k, ad, tus, f, az) => { const b = document.createElement('button'); b.type = 'button'; b.id = 'a_' + k; b.innerHTML = `${simge(k === 'mod' ? 'marti' : k)}<span>${ad}</span><kbd>${tus}</kbd>`; b.setAttribute('aria-label', ad); if (az) b.className = 'az'; b.onclick = () => { b.blur(); f(); }; T.append(b); return b; }, ay = () => T.append(document.createElement('hr'));
  ek('harita', 'Mekânlar', 'N', haritaAc); ay(); ek('marti', 'Martı', '1', () => modSec('marti'), 1); ek('gemi', 'Gemi', '2', () => modSec('gemi'), 1); ek('gez', 'Harita', '3', () => modSec('harita'), 1); ek('mod', 'Araç', '', () => modSec({ marti: 'gemi', gemi: 'harita', harita: 'marti' }[O.mod])); ay(); ek('tur', 'Gezdir', 'O', turGec); ek('kamera', 'Kamera', 'C', kameraGec); ek('stil', 'Görünüm', 'V', () => stilSec(O.stil + 1)); ek('saat', 'Saat', 'T', saatIleri, 1); ek('foto', 'Fotoğraf', 'P', fotoGec, 1); ek('ses', 'Ses', 'M', sesGec, 1); ek('ekran', 'Tam ekran', 'F', tamEkran, 1);
  if (!document.fullscreenEnabled) { $('a_ekran').remove(); $('gEkran').remove(); } if (kayit.al('adlar') === '0') document.body.dataset.adsiz = '1'; goruntuYaz();
  $('mini').onclick = haritaAc; $('hrtX').onclick = haritaKapat; $('hrt').onclick = e => { if (e.target.id === 'hrt') haritaKapat(); }; const gt = m => O.durum === 'uc' ? git(m) : (haritaKapat(), yerSec(m));
  const L = $('hrtL'); for (const m of [...MEKAN].sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))) { const b = document.createElement('button'); b.innerHTML = '<span></span><small></small>'; b.firstChild.textContent = m.ad; b.lastChild.textContent = m.soz; b.onclick = () => gt(m); L.append(b); m.dgm = b; }
  $('hrtT').onclick = e => { const r = $('hrtT').getBoundingClientRect(), q = HUD.hk; if (!q) return; const x = (e.clientX - r.left) / q.k + q.x, z = (e.clientY - r.top) / q.k + q.z; let b = null, d0 = 30 / q.k; for (const m of MEKAN) { const d = Math.hypot(m.x - x, m.z - z); if (d < d0 && !m.dgm.disabled) { d0 = d; b = m; } } if (b) gt(b); };
  const cp = $('miniT'), k = Math.min(2, devicePixelRatio || 1); cp.width = cp.height = Math.round((DOK.var ? 104 : 188) * k); HUD.mc = cp.getContext('2d');
  // harita katmanları, radar, makine kolu
  KATMAN.forEach((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = i; b.textContent = q.ad; b.setAttribute('aria-pressed', !i); b.onclick = () => { b.blur(); katmanSec(i); }; $('kat').append(b); }); { const l = document.createElement('div'); l.id = 'lej'; l.hidden = true; $('kat').append(l); }
  hatKur(); RDR = new Radar($('radarT')); const rm = () => { $('radarM').textContent = 'Menzil ' + ['500 m', '1 km', '2 km'][RDR.m]; }; rm(); $('radarB').onclick = radarMenzil; HUD.rm = rm; for (const b of $$('#kolS button')) b.onclick = () => { b.blur(); kademe(+b.dataset.k); O.elle = O.t; }; $('kartX').onclick = kartKapat;
  // başlangıç ekranı
  for (const b of $$('.mod button')) b.onclick = () => aracSec(b.dataset.mod); const Y = $('yerS'); for (const a of YERLER) { const m = MEKAN.find(q => q.ad === a) || null, b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = a; b._m = m; b.onclick = () => yerSec(m); Y.append(b); } { const b = document.createElement('button'); b.type = 'button'; b.id = 'tumYer'; b.textContent = 'Bütün mekânlar…'; b.onclick = haritaAc; Y.append(b); }
  for (const b of $$('[data-stil]')) if (b.tagName === 'BUTTON') b.onclick = () => { b.blur(); O.sec.stil = +b.dataset.stil; stilSec(O.sec.stil, O.durum !== 'uc' || O.dur); kayit.yaz('stil', O.sec.stil); }; $('gBasla').onclick = () => basla(O.sec.mod, O.sec.yer); $('gSes').onclick = () => { sesAc(); sesGec(); }; if ($('gEkran')) $('gEkran').onclick = tamEkran;
  HUD.hazir = true; const q0 = yerI && MEKAN.find(m => m.ad === yerI); yerI = null; aracSec(QS.get('mod') && /^(marti|gemi|harita)$/.test(QS.get('mod')) ? QS.get('mod') : 'marti'); yerSec(q0 || null, true);
}
// Başlangıç ekranındaki seçimler: araç ve başlangıç yeri. Seçilen mekân arkada canlı görünür
function aracSec(mod) {
  O.sec.mod = mod; for (const b of $$('.mod button')) b.setAttribute('aria-checked', b.dataset.mod === mod); for (const b of $$('#yerS button')) if (b._m) { b.disabled = mod === 'gemi' && kiyi(b._m.x, b._m.z) > 330; b.title = b.disabled ? 'Kıyıdan uzak, oraya martıyla gidilir' : ''; } if (O.sec.yer && mod === 'gemi' && kiyi(O.sec.yer.x, O.sec.yer.z) > 330) yerSec(null); else yerYaz();
}
function yerSec(m, ilk) {
  O.sec.yer = m; let v = 0; for (const b of $$('#yerS button')) if (b.id !== 'tumYer') { const a = b._m === m; b.setAttribute('aria-checked', a); if (a) { v = 1; const Y = $('yerS'); if (!ilk) Y.scrollTo({ left: b.offsetLeft - Y.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } } if (!v && m) { const b = $('tumYer'); b._e?.remove(); const e = b._e = document.createElement('button'); e.type = 'button'; e.setAttribute('role', 'radio'); e.setAttribute('aria-checked', true); e.textContent = m.ad; e._m = m; e.onclick = () => yerSec(m); b.before(e); e.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  O.secT = O.t; O.cekimT = 0; O.kesme = true; if (!ilk) O.kara = Math.max(O.kara || 0, .9); if (!m) cekimAc(O.cekim); else { stilUygula(O.stil); saatKoy(); } yerYaz();
}
function yerYaz() { const m = O.sec.yer, e = $('gYerA'), g = O.sec.mod; e.querySelector('b').textContent = m ? m.ad : { marti: 'Gökten İstanbul', gemi: 'Denizden İstanbul', harita: 'Yukarıdan İstanbul' }[g]; e.querySelector('span').textContent = m ? m.soz : { marti: 'Boğaz’ın üstünden başlar, istediğiniz yere uçarsınız.', gemi: 'Kız Kulesi’nin önünde dümene geçersiniz.', harita: 'Eminönü’nün üstünde açılır, bütün şehri gezersiniz.' }[g]; }
// Aracı değiştirirken bulunulan yer korunur
function modSec(mod) { if (O.durum !== 'uc' || mod === O.mod) return; basla(mod, null, true); }
function radarMenzil() { if (!RDR) return; altyazi('Radar menzili ' + RDR.menzil(), '', 1.8); HUD.rm(); }
function saatIleri() { if (O.stil) { altyazi('Bu görünümde saat sabittir', 'Gerçekçi görünümde günün saatini değiştirebilirsiniz', 3); return; } const h = O.saat, s = GUN.find(q => q[1] > h + .1) || GUN[0]; O.akan = false; O.saat = s[1]; saatYaz(); altyazi(s[0], '', 2.4); }
function adGec() { const a = document.body.classList.toggle('adsiz'); document.body.dataset.adsiz = a ? '1' : ''; kayit.yaz('adlar', a ? '0' : '1'); O.adY?.(); if (!O.dur) altyazi(a ? 'Mekân adları kapalı' : 'Mekân adları açık', '', 1.8); }
function tamEkran() { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen({ navigationUI: 'hide' })?.catch?.(() => {}); } catch (e) {} }
function haritaAc() { if (O.durum === 'yukle' || O.dur) return; const uc = O.durum === 'uc'; if (uc) { duraklat(true); document.body.classList.remove('dur'); } document.body.classList.add('hrt'); const gm = (uc ? O.mod : O.sec.mod) === 'gemi'; for (const m of MEKAN) { m.dgm.disabled = gm && kiyi(m.x, m.z) > 330; m.dgm.title = m.dgm.disabled ? 'Kıyıdan uzak, oraya martıyla gidilir' : ''; } haritaCiz(); $('hrtX').focus({ preventScroll: true }); }
function haritaKapat() { document.body.classList.remove('hrt'); if (O.durum === 'uc') { duraklat(false); kilitle(); } }
function haritaCiz() { const c = $('hrtT'), r = $('hrtC').getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1), W = r.width, H = r.height; if (W < 10) return; c.width = W * dp; c.height = H * dp; const g = c.getContext('2d'); g.scale(dp, dp); const gw = G.x1 - G.x0, gh = G.z1 - G.z0; let k = Math.min(W / gw, H / gh), x0 = G.x0, z0 = G.z0; if (W / H > gw / gh * 1.15) { k = Math.min(W / gw, H / (gh * .52)); x0 = (G.x0 + G.x1) / 2 - W / k / 2; z0 = clamp(D.p.z - H / k / 2, G.z0, G.z1 - H / k); } HUD.hk = { k, x: x0, z: z0 }; const X = x => (x - x0) * k, Z = z => (z - z0) * k; g.imageSmoothingQuality = 'high'; g.drawImage(YOL.mini, X(G.x0), Z(G.z0), gw * k, gh * k);
  g.font = `600 ${W > 500 ? 11 : 9.5}px Seyir,system-ui,sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const kutu = []; for (const m of MEKAN) { g.globalAlpha = m.dgm.disabled ? .5 : 1; g.fillStyle = '#c8334a'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(X(m.x), Z(m.z), 4, 0, 7); g.fill(); g.stroke(); } for (const m of [...MEKAN].sort((a, b) => b.on - a.on)) { const x = X(m.x), y = Z(m.z); if (x < 0 || y < 0 || x > W || y > H) continue; g.globalAlpha = m.dgm.disabled ? .5 : 1; const w = g.measureText(m.ad).width; let sx = x + 7; if (sx + w > W - 4) sx = x - 7 - w; const q = [sx - 2, y - 7, sx + w + 2, y + 7]; if (kutu.some(o => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1])) continue; kutu.push(q); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.strokeText(m.ad, sx, y); g.fillStyle = '#12305e'; g.fillText(m.ad, sx, y); } g.globalAlpha = 1;
  g.save(); g.translate(X(D.p.x), Z(D.p.z)); g.rotate(Math.atan2(D.il.x, -D.il.z)); g.fillStyle = '#2459b8'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -11); g.lineTo(7, 8); g.lineTo(0, 4); g.lineTo(-7, 8); g.closePath(); g.fill(); g.stroke(); g.restore(); }
function git(m, ilk) { // seçilen mekânın deniz tarafına götürür, yüzünü mekâna döner
  const y = kiyiYon(m.x, m.z), gm = O.mod === 'gemi', d = kiyi(m.x, m.z); O.tur = null;
  if (D.harita) { if (ilk) D.koy(m.x, m.z, clamp(m.h * 5 + 90, 200, 1500), y + PI * .5 + .4, .55); else D.git(m.x, m.z, clamp(m.h * 4.6 + 80, 180, 1400), undefined, .55); }
  else if (gm) { let x = m.x, z = m.z; for (let i = 0; i < 60 && kiyi(x, z) > -52; i++) { const q = kiyiYon(x, z), s = Math.min(14, kiyi(x, z) + 53); x -= Math.cos(q) * s; z -= Math.sin(q) * s; } GEMI.koy(x, z, Math.atan2(-(m.x - x), -(m.z - z)) + (m.ad ? .95 : 2), 4); MARTI.koy(x + 30, 24, z + 40, GEMI.yaw); kademe(1); }
  else { const u = Math.min(420, 120 + m.h * 1.1), a = d > 900 ? Math.atan2(-1, -.4) : y, x = clamp(m.x - Math.cos(a) * u, G.x0 + 300, G.x1 - 300), z = clamp(m.z - Math.sin(a) * u, G.z0 + 300, G.z1 - 300); let t = 0; for (let i = 0; i <= 8; i++) t = Math.max(t, engel(lerp(x, m.x, i / 11), lerp(z, m.z, i / 11))); MARTI.koy(x, Math.max(26, t + 14, m.y * .72 + 8), z, Math.atan2(-(m.x - x), -(m.z - z))); MARTI.hiz = 24; }
  const k = O.kam; k.yaw = D.yaw; k.pitch = k.roll = 0; k.bq = null; k.bx = k.by = 0; k.zk = 0; O.yb = O.t + 7; O.gor['y' + m.ad] = 1; if (!ilk) { k.gec = 1; if (!D.harita) { O.kara = 1; O.kesme = true; } haritaKapat(); altyazi(m.ad, m.soz, 5); }
}
const _hv = new V3(), adX = (x, m) => { const y = m.ad.length * 4 + 10; return clamp((x * .5 + .5) * innerWidth, y, innerWidth - y); }, adY = y => Math.max((-y * .5 + .5) * innerHeight, DOK.var ? 190 : 172); // tepesi ekrandan taşan yapının adı da görünsün
function aracAdim(dt) {
  if (!HUD.hazir || O.foto) return; HUD.sayac++; const hd = (Math.atan2(D.il.x, -D.il.z) / RAD + 360) % 360, pw = HUD.pw || (HUD.pw = $('pusula').clientWidth || 300); $('pusS').style.transform = `translate3d(${(pw / 2 - (hd + 360) * 3).toFixed(1)}px,0,0)`;
  const hr = D.harita, hu = hr ? 1 + D.y.d / 420 : 1;
  // mekân adları: uzaklık ve önceliğe göre seçilir, her karede yalnız yerleri kayar
  if ((HUD.secT -= dt) <= 0 && !document.body.classList.contains('adsiz')) { HUD.secT = .4; const C = KAM.position, A = []; for (const m of [...MEKAN, ...SEMT]) { const d = Math.hypot(m.x - C.x, m.z - C.z), mn = m.semt ? 700 : 40, mx = (m.semt ? 3400 : 900 + m.on * 330) * hu; if (d > mx || d < mn) continue; _hv.set(m.x, m.y, m.z).project(KAM); if (_hv.z > 1 || Math.abs(_hv.x) > .97 || _hv.y < -.92 || _hv.y > (m.semt || d > 700 ? .92 : 2.4)) continue; A.push({ m, d, x: adX(_hv.x, m), y: adY(_hv.y), p: (hr ? Math.hypot(_hv.x, _hv.y) * 900 + 200 : d) / (.4 + m.on * m.on * .03) - (HUD.ad.some(a => a.m === m) ? 160 : 0) }); }
    A.sort((a, b) => a.p - b.p); const S = []; const pn = HUD.pn || (HUD.pn = ['mini', 'radarK', 'kat', 'kol', 'kartY', 'altyazi', 'takim'].map(i => $(i)).filter(e => e.offsetWidth && (e.id !== 'kartY' || e.classList.contains('acik')) && (e.id !== 'altyazi' || e.classList.contains('gor'))).map(e => e.getBoundingClientRect())); HUD.pn = null; for (const a of A) { const w = a.m.ad.length * 4.3 + 12; if (pn.some(r => a.x + w > r.left && a.x - w < r.right && a.y > r.top && a.y - 54 < r.bottom)) continue; if (S.length >= HUD.ad.length) break; if (S.some(b => Math.abs(a.x - b.x) < w + b.w && Math.abs(a.y - b.y) < 40)) continue; a.w = w; S.push(a); }
    for (const q of HUD.ad) if (q.m && !S.some(a => a.m === q.m)) { q.m = null; q.e.style.opacity = 0; q.bos = O.t; } for (const a of S) { let q = HUD.ad.find(q => q.m === a.m); if (!q) { q = HUD.ad.find(q => !q.m && !(O.t - q.bos < .35)); if (!q) continue; q.m = a.m; q.b.textContent = a.m.ad; q.e.className = a.m.semt ? 'semt' : ''; q.e.style.opacity = a.m.semt ? .85 : 1; } q.s.textContent = a.m.semt || hr ? '' : mesafe(a.d * METRE); } }
  for (const q of HUD.ad) if (q.m) { _hv.set(q.m.x, q.m.y, q.m.z).project(KAM); if (_hv.z > 1) { q.e.style.opacity = 0; q.m = null; q.bos = O.t; continue; } q.e.style.transform = `translate3d(${adX(_hv.x, q.m).toFixed(1)}px,${adY(_hv.y).toFixed(1)}px,0)`; }
  if (D.gemi && !(HUD.sayac & 1)) RDR.adim(Math.min(.1, dt * 2), D);
  if (HUD.sayac % 4) return; // göstergeler ve mini harita saniyede on beş ile otuz kez yeter
  yazi('pusD', String(Math.round(hd) % 360).padStart(3, '0') + '°'); const ark = (id, v) => { $(id).style.strokeDasharray = `${(clamp(v, 0, 1) * 75).toFixed(1)} 100`; }; ark('gHiz', D.gemi ? D.hiz * 1.944 / 62 : D.hiz * 3.6 / 340); ark('gIrt', D.gemi ? Math.abs(D.v) / 16 : Math.log1p(Math.max(0, D.p.y) / 40) / Math.log1p(1700 / 40)); if (D.gemi) $('dumI').style.transform = `translateX(${(clamp(D.dumen, -1, 1) * 48).toFixed(1)}px)`;
  const kd = kiyi(D.p.x, D.p.z); yazi('gKiyi', mesafe(Math.abs(kd) * METRE)); yazi('gKiyiA', kd > 0 ? 'denize uzaklık' : 'kıyıya uzaklık'); yazi('gSaat', ['', '10.35', '22.25'][O.stil] || $$('.sNo')[0]?.textContent || '');
  if (D.gemi) { const t = RDR.hedef, e = $('radarH'); if (t && RDR.yakin < RDR.R) { const y = (Math.atan2(t.x - D.p.x, -(t.z - D.p.z)) / RAD + 360) % 360, yn = ['kuzeyde', 'kuzeydoğuda', 'doğuda', 'güneydoğuda', 'güneyde', 'güneybatıda', 'batıda', 'kuzeybatıda'][Math.round(y / 45) % 8], yk = RDR.yakin < 75; const a = (yk ? 'Dikkat, yakında: ' : '') + TEKNE_AD[t.tip][0], b = `${mesafe(Math.max(0, RDR.yakin) * METRE)}, ${yn}`; if (e._a !== a + b) { e._a = a + b; e.innerHTML = '<b></b><span></span>'; e.firstChild.textContent = a; e.lastChild.textContent = b; } if (yk !== e.classList.contains('uyar')) { e.classList.toggle('uyar', yk); if (yk && O.t - (O.bip || -9) > 6) { O.bip = O.t; SES?.bip?.(); } } } else if (e._a !== '') { e._a = ''; e.className = ''; e.innerHTML = '<b>Menzilde gemi yok</b>'; } if (O.mod !== 'marti') return; }
  const c = HUD.mc, n = c.canvas.width, k = n / (O.mod === 'gemi' ? 1100 : 1700), X = x => (x - D.p.x) * k + n / 2, Z = z => (z - D.p.z) * k + n / 2; c.fillStyle = '#26597f'; c.fillRect(0, 0, n, n); c.drawImage(YOL.mini, X(G.x0), Z(G.z0), (G.x1 - G.x0) * k, (G.z1 - G.z0) * k); const u = n / 188; let yk = null, yd = 1e9; for (const m of MEKAN) { const d = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (d < yd) { yd = d; yk = m; } const x = X(m.x), y = Z(m.z); if (Math.hypot(x - n / 2, y - n / 2) > n / 2) continue; c.fillStyle = '#fff'; c.strokeStyle = '#12305e'; c.lineWidth = 1.2 * u; c.beginPath(); c.arc(x, y, (m.on > 7 ? 3.4 : 2.5) * u, 0, 7); c.fill(); c.stroke(); }
  c.save(); c.translate(n / 2, n / 2); c.rotate(hd * RAD); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, n * .34, -PI / 2 - .5, -PI / 2 + .5); c.fill(); c.fillStyle = '#2f7bff'; c.strokeStyle = '#fff'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(0, -10 * u); c.lineTo(6.5 * u, 7 * u); c.lineTo(0, 3.6 * u); c.lineTo(-6.5 * u, 7 * u); c.closePath(); c.fill(); c.stroke(); c.restore(); yazi('miniY', yk && yd < 900 ? yk.ad : '');
}
// Günün saati: ekinoks İstanbul'u (41° kuzey). Güneş doğudan doğar, batıdan batar
const GUN = [['Gün doğumu', 7.18], ['Öğle', 12.6], ['Altın saat', 18.3], ['Gün batımı', 19.06], ['Mavi saat', 19.6], ['Gece', 22.5]];
function gunes(h) { const H = (h - 13.07) / 24 * TAU, f = 41 * RAD, d = 2 * RAD, s = Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H); return { el: Math.asin(s) / RAD, az: (Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.sin(f) * Math.cos(H)) / RAD + 360) % 360 }; }
const saatAdi = h => { h = (h + 24) % 24; return h < 5.6 || h >= 20.1 ? 'Gece' : h < 6.7 ? 'Şafak' : h < 7.7 ? 'Gün doğumu' : h < 11.3 ? 'Sabah' : h < 14.5 ? 'Öğle' : h < 17.6 ? 'Öğleden sonra' : h < 18.75 ? 'Altın saat' : h < 19.3 ? 'Gün batımı' : 'Mavi saat'; };
const AZ = matchMedia('(prefers-reduced-motion:reduce)').matches ? .15 : 1;
const O = { durum: 'yukle', mod: 'marti', t: 0, yavas: 1, sars: 0, kam: { yaw: 0, pitch: 0, roll: 0, mod: 0, fov: 60, tekme: 0, tv: 0, gec: 1, bx: 0, by: 0 }, saat: 8.7, saatH: 8.7, akan: true, yanan: 0, final: -1, gor: {}, foto: false, fk: { a: 0, b: .2, d: 40, fov: 46 }, cekim: 0, cekimT: 0, son: [], sec: { mod: 'marti', yer: null, stil: 0 }, stil: 0, katman: 0, kademe: 1, elle: -9, tur: null };
let D, MARTI, GEMI, CN;
const sonra = (f, ms) => O.son.push(setTimeout(f, ms));
function altyazi(b, a = '', s = 5.2) { const e = $('altyazi'); $('ay1').textContent = b; $('ay2').textContent = a; e.classList.add('gor'); clearTimeout(O.ayT); O.ayT = setTimeout(() => e.classList.remove('gor'), s * 1000); }
function birKez(k, b, a, s) { if (O.gor[k]) return; O.gor[k] = 1; altyazi(b, a, s); }
function kukret() { if (O.durum !== 'uc' || D.harita || D.kukre > 0) return; if (D.gemi) { D.kukre = 2.6; SES?.korna(); for (const m of CN.mr) if (m.p.distanceTo(D.poz) < 110) m.v.y += 9; return; } D.kukre = 2.2; SES?.kukre(null, 1); if (D.irt < 40 && D.deniz) for (let i = 0; i < 4; i++) DAL.ekle(D.poz.x + D.il.x * 18, D.poz.z + D.il.z * 18, 5, 8); for (const m of CN.mr) if (m.p.distanceTo(D.poz) < 110) m.v.add(m.p.clone().sub(D.poz).normalize().multiplyScalar(-14)); }
function suEtki(u, dt) { // suya yakın uçuş: kanat altı basınç halkası, uç ve ayak izi
  if (!u.deniz) return; const e = u.e, r = () => Math.random() - .5; if (u.vurus && u.poz.y < 6) { const k = (1 - u.poz.y / 6) * u.vurus; for (const s of [-1, 1]) { const c = Math.cos(u.yaw) * s * 1.1, z = -Math.sin(u.yaw) * s * 1.1; DAL.ekle(u.poz.x + c, u.poz.z + z, 1.6, 5 * k); for (let i = 0; i < 14 * k; i++) { const a = Math.random() * TAU, R0 = .6 + Math.random() * .8; PRC.ekle(PR.SERPINTI, u.poz.x + c + Math.cos(a) * R0, .3, u.poz.z + z + Math.sin(a) * R0, u.hv.x * .2 + Math.cos(a) * 11, 1 + Math.random() * 2.2, u.hv.z * .2 + Math.sin(a) * 11, .7 + Math.random() * .7, .5, 2.6, 1.6, 2, .7 * k); } } }
  const iz = (p, h, g) => { h *= .72; g *= .5; if (p.y > h) return 0; const k = sat((h - p.y) / h + .25) * g * sat(u.hiz / 30); DAL.ekle(p.x, p.z, 1.5, 10 * k); for (let i = 0; i < 3; i++) if (Math.random() < dt * 70) PRC.ekle(PR.SERPINTI, p.x - u.hv.x * dt * Math.random() + r(), Math.max(.2, p.y * .3), p.z - u.hv.z * dt * Math.random() + r(), u.hv.x * .5 + r() * 7, 2 + Math.random() * 6, u.hv.z * .5 + r() * 7, .5 + Math.random() * .7, .28, 2.3, 1.1, 7, k); for (let i = 0; i < 9; i++) if (Math.random() < dt * 60) PRC.ekle(PR.DAMLA, p.x - u.hv.x * dt * Math.random() + r(), .3, p.z - u.hv.z * dt * Math.random() + r(), u.hv.x * .55 + r() * 11, 3 + Math.random() * 9, u.hv.z * .55 + r() * 11, 1.1, .022 + Math.random() * .02, 0, .25, 9.8, 1); return k; };
  const a = iz(e.ucR, 1.9, 1) + iz(e.ucL, 1.9, 1) + iz(e.ayakP, 1.7, .9) + iz(e.kuyP, 1.3, .5); if (u === D && a > .25) O.islak = Math.min(1, (O.islak || 0) + dt * .55);
}
function saatYaz() { const h = (O.saat - 5 + 24) % 24 + 5, y = saatAdi(h), hh = Math.floor(h % 24), mm = Math.floor(h % 1 * 60 / 5) * 5, tp = h > 6.4 && h < 19.6 ? (h < 8 || h > 18.2 ? '#ffb27a' : '#ffe9a6') : '#dfe8ff'; for (const e of $$('.saat')) { e.querySelector('.sAd').textContent = y; e.querySelector('.sNo').textContent = String(hh).padStart(2, '0') + '.' + String(mm).padStart(2, '0'); const i = e.querySelector('input'); if (document.activeElement !== i || O.akan) i.value = h; i.style.setProperty('--top', tp); i.setAttribute('aria-valuetext', y); for (const b of e.querySelectorAll('.anlar button')) b.setAttribute('aria-pressed', b.dataset.h ? !O.akan && Math.abs(+b.dataset.h - h) < .12 : O.akan); } }
function saatKur() { for (const e of $$('.saat')) { const a = e.querySelector('.anlar'), ek = (ad, h) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = ad; if (h !== undefined) b.dataset.h = h; b.onclick = () => { if (h === undefined) O.akan = true; else { O.akan = false; O.saat = h; } saatYaz(); }; a.append(b); }; for (const g of GUN) if (!/Altın|Mavi/.test(g[0])) ek(...g); ek('Akıp gitsin'); e.querySelector('input').oninput = i => { O.akan = false; O.saat = +i.target.value; saatYaz(); }; } saatYaz(); }
let saatN = 0;
function zamanAdim(dt) {
  // akan gün: 24 saat ≈ 14 dakika; doğuş ve batış yavaş, gece hızlı geçer
  if (O.akan) { const e = ISIK.el; O.saat = (O.saat + dt * 24 / 840 * (e < -7 ? 2.6 : e < 9 ? .55 : 1.25)) % 24; if (++saatN % 30 === 0) saatYaz(); }
  const hs = [O.durum !== 'uc' && !O.sec.yer && CEKIM[O.cekim].sa || O.saat, 10.6, 22.4][U.uStil.value]; let d = ((hs - O.saatH + 36) % 24) - 12; O.saatH = (O.saatH + Math.sign(d) * Math.min(Math.abs(d), Math.max(Math.abs(d) * 1.5, .02) * dt, 5 * dt) + 24) % 24; const g = gunes(O.saatH); ISIK.el = Math.max(g.el, -14); ISIK.az = g.az; ISIK.ayEl = lerp(-9, 31, smooth(2.5, -10, ISIK.el)); ISIK.sehir = .8; U.uGuc.value = .82;
  // sabah pusu suyun üstüne çöker, öğlene doğru dağılır
  const sb = O.saatH < 13 ? smooth(-7, 0, ISIK.el) * smooth(17, 4, ISIK.el) : 0; const st = U.uStil.value; U.uBulut.value.x = st || O.durum === 'uc' && D.harita ? 0 : damp(Math.max(U.uBulut.value.x, .5), .57, .3, dt); U.uSis.value.x = (st === 1 ? .22 : D.harita && O.durum === 'uc' ? .45 : 1) * lerp(1 / 15500, 1 / 8200, smooth(22, 3, ISIK.el) * smooth(-9, -1, ISIK.el)) * (1 + .75 * sb); U.uSis.value.y = lerp(260, 120, sb);
}
// Açılış çekimleri: her biri [süre, kamera(t 0..1)]. st görünümü, sa günün saatini yalnız o çekim için değiştirir
const yolda2 = (P, t) => { const n = P.length - 1, f = clamp(t, 0, .9999) * n, i = f | 0, u = f - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(n, i + 2)]; return b.map((q, k) => .5 * (2 * q + (c[k] - a[k]) * u + (2 * a[k] - 5 * q + 4 * c[k] - e[k]) * u * u + (3 * q - a[k] - 3 * c[k] + e[k]) * u * u * u)); };
const cl = (la, lo, h) => { const [x, z] = LL(la, lo); return [x, Math.max(0, yuk(x, z)) + h, z]; };
const CEKIM = [
  { s: 12, k(t, c) { const y = YER.kiz, e = t * t * (3 - 2 * t); kadraj(c, [y.x - lerp(300, 175, e), lerp(3.4, 10, e), y.z + lerp(86, 40, e)], [y.x, lerp(17, 20, e), y.z], .30, .20, 40); } },
  { s: 11, k(t, c) { const p = MARTI.p, a = MARTI.yaw + 2.3 + t * 1.1; kadraj(c, [p.x + Math.sin(a) * 3.1, p.y + .5 - .4 * t, p.z + Math.cos(a) * 3.1], [p.x, p.y, p.z], .30, .20, 48); } },
  { s: 13, sa: 18.6, k(t, c) { const P = O.ck1 ??= [cl(41.0205, 28.9770, 46), cl(41.0186, 28.9718, 40), cl(41.0168, 28.9668, 44), cl(41.0150, 28.9610, 62)], q = yolda2(P, t), m = YER.suleymaniye; kadraj(c, q, [m.x, m.y + 24 || 60, m.z], .22, .16, 46); } },
  { s: 12, st: 2, k(t, c) { const m = YER.galata, a = 2.4 + t * .8, r = 330 - 90 * t; kadraj(c, [m.x + Math.sin(a) * r, 150 - 40 * t, m.z + Math.cos(a) * r], [m.x, 60, m.z], .26, .18, 44); } },
  { s: 11, k(t, c) { const p = GEMI.p, a = GEMI.yaw + 2.75 - t * .75; kadraj(c, [p.x + Math.sin(a) * 30, 4.6 + 5 * t, p.z + Math.cos(a) * 30], [p.x, 2.6, p.z], .30, .12, 44); } },
  { s: 12, st: 1, k(t, c) { const m = O.ck2 ??= cl(41.0165, 28.9700, 0), a = -.5 + t * .55, r = 760 - 160 * t; kadraj(c, [m[0] + Math.sin(a) * r, 470 - 90 * t, m[2] + Math.cos(a) * r], [m[0], 30, m[2]], .16, .12, 42); } },
  { s: 12, k(t, c) { const y = YER.ortakoy, [x, z] = O.ck ??= aciga(41.0462, 29.0296, 110); kadraj(c, [x - 60 + 60 * t, 5 + 13 * t, z + 90 - 20 * t], [y.x, 26, y.z], .22, .20, 50); } },
  { s: 12, sa: 7.35, k(t, c) { const a = YER.topkapi, b = YER.sultanahmet; kadraj(c, [a.x + 760 - 120 * t, 30 + 26 * t, a.z + 150 - 190 * t], [lerp(a.x, b.x, .5), 62, lerp(a.z, b.z, .5)], .20, .26, 36); } },
];
const saatKoy = () => { O.saatH = [O.durum !== 'uc' && !O.sec.yer && CEKIM[O.cekim].sa || O.saat, 10.6, 22.4][U.uStil.value]; };
function stilUygula(n) { U.uStil.value = n; U.uKatman.value = n === 1 ? O.katman : 0; if (HATLAR) HATLAR.visible = n > 0; }
function cekimAc(i) { O.cekim = i % CEKIM.length; O.cekimT = 0; O.kesme = true; const q = CEKIM[O.cekim]; stilUygula(O.sec.stil || q.st || 0); saatKoy(); }
// konuyu yazıların boş bıraktığı yere, sağ üste oturtur (dik ekranda ortaya)
function kadraj(c, yer, konu, sx, sy, fov) { const gen = clamp((c.aspect - .7) / .8, 0, 1); c.position.set(...yer); c.fov = c.aspect < 1 ? Math.min(74, fov * 1.45) : fov; const t = Math.tan(c.fov * RAD / 2), v = new V3(...konu).sub(c.position), hy = Math.atan2(-v.x, -v.z) + Math.atan(sx * gen * t * c.aspect), hp = Math.atan2(v.y, Math.hypot(v.x, v.z)) - Math.atan(sy * t); c.quaternion.setFromEuler(new THREE.Euler(hp, hy, 0, 'YXZ')); }
function kamera(dt) {
  const k = O.kam, c = KAM, T = O.t; let fov = 60, ne = 1.2; const gm = D.gemi, h = gm ? sat(D.hiz / 34) * .5 : sat((D.hiz - 30) / 85); k.tv += (-k.tekme * 60 - k.tv * 9) * dt; k.tekme += k.tv * dt; O.sars = Math.max(0, O.sars - dt * 1.4); const sr = AZ * (O.sars * O.sars + h * h * h * .10 + (!gm && D.irt < 7 ? .05 * h : 0)), nx = (Math.sin(T * 47) + Math.sin(T * 31.7)) * .5, ny = (Math.sin(T * 41.3) + Math.sin(T * 27.1)) * .5;
  if (O.olc) { olcumKamera(c); return; }
  if (O.foto) { const f = O.fk; if (D.harita) { D.kamera(c); c.fov = f.fov; c.updateProjectionMatrix(); return; } const o = new V3(Math.sin(f.a) * Math.cos(f.b), Math.sin(f.b), Math.cos(f.a) * Math.cos(f.b)).multiplyScalar(f.d); c.position.copy(D.poz).add(o); c.position.y = Math.max(c.position.y, Math.max(yuk(c.position.x, c.position.z), 0) + .8); c.up.set(0, 1, 0); c.lookAt(D.poz.x, D.poz.y + (gm ? 2 : 0), D.poz.z); c.fov = f.fov; c.near = gm ? .6 : .15; c.updateProjectionMatrix(); return; }
  if (O.durum !== 'uc') { O.cekimT += dt; k.yaw = D.yaw; c.near = .4; const m = O.sec.yer; if (m) { const a = .7 + O.cekimT * .055, r = clamp(m.h * 3.3 + 70, 130, 620), y0 = Math.max(0, m.y - m.h), x = m.x + Math.sin(a) * r, z = m.z + Math.cos(a) * r, y = Math.max(y0 + r * .34, engel(x, z) + 14, engel(lerp(x, m.x, .2), lerp(z, m.z, .2)) + 10); kadraj(c, [x, y, z], [m.x, y0 + m.h * .5, m.z], .26, .16, 46); c.updateProjectionMatrix(); O.perde = 0; return; }
    const q = CEKIM[O.cekim], t = O.cekimT / q.s; q.k(Math.min(t, 1), c); c.updateProjectionMatrix(); O.perde = smooth(q.s - .7, q.s - .05, O.cekimT); if (t >= 1 && AZ === 1) { cekimAc(O.cekim + 1); O.kara = 1; } return; }
  O.perde = 0;
  if (D.harita) { D.kamera(c); fov = c.fov; ne = c.near; k.fov = fov; }
  else if (gm) { // gemi: arkadan takip, üst güverte, yandan alçak
    k.bx = clamp(k.bx, -3.1, 3.1); k.by = clamp(k.by, -.22, .75); if (!FARE.sol) { const s = O.t - (O.bakT || -9) > 2.2 && D.hiz > 3 ? 1.1 : 0; k.bx = damp(k.bx, 0, s, dt); k.by = damp(k.by, 0, s, dt); } k.yaw += angDiff(k.yaw, D.yaw) * (1 - Math.exp(-2.6 * dt));
    if (k.mod === 1) { const S = GEMI_OLCEK, m = D.g.matrixWorld; D.g.updateMatrixWorld(); const p = new V3(0, 4.75 * S, -.9 * S).applyMatrix4(m), q = new Quat().setFromEuler(new THREE.Euler(D.pitch * .55 - k.by - .03, D.yaw - k.bx, D.roll * .5, 'YXZ')); c.position.copy(p); k.bq ??= q.clone(); k.bq.slerp(q, 1 - Math.exp(-12 * dt)); c.quaternion.copy(k.bq); fov = 68 + h * 12; ne = .15; }
    else { const yan = k.mod === 2, a = k.yaw - k.bx + (yan ? .95 : 0), uz = ((yan ? 16 : 23) + 6 * h) * (k.zum ?? 1), e = (yan ? .10 : .235) + k.by, p = new V3(D.p.x + Math.sin(a) * uz * Math.cos(e), 2.8 + Math.sin(e) * uz + D.p.y * .5, D.p.z + Math.cos(a) * uz * Math.cos(e)); const zz = Math.max(1.7, yuk(p.x, p.z) + 2.5, engel(p.x, p.z) > 0 ? engel(p.x, p.z) + 2 : 0); k.zk = damp(k.zk ?? 0, Math.max(0, zz - p.y), 5, dt); p.y += k.zk; c.position.copy(p); c.position.x += nx * sr; c.position.y += ny * sr; c.up.set(0, 1, 0); const il = yan ? 4 : 11 * Math.cos(k.bx); c.lookAt(D.p.x - Math.sin(k.yaw) * il, D.p.y * .4 + 3.8, D.p.z - Math.cos(k.yaw) * il); fov = 56 + 13 * h; }
  } else {
  k.yaw += angDiff(k.yaw, D.yaw) * (1 - Math.exp(-2.9 * dt)); k.pitch = damp(k.pitch, D.pitch, 2.5, dt); k.roll = damp(k.roll, D.roll, 2.7, dt);
  if (k.mod === 1) { // martının gözünden
    const g = D.e.b[0].matrixWorld, p = new V3(0, 1.98, -3.05).applyMatrix4(g).applyMatrix4(D.e.M), q = D.e.yon.clone(); c.position.copy(p); k.bq ??= q.clone(); k.bq.slerp(q, 1 - Math.exp(-9 * dt)); c.quaternion.copy(k.bq).multiply(new Quat().setFromEuler(new THREE.Euler(-.10 + ny * sr * .02, -D.roll * -.10, 0))); fov = 74 + h * 14; ne = .06;
  } else {
    // sağ tuşla (telefonda sağ yarıda) çevreye bakış; bırakınca kamera martının arkasına döner
    const yn2 = k.mod === 2, zm = k.zum ?? 1; k.bx = clamp(k.bx, -3.1, 3.1); k.by = clamp(k.by, -.9, 1.1); if (!FARE.sag && !DOK.bak) { const g = O.t - (O.bakT || -9) > .9 ? 2.2 : 0; k.bx = damp(k.bx, 0, g, dt); k.by = damp(k.by, 0, g, dt); }
    const m = ((yn2 ? 2.7 : 5) + 1.4 * h - D.fren * .5) * zm, kp = clamp(k.pitch * .8 - k.by, -1.35, 1.35), ky = k.yaw - k.bx, cy = Math.cos(kp), f = new V3(-Math.sin(ky) * cy, Math.sin(kp), -Math.cos(ky) * cy), yn = new V3(Math.cos(ky), 0, -Math.sin(ky)), bk = 1 - sat((Math.abs(k.bx) + Math.abs(k.by)) * 1.6);
    const p = D.p.clone().addScaledVector(f, -m).addScaledVector(yn, ((yn2 ? 1 : 0) + k.roll * .5) * zm); p.y += ((yn2 ? .5 : .98) - D.fold * .2) * zm + k.tekme * .12 - D.pitch * .22; const zz = Math.max(yuk(p.x, p.z) + 1, 1.2, D.irt > 4 ? engel(p.x, p.z) + .6 : 0); k.zk = damp(k.zk ?? 0, Math.max(0, zz - p.y), 7, dt); p.y = Math.max(p.y + k.zk, Math.max(yuk(p.x, p.z) + .8, 1.1)); c.position.copy(p);
    const b = D.p.clone().addScaledVector(D.il, 30 * bk).addScaledVector(yn, yn2 ? 1.2 * bk : 0); b.y += (.35 + 1.9 * bk) * (.4 + .6 * bk) + k.tekme * .1; c.up.set(Math.sin(k.roll * -.34) * Math.cos(k.yaw), 1, -Math.sin(k.roll * -.34) * Math.sin(k.yaw)); c.position.x += nx * sr * .12; c.position.y += ny * sr * .12; c.lookAt(b); fov = 60 + 20 * h + (1 - O.yavas) * -8; ne = .28;
  }
  }
  if (k.gec < 1 && k.gp) { k.gec = Math.min(1, k.gec + dt / 2.4); const e = k.gec * k.gec * (3 - 2 * k.gec); c.position.lerpVectors(k.gp, c.position, e); c.quaternion.slerpQuaternions(k.gq, c.quaternion, e); }
  k.fov = damp(k.fov, fov, 3, dt); if (c.aspect < 1 && !D.harita) k.fov = Math.max(k.fov, 78); c.fov = k.fov; c.near = ne; c.updateProjectionMatrix();
}
const yazi = (id, s) => { const e = $(id); if (e._y !== s) e._y = e.textContent = s; };
function arayuz() {
  if (D.harita) return; yazi('hiz', String(D.gemi ? Math.round(D.hiz * 1.944 / 2) : Math.round(D.hiz * 3.6))); if (!D.gemi) yazi('irtifa', String(Math.round(Math.max(0, D.p.y)))); else yazi('irtifa', D.v < -1.2 ? 'Geri' : String(Math.round(((-D.yaw / RAD) % 360 + 360) % 360)).padStart(3, '0') + '°');
  if (!D.gemi && !DOK.var) { const v = FARE.et > .3 && !FARE.ust && !FARE.sag && (Math.abs(FARE.gx || 0) + Math.abs(FARE.gy || 0) > .02); $('nisan').classList.toggle('gor', v); if (v) $('nisan').firstElementChild.style.transform = `translate(${((FARE.gx || 0) * 120).toFixed(1)}px,${(-(FARE.gy || 0) * 90).toFixed(1)}px)`; }
}
function yerAdlari(dt) { if (O.yt > 0) { O.yt -= dt; return; } O.yt = .5; if (O.t < (O.yb || 0) || D.harita || O.tur) return; for (const m of MEKAN) { if (O.gor['y' + m.ad]) continue; if (Math.hypot(m.x - D.p.x, m.z - D.p.z) < m.tani && D.p.y < 420) { O.gor['y' + m.ad] = 1; O.yb = O.t + 9; altyazi(m.ad, m.soz, 4.6); break; } } }
function adim(dt0) {
  O.t += dt0; O.yavas = damp(O.yavas, 1, .9, dt0); const dt = O.foto ? 0 : dt0 * O.yavas, gm = D.gemi, uc = O.durum === 'uc'; let g = { x: 0, y: 0 };
  if (uc && D.harita) { if (O.foto) D.adim(dt0); } else if (uc) { g = girdi(dt0); if (O.tur) g = turKomut(dt0, g); const m = 260, P = D.p; const dis = Math.max(G.x0 + m - P.x, P.x - G.x1 + m, G.z0 + m - P.z, P.z - G.z1 + m); if (dis > 0) { const k = sat(dis / 240); if (gm) { const hy = angDiff(D.yaw, Math.atan2(-(500 - P.x), -(-2000 - P.z))); g.x = lerp(g.x, clamp(-hy * 1.5, -1, 1), k); } else { const o = otopilot(D, new V3(500, P.y, -2000)); g.x = lerp(g.x, o.x, k); } if (k > .3) birKez('sinir', 'Akıntı sizi şehre çeviriyor.', '', 4); } }
  if (dt > 0) {
    // girişte ikisi de kendi yolunda; gemi sürerken martı eşlik eder, martıyken gemi durur
    if (uc) D.adim(dt, g);
    if (!uc || D.harita) { const a = O.t * .055 + 1.2; MARTI.adim(dt, otopilot(MARTI, new V3(-260 + Math.cos(a + .6) * 620, 62 + 22 * Math.sin(O.t * .21), 60 + Math.sin(a + .6) * 430), { yum: .8 })); const b = O.t * .03, hx = -430 + Math.cos(b + .35) * 270, hz = 60 + Math.sin(b + .35) * 260, e = angDiff(GEMI.yaw, Math.atan2(-(hx - GEMI.p.x), -(hz - GEMI.p.z))); GEMI.adim(dt, { x: clamp(-e * 1.4, -1, 1), y: .62 }); suEtki(MARTI, dt); }
    else if (gm) { const a = O.t * .42, r = 15 + 5 * Math.sin(O.t * .17); MARTI.adim(dt, otopilot(MARTI, new V3(D.p.x + D.hv.x * 2 + Math.cos(a) * r, 9 + 3 * Math.sin(O.t * .31), D.p.z + D.hv.z * 2 + Math.sin(a) * r), { hiz: 30 })); }
    if (uc && !gm && !D.harita) { if (D.vurus) { SES?.kanat(D.vurus * (O.kam.mod === 1 ? 1.15 : 1)); O.kam.tv += -1.7 * D.vurus; if (O.kam.mod !== 1) O.sars = Math.max(O.sars, .05 * D.vurus); } if (D.hiz > 58 && O.kam.mod !== 1) { const n = (D.hiz - 58) / 70; if (Math.random() < n * dt * 70) { const a = Math.random() * TAU, r = 8 + Math.random() * 26, q = D.p.clone().addScaledVector(D.il, 50 + Math.random() * 40), s = new V3(Math.cos(D.yaw), 0, -Math.sin(D.yaw)); q.addScaledVector(s, Math.cos(a) * r); q.y += Math.sin(a) * r; PRC.ekle(PR.RUZGAR, q.x, q.y, q.z, -D.il.x * 17, -D.il.y * 17, -D.il.z * 17, .5, .05, 0, 0, 0, .5 + n); } } suEtki(D, dt); }
    if (uc && D.carpma) { O.sars = Math.max(O.sars, D.carpma * .8); if (D.carpma > (gm ? .25 : .6) && !(O.carT > O.t)) { O.carT = O.t + .5; SES?.carp(); } }
    CN.guncelle(dt, D, SU.material.uniforms); { const u = SU.material.uniforms, i = TEKNE_N - 1, v = GEMI.g.visible ? sat(GEMI.hiz / 7) : 0; u.uTekne.value[i].set(GEMI.p.x, GEMI.p.z, Math.atan2(GEMI.il.z, GEMI.il.x), 17); u.uTekneH.value[i] = v; }
    PRC.guncelle(dt); zamanAdim(dt);
    if (uc) { yerAdlari(dt); if (CN.duduk) { birKez('vapur', 'Vapur size düdük çaldı.', '', 4); CN.duduk = null; } if (CN.yunusGeldi) { birKez('yunus', 'Yunuslar yanınızda.', gm ? 'Hızınızı koruyun, bir süre eşlik ederler' : 'Alçak ve hızlı kaldıkça eşlik ederler', 5); CN.yunusGeldi = false; } if (D.kopruAlti > 4) { birKez('kopru' + O.mod, 'Köprünün altından geçtiniz.', '', 4); D.kopruAlti = 0; } }
  }
  const F = SON.F; O.islak = Math.max(0, (O.islak || 0) - dt0 * .16); F.uIslak.value = gm ? 0 : O.islak * .75; F.uHiz.value = gm || D.harita ? 0 : sat((D.hiz - 45) / 70); O.kara = damp(O.kara ?? 1, O.durum === 'yukle' ? 1 : 0, 1.9, dt0); kamera(dt0); const kr = Math.max(O.kara, O.perde || 0); F.uKara.value = kr < .004 ? 0 : kr;
  SES?.guncelle(dt0, { hiz: O.foto || gm || !uc || D.harita ? 12 : D.hiz, irt: gm ? 6 : D.harita ? 60 : D.deniz ? D.p.y : 60, alt: D.p.y, gunduz: 1 - U.uGece.value, motor: gm && uc && !O.foto ? D : null }); if (uc) { arayuz(); aracAdim(dt0); } return dt;
}
function sesAc() { if (!SES) { try { SES = new Ses(); } catch (e) {} } SES?.C.resume?.()?.catch?.(() => {}); sesYaz(); }
const sesYaz = () => { const a = !SES || SES.acik; $('sesB').setAttribute('aria-pressed', a); $('a_ses')?.setAttribute('aria-pressed', a); };
function modYaz() {
  const b = document.body.classList, g = O.mod === 'gemi'; for (const m of ['marti', 'gemi', 'harita']) b.toggle(m, O.mod === m); $('hizB').textContent = g ? 'knot' : 'km/sa'; $('irtB').textContent = g ? 'rota' : 'metre'; $('dSes').textContent = g ? 'Korna' : 'Seslen';
  for (const [k, m] of [['marti', 'marti'], ['gemi', 'gemi'], ['gez', 'harita']]) $('a_' + k).setAttribute('aria-pressed', O.mod === m); const s = { marti: 'gemi', gemi: 'gez', harita: 'marti' }[O.mod], a = $('a_mod'); a.querySelector('path').setAttribute('d', SIMGE[s]); a.querySelector('span').textContent = { gemi: 'Gemi', gez: 'Harita', marti: 'Martı' }[s]; $('a_kamera').hidden = O.mod === 'harita'; $('a_tur').setAttribute('aria-pressed', false);
}
function sifirla() { O.son.forEach(clearTimeout); O.son = []; clearTimeout(O.ayT); $('altyazi').classList.remove('gor'); O.gor = {}; O.yavas = 1; O.tur = null; O.olc = null; AYAR.olc = false; AYAR.hizli = 8; if (O.foto) fotoKapat(); kartKapat(); }
let yerI = QS.get('yer'); // sitedeki mekân kartından gelindiyse başlangıç ekranı orayı gösterir
// Geziyi başlatır. m: başlangıç mekânı; yerinde: araç değişirken bulunulan yerde kalınır
function basla(mod, m, yerinde) {
  if (O.durum === 'yukle') return; const uc0 = O.durum === 'uc', P0 = D.p.clone(), yaw0 = D.yaw, d0 = D.harita ? D.y.d : 0, gp = KAM.position.clone(), gq = KAM.quaternion.clone(), saf = document.body.classList; if (uc0 && !yerinde && !m) m = O.basM || null; if (!yerinde) O.basM = m || null;
  document.body.classList.remove('dur', 'hrt', 'olc'); O.mod = mod; D = mod === 'gemi' ? GEMI : mod === 'harita' ? GEZGIN : MARTI; sifirla(); sesAc(); SES?.sus(false); O.durum = 'uc'; O.dur = false; const ys = uc0 ? saf.contains('ysol') : kayit.al('yardim') === '0'; document.body.className = 'uc ' + mod + (DOK.var ? ' dok' : '') + (ys ? ' ysol' : ''); modYaz();
  const k = O.kam; k.mod = 0; k.bq = null; k.bx = k.by = 0; k.zk = 0; k.zum = 1; O.perde = 0; stilUygula(O.stil); if (!uc0) saatKoy(); GEMI.goster(true); O.kademe = null; kademe(mod === 'gemi' ? 2 : 1); O.elle = -9;
  if (m) git(m, true);
  else if (mod === 'gemi') { if (yerinde && kiyi(P0.x, P0.z) < 420) git({ ad: '', h: 20, x: P0.x, z: P0.z, y: 10 }, true); else { const [x, z] = aciga(41.0085, 29.0030, 120), h = YER.kiz; GEMI.koy(x, z, Math.atan2(-(h.x - x), -(h.z - z)) + .12, 7); MARTI.koy(x + 40, 26, z + 50, GEMI.yaw); } }
  else if (mod === 'harita') { if (yerinde) GEZGIN.koy(P0.x, P0.z, uc0 && D !== GEZGIN ? d0 : 620, yaw0, .62); else { const [x, z] = LL(41.0170, 28.9745); GEZGIN.koy(x, z, 1150, .35, .72); } }
  else if (yerinde) { const y = Math.max(zemin(P0.x, P0.z), zemin(P0.x - Math.sin(yaw0) * 40, P0.z - Math.cos(yaw0) * 40)) + 34; MARTI.koy(P0.x, y, P0.z, yaw0); MARTI.hiz = 26; } else { MARTI.koy(1180, 128, -60, PI / 2 + .04); }
  // kamera olduğu yerden yeni aracın arkasına süzülür; uzaksa kısa bir kararma ile geçer
  k.yaw = D.yaw; k.pitch = k.roll = 0; const uzak = gp.distanceTo(D.harita ? D.odak : D.p); if (uzak < 1500 && (uc0 || O.sec.yer)) { k.gp = gp; k.gq = gq; k.gec = 0; } else { k.gec = 1; O.kara = 1; } O.kesme = true; O.yb = O.t + 12;
  for (const q in TUS) TUS[q] = false; FARE.x = FARE.y = FARE.et = FARE.yol = 0; FARE.ust = true; DOK.x = DOK.y = 0; kilitle(); document.activeElement?.blur(); if (document.body.dataset.adsiz === '1') document.body.classList.add('adsiz'); if (kayit.al('sade') === '1') document.body.classList.add('sade'); HUD.pw = 0; if (mod === 'harita' && !BIN) setTimeout(() => { try { binaBul(1, 1); } catch (e) {} }, 1200);
  const t = { marti: DOK.var ? 'Ekranın solunda parmağınızı kaydırın: martı o yana döner.' : 'Fareyi uçmak istediğiniz yöne götürün. W hızlandırır, S havada tutar.', gemi: DOK.var ? 'Soldan dümeni çevirin, sağdaki koldan hızı seçin.' : 'W ve S makine kolunu, A ve D dümeni oynatır.', harita: DOK.var ? 'Tek parmakla kaydırın, iki parmakla yaklaşıp döndürün.' : 'Sürükleyin, tekerlekle yaklaşın, bir binaya tıklayın.' }[mod], b = { marti: 'Rüzgâr arkanızda', gemi: 'Dümen sizde, kaptan', harita: 'Bütün şehir önünüzde' }[mod];
  if (!uc0 || !O['ipucu' + mod]) { O['ipucu' + mod] = 1; sonra(() => altyazi(m && m.soz ? m.ad : b, t, 7), uc0 ? 500 : 1300); } else if (m && m.ad) altyazi(m.ad, m.soz, 5); sonra(() => document.body.classList.add('ysol'), 20000);
}
function girise() { sifirla(); O.durum = 'giris'; O.dur = false; D = MARTI; O.sec.mod = O.mod; O.mod = 'marti'; SES?.sus(false); document.body.className = 'giris' + (DOK.var ? ' dok' : ''); GEMI.goster(true); GEMI.koy(-170, 60, PI, 12); MARTI.koy(260, 70, -260, 1.4); O.kara = 1; aracSec(O.sec.mod); yerSec(null, true); cekimAc(O.cekim + 1); saatYaz(); birak(); }
function birak() { try { document.exitPointerLock?.(); } catch (e) {} }
function kilitle() { if (DOK.var || O.mod === 'harita') return; if (!KILIT) { FARE.konum = true; return; } try { const p = $('tuval').requestPointerLock?.(); if (!$('tuval').requestPointerLock) FARE.konum = true; p?.catch?.(() => { FARE.konum = true; }); } catch (e) { FARE.konum = true; } }
function duraklat(d) { if (O.durum !== 'uc') return; O.dur = d; document.body.classList.toggle('dur', d); for (const k in TUS) TUS[k] = false; DOK.kanat = DOK.dal = DOK.bak = false; DOK.x = DOK.y = 0; FARE.sol = FARE.sag = false; if (d) { birak(); saatYaz(); SES?.sus(true); $('devam').focus({ preventScroll: true }); } else { SES?.sus(false); document.activeElement?.blur(); } }
// Fotoğraf: zaman durur, kamera serbest kalır
function fotoGec() { if (O.durum !== 'uc') return; if (O.foto) { fotoKapat(); return; } O.foto = true; O.tur = null; kartKapat(); document.body.classList.add('foto'); O.fk.a = O.kam.yaw + .7; O.fk.b = .18; O.fk.d = D.gemi ? 28 : 4.2; O.fk.fov = D.harita ? KAM.fov : 46; $('fF').value = 94 - O.fk.fov; $('fB').value = 0; fotoRenk(0); }
function fotoKapat() { O.foto = false; document.body.classList.remove('foto'); SON.F.uFoto.value.set(0, .5, 0, 0); if (D.harita) D.kamera(KAM); }
function fotoRenk(r) { SON.F.uFoto.value.z = r; for (const b of $$('#fR button')) b.setAttribute('aria-pressed', +b.dataset.r === r); }
function kameraGec() { if (D.harita) return; O.kesme = true; O.kam.mod = (O.kam.mod + 1) % 3; O.kam.bq = null; O.kam.bx = O.kam.by = 0; altyazi((D.gemi ? ['Arkadan', 'Üst güverteden', 'Yandan'] : ['Arkadan', 'Martının gözünden', 'Yakından'])[O.kam.mod], '', 1.6); }
function sesGec() { if (!SES) return; SES.acik = !SES.acik; sesYaz(); if (O.durum === 'uc' && !O.dur) altyazi(SES.acik ? 'Ses açık' : 'Ses kapalı', '', 1.8); }
function yenile() { try { location.reload(); } catch (e) {} }
// ─────────────────────────────────────────────────────────────
//  AKICILIK TESTİ: herkes için aynı yolu uçar, kare sürelerini ölçer, ayar önerir
// ─────────────────────────────────────────────────────────────
function olcumBasla() {
  if (O.durum !== 'uc') return; duraklat(false); document.body.classList.remove('hrt'); O.tur = null; if (O.foto) fotoKapat(); const L = (la, lo, h) => cl(la, lo, h); ayarSifirla(dinOlcek); O.olc = { t: 0, isin: 6, sure: 21, L: [], P: [L(41.0195, 28.9905, 26), L(41.0172, 28.9790, 30), L(41.0150, 28.9700, 34), L(41.0163, 28.9620, 48), L(41.0215, 28.9660, 30), L(41.0262, 28.9735, 44), L(41.0330, 28.9790, 60), L(41.0385, 28.9950, 40), L(41.0455, 29.0230, 30)], sade: document.body.classList.contains('sade') }; document.body.classList.add('sade', 'ysol', 'olcum'); O.kara = 1; O.kesme = true; altyazi('Akıcılık testi', 'Önce ayar yapılır, sonra 15 saniye ölçülür. Dokunmayın', 5); }
function olcumKamera(c) { const o = O.olc, t = o.t / o.sure, a = yolda2(o.P, t * .93), b = yolda2(o.P, t * .93 + .07); c.up.set(0, 1, 0); c.position.set(a[0], Math.max(a[1], engel(a[0], a[2]) + 8, engel(lerp(a[0], b[0], .15), lerp(a[2], b[2], .15)) + 8), a[2]); o.y = damp(o.y ?? c.position.y, c.position.y, 3, 1 / 60); c.position.y = Math.max(o.y, engel(a[0], a[2]) + 3); c.lookAt(b[0], b[1] - 12, b[2]); c.fov = 56; c.near = .5; c.updateProjectionMatrix(); }
function olcumBitir() {
  const o = O.olc, L = o.L; O.olc = null; AYAR.olc = false; document.body.classList.remove('olcum'); if (!o.sade) document.body.classList.remove('sade'); O.kara = 1; O.kesme = true; if (L.length < 10) return; O.dur = true; birak(); SES?.sus(true); const S = [...L].sort((a, b) => a - b), top = L.reduce((a, b) => a + b, 0), ort = 1000 * L.length / top, yav = 1000 / S[Math.min(S.length - 1, Math.floor(S.length * .99))], tak = L.filter(q => q > 50).length, hd = 1000 / hedefMs();
  const buyuk = SON.W > SON.w, e = $('olcL'); e.innerHTML = '';
  for (const [a, b] of [['Ortalama', `saniyede ${Math.round(ort)} kare`], ['En yavaş anlar', `saniyede ${Math.round(yav)} kare`], ['Takılma', tak ? `${tak} kez (50 ms üstü)` : 'yok'], ['Görüntü boyu', `${SON.W} × ${SON.H}`], ['Çizilen', buyuk ? `${SON.w} × ${SON.h}, keskinleştirilerek büyütülür` : 'tam boy'], ['Tarayıcının sınırı', `saniyede ${EKRAN_HZ} kare`], ...(EKRAN_KARTI ? [['Ekran kartı', EKRAN_KARTI]] : []), ['Ayrıntı', Q.ad + (AYAR.kis ? `, uzaklar ${AYAR.kis} basamak sade` : '')]]) { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; e.append(x, y); }
  const yari = EKRAN_HZ < 40, iyi = ort > hd * .9 && yav > hd * .5, bol = iyi && !yari && kaliteNo < 3 && dinOlcek > .95, E = $('olcE'); E.innerHTML = ''; const dg = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = f; E.append(b); }, kapat = () => { document.body.classList.remove('olc'); duraklat(false); kilitle(); };
  $('olcY').textContent = yari ? 'Tarayıcınız görüntüyü saniyede yaklaşık 30 kareyle sınırlıyor. Bilgisayarda ya da telefonda Düşük Güç Modu açıksa kapatın, sonra sayfayı yenileyip testi yeniden yapın.' : bol ? 'Cihazınız rahat. İsterseniz ayrıntıyı bir basamak artırabilirsiniz.' : iyi ? 'Bu ayarlar cihazınıza uygun.' : 'Cihazınız bu ayarlarda zorlanıyor. Aşağıdaki öneri geziyi akıcılaştırır.';
  dg('Geziye dön', kapat); if (bol && !TEL) dg('Ayrıntıyı artır', () => { kayit.yaz('kalite', kaliteNo + 1); yenile(); }); if (!iyi) { if (GORUNTU !== 'akici') dg('Akıcı görüntüye geç', () => { goruntuSec('akici'); kapat(); }); if (kaliteNo > 0) dg('Ayrıntıyı azalt', () => { kayit.yaz('kalite', kaliteNo - 1); yenile(); }); }
  document.body.classList.add('olc'); const c = $('olcC'), r = c.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); c.width = r.width * dp; c.height = r.height * dp; const g = c.getContext('2d'), W = c.width, H = c.height; g.clearRect(0, 0, W, H); const mx = 60; for (const [ms, ad] of [[8.33, '120'], [16.67, '60'], [33.3, '30']]) { const y = H - ms / mx * H; g.fillStyle = 'rgba(150,190,250,.22)'; g.fillRect(0, y, W, dp); g.fillStyle = 'rgba(170,200,245,.7)'; g.font = `600 ${10 * dp}px Seyir,system-ui`; g.fillText(ad, ad === '120' ? W - 26 * dp : 5 * dp, y - 3 * dp); } const n = Math.min(L.length, 240), w = W / n; for (let i = 0; i < n; i++) { let m = 0; for (let j = Math.floor(i * L.length / n); j < Math.floor((i + 1) * L.length / n); j++) m = Math.max(m, L[j]); const h = Math.min(1, m / mx) * H; g.fillStyle = m > 34 ? '#ff5168' : m > 18 ? '#ffb347' : '#52e6d2'; g.fillRect(i * w, H - h, Math.max(1, w - dp * .5), h); }
}
function dinle() {
  const cv = $('tuval'), gir = e => e?.tagName === 'INPUT' || e?.tagName === 'BUTTON' || e?.tagName === 'A';
  addEventListener('keydown', e => {
    if (e.code === 'Tab' || e.metaKey || e.ctrlKey || e.altKey) return; const im = document.activeElement; if (im?.tagName === 'INPUT' && /^Arrow|Home|End/.test(e.code)) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && im?.tagName !== 'BUTTON') e.preventDefault(); if (document.body.classList.contains('hrt')) { if (e.code === 'Escape' || e.code === 'KeyN') haritaKapat(); return; } if (document.body.classList.contains('olc')) { if (e.code === 'Escape') $('olcE').firstElementChild.click(); return; }
    if (O.durum === 'giris') { const M = ['marti', 'gemi', 'harita'], i = M.indexOf(O.sec.mod); if (e.code === 'Enter' && !gir(im)) basla(O.sec.mod, O.sec.yer); else if (/^Digit[123]$/.test(e.code)) aracSec(M[+e.code[5] - 1]); else if (/^Arrow(Up|Down)$/.test(e.code)) { e.preventDefault(); aracSec(M[(i + (e.code === 'ArrowDown' ? 1 : 2)) % 3]); } else if (/^Arrow(Left|Right)$/.test(e.code)) { const B = $$('#yerS button').filter(b => b.id !== 'tumYer' && !b.disabled), j = B.findIndex(b => b._m === O.sec.yer), q = B[(j + (e.code === 'ArrowRight' ? 1 : B.length - 1)) % B.length]; yerSec(q._m); } return; }
    if (e.repeat) return; TUS[e.code] = true; if (O.durum !== 'uc') return;
    if (e.code === 'Escape') { if (O.olc) { olcumBitir(); return; } if (O.foto) fotoKapat(); else if ($('kartY').classList.contains('acik')) kartKapat(); else { const d = !O.dur; duraklat(d); if (!d) kilitle(); } return; } if (O.dur || O.olc) return;
    if (O.foto) { if (e.code === 'KeyP') fotoKapat(); if (e.code === 'Enter') O.kaydet = true; return; }
    if (O.mod === 'gemi') { if (e.code === 'KeyW' || e.code === 'ArrowUp') kademe((O.kademe ?? 0) + 1); if (e.code === 'KeyS' || e.code === 'ArrowDown') kademe((O.kademe ?? 0) - 1); if (e.code === 'KeyQ') kademe(0); if (e.code === 'KeyR') radarMenzil(); if (/^Key[ADWSQ]$|^Arrow/.test(e.code)) O.elle = O.t; }
    const f = { KeyC: kameraGec, KeyG: () => modSec(O.mod === 'gemi' ? 'marti' : 'gemi'), Digit1: () => modSec('marti'), Digit2: () => modSec('gemi'), Digit3: () => modSec('harita'), KeyO: turGec, KeyV: () => stilSec(O.stil + 1), KeyT: saatIleri, KeyN: haritaAc, KeyY: adGec, KeyF: tamEkran, KeyK: goruntuGec, KeyM: sesGec, KeyP: fotoGec }[e.code]; if (f) f(); if (e.code === 'KeyE' && O.mod !== 'harita') kukret(); if (e.code === 'KeyH') { const s = document.body.classList.toggle('ysol'); kayit.yaz('yardim', s ? '0' : '1'); } });
  addEventListener('keyup', e => { TUS[e.code] = false; }); addEventListener('blur', () => { for (const k in TUS) TUS[k] = false; FARE.sol = FARE.sag = false; }); document.addEventListener('visibilitychange', () => { if (!SES) return; if (document.hidden) SES.C.suspend(); else SES.C.resume(); });
  document.addEventListener('pointerlockchange', () => { const once = FARE.kilit; FARE.kilit = document.pointerLockElement === cv; if (!FARE.kilit) { if (once && O.durum === 'uc' && !O.foto && !O.dur) duraklat(true); FARE.x = FARE.y = 0; FARE.sol = FARE.sag = false; } else FARE.konum = false; }); document.addEventListener('pointerlockerror', () => { FARE.konum = true; });
  addEventListener('mousemove', e => { if (O.dur || O.durum !== 'uc' || O.mod === 'harita' || DOK.var) return; if (O.foto) { if (e.target === cv && e.buttons || FARE.kilit) { O.fk.a -= e.movementX * .005; O.fk.b = clamp(O.fk.b + e.movementY * .004, -.5, 1.4); } return; } if (O.mod === 'gemi' ? FARE.kilit || FARE.sol || FARE.sag : FARE.sag) { O.kam.bx += e.movementX * .0036; O.kam.by += e.movementY * .0026; O.bakT = O.t; return; } if (O.mod === 'gemi') return;
    FARE.yol += Math.abs(e.movementX) + Math.abs(e.movementY); if (FARE.kilit) { FARE.x = clamp(FARE.x + e.movementX * .0021, -1, 1); FARE.y = clamp(FARE.y - e.movementY * .0023, -1, 1); } else { FARE.ust = e.target !== cv; const m = Math.min(innerWidth, innerHeight * 1.5) * .38; FARE.x = clamp((e.clientX - innerWidth / 2) / m, -1, 1); FARE.y = clamp((innerHeight / 2 - e.clientY) / (innerHeight * .44), -1, 1); } });
  document.addEventListener('mouseleave', () => { if (!FARE.kilit) FARE.ust = true; });
  cv.addEventListener('mousedown', e => { if (O.durum !== 'uc' || O.dur || DOK.var || O.mod === 'harita') return; if (!FARE.kilit && !O.foto) { const b = KILIT && !FARE.konum; kilitle(); if (b && O.mod !== 'gemi') return; } if (e.button === 0) FARE.sol = true; if (e.button === 2) FARE.sag = true; }); addEventListener('mouseup', e => { if (e.button === 0) FARE.sol = false; if (e.button === 2) FARE.sag = false; }); addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('wheel', e => { if (O.durum !== 'uc' || O.dur || O.mod === 'harita' || e.target !== cv) return; if (O.foto) O.fk.d = clamp(O.fk.d * (1 + e.deltaY * .001), O.mod === 'gemi' ? 9 : 1.4, 160); else O.kam.zum = clamp((O.kam.zum ?? 1) * (1 + e.deltaY * .0011), .45, 4); }, { passive: true });
  $('durB').onclick = () => duraklat(true); $('devam').onclick = () => { duraklat(false); kilitle(); }; $('bastan').onclick = () => basla(O.mod); $('girise').onclick = girise; $('hrtB').onclick = () => { duraklat(false); haritaAc(); }; $('olcB').onclick = olcumBasla;
  const ay = (id, al, f) => { const b = $(id), y = () => b.setAttribute('aria-pressed', !!al()); b.onclick = () => { f(); y(); }; y(); return y; }; $('sesB').onclick = sesGec; ay('sadeB', () => kayit.al('sade') !== '1', () => { const s = kayit.al('sade') === '1' ? '0' : '1'; kayit.yaz('sade', s); document.body.classList.toggle('sade', s === '1'); }); O.adY = ay('adB', () => document.body.dataset.adsiz !== '1' && kayit.al('adlar') !== '0', adGec); ay('tersB', () => TERS, () => { TERS = !TERS; kayit.yaz('ters', TERS ? '1' : '0'); }); ay('kilitB', () => KILIT, () => { KILIT = !KILIT; kayit.yaz('kilit', KILIT ? '1' : '0'); }); ay('fpsB', () => !$('fps').hidden, () => { const f = $('fps'); f.hidden = !f.hidden; kayit.yaz('sayac', f.hidden ? '0' : '1'); }); $('fps').hidden = kayit.al('sayac') !== '1'; $('fpsB').setAttribute('aria-pressed', !$('fps').hidden); $('hassas').value = HASSAS; $('hassas').oninput = e => { HASSAS = +e.target.value; kayit.yaz('hassas', HASSAS); };
  if (TEL) $('kilitB').hidden = true; KALITE.forEach((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q.ad; b.setAttribute('aria-pressed', i === kaliteNo); b.onclick = () => { if (i !== kaliteNo && kayit.yaz('kalite', i)) yenile(); }; $('kaliteS').append(b); }); if (!kayit.yaz('dene', '1')) $('kaliteS').parentElement.hidden = true; saatKur();
  $('fF').oninput = e => { O.fk.fov = 94 - e.target.value; }; $('fB').oninput = e => { SON.F.uFoto.value.x = +e.target.value; }; for (const b of $$('#fR button')) b.onclick = () => fotoRenk(+b.dataset.r); $('fK').onclick = () => { O.kaydet = true; }; $('fX').onclick = fotoKapat;
  let bt; addEventListener('resize', () => { clearTimeout(bt); bt = setTimeout(() => { HUD.pw = 0; boyutla(); if (document.body.classList.contains('hrt')) haritaCiz(); }, 120); }); gezginDinle();
  if (TEL) { // sol yarı: parmağın değdiği yerde beliren kumanda; sağ yarı: çevreye bakış, iki parmak: kamera uzaklığı
    DOK.var = true; let id = null, sx, sy, b1 = null, bx, by, b2 = null, ara = 0; const J = $('joy'), uygun = () => O.durum === 'uc' && !O.dur && O.mod !== 'harita';
    cv.addEventListener('touchstart', e => { if (!uygun()) return; for (const t of e.changedTouches) { if (O.foto) { b1 ??= t.identifier; bx = t.clientX; by = t.clientY; continue; } if (id === null && t.clientX < innerWidth * .5) { id = t.identifier; sx = t.clientX; sy = t.clientY; J.style.transform = `translate(${sx}px,${sy}px)`; J.firstElementChild.style.transform = ''; J.classList.add('gor'); } else if (b1 === null) { b1 = t.identifier; bx = t.clientX; by = t.clientY; DOK.bak = true; } else if (b2 === null) { b2 = t.identifier; ara = 0; } } }, { passive: true });
    addEventListener('touchmove', e => { if (!uygun()) return; for (const t of e.changedTouches) { if (t.identifier === id) { let x = (t.clientX - sx) / 62, y = (sy - t.clientY) / 62; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } DOK.x = x; DOK.y = y; J.firstElementChild.style.transform = `translate(${x * 50}px,${-y * 50}px)`; } else if (t.identifier === b1 && b2 === null) { const dx = t.clientX - bx, dy = t.clientY - by; bx = t.clientX; by = t.clientY; if (O.foto) { O.fk.a -= dx * .007; O.fk.b = clamp(O.fk.b + dy * .006, -.5, 1.4); } else { O.kam.bx += dx * .0065; O.kam.by += dy * .005; O.bakT = O.t; } } }
      if (b2 !== null) { const T = [...e.touches], p = T.find(t => t.identifier === b1), q = T.find(t => t.identifier === b2); if (p && q) { const u = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY); if (ara) O.kam.zum = clamp((O.kam.zum ?? 1) * ara / u, .45, 4); ara = u; } } }, { passive: true });
    const son = e => { for (const t of e.changedTouches) { if (t.identifier === id) { id = null; DOK.x = DOK.y = 0; J.classList.remove('gor'); } if (t.identifier === b1) { b1 = null; DOK.bak = false; } if (t.identifier === b2) b2 = null; } if (!e.touches.length) { id = b1 = b2 = null; DOK.x = DOK.y = 0; DOK.bak = false; J.classList.remove('gor'); } }; addEventListener('touchend', son); addEventListener('touchcancel', son);
    for (const [b, k] of [['dKanat', 'kanat'], ['dDal', 'dal']]) { $(b).addEventListener('touchstart', e => { e.preventDefault(); DOK[k] = true; }); for (const o of ['touchend', 'touchcancel']) $(b).addEventListener(o, () => { DOK[k] = false; }); } $('dSes').addEventListener('touchstart', e => { e.preventDefault(); kukret(); });
  }
}

// ─────────────────────────────────────────────────────────────
//  GÖRÜNÜM BİÇEMİ VE HARİTA KATMANLARI
// ─────────────────────────────────────────────────────────────
const STIL = ['Gerçekçi', 'Harita', 'Işıklı gece'];
const KATMAN = [
  { ad: 'Sade' },
  { ad: 'Bina türü', a: [['#d8a85a', 'Konut'], ['#3a78c9', 'Ticaret, büro, otel'], ['#b8345f', 'Okul, hastane, kamu'], ['#6f6f80', 'Sanayi, depo'], ['#2aa79c', 'Cami ve anıt yapılar']], n: 'Tür bilgisi: OpenStreetMap ve Overture Maps. İşaretlenmemiş binalar konut sayılır.' },
  { ad: 'Kat sayısı', a: [['#e8dfa8', '1-3 kat'], ['#f0a843', '4-5 kat'], ['#dc4a2a', '6-9 kat'], ['#8c1f58', '10-20 kat'], ['#40207e', '20 kattan çok']], n: 'Haritada katı yazmayan binaların katı tahminîdir (ortalama hata 1,6 kat).' },
  { ad: 'Yeşil alan', a: [['#2f9e45', 'Ağaçlar'], ['#1f7a34', 'Park, koru, mezarlık']], n: 'Ağaçlar: Meta ve WRI, 1 metrelik ağaç boyu haritası (CC BY 4.0).' },
  { ad: 'Ulaşım', a: [['#f0701c', 'Ana yollar'], ['#e6e6de', 'Sokaklar'], ['#ffffff', 'Vapur hatları']], n: 'Yollar ve vapur hatları: OpenStreetMap.' },
];
let HATLAR = null;
// Vapur hatları: suyun üstünde akan kesik çizgiler; harita ve ışıklı gece görünümünde çıkar
function hatKur() {
  const p = [], b = [], ix = []; for (const [, P] of cizgiler('vap1', 'vap2')) { let s = 0; const n = P.length / 2; for (let i = 0; i < n; i++) { const x = P[i * 2] + G.x0, z = P[i * 2 + 1] + G.z0, a = Math.max(0, i - 1), c = Math.min(n - 1, i + 1); let dx = P[c * 2] - P[a * 2], dz = P[c * 2 + 1] - P[a * 2 + 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; if (i) s += Math.hypot(P[i * 2] - P[i * 2 - 2], P[i * 2 + 1] - P[i * 2 - 1]); const o = p.length / 3; p.push(x, 0, z, x, 0, z); b.push(-dz, dx, 1, s, -dz, dx, -1, s); if (i) ix.push(o - 2, o - 1, o, o - 1, o + 1, o); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(b, 4)); g.setIndex(p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(ix), 1) : ix);
  const m = malzeme({ side: THREE.DoubleSide, transparent: true, depthWrite: false, vertexShader: `uniform vec3 uCam;in vec4 aB;out vec3 vP;out vec2 vS;void main(){vec3 p=position;p.y=1.6;float d=distance(uCam,p);p.xz+=aB.xy*aB.z*max(1.1,d*.0016);vP=p;vS=vec2(aB.w,aB.z);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: GL.fragBas + `in vec2 vS;void main(){float d=distance(uCam,vP),k=max(1.,floor(log2(max(d,300.)/300.))+1.);float f=fract((vS.x-uTime*5.)/(22.*k));float a=smoothstep(.0,.06,f)*smoothstep(.60,.54,f)*smoothstep(1.,.6,abs(vS.y));vec3 i=(uKeyCol*max(uKeyDir.y,.1)+ambient(vec3(0.,1.,0.)))/PI;vec3 c=uStil<1.5?vec3(.97)*i*(uKatman>3.5?1.5:.9):vec3(.02,.20,.24);oC=vec4(c,a*(uKatman>3.5?1.:.62));}` });
  HATLAR = katman(new THREE.Mesh(g, m), 0); HATLAR.frustumCulled = false; HATLAR.renderOrder = 4; HATLAR.visible = false; SAHNE.add(HATLAR);
}
function stilSec(n, sessiz) {
  O.stil = n = (n + 3) % 3; U.uStil.value = n; if (n !== 1) katmanSec(0, true); U.uBulut.value.x = n ? 0 : .57; O.saatH = [O.saat, 10.6, 22.4][n]; O.kesme = true; O.kara = Math.max(O.kara || 0, .75); if (HATLAR) HATLAR.visible = n > 0; document.body.dataset.stil = n;
  for (const e of $$('[data-stil]')) if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', +e.dataset.stil === n); for (const e of $$('.saat')) e.classList.toggle('kapali', n > 0); if (!sessiz) altyazi(STIL[n] + ' görünüm', ['Günün saatini değiştirebilirsiniz', 'Kartografik maket: yollar, eş yükselti çizgileri, vapur hatları', 'Karanlık şehir, parlayan yollar ve hatlar'][n], 3);
}
function katmanSec(k, sessiz) {
  if (k && O.stil !== 1) stilSec(1, true); O.katman = k; U.uKatman.value = k; for (const e of $$('#kat button')) e.setAttribute('aria-pressed', +e.dataset.k === k); const L = $('lej'); if (!L) return; const q = KATMAN[k]; L.hidden = !k; if (k) { L.innerHTML = ''; for (const [c, t] of q.a) { const s = document.createElement('span'), i = document.createElement('i'); i.style.background = c; s.append(i, t); L.append(s); } const n = document.createElement('small'); n.textContent = q.n; L.append(n); }
}
// ─────────────────────────────────────────────────────────────
//  HARİTA MODU: şehrin üstünde serbest kamera. Sürükle, yaklaş, döndür, bir binaya ya da gemiye dokun
// ─────────────────────────────────────────────────────────────
const _q = new V3(), _r = new V3();
class Gezgin {
  constructor() { this.harita = true; this.p = new V3(); this.poz = new V3(0, 400, 0); this.odak = new V3(); this.hv = new V3(); this.il = new V3(0, 0, -1); this.h = { x: 0, z: 0, d: 900, a: 0, e: .8 }; this.y = { ...this.h }; this.yaw = this.pitch = this.roll = this.hiz = this.v = this.irt = this.fold = this.fren = this.vurus = this.carpma = this.kopruAlti = this.kukre = this.termal = this.zy = 0; this.deniz = false; this.takip = null; this.yk = 2; }
  koy(x, z, d = 900, a = 0, e = .8) { Object.assign(this.h, { x, z, d, a, e }); Object.assign(this.y, this.h); this.zy = Math.max(0, yuk(x, z)); this.takip = null; this.yaz(); }
  git(x, z, d, a, e) { const h = this.h; h.x = x; h.z = z; if (d) h.d = d; if (a !== undefined) h.a = this.y.a + angDiff(this.y.a, a); if (e) h.e = e; this.yk = 1.35; this.takip = null; }
  yaz() { const y = this.y; this.p.set(y.x, this.zy, y.z); this.odak.copy(this.p); this.poz.set(y.x, this.zy + 400, y.z); this.yaw = y.a; this.il.set(-Math.sin(y.a), 0, -Math.cos(y.a)); }
  adim(dt) {
    const h = this.h, y = this.y, t = k => TUS[k] ? 1 : 0; let x = t('KeyD') + t('ArrowRight') - t('KeyA') - t('ArrowLeft') + DOK.x, z = t('KeyS') + t('ArrowDown') - t('KeyW') - t('ArrowUp') - DOK.y, a = t('KeyE') - t('KeyQ'), e = t('KeyR') * 0, d = t('Minus') + t('NumpadSubtract') - t('Equal') - t('NumpadAdd') - t('Space') * 0;
    for (const p of kollar()) if (p && p.connected) { x += olu(p.axes[0] || 0, .13); z += olu(p.axes[1] || 0, .13); a += olu(p.axes[2] || 0, .13); e -= olu(p.axes[3] || 0, .13); d += (p.buttons[6]?.value || 0) - (p.buttons[7]?.value || 0); break; }
    if (x || z) { const v = h.d * .9 * dt * (TUS.ShiftLeft || TUS.ShiftRight ? 2.4 : 1), c = Math.cos(h.a), s = Math.sin(h.a); h.x += (x * c + z * s) * v; h.z += (z * c - x * s) * v; this.takip = null; this.yk = 6; O.elle = O.t; } if (a || e || d) { h.a += a * dt * 1.3; h.e += e * dt; h.d *= Math.exp(d * dt * 1.4); this.yk = 6; O.elle = O.t; }
    if (this.takip) { h.x = this.takip.x; h.z = this.takip.z; } if (O.tur) this.turAdim(dt);
    h.d = clamp(h.d, 42, 5600); h.e = clamp(h.e, lerp(.16, .62, smooth(500, 4200, h.d)), 1.53); h.x = clamp(h.x, G.x0 + 60, G.x1 - 60); h.z = clamp(h.z, G.z0 + 60, G.z1 - 60);
    const k = this.takip ? 5 : this.yk; y.x = damp(y.x, h.x, k, dt); y.z = damp(y.z, h.z, k, dt); y.d = Math.exp(damp(Math.log(y.d), Math.log(h.d), Math.min(k, 7), dt)); y.a = damp(y.a, h.a, k * 1.2, dt); y.e = damp(y.e, h.e, k * 1.2, dt); this.zy = damp(this.zy, Math.max(0, yuk(y.x, y.z)), 3, dt); this.yaz(); this.hiz = 0;
  }
  kamera(c) { const y = this.y, q = Math.cos(y.e) * y.d; c.up.set(0, 1, 0); c.position.set(y.x + Math.sin(y.a) * q, this.zy + Math.sin(y.e) * y.d, y.z + Math.cos(y.a) * q); const t = Math.max(yuk(c.position.x, c.position.z), 0) + 4; if (c.position.y < t) c.position.y = t; c.lookAt(y.x, this.zy, y.z); c.fov = c.aspect < 1 ? 52 : 38; c.near = clamp(y.d * .02, .6, 24); c.updateProjectionMatrix(); c.updateMatrixWorld(); }
  // ekrandaki noktanın altındaki yer
  yer(ex, ey, o = _q) { _r.set(ex / innerWidth * 2 - 1, 1 - ey / innerHeight * 2, .5).unproject(KAM).sub(KAM.position).normalize(); if (_r.y > -.03) return null; const t = (KAM.position.y - this.zy) / -_r.y; return t > this.y.d * 6 ? null : o.copy(KAM.position).addScaledVector(_r, t); }
  kaydir(x0, y0, x1, y1) { const a = this.yer(x0, y0, new V3()), b = this.yer(x1, y1, new V3()); if (!a || !b) return; const dx = a.x - b.x, dz = a.z - b.z; this.h.x = this.y.x + dx; this.h.z = this.y.z + dz; this.y.x += dx; this.y.z += dz; this.takip = null; this.yk = 7; this.yaz(); this.kamera(KAM); }
  don(da, de) { this.h.a += da; this.h.e += de; this.yk = 8; }
  yaklas(k, ex, ey) { const h = this.h, d = clamp(h.d * k, 42, 5600), q = !this.takip && ex !== undefined && this.yer(ex, ey); if (q) { const f = 1 - d / h.d; h.x += (q.x - h.x) * f; h.z += (q.z - h.z) * f; } h.d = d; this.yk = 7; }
  // kendiliğinden gezi: bir mekânın çevresinde ağır ağır döner, sonra ötekine süzülür
  turAdim(dt) { const T = O.tur; T.t -= dt; if (T.t <= 0) { const m = turSira(T); this.git(m.x, m.z, clamp(m.h * 4.6 + 90, 190, 1300), this.y.a + .5, .42 + Math.random() * .22); this.yk = .75; T.t = 13; } this.h.a += dt * .085; }
}
let GEZGIN = null;
const TUR_SIRA = ['Sultanahmet Camii', 'Ayasofya', 'Topkapı Sarayı', 'Yeni Cami', 'Süleymaniye Camii', 'Bozdoğan Kemeri', 'Fatih Camii', 'Yavuz Selim Camii', 'Eyüp Sultan Camii', 'Galata Kulesi', 'Taksim Camii', 'Dolmabahçe Sarayı', 'Ortaköy Camii', 'Rumeli Hisarı', 'Anadolu Hisarı', 'Küçüksu Kasrı', 'Büyük Çamlıca Camii', 'Kız Kulesi', 'Selimiye Kışlası', 'Haydarpaşa Garı'];
function turSira(T) { T.i = (T.i + 1) % TUR_SIRA.length; const m = MEKAN.find(q => q.ad === TUR_SIRA[T.i]); T.m = m; O.gor['y' + m.ad] = 1; altyazi(m.ad, m.soz, 7); return m; }
function turGec() {
  if (O.durum !== 'uc') return; if (O.tur) { O.tur = null; altyazi('Kumanda sizde', '', 2); } else { let i = 0, d = 1e9; TUR_SIRA.forEach((a, k) => { const m = MEKAN.find(q => q.ad === a), u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (u < d) { d = u; i = k; } }); O.tur = { i: i - 1, t: 0, k: 0 }; if (O.mod !== 'harita') { O.elle = -9; if (!D.gemi) turSira(O.tur); else altyazi('Kaptan köşkünde yardımcınız var', 'Dümene dokununca kumanda size geçer', 4); } } $('a_tur')?.setAttribute('aria-pressed', !!O.tur);
}
// Martı ve gemi için kendiliğinden gezi; kumandaya dokunulunca biter
function turKomut(dt, g) {
  if (O.elle > O.t - .1 && O.t - (O.turB || 0) > .5) { O.tur = null; $('a_tur')?.setAttribute('aria-pressed', false); altyazi('Kumanda sizde', '', 2); return g; }
  const P = D.p; if (D.gemi) { const o = O.turY ??= ORTA.map(p => LL(...p)); let b = 0, d = 1e9; o.forEach((q, i) => { const u = Math.hypot(q[0] - P.x, q[1] - P.z); if (u < d) { d = u; b = i; } }); O.turN ??= 1; if (b >= 13) O.turN = -1; if (b <= 1) O.turN = 1; const q = o[clamp(b + O.turN, 0, o.length - 1)], e = angDiff(D.yaw, Math.atan2(-(q[0] - P.x), -(q[1] - P.z))); return { x: clamp(-e * 1.6, -1, 1), y: .62, kanat: false, fren: false }; }
  const m = O.tur.m, dx = m.x - P.x, dz = m.z - P.z, u = Math.hypot(dx, dz); O.tur.k += u < 190 + m.h ? dt : 0; if (O.tur.k > 9) { O.tur.k = 0; turSira(O.tur); } const a = Math.atan2(dz, dx) + .95 * smooth(420, 130, u), h = _q.set(P.x + Math.cos(a) * 160, Math.max(m.y + 22, zemin(P.x + D.il.x * 60, P.z + D.il.z * 60) + 30), P.z + Math.sin(a) * 160); return otopilot(D, h, { hiz: u > 600 ? 44 : 27 });
}
// ── seçim: gemi, mekân ya da bina ──
let BIN = null;
function binaBul(ex, ey) {
  if (!BIN) { const B = binaCoz(), C = 32, w = Math.ceil((G.x1 - G.x0) / C), h = Math.ceil((G.z1 - G.z0) / C), s = new Uint32Array(w * h + 1), id = new Uint32Array(B.n), k = new Uint32Array(B.n); for (let i = 0; i < B.n; i++) { k[i] = clamp(Math.floor((B.z[i] - G.z0) / C), 0, h - 1) * w + clamp(Math.floor((B.x[i] - G.x0) / C), 0, w - 1); s[k[i] + 1]++; } for (let i = 0; i < w * h; i++) s[i + 1] += s[i]; const o = s.slice(); for (let i = 0; i < B.n; i++) id[o[k[i]]++] = i; BIN = { B, C, w, h, s, id }; }
  const { B, C, w, h, s, id } = BIN, c = KAM.position, r = _r.set(ex / innerWidth * 2 - 1, 1 - ey / innerHeight * 2, .5).unproject(KAM).sub(c).normalize().clone(); if (r.y > -.02) return null; const kk = i => { let k = B.kat[i]; return k > 127 ? Math.round((k - 128) * 2.5 / 3.1) : k; };
  for (let t = Math.max(0, (c.y - 330) / -r.y), n = 0; n < 900; n++) {
    const x = c.x + r.x * t, y = c.y + r.y * t, z = c.z + r.z * t, zy = yuk(x, z); if (y < Math.max(zy, 0)) return { x, z, y: Math.max(zy, 0) }; const i0 = Math.floor((x - G.x0) / C), j0 = Math.floor((z - G.z0) / C);
    if (y - zy < 130) for (let j = Math.max(0, j0 - 1); j <= Math.min(h - 1, j0 + 1); j++) for (let q = s[j * w + Math.max(0, i0 - 1)]; q < s[j * w + Math.min(w - 1, i0 + 1) + 1]; q++) { const i = id[q], dx = x - B.x[i], dz = z - B.z[i]; if (dx * dx + dz * dz > 3600 || y > zy + kk(i) * KATY + 2) continue; const co = Math.cos(B.aci[i]), si = Math.sin(B.aci[i]), u = (dx * co + dz * si) * 4, v = (-dx * si + dz * co) * 4; for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const o = B.po[p], m = B.pn[p]; let ic = false; for (let a = 0, b = m - 1; a < m; b = a++) { const ax = B.k[o + a * 2], ay = B.k[o + a * 2 + 1], bx = B.k[o + b * 2], by = B.k[o + b * 2 + 1]; if (ay > v !== by > v && u < (bx - ax) * (v - ay) / (by - ay) + ax) ic = !ic; } if (ic) return { x: B.x[i], z: B.z[i], y: zy, kat: Math.max(1, kk(i)), tur: B.tur[i] }; } }
    t += clamp((y - Math.max(zy, 0)) * .35, 1.6, 60);
  } return null;
}
const semtAdi = (x, z) => { let b = null, d = 1500; for (const s of SEMT) { const u = Math.hypot(s.x - x, s.z - z); if (u < d) { d = u; b = s; } } return b ? b.ad : ''; };
function sec(ex, ey) { // haritada dokunulan yeri tanır
  let b = null, d0 = 34; const ek = (x, y, z) => { _q.set(x, y, z).project(KAM); return _q.z > 1 ? 1e9 : Math.hypot((_q.x * .5 + .5) * innerWidth - ex, (-_q.y * .5 + .5) * innerHeight - ey); };
  for (const t of CN.t) { const d = ek(t.x, 4, t.z); if (d < d0) { d0 = d; b = { tekne: t }; } } for (const m of MEKAN) { const d = Math.min(ek(m.x, m.y - m.h * .5, m.z), ek(m.x, m.y, m.z)); if (d < d0) { d0 = d; b = { m }; } } if (!b) { const q = binaBul(ex, ey); if (!q) return kartKapat(); b = { q }; } kartAc(b);
}
const TEKNE_AD = { vapur: ['Şehir hatları vapuru', 'İki yaka arasında yolcu taşıyor'], tanker: ['Yük gemisi', 'Boğaz’dan transit geçiyor'], balikci: ['Balıkçı teknesi', 'Ağ peşinde, ağır ağır dolaşıyor'], yelkenli: ['Yelkenli', 'Rüzgârla geziyor'] };
function kartAc(b) {
  const K = $('kartY'), A = $('kartD'); A.innerHTML = ''; const dg = (t, f, ana) => { const e = document.createElement('button'); e.type = 'button'; e.textContent = t; if (ana) e.className = 'ana'; e.onclick = () => { f(); }; A.append(e); }; let ad, soz, x, z; O.tur = null;
  if (b.tekne) { [ad, soz] = TEKNE_AD[b.tekne.tip]; const t = b.tekne; dg('Takip et', () => { D.git(t.x, t.z, clamp(t.boy * 3.4, 60, 420), undefined, .42); D.takip = t; kartKapat(); altyazi(ad, 'Takip ediliyor. Haritayı kaydırınca bırakır', 4); }, 1); }
  else if (b.m) { ({ ad, soz, x, z } = b.m); const m = b.m; dg('Yaklaş', () => { D.git(x, z, clamp(m.h * 4.2 + 60, 150, 1200), undefined, .5); kartKapat(); }); dg('Martıyla git', () => { basla('marti', m); }, 1); if (kiyi(x, z) < 330) dg('Gemiyle git', () => { basla('gemi', m); }); }
  else { const q = b.q, s = semtAdi(q.x, q.z), T = ['konut', 'sanayi ya da depo', 'ticaret, büro ya da otel', 'okul, hastane ya da kamu binası']; x = q.x; z = q.z; const su = kiyi(x, z) < 0; ad = q.kat ? `${q.kat} katlı ${T[q.tur] || 'bina'}` : su ? 'Deniz' : 'Seçtiğiniz nokta'; soz = (s ? s + ' çevresi. ' : '') + (q.kat ? 'Kat sayısı haritada yazmıyorsa tahminîdir.' : `Yükseklik ${Math.round(Math.max(0, q.y) / DIKEY)} metre.`); const h = Math.max(12, (q.kat || 0) * KATY + 6), m = { ad: s || 'Seçilen nokta', soz: '', x, z, y: Math.max(0, yuk(x, z)) + h, h }; dg('Yaklaş', () => { D.git(x, z, 120, undefined, .5); kartKapat(); }); if (su) dg('Gemiyi buraya getir', () => basla('gemi', m), 1); else dg('Martıyla git', () => basla('marti', m), 1); }
  $('kartB').textContent = ad; $('kartA').textContent = soz; K.classList.add('acik');
}
function kartKapat() { $('kartY').classList.remove('acik'); }
function gezginDinle() {
  const cv = $('tuval'), acik = () => O.durum === 'uc' && O.mod === 'harita' && !O.dur; let f = null; const P = new Map(); let iki = null;
  cv.addEventListener('pointerdown', e => { if (!acik()) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (h) {} P.set(e.pointerId, { x: e.clientX, y: e.clientY }); O.elle = O.t; if (O.tur) { O.tur = null; $('a_tur')?.setAttribute('aria-pressed', false); } if (P.size === 1) f = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), don: e.button === 2 || e.button === 1 || e.ctrlKey || e.shiftKey, yol: 0 }; else { f = null; const [a, b] = [...P.values()]; iki = { u: Math.hypot(a.x - b.x, a.y - b.y), a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; } });
  addEventListener('pointermove', e => { if (!acik() || !P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 1 && f) { f.yol += Math.abs(e.clientX - f.x) + Math.abs(e.clientY - f.y); if (f.don) D.don(-(e.clientX - f.x) * .0052, (e.clientY - f.y) * .0042); else if (f.yol > 4) { D.kaydir(f.x, f.y, e.clientX, e.clientY); f.vx = e.clientX - f.x; f.vy = e.clientY - f.y; f.vt = performance.now(); } f.x = e.clientX; f.y = e.clientY; }
    else if (P.size === 2 && iki) { const [a, b] = [...P.values()], u = Math.hypot(a.x - b.x, a.y - b.y), y = Math.atan2(b.y - a.y, b.x - a.x), x = (a.x + b.x) / 2, z = (a.y + b.y) / 2; D.yaklas(clamp(iki.u / Math.max(u, 20), .8, 1.25), x, z); D.don(angDiff(iki.a, y), (iki.y - z) * -.0036); iki = { u, a: y, x, y: z }; } });
  const son = e => { if (!P.delete(e.pointerId) || !acik()) return; if (!P.size && f) { if (e.type === 'pointerup' && f.yol < 7 && performance.now() - f.t < 450 && !f.don) sec(e.clientX, e.clientY); else if (f.vt && performance.now() - f.vt < 60 && !f.don) { const a = D.yer(f.x, f.y, new V3()), b = D.yer(f.x + f.vx * 9, f.y + f.vy * 9, new V3()); if (a && b) { D.h.x += (a.x - b.x) * .9; D.h.z += (a.z - b.z) * .9; D.yk = 3.4; } } f = null; } iki = null; if (P.size === 1) { const [a] = [...P.values()]; f = { ...a, sx: a.x, sy: a.y, t: 0, yol: 9 }; } };
  addEventListener('pointerup', son); addEventListener('pointercancel', son);
  addEventListener('wheel', e => { if (!acik() || e.target !== cv) return; O.elle = O.t; D.yaklas(Math.exp(clamp(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * .0016), e.clientX, e.clientY); }, { passive: true });
  cv.addEventListener('dblclick', e => { if (acik()) D.yaklas(.45, e.clientX, e.clientY); });
}

// ─────────────────────────────────────────────────────────────
//  ANA DÖNGÜ
// ─────────────────────────────────────────────────────────────
let ATM, OKY, DAL, SU, BUL, SON, ISIK, ARAZI, kare = 0, dinOlcek = 1;
const pvp = new M4(), vp = new M4();
// Görüntü: '4k' 3840 x 2160, '2k' 2560 x 1440 piksel çizer (60 kare hedefler), 'akici' ekranın kendi hızını (120'ye kadar) hedefler
const TEL = matchMedia('(pointer:coarse)').matches; const GOR = TEL ? { '2k': ['Net', 'Kısa kenar 1080 piksel'], akici: ['Akıcı', 'Daha az piksel, daha çok kare'] } : { '4k': ['4K', '3840 × 2160 piksel; güçlü ekran kartı ister'], '2k': ['2K', '2560 × 1440 piksel'], akici: ['Akıcı', 'Ekranınızın hızını hedefler, saniyede en çok 120 kare'] };
let GORUNTU = kayit.al('goruntu'), EKRAN_HZ = 60; if (!GOR[GORUNTU]) GORUNTU = TEL ? '2k' : kaliteNo > 1 && Math.max(screen.width, screen.height) * (devicePixelRatio || 1) > 2600 ? '4k' : kaliteNo ? '2k' : 'akici';
const hedefMs = () => 1000 / (TEL ? (GORUNTU === '2k' ? 48 : 60) : GORUNTU !== 'akici' ? Math.min(60, EKRAN_HZ) : Math.min(120, EKRAN_HZ)); // telefonda önce netlik, sonra kare hızı
function goruntuYaz() { const S = $('netS'); if (!S.childElementCount) for (const k in GOR) { const b = document.createElement('button'); b.type = 'button'; b.dataset.g = k; b.textContent = GOR[k][0]; b.onclick = () => goruntuSec(k); S.append(b); } for (const b of S.children) b.setAttribute('aria-pressed', b.dataset.g === GORUNTU); $('netA').textContent = GOR[GORUNTU][1] + '. Cihaz yetişemezse şehir daha az pikselle çizilip keskinleştirilir.'; }
function goruntuSec(k) { GORUNTU = k; kayit.yaz('goruntu', k); ayarSifirla(); goruntuYaz(); boyutla(); O.kesme = true; if (O.dur) { ciz(0, D.odak || D.poz); } else altyazi(GOR[k][0] + ' görüntü', GOR[k][1], 3); }
function goruntuGec() { const K = Object.keys(GOR); goruntuSec(K[(K.indexOf(GORUNTU) + 1) % K.length]); }
const GENIS = { '4k': [3840, 2160], '2k': [2560, 1440] };
function boyutla() {
  if (!SON) return; const uz = Math.max(innerWidth, innerHeight), kis = Math.min(innerWidth, innerHeight), dp = devicePixelRatio || 1, g = GENIS[GORUNTU], cift = v => Math.round(v) & ~1;
  let s = TEL ? Math.min(dp, (GORUNTU === '2k' ? 1080 : 760) / kis) : g ? Math.max(g[0] / uz, g[1] / kis * .5) : Math.min(dp, 1.5), o = dinOlcek; if (QS.get('w')) { if (!QS.get('net')) s = 1; o = +(QS.get('olcek') || 1); }
  const W = Math.max(320, cift(innerWidth * s)), H = Math.max(180, cift(innerHeight * s)), w = o > .985 ? W : Math.max(320, cift(W * o)), h = o > .985 ? H : Math.max(180, cift(H * o)); if (R.domElement.width !== W || R.domElement.height !== H) { R.setPixelRatio(1); R.setSize(W, H, false); }
  if (SON.w !== w || SON.h !== h || SON.W !== W || SON.H !== H) SON.boyut(w, h, W, H); KAM.aspect = W / H; KAM.updateProjectionMatrix();
}
// ─────────────────────────────────────────────────────────────
//  AKICILIK AYARI
//  Ekrana verilen boy (2K, 4K…) sabittir. Şehir bunun OLCEK katı kadar pikselle çizilir, sonra keskinleştirilerek büyütülür (16-son, byM).
//  Kare süresi hedefi aşarsa oran iner; oran inince hız artmıyorsa yük piksel değildir: önce uzak ayrıntı azalır, o da etkisizse tarayıcı kareyi sınırlıyordur, görüntü geri yükselir.
// ─────────────────────────────────────────────────────────────
const ENAZ = () => TEL ? .64 : { '4k': .42, '2k': .5, akici: .5 }[GORUNTU], ILK = () => TEL ? .9 : { '4k': kaliteNo > 1 ? .7 : .55, '2k': kaliteNo > 1 ? .85 : .75, akici: .75 }[GORUNTU];
const AYAR = { L: [], bek: 0, kotu: 0, iyi: 0, sab: 6, dene: 0, kis: 0, hizli: 0, ilk: 0, sinir: false, olc: false }, UZ0 = [Q.evMenzil, YAKIN.R];
const uzakSec = n => { AYAR.kis = n; Q.evMenzil = UZ0[0] * .8 ** n; YAKIN.R = UZ0[1] * .8 ** n; };
function olcekAl() { try { const k = JSON.parse(kayit.al('olcek')); if (k && k.g === GORUNTU + kaliteNo && k.o > .3 && k.o <= 1) return Math.max(ENAZ(), k.o); } catch (e) {} return ILK(); }
function ayarSifirla(o = olcekAl()) { dinOlcek = o; uzakSec(0); Object.assign(AYAR, { L: [], bek: 10, kotu: 0, iyi: 0, sab: 6, dene: 0, hizli: 12, ilk: 0, sinir: false }); }
function ayarla(ham) {
  if (AYAR.bek > 0) { AYAR.bek--; return; } if (ham > 400) return; AYAR.L.push(ham); const hz = AYAR.hizli > 0, N = hz || AYAR.dene ? 14 : 30; if (AYAR.L.length < N) return;
  const S = AYAR.L.sort((a, b) => a - b), kes = Math.ceil(N * .1); let o = 0; for (let i = 0; i < N - kes; i++) o += S[i]; o /= N - kes; AYAR.L = []; if (hz) AYAR.hizli--; if (!$('fps').hidden) yazi('fps', `${Math.round(1000 / o)} kare/sn · ${SON.w} × ${SON.h}`);
  const hd = hedefMs(), git = v => { dinOlcek = v; boyutla(); AYAR.bek = 6; };
  if (o > hd * 1.1) {
    AYAR.iyi = 0; if (AYAR.dene) { git(AYAR.dene); AYAR.dene = 0; AYAR.sab = Math.min(240, AYAR.sab * 2); return; } // az önce yükseltilmişti, olmadı
    if (++AYAR.kotu < (hz ? 1 : 2)) return; AYAR.kotu = 0; AYAR.ilk ||= o;
    if (dinOlcek > ENAZ() + .005) return git(Math.max(ENAZ(), dinOlcek * clamp(Math.sqrt(hd / o), .72, .94)));
    if (AYAR.kis < 3) { uzakSec(AYAR.kis + 1); AYAR.bek = 6; return; }
    // En hafif hâli de yetmedi: yük azalınca hız hiç artmadıysa kareyi tarayıcı sınırlıyordur, görüntü eski netliğine döner; arttıysa ulaşılan hız yeni hedef olur
    AYAR.sinir = o > AYAR.ilk * .93; EKRAN_HZ = Math.max(24, Math.round(1000 / o)); if (AYAR.sinir) { uzakSec(0); git(ILK()); } AYAR.ilk = 0; return;
  }
  AYAR.kotu = 0; if (AYAR.dene && AYAR.iyi) AYAR.dene = 0; if (++AYAR.iyi === 4) { AYAR.ilk = 0; kayit.yaz('olcek', JSON.stringify({ g: GORUNTU + kaliteNo, o: +dinOlcek.toFixed(3) })); }
  if (AYAR.iyi >= AYAR.sab && dinOlcek < 1 && !AYAR.olc) { AYAR.iyi = 0; AYAR.dene = dinOlcek; git(Math.min(1, dinOlcek * 1.08)); }
}
// Ekranın ya da tarayıcının kare sınırı: çizim yokken art arda gelen karelerin aralığı
async function hzOlc(n = 24, enCok = 900) { const L = []; let o = 0; await new Promise(r => { const f = t => { if (o) L.push(t - o); o = t; L.length < n ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); setTimeout(r, enCok); }); if (L.length < 6) return 0; L.sort((a, b) => a - b); return clamp(Math.round(1000 / L[L.length >> 2]), 24, 240); }
// Seyr-i sayfasına gömülüyken (aynı site) sayfa, ekranın rengini oda ışıklarına yansıtmak için kareleri buradan alır
const SALON = (() => { try { return parent !== window && parent.zrSalon || null; } catch (e) { return null; } })();
function ciz(dt, odak) {
  R.info.reset(); KAM.updateMatrixWorld(); SAHNE.updateMatrixWorld(); U.uCam.value.copy(KAM.position); Teller.px.value = 2 * Math.tan(KAM.fov * PI / 360) / SON.h; U.uTime.value += dt; U.uBulut.value.y += dt * 9; U.uBulut.value.z += dt * 4;
  const degisti = ISIK.guncelle(); if (dt > 0) OKY.guncelle(dt); DAL.guncelle(odak.x, odak.z, dt); SU.visible = false; ARAZI.lod(KAM.position.x, KAM.position.z); sehirLod(KAM.position); yakinGuncelle(KAM.position);
  ISIK.golgeler(odak, KAM); { const hz = Math.abs(ISIK.el - (O.elOnce ?? 99)); O.elOnce = ISIK.el; if (hz > .06) O.kubbeTam = 3; BUL.kubbe(kare < 2 || O.kubbeTam-- > 0); } if (kaliteNo > 2 || kare < 3 || (kare & 1 && (kaliteNo || KAM.position.y < 45 || kare & 2)) || O.kesme) { ISIK.yansit(KAM, SON.yans, SU.material.uniforms); O.kesme = false; } SU.visible = true; R.setRenderTarget(SON.ana); R.setClearColor(0, 1); R.render(SAHNE, KAM);
  vp.multiplyMatrices(KAM.projectionMatrix, KAM.matrixWorldInverse); BUL.guncelle(SON.ana.depthTexture, KAM, kare ? pvp : vp, kare); SON.birlestir(); PRC?.ciz();
  const g = U.uSunDir.value, s = g.clone().multiplyScalar(1e4).add(KAM.position), on = g.dot(KAM.getWorldDirection(new V3())) > .1; s.project(KAM); SON.F.uGS.value.set(s.x * .5 + .5, s.y * .5 + .5, on && g.y > -.03 ? 1 - smooth(1.1, 1.9, Math.max(Math.abs(s.x), Math.abs(s.y))) : 0); SON.F.uPoz.value = ISIK.poz; SON.F.uHedef.value = lerp(.32, .20, smooth(-3.5, -11, ISIK.el)); SON.bitir(dt || .001); pvp.copy(vp); kare++;
}
// Müzik ve gemi modeli: tek dosyalı sürümde gömülü, sitede ayrı dosya
async function veri(ad) { const v = window.SEYIR_VERI?.[ad] ; if (/^b64:/.test(v)) { const s = atob(v.slice(4)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; } const r = await fetch(v); if (!r.ok) throw Error(ad + ' ' + r.status); return r.arrayBuffer(); }
const ac = b => new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
async function kur() {
  const bek = () => new Promise(r => setTimeout(r, 16)), say = (t, y) => { $('yukT').textContent = t; document.querySelector('.ufuk').style.setProperty('--y', y); };
  const cv = $('tuval'); try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false }); } catch (e) { $('yukT').textContent = 'Bu tarayıcıda WebGL 2 açılamadı. Güncel bir Chrome, Edge ya da Firefox ile deneyin.'; return; }
  const gl = R.getContext(); if (!gl.getExtension('EXT_color_buffer_float')) { $('yukT').textContent = 'Ekran kartı kayan noktalı dokuları desteklemiyor, gezi bu cihazda açılamaz.'; return; } gl.getExtension('OES_texture_float_linear');
  R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = false; R.info.autoReset = false; R.debug.checkShaderErrors = !!QS.get('w'); SAHNE = new THREE.Scene(); SAHNE.matrixWorldAutoUpdate = false; KAM = new THREE.PerspectiveCamera(58, 1, 1.2, 60000); KAM.layers.set(0);
  dinle(); const gemiVeri = veri('gemi').then(ac), sehirVeri = veri('sehir').then(ac); say('İstanbul haritası okunuyor', .06); paketAc(await sehirVeri); say('Kıyılar çiziliyor', .12); await bek(); haritaKur(); geoDoku(); yolKur(); say('Hava ve bulut hazırlanıyor', .22); await bek(); ATM = new Atmosfer(); const { tVol, tPul } = gurultuKur(); PUL = tPul; ARAZI = araziKur(); say('Camiler, kuleler, köprüler kuruluyor', .38); await bek(); yapilarKur(); say('Mahalleler diziliyor', .50); await bek(); await sehirKur(); await yakinKur(); say('Deniz dolduruluyor', .62); await bek(); OKY = new Okyanus(); DAL = new Dalgacik(); SU = suKur(OKY, DAL); SAHNE.add(SU); BUL = new Bulutlar(tVol); SON = new SonIslem(tVol, BUL); ISIK = new Isik(ATM); PRC = new Parcaciklar(); say('Martı uyanıyor', .76); await bek(); D = MARTI = new Ucus('poyraz'); D.koy(260, 70, -260, 1.4); CN = new Canlilar(); say('Tekne suya iniyor', .82); await bek(); GEMI = new Gemi(await gemiVeri); GEMI.koy(-170, 60, PI, 12); GEZGIN = new Gezgin(); ayarSifirla(); boyutla(); say('Işık ayarlanıyor', .88); await bek();
  O.stil = O.sec.stil = clamp(+(QS.get('stil') ?? kayit.al('stil') ?? 0) | 0, 0, 2); aracKur(); stilSec(O.stil, true); if (!O.sec.yer) cekimAc(Math.floor(Math.random() * CEKIM.length)); try { SAHNE.traverse(m => { m._g = m.visible; m.visible = true; }); await Promise.race([R.compileAsync(SAHNE, KAM), new Promise(r => setTimeout(r, 12000))]); } catch (e) {} SAHNE.traverse(m => { if (m._g !== undefined) m.visible = m._g; }); O.durum = 'giris'; for (let i = 0; i < 3; i++) { adim(1 / 60); ciz(1 / 60, D.poz); await bek(); } say('', 1); if (!QS.get('w')) { const t = performance.now(), hz = await hzOlc(40, 850); EKRAN_HZ = hz || 60; await new Promise(r => setTimeout(r, Math.max(0, 900 - performance.now() + t))); } O.cekimT = 0; O.kara = QS.get('w') ? 0 : .6; document.body.className = 'giris' + (DOK.var ? ' dok' : ''); if (SALON) { for (const a of document.links) a.target = '_top'; document.documentElement.classList.add('gomulu'); SALON.hazir(); }
  if (!QS.get('w')) {
    let son = performance.now(); const oda = b => { try { SALON.kare({ data: b, width: 32, height: 20 }, ISIK.el, U.uStil.value); } catch (e) {} };
    const don = t => {
      requestAnimationFrame(don); let dt = Math.min((t - son) / 1000, .05); if (document.hidden) { son = t; AYAR.bek = 8; return; } if (t - son < 6.6) return;
      if (O.dur) { son = t; AYAR.bek = 8; SES?.guncelle(dt, { hiz: 0, irt: 60, alt: 500, gunduz: 0, motor: null }); if (Math.abs(O.saat - O.saatH) > .02) { zamanAdim(dt); ciz(0, D.odak || D.poz); } return; }
      const ham = t - son; son = t; const d = adim(dt); if (D.harita) ISIK.menzil(clamp(D.y.d * .5, 58, 420), clamp(D.y.d * 1.2, 430, 2400)); else ISIK.menzil(58, 430); ciz(d, D.odak || D.poz);
      if (SALON && kare % 10 === 0) { if (SALON.surum > 1) SON.oda(oda); else SALON.kare(cv, ISIK.el, U.uStil.value); }
      ayarla(ham); if (O.olc) { O.olc.t += dt; if (O.olc.t > O.olc.isin) { AYAR.olc = true; O.olc.L.push(ham); } if (O.olc.t > O.olc.sure) olcumBitir(); }
      if (O.kaydet) { O.kaydet = false; const e = dinOlcek; dinOlcek = 1; boyutla(); for (let i = 0; i < 6; i++) ciz(0, D.odak || D.poz); dinOlcek = e; AYAR.bek = 8; setTimeout(boyutla, 0); cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'seyr-i-istanbul.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); }
    }; requestAnimationFrame(don);
  }
  if (QS.get('w')) window.__seyir = { SEHIR, SAHNE, YAKIN, yuk, yakinGuncelle, YOL, VERI, Q, O, get D() { return D; }, DOK, MARTI, GEMI, GEZGIN, stilSec, katmanSec, sec, kademe, turGec, fotoGec, olcumBasla, olcumBitir, cekimAc, yerSec, aracSec, modSec, get RDR() { return RDR; }, binaBul, goruntuSec, Ses, get SES() { return SES; }, get olcek() { return dinOlcek; }, AYAR, ayarla, boyutla, ISIK, U, SON, TUS, OKY, kukret, adim, ciz, basla, girise, duraklat, CN, MEKAN, KAM, R, DAL, PRC, ARAZI, YER, SU, CEKIM, saatYaz, kiyi, Dalga, kare: () => kare }; const birak = function () { this.array = null; }; let kk = SAHNE; kk.traverse(m => { const g = m.geometry; if (!g) return; if (!g.boundingSphere && m.frustumCulled && g.attributes.position) g.computeBoundingSphere(); for (const a of [...Object.values(g.attributes), g.index]) if (a && a.array && a.usage === THREE.StaticDrawUsage && a.array.length > 600 && !a.isInterleavedBufferAttribute) a.onUpload(birak); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); O.kayip = true; if (O.durum === 'uc' && !O.dur) duraklat(true); const b = $('devam'); b.textContent = 'Yeniden aç'; b.onclick = () => yenile(); $('durK').querySelector('h2').textContent = 'Görüntü kesildi'; }); cv.addEventListener('webglcontextrestored', () => { if (O.durum !== 'uc') yenile(); });
  window.__hazir = true;
}
kur().catch(e => { console.error(e); $('yukT').textContent = 'Gezi açılamadı. Sayfayı yenileyip yeniden deneyin. (' + e.message + ')'; });

})();
