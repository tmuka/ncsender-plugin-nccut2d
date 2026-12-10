(()=>{var qm=Object.create;var Vc=Object.defineProperty;var Zm=Object.getOwnPropertyDescriptor;var Jm=Object.getOwnPropertyNames;var jm=Object.getPrototypeOf,Km=Object.prototype.hasOwnProperty;var le=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Wu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Yu=(n,t)=>{for(var e in t)Vc(n,e,{get:t[e],enumerable:!0})},Qm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Jm(t))!Km.call(n,s)&&s!==e&&Vc(n,s,{get:()=>t[s],enumerable:!(i=Zm(t,s))||i.enumerable});return n};var $u=(n,t,e)=>(e=n!=null?qm(jm(n)):{},Qm(t||!n||!n.__esModule?Vc(e,"default",{value:n,enumerable:!0}):e,n));function aa(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function ks(n,t,e,i,s,o=!0){let c=s-i;o&&c<=0&&(c+=Math.PI*2),!o&&c>=0&&(c-=Math.PI*2);let l=aa(e,c);return Array.from({length:l+1},(a,f)=>{let d=i+c*f/l;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function ca(n,t,e,i,s,o=0,c=Math.PI*2){let l=Math.hypot(e,i),a=Math.atan2(i,e),f=l*s,d=c-o;d<=0&&(d+=Math.PI*2);let g=aa(l,d),p=Math.cos(a),m=Math.sin(a);return Array.from({length:g+1},(y,b)=>{let v=o+d*b/g,_=l*Math.cos(v),T=f*Math.sin(v);return[n+_*p-T*m,t+_*m+T*p]})}function Oi(n,t,e,i,s=[n],o=.01,c=0){let l=qu(t,n,i),a=qu(e,n,i);if(c>16||Math.max(l,a)<=o)return s.push(i),s;let f=(v,_)=>[(v[0]+_[0])/2,(v[1]+_[1])/2],d=f(n,t),g=f(t,e),p=f(e,i),m=f(d,g),y=f(g,p),b=f(m,y);return Oi(n,d,m,b,s,o,c+1),Oi(b,y,p,i,s,o,c+1),s}function qu(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],o=Math.hypot(i,s);return o<1e-12?yi(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/o}function Zu(n,t,e,i,s,o,c){if(!t||!e||n[0]===c[0]&&n[1]===c[1])return[n,c];t=Math.abs(t),e=Math.abs(e);let l=i*Math.PI/180,a=Math.cos(l),f=Math.sin(l),d=(n[0]-c[0])/2,g=(n[1]-c[1])/2,p=a*d+f*g,m=-f*d+a*g,y=p*p/(t*t)+m*m/(e*e);y>1&&(t*=Math.sqrt(y),e*=Math.sqrt(y));let b=t*t*e*e-t*t*m*m-e*e*p*p,v=Math.sqrt(Math.max(0,b/(t*t*m*m+e*e*p*p)));!!s==!!o&&(v=-v);let _=v*t*m/e,T=-v*e*p/t,C=a*_-f*T+(n[0]+c[0])/2,S=f*_+a*T+(n[1]+c[1])/2,L=(U,N,k,z)=>Math.atan2(U*z-N*k,U*k+N*z),E=L(1,0,(p-_)/t,(m-T)/e),A=L((p-_)/t,(m-T)/e,(-p-_)/t,(-m-T)/e);!o&&A>0&&(A-=Math.PI*2),o&&A<0&&(A+=Math.PI*2);let w=aa(Math.max(t,e),A),D=[];for(let U=0;U<=w;U++){let N=E+A*U/w,k=t*Math.cos(N),z=e*Math.sin(N);D.push([a*k-f*z+C,f*k+a*z+S])}return D[0]=n,D[w]=c,D}function Gc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o.pts)c<t&&(t=c),l<e&&(e=l),c>i&&(i=c),l>s&&(s=l);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function cs(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||yi(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&yi(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function Ku(n,t=.05){let e=[],i=[];for(let l of n){if(l.closed||l.pts.length<2){e.push(l);continue}if(yi(l.pts[0],l.pts[l.pts.length-1])<=t&&l.pts.length>2){e.push({...l,closed:!0,pts:cs(l.pts.slice(0,-1).concat([l.pts[0]]),!0)});continue}i.push({...l,pts:l.pts.slice()})}let s=0,o=new Map;for(let l of i){let a=l.color+"|"+(l.layer||"");o.has(a)||o.set(a,[]),o.get(a).push(l)}let c=[];for(let l of o.values()){let a=new Array(l.length).fill(!1);for(let f=0;f<l.length;f++){if(a[f])continue;a[f]=!0;let d=l[f],g=!0;for(;g;){g=!1;let p=d.pts[0],m=d.pts[d.pts.length-1];for(let y=0;y<l.length;y++){if(a[y])continue;let b=l[y].pts,v=b[0],_=b[b.length-1];if(yi(m,v)<=t)d.pts.push(...b.slice(1));else if(yi(m,_)<=t)d.pts.push(...b.slice(0,-1).reverse());else if(yi(p,_)<=t)d.pts.unshift(...b.slice(0,-1));else if(yi(p,v)<=t)d.pts.unshift(...b.slice(1).reverse());else continue;a[y]=!0,s++,g=!0;break}}d.pts.length>2&&yi(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),c.push(d)}}return{shapes:e.concat(c),joined:s}}var yi,la,Hc,Ju,Fi,Nr,ju,Dr=le(()=>{yi=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);la=(n,t,e)=>{let i=ks(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};Hc=(n,t,e,i)=>Oi(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);Ju=[1,0,0,1,0,0],Fi=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Nr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];ju=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Nr(t,i))}))});function Xc(n){let t=[];for(let m of String(n||"").matchAll(t0))t.push(m[1]||+m[2]);let e=[],i=0,s="",o=[0,0],c=[0,0],l=null,a=null,f="",d=()=>{let m=t[i++];if(typeof m!="number")throw new Error("bad path data");return m},g=()=>{let m=t[i];if(typeof m=="number"&&(m===0||m===1))return i++,m;if(typeof m=="number"){let y=String(m);return t.splice(i,1,+y[0],+y.slice(1)),i++,+y[0]}throw new Error("bad arc flag")},p=m=>{l&&l.length>1&&e.push({pts:l,closed:!1}),l=[m],c=m};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let m=s===s.toLowerCase(),y=s.toUpperCase(),b=(v,_)=>m?[o[0]+v,o[1]+_]:[v,_];switch(y){case"M":{let v=b(d(),d());p(v),o=v,s=m?"l":"L",a=null;break}case"L":{let v=b(d(),d());l.push(v),o=v,a=null;break}case"H":{let v=d(),_=[m?o[0]+v:v,o[1]];l.push(_),o=_,a=null;break}case"V":{let v=d(),_=[o[0],m?o[1]+v:v];l.push(_),o=_,a=null;break}case"C":{let v=b(d(),d()),_=b(d(),d()),T=b(d(),d());Oi(o,v,_,T,l),a=_,o=T;break}case"S":{let v=a&&"CS".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d()),T=b(d(),d());Oi(o,v,_,T,l),a=_,o=T;break}case"Q":{let v=b(d(),d()),_=b(d(),d());Hc(o,v,_,l),a=v,o=_;break}case"T":{let v=a&&"QT".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d());Hc(o,v,_,l),a=v,o=_;break}case"A":{let v=d(),_=d(),T=d(),C=g(),S=g(),L=b(d(),d());l.push(...Zu(o,v,_,T,C,S,L).slice(1)),o=L,a=null;break}case"Z":{l&&l.length>1&&(l.push(c.slice()),e.push({pts:l,closed:!0})),l=[c],o=c,a=null;break}default:throw new Error(`unknown path command ${s}`)}f=y,y==="Z"&&(s="")}return l&&l.length>1&&e.push({pts:l,closed:!1}),e}var t0,Qu=le(()=>{Dr();t0=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function tf(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?e0(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function e0(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Or,ef=le(()=>{Or=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=tf(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=tf(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var ha,Wc=le(()=>{ha=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function n0(n){return ha[n]}function oe(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function Te(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=n0(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var hn=le(()=>{Wc()});function i0(n,t){var e=[],i=!1,s=!1,o=4;for(let l=0;l<=o;l++){for(var c={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}c.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:c.y=t.value;break;case 30:case 31:case 32:case 33:c.z=t.value;break;default:return e}t=n.next()}e.push(c),i=!1,s=!1}return n.rewind(),e}var Fr,nf=le(()=>{hn();Fr=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=i0(t,e),e=t.lastReadGroup;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Ur,sf=le(()=>{hn();Ur=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=oe(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Br,rf=le(()=>{hn();Br=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=oe(t);break;case 11:i.endPoint=oe(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var kr,of=le(()=>{hn();kr=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=oe(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:Te(i,e,t);break}e=t.next()}return i}}});var zr,af=le(()=>{hn();zr=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=oe(t);break;case 11:i.middleOfText=oe(t);break;case 12:i.insertionPoint=oe(t);break;case 13:i.linearOrAngularPoint1=oe(t);break;case 14:i.linearOrAngularPoint2=oe(t);break;case 15:i.diameterOrRadiusPoint=oe(t);break;case 16:i.arcPoint=oe(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Vr,lf=le(()=>{hn();Vr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=oe(t);break;case 11:i.majorAxisEndPoint=oe(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Hr,cf=le(()=>{hn();Hr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=oe(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i}}});var Gr,hf=le(()=>{hn();Gr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(oe(t));break;case 11:i.vertices.push(oe(t));break;case 210:i.extrusionDirection=oe(t);break;case 100:break;default:Te(i,e,t);break}e=t.next()}return i}}});function s0(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,o=t.lastReadGroup;for(let c=0;c<n;c++){let l={};for(;!t.isEOF()&&!(o.code===0||s);){switch(o.code){case 10:if(i){s=!0;continue}l.x=o.value,i=!0;break;case 20:l.y=o.value;break;case 30:l.z=o.value;break;case 40:l.startWidth=o.value;break;case 41:l.endWidth=o.value;break;case 42:o.value!=0&&(l.bulge=o.value);break;default:return t.rewind(),i&&e.push(l),t.rewind(),e}o=t.next()}e.push(l),i=!1,s=!1}return t.rewind(),e}var Xr,uf=le(()=>{hn();Xr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=s0(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Wr,ff=le(()=>{hn();Wr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=oe(t);break;case 11:i.directionVector=oe(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Yr,df=le(()=>{hn();Yr=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=oe(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=oe(t);break;case 100:break;default:Te(s,e,t);break}e=t.next()}return s}}});var $r,pf=le(()=>{hn();$r=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});function r0(n,t){let e=new $r,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){o0(n,t);break}}return i}function o0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)Te(e,t,n),t=n.next();return e}var qr,mf=le(()=>{hn();pf();qr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i.vertices=r0(t,e),i}}});var Zr,gf=le(()=>{hn();Zr=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=oe(t);break;case 11:i.points[1]=oe(t);break;case 12:i.points[2]=oe(t);break;case 13:i.points[3]=oe(t);break;case 210:i.extrusionDirection=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i}}});var Jr,xf=le(()=>{hn();Jr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(oe(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(oe(t));break;case 12:i.startTangent=oe(t);break;case 13:i.endTangent=oe(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i}}});var jr,yf=le(()=>{hn();jr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=oe(t);break;case 11:i.endPoint=oe(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var _f=Wu((vf,ua)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof ua=="object"&&ua.exports?ua.exports=t():n.log=t()})(vf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},o=null;function c(y,b){var v=y[b];if(typeof v.bind=="function")return v.bind(y);try{return Function.prototype.bind.call(v,y)}catch{return function(){return Function.prototype.apply.apply(v,[y,arguments])}}}function l(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function a(y){return y==="debug"&&(y="log"),typeof console===t?!1:y==="trace"&&e?l:console[y]!==void 0?c(console,y):console.log!==void 0?c(console,"log"):n}function f(){for(var y=this.getLevel(),b=0;b<i.length;b++){var v=i[b];this[v]=b<y?n:this.methodFactory(v,y,this.name)}if(this.log=this.debug,typeof console===t&&y<this.levels.SILENT)return"No console available for logging"}function d(y){return function(){typeof console!==t&&(f.call(this),this[y].apply(this,arguments))}}function g(y,b,v){return a(y)||d.apply(this,arguments)}function p(y,b){var v=this,_,T,C,S="loglevel";typeof y=="string"?S+=":"+y:typeof y=="symbol"&&(S=void 0);function L(U){var N=(i[U]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=N;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+N+";"}catch{}}}function E(){var U;if(!(typeof window===t||!S)){try{U=window.localStorage[S]}catch{}if(typeof U===t)try{var N=window.document.cookie,k=encodeURIComponent(S),z=N.indexOf(k+"=");z!==-1&&(U=/^([^;]+)/.exec(N.slice(z+k.length+1))[1])}catch{}return v.levels[U]===void 0&&(U=void 0),U}}function A(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function w(U){var N=U;if(typeof N=="string"&&v.levels[N.toUpperCase()]!==void 0&&(N=v.levels[N.toUpperCase()]),typeof N=="number"&&N>=0&&N<=v.levels.SILENT)return N;throw new TypeError("log.setLevel() called with invalid level: "+U)}v.name=y,v.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},v.methodFactory=b||g,v.getLevel=function(){return C??T??_},v.setLevel=function(U,N){return C=w(U),N!==!1&&L(C),f.call(v)},v.setDefaultLevel=function(U){T=w(U),E()||v.setLevel(U,!1)},v.resetLevel=function(){C=null,A(),f.call(v)},v.enableAll=function(U){v.setLevel(v.levels.TRACE,U)},v.disableAll=function(U){v.setLevel(v.levels.SILENT,U)},v.rebuild=function(){if(o!==v&&(_=w(o.getLevel())),f.call(v),o===v)for(var U in s)s[U].rebuild()},_=w(o?o.getLevel():"WARN");var D=E();D!=null&&(C=w(D)),f.call(v)}o=new p,o.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var v=s[b];return v||(v=s[b]=new p(b,o.methodFactory)),v};var m=typeof window!==t?window.log:void 0;return o.noConflict=function(){return typeof window!==t&&window.log===o&&(window.log=m),o},o.getLoggers=function(){return s},o.default=o,o})});function a0(n){n.registerEntityHandler(Fr),n.registerEntityHandler(Ur),n.registerEntityHandler(Br),n.registerEntityHandler(kr),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Wr),n.registerEntityHandler(Yr),n.registerEntityHandler(qr),n.registerEntityHandler(Zr),n.registerEntityHandler(Jr),n.registerEntityHandler(jr)}function ai(n,t,e){return n.code===t&&n.value===e}function hs(n){_e.default.debug("unhandled group "+bf(n))}function bf(n){return n.code+":"+n.value}function l0(n){return ha[n]}var _e,zs,Yc=le(()=>{ef();Wc();nf();sf();rf();of();af();lf();cf();hf();uf();ff();df();mf();gf();xf();yf();_e=$u(_f());_e.default.setLevel("error");zs=class{constructor(){this._entityHandlers={},a0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,o)=>{t.on("data",c=>{e+=c}),t.on("end",()=>{try{s(i._parse(e))}catch(c){o(c)}}),t.on("error",c=>{o(c)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),o=new Or(s);if(!o.hasNext())throw Error("Empty file");let c=this,l;function a(){for(l=o.next();!o.isEOF();)if(l.code===0&&l.value==="SECTION"){if(l=o.next(),l.code!==2){console.error("Unexpected code %s after 0:SECTION",bf(l)),l=o.next();continue}l.value==="HEADER"?(_e.default.debug("> HEADER"),e.header=f(),_e.default.debug("<")):l.value==="BLOCKS"?(_e.default.debug("> BLOCKS"),e.blocks=d(),_e.default.debug("<")):l.value==="ENTITIES"?(_e.default.debug("> ENTITIES"),e.entities=C(!1),_e.default.debug("<")):l.value==="TABLES"?(_e.default.debug("> TABLES"),e.tables=p(),_e.default.debug("<")):l.value==="EOF"?_e.default.debug("EOF"):_e.default.warn("Skipping section '%s'",l.value)}else l=o.next()}function f(){let E=null,A=null,w={};for(l=o.next();;){if(ai(l,0,"ENDSEC")){E&&(w[E]=A);break}else l.code===9?(E&&(w[E]=A),E=l.value):l.code===10?A={x:l.value}:l.code===20?A.y=l.value:l.code===30?A.z=l.value:A=l.value;l=o.next()}return l=o.next(),w}function d(){let E={};for(l=o.next();l.value!=="EOF"&&!ai(l,0,"ENDSEC");)if(ai(l,0,"BLOCK")){_e.default.debug("block {");let A=g();_e.default.debug("}"),L(A),A.name?E[A.name]=A:_e.default.error('block with handle "'+A.handle+'" is missing a name.')}else hs(l),l=o.next();return E}function g(){let E={};for(l=o.next();l.value!=="EOF";){switch(l.code){case 1:E.xrefPath=l.value,l=o.next();break;case 2:E.name=l.value,l=o.next();break;case 3:E.name2=l.value,l=o.next();break;case 5:E.handle=l.value,l=o.next();break;case 8:E.layer=l.value,l=o.next();break;case 10:E.position=S(l),l=o.next();break;case 67:E.paperSpace=!!(l.value&&l.value==1),l=o.next();break;case 70:l.value!=0&&(E.type=l.value),l=o.next();break;case 100:l=o.next();break;case 330:E.ownerHandle=l.value,l=o.next();break;case 0:if(l.value=="ENDBLK")break;E.entities=C(!0);break;default:hs(l),l=o.next()}if(ai(l,0,"ENDBLK")){l=o.next();break}}return E}function p(){let E={};for(l=o.next();l.value!=="EOF"&&!ai(l,0,"ENDSEC");)ai(l,0,"TABLE")?(l=o.next(),T[l.value]?(_e.default.debug(l.value+" Table {"),E[T[l.value].tableName]=y(l),_e.default.debug("}")):_e.default.debug("Unhandled Table "+l.value)):l=o.next();return l=o.next(),E}let m="ENDTAB";function y(E){let A=T[E.value],w={},D=0;for(l=o.next();!ai(l,0,m);)switch(l.code){case 5:w.handle=l.value,l=o.next();break;case 330:w.ownerHandle=l.value,l=o.next();break;case 100:l.value==="AcDbSymbolTable"||hs(l),l=o.next();break;case 70:D=l.value,l=o.next();break;case 0:l.value===A.dxfSymbolName?w[A.tableRecordsProperty]=A.parseTableRecords():(hs(l),l=o.next());break;default:hs(l),l=o.next()}let U=w[A.tableRecordsProperty];if(U){let N=(()=>{if(U.constructor===Array)return U.length;if(typeof U=="object")return Object.keys(U).length})();D!==N&&_e.default.warn("Parsed "+N+" "+A.dxfSymbolName+"'s but expected "+D)}return l=o.next(),w}function b(){let E=[],A={};for(_e.default.debug("ViewPort {"),l=o.next();!ai(l,0,m);)switch(l.code){case 2:A.name=l.value,l=o.next();break;case 10:A.lowerLeftCorner=S(l),l=o.next();break;case 11:A.upperRightCorner=S(l),l=o.next();break;case 12:A.center=S(l),l=o.next();break;case 13:A.snapBasePoint=S(l),l=o.next();break;case 14:A.snapSpacing=S(l),l=o.next();break;case 15:A.gridSpacing=S(l),l=o.next();break;case 16:A.viewDirectionFromTarget=S(l),l=o.next();break;case 17:A.viewTarget=S(l),l=o.next();break;case 42:A.lensLength=l.value,l=o.next();break;case 43:A.frontClippingPlane=l.value,l=o.next();break;case 44:A.backClippingPlane=l.value,l=o.next();break;case 45:A.viewHeight=l.value,l=o.next();break;case 50:A.snapRotationAngle=l.value,l=o.next();break;case 51:A.viewTwistAngle=l.value,l=o.next();break;case 79:A.orthographicType=l.value,l=o.next();break;case 110:A.ucsOrigin=S(l),l=o.next();break;case 111:A.ucsXAxis=S(l),l=o.next();break;case 112:A.ucsYAxis=S(l),l=o.next();break;case 110:A.ucsOrigin=S(l),l=o.next();break;case 281:A.renderMode=l.value,l=o.next();break;case 281:A.defaultLightingType=l.value,l=o.next();break;case 292:A.defaultLightingOn=l.value,l=o.next();break;case 330:A.ownerHandle=l.value,l=o.next();break;case 63:case 421:case 431:A.ambientColor=l.value,l=o.next();break;case 0:l.value==="VPORT"&&(_e.default.debug("}"),E.push(A),_e.default.debug("ViewPort {"),A={},l=o.next());break;default:hs(l),l=o.next();break}return _e.default.debug("}"),E.push(A),E}function v(){let E={},A={},w=0,D;for(_e.default.debug("LType {"),l=o.next();!ai(l,0,"ENDTAB");)switch(l.code){case 2:A.name=l.value,D=l.value,l=o.next();break;case 3:A.description=l.value,l=o.next();break;case 73:w=l.value,w>0&&(A.pattern=[]),l=o.next();break;case 40:A.patternLength=l.value,l=o.next();break;case 49:A.pattern.push(l.value),l=o.next();break;case 0:_e.default.debug("}"),w>0&&w!==A.pattern.length&&_e.default.warn("lengths do not match on LTYPE pattern"),E[D]=A,A={},_e.default.debug("LType {"),l=o.next();break;default:l=o.next()}return _e.default.debug("}"),E[D]=A,E}function _(){let E={},A={},w;for(_e.default.debug("Layer {"),l=o.next();!ai(l,0,"ENDTAB");)switch(l.code){case 2:A.name=l.value,w=l.value,l=o.next();break;case 62:A.visible=l.value>=0,A.colorIndex=Math.abs(l.value),A.color=l0(A.colorIndex),l=o.next();break;case 70:A.frozen=(l.value&1)!=0||(l.value&2)!=0,l=o.next();break;case 0:l.value==="LAYER"&&(_e.default.debug("}"),E[w]=A,_e.default.debug("Layer {"),A={},w=void 0,l=o.next());break;default:hs(l),l=o.next();break}return _e.default.debug("}"),E[w]=A,E}let T={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:b},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:v},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:_}};function C(E){let A=[],w=E?"ENDBLK":"ENDSEC";for(E||(l=o.next());;)if(l.code===0){if(l.value===w)break;let D=c._entityHandlers[l.value];if(D!=null){_e.default.debug(l.value+" {");let U=D.parseEntity(o,l);l=o.lastReadGroup,_e.default.debug("}"),L(U),A.push(U)}else{_e.default.warn("Unhandled entity "+l.value),l=o.next();continue}}else l=o.next();return w=="ENDSEC"&&(l=o.next()),A}function S(E){let A={},w=E.code;if(A.x=E.value,w+=10,E=o.next(),E.code!=w)throw new Error("Expected code for point value to be "+w+" but got "+E.code+".");return A.y=E.value,w+=10,E=o.next(),E.code!=w?(o.rewind(),A):(A.z=E.value,A)}function L(E){if(!E)throw new TypeError("entity cannot be undefined or null");E.handle||(E.handle=i++)}return a(),e}}});var Mf,Sf=le(()=>{Yc();Yc();Mf=zs});function $c(n){let t;try{t=new Mf().parseSync(n)}catch(b){throw new Error(`This DXF could not be read (${b.message||b}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=c0[e]??1,s=t.tables?.layer?.layers||{},o=[],c={},l=b=>{c[b]=(c[b]||0)+1},a=(b,v)=>{let _=b.colorIndex;if(b.color!==void 0&&_!==0&&_!==256)return wf(b.color);if(_===0&&v)return v;let T=s[b.layer];return T&&T.color!==void 0?wf(T.color):v||"#000000"},f=(b,v,_,T,C)=>{if(b.length<2)return;let S=cs(b.map(L=>Nr(T,L)),v);S.length<2||o.push({pts:S,closed:v&&S.length>2,color:C,layer:_.layer||"0"})},d=b=>(b.extrusionDirectionZ??b.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:Ju;function g(b,v,_){let T=Math.hypot(v.x-b.x,v.y-b.y);if(T<1e-12)return[];let C=Math.abs(_),S=T*(1+C*C)/(4*C),L=(b.x+v.x)/2,E=(b.y+v.y)/2,A=Math.sign(_)*(S-C*T/2),w=-(v.y-b.y)/T,D=(v.x-b.x)/T,U=L+w*A,N=E+D*A,k=Math.atan2(b.y-N,b.x-U),z=Math.atan2(v.y-N,v.x-U);return ks(U,N,S,k,z,_>0).slice(1)}function p(b,v,_){let T=(b.vertices||[]).filter(E=>Number.isFinite(E.x)&&Number.isFinite(E.y));if(T.length<2)return;let C=!!b.shape,S=[[T[0].x,T[0].y]],L=C?T.length:T.length-1;for(let E=0;E<L;E++){let A=T[E],w=T[(E+1)%T.length];A.bulge?S.push(...g(A,w,A.bulge)):S.push([w.x,w.y])}f(S,C,b,v,_)}function m(b,v,_){let T=(b.controlPoints||[]).map(E=>[E.x,E.y]),C=b.knotValues||[],S=b.degreeOfSplineCurve||3;if(T.length>S&&C.length===T.length+S+1){let E=C[S],A=C[T.length],w=0;for(let N=1;N<T.length;N++)w+=Math.hypot(T[N][0]-T[N-1][0],T[N][1]-T[N-1][1]);let D=Math.max(T.length*8,Math.min(4e3,Math.ceil(w/.2))),U=[];for(let N=0;N<=D;N++)U.push(u0(S,T,C,E+(A-E)*N/D));return f(U,!!b.closed,b,v,_)}let L=(b.fitPoints||[]).map(E=>[E.x,E.y]);L.length>1&&f(L,!!b.closed,b,v,_)}function y(b,v,_,T){if(!(T>8))for(let C of b||[]){if(C.inPaperSpace||C.visible===!1)continue;let S=s[C.layer];if(S&&(S.visible===!1||S.frozen))continue;let L=a(C,_),E=Fi(v,d(C));switch(C.type){case"LINE":C.vertices?.length>=2&&f(C.vertices.map(A=>[A.x,A.y]),!1,C,v,L);break;case"LWPOLYLINE":case"POLYLINE":if(C.is3dPolygonMesh||C.isPolyfaceMesh){l("mesh");break}p(C,E,L);break;case"CIRCLE":f(la(C.center.x,C.center.y,C.radius),!0,C,E,L);break;case"ARC":f(ks(C.center.x,C.center.y,C.radius,C.startAngle,C.endAngle,!0),!1,C,E,L);break;case"ELLIPSE":{let A=C.startAngle===void 0||Math.abs((C.endAngle??0)-(C.startAngle??0)-Math.PI*2)<1e-6||C.startAngle===0&&Math.abs(C.endAngle-Math.PI*2)<1e-6,w=ca(C.center.x,C.center.y,C.majorAxisEndPoint.x,C.majorAxisEndPoint.y,C.axisRatio,C.startAngle??0,C.endAngle??Math.PI*2);f(w,A,C,E,L);break}case"SPLINE":m(C,v,L);break;case"SOLID":{let A=(C.points||[]).filter(Boolean);if(A.length>=3){let w=A.length===4?[A[0],A[1],A[3],A[2]]:A;f(w.map(D=>[D.x,D.y]).concat([[w[0].x,w[0].y]]),!0,C,E,L)}break}case"INSERT":{let A=t.blocks?.[C.name];if(!A){l("missing block");break}let w=(C.rotation||0)*Math.PI/180,D=Math.cos(w),U=Math.sin(w),N=C.xScale??1,k=C.yScale??1,z=A.position||{x:0,y:0},B=Math.max(1,C.columnCount||1),$=Math.max(1,C.rowCount||1);for(let Y=0;Y<$;Y++)for(let tt=0;tt<B;tt++){let H=(C.position?.x||0)+tt*(C.columnSpacing||0)*D-Y*(C.rowSpacing||0)*U,j=(C.position?.y||0)+tt*(C.columnSpacing||0)*U+Y*(C.rowSpacing||0)*D,X=Fi(Fi(v,[D*N,U*N,-U*k,D*k,H,j]),[1,0,0,1,-z.x,-z.y]);y(A.entities,X,L,T+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":l("text");break;case"DIMENSION":l("dimension");break;case"POINT":break;default:l(C.type.toLowerCase())}}}return y(t.entities,[i,0,0,i,0,0],null,0),{shapes:o,units:h0[e]??"mm",skipped:c}}function u0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let o=[];for(let c=0;c<=n;c++)o.push(t[c+s-n].slice());for(let c=1;c<=n;c++)for(let l=n;l>=c;l--){let a=l+s-n,f=e[a+n-c+1]-e[a],d=f===0?0:(i-e[a])/f;o[l]=[(1-d)*o[l-1][0]+d*o[l][0],(1-d)*o[l-1][1]+d*o[l][1]]}return o[n]}var c0,h0,wf,Ef=le(()=>{Sf();Dr();c0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},h0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},wf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function qc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let o=0;o<Math.min(e.length-4,1024)&&i<0;o++)m0(e.subarray(o))&&(i=o);if(i<0)throw new Error(f0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let o=await s.getPage(1),c=await o.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),l=await s.getOptionalContentConfig().catch(()=>null);return{...g0(o,c,t.OPS,l),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function g0(n,{fnArray:t,argsArray:e},i,s){let o=[];for(let B in i)o[i[B]]=B;let c=n.getViewport({scale:1}),l=Fi([Kr,0,0,-Kr,0,c.height*Kr],c.transform),a=c.width*Kr,f=c.height*Kr,d=[],g={},p=B=>{g[B]=(g[B]||0)+1},m={ctm:l,stroke:"#000000",fill:"#000000"},y=[],b=[],v=[],_=null,T=[0,0],C=[0,0],S=!1,L=()=>{for(let B=b.length-1;B>=0;B--)if(b[B]?.layer!==void 0)return b[B].layer;return""},E=()=>b.some(B=>B?.hidden),A=(B,$)=>Nr(m.ctm,[B,$]),w=(B,$)=>{_={pts:[A(B,$)],closed:!1},v.push(_),T=C=[B,$]},D=()=>{_||w(T[0],T[1])},U=()=>{_&&(_.closed=!0,_=null,T=C)};function N(B,$){let Y=0;for(let tt of B)switch(o[tt]){case"moveTo":w($[Y],$[Y+1]),Y+=2;break;case"lineTo":D(),T=[$[Y],$[Y+1]],_.pts.push(A(...T)),Y+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{D();let H,j,X;o[tt]==="curveTo"?(H=[$[Y],$[Y+1]],j=[$[Y+2],$[Y+3]],X=[$[Y+4],$[Y+5]],Y+=6):o[tt]==="curveTo2"?(H=T,j=[$[Y],$[Y+1]],X=[$[Y+2],$[Y+3]],Y+=4):(H=[$[Y],$[Y+1]],X=[$[Y+2],$[Y+3]],j=X,Y+=4),Oi(_.pts[_.pts.length-1],A(...H),A(...j),A(...X),_.pts),T=X;break}case"closePath":U();break;case"rectangle":{let[H,j,X,it]=$.slice(Y,Y+4);Y+=4,w(H,j),_.pts.push(A(H+X,j),A(H+X,j+it),A(H,j+it)),U();break}}}let k=B=>{if(!B.filled||B.stroked||B.color!=="#ffffff"||B.pts.length!==5)return!1;let $=B.pts.map(gt=>gt[0]),Y=B.pts.map(gt=>gt[1]),tt=Math.min(...$),H=Math.max(...$),j=Math.min(...Y),X=Math.max(...Y),it=.1;return tt>it||j>it||H<a-it||X<f-it?!1:B.pts.every(gt=>(Math.abs(gt[0]-tt)<it||Math.abs(gt[0]-H)<it)&&(Math.abs(gt[1]-j)<it||Math.abs(gt[1]-X)<it))};function z([B,$,Y]){Y&&U();let tt=E();for(let H of v){let j=H.closed||$,X=cs(H.pts,j);if(X.length<2)continue;let it={pts:X,closed:j&&X.length>2,color:B?m.stroke:m.fill,layer:L(),filled:$};if(tt){p("hidden");continue}if(k({...it,stroked:B})){p("background");continue}d.push(it)}v=[],_=null}for(let B=0;B<t.length;B++){let $=o[t[B]],Y=e[B];if(Af[$]){z(Af[$]);continue}if(d0.includes($)){S=!0;continue}if(p0.includes($)){p("image");continue}switch($){case"constructPath":N(Y[0],Y[1]);break;case"endPath":v=[],_=null;break;case"save":y.push({...m});break;case"restore":y.length&&(m=y.pop());break;case"transform":m.ctm=Fi(m.ctm,Y);break;case"paintFormXObjectBegin":y.push({...m}),Y[0]&&(m.ctm=Fi(m.ctm,Y[0]));break;case"paintFormXObjectEnd":y.length&&(m=y.pop());break;case"setStrokeRGBColor":m.stroke=Tf(Y);break;case"setFillRGBColor":m.fill=Tf(Y);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":S=!1;break;case"endText":S&&p("text"),S=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let tt=Y[0]==="OC"?Y[1]:null;if(!tt){b.push(null);break}let H=tt.type==="OCG"?s?.getGroup(tt.id):null;b.push({layer:H?.name??"",hidden:s?!s.isVisible(tt):!1});break}case"beginMarkedContent":b.push(null);break;case"endMarkedContent":b.pop();break}}return{shapes:d,skipped:g}}var Kr,Tf,f0,Af,d0,p0,m0,Cf=le(()=>{Dr();Kr=25.4/72,Tf=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),f0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',Af={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},d0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],p0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],m0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Pf=le(()=>{});var If=Wu((YS,fa)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof fa<"u"&&fa.exports?(fa.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,c=0xdeadbeefcafe,l=(c&16777215)==15715070;function a(r,h,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof h>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,h,u):h==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,h))}function f(){return new a(null,void 0,void 0)}function d(r,h,u,x,M,I){for(;--I>=0;){var F=h*this[r++]+u[x]+M;M=Math.floor(F/67108864),u[x++]=F&67108863}return M}function g(r,h,u,x,M,I){for(var F=h&32767,Z=h>>15;--I>=0;){var J=this[r]&32767,at=this[r++]>>15,bt=Z*J+at*F;J=F*J+((bt&32767)<<15)+u[x]+(M&1073741823),M=(J>>>30)+(bt>>>15)+Z*at+(M>>>30),u[x++]=J&1073741823}return M}function p(r,h,u,x,M,I){for(var F=h&16383,Z=h>>14;--I>=0;){var J=this[r]&16383,at=this[r++]>>14,bt=Z*J+at*F;J=F*J+((bt&16383)<<14)+u[x]+M,M=(J>>28)+(bt>>14)+Z*at,u[x++]=J&268435455}return M}l&&e=="Microsoft Internet Explorer"?(a.prototype.am=g,o=30):l&&e!="Netscape"?(a.prototype.am=d,o=26):(a.prototype.am=p,o=28),a.prototype.DB=o,a.prototype.DM=(1<<o)-1,a.prototype.DV=1<<o;var m=52;a.prototype.FV=Math.pow(2,m),a.prototype.F1=m-o,a.prototype.F2=2*o-m;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,v,_;for(v=48,_=0;_<=9;++_)b[v++]=_;for(v=97,_=10;_<36;++_)b[v++]=_;for(v=65,_=10;_<36;++_)b[v++]=_;function T(r){return y.charAt(r)}function C(r,h){var u=b[r.charCodeAt(h)];return u??-1}function S(r){for(var h=this.t-1;h>=0;--h)r[h]=this[h];r.t=this.t,r.s=this.s}function L(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function E(r){var h=f();return h.fromInt(r),h}function A(r,h){var u;if(h==16)u=4;else if(h==8)u=3;else if(h==256)u=8;else if(h==2)u=1;else if(h==32)u=5;else if(h==4)u=2;else{this.fromRadix(r,h);return}this.t=0,this.s=0;for(var x=r.length,M=!1,I=0;--x>=0;){var F=u==8?r[x]&255:C(r,x);if(F<0){r.charAt(x)=="-"&&(M=!0);continue}M=!1,I==0?this[this.t++]=F:I+u>this.DB?(this[this.t-1]|=(F&(1<<this.DB-I)-1)<<I,this[this.t++]=F>>this.DB-I):this[this.t-1]|=F<<I,I+=u,I>=this.DB&&(I-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,I>0&&(this[this.t-1]|=(1<<this.DB-I)-1<<I)),this.clamp(),M&&a.ZERO.subTo(this,this)}function w(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function D(r){if(this.s<0)return"-"+this.negate().toString(r);var h;if(r==16)h=4;else if(r==8)h=3;else if(r==2)h=1;else if(r==32)h=5;else if(r==4)h=2;else return this.toRadix(r);var u=(1<<h)-1,x,M=!1,I="",F=this.t,Z=this.DB-F*this.DB%h;if(F-- >0)for(Z<this.DB&&(x=this[F]>>Z)>0&&(M=!0,I=T(x));F>=0;)Z<h?(x=(this[F]&(1<<Z)-1)<<h-Z,x|=this[--F]>>(Z+=this.DB-h)):(x=this[F]>>(Z-=h)&u,Z<=0&&(Z+=this.DB,--F)),x>0&&(M=!0),M&&(I+=T(x));return M?I:"0"}function U(){var r=f();return a.ZERO.subTo(this,r),r}function N(){return this.s<0?this.negate():this}function k(r){var h=this.s-r.s;if(h!=0)return h;var u=this.t;if(h=u-r.t,h!=0)return this.s<0?-h:h;for(;--u>=0;)if((h=this[u]-r[u])!=0)return h;return 0}function z(r){var h=1,u;return(u=r>>>16)!=0&&(r=u,h+=16),(u=r>>8)!=0&&(r=u,h+=8),(u=r>>4)!=0&&(r=u,h+=4),(u=r>>2)!=0&&(r=u,h+=2),(u=r>>1)!=0&&(r=u,h+=1),h}function B(){return this.t<=0?0:this.DB*(this.t-1)+z(this[this.t-1]^this.s&this.DM)}function $(r,h){var u;for(u=this.t-1;u>=0;--u)h[u+r]=this[u];for(u=r-1;u>=0;--u)h[u]=0;h.t=this.t+r,h.s=this.s}function Y(r,h){for(var u=r;u<this.t;++u)h[u-r]=this[u];h.t=Math.max(this.t-r,0),h.s=this.s}function tt(r,h){var u=r%this.DB,x=this.DB-u,M=(1<<x)-1,I=Math.floor(r/this.DB),F=this.s<<u&this.DM,Z;for(Z=this.t-1;Z>=0;--Z)h[Z+I+1]=this[Z]>>x|F,F=(this[Z]&M)<<u;for(Z=I-1;Z>=0;--Z)h[Z]=0;h[I]=F,h.t=this.t+I+1,h.s=this.s,h.clamp()}function H(r,h){h.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){h.t=0;return}var x=r%this.DB,M=this.DB-x,I=(1<<x)-1;h[0]=this[u]>>x;for(var F=u+1;F<this.t;++F)h[F-u-1]|=(this[F]&I)<<M,h[F-u]=this[F]>>x;x>0&&(h[this.t-u-1]|=(this.s&I)<<M),h.t=this.t-u,h.clamp()}function j(r,h){for(var u=0,x=0,M=Math.min(r.t,this.t);u<M;)x+=this[u]-r[u],h[u++]=x&this.DM,x>>=this.DB;if(r.t<this.t){for(x-=r.s;u<this.t;)x+=this[u],h[u++]=x&this.DM,x>>=this.DB;x+=this.s}else{for(x+=this.s;u<r.t;)x-=r[u],h[u++]=x&this.DM,x>>=this.DB;x-=r.s}h.s=x<0?-1:0,x<-1?h[u++]=this.DV+x:x>0&&(h[u++]=x),h.t=u,h.clamp()}function X(r,h){var u=this.abs(),x=r.abs(),M=u.t;for(h.t=M+x.t;--M>=0;)h[M]=0;for(M=0;M<x.t;++M)h[M+u.t]=u.am(0,x[M],h,M,0,u.t);h.s=0,h.clamp(),this.s!=r.s&&a.ZERO.subTo(h,h)}function it(r){for(var h=this.abs(),u=r.t=2*h.t;--u>=0;)r[u]=0;for(u=0;u<h.t-1;++u){var x=h.am(u,h[u],r,2*u,0,1);(r[u+h.t]+=h.am(u+1,2*h[u],r,2*u+1,x,h.t-u-1))>=h.DV&&(r[u+h.t]-=h.DV,r[u+h.t+1]=1)}r.t>0&&(r[r.t-1]+=h.am(u,h[u],r,2*u,0,1)),r.s=0,r.clamp()}function gt(r,h,u){var x=r.abs();if(!(x.t<=0)){var M=this.abs();if(M.t<x.t){h?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var I=f(),F=this.s,Z=r.s,J=this.DB-z(x[x.t-1]);J>0?(x.lShiftTo(J,I),M.lShiftTo(J,u)):(x.copyTo(I),M.copyTo(u));var at=I.t,bt=I[at-1];if(bt!=0){var vt=bt*(1<<this.F1)+(at>1?I[at-2]>>this.F2:0),Tt=this.FV/vt,jt=(1<<this.F1)/vt,he=1<<this.F2,ye=u.t,Be=ye-at,Tn=h??f();for(I.dlShiftTo(Be,Tn),u.compareTo(Tn)>=0&&(u[u.t++]=1,u.subTo(Tn,u)),a.ONE.dlShiftTo(at,Tn),Tn.subTo(I,I);I.t<at;)I[I.t++]=0;for(;--Be>=0;){var oi=u[--ye]==bt?this.DM:Math.floor(u[ye]*Tt+(u[ye-1]+he)*jt);if((u[ye]+=I.am(0,oi,u,Be,0,at))<oi)for(I.dlShiftTo(Be,Tn),u.subTo(Tn,u);u[ye]<--oi;)u.subTo(Tn,u)}h!=null&&(u.drShiftTo(at,h),F!=Z&&a.ZERO.subTo(h,h)),u.t=at,u.clamp(),J>0&&u.rShiftTo(J,u),F<0&&a.ZERO.subTo(u,u)}}}function yt(r){var h=f();return this.abs().divRemTo(r,null,h),this.s<0&&h.compareTo(a.ZERO)>0&&r.subTo(h,h),h}function Dt(r){this.m=r}function Lt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Wt(r){return r}function dt(r){r.divRemTo(this.m,null,r)}function pt(r,h,u){r.multiplyTo(h,u),this.reduce(u)}function Ct(r,h){r.squareTo(h),this.reduce(h)}Dt.prototype.convert=Lt,Dt.prototype.revert=Wt,Dt.prototype.reduce=dt,Dt.prototype.mulTo=pt,Dt.prototype.sqrTo=Ct;function Qt(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var h=r&3;return h=h*(2-(r&15)*h)&15,h=h*(2-(r&255)*h)&255,h=h*(2-((r&65535)*h&65535))&65535,h=h*(2-r*h%this.DV)%this.DV,h>0?this.DV-h:-h}function Ft(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function Kt(r){var h=f();return r.abs().dlShiftTo(this.m.t,h),h.divRemTo(this.m,null,h),r.s<0&&h.compareTo(a.ZERO)>0&&this.m.subTo(h,h),h}function Oe(r){var h=f();return r.copyTo(h),this.reduce(h),h}function re(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var h=0;h<this.m.t;++h){var u=r[h]&32767,x=u*this.mpl+((u*this.mph+(r[h]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=h+this.m.t,r[u]+=this.m.am(0,x,r,h,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function fe(r,h){r.squareTo(h),this.reduce(h)}function Me(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Ft.prototype.convert=Kt,Ft.prototype.revert=Oe,Ft.prototype.reduce=re,Ft.prototype.mulTo=Me,Ft.prototype.sqrTo=fe;function de(){return(this.t>0?this[0]&1:this.s)==0}function Ee(r,h){if(r>4294967295||r<1)return a.ONE;var u=f(),x=f(),M=h.convert(this),I=z(r)-1;for(M.copyTo(u);--I>=0;)if(h.sqrTo(u,x),(r&1<<I)>0)h.mulTo(x,M,u);else{var F=u;u=x,x=F}return h.revert(u)}function Fe(r,h){var u;return r<256||h.isEven()?u=new Dt(h):u=new Ft(h),this.exp(r,u)}a.prototype.copyTo=S,a.prototype.fromInt=L,a.prototype.fromString=A,a.prototype.clamp=w,a.prototype.dlShiftTo=$,a.prototype.drShiftTo=Y,a.prototype.lShiftTo=tt,a.prototype.rShiftTo=H,a.prototype.subTo=j,a.prototype.multiplyTo=X,a.prototype.squareTo=it,a.prototype.divRemTo=gt,a.prototype.invDigit=Qt,a.prototype.isEven=de,a.prototype.exp=Ee,a.prototype.toString=D,a.prototype.negate=U,a.prototype.abs=N,a.prototype.compareTo=k,a.prototype.bitLength=B,a.prototype.mod=yt,a.prototype.modPowInt=Fe,a.ZERO=E(0),a.ONE=E(1);function tn(){var r=f();return this.copyTo(r),r}function Pe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Ge(){return this.t==0?this.s:this[0]<<24>>24}function ot(){return this.t==0?this.s:this[0]<<16>>16}function Je(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function Se(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function W(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var h=this.chunkSize(r),u=Math.pow(r,h),x=E(u),M=f(),I=f(),F="";for(this.divRemTo(x,M,I);M.signum()>0;)F=(u+I.intValue()).toString(r).substr(1)+F,M.divRemTo(x,M,I);return I.intValue().toString(r)+F}function R(r,h){this.fromInt(0),h==null&&(h=10);for(var u=this.chunkSize(h),x=Math.pow(h,u),M=!1,I=0,F=0,Z=0;Z<r.length;++Z){var J=C(r,Z);if(J<0){r.charAt(Z)=="-"&&this.signum()==0&&(M=!0);continue}F=h*F+J,++I>=u&&(this.dMultiply(x),this.dAddOffset(F,0),I=0,F=0)}I>0&&(this.dMultiply(Math.pow(h,I)),this.dAddOffset(F,0)),M&&a.ZERO.subTo(this,this)}function lt(r,h,u){if(typeof h=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(a.ONE.shiftLeft(r-1),Gt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(h);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(a.ONE.shiftLeft(r-1),this);else{var x=new Array,M=r&7;x.length=(r>>3)+1,h.nextBytes(x),M>0?x[0]&=(1<<M)-1:x[0]=0,this.fromString(x,256)}}function ht(){var r=this.t,h=new Array;h[0]=this.s;var u=this.DB-r*this.DB%8,x,M=0;if(r-- >0)for(u<this.DB&&(x=this[r]>>u)!=(this.s&this.DM)>>u&&(h[M++]=x|this.s<<this.DB-u);r>=0;)u<8?(x=(this[r]&(1<<u)-1)<<8-u,x|=this[--r]>>(u+=this.DB-8)):(x=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(x&128)!=0&&(x|=-256),M==0&&(this.s&128)!=(x&128)&&++M,(M>0||x!=this.s)&&(h[M++]=x);return h}function mt(r){return this.compareTo(r)==0}function At(r){return this.compareTo(r)<0?this:r}function Nt(r){return this.compareTo(r)>0?this:r}function xt(r,h,u){var x,M,I=Math.min(r.t,this.t);for(x=0;x<I;++x)u[x]=h(this[x],r[x]);if(r.t<this.t){for(M=r.s&this.DM,x=I;x<this.t;++x)u[x]=h(this[x],M);u.t=this.t}else{for(M=this.s&this.DM,x=I;x<r.t;++x)u[x]=h(M,r[x]);u.t=r.t}u.s=h(this.s,r.s),u.clamp()}function Mt(r,h){return r&h}function Ot(r){var h=f();return this.bitwiseTo(r,Mt,h),h}function Gt(r,h){return r|h}function Ut(r){var h=f();return this.bitwiseTo(r,Gt,h),h}function q(r,h){return r^h}function Zt(r){var h=f();return this.bitwiseTo(r,q,h),h}function te(r,h){return r&~h}function se(r){var h=f();return this.bitwiseTo(r,te,h),h}function rt(){for(var r=f(),h=0;h<this.t;++h)r[h]=this.DM&~this[h];return r.t=this.t,r.s=~this.s,r}function Rt(r){var h=f();return r<0?this.rShiftTo(-r,h):this.lShiftTo(r,h),h}function _t(r){var h=f();return r<0?this.lShiftTo(-r,h):this.rShiftTo(r,h),h}function Pt(r){if(r==0)return-1;var h=0;return(r&65535)==0&&(r>>=16,h+=16),(r&255)==0&&(r>>=8,h+=8),(r&15)==0&&(r>>=4,h+=4),(r&3)==0&&(r>>=2,h+=2),(r&1)==0&&++h,h}function kt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Pt(this[r]);return this.s<0?this.t*this.DB:-1}function St(r){for(var h=0;r!=0;)r&=r-1,++h;return h}function Yt(){for(var r=0,h=this.s&this.DM,u=0;u<this.t;++u)r+=St(this[u]^h);return r}function Xt(r){var h=Math.floor(r/this.DB);return h>=this.t?this.s!=0:(this[h]&1<<r%this.DB)!=0}function Ce(r,h){var u=a.ONE.shiftLeft(r);return this.bitwiseTo(u,h,u),u}function me(r){return this.changeBit(r,Gt)}function dn(r){return this.changeBit(r,te)}function En(r){return this.changeBit(r,q)}function Ds(r,h){for(var u=0,x=0,M=Math.min(r.t,this.t);u<M;)x+=this[u]+r[u],h[u++]=x&this.DM,x>>=this.DB;if(r.t<this.t){for(x+=r.s;u<this.t;)x+=this[u],h[u++]=x&this.DM,x>>=this.DB;x+=this.s}else{for(x+=this.s;u<r.t;)x+=r[u],h[u++]=x&this.DM,x>>=this.DB;x+=r.s}h.s=x<0?-1:0,x>0?h[u++]=x:x<-1&&(h[u++]=this.DV+x),h.t=u,h.clamp()}function Lr(r){var h=f();return this.addTo(r,h),h}function Li(r){var h=f();return this.subTo(r,h),h}function Ni(r){var h=f();return this.multiplyTo(r,h),h}function Yn(){var r=f();return this.squareTo(r),r}function Os(r){var h=f();return this.divRemTo(r,h,null),h}function Fs(r){var h=f();return this.divRemTo(r,null,h),h}function Ie(r){var h=f(),u=f();return this.divRemTo(r,h,u),new Array(h,u)}function Di(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function as(r,h){if(r!=0){for(;this.t<=h;)this[this.t++]=0;for(this[h]+=r;this[h]>=this.DV;)this[h]-=this.DV,++h>=this.t&&(this[this.t++]=0),++this[h]}}function ri(){}function xi(r){return r}function ls(r,h,u){r.multiplyTo(h,u)}function O(r,h){r.squareTo(h)}ri.prototype.convert=xi,ri.prototype.revert=xi,ri.prototype.mulTo=ls,ri.prototype.sqrTo=O;function G(r){return this.exp(r,new ri)}function ct(r,h,u){var x=Math.min(this.t+r.t,h);for(u.s=0,u.t=x;x>0;)u[--x]=0;var M;for(M=u.t-this.t;x<M;++x)u[x+this.t]=this.am(0,r[x],u,x,0,this.t);for(M=Math.min(r.t,h);x<M;++x)this.am(0,r[x],u,x,0,h-x);u.clamp()}function ut(r,h,u){--h;var x=u.t=this.t+r.t-h;for(u.s=0;--x>=0;)u[x]=0;for(x=Math.max(h-this.t,0);x<r.t;++x)u[this.t+x-h]=this.am(h-x,r[x],u,0,0,this.t+x-h);u.clamp(),u.drShiftTo(1,u)}function Q(r){this.r2=f(),this.q3=f(),a.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function ft(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var h=f();return r.copyTo(h),this.reduce(h),h}function Ht(r){return r}function ce(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function P(r,h){r.squareTo(h),this.reduce(h)}function V(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Q.prototype.convert=ft,Q.prototype.revert=Ht,Q.prototype.reduce=ce,Q.prototype.mulTo=V,Q.prototype.sqrTo=P;function et(r,h){var u=r.bitLength(),x,M=E(1),I;if(u<=0)return M;u<18?x=1:u<48?x=3:u<144?x=4:u<768?x=5:x=6,u<8?I=new Dt(h):h.isEven()?I=new Q(h):I=new Ft(h);var F=new Array,Z=3,J=x-1,at=(1<<x)-1;if(F[1]=I.convert(this),x>1){var bt=f();for(I.sqrTo(F[1],bt);Z<=at;)F[Z]=f(),I.mulTo(bt,F[Z-2],F[Z]),Z+=2}var vt=r.t-1,Tt,jt=!0,he=f(),ye;for(u=z(r[vt])-1;vt>=0;){for(u>=J?Tt=r[vt]>>u-J&at:(Tt=(r[vt]&(1<<u+1)-1)<<J-u,vt>0&&(Tt|=r[vt-1]>>this.DB+u-J)),Z=x;(Tt&1)==0;)Tt>>=1,--Z;if((u-=Z)<0&&(u+=this.DB,--vt),jt)F[Tt].copyTo(M),jt=!1;else{for(;Z>1;)I.sqrTo(M,he),I.sqrTo(he,M),Z-=2;Z>0?I.sqrTo(M,he):(ye=M,M=he,he=ye),I.mulTo(he,F[Tt],M)}for(;vt>=0&&(r[vt]&1<<u)==0;)I.sqrTo(M,he),ye=M,M=he,he=ye,--u<0&&(u=this.DB-1,--vt)}return I.revert(M)}function K(r){var h=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(h.compareTo(u)<0){var x=h;h=u,u=x}var M=h.getLowestSetBit(),I=u.getLowestSetBit();if(I<0)return h;for(M<I&&(I=M),I>0&&(h.rShiftTo(I,h),u.rShiftTo(I,u));h.signum()>0;)(M=h.getLowestSetBit())>0&&h.rShiftTo(M,h),(M=u.getLowestSetBit())>0&&u.rShiftTo(M,u),h.compareTo(u)>=0?(h.subTo(u,h),h.rShiftTo(1,h)):(u.subTo(h,u),u.rShiftTo(1,u));return I>0&&u.lShiftTo(I,u),u}function st(r){if(r<=0)return 0;var h=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(h==0)u=this[0]%r;else for(var x=this.t-1;x>=0;--x)u=(h*u+this[x])%r;return u}function wt(r){var h=r.isEven();if(this.isEven()&&h||r.signum()==0)return a.ZERO;for(var u=r.clone(),x=this.clone(),M=E(1),I=E(0),F=E(0),Z=E(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),h?((!M.isEven()||!I.isEven())&&(M.addTo(this,M),I.subTo(r,I)),M.rShiftTo(1,M)):I.isEven()||I.subTo(r,I),I.rShiftTo(1,I);for(;x.isEven();)x.rShiftTo(1,x),h?((!F.isEven()||!Z.isEven())&&(F.addTo(this,F),Z.subTo(r,Z)),F.rShiftTo(1,F)):Z.isEven()||Z.subTo(r,Z),Z.rShiftTo(1,Z);u.compareTo(x)>=0?(u.subTo(x,u),h&&M.subTo(F,M),I.subTo(Z,I)):(x.subTo(u,x),h&&F.subTo(M,F),Z.subTo(I,Z))}if(x.compareTo(a.ONE)!=0)return a.ZERO;if(Z.compareTo(r)>=0)return Z.subtract(r);if(Z.signum()<0)Z.addTo(r,Z);else return Z;return Z.signum()<0?Z.add(r):Z}var Et=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],It=(1<<26)/Et[Et.length-1];function zt(r){var h,u=this.abs();if(u.t==1&&u[0]<=Et[Et.length-1]){for(h=0;h<Et.length;++h)if(u[0]==Et[h])return!0;return!1}if(u.isEven())return!1;for(h=1;h<Et.length;){for(var x=Et[h],M=h+1;M<Et.length&&x<It;)x*=Et[M++];for(x=u.modInt(x);h<M;)if(x%Et[h++]==0)return!1}return u.millerRabin(r)}function $t(r){var h=this.subtract(a.ONE),u=h.getLowestSetBit();if(u<=0)return!1;var x=h.shiftRight(u);r=r+1>>1,r>Et.length&&(r=Et.length);for(var M=f(),I=0;I<r;++I){M.fromInt(Et[Math.floor(Math.random()*Et.length)]);var F=M.modPow(x,this);if(F.compareTo(a.ONE)!=0&&F.compareTo(h)!=0){for(var Z=1;Z++<u&&F.compareTo(h)!=0;)if(F=F.modPowInt(2,this),F.compareTo(a.ONE)==0)return!1;if(F.compareTo(h)!=0)return!1}}return!0}a.prototype.chunkSize=Je,a.prototype.toRadix=W,a.prototype.fromRadix=R,a.prototype.fromNumber=lt,a.prototype.bitwiseTo=xt,a.prototype.changeBit=Ce,a.prototype.addTo=Ds,a.prototype.dMultiply=Di,a.prototype.dAddOffset=as,a.prototype.multiplyLowerTo=ct,a.prototype.multiplyUpperTo=ut,a.prototype.modInt=st,a.prototype.millerRabin=$t,a.prototype.clone=tn,a.prototype.intValue=Pe,a.prototype.byteValue=Ge,a.prototype.shortValue=ot,a.prototype.signum=Se,a.prototype.toByteArray=ht,a.prototype.equals=mt,a.prototype.min=At,a.prototype.max=Nt,a.prototype.and=Ot,a.prototype.or=Ut,a.prototype.xor=Zt,a.prototype.andNot=se,a.prototype.not=rt,a.prototype.shiftLeft=Rt,a.prototype.shiftRight=_t,a.prototype.getLowestSetBit=kt,a.prototype.bitCount=Yt,a.prototype.testBit=Xt,a.prototype.setBit=me,a.prototype.clearBit=dn,a.prototype.flipBit=En,a.prototype.add=Lr,a.prototype.subtract=Li,a.prototype.multiply=Ni,a.prototype.divide=Os,a.prototype.remainder=Fs,a.prototype.divideAndRemainder=Ie,a.prototype.modPow=et,a.prototype.modInverse=wt,a.prototype.pow=G,a.prototype.gcd=K,a.prototype.isProbablePrime=zt,a.prototype.square=Yn;var Bt=a;Bt.prototype.IsNegative=function(){return this.compareTo(Bt.ZERO)==-1},Bt.op_Equality=function(r,h){return r.compareTo(h)==0},Bt.op_Inequality=function(r,h){return r.compareTo(h)!=0},Bt.op_GreaterThan=function(r,h){return r.compareTo(h)>0},Bt.op_LessThan=function(r,h){return r.compareTo(h)<0},Bt.op_Addition=function(r,h){return new Bt(r,void 0,void 0).add(new Bt(h,void 0,void 0))},Bt.op_Subtraction=function(r,h){return new Bt(r,void 0,void 0).subtract(new Bt(h,void 0,void 0))},Bt.Int128Mul=function(r,h){return new Bt(r,void 0,void 0).multiply(new Bt(h,void 0,void 0))},Bt.op_Division=function(r,h){return r.divide(h)},Bt.prototype.ToDouble=function(){return parseFloat(this.toString())};var xe=function(r,h){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in h.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=h.prototype[u]);for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}else{for(var x=Object.getOwnPropertyNames(h.prototype),M=0;M<x.length;M++)typeof Object.getOwnPropertyDescriptor(r.prototype,x[M])>"u"&&Object.defineProperty(r.prototype,x[M],Object.getOwnPropertyDescriptor(h.prototype,x[M]));for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,h){this.X=r,this.Y=h},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,h=this.m_Parent;h!==null;)r=!r,h=h.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var h=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=h},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,h=this.m_AllPolys.length;r<h;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},xe(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,h){return Math.max(r,h)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,h=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,h===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(h===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var x=r[0];typeof x.Z>"u"&&(x.Z=0),this.X=x.X,this.Y=x.Y,this.Z=x.Z}else this.X=0,this.Y=0,this.Z=0;else if(h===2)this.X=r[0],this.Y=r[1];else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var x=r[0];this.X=x.X,this.Y=x.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,h){return r.X===h.X&&r.Y===h.Y},n.IntPoint.op_Inequality=function(r,h){return r.X!==h.X||r.Y!==h.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,h,u){this.X=r,this.Y=h,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,h=r.length;if(h===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(h===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,h,u,x){this.left=r,this.top=h,this.right=u,this.bottom=x},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,h){var u=h.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,h){var u=h;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==h);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,h,u,x){return x?r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&Bt.op_Equality(Bt.Int128Mul(r.X-h.X,u.Y-h.Y),Bt.Int128Mul(u.X-h.X,r.Y-h.Y)):r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&(r.X-h.X)*(u.Y-h.Y)===(u.X-h.X)*(r.Y-h.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,h,u){for(var x=h;;){if(this.PointOnLineSegment(r,x.Pt,x.Next.Pt,u))return!0;if(x=x.Next,x===h)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,h=r.length,u,x,M,I,F,Z,J;return h===3?(u=r[0],x=r[1],J=r[2],J?Bt.op_Equality(Bt.Int128Mul(u.Delta.Y,x.Delta.X),Bt.Int128Mul(u.Delta.X,x.Delta.Y)):n.Cast_Int64(u.Delta.Y*x.Delta.X)===n.Cast_Int64(u.Delta.X*x.Delta.Y)):h===4?(M=r[0],I=r[1],F=r[2],J=r[3],J?Bt.op_Equality(Bt.Int128Mul(M.Y-I.Y,I.X-F.X),Bt.Int128Mul(M.X-I.X,I.Y-F.Y)):n.Cast_Int64((M.Y-I.Y)*(I.X-F.X))-n.Cast_Int64((M.X-I.X)*(I.Y-F.Y))===0):(M=r[0],I=r[1],F=r[2],Z=r[3],J=r[4],J?Bt.op_Equality(Bt.Int128Mul(M.Y-I.Y,F.X-Z.X),Bt.Int128Mul(M.X-I.X,F.Y-Z.Y)):n.Cast_Int64((M.Y-I.Y)*(F.X-Z.X))-n.Cast_Int64((M.X-I.X)*(F.Y-Z.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,h,u){return u?Bt.op_Equality(Bt.Int128Mul(r.Delta.Y,h.Delta.X),Bt.Int128Mul(r.Delta.X,h.Delta.Y)):n.Cast_Int64(r.Delta.Y*h.Delta.X)===n.Cast_Int64(r.Delta.X*h.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,h,u,x){return x?Bt.op_Equality(Bt.Int128Mul(r.Y-h.Y,h.X-u.X),Bt.Int128Mul(r.X-h.X,h.Y-u.Y)):n.Cast_Int64((r.Y-h.Y)*(h.X-u.X))-n.Cast_Int64((r.X-h.X)*(h.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,h,u,x,M){return M?Bt.op_Equality(Bt.Int128Mul(r.Y-h.Y,u.X-x.X),Bt.Int128Mul(r.X-h.X,u.Y-x.Y)):n.Cast_Int64((r.Y-h.Y)*(u.X-x.X))-n.Cast_Int64((r.X-h.X)*(u.Y-x.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,h=this.m_edges.length;r<h;++r){for(var u=0,x=this.m_edges[r].length;u<x;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,h){h.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(h.Value=!0,this.RangeTest(r,h))},n.ClipperBase.prototype.InitEdge=function(r,h,u,x){r.Next=h,r.Prev=u,r.Curr.X=x.X,r.Curr.Y=x.Y,n.use_xyz&&(r.Curr.Z=x.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,h){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=h},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var h;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(h=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){h.Prev.Bot.X<r.Bot.X&&(r=h);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,h){var u,x=r,M;if(x.OutIdx===n.ClipperBase.Skip){if(r=x,h){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==x&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==x&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===x)h?x=r.Next:x=r.Prev;else{h?r=x.Next:r=x.Prev;var I=new n.LocalMinima;I.Next=null,I.Y=r.Bot.Y,I.LeftBound=null,I.RightBound=r,r.WindDelta=0,x=this.ProcessBound(r,h),this.InsertLocalMinima(I)}return x}if(r.Dx===n.ClipperBase.horizontal&&(h?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,h){for(;x.Top.Y===x.Next.Bot.Y&&x.Next.OutIdx!==n.ClipperBase.Skip;)x=x.Next;if(x.Dx===n.ClipperBase.horizontal&&x.Next.OutIdx!==n.ClipperBase.Skip){for(M=x;M.Prev.Dx===n.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>x.Next.Top.X&&(x=M.Prev)}for(;r!==x;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),x=x.Next}else{for(;x.Top.Y===x.Prev.Bot.Y&&x.Prev.OutIdx!==n.ClipperBase.Skip;)x=x.Prev;if(x.Dx===n.ClipperBase.horizontal&&x.Prev.OutIdx!==n.ClipperBase.Skip){for(M=x;M.Next.Dx===n.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===x.Prev.Top.X||M.Next.Top.X>x.Prev.Top.X)&&(x=M.Next)}for(;r!==x;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),x=x.Prev}return x},n.ClipperBase.prototype.AddPath=function(r,h,u){n.use_lines?!u&&h===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var x=r.length-1;if(u)for(;x>0&&n.IntPoint.op_Equality(r[x],r[0]);)--x;for(;x>0&&n.IntPoint.op_Equality(r[x],r[x-1]);)--x;if(u&&x<2||!u&&x<1)return!1;for(var M=new Array,I=0;I<=x;I++)M.push(new n.TEdge);var F=!0;M[1].Curr.X=r[1].X,M[1].Curr.Y=r[1].Y,n.use_xyz&&(M[1].Curr.Z=r[1].Z);var Z={Value:this.m_UseFullRange};this.RangeTest(r[0],Z),this.m_UseFullRange=Z.Value,Z.Value=this.m_UseFullRange,this.RangeTest(r[x],Z),this.m_UseFullRange=Z.Value,this.InitEdge(M[0],M[1],M[x],r[0]),this.InitEdge(M[x],M[0],M[x-1],r[x]);for(var I=x-1;I>=1;--I)Z.Value=this.m_UseFullRange,this.RangeTest(r[I],Z),this.m_UseFullRange=Z.Value,this.InitEdge(M[I],M[I+1],M[I-1],r[I]);for(var J=M[0],at=J,bt=J;;){if(at.Curr===at.Next.Curr&&(u||at.Next!==J)){if(at===at.Next)break;at===J&&(J=at.Next),at=this.RemoveEdge(at),bt=at;continue}if(at.Prev===at.Next)break;if(u&&n.ClipperBase.SlopesEqual4(at.Prev.Curr,at.Curr,at.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(at.Prev.Curr,at.Curr,at.Next.Curr))){at===J&&(J=at.Next),at=this.RemoveEdge(at),at=at.Prev,bt=at;continue}if(at=at.Next,at===bt||!u&&at.Next===J)break}if(!u&&at===at.Next||u&&at.Prev===at.Next)return!1;u||(this.m_HasOpenPaths=!0,J.Prev.OutIdx=n.ClipperBase.Skip),at=J;do this.InitEdge2(at,h),at=at.Next,F&&at.Curr.Y!==J.Curr.Y&&(F=!1);while(at!==J);if(F){if(u)return!1;at.Prev.OutIdx=n.ClipperBase.Skip;var vt=new n.LocalMinima;for(vt.Next=null,vt.Y=at.Bot.Y,vt.LeftBound=null,vt.RightBound=at,vt.RightBound.Side=n.EdgeSide.esRight,vt.RightBound.WindDelta=0;at.Bot.X!==at.Prev.Top.X&&this.ReverseHorizontal(at),at.Next.OutIdx!==n.ClipperBase.Skip;)at.NextInLML=at.Next,at=at.Next;return this.InsertLocalMinima(vt),this.m_edges.push(M),!0}this.m_edges.push(M);var Tt,jt=null;for(n.IntPoint.op_Equality(at.Prev.Bot,at.Prev.Top)&&(at=at.Next);at=this.FindNextLocMin(at),at!==jt;){jt===null&&(jt=at);var vt=new n.LocalMinima;vt.Next=null,vt.Y=at.Bot.Y,at.Dx<at.Prev.Dx?(vt.LeftBound=at.Prev,vt.RightBound=at,Tt=!1):(vt.LeftBound=at,vt.RightBound=at.Prev,Tt=!0),vt.LeftBound.Side=n.EdgeSide.esLeft,vt.RightBound.Side=n.EdgeSide.esRight,u?vt.LeftBound.Next===vt.RightBound?vt.LeftBound.WindDelta=-1:vt.LeftBound.WindDelta=1:vt.LeftBound.WindDelta=0,vt.RightBound.WindDelta=-vt.LeftBound.WindDelta,at=this.ProcessBound(vt.LeftBound,Tt),at.OutIdx===n.ClipperBase.Skip&&(at=this.ProcessBound(at,Tt));var he=this.ProcessBound(vt.RightBound,!Tt);he.OutIdx===n.ClipperBase.Skip&&(he=this.ProcessBound(he,!Tt)),vt.LeftBound.OutIdx===n.ClipperBase.Skip?vt.LeftBound=null:vt.RightBound.OutIdx===n.ClipperBase.Skip&&(vt.RightBound=null),this.InsertLocalMinima(vt),Tt||(at=he)}return!0},n.ClipperBase.prototype.AddPaths=function(r,h,u){for(var x=!1,M=0,I=r.length;M<I;++M)this.AddPath(r[M],h,u)&&(x=!0);return x},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,h,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(u,h)?!1:r.X!==u.X?h.X>r.X==h.X<u.X:h.Y>r.Y==h.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var h=r.Next;return r.Prev=null,h},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var h=this.m_MinimaList;h.Next!==null&&r.Y<h.Next.Y;)h=h.Next;r.Next=h.Next,h.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,h){return h.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var h=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=h,n.use_xyz&&(h=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=h)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var h=r.LeftBound;h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),h=r.RightBound,h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var h=new n.Scanbeam;h.Y=r,h.Next=this.m_Scanbeam,this.m_Scanbeam=h}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var x=new n.Scanbeam;x.Y=r,x.Next=u.Next,u.Next=x}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var h=this.m_PolyOuts[r];h.Pts=null,h=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var h=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,h!==null?h.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=h,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,h){if(!(r.NextInAEL===r.PrevInAEL||h.NextInAEL===h.PrevInAEL)){if(r.NextInAEL===h){var u=h.NextInAEL;u!==null&&(u.PrevInAEL=r);var x=r.PrevInAEL;x!==null&&(x.NextInAEL=h),h.PrevInAEL=x,h.NextInAEL=r,r.PrevInAEL=h,r.NextInAEL=u}else if(h.NextInAEL===r){var M=r.NextInAEL;M!==null&&(M.PrevInAEL=h);var I=h.PrevInAEL;I!==null&&(I.NextInAEL=r),r.PrevInAEL=I,r.NextInAEL=h,h.PrevInAEL=r,h.NextInAEL=M}else{var F=r.NextInAEL,Z=r.PrevInAEL;r.NextInAEL=h.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=h.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),h.NextInAEL=F,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=h),h.PrevInAEL=Z,h.PrevInAEL!==null&&(h.PrevInAEL.NextInAEL=h)}r.PrevInAEL===null?this.m_ActiveEdges=r:h.PrevInAEL===null&&(this.m_ActiveEdges=h)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var h=r.PrevInAEL,u=r.NextInAEL;h===null&&u===null&&r!==this.m_ActiveEdges||(h!==null?h.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=h),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var h=new n.Maxima;if(h.X=r,this.m_Maxima===null)this.m_Maxima=h,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)h.Next=this.m_Maxima,h.Prev=null,this.m_Maxima=h;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;h.Next=u.Next,h.Prev=u,u.Next!==null&&(u.Next.Prev=h),u.Next=h}},n.Clipper.prototype.Execute=function(){var r=arguments,h=r.length,u=r[1]instanceof n.PolyTree;if(h===4&&!u){var x=r[0],M=r[1],I=r[2],F=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(M),this.m_SubjFillType=I,this.m_ClipFillType=F,this.m_ClipType=x,this.m_UsingPolyTree=!1;try{var Z=this.ExecuteInternal();Z&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return Z}else if(h===4&&u){var x=r[0],J=r[1],I=r[2],F=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=I,this.m_ClipFillType=F,this.m_ClipType=x,this.m_UsingPolyTree=!0;try{var Z=this.ExecuteInternal();Z&&this.BuildResult2(J)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return Z}else if(h===2&&!u){var x=r[0],M=r[1];return this.Execute(x,M,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(h===2&&u){var x=r[0],J=r[1];return this.Execute(x,J,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var h=r.FirstLeft;h!==null&&(h.IsHole===r.IsHole||h.Pts===null);)h=h.FirstLeft;r.FirstLeft=h}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},h={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(h)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(h.v))return!1;this.ProcessEdgesAtTopOfScanbeam(h.v),r.v=h.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,x,M;for(x=0,M=this.m_PolyOuts.length;x<M;x++)u=this.m_PolyOuts[x],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),x=0,M=this.m_PolyOuts.length;x<M;x++)u=this.m_PolyOuts[x],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,h=this.m_PolyOuts.length;r<h;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,h,u){var x=new n.Join;x.OutPt1=r,x.OutPt2=h,x.OffPt.X=u.X,x.OffPt.Y=u.Y,n.use_xyz&&(x.OffPt.Z=u.Z),this.m_Joins.push(x)},n.Clipper.prototype.AddGhostJoin=function(r,h){var u=new n.Join;u.OutPt1=r,u.OffPt.X=h.X,u.OffPt.Y=h.Y,n.use_xyz&&(u.OffPt.Z=h.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,h,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(h.Bot,h.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var h={},u,x;this.PopLocalMinima(r,h);){u=h.v.LeftBound,x=h.v.RightBound;var M=null;if(u===null?(this.InsertEdgeIntoAEL(x,null),this.SetWindingCount(x),this.IsContributing(x)&&(M=this.AddOutPt(x,x.Bot))):x===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(M=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(x,u),this.SetWindingCount(u),x.WindCnt=u.WindCnt,x.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(M=this.AddLocalMinPoly(u,x,u.Bot)),this.InsertScanbeam(u.Top.Y)),x!==null&&(n.ClipperBase.IsHorizontal(x)?(x.NextInLML!==null&&this.InsertScanbeam(x.NextInLML.Top.Y),this.AddEdgeToSEL(x)):this.InsertScanbeam(x.Top.Y)),!(u===null||x===null)){if(M!==null&&n.ClipperBase.IsHorizontal(x)&&this.m_GhostJoins.length>0&&x.WindDelta!==0)for(var I=0,F=this.m_GhostJoins.length;I<F;I++){var Z=this.m_GhostJoins[I];this.HorzSegmentsOverlap(Z.OutPt1.Pt.X,Z.OffPt.X,x.Bot.X,x.Top.X)&&this.AddJoin(Z.OutPt1,M,Z.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var J=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(M,J,u.Top)}if(u.NextInAEL!==x){if(x.OutIdx>=0&&x.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(x.PrevInAEL.Curr,x.PrevInAEL.Top,x.Curr,x.Top,this.m_UseFullRange)&&x.WindDelta!==0&&x.PrevInAEL.WindDelta!==0){var J=this.AddOutPt(x.PrevInAEL,x.Bot);this.AddJoin(M,J,x.Top)}var at=u.NextInAEL;if(at!==null)for(;at!==x;)this.IntersectEdges(x,at,u.Curr),at=at.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,h){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(h===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(h===null&&(h=this.m_ActiveEdges);h.NextInAEL!==null&&!this.E2InsertsBeforeE1(h.NextInAEL,r);)h=h.NextInAEL;r.NextInAEL=h.NextInAEL,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=r),r.PrevInAEL=h,h.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,h){return h.Curr.X===r.Curr.X?h.Top.Y>r.Top.Y?h.Top.X<n.Clipper.TopX(r,h.Top.Y):r.Top.X>n.Clipper.TopX(h,r.Top.Y):h.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var h,u;switch(r.PolyTyp===n.PolyType.ptSubject?(h=this.m_SubjFillType,u=this.m_ClipFillType):(h=this.m_ClipFillType,u=this.m_SubjFillType),h){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var h=r.PrevInAEL;h!==null&&(h.PolyTyp!==r.PolyTyp||h.WindDelta===0);)h=h.PrevInAEL;if(h===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,h=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var x=!0,M=h.PrevInAEL;M!==null;)M.PolyTyp===h.PolyTyp&&M.WindDelta!==0&&(x=!x),M=M.PrevInAEL;r.WindCnt=x?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=h.WindCnt2,h=h.NextInAEL}else h.WindCnt*h.WindDelta<0?Math.abs(h.WindCnt)>1?h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=h.WindCnt<0?h.WindCnt-1:h.WindCnt+1:h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;h!==r;)h.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),h=h.NextInAEL;else for(;h!==r;)r.WindCnt2+=h.WindDelta,h=h.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var h=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),h.NextInSEL=null,h.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,h){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(h.NextInSEL===null&&h.PrevInSEL===null)){if(r.NextInSEL===h){var u=h.NextInSEL;u!==null&&(u.PrevInSEL=r);var x=r.PrevInSEL;x!==null&&(x.NextInSEL=h),h.PrevInSEL=x,h.NextInSEL=r,r.PrevInSEL=h,r.NextInSEL=u}else if(h.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=h);var x=h.PrevInSEL;x!==null&&(x.NextInSEL=r),r.PrevInSEL=x,r.NextInSEL=h,h.PrevInSEL=r,h.NextInSEL=u}else{var u=r.NextInSEL,x=r.PrevInSEL;r.NextInSEL=h.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=h.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),h.NextInSEL=u,h.NextInSEL!==null&&(h.NextInSEL.PrevInSEL=h),h.PrevInSEL=x,h.PrevInSEL!==null&&(h.PrevInSEL.NextInSEL=h)}r.PrevInSEL===null?this.m_SortedEdges=r:h.PrevInSEL===null&&(this.m_SortedEdges=h)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,h,u){this.AddOutPt(r,u),h.WindDelta===0&&this.AddOutPt(h,u),r.OutIdx===h.OutIdx?(r.OutIdx=-1,h.OutIdx=-1):r.OutIdx<h.OutIdx?this.AppendPolygon(r,h):this.AppendPolygon(h,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,h,u){var x,M,I;if(n.ClipperBase.IsHorizontal(h)||r.Dx>h.Dx?(x=this.AddOutPt(r,u),h.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,h.Side=n.EdgeSide.esRight,M=r,M.PrevInAEL===h?I=h.PrevInAEL:I=M.PrevInAEL):(x=this.AddOutPt(h,u),r.OutIdx=h.OutIdx,r.Side=n.EdgeSide.esRight,h.Side=n.EdgeSide.esLeft,M=h,M.PrevInAEL===r?I=r.PrevInAEL:I=M.PrevInAEL),I!==null&&I.OutIdx>=0&&I.Top.Y<u.Y&&M.Top.Y<u.Y){var F=n.Clipper.TopX(I,u.Y),Z=n.Clipper.TopX(M,u.Y);if(F===Z&&M.WindDelta!==0&&I.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(F,u.Y),I.Top,new n.IntPoint2(Z,u.Y),M.Top,this.m_UseFullRange)){var J=this.AddOutPt(I,u);this.AddJoin(x,J,M.Top)}}return x},n.Clipper.prototype.AddOutPt=function(r,h){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var x=new n.OutPt;return u.Pts=x,x.Idx=u.Idx,x.Pt.X=h.X,x.Pt.Y=h.Y,n.use_xyz&&(x.Pt.Z=h.Z),x.Next=x,x.Prev=x,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,x}else{var u=this.m_PolyOuts[r.OutIdx],M=u.Pts,I=r.Side===n.EdgeSide.esLeft;if(I&&n.IntPoint.op_Equality(h,M.Pt))return M;if(!I&&n.IntPoint.op_Equality(h,M.Prev.Pt))return M.Prev;var x=new n.OutPt;return x.Idx=u.Idx,x.Pt.X=h.X,x.Pt.Y=h.Y,n.use_xyz&&(x.Pt.Z=h.Z),x.Next=M,x.Prev=M.Prev,x.Prev.Next=x,M.Prev=x,I&&(u.Pts=x),x}},n.Clipper.prototype.GetLastOutPt=function(r){var h=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?h.Pts:h.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,h){var u=new n.IntPoint1(r.Value);r.Value.X=h.Value.X,r.Value.Y=h.Value.Y,n.use_xyz&&(r.Value.Z=h.Value.Z),h.Value.X=u.X,h.Value.Y=u.Y,n.use_xyz&&(h.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,h,u,x){var M;return r>h&&(M=r,r=h,h=M),u>x&&(M=u,u=x,x=M),r<x&&u<h},n.Clipper.prototype.SetHoleState=function(r,h){for(var u=r.PrevInAEL,x=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(x===null?x=u:x.OutIdx===u.OutIdx&&(x=null)),u=u.PrevInAEL;x===null?(h.FirstLeft=null,h.IsHole=!1):(h.FirstLeft=this.m_PolyOuts[x.OutIdx],h.IsHole=!h.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,h){return r.Y===h.Y?n.ClipperBase.horizontal:(h.X-r.X)/(h.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,h){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var x=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var M=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=h.Prev;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Prev;var I=Math.abs(this.GetDx(h.Pt,u.Pt));for(u=h.Next;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Next;var F=Math.abs(this.GetDx(h.Pt,u.Pt));return Math.max(x,M)===Math.max(I,F)&&Math.min(x,M)===Math.min(I,F)?this.Area(r)>0:x>=I&&x>=F||M>=I&&M>=F},n.Clipper.prototype.GetBottomPt=function(r){for(var h=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,h=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(h=null,r=u):u.Next!==r&&u.Prev!==r&&(h=u)),u=u.Next;if(h!==null)for(;h!==u;)for(this.FirstIsBottomPt(u,h)||(r=h),h=h.Next;n.IntPoint.op_Inequality(h.Pt,r.Pt);)h=h.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,h){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),h.BottomPt===null&&(h.BottomPt=this.GetBottomPt(h.Pts));var u=r.BottomPt,x=h.BottomPt;return u.Pt.Y>x.Pt.Y?r:u.Pt.Y<x.Pt.Y?h:u.Pt.X<x.Pt.X?r:u.Pt.X>x.Pt.X||u.Next===u?h:x.Next===x||this.FirstIsBottomPt(u,x)?r:h},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,h){do if(r=r.FirstLeft,r===h)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var h=this.m_PolyOuts[r];h!==this.m_PolyOuts[h.Idx];)h=this.m_PolyOuts[h.Idx];return h},n.Clipper.prototype.AppendPolygon=function(r,h){var u=this.m_PolyOuts[r.OutIdx],x=this.m_PolyOuts[h.OutIdx],M;this.OutRec1RightOfOutRec2(u,x)?M=x:this.OutRec1RightOfOutRec2(x,u)?M=u:M=this.GetLowermostRec(u,x);var I=u.Pts,F=I.Prev,Z=x.Pts,J=Z.Prev;r.Side===n.EdgeSide.esLeft?h.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(Z),Z.Next=I,I.Prev=Z,F.Next=J,J.Prev=F,u.Pts=J):(J.Next=I,I.Prev=J,Z.Prev=F,F.Next=Z,u.Pts=Z):h.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(Z),F.Next=J,J.Prev=F,Z.Next=I,I.Prev=Z):(F.Next=Z,Z.Prev=F,I.Prev=J,J.Next=I),u.BottomPt=null,M===x&&(x.FirstLeft!==u&&(u.FirstLeft=x.FirstLeft),u.IsHole=x.IsHole),x.Pts=null,x.BottomPt=null,x.FirstLeft=u;var at=r.OutIdx,bt=h.OutIdx;r.OutIdx=-1,h.OutIdx=-1;for(var vt=this.m_ActiveEdges;vt!==null;){if(vt.OutIdx===bt){vt.OutIdx=at,vt.Side=r.Side;break}vt=vt.NextInAEL}x.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var h,u;h=r;do u=h.Next,h.Next=h.Prev,h.Prev=u,h=u;while(h!==r)}},n.Clipper.SwapSides=function(r,h){var u=r.Side;r.Side=h.Side,h.Side=u},n.Clipper.SwapPolyIndexes=function(r,h){var u=r.OutIdx;r.OutIdx=h.OutIdx,h.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,h,u){var x=r.OutIdx>=0,M=h.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,h),n.use_lines&&(r.WindDelta===0||h.WindDelta===0)){if(r.WindDelta===0&&h.WindDelta===0)return;r.PolyTyp===h.PolyTyp&&r.WindDelta!==h.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?M&&(this.AddOutPt(r,u),x&&(r.OutIdx=-1)):x&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)):r.PolyTyp!==h.PolyTyp&&(r.WindDelta===0&&Math.abs(h.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||h.WindCnt2===0)?(this.AddOutPt(r,u),x&&(r.OutIdx=-1)):h.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)));return}if(r.PolyTyp===h.PolyTyp)if(this.IsEvenOddFillType(r)){var I=r.WindCnt;r.WindCnt=h.WindCnt,h.WindCnt=I}else r.WindCnt+h.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=h.WindDelta,h.WindCnt-r.WindDelta===0?h.WindCnt=-h.WindCnt:h.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(h)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=h.WindDelta,this.IsEvenOddFillType(r)?h.WindCnt2=h.WindCnt2===0?1:0:h.WindCnt2-=r.WindDelta;var F,Z,J,at;r.PolyTyp===n.PolyType.ptSubject?(F=this.m_SubjFillType,J=this.m_ClipFillType):(F=this.m_ClipFillType,J=this.m_SubjFillType),h.PolyTyp===n.PolyType.ptSubject?(Z=this.m_SubjFillType,at=this.m_ClipFillType):(Z=this.m_ClipFillType,at=this.m_SubjFillType);var bt,vt;switch(F){case n.PolyFillType.pftPositive:bt=r.WindCnt;break;case n.PolyFillType.pftNegative:bt=-r.WindCnt;break;default:bt=Math.abs(r.WindCnt);break}switch(Z){case n.PolyFillType.pftPositive:vt=h.WindCnt;break;case n.PolyFillType.pftNegative:vt=-h.WindCnt;break;default:vt=Math.abs(h.WindCnt);break}if(x&&M)bt!==0&&bt!==1||vt!==0&&vt!==1||r.PolyTyp!==h.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,h,u):(this.AddOutPt(r,u),this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(x)(vt===0||vt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(M)(bt===0||bt===1)&&(this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if((bt===0||bt===1)&&(vt===0||vt===1)){var Tt,jt;switch(J){case n.PolyFillType.pftPositive:Tt=r.WindCnt2;break;case n.PolyFillType.pftNegative:Tt=-r.WindCnt2;break;default:Tt=Math.abs(r.WindCnt2);break}switch(at){case n.PolyFillType.pftPositive:jt=h.WindCnt2;break;case n.PolyFillType.pftNegative:jt=-h.WindCnt2;break;default:jt=Math.abs(h.WindCnt2);break}if(r.PolyTyp!==h.PolyTyp)this.AddLocalMinPoly(r,h,u);else if(bt===1&&vt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Tt>0&&jt>0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctUnion:Tt<=0&&jt<=0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Tt>0&&jt>0||r.PolyTyp===n.PolyType.ptSubject&&Tt<=0&&jt<=0)&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,h,u);break}else n.Clipper.SwapSides(r,h)}},n.Clipper.prototype.DeleteFromSEL=function(r){var h=r.PrevInSEL,u=r.NextInSEL;h===null&&u===null&&r!==this.m_SortedEdges||(h!==null?h.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=h),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,h){r.Bot.X<r.Top.X?(h.Left=r.Bot.X,h.Right=r.Top.X,h.Dir=n.Direction.dLeftToRight):(h.Left=r.Top.X,h.Right=r.Bot.X,h.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var h={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,h);for(var u=h.Dir,x=h.Left,M=h.Right,I=r.WindDelta===0,F=r,Z=null;F.NextInLML!==null&&n.ClipperBase.IsHorizontal(F.NextInLML);)F=F.NextInLML;F.NextInLML===null&&(Z=this.GetMaximaPair(F));var J=this.m_Maxima;if(J!==null)if(u===n.Direction.dLeftToRight){for(;J!==null&&J.X<=r.Bot.X;)J=J.Next;J!==null&&J.X>=F.Top.X&&(J=null)}else{for(;J.Next!==null&&J.Next.X<r.Bot.X;)J=J.Next;J.X<=F.Top.X&&(J=null)}for(var at=null;;){for(var bt=r===F,vt=this.GetNextInAEL(r,u);vt!==null;){if(J!==null)if(u===n.Direction.dLeftToRight)for(;J!==null&&J.X<vt.Curr.X;)r.OutIdx>=0&&!I&&this.AddOutPt(r,new n.IntPoint2(J.X,r.Bot.Y)),J=J.Next;else for(;J!==null&&J.X>vt.Curr.X;)r.OutIdx>=0&&!I&&this.AddOutPt(r,new n.IntPoint2(J.X,r.Bot.Y)),J=J.Prev;if(u===n.Direction.dLeftToRight&&vt.Curr.X>M||u===n.Direction.dRightToLeft&&vt.Curr.X<x||vt.Curr.X===r.Top.X&&r.NextInLML!==null&&vt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!I){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(vt.Curr,r,vt):this.SetZ(vt.Curr,vt,r)),at=this.AddOutPt(r,vt.Curr);for(var Tt=this.m_SortedEdges;Tt!==null;){if(Tt.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Tt.Bot.X,Tt.Top.X)){var jt=this.GetLastOutPt(Tt);this.AddJoin(jt,at,Tt.Top)}Tt=Tt.NextInSEL}this.AddGhostJoin(at,r.Bot)}if(vt===Z&&bt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,Z,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(Z);return}if(u===n.Direction.dLeftToRight){var he=new n.IntPoint2(vt.Curr.X,r.Curr.Y);this.IntersectEdges(r,vt,he)}else{var he=new n.IntPoint2(vt.Curr.X,r.Curr.Y);this.IntersectEdges(vt,r,he)}var ye=this.GetNextInAEL(vt,u);this.SwapPositionsInAEL(r,vt),vt=ye}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),h={Dir:u,Left:x,Right:M},this.GetHorzDirection(r,h),u=h.Dir,x=h.Left,M=h.Right}if(r.OutIdx>=0&&at===null){at=this.GetLastOutPt(r);for(var Tt=this.m_SortedEdges;Tt!==null;){if(Tt.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Tt.Bot.X,Tt.Top.X)){var jt=this.GetLastOutPt(Tt);this.AddJoin(jt,at,Tt.Top)}Tt=Tt.NextInSEL}this.AddGhostJoin(at,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(at=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Be=r.PrevInAEL,ye=r.NextInAEL;if(Be!==null&&Be.Curr.X===r.Bot.X&&Be.Curr.Y===r.Bot.Y&&Be.WindDelta===0&&Be.OutIdx>=0&&Be.Curr.Y>Be.Top.Y&&n.ClipperBase.SlopesEqual3(r,Be,this.m_UseFullRange)){var jt=this.AddOutPt(Be,r.Bot);this.AddJoin(at,jt,r.Top)}else if(ye!==null&&ye.Curr.X===r.Bot.X&&ye.Curr.Y===r.Bot.Y&&ye.WindDelta!==0&&ye.OutIdx>=0&&ye.Curr.Y>ye.Top.Y&&n.ClipperBase.SlopesEqual3(r,ye,this.m_UseFullRange)){var jt=this.AddOutPt(ye,r.Bot);this.AddJoin(at,jt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,h){return h===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,h){return r!==null&&r.Top.Y===h&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,h){return r.Top.Y===h&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var h=this.GetMaximaPair(r);return h===null||h.OutIdx===n.ClipperBase.Skip||h.NextInAEL===h.PrevInAEL&&!n.ClipperBase.IsHorizontal(h)?null:h},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var h=this.m_ActiveEdges;for(this.m_SortedEdges=h;h!==null;)h.PrevInSEL=h.PrevInAEL,h.NextInSEL=h.NextInAEL,h.Curr.X=n.Clipper.TopX(h,r),h=h.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,h=this.m_SortedEdges;h.NextInSEL!==null;){var x=h.NextInSEL,M=new n.IntPoint0;if(h.Curr.X>x.Curr.X){this.IntersectPoint(h,x,M),M.Y<r&&(M=new n.IntPoint2(n.Clipper.TopX(h,r),r));var I=new n.IntersectNode;I.Edge1=h,I.Edge2=x,I.Pt.X=M.X,I.Pt.Y=M.Y,n.use_xyz&&(I.Pt.Z=M.Z),this.m_IntersectList.push(I),this.SwapPositionsInSEL(h,x),u=!0}else h=x}if(h.PrevInSEL!==null)h.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,h){return h.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,h=0;h<r;h++){if(!this.EdgesAdjacent(this.m_IntersectList[h])){for(var u=h+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var x=this.m_IntersectList[h];this.m_IntersectList[h]=this.m_IntersectList[u],this.m_IntersectList[u]=x}this.SwapPositionsInSEL(this.m_IntersectList[h].Edge1,this.m_IntersectList[h].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,h=this.m_IntersectList.length;r<h;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var qt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Ae=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},qe=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Ue=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=qt:s.chromium?n.Clipper.Round=qe:s.safari?n.Clipper.Round=Ue:n.Clipper.Round=Ae,n.Clipper.TopX=function(r,h){return h===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(h-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,h,u){u.X=0,u.Y=0;var x,M;if(r.Dx===h.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(h)?u.Y=h.Bot.Y:(M=h.Bot.Y-h.Bot.X/h.Dx,u.Y=n.Clipper.Round(u.X/h.Dx+M));else if(h.Delta.X===0)u.X=h.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(x=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+x));else{x=r.Bot.X-r.Bot.Y*r.Dx,M=h.Bot.X-h.Bot.Y*h.Dx;var I=(M-x)/(r.Dx-h.Dx);u.Y=n.Clipper.Round(I),Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.Round(r.Dx*I+x):u.X=n.Clipper.Round(h.Dx*I+M)}if(u.Y<r.Top.Y||u.Y<h.Top.Y){if(r.Top.Y>h.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(h,r.Top.Y),u.X<r.Top.X;u.Y=h.Top.Y,Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(h,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(h.Dx)?u.X=n.Clipper.TopX(h,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var h=this.m_ActiveEdges;h!==null;){var u=this.IsMaxima(h,r);if(u){var x=this.GetMaximaPairEx(h);u=x===null||!n.ClipperBase.IsHorizontal(x)}if(u){this.StrictlySimple&&this.InsertMaxima(h.Top.X);var M=h.PrevInAEL;this.DoMaxima(h),M===null?h=this.m_ActiveEdges:h=M.NextInAEL}else{if(this.IsIntermediate(h,r)&&n.ClipperBase.IsHorizontal(h.NextInLML)?(h=this.UpdateEdgeIntoAEL(h),h.OutIdx>=0&&this.AddOutPt(h,h.Bot),this.AddEdgeToSEL(h)):(h.Curr.X=n.Clipper.TopX(h,r),h.Curr.Y=r),n.use_xyz&&(h.Top.Y===r?h.Curr.Z=h.Top.Z:h.Bot.Y===r?h.Curr.Z=h.Bot.Z:h.Curr.Z=0),this.StrictlySimple){var M=h.PrevInAEL;if(h.OutIdx>=0&&h.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===h.Curr.X&&M.WindDelta!==0){var I=new n.IntPoint1(h.Curr);n.use_xyz&&this.SetZ(I,M,h);var F=this.AddOutPt(M,I),Z=this.AddOutPt(h,I);this.AddJoin(F,Z,I)}}h=h.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,h=this.m_ActiveEdges;h!==null;){if(this.IsIntermediate(h,r)){var F=null;h.OutIdx>=0&&(F=this.AddOutPt(h,h.Top)),h=this.UpdateEdgeIntoAEL(h);var M=h.PrevInAEL,J=h.NextInAEL;if(M!==null&&M.Curr.X===h.Bot.X&&M.Curr.Y===h.Bot.Y&&F!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,M.Curr,M.Top,this.m_UseFullRange)&&h.WindDelta!==0&&M.WindDelta!==0){var Z=this.AddOutPt(ePrev2,h.Bot);this.AddJoin(F,Z,h.Top)}else if(J!==null&&J.Curr.X===h.Bot.X&&J.Curr.Y===h.Bot.Y&&F!==null&&J.OutIdx>=0&&J.Curr.Y===J.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,J.Curr,J.Top,this.m_UseFullRange)&&h.WindDelta!==0&&J.WindDelta!==0){var Z=this.AddOutPt(J,h.Bot);this.AddJoin(F,Z,h.Top)}}h=h.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var h=this.GetMaximaPairEx(r);if(h===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==h;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&h.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(h)):r.OutIdx>=0&&h.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,h,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(h)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),h.OutIdx>=0&&(this.AddOutPt(h,r.Top),h.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(h)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var h=0,u=r.length;h<u;h++)r[h].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var h=0,u=r;do h++,u=u.Next;while(u!==r);return h},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var x=this.m_PolyOuts[h];if(x.Pts!==null){var M=x.Pts.Prev,I=this.PointCount(M);if(!(I<2)){for(var F=new Array(I),Z=0;Z<I;Z++)F[Z]=M.Pt,M=M.Prev;r.push(F)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var x=this.m_PolyOuts[h],M=this.PointCount(x.Pts);if(!(x.IsOpen&&M<2||!x.IsOpen&&M<3)){this.FixHoleLinkage(x);var I=new n.PolyNode;r.m_AllPolys.push(I),x.PolyNode=I,I.m_polygon.length=M;for(var F=x.Pts.Prev,Z=0;Z<M;Z++)I.m_polygon[Z]=F.Pt,F=F.Prev}}for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var x=this.m_PolyOuts[h];x.PolyNode!==null&&(x.IsOpen?(x.PolyNode.IsOpen=!0,r.AddChild(x.PolyNode)):x.FirstLeft!==null&&x.FirstLeft.PolyNode!==null?x.FirstLeft.PolyNode.AddChild(x.PolyNode):r.AddChild(x.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var h=r.Pts,u=h.Prev;h!==u;)if(h=h.Next,n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)){h===u&&(u=h.Prev);var x=h.Prev;x.Next=h.Next,h.Next.Prev=x,h=x}h===h.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var h=null;r.BottomPt=null;for(var u=r.Pts,x=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!x||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))h=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===h)break;h===null&&(h=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,h){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,h?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,h,u,x,M){return r<h?u<x?(M.Left=Math.max(r,u),M.Right=Math.min(h,x)):(M.Left=Math.max(r,x),M.Right=Math.min(h,u)):u<x?(M.Left=Math.max(h,u),M.Right=Math.min(r,x)):(M.Left=Math.max(h,x),M.Right=Math.min(r,u)),M.Left<M.Right},n.Clipper.prototype.JoinHorz=function(r,h,u,x,M,I){var F=r.Pt.X>h.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,Z=u.Pt.X>x.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(F===Z)return!1;if(F===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=M.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;I&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,!I),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,!I))}else{for(;r.Next.Pt.X>=M.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;!I&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,I),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,I))}if(Z===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=M.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;I&&u.Pt.X!==M.X&&(u=u.Next),x=this.DupOutPt(u,!I),n.IntPoint.op_Inequality(x.Pt,M)&&(u=x,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),x=this.DupOutPt(u,!I))}else{for(;u.Next.Pt.X>=M.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;!I&&u.Pt.X!==M.X&&(u=u.Next),x=this.DupOutPt(u,I),n.IntPoint.op_Inequality(x.Pt,M)&&(u=x,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),x=this.DupOutPt(u,I))}return F===n.Direction.dLeftToRight===I?(r.Prev=u,u.Next=r,h.Next=x,x.Prev=h):(r.Next=u,u.Prev=r,h.Prev=x,x.Next=h),!0},n.Clipper.prototype.JoinPoints=function(r,h,u){var x=r.OutPt1,M=new n.OutPt,I=r.OutPt2,F=new n.OutPt,Z=r.OutPt1.Pt.Y===r.OffPt.Y;if(Z&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(h!==u)return!1;for(M=r.OutPt1.Next;M!==x&&n.IntPoint.op_Equality(M.Pt,r.OffPt);)M=M.Next;var J=M.Pt.Y>r.OffPt.Y;for(F=r.OutPt2.Next;F!==I&&n.IntPoint.op_Equality(F.Pt,r.OffPt);)F=F.Next;var at=F.Pt.Y>r.OffPt.Y;return J===at?!1:J?(M=this.DupOutPt(x,!1),F=this.DupOutPt(I,!0),x.Prev=I,I.Next=x,M.Next=F,F.Prev=M,r.OutPt1=x,r.OutPt2=M,!0):(M=this.DupOutPt(x,!0),F=this.DupOutPt(I,!1),x.Next=I,I.Prev=x,M.Prev=F,F.Next=M,r.OutPt1=x,r.OutPt2=M,!0)}else if(Z){for(M=x;x.Prev.Pt.Y===x.Pt.Y&&x.Prev!==M&&x.Prev!==I;)x=x.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==x&&M.Next!==I;)M=M.Next;if(M.Next===x||M.Next===I)return!1;for(F=I;I.Prev.Pt.Y===I.Pt.Y&&I.Prev!==F&&I.Prev!==M;)I=I.Prev;for(;F.Next.Pt.Y===F.Pt.Y&&F.Next!==I&&F.Next!==x;)F=F.Next;if(F.Next===I||F.Next===x)return!1;var bt={Left:null,Right:null};if(!this.GetOverlap(x.Pt.X,M.Pt.X,I.Pt.X,F.Pt.X,bt))return!1;var vt=bt.Left,Tt=bt.Right,jt=new n.IntPoint0,he;return x.Pt.X>=vt&&x.Pt.X<=Tt?(jt.X=x.Pt.X,jt.Y=x.Pt.Y,n.use_xyz&&(jt.Z=x.Pt.Z),he=x.Pt.X>M.Pt.X):I.Pt.X>=vt&&I.Pt.X<=Tt?(jt.X=I.Pt.X,jt.Y=I.Pt.Y,n.use_xyz&&(jt.Z=I.Pt.Z),he=I.Pt.X>F.Pt.X):M.Pt.X>=vt&&M.Pt.X<=Tt?(jt.X=M.Pt.X,jt.Y=M.Pt.Y,n.use_xyz&&(jt.Z=M.Pt.Z),he=M.Pt.X>x.Pt.X):(jt.X=F.Pt.X,jt.Y=F.Pt.Y,n.use_xyz&&(jt.Z=F.Pt.Z),he=F.Pt.X>I.Pt.X),r.OutPt1=x,r.OutPt2=I,this.JoinHorz(x,M,I,F,jt,he)}else{for(M=x.Next;n.IntPoint.op_Equality(M.Pt,x.Pt)&&M!==x;)M=M.Next;var ye=M.Pt.Y>x.Pt.Y||!n.ClipperBase.SlopesEqual4(x.Pt,M.Pt,r.OffPt,this.m_UseFullRange);if(ye){for(M=x.Prev;n.IntPoint.op_Equality(M.Pt,x.Pt)&&M!==x;)M=M.Prev;if(M.Pt.Y>x.Pt.Y||!n.ClipperBase.SlopesEqual4(x.Pt,M.Pt,r.OffPt,this.m_UseFullRange))return!1}for(F=I.Next;n.IntPoint.op_Equality(F.Pt,I.Pt)&&F!==I;)F=F.Next;var Be=F.Pt.Y>I.Pt.Y||!n.ClipperBase.SlopesEqual4(I.Pt,F.Pt,r.OffPt,this.m_UseFullRange);if(Be){for(F=I.Prev;n.IntPoint.op_Equality(F.Pt,I.Pt)&&F!==I;)F=F.Prev;if(F.Pt.Y>I.Pt.Y||!n.ClipperBase.SlopesEqual4(I.Pt,F.Pt,r.OffPt,this.m_UseFullRange))return!1}return M===x||F===I||M===F||h===u&&ye===Be?!1:ye?(M=this.DupOutPt(x,!1),F=this.DupOutPt(I,!0),x.Prev=I,I.Next=x,M.Next=F,F.Prev=M,r.OutPt1=x,r.OutPt2=M,!0):(M=this.DupOutPt(x,!0),F=this.DupOutPt(I,!1),x.Next=I,I.Prev=x,M.Prev=F,F.Next=M,r.OutPt1=x,r.OutPt2=M,!0)}},n.Clipper.GetBounds=function(r){for(var h=0,u=r.length;h<u&&r[h].length===0;)h++;if(h===u)return new n.IntRect(0,0,0,0);var x=new n.IntRect;for(x.left=r[h][0].X,x.right=x.left,x.top=r[h][0].Y,x.bottom=x.top;h<u;h++)for(var M=0,I=r[h].length;M<I;M++)r[h][M].X<x.left?x.left=r[h][M].X:r[h][M].X>x.right&&(x.right=r[h][M].X),r[h][M].Y<x.top?x.top=r[h][M].Y:r[h][M].Y>x.bottom&&(x.bottom=r[h][M].Y);return x},n.Clipper.prototype.GetBounds2=function(r){var h=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==h;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,h){var u=0,x=h.length;if(x<3)return 0;for(var M=h[0],I=1;I<=x;++I){var F=I===x?h[0]:h[I];if(F.Y===r.Y&&(F.X===r.X||M.Y===r.Y&&F.X>r.X==M.X<r.X))return-1;if(M.Y<r.Y!=F.Y<r.Y){if(M.X>=r.X)if(F.X>r.X)u=1-u;else{var Z=(M.X-r.X)*(F.Y-r.Y)-(F.X-r.X)*(M.Y-r.Y);if(Z===0)return-1;Z>0==F.Y>M.Y&&(u=1-u)}else if(F.X>r.X){var Z=(M.X-r.X)*(F.Y-r.Y)-(F.X-r.X)*(M.Y-r.Y);if(Z===0)return-1;Z>0==F.Y>M.Y&&(u=1-u)}}M=F}return u},n.Clipper.prototype.PointInPolygon=function(r,h){var u=0,x=h,M=r.X,I=r.Y,F=h.Pt.X,Z=h.Pt.Y;do{h=h.Next;var J=h.Pt.X,at=h.Pt.Y;if(at===I&&(J===M||Z===I&&J>M==F<M))return-1;if(Z<I!=at<I){if(F>=M)if(J>M)u=1-u;else{var bt=(F-M)*(at-I)-(J-M)*(Z-I);if(bt===0)return-1;bt>0==at>Z&&(u=1-u)}else if(J>M){var bt=(F-M)*(at-I)-(J-M)*(Z-I);if(bt===0)return-1;bt>0==at>Z&&(u=1-u)}}F=J,Z=at}while(x!==h);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,h){var u=r;do{var x=this.PointInPolygon(u.Pt,h);if(x>=0)return x>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,h){for(var u,x,M=0,I=this.m_PolyOuts.length;M<I;M++)u=this.m_PolyOuts[M],x=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&x===r&&this.Poly2ContainsPoly1(u.Pts,h.Pts)&&(u.FirstLeft=h)},n.Clipper.prototype.FixupFirstLefts2=function(r,h){for(var u=h.FirstLeft,x,M,I=0,F=this.m_PolyOuts.length;I<F;I++)x=this.m_PolyOuts[I],!(x.Pts===null||x===h||x===r)&&(M=n.Clipper.ParseFirstLeft(x.FirstLeft),!(M!==u&&M!==r&&M!==h)&&(this.Poly2ContainsPoly1(x.Pts,r.Pts)?x.FirstLeft=r:this.Poly2ContainsPoly1(x.Pts,h.Pts)?x.FirstLeft=h:(x.FirstLeft===r||x.FirstLeft===h)&&(x.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,h){for(var u,x,M=0,I=this.m_PolyOuts.length;M<I;M++)u=this.m_PolyOuts[M],x=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&x===r&&(u.FirstLeft=h)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,h=this.m_Joins.length;r<h;r++){var u=this.m_Joins[r],x=this.GetOutRec(u.OutPt1.Idx),M=this.GetOutRec(u.OutPt2.Idx);if(!(x.Pts===null||M.Pts===null)&&!(x.IsOpen||M.IsOpen)){var I;x===M?I=x:this.OutRec1RightOfOutRec2(x,M)?I=M:this.OutRec1RightOfOutRec2(M,x)?I=x:I=this.GetLowermostRec(x,M),this.JoinPoints(u,x,M)&&(x===M?(x.Pts=u.OutPt1,x.BottomPt=null,M=this.CreateOutRec(),M.Pts=u.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,x.Pts)?(M.IsHole=!x.IsHole,M.FirstLeft=x,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,x),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(x.Pts,M.Pts)?(M.IsHole=x.IsHole,x.IsHole=!M.IsHole,M.FirstLeft=x.FirstLeft,x.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(x,M),(x.IsHole^this.ReverseSolution)==this.Area$1(x)>0&&this.ReversePolyPtLinks(x.Pts)):(M.IsHole=x.IsHole,M.FirstLeft=x.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(x,M))):(M.Pts=null,M.BottomPt=null,M.Idx=x.Idx,x.IsHole=I.IsHole,I===M&&(x.FirstLeft=M.FirstLeft),M.FirstLeft=x,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,x)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var h=r.Pts;do h.Idx=r.Idx,h=h.Prev;while(h!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var h=this.m_PolyOuts[r++],u=h.Pts;if(!(u===null||h.IsOpen))do{for(var x=u.Next;x!==h.Pts;){if(n.IntPoint.op_Equality(u.Pt,x.Pt)&&x.Next!==u&&x.Prev!==u){var M=u.Prev,I=x.Prev;u.Prev=I,I.Next=u,x.Prev=M,M.Next=x,h.Pts=u;var F=this.CreateOutRec();F.Pts=x,this.UpdateOutPtIdxs(F),this.Poly2ContainsPoly1(F.Pts,h.Pts)?(F.IsHole=!h.IsHole,F.FirstLeft=h,this.m_UsingPolyTree&&this.FixupFirstLefts2(F,h)):this.Poly2ContainsPoly1(h.Pts,F.Pts)?(F.IsHole=h.IsHole,h.IsHole=!F.IsHole,F.FirstLeft=h.FirstLeft,h.FirstLeft=F,this.m_UsingPolyTree&&this.FixupFirstLefts2(h,F)):(F.IsHole=h.IsHole,F.FirstLeft=h.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(h,F)),x=u}x=x.Next}u=u.Next}while(u!==h.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var h=r.length;if(h<3)return 0;for(var u=0,x=0,M=h-1;x<h;++x)u+=(r[M].X+r[x].X)*(r[M].Y-r[x].Y),M=x;return-u*.5},n.Clipper.prototype.Area=function(r){var h=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==h);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,h){var u=new Array,x=new n.Clipper(0);return x.StrictlySimple=!0,x.AddPath(r,n.PolyType.ptSubject,!0),x.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.SimplifyPolygons=function(r,h){typeof h>"u"&&(h=n.PolyFillType.pftEvenOdd);var u=new Array,x=new n.Clipper(0);return x.StrictlySimple=!0,x.AddPaths(r,n.PolyType.ptSubject,!0),x.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.DistanceSqrd=function(r,h){var u=r.X-h.X,x=r.Y-h.Y;return u*u+x*x},n.Clipper.DistanceFromLineSqrd=function(r,h,u){var x=h.Y-u.Y,M=u.X-h.X,I=x*h.X+M*h.Y;return I=x*r.X+M*r.Y-I,I*I/(x*x+M*M)},n.Clipper.SlopesNearCollinear=function(r,h,u,x){return Math.abs(r.X-h.X)>Math.abs(r.Y-h.Y)?r.X>h.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,h,u)<x:h.X>r.X==h.X<u.X?n.Clipper.DistanceFromLineSqrd(h,r,u)<x:n.Clipper.DistanceFromLineSqrd(u,r,h)<x:r.Y>h.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,h,u)<x:h.Y>r.Y==h.Y<u.Y?n.Clipper.DistanceFromLineSqrd(h,r,u)<x:n.Clipper.DistanceFromLineSqrd(u,r,h)<x},n.Clipper.PointsAreClose=function(r,h,u){var x=r.X-h.X,M=r.Y-h.Y;return x*x+M*M<=u},n.Clipper.ExcludeOp=function(r){var h=r.Prev;return h.Next=r.Next,r.Next.Prev=h,h.Idx=0,h},n.Clipper.CleanPolygon=function(r,h){typeof h>"u"&&(h=1.415);var u=r.length;if(u===0)return new Array;for(var x=new Array(u),M=0;M<u;++M)x[M]=new n.OutPt;for(var M=0;M<u;++M)x[M].Pt=r[M],x[M].Next=x[(M+1)%u],x[M].Next.Prev=x[M],x[M].Idx=0;for(var I=h*h,F=x[0];F.Idx===0&&F.Next!==F.Prev;)n.Clipper.PointsAreClose(F.Pt,F.Prev.Pt,I)?(F=n.Clipper.ExcludeOp(F),u--):n.Clipper.PointsAreClose(F.Prev.Pt,F.Next.Pt,I)?(n.Clipper.ExcludeOp(F.Next),F=n.Clipper.ExcludeOp(F),u-=2):n.Clipper.SlopesNearCollinear(F.Prev.Pt,F.Pt,F.Next.Pt,I)?(F=n.Clipper.ExcludeOp(F),u--):(F.Idx=1,F=F.Next);u<3&&(u=0);for(var Z=new Array(u),M=0;M<u;++M)Z[M]=new n.IntPoint1(F.Pt),F=F.Next;return x=null,Z},n.Clipper.CleanPolygons=function(r,h){for(var u=new Array(r.length),x=0,M=r.length;x<M;x++)u[x]=n.Clipper.CleanPolygon(r[x],h);return u},n.Clipper.Minkowski=function(r,h,u,x){var M=x?1:0,I=r.length,F=h.length,Z=new Array;if(u)for(var J=0;J<F;J++){for(var at=new Array(I),bt=0,vt=r.length,Tt=r[bt];bt<vt;bt++,Tt=r[bt])at[bt]=new n.IntPoint2(h[J].X+Tt.X,h[J].Y+Tt.Y);Z.push(at)}else for(var J=0;J<F;J++){for(var at=new Array(I),bt=0,vt=r.length,Tt=r[bt];bt<vt;bt++,Tt=r[bt])at[bt]=new n.IntPoint2(h[J].X-Tt.X,h[J].Y-Tt.Y);Z.push(at)}for(var jt=new Array,J=0;J<F-1+M;J++)for(var bt=0;bt<I;bt++){var he=new Array;he.push(Z[J%F][bt%I]),he.push(Z[(J+1)%F][bt%I]),he.push(Z[(J+1)%F][(bt+1)%I]),he.push(Z[J%F][(bt+1)%I]),n.Clipper.Orientation(he)||he.reverse(),jt.push(he)}return jt},n.Clipper.MinkowskiSum=function(r,h,u){if(h[0]instanceof Array){for(var M=h,F=new n.Paths,I=new n.Clipper,Z=0;Z<M.length;++Z){var J=n.Clipper.Minkowski(r,M[Z],!0,u);if(I.AddPaths(J,n.PolyType.ptSubject,!0),u){var x=n.Clipper.TranslatePath(M[Z],r[0]);I.AddPath(x,n.PolyType.ptClip,!0)}}return I.Execute(n.ClipType.ctUnion,F,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),F}else{var x=h,M=n.Clipper.Minkowski(r,x,!0,u),I=new n.Clipper;return I.AddPaths(M,n.PolyType.ptSubject,!0),I.Execute(n.ClipType.ctUnion,M,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),M}},n.Clipper.TranslatePath=function(r,h){for(var u=new n.Path,x=0;x<r.length;x++)u.push(new n.IntPoint2(r[x].X+h.X,r[x].Y+h.Y));return u},n.Clipper.MinkowskiDiff=function(r,h){var u=n.Clipper.Minkowski(r,h,!1,!0),x=new n.Clipper;return x.AddPaths(u,n.PolyType.ptSubject,!0),x.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var h=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,h),h},n.Clipper.AddPolyNodeToPaths=function(r,h,u){var x=!0;switch(h){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:x=!r.IsOpen;break;default:break}r.m_polygon.length>0&&x&&u.push(r.m_polygon);for(var M=0,I=r.Childs(),F=I.length,Z=I[M];M<F;M++,Z=I[M])n.Clipper.AddPolyNodeToPaths(Z,h,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var h=new n.Paths,u=0,x=r.ChildCount();u<x;u++)r.Childs()[u].IsOpen&&h.push(r.Childs()[u].m_polygon);return h},n.Clipper.ClosedPathsFromPolyTree=function(r){var h=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,h),h},xe(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,h){typeof r>"u"&&(r=2),typeof h>"u"&&(h=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=h,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,h,u){var x=r.length-1;if(!(x<0)){var M=new n.PolyNode;if(M.m_jointype=h,M.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;x>0&&n.IntPoint.op_Equality(r[0],r[x]);)x--;M.m_polygon.push(r[0]);for(var I=0,F=0,Z=1;Z<=x;Z++)n.IntPoint.op_Inequality(M.m_polygon[I],r[Z])&&(I++,M.m_polygon.push(r[Z]),(r[Z].Y>M.m_polygon[F].Y||r[Z].Y===M.m_polygon[F].Y&&r[Z].X<M.m_polygon[F].X)&&(F=I));if(!(u===n.EndType.etClosedPolygon&&I<2)&&(this.m_polyNodes.AddChild(M),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,F);else{var J=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[F].Y>J.Y||M.m_polygon[F].Y===J.Y&&M.m_polygon[F].X<J.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,F))}}},n.ClipperOffset.prototype.AddPaths=function(r,h,u){for(var x=0,M=r.length;x<M;x++)this.AddPath(r[x],h,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];(h.m_endtype===n.EndType.etClosedPolygon||h.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(h.m_polygon))&&h.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];h.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(h.m_polygon)&&h.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,h){var u=h.X-r.X,x=h.Y-r.Y;if(u===0&&x===0)return new n.DoublePoint2(0,0);var M=1/Math.sqrt(u*u+x*x);return u*=M,x*=M,new n.DoublePoint2(x,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var x;this.ArcTolerance<=0?x=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?x=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:x=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-x/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/M),this.m_cos=Math.cos(n.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];this.m_srcPoly=u.m_polygon;var I=this.m_srcPoly.length;if(!(I===0||r<=0&&(I<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,I===1){if(u.m_jointype===n.JoinType.jtRound)for(var F=1,Z=0,J=1;J<=M;J++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+F*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+Z*r)));var at=F;F=F*this.m_cos-this.m_sin*Z,Z=at*this.m_sin+Z*this.m_cos}else for(var F=-1,Z=-1,J=0;J<4;++J)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+F*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+Z*r))),F<0?F=1:Z<0?Z=1:F=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var J=0;J<I-1;J++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[J],this.m_srcPoly[J+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[I-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[I-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var bt=I-1,J=0;J<I;J++)bt=this.OffsetPoint(J,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var bt=I-1,J=0;J<I;J++)bt=this.OffsetPoint(J,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var vt=this.m_normals[I-1],J=I-1;J>0;J--)this.m_normals[J]=new n.DoublePoint2(-this.m_normals[J-1].X,-this.m_normals[J-1].Y);this.m_normals[0]=new n.DoublePoint2(-vt.X,-vt.Y),bt=0;for(var J=I-1;J>=0;J--)bt=this.OffsetPoint(J,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var bt=0,J=1;J<I-1;++J)bt=this.OffsetPoint(J,bt,u.m_jointype);var Tt;if(u.m_endtype===n.EndType.etOpenButt){var J=I-1;Tt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[J].X+this.m_normals[J].X*r),n.ClipperOffset.Round(this.m_srcPoly[J].Y+this.m_normals[J].Y*r)),this.m_destPoly.push(Tt),Tt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[J].X-this.m_normals[J].X*r),n.ClipperOffset.Round(this.m_srcPoly[J].Y-this.m_normals[J].Y*r)),this.m_destPoly.push(Tt)}else{var J=I-1;bt=I-2,this.m_sinA=0,this.m_normals[J]=new n.DoublePoint2(-this.m_normals[J].X,-this.m_normals[J].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(J,bt):this.DoRound(J,bt)}for(var J=I-1;J>0;J--)this.m_normals[J]=new n.DoublePoint2(-this.m_normals[J-1].X,-this.m_normals[J-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),bt=I-1;for(var J=bt-1;J>0;--J)bt=this.OffsetPoint(J,bt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(Tt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Tt),Tt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Tt)):(bt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,h=r[0]instanceof n.PolyTree;if(h){var u=r[0],x=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(x);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),x>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var I=n.Clipper.GetBounds(this.m_destPolys),F=new n.Path;if(F.push(new n.IntPoint2(I.left-10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.top-10)),F.push(new n.IntPoint2(I.left-10,I.top-10)),M.AddPath(F,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var Z=u.Childs()[0];u.Childs()[0]=Z.Childs()[0],u.Childs()[0].m_Parent=u;for(var J=1;J<Z.ChildCount();J++)u.AddChild(Z.Childs()[J])}else u.Clear()}}else{var u=r[0],x=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(x);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),x>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var I=n.Clipper.GetBounds(this.m_destPolys),F=new n.Path;F.push(new n.IntPoint2(I.left-10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.top-10)),F.push(new n.IntPoint2(I.left-10,I.top-10)),M.AddPath(F,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,h,u){if(this.m_sinA=this.m_normals[h].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[h].Y,Math.abs(this.m_sinA*this.m_delta)<1){var x=this.m_normals[h].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[h].Y;if(x>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),h}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var M=1+(this.m_normals[r].X*this.m_normals[h].X+this.m_normals[r].Y*this.m_normals[h].Y);M>=this.m_miterLim?this.DoMiter(r,h,M):this.DoSquare(r,h);break}case n.JoinType.jtSquare:this.DoSquare(r,h);break;case n.JoinType.jtRound:this.DoRound(r,h);break}return h=r,h},n.ClipperOffset.prototype.DoSquare=function(r,h){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[h].X-this.m_normals[h].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[h].Y+this.m_normals[h].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,h,u){var x=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[h].X+this.m_normals[r].X)*x),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[h].Y+this.m_normals[r].Y)*x)))},n.ClipperOffset.prototype.DoRound=function(r,h){for(var u=Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y),x=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),M=this.m_normals[h].X,I=this.m_normals[h].Y,F,Z=0;Z<x;++Z)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+M*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+I*this.m_delta))),F=M,M=M*this.m_cos-this.m_sin*I,I=F*this.m_sin+I*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(h){alert(h.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,h){return h||(h=1),n.Clipper.Area(r)/(h*h)},n.JS.AreaOfPolygons=function(r,h){h||(h=1);for(var u=0,x=0;x<r.length;x++)u+=n.Clipper.Area(r[x]);return u/(h*h)},n.JS.BoundsOfPath=function(r,h){return n.JS.BoundsOfPaths([r],h)},n.JS.BoundsOfPaths=function(r,h){h||(h=1);var u=n.Clipper.GetBounds(r);return u.left/=h,u.bottom/=h,u.right/=h,u.top/=h,u},n.JS.Clean=function(x,h){if(!(x instanceof Array))return[];var u=x[0]instanceof Array,x=n.JS.Clone(x);if(typeof h!="number"||h===null)return n.Error("Delta is not a number in Clean()."),x;if(x.length===0||x.length===1&&x[0].length===0||h<0)return x;u||(x=[x]);for(var M=x.length,I,F,Z,J,at,bt,vt,Tt=[],jt=0;jt<M;jt++)if(F=x[jt],I=F.length,I!==0){if(I<3){Z=F,Tt.push(Z);continue}for(Z=F,J=h*h,at=F[0],bt=1,vt=1;vt<I;vt++)(F[vt].X-at.X)*(F[vt].X-at.X)+(F[vt].Y-at.Y)*(F[vt].Y-at.Y)<=J||(Z[bt]=F[vt],at=F[vt],bt++);at=F[bt-1],(F[0].X-at.X)*(F[0].X-at.X)+(F[0].Y-at.Y)*(F[0].Y-at.Y)<=J&&bt--,bt<I&&Z.splice(bt,I-bt),Z.length&&Tt.push(Z)}return!u&&Tt.length?Tt=Tt[0]:!u&&Tt.length===0?Tt=[]:u&&Tt.length===0&&(Tt=[[]]),Tt},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var h=r[0]instanceof Array;h||(r=[r]);var u=r.length,x,M,I,F,Z=new Array(u);for(M=0;M<u;M++){for(x=r[M].length,F=new Array(x),I=0;I<x;I++)F[I]={X:r[M][I].X,Y:r[M][I].Y};Z[M]=F}return h||(Z=Z[0]),Z},n.JS.Lighten=function(r,h){if(!(r instanceof Array))return[];if(typeof h!="number"||h===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||h<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var x,M,I,F,Z,J,at,bt,vt,Tt,jt,he,ye,Be,Tn,oi,Us,Ym=r.length,$m=h*h,Bs=[];for(x=0;x<Ym;x++)if(I=r[x],J=I.length,J!==0){for(F=0;F<1e6;F++){for(Z=[],J=I.length,I[J-1].X!==I[0].X||I[J-1].Y!==I[0].Y?(he=1,I.push({X:I[0].X,Y:I[0].Y}),J=I.length):he=0,jt=[],M=0;M<J-2;M++)at=I[M],vt=I[M+1],bt=I[M+2],oi=at.X,Us=at.Y,ye=bt.X-oi,Be=bt.Y-Us,(ye!==0||Be!==0)&&(Tn=((vt.X-oi)*ye+(vt.Y-Us)*Be)/(ye*ye+Be*Be),Tn>1?(oi=bt.X,Us=bt.Y):Tn>0&&(oi+=ye*Tn,Us+=Be*Tn)),ye=vt.X-oi,Be=vt.Y-Us,Tt=ye*ye+Be*Be,Tt<=$m&&(jt[M+1]=1,M++);for(Z.push({X:I[0].X,Y:I[0].Y}),M=1;M<J-1;M++)jt[M]||Z.push({X:I[M].X,Y:I[M].Y});if(Z.push({X:I[J-1].X,Y:I[J-1].Y}),he&&I.pop(),jt.length)I=Z;else break}J=Z.length,Z[J-1].X===Z[0].X&&Z[J-1].Y===Z[0].Y&&Z.pop(),Z.length>2&&Bs.push(Z)}return u||(Bs=Bs[0]),typeof Bs>"u"&&(Bs=[]),Bs},n.JS.PerimeterOfPath=function(r,h,u){if(typeof r>"u")return 0;var x=Math.sqrt,M=0,I,F,Z=0,J=0,at=0,bt=0,vt=r.length;if(vt<2)return 0;for(h&&(r[vt]=r[0],vt++);--vt;)I=r[vt],Z=I.X,J=I.Y,F=r[vt-1],at=F.X,bt=F.Y,M+=x((Z-at)*(Z-at)+(J-bt)*(J-bt));return h&&r.pop(),M/u},n.JS.PerimeterOfPaths=function(r,h,u){u||(u=1);for(var x=0,M=0;M<r.length;M++)x+=n.JS.PerimeterOfPath(r[M],h,u);return x},n.JS.ScaleDownPath=function(r,h){var u,x;for(h||(h=1),u=r.length;u--;)x=r[u],x.X=x.X/h,x.Y=x.Y/h},n.JS.ScaleDownPaths=function(r,h){var u,x,M;for(h||(h=1),u=r.length;u--;)for(x=r[u].length;x--;)M=r[u][x],M.X=M.X/h,M.Y=M.Y/h},n.JS.ScaleUpPath=function(r,h){var u,x,M=Math.round;for(h||(h=1),u=r.length;u--;)x=r[u],x.X=M(x.X*h),x.Y=M(x.Y*h)},n.JS.ScaleUpPaths=function(r,h){var u,x,M,I=Math.round;for(h||(h=1),u=r.length;u--;)for(x=r[u].length;x--;)M=r[u][x],M.X=I(M.X*h),M.Y=I(M.Y*h)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,h){var u=new n.ExPolygon;u.outer=r.Contour();var x=r.Childs(),M=x.length;u.holes=new Array(M);var I,F,Z,J,at,bt;for(Z=0;Z<M;Z++)for(I=x[Z],u.holes[Z]=I.Contour(),J=0,at=I.Childs(),bt=at.length;J<bt;J++)F=at[J],n.JS.AddOuterPolyNodeToExPolygons(F,h);h.push(u)},n.JS.ExPolygonsToPaths=function(r){var h,u,x,M,I=new n.Paths;for(h=0,x=r.length;h<x;h++)for(I.push(r[h].outer),u=0,M=r[h].holes.length;u<M;u++)I.push(r[h].holes[u]);return I},n.JS.PolyTreeToExPolygons=function(r){var h=new n.ExPolygons,u,x,M,I;for(x=0,M=r.Childs(),I=M.length;x<I;x++)u=M[x],n.JS.AddOuterPolyNodeToExPolygons(u,h);return h}})()});function Jc(n,t,e,i=Ye.default.PolyFillType.pftNonZero){let s=new Ye.default.Clipper;s.AddPaths(Qr(t),Ye.default.PolyType.ptSubject,!0),e&&s.AddPaths(Qr(e),Ye.default.PolyType.ptClip,!0);let o=new Ye.default.Paths;return s.Execute(n,o,i,i),da(o)}function ge(n,t,e=Lf/vi){return n.length?(t<-2*Zc&&(n=Rf(n,-Zc,e),t+=Zc),Rf(n,t,e)):[]}function Rf(n,t,e){if(!n.length)return[];let i=new Ye.default.ClipperOffset(2,e*vi);i.AddPaths(Qr(n),Ye.default.JoinType.jtRound,Ye.default.EndType.etClosedPolygon);let s=new Ye.default.Paths;return i.Execute(s,t*vi),da(s)}function Nf(n,t){if(!n.length)return[];let e=new Ye.default.ClipperOffset(4,Lf);e.AddPaths(Qr(n),Ye.default.JoinType.jtMiter,Ye.default.EndType.etClosedPolygon);let i=new Ye.default.Paths;return e.Execute(i,t*vi),da(i)}function Ze(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function eo(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o)c<t&&(t=c),c>i&&(i=c),l<e&&(e=l),l>s&&(s=l);return{minX:t,minY:e,maxX:i,maxY:s}}function $n(n){if(!n.length)return[];let t=new Ye.default.Clipper;t.AddPaths(Qr(n),Ye.default.PolyType.ptSubject,!0);let e=new Ye.default.PolyTree;t.Execute(Ye.default.ClipType.ctUnion,e,Ye.default.PolyFillType.pftNonZero,Ye.default.PolyFillType.pftNonZero);let i=[],s=o=>{for(let c of o.Childs()){if(c.IsHole()){s(c);continue}let l=c.Childs().map(a=>a.Contour());i.push(da([c.Contour(),...l]));for(let a of c.Childs())s(a)}};return s(e),i}function _i([n,t],e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){let[c,l]=e[s],[a,f]=e[o];l>t!=f>t&&n<(a-c)*(t-l)/(f-l)+c&&(i=!i)}return i}function je(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(Ze(e))>t)}function x0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let l=1;l<n.length;l++){let a=(n[l][0]-n[0][0])**2+(n[l][1]-n[0][1])**2;a>i&&(i=a,e=l)}let s=l=>{let a=new Uint8Array(l.length);a[0]=a[l.length-1]=1;let f=[[0,l.length-1]];for(;f.length;){let[d,g]=f.pop(),[p,m]=l[d],[y,b]=l[g],v=Math.hypot(y-p,b-m)||1e-12,_=-1,T=t;for(let C=d+1;C<g;C++){let S=Math.abs((y-p)*(m-l[C][1])-(p-l[C][0])*(b-m))/v;S>T&&(T=S,_=C)}_>0&&(a[_]=1,f.push([d,_],[_,g]))}return l.filter((d,g)=>a[g])},o=s(n.slice(0,e+1)),c=s([...n.slice(e),n[0]]);return[...o,...c.slice(1,-1)]}var Ye,vi,Lf,Qr,da,on,un,pa,Zc,to,zn,no=le(()=>{Ye=$u(If(),1),vi=1e3,Lf=.01*vi,Qr=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*vi),Y:Math.round(i*vi)}))),da=n=>n.map(t=>t.map(e=>[e.X/vi,e.Y/vi]));on=n=>Jc(Ye.default.ClipType.ctUnion,n,null),un=(n,t)=>Jc(Ye.default.ClipType.ctDifference,n,t),pa=(n,t)=>Jc(Ye.default.ClipType.ctIntersection,n,t);Zc=.005;to=n=>n.reduce((t,e)=>t+Ze(e),0);zn=(n,t)=>n.map(e=>x0(e,t)).filter(e=>e.length>=3)});function Df(n,t,e,i,s,o){var c=ga[e]||ga.mdf,l=i||{},a={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(l.maxRpm||24e3,Math.max(l.minRpm||0,c.rpm))),d=n>0?n:0,g=Math.min(c.maxChip,c.chip*d),p=t>=1?t:2,m=Math.min(l.maxFeed||4e3,4e3),y=Math.min(f,Math.max(l.minRpm||0,12e3)),b=f*p*g>m&&f>y;b&&(f=Math.max(y,Math.round(m/(p*g)/100)*100));var v=f<=y&&f*p*g>m?Math.max(m,l.maxFeed||0):m,_=Math.floor(l.maxRpm||24e3),T=Math.min(150,m),C=!b&&g>0&&f*p*g<T&&f<_;C&&(f=Math.min(_,Math.ceil(T/(p*g)/100)*100));var S=f*p,L=Math.min(v,S*g),E=a.chip<1?L*(c.keepChip?1:a.chip):S*Math.min(c.maxChip,c.chip*d*a.chip),A=o||{},w=Math.max(.05,n*c.stepdown*a.cut),D=0;if(A.compression&&c.wood&&A.depthMm>0&&n>0){var U=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,N=Math.min(A.fluteMm>0?A.fluteMm:1/0,U*n);D=Math.max(1,Math.ceil(A.depthMm/N-1e-9)),w=A.depthMm/D}A.fluteMm>0&&(w=Math.min(w,A.fluteMm));var k=A.stepMm>0?A.stepMm:w,z=n>0?k/n:0,B=Math.min(v,E);if(!c.keepChip&&z>1&&E>0){var $=E*Math.max(.75,1-.125*(z-1)),Y=Math.min(E,S*(c.minChip||0)*a.chip);E=Math.max($,Y)}var tt=Math.min(v,E),H=Math.round(tt),j=B>0?tt/B:1;return{rpm:f,chipMm:tt/S,feedMm:H,capped:E>v,maxFeedMm:v,rpmLowered:b,rpmRaised:C,deepChip:j,passes:D,plungeMm:Math.round(Math.min(l.maxPlunge||1/0,m*.3,Math.max(H*.3,Math.min(60,H*.5)))),stepMm:w,stepoverPct:Math.round(Math.min(.9,c.stepover*a.cut)*100)}}var ga,Of=le(()=>{ga={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function io(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Ff.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":v0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function fs(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function Uf(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(a=>a.toolNumber).map(a=>a.toolNumber));for(let a=1;a<=e;a++)s.add(a);i&&s.add(i);let o=new Map,c=t.filter(a=>!a.toolNumber);for(let a of c){let f=a.toolId??a.id;f>e&&!s.has(f)&&(o.set(a.id,f),s.add(f))}let l=e+1;for(let a of c)if(!o.has(a.id)){for(;s.has(l);)l++;o.set(a.id,l),s.add(l)}return{mode:n,manual:o}}function Bf(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${io(t)}`,kind:io(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:_0(t),.../^(vbit|chamfer)$/.test(io(t))?{angle:M0(t)}:{},...io(t)==="threadmill"?b0(t):{}}))}function _0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function b0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),o=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:o||3*s,reachAssumed:!o,neck:Number(t.neck_diameter)||.7*s}}function M0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function kf(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,o,c,l="",a="",f=""]=i[1].split("|"),[d,g]=f.split(",").map(Number);t.push({id:Number(s),num:o==="-"||o===""?null:Number(o),type:Number(c),current:l.includes("*"),name:a.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(g)&&g>0?g:void 0})}return t}function zf(n={},t=[]){let e=t.find(c=>c.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=c=>{let l=parseFloat(n[c]?.value);return Number.isFinite(l)&&l>0?l:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(c=>c.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function jc(n,t,e,i={}){let s=so(t),o=us[s],c=Vn[e]||Vn.balanced;if(!ro(n)){let g=Math.round(Math.min(i.maxFeed||1/0,S0*c.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,g*.3)));return{rpm:0,feed:g,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let l=n.fluteLength>0?n.fluteLength:0,a=Df(n.diameter,n.flutes,s,i,"average",{fluteMm:l}),f=Math.round(Math.min(a.maxFeedMm,Math.max(Math.min(150,a.feedMm),a.feedMm*c.feed))),d=Math.max(.05,a.stepMm*c.stepdown);return{rpm:a.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(f*.3,Math.min(60,f*.5)))),stepdown:l?Math.min(d,l):d,stepover:Math.max(.05,n.diameter*Math.min(.9,o.stepover*c.stepover)),rampAngle:o.ramp}}var us,y0,so,Vn,v0,Ff,ro,Vf,S0,li,oo=le(()=>{Of();us=ga,y0={plastic:"acrylic"},so=n=>y0[n]||(us[n]?n:"mdf"),Vn={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},v0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Ff=new Set(["pen","drag knife"]),ro=n=>!Ff.has(n.kind??io(n));Vf=5e3,S0=1905;li=n=>n==="aluminum"?{height:1,length:1}:{height:3,length:2}});var ds={};Yu(ds,{INCH:()=>w0,len:()=>Kc,num:()=>Hf,toMm:()=>T0,unitsFrom:()=>E0});function Hf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var w0,E0,Kc,T0,Qc=le(()=>{w0=25.4,E0=n=>n==="imperial"?"in":"mm";Kc=(n,t="mm",e)=>`${Hf(n,t,e)} ${t}`,T0=(n,t="mm")=>t==="in"?n*25.4:n});function A0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function C0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function np(){let n=bo("canvas");return n.style.display="block",n}function Mo(...n){let t="THREE."+n.shift();lr?lr("log",t,...n):console.log(t,...n)}function ip(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=ip(n);let t="THREE."+n.shift();if(lr)lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=ip(n);let t="THREE."+n.shift();if(lr)lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ys(...n){let t=n.join(" ");t in Gf||(Gf[t]=!0,ee(...n))}function sp(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Ti(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function ou(n,t){return(n%t+t)%t}function P0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function I0(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function R0(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function L0(n,t=1){return t-Math.abs(ou(n,t*2)-t)}function N0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function D0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function O0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function F0(n,t){return n+Math.random()*(t-n)}function U0(n){return n*(.5-Math.random())}function B0(n){n!==void 0&&(Xf=n);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function k0(n){return n*sr}function z0(n){return n*cr}function V0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function H0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function G0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function X0(n,t,e,i,s){let o=Math.cos,c=Math.sin,l=o(e/2),a=c(e/2),f=o((t+i)/2),d=c((t+i)/2),g=o((t-i)/2),p=c((t-i)/2),m=o((i-t)/2),y=c((i-t)/2);switch(s){case"XYX":n.set(l*d,a*g,a*p,l*f);break;case"YZY":n.set(a*p,l*d,a*g,l*f);break;case"ZXZ":n.set(a*g,a*p,l*d,l*f);break;case"XZX":n.set(l*d,a*y,a*m,l*f);break;case"YXY":n.set(a*m,l*d,a*y,l*f);break;case"ZYZ":n.set(a*y,a*m,l*d,l*f);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function W0(){let n={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Re&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Re&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vo]:{primaries:t,whitePoint:i,transfer:_o,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function rh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function dh(n,t,e,i,s){for(let o=0,c=n.length-3;o<=c;o+=3){ms.fromArray(n,o);let l=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),a=t.dot(ms),f=e.dot(ms),d=i.dot(ms);if(Math.max(-Math.max(a,f,d),Math.min(a,f,d))>l)return!1}return!0}function Ta(n,t,e,i,s,o){tr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(fo.x=o*tr.x-s*tr.y,fo.y=s*tr.x+o*tr.y):fo.copy(tr),n.copy(t),n.x+=fo.x,n.y+=fo.y,n.applyMatrix4(ap)}function ag(n,t,e,i,s,o,c,l){let a;if(t.side===wn?a=i.intersectTriangle(c,o,s,!0,l):a=i.intersectTriangle(s,o,c,t.side===Ki,l),a===null)return null;Da.copy(l),Da.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Da);return f<e.near||f>e.far?null:{distance:f,point:Da.clone(),object:n}}function Oa(n,t,e,i,s,o,c,l,a,f){n.getVertexPosition(l,Ia),n.getVertexPosition(a,Ra),n.getVertexPosition(f,La);let d=ag(n,t,e,i,Ia,Ra,La,od);if(d){let g=new nt;hi.getBarycoord(od,Ia,Ra,La,g),s&&(d.uv=hi.getInterpolatedAttribute(s,l,a,f,g,new Jt)),o&&(d.uv1=hi.getInterpolatedAttribute(o,l,a,f,g,new Jt)),c&&(d.normal=hi.getInterpolatedAttribute(c,l,a,f,g,new nt),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:a,c:f,normal:new nt,materialIndex:0};hi.getNormal(Ia,Ra,La,p.normal),d.face=p,d.barycoord=g}return d}function Ba(n,t,e,i,s,o,c){let l=n.geometry.attributes.position;if(hl.fromBufferAttribute(l,s),ul.fromBufferAttribute(l,o),e.distanceSqToSegment(hl,ul,_h,ld)>i)return;_h.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(_h);if(!(f<t.near||f>t.far))return{distance:f,point:ld.clone().applyMatrix4(n.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:n}}function cg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=lp(n,0,s,e,!0),c=[];if(!o||o.next===o.prev)return c;let l,a,f;if(i&&(o=pg(n,t,o,e)),n.length>80*e){l=n[0],a=n[1];let d=l,g=a;for(let p=e;p<s;p+=e){let m=n[p],y=n[p+1];m<l&&(l=m),y<a&&(a=y),m>d&&(d=m),y>g&&(g=y)}f=Math.max(d-l,g-a),f=f!==0?32767/f:0}return Lo(o,c,e,l,a,f,0),c}function lp(n,t,e,i,s){let o;if(s===Eg(n,t,e,i)>0)for(let c=t;c<e;c+=i)o=ud(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=ud(c/i|0,n[c],n[c+1],o);return o&&gr(o,o.next)&&(Do(o),o=o.next),o}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gr(e,e.next)||$e(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Lo(n,t,e,i,s,o,c){if(!n)return;!c&&o&&vg(n,i,s,o);let l=n;for(;n.prev!==n.next;){let a=n.prev,f=n.next;if(o?ug(n,i,s,o):hg(n)){t.push(a.i,n.i,f.i),Do(n),n=f.next,l=f.next;continue}if(n=f,n===l){c?c===1?(n=fg(Ss(n),t),Lo(n,t,e,i,s,o,2)):c===2&&dg(n,t,e,i,s,o):Lo(Ss(n),t,e,i,s,o,1);break}}}function hg(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,o=e.x,c=i.x,l=t.y,a=e.y,f=i.y,d=Math.min(s,o,c),g=Math.min(l,a,f),p=Math.max(s,o,c),m=Math.max(l,a,f),y=i.next;for(;y!==t;){if(y.x>=d&&y.x<=p&&y.y>=g&&y.y<=m&&go(s,l,o,a,c,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function ug(n,t,e,i){let s=n.prev,o=n,c=n.next;if($e(s,o,c)>=0)return!1;let l=s.x,a=o.x,f=c.x,d=s.y,g=o.y,p=c.y,m=Math.min(l,a,f),y=Math.min(d,g,p),b=Math.max(l,a,f),v=Math.max(d,g,p),_=Ph(m,y,t,e,i),T=Ph(b,v,t,e,i),C=n.prevZ,S=n.nextZ;for(;C&&C.z>=_&&S&&S.z<=T;){if(C.x>=m&&C.x<=b&&C.y>=y&&C.y<=v&&C!==s&&C!==c&&go(l,d,a,g,f,p,C.x,C.y)&&$e(C.prev,C,C.next)>=0||(C=C.prevZ,S.x>=m&&S.x<=b&&S.y>=y&&S.y<=v&&S!==s&&S!==c&&go(l,d,a,g,f,p,S.x,S.y)&&$e(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;C&&C.z>=_;){if(C.x>=m&&C.x<=b&&C.y>=y&&C.y<=v&&C!==s&&C!==c&&go(l,d,a,g,f,p,C.x,C.y)&&$e(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;S&&S.z<=T;){if(S.x>=m&&S.x<=b&&S.y>=y&&S.y<=v&&S!==s&&S!==c&&go(l,d,a,g,f,p,S.x,S.y)&&$e(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!gr(i,s)&&hp(i,e,e.next,s)&&No(i,s)&&No(s,i)&&(t.push(i.i,e.i,s.i),Do(e),Do(e.next),e=n=s),e=e.next}while(e!==n);return Ss(e)}function dg(n,t,e,i,s,o){let c=n;do{let l=c.next.next;for(;l!==c.prev;){if(c.i!==l.i&&Mg(c,l)){let a=up(c,l);c=Ss(c,c.next),a=Ss(a,a.next),Lo(c,t,e,i,s,o,0),Lo(a,t,e,i,s,o,0);return}l=l.next}c=c.next}while(c!==n)}function pg(n,t,e,i){let s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o]*i,a=o<c-1?t[o+1]*i:n.length,f=lp(n,l,a,i,!1);f===f.next&&(f.steiner=!0),s.push(bg(f))}s.sort(mg);for(let o=0;o<s.length;o++)e=gg(s[o],e);return e}function mg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function gg(n,t){let e=xg(n,t);if(!e)return t;let i=up(e,n);return Ss(i,i.next),Ss(e,e.next)}function xg(n,t){let e=t,i=n.x,s=n.y,o=-1/0,c;if(gr(n,e))return e;do{if(gr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,c=e.x<e.next.x?e:e.next,g===i))return c}e=e.next}while(e!==t);if(!c)return null;let l=c,a=c.x,f=c.y,d=1/0;e=c;do{if(i>=e.x&&e.x>=a&&i!==e.x&&cp(s<f?i:o,s,a,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);No(e,n)&&(g<d||g===d&&(e.x>c.x||e.x===c.x&&yg(c,e)))&&(c=e,d=g)}e=e.next}while(e!==l);return c}function yg(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function vg(n,t,e,i){let s=n;do s.z===0&&(s.z=Ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_g(s)}function _g(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let c=i,l=0;for(let f=0;f<e&&(l++,c=c.nextZ,!!c);f++);let a=e;for(;l>0||a>0&&c;)l!==0&&(a===0||!c||i.z<=c.z)?(s=i,i=i.nextZ,l--):(s=c,c=c.nextZ,a--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=c}o.nextZ=null,e*=2}while(t>1);return n}function Ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cp(n,t,e,i,s,o,c,l){return(s-c)*(t-l)>=(n-c)*(o-l)&&(n-c)*(i-l)>=(e-c)*(t-l)&&(e-c)*(o-l)>=(s-c)*(i-l)}function go(n,t,e,i,s,o,c,l){return!(n===c&&t===l)&&cp(n,t,e,i,s,o,c,l)}function Mg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Sg(n,t)&&(No(n,t)&&No(t,n)&&wg(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||gr(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gr(n,t){return n.x===t.x&&n.y===t.y}function hp(n,t,e,i){let s=Ga($e(n,t,e)),o=Ga($e(n,t,i)),c=Ga($e(e,i,n)),l=Ga($e(e,i,t));return!!(s!==o&&c!==l||s===0&&Ha(n,e,t)||o===0&&Ha(n,i,t)||c===0&&Ha(e,n,i)||l===0&&Ha(e,t,i))}function Ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ga(n){return n>0?1:n<0?-1:0}function Sg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function No(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function wg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function up(n,t){let e=Ih(n.i,n.x,n.y),i=Ih(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function ud(n,t,e,i){let s=Ih(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ih(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(n,t,e,i){let s=0;for(let o=t,c=e-i;o<e;o+=i)s+=(n[c]-n[o])*(n[o+1]+n[c+1]),c=o;return s}function fd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(pd(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let o=[];for(let c=0,l=s.length;c<l;c++)o[c]=s[c].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}function er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Mh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function dp(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function Pg(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Ig(n,t,e,i,s){let o=(n-t)/(s-t);for(let c=0;c<8;c++){let l=dp(o,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Pg(o,t,e,i,s);if(Math.abs(a)<1e-10)break;o=Math.max(0,Math.min(1,o-l/a))}return o}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function bd(n,t){return n.distance-t.distance}function Dh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let c=0,l=o.length;c<l;c++)Dh(o[c],t,e,!0)}}function uu(n,t,e,i){let s=kg(i);switch(e){case eu:return n*t;case iu:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case Fl:return n*t*2/s.components*s.byteLength;case nu:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case Bl:case zl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:case Wl:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:case Qo:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ta:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(n){switch(n){case Cn:case jh:return{byteLength:1,components:1};case Mr:case Kh:case si:return{byteLength:2,components:1};case Nl:case Dl:return{byteLength:2,components:4};case ni:case Ll:case ii:return{byteLength:4,components:1};case Qh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Ji,ji,Sd,Fh,wd,Yo,Ed,_r,Ki,wn,yn,pi,br,Uh,Bh,kh,Td,ws,Ad,Cd,Pd,Id,Rd,Ld,Nd,Dd,zh,Vh,Od,Fd,Ud,Bd,kd,zd,Vd,Hd,Gd,Za,Ja,ja,or,Ka,Qa,tl,el,Hh,Xd,Wd,ei,Gh,Xh,Wh,Yh,$h,qh,Zh,Jh,Qi,Es,Pl,Il,$o,nl,ui,il,ln,Yd,qo,fn,Rl,ts,Cn,jh,Kh,Mr,Ll,ni,ii,si,Nl,Dl,Sr,Qh,tu,eu,nu,Xn,fi,es,iu,Ol,ns,Fl,Ul,Zo,Jo,jo,Ko,Bl,kl,zl,Vl,Hl,Gl,Xl,Wl,Yl,Qo,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,fc,ta,dc,yo,sl,$a,Eh,Th,Ah,Ch,$d,pc,qd,Pi,bn,vo,_o,Re,qa,Zd,Jd,jd,Kd,mc,Qd,tp,gc,ep,su,Ts,ru,Kn,ar,Gf,lr,rp,Qn,mn,Xf,sr,cr,au,Jt,Dn,nt,th,Wf,ue,eh,Yf,$f,be,Vs,rl,Y0,hr,$0,ih,Mn,Xe,ol,An,So,al,Ne,Hs,qn,q0,Z0,Ui,xa,In,qf,Zf,Ci,ur,J0,Jf,Gs,bi,ya,ao,j0,K0,jf,Kf,Qf,td,Q0,Xs,sh,en,Nn,tg,fr,op,Bi,va,ae,gn,wo,Zn,Mi,oh,Si,Ws,Ys,ed,ah,lh,ch,hh,uh,fh,hi,Hi,wi,Jn,_a,$s,qs,Zs,ki,zi,ps,lo,ba,Ma,ms,Qe,Sa,eg,ke,Eo,To,ze,ng,co,ph,vs,ig,Hn,mh,Js,Rn,ho,an,He,ll,_n,Ao,gh,sg,rg,Ln,og,di,dr,js,uo,Ks,Qs,tr,fo,ap,wa,po,Ea,nd,xh,id,Co,Ei,yh,Aa,Ca,Gi,On,sd,gs,Pa,rd,Ia,Ra,La,vh,Na,od,Da,we,cl,xs,lg,Fa,pr,ti,hl,ul,ad,mo,Ua,_h,ld,_s,cd,hd,bs,Po,Io,Xi,fl,Ro,Wi,Gn,Ms,ka,za,bh,Va,mr,Rh,Oo,Fo,Uo,Yi,fp,Ag,Cg,Fn,dl,Sn,pl,ml,Bo,$i,gl,xl,yl,vl,Un,qi,_l,bl,Ml,ko,Zi,Sl,wl,pp,El,zo,Vo,Sh,gd,xd,Tl,Xa,Wa,ci,Ho,Vi,yd,vd,xn,xr,Lh,yr,nr,ir,Al,Cl,cu,Rg,hu,Lg,Ng,Dg,Og,Fg,Ug,Bg,Nh,Ve,JS,_d,Go,vr,Oh,Md,Ya,wh,Xo,Wo,fu=le(()=>{Ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sd=0,Fh=1,wd=2,Yo=1,Ed=2,_r=3,Ki=0,wn=1,yn=2,pi=0,br=1,Uh=2,Bh=3,kh=4,Td=5,ws=100,Ad=101,Cd=102,Pd=103,Id=104,Rd=200,Ld=201,Nd=202,Dd=203,zh=204,Vh=205,Od=206,Fd=207,Ud=208,Bd=209,kd=210,zd=211,Vd=212,Hd=213,Gd=214,Za=0,Ja=1,ja=2,or=3,Ka=4,Qa=5,tl=6,el=7,Hh=0,Xd=1,Wd=2,ei=0,Gh=1,Xh=2,Wh=3,Yh=4,$h=5,qh=6,Zh=7,Jh=300,Qi=301,Es=302,Pl=303,Il=304,$o=306,nl=1e3,ui=1001,il=1002,ln=1003,Yd=1004,qo=1005,fn=1006,Rl=1007,ts=1008,Cn=1009,jh=1010,Kh=1011,Mr=1012,Ll=1013,ni=1014,ii=1015,si=1016,Nl=1017,Dl=1018,Sr=1020,Qh=35902,tu=35899,eu=1021,nu=1022,Xn=1023,fi=1026,es=1027,iu=1028,Ol=1029,ns=1030,Fl=1031,Ul=1033,Zo=33776,Jo=33777,jo=33778,Ko=33779,Bl=35840,kl=35841,zl=35842,Vl=35843,Hl=36196,Gl=37492,Xl=37496,Wl=37488,Yl=37489,Qo=37490,$l=37491,ql=37808,Zl=37809,Jl=37810,jl=37811,Kl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,ta=36285,dc=36286,yo=2300,sl=2301,$a=2302,Eh=2303,Th=2400,Ah=2401,Ch=2402,$d=3200,pc=0,qd=1,Pi="",bn="srgb",vo="srgb-linear",_o="linear",Re="srgb",qa=7680,Zd=519,Jd=512,jd=513,Kd=514,mc=515,Qd=516,tp=517,gc=518,ep=519,su=35044,Ts=35048,ru="300 es",Kn=2e3,ar=2001;Gf={},lr=null;rp={[Za]:Ja,[ja]:tl,[Ka]:el,[or]:Qa,[Ja]:Za,[tl]:ja,[el]:Ka,[Qa]:or},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,sr=Math.PI/180,cr=180/Math.PI;au={DEG2RAD:sr,RAD2DEG:cr,generateUUID:Ti,clamp:ve,euclideanModulo:ou,mapLinear:P0,inverseLerp:I0,lerp:xo,damp:R0,pingpong:L0,smoothstep:N0,smootherstep:D0,randInt:O0,randFloat:F0,randFloatSpread:U0,seededRandom:B0,degToRad:k0,radToDeg:z0,isPowerOfTwo:V0,ceilPowerOfTwo:H0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:X0,normalize:Le,denormalize:jn},Jt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*i-c*s+t.x,this.y=o*s+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,c,l){let a=i[s+0],f=i[s+1],d=i[s+2],g=i[s+3],p=o[c+0],m=o[c+1],y=o[c+2],b=o[c+3];if(g!==b||a!==p||f!==m||d!==y){let v=a*p+f*m+d*y+g*b;v<0&&(p=-p,m=-m,y=-y,b=-b,v=-v);let _=1-l;if(v<.9995){let T=Math.acos(v),C=Math.sin(T);_=Math.sin(_*T)/C,l=Math.sin(l*T)/C,a=a*_+p*l,f=f*_+m*l,d=d*_+y*l,g=g*_+b*l}else{a=a*_+p*l,f=f*_+m*l,d=d*_+y*l,g=g*_+b*l;let T=1/Math.sqrt(a*a+f*f+d*d+g*g);a*=T,f*=T,d*=T,g*=T}}t[e]=a,t[e+1]=f,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,c){let l=i[s],a=i[s+1],f=i[s+2],d=i[s+3],g=o[c],p=o[c+1],m=o[c+2],y=o[c+3];return t[e]=l*y+d*g+a*m-f*p,t[e+1]=a*y+d*p+f*g-l*m,t[e+2]=f*y+d*m+l*p-a*g,t[e+3]=d*y-l*g-a*p-f*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,c=t._order,l=Math.cos,a=Math.sin,f=l(i/2),d=l(s/2),g=l(o/2),p=a(i/2),m=a(s/2),y=a(o/2);switch(c){case"XYZ":this._x=p*d*g+f*m*y,this._y=f*m*g-p*d*y,this._z=f*d*y+p*m*g,this._w=f*d*g-p*m*y;break;case"YXZ":this._x=p*d*g+f*m*y,this._y=f*m*g-p*d*y,this._z=f*d*y-p*m*g,this._w=f*d*g+p*m*y;break;case"ZXY":this._x=p*d*g-f*m*y,this._y=f*m*g+p*d*y,this._z=f*d*y+p*m*g,this._w=f*d*g-p*m*y;break;case"ZYX":this._x=p*d*g-f*m*y,this._y=f*m*g+p*d*y,this._z=f*d*y-p*m*g,this._w=f*d*g+p*m*y;break;case"YZX":this._x=p*d*g+f*m*y,this._y=f*m*g+p*d*y,this._z=f*d*y-p*m*g,this._w=f*d*g-p*m*y;break;case"XZY":this._x=p*d*g-f*m*y,this._y=f*m*g-p*d*y,this._z=f*d*y+p*m*g,this._w=f*d*g+p*m*y;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],c=e[1],l=e[5],a=e[9],f=e[2],d=e[6],g=e[10],p=i+l+g;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-a)*m,this._y=(o-f)*m,this._z=(c-s)*m}else if(i>l&&i>g){let m=2*Math.sqrt(1+i-l-g);this._w=(d-a)/m,this._x=.25*m,this._y=(s+c)/m,this._z=(o+f)/m}else if(l>g){let m=2*Math.sqrt(1+l-i-g);this._w=(o-f)/m,this._x=(s+c)/m,this._y=.25*m,this._z=(a+d)/m}else{let m=2*Math.sqrt(1+g-i-l);this._w=(c-s)/m,this._x=(o+f)/m,this._y=(a+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=e._x,a=e._y,f=e._z,d=e._w;return this._x=i*d+c*l+s*f-o*a,this._y=s*d+c*a+o*l-i*f,this._z=o*d+c*f+i*a-s*l,this._w=c*d-i*l-s*a-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,o=-o,c=-c,l=-l);let a=1-e;if(l<.9995){let f=Math.acos(l),d=Math.sin(f);a=Math.sin(a*f)/d,e=Math.sin(e*f)/d,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,c=t.y,l=t.z,a=t.w,f=2*(c*s-l*i),d=2*(l*e-o*s),g=2*(o*i-c*e);return this.x=e+a*f+c*g-l*d,this.y=i+a*d+l*f-o*g,this.z=s+a*g+o*d-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,c=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*c-i*a,this.z=i*l-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new nt,Wf=new Dn,ue=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,o,c,l,a,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f)}set(t,e,i,s,o,c,l,a,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=a,d[6]=i,d[7]=c,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[3],a=i[6],f=i[1],d=i[4],g=i[7],p=i[2],m=i[5],y=i[8],b=s[0],v=s[3],_=s[6],T=s[1],C=s[4],S=s[7],L=s[2],E=s[5],A=s[8];return o[0]=c*b+l*T+a*L,o[3]=c*v+l*C+a*E,o[6]=c*_+l*S+a*A,o[1]=f*b+d*T+g*L,o[4]=f*v+d*C+g*E,o[7]=f*_+d*S+g*A,o[2]=p*b+m*T+y*L,o[5]=p*v+m*C+y*E,o[8]=p*_+m*S+y*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8];return e*c*d-e*l*f-i*o*d+i*l*a+s*o*f-s*c*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=d*c-l*f,p=l*a-d*o,m=f*o-c*a,y=e*g+i*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=g*b,t[1]=(s*f-d*i)*b,t[2]=(l*i-s*c)*b,t[3]=p*b,t[4]=(d*e-s*a)*b,t[5]=(s*o-l*e)*b,t[6]=m*b,t[7]=(i*a-f*e)*b,t[8]=(c*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,c,l){let a=Math.cos(o),f=Math.sin(o);return this.set(i*a,i*f,-i*(a*c+f*l)+c+t,-s*f,s*a,-s*(-f*c+a*l)+l+e,0,0,1),this}scale(t,e){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new ue,Yf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be=W0();rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=bo("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Ai(o[c]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,l=s.length;c<l;c++)s[c].isDataTexture?o.push(nh(s[c].image)):o.push(nh(s[c]))}else o=nh(s);i.url=o}return e||(t.images[this.uuid]=i),i}};$0=0,ih=new nt,Mn=class n extends Qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ui,s=ui,o=fn,c=ts,l=Xn,a=Cn,f=n.DEFAULT_ANISOTROPY,d=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ti(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nl:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nl:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Jh;Mn.DEFAULT_ANISOTROPY=1;Xe=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*i+c[11]*s+c[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,a=t.elements,f=a[0],d=a[4],g=a[8],p=a[1],m=a[5],y=a[9],b=a[2],v=a[6],_=a[10];if(Math.abs(d-p)<.01&&Math.abs(g-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+b)<.1&&Math.abs(y+v)<.1&&Math.abs(f+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(f+1)/2,S=(m+1)/2,L=(_+1)/2,E=(d+p)/4,A=(g+b)/4,w=(y+v)/4;return C>S&&C>L?C<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(C),s=E/i,o=A/i):S>L?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=E/s,o=w/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=A/o,s=w/o),this.set(i,s,o,e),this}let T=Math.sqrt((v-y)*(v-y)+(g-b)*(g-b)+(p-d)*(p-d));return Math.abs(T)<.001&&(T=1),this.x=(v-y)/T,this.y=(g-b)/T,this.z=(p-d)/T,this.w=Math.acos((f+m+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},o=new Mn(s),c=i.count;for(let l=0;l<c;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},So=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},al=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ne=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,o,c,l,a,f,d,g,p,m,y,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f,d,g,p,m,y,b,v)}set(t,e,i,s,o,c,l,a,f,d,g,p,m,y,b,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=o,_[5]=c,_[9]=l,_[13]=a,_[2]=f,_[6]=d,_[10]=g,_[14]=p,_[3]=m,_[7]=y,_[11]=b,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),o=1/Hs.setFromMatrixColumn(t,1).length(),c=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,c=Math.cos(i),l=Math.sin(i),a=Math.cos(s),f=Math.sin(s),d=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let p=c*d,m=c*g,y=l*d,b=l*g;e[0]=a*d,e[4]=-a*g,e[8]=f,e[1]=m+y*f,e[5]=p-b*f,e[9]=-l*a,e[2]=b-p*f,e[6]=y+m*f,e[10]=c*a}else if(t.order==="YXZ"){let p=a*d,m=a*g,y=f*d,b=f*g;e[0]=p+b*l,e[4]=y*l-m,e[8]=c*f,e[1]=c*g,e[5]=c*d,e[9]=-l,e[2]=m*l-y,e[6]=b+p*l,e[10]=c*a}else if(t.order==="ZXY"){let p=a*d,m=a*g,y=f*d,b=f*g;e[0]=p-b*l,e[4]=-c*g,e[8]=y+m*l,e[1]=m+y*l,e[5]=c*d,e[9]=b-p*l,e[2]=-c*f,e[6]=l,e[10]=c*a}else if(t.order==="ZYX"){let p=c*d,m=c*g,y=l*d,b=l*g;e[0]=a*d,e[4]=y*f-m,e[8]=p*f+b,e[1]=a*g,e[5]=b*f+p,e[9]=m*f-y,e[2]=-f,e[6]=l*a,e[10]=c*a}else if(t.order==="YZX"){let p=c*a,m=c*f,y=l*a,b=l*f;e[0]=a*d,e[4]=b-p*g,e[8]=y*g+m,e[1]=g,e[5]=c*d,e[9]=-l*d,e[2]=-f*d,e[6]=m*g+y,e[10]=p-b*g}else if(t.order==="XZY"){let p=c*a,m=c*f,y=l*a,b=l*f;e[0]=a*d,e[4]=-g,e[8]=f*d,e[1]=p*g+b,e[5]=c*d,e[9]=m*g-y,e[2]=y*g-m,e[6]=l*d,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q0,t,Z0)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ui.crossVectors(i,In),Ui.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ui.crossVectors(i,In)),Ui.normalize(),xa.crossVectors(In,Ui),s[0]=Ui.x,s[4]=xa.x,s[8]=In.x,s[1]=Ui.y,s[5]=xa.y,s[9]=In.y,s[2]=Ui.z,s[6]=xa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[4],a=i[8],f=i[12],d=i[1],g=i[5],p=i[9],m=i[13],y=i[2],b=i[6],v=i[10],_=i[14],T=i[3],C=i[7],S=i[11],L=i[15],E=s[0],A=s[4],w=s[8],D=s[12],U=s[1],N=s[5],k=s[9],z=s[13],B=s[2],$=s[6],Y=s[10],tt=s[14],H=s[3],j=s[7],X=s[11],it=s[15];return o[0]=c*E+l*U+a*B+f*H,o[4]=c*A+l*N+a*$+f*j,o[8]=c*w+l*k+a*Y+f*X,o[12]=c*D+l*z+a*tt+f*it,o[1]=d*E+g*U+p*B+m*H,o[5]=d*A+g*N+p*$+m*j,o[9]=d*w+g*k+p*Y+m*X,o[13]=d*D+g*z+p*tt+m*it,o[2]=y*E+b*U+v*B+_*H,o[6]=y*A+b*N+v*$+_*j,o[10]=y*w+b*k+v*Y+_*X,o[14]=y*D+b*z+v*tt+_*it,o[3]=T*E+C*U+S*B+L*H,o[7]=T*A+C*N+S*$+L*j,o[11]=T*w+C*k+S*Y+L*X,o[15]=T*D+C*z+S*tt+L*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],c=t[1],l=t[5],a=t[9],f=t[13],d=t[2],g=t[6],p=t[10],m=t[14],y=t[3],b=t[7],v=t[11],_=t[15],T=a*m-f*p,C=l*m-f*g,S=l*p-a*g,L=c*m-f*d,E=c*p-a*d,A=c*g-l*d;return e*(b*T-v*C+_*S)-i*(y*T-v*L+_*E)+s*(y*C-b*L+_*A)-o*(y*S-b*E+v*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],a=t[2],f=t[6],d=t[10];return e*(c*d-l*f)-i*(o*d-l*a)+s*(o*f-c*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=t[9],p=t[10],m=t[11],y=t[12],b=t[13],v=t[14],_=t[15],T=e*l-i*c,C=e*a-s*c,S=e*f-o*c,L=i*a-s*l,E=i*f-o*l,A=s*f-o*a,w=d*b-g*y,D=d*v-p*y,U=d*_-m*y,N=g*v-p*b,k=g*_-m*b,z=p*_-m*v,B=T*z-C*k+S*N+L*U-E*D+A*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/B;return t[0]=(l*z-a*k+f*N)*$,t[1]=(s*k-i*z-o*N)*$,t[2]=(b*A-v*E+_*L)*$,t[3]=(p*E-g*A-m*L)*$,t[4]=(a*U-c*z-f*D)*$,t[5]=(e*z-s*U+o*D)*$,t[6]=(v*S-y*A-_*C)*$,t[7]=(d*A-p*S+m*C)*$,t[8]=(c*k-l*U+f*w)*$,t[9]=(i*U-e*k-o*w)*$,t[10]=(y*E-b*S+_*T)*$,t[11]=(g*S-d*E-m*T)*$,t[12]=(l*D-c*N-a*w)*$,t[13]=(e*N-i*D+s*w)*$,t[14]=(b*C-y*L-v*T)*$,t[15]=(d*L-g*C+p*T)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,c=t.x,l=t.y,a=t.z,f=o*c,d=o*l;return this.set(f*c+i,f*l-s*a,f*a+s*l,0,f*l+s*a,d*l+i,d*a-s*c,0,f*a-s*l,d*a+s*c,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,c){return this.set(1,i,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,c=e._y,l=e._z,a=e._w,f=o+o,d=c+c,g=l+l,p=o*f,m=o*d,y=o*g,b=c*d,v=c*g,_=l*g,T=a*f,C=a*d,S=a*g,L=i.x,E=i.y,A=i.z;return s[0]=(1-(b+_))*L,s[1]=(m+S)*L,s[2]=(y-C)*L,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(p+_))*E,s[6]=(v+T)*E,s[7]=0,s[8]=(y+C)*A,s[9]=(v-T)*A,s[10]=(1-(p+b))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let c=Hs.set(s[0],s[1],s[2]).length(),l=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();o<0&&(c=-c),qn.copy(this);let f=1/c,d=1/l,g=1/a;return qn.elements[0]*=f,qn.elements[1]*=f,qn.elements[2]*=f,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=g,qn.elements[9]*=g,qn.elements[10]*=g,e.setFromRotationMatrix(qn),i.x=c,i.y=l,i.z=a,this}makePerspective(t,e,i,s,o,c,l=Kn,a=!1){let f=this.elements,d=2*o/(e-t),g=2*o/(i-s),p=(e+t)/(e-t),m=(i+s)/(i-s),y,b;if(a)y=o/(c-o),b=c*o/(c-o);else if(l===Kn)y=-(c+o)/(c-o),b=-2*c*o/(c-o);else if(l===ar)y=-c/(c-o),b=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=g,f[9]=m,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,c,l=Kn,a=!1){let f=this.elements,d=2/(e-t),g=2/(i-s),p=-(e+t)/(e-t),m=-(i+s)/(i-s),y,b;if(a)y=1/(c-o),b=c/(c-o);else if(l===Kn)y=-2/(c-o),b=-(c+o)/(c-o);else if(l===ar)y=-1/(c-o),b=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=g,f[9]=0,f[13]=m,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new nt,qn=new Ne,q0=new nt(0,0,0),Z0=new nt(1,1,1),Ui=new nt,xa=new nt,In=new nt,qf=new Ne,Zf=new Dn,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],c=s[4],l=s[8],a=s[1],f=s[5],d=s[9],g=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(a,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,m),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,Jf=new nt,Gs=new Dn,bi=new Ne,ya=new nt,ao=new nt,j0=new nt,K0=new Dn,jf=new nt(1,0,0),Kf=new nt(0,1,0),Qf=new nt(0,0,1),td={type:"added"},Q0={type:"removed"},Xs={type:"childadded",child:null},sh={type:"childremoved",child:null},en=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Ci,i=new Dn,s=new nt(1,1,1);function o(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ue}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(ao,ya,this.up):bi.lookAt(ya,ao,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let c=0,l=o.length;c<l;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let f=0,d=a.length;f<d;f++){let g=a[f];o(t.shapes,g)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,f=this.material.length;a<f;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){let l=c(t.geometries),a=c(t.materials),f=c(t.textures),d=c(t.images),g=c(t.shapes),p=c(t.skeletons),m=c(t.animations),y=c(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function c(l){let a=[];for(let f in l){let d=l[f];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new nt(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Nn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,c=null,l=this._targetRay,a=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,i),_=this._getHandJoint(f,b);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let d=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],p=d.position.distanceTo(g.position),m=.02,y=.005;f.inputState.pinching&&p>m+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=m-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},va={h:0,s:0,l:0};ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=ou(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,c=2*i-o;this.r=rh(c,o,t+1/3),this.g=rh(c,o,t),this.b=rh(c,o,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function i(o){o!==void 0&&parseFloat(o)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],l=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let i=op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return be.workingToColorSpace(gn.copy(this),t),Math.round(ve(gn.r*255,0,255))*65536+Math.round(ve(gn.g*255,0,255))*256+Math.round(ve(gn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,o=gn.b,c=Math.max(i,s,o),l=Math.min(i,s,o),a,f,d=(l+c)/2;if(l===c)a=0,f=0;else{let g=c-l;switch(f=d<=.5?g/(c+l):g/(2-c-l),c){case i:a=(s-o)/g+(s<o?6:0);break;case s:a=(o-i)/g+2;break;case o:a=(i-s)/g+4;break}a/=6}return t.h=a,t.s=f,t.l=d,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=bn){be.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(va);let i=xo(Bi.h,va.h,e),s=xo(Bi.s,va.s,e),o=xo(Bi.l,va.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ae;ae.NAMES=op;wo=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new nt,Mi=new nt,oh=new nt,Si=new nt,Ws=new nt,Ys=new nt,ed=new nt,ah=new nt,lh=new nt,ch=new nt,hh=new Xe,uh=new Xe,fh=new Xe,hi=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Zn.subVectors(s,e),Mi.subVectors(i,e),oh.subVectors(t,e);let c=Zn.dot(Zn),l=Zn.dot(Mi),a=Zn.dot(oh),f=Mi.dot(Mi),d=Mi.dot(oh),g=c*f-l*l;if(g===0)return o.set(0,0,0),null;let p=1/g,m=(f*a-l*d)*p,y=(c*d-l*a)*p;return o.set(1-m-y,y,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,o,c,l,a){return this.getBarycoord(t,e,i,s,Si)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,Si.x),a.addScaledVector(c,Si.y),a.addScaledVector(l,Si.z),a)}static getInterpolatedAttribute(t,e,i,s,o,c){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(hh,o.x),c.addScaledVector(uh,o.y),c.addScaledVector(fh,o.z),c}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Mi.subVectors(t,e),Zn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Zn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,c,l;Ws.subVectors(s,i),Ys.subVectors(o,i),ah.subVectors(t,i);let a=Ws.dot(ah),f=Ys.dot(ah);if(a<=0&&f<=0)return e.copy(i);lh.subVectors(t,s);let d=Ws.dot(lh),g=Ys.dot(lh);if(d>=0&&g<=d)return e.copy(s);let p=a*g-d*f;if(p<=0&&a>=0&&d<=0)return c=a/(a-d),e.copy(i).addScaledVector(Ws,c);ch.subVectors(t,o);let m=Ws.dot(ch),y=Ys.dot(ch);if(y>=0&&m<=y)return e.copy(o);let b=m*f-a*y;if(b<=0&&f>=0&&y<=0)return l=f/(f-y),e.copy(i).addScaledVector(Ys,l);let v=d*y-m*g;if(v<=0&&g-d>=0&&m-y>=0)return ed.subVectors(o,s),l=(g-d)/(g-d+(m-y)),e.copy(s).addScaledVector(ed,l);let _=1/(v+b+p);return c=b*_,l=p*_,e.copy(i).addScaledVector(Ws,c).addScaledVector(Ys,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,l=o.count;c<l;c++)t.isMesh===!0?t.getVertexPosition(c,Jn):Jn.fromBufferAttribute(o,c),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),ba.subVectors(this.max,lo),$s.subVectors(t.a,lo),qs.subVectors(t.b,lo),Zs.subVectors(t.c,lo),ki.subVectors(qs,$s),zi.subVectors(Zs,qs),ps.subVectors($s,Zs);let e=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-ps.z,ps.y,ki.z,0,-ki.x,zi.z,0,-zi.x,ps.z,0,-ps.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-ps.y,ps.x,0];return!dh(e,$s,qs,Zs,ba)||(e=[1,0,0,0,1,0,0,0,1],!dh(e,$s,qs,Zs,ba))?!1:(Ma.crossVectors(ki,zi),e=[Ma.x,Ma.y,Ma.z],dh(e,$s,qs,Zs,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Jn=new nt,_a=new Hi,$s=new nt,qs=new nt,Zs=new nt,ki=new nt,zi=new nt,ps=new nt,lo=new nt,ba=new nt,Ma=new nt,ms=new nt;Qe=new nt,Sa=new Jt,eg=0,ke=class extends Qn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},Eo=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}},To=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ze=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},ng=new Hi,co=new nt,ph=new nt,vs=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ng.setFromPoints(t).getCenter(i);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(ph)),this.expandByPoint(co.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ig=0,Hn=new Ne,mh=new en,Js=new nt,Rn=new Hi,ho=new Hi,an=new nt,He=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A0(t)?To:Eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ue().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let c=t[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Rn.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let o=0,c=e.length;o<c;o++){let l=e[o];ho.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(Rn.min,ho.min),Rn.expandByPoint(an),an.addVectors(Rn.max,ho.max),Rn.expandByPoint(an)):(Rn.expandByPoint(ho.min),Rn.expandByPoint(ho.max))}Rn.getCenter(i);let s=0;for(let o=0,c=t.count;o<c;o++)an.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(an));if(e)for(let o=0,c=e.length;o<c;o++){let l=e[o],a=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)an.fromBufferAttribute(l,f),a&&(Js.fromBufferAttribute(t,f),an.add(Js)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));let l=[],a=[];for(let w=0;w<i.count;w++)l[w]=new nt,a[w]=new nt;let f=new nt,d=new nt,g=new nt,p=new Jt,m=new Jt,y=new Jt,b=new nt,v=new nt;function _(w,D,U){f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),g.fromBufferAttribute(i,U),p.fromBufferAttribute(o,w),m.fromBufferAttribute(o,D),y.fromBufferAttribute(o,U),d.sub(f),g.sub(f),m.sub(p),y.sub(p);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(b.copy(d).multiplyScalar(y.y).addScaledVector(g,-m.y).multiplyScalar(N),v.copy(g).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(N),l[w].add(b),l[D].add(b),l[U].add(b),a[w].add(v),a[D].add(v),a[U].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let w=0,D=T.length;w<D;++w){let U=T[w],N=U.start,k=U.count;for(let z=N,B=N+k;z<B;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let C=new nt,S=new nt,L=new nt,E=new nt;function A(w){L.fromBufferAttribute(s,w),E.copy(L);let D=l[w];C.copy(D),C.sub(L.multiplyScalar(L.dot(D))).normalize(),S.crossVectors(E,D);let N=S.dot(a[w])<0?-1:1;c.setXYZW(w,C.x,C.y,C.z,N)}for(let w=0,D=T.length;w<D;++w){let U=T[w],N=U.start,k=U.count;for(let z=N,B=N+k;z<B;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new nt,o=new nt,c=new nt,l=new nt,a=new nt,f=new nt,d=new nt,g=new nt;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),b=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,b),c.fromBufferAttribute(e,v),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),l.fromBufferAttribute(i,y),a.fromBufferAttribute(i,b),f.fromBufferAttribute(i,v),l.add(d),a.add(d),f.add(d),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(b,a.x,a.y,a.z),i.setXYZ(v,f.x,f.y,f.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(l,a){let f=l.array,d=l.itemSize,g=l.normalized,p=new f.constructor(a.length*d),m=0,y=0;for(let b=0,v=a.length;b<v;b++){l.isInterleavedBufferAttribute?m=a[b]*l.data.stride+l.offset:m=a[b]*d;for(let _=0;_<d;_++)p[y++]=f[m++]}return new ke(p,d,g)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],f=t(a,i);e.setAttribute(l,f)}let o=this.morphAttributes;for(let l in o){let a=[],f=o[l];for(let d=0,g=f.length;d<g;d++){let p=f[d],m=t(p,i);a.push(m)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,a=c.length;l<a;l++){let f=c[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let f in a)a[f]!==void 0&&(t[f]=a[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let f=i[a];t.data.attributes[a]=f.toJSON(t.data)}let s={},o=!1;for(let a in this.morphAttributes){let f=this.morphAttributes[a],d=[];for(let g=0,p=f.length;g<p;g++){let m=f[g];d.push(m.toJSON(t.data))}d.length>0&&(s[a]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],g=o[f];for(let p=0,m=g.length;p<m;p++)d.push(g[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,d=c.length;f<d;f++){let g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ll=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},_n=new nt,Ao=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gh=new nt,sg=new nt,rg=new ue,Ln=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gh.subVectors(i,e).cross(sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(gh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(s,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rg.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},og=0,di=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=br,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Vh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let c=[];for(let l in o){let a=o[l];delete a.metadata,c.push(a)}return c}if(e){let o=s(t.textures),c=s(t.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dr=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uo=new nt,Ks=new nt,Qs=new nt,tr=new Jt,fo=new Jt,ap=new Ne,wa=new nt,po=new nt,Ea=new nt,nd=new Jt,xh=new Jt,id=new Jt,Co=class extends en{constructor(t=new dr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ll(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ao(i,3,0,!1)),js.setAttribute("uv",new Ao(i,2,3,!1))}this.geometry=js,this.material=t,this.center=new Jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),ap.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let c=this.center;Ta(wa.set(-.5,-.5,0),Qs,c,Ks,s,o),Ta(po.set(.5,-.5,0),Qs,c,Ks,s,o),Ta(Ea.set(.5,.5,0),Qs,c,Ks,s,o),nd.set(0,0),xh.set(1,0),id.set(1,1);let l=t.ray.intersectTriangle(wa,po,Ea,!1,uo);if(l===null&&(Ta(po.set(-.5,.5,0),Qs,c,Ks,s,o),xh.set(0,1),l=t.ray.intersectTriangle(wa,Ea,po,!1,uo),l===null))return;let a=t.ray.origin.distanceTo(uo);a<t.near||a>t.far||e.push({distance:a,point:uo.clone(),uv:hi.getInterpolation(uo,wa,po,Ea,nd,xh,id,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ei=new nt,yh=new nt,Aa=new nt,Ca=new nt,Gi=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yh.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(yh);let o=t.distanceTo(e)*.5,c=-this.direction.dot(Aa),l=Ca.dot(this.direction),a=-Ca.dot(Aa),f=Ca.lengthSq(),d=Math.abs(1-c*c),g,p,m,y;if(d>0)if(g=c*a-l,p=c*l-a,y=o*d,g>=0)if(p>=-y)if(p<=y){let b=1/d;g*=b,p*=b,m=g*(g+c*p+2*l)+p*(c*g+p+2*a)+f}else p=o,g=Math.max(0,-(c*p+l)),m=-g*g+p*(p+2*a)+f;else p=-o,g=Math.max(0,-(c*p+l)),m=-g*g+p*(p+2*a)+f;else p<=-y?(g=Math.max(0,-(-c*o+l)),p=g>0?-o:Math.min(Math.max(-o,-a),o),m=-g*g+p*(p+2*a)+f):p<=y?(g=0,p=Math.min(Math.max(-o,-a),o),m=p*(p+2*a)+f):(g=Math.max(0,-(c*o+l)),p=g>0?o:Math.min(Math.max(-o,-a),o),m=-g*g+p*(p+2*a)+f);else p=c>0?-o:o,g=Math.max(0,-(c*p+l)),m=-g*g+p*(p+2*a)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(yh).addScaledVector(Aa,p),m}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,o=t.radius*t.radius;if(s>o)return null;let c=Math.sqrt(o-s),l=i-c,a=i+c;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,c,l,a,f=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(o=(t.min.y-p.y)*d,c=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,c=(t.min.y-p.y)*d),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),g>=0?(l=(t.min.z-p.z)*g,a=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,a=(t.min.z-p.z)*g),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,o){let c=this.origin,l=this.direction,a=l.x,f=l.y,d=l.z,g=t.x-c.x,p=t.y-c.y,m=t.z-c.z,y=e.x-c.x,b=e.y-c.y,v=e.z-c.z,_=i.x-c.x,T=i.y-c.y,C=i.z-c.z,S=Math.abs(a),L=Math.abs(f),E=Math.abs(d),A,w,D,U,N,k,z,B,$,Y,tt,H;if(S>=L&&S>=E?(D=a,k=g,$=y,H=_,a>=0?(A=f,w=d,U=p,N=m,z=b,B=v,Y=T,tt=C):(A=d,w=f,U=m,N=p,z=v,B=b,Y=C,tt=T)):L>=E?(D=f,k=p,$=b,H=T,f>=0?(A=d,w=a,U=m,N=g,z=v,B=y,Y=C,tt=_):(A=a,w=d,U=g,N=m,z=y,B=v,Y=_,tt=C)):(D=d,k=m,$=v,H=C,d>=0?(A=a,w=f,U=g,N=p,z=y,B=b,Y=_,tt=T):(A=f,w=a,U=p,N=g,z=b,B=y,Y=T,tt=_)),D===0)return null;let j=A/D,X=w/D,it=1/D,gt=U-j*k,yt=N-X*k,Dt=z-j*$,Lt=B-X*$,Wt=Y-j*H,dt=tt-X*H,pt=Wt*Lt-dt*Dt,Ct=gt*dt-yt*Wt,Qt=Dt*yt-Lt*gt;if(s){if(pt<0||Ct<0||Qt<0)return null}else if((pt<0||Ct<0||Qt<0)&&(pt>0||Ct>0||Qt>0))return null;let Ft=pt+Ct+Qt;if(Ft===0)return null;let Kt=it*(pt*k+Ct*$+Qt*H);return(Ft>0?Kt<0:Kt>0)?null:this.at(Kt/Ft,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sd=new Ne,gs=new Gi,Pa=new vs,rd=new nt,Ia=new nt,Ra=new nt,La=new nt,vh=new nt,Na=new nt,od=new nt,Da=new nt,we=class extends en{constructor(t=new He,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Na.set(0,0,0);for(let a=0,f=o.length;a<f;a++){let d=l[a],g=o[a];d!==0&&(vh.fromBufferAttribute(g,t),c?Na.addScaledVector(vh,d):Na.addScaledVector(vh.sub(e),d))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(o),gs.copy(t.ray).recast(t.near),!(Pa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Pa,rd)===null||gs.origin.distanceToSquared(rd)>(t.far-t.near)**2))&&(sd.copy(o).invert(),gs.copy(t.ray).applyMatrix4(sd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,o=this.geometry,c=this.material,l=o.index,a=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,g=o.attributes.normal,p=o.groups,m=o.drawRange;if(l!==null)if(Array.isArray(c))for(let y=0,b=p.length;y<b;y++){let v=p[y],_=c[v.materialIndex],T=Math.max(v.start,m.start),C=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let S=T,L=C;S<L;S+=3){let E=l.getX(S),A=l.getX(S+1),w=l.getX(S+2);s=Oa(this,_,t,i,f,d,g,E,A,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let v=y,_=b;v<_;v+=3){let T=l.getX(v),C=l.getX(v+1),S=l.getX(v+2);s=Oa(this,c,t,i,f,d,g,T,C,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(c))for(let y=0,b=p.length;y<b;y++){let v=p[y],_=c[v.materialIndex],T=Math.max(v.start,m.start),C=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let S=T,L=C;S<L;S+=3){let E=S,A=S+1,w=S+2;s=Oa(this,_,t,i,f,d,g,E,A,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let v=y,_=b;v<_;v+=3){let T=v,C=v+1,S=v+2;s=Oa(this,c,t,i,f,d,g,T,C,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};cl=class extends Mn{constructor(t=null,e=1,i=1,s,o,c,l,a,f=ln,d=ln,g,p){super(null,c,l,a,f,d,s,o,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=new vs,lg=new Jt(.5,.5),Fa=new nt,pr=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,o=new Ln,c=new Ln){this.planes=[t,e,i,s,o,c]}set(t,e,i,s,o,c){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(c),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,o=t.elements,c=o[0],l=o[1],a=o[2],f=o[3],d=o[4],g=o[5],p=o[6],m=o[7],y=o[8],b=o[9],v=o[10],_=o[11],T=o[12],C=o[13],S=o[14],L=o[15];if(s[0].setComponents(f-c,m-d,_-y,L-T).normalize(),s[1].setComponents(f+c,m+d,_+y,L+T).normalize(),s[2].setComponents(f+l,m+g,_+b,L+C).normalize(),s[3].setComponents(f-l,m-g,_-b,L-C).normalize(),i)s[4].setComponents(a,p,v,S).normalize(),s[5].setComponents(f-a,m-p,_-v,L-S).normalize();else if(s[4].setComponents(f-a,m-p,_-v,L-S).normalize(),e===Kn)s[5].setComponents(f+a,m+p,_+v,L+S).normalize();else if(e===ar)s[5].setComponents(a,p,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=lg.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ti=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hl=new nt,ul=new nt,ad=new Ne,mo=new Gi,Ua=new vs,_h=new nt,ld=new nt,_s=class extends en{constructor(t=new He,e=new ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)hl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=hl.distanceTo(ul);t.setAttribute("lineDistance",new ze(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=o,t.ray.intersectsSphere(Ua)===!1)return;ad.copy(s).invert(),mo.copy(t.ray).applyMatrix4(ad);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let m=Math.max(0,c.start),y=Math.min(d.count,c.start+c.count);for(let b=m,v=y-1;b<v;b+=f){let _=d.getX(b),T=d.getX(b+1),C=Ba(this,t,mo,a,_,T,b);C&&e.push(C)}if(this.isLineLoop){let b=d.getX(y-1),v=d.getX(m),_=Ba(this,t,mo,a,b,v,y-1);_&&e.push(_)}}else{let m=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let b=m,v=y-1;b<v;b+=f){let _=Ba(this,t,mo,a,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=Ba(this,t,mo,a,y-1,m,y-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};cd=new nt,hd=new nt,bs=class extends _s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)cd.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cd.distanceTo(hd);t.setAttribute("lineDistance",new ze(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends Mn{constructor(t=[],e=Qi,i,s,o,c,l,a,f,d){super(t,e,i,s,o,c,l,a,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Io=class extends Mn{constructor(t,e,i,s,o,c,l,a,f){super(t,e,i,s,o,c,l,a,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends Mn{constructor(t,e,i=ni,s,o,c,l=ln,a=ln,f,d=fi,g=1){if(d!==fi&&d!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,o,c,l,a,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fl=class extends Xi{constructor(t,e=ni,i=Qi,s,o,c=ln,l=ln,a,f=fi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,o,c,l,a,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wi=class n extends He{constructor(t=1,e=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};let l=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let a=[],f=[],d=[],g=[],p=0,m=0;y("z","y","x",-1,-1,i,e,t,c,o,0),y("z","y","x",1,-1,i,e,-t,c,o,1),y("x","z","y",1,1,t,i,e,s,c,2),y("x","z","y",1,-1,t,i,-e,s,c,3),y("x","y","z",1,-1,t,e,i,s,o,4),y("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(g,2));function y(b,v,_,T,C,S,L,E,A,w,D){let U=S/A,N=L/w,k=S/2,z=L/2,B=E/2,$=A+1,Y=w+1,tt=0,H=0,j=new nt;for(let X=0;X<Y;X++){let it=X*N-z;for(let gt=0;gt<$;gt++){let yt=gt*U-k;j[b]=yt*T,j[v]=it*C,j[_]=B,f.push(j.x,j.y,j.z),j[b]=0,j[v]=0,j[_]=E>0?1:-1,d.push(j.x,j.y,j.z),g.push(gt/A),g.push(1-X/w),tt+=1}}for(let X=0;X<w;X++)for(let it=0;it<A;it++){let gt=p+it+$*X,yt=p+it+$*(X+1),Dt=p+(it+1)+$*(X+1),Lt=p+(it+1)+$*X;a.push(gt,yt,Lt),a.push(yt,Dt,Lt),H+=6}l.addGroup(m,H,D),m+=H,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gn=class n extends He{constructor(t=1,e=1,i=1,s=32,o=1,c=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:l,thetaLength:a};let f=this;s=Math.floor(s),o=Math.floor(o);let d=[],g=[],p=[],m=[],y=0,b=[],v=i/2,_=0;T(),c===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(m,2));function T(){let S=new nt,L=new nt,E=0,A=(e-t)/i;for(let w=0;w<=o;w++){let D=[],U=w/o,N=U*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,B=z*a+l,$=Math.sin(B),Y=Math.cos(B);L.x=N*$,L.y=-U*i+v,L.z=N*Y,g.push(L.x,L.y,L.z),S.set($,A,Y).normalize(),p.push(S.x,S.y,S.z),m.push(z,1-U),D.push(y++)}b.push(D)}for(let w=0;w<s;w++)for(let D=0;D<o;D++){let U=b[D][w],N=b[D+1][w],k=b[D+1][w+1],z=b[D][w+1];(t>0||D!==0)&&(d.push(U,N,z),E+=3),(e>0||D!==o-1)&&(d.push(N,k,z),E+=3)}f.addGroup(_,E,0),_+=E}function C(S){let L=y,E=new Jt,A=new nt,w=0,D=S===!0?t:e,U=S===!0?1:-1;for(let k=1;k<=s;k++)g.push(0,v*U,0),p.push(0,U,0),m.push(.5,.5),y++;let N=y;for(let k=0;k<=s;k++){let B=k/s*a+l,$=Math.cos(B),Y=Math.sin(B);A.x=D*Y,A.y=v*U,A.z=D*$,g.push(A.x,A.y,A.z),p.push(0,U,0),E.x=$*.5+.5,E.y=Y*.5*U+.5,m.push(E.x,E.y),y++}for(let k=0;k<s;k++){let z=L+k,B=N+k;S===!0?d.push(B,B+1,z):d.push(B+1,B,z),w+=3}f.addGroup(_,w,S===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class n extends Gn{constructor(t=1,e=1,i=32,s=1,o=!1,c=0,l=Math.PI*2){super(0,t,e,i,s,o,c,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=new nt,za=new nt,bh=new nt,Va=new hi,mr=class extends He{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),o=Math.cos(sr*e),c=t.getIndex(),l=t.getAttribute("position"),a=c?c.count:l.count,f=[0,0,0],d=["a","b","c"],g=new Array(3),p={},m=[];for(let y=0;y<a;y+=3){c?(f[0]=c.getX(y),f[1]=c.getX(y+1),f[2]=c.getX(y+2)):(f[0]=y,f[1]=y+1,f[2]=y+2);let{a:b,b:v,c:_}=Va;if(b.fromBufferAttribute(l,f[0]),v.fromBufferAttribute(l,f[1]),_.fromBufferAttribute(l,f[2]),Va.getNormal(bh),g[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,g[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,g[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let T=0;T<3;T++){let C=(T+1)%3,S=g[T],L=g[C],E=Va[d[T]],A=Va[d[C]],w=`${S}_${L}`,D=`${L}_${S}`;D in p&&p[D]?(bh.dot(p[D].normal)<=o&&(m.push(E.x,E.y,E.z),m.push(A.x,A.y,A.z)),p[D]=null):w in p||(p[w]={index0:f[T],index1:f[C],normal:bh.clone()})}}for(let y in p)if(p[y]){let{index0:b,index1:v}=p[y];ka.fromBufferAttribute(l,b),za.fromBufferAttribute(l,v),m.push(ka.x,ka.y,ka.z),m.push(za.x,za.y,za.z)}this.setAttribute("position",new ze(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Rh=class{static triangulate(t,e,i=2){return cg(t,e,i)}},Oo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];fd(t),dd(i,t);let c=t.length;e.forEach(fd);for(let a=0;a<e.length;a++)s.push(c),c+=e[a].length,dd(i,e[a]);let l=Rh.triangulate(i,s);for(let a=0;a<l.length;a+=3)o.push(l.slice(a,a+3));return o}};Fo=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,c=e/2,l=Math.floor(i),a=Math.floor(s),f=l+1,d=a+1,g=t/l,p=e/a,m=[],y=[],b=[],v=[];for(let _=0;_<d;_++){let T=_*p-c;for(let C=0;C<f;C++){let S=C*g-o;y.push(S,-T,0),b.push(0,0,1),v.push(C/l),v.push(1-_/a)}}for(let _=0;_<a;_++)for(let T=0;T<l;T++){let C=T+f*_,S=T+f*(_+1),L=T+1+f*(_+1),E=T+1+f*_;m.push(C,S,E),m.push(S,L,E)}this.setIndex(m),this.setAttribute("position",new ze(y,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Uo=class n extends He{constructor(t=.5,e=1,i=32,s=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],f=[],d=[],g=t,p=(e-t)/s,m=new nt,y=new Jt;for(let b=0;b<=s;b++){for(let v=0;v<=i;v++){let _=o+v/i*c;m.x=g*Math.cos(_),m.y=g*Math.sin(_),a.push(m.x,m.y,m.z),f.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,d.push(y.x,y.y)}g+=p}for(let b=0;b<s;b++){let v=b*(i+1);for(let _=0;_<i;_++){let T=_+v,C=T,S=T+i+1,L=T+i+2,E=T+1;l.push(C,S,E),l.push(S,L,E)}}this.setIndex(l),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Yi=class n extends He{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,c=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(c+l,Math.PI),f=0,d=[],g=new nt,p=new nt,m=[],y=[],b=[],v=[];for(let _=0;_<=i;_++){let T=[],C=_/i,S=c+C*l,L=t*Math.cos(S),E=Math.sqrt(t*t-L*L),A=0;_===0&&c===0?A=.5/e:_===i&&a===Math.PI&&(A=-.5/e);for(let w=0;w<=e;w++){let D=w/e,U=s+D*o;g.x=-E*Math.cos(U),g.y=L,g.z=E*Math.sin(U),y.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),v.push(D+A,1-C),T.push(f++)}d.push(T)}for(let _=0;_<i;_++)for(let T=0;T<e;T++){let C=d[_][T+1],S=d[_][T],L=d[_+1][T],E=d[_+1][T+1];(_!==0||c>0)&&m.push(C,S,E),(_!==i-1||a<Math.PI)&&m.push(S,L,E)}this.setIndex(m),this.setAttribute("position",new ze(y,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};fp={clone:As,merge:vn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bo=class extends ti{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};$i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let c;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=s,s=e[++i],t<s)break t}c=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(i=2,o=l);for(let a=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=o,o=e[--i-1],t>=o)break t}c=i,i=0;break e}break n}for(;i<c;){let l=i+c>>>1;t<e[l]?c=l:i=l+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=i[o+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,c=t+1,l=s[o],a=s[c];if(l===void 0)switch(this.getSettings_().endingStart){case Ah:o=t,l=2*e-i;break;case Ch:o=s.length-2,l=e+s[o]-s[o+1];break;default:o=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Ah:c=t,a=2*i-e;break;case Ch:c=1,a=i+s[1]-s[0];break;default:c=t-1,a=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(a-i),this._offsetPrev=o*d,this._offsetNext=c*d}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(i-e)/(s-e),b=y*y,v=b*y,_=-p*v+2*p*b-p*y,T=(1+p)*v+(-1.5-2*p)*b+(-.5+p)*y+1,C=(-1-m)*v+(1.5+m)*b+.5*y,S=m*v-m*b;for(let L=0;L!==l;++L)o[L]=_*c[d+L]+T*c[f+L]+C*c[a+L]+S*c[g+L];return o}},xl=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=(i-e)/(s-e),g=1-d;for(let p=0;p!==l;++p)o[p]=c[f+p]*g+c[a+p]*d;return o}},yl=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends $i{interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this.inTangents,g=this.outTangents;if(!d||!g){let y=(i-e)/(s-e),b=1-y;for(let v=0;v!==l;++v)o[v]=c[f+v]*b+c[a+v]*y;return o}let p=l*2,m=t-1;for(let y=0;y!==l;++y){let b=c[f+y],v=c[a+y],_=m*p+y*2,T=g[_],C=g[_+1],S=t*p+y*2,L=d[S],E=d[S+1],A=Ig(i,e,T,L,s);o[y]=dp(A,b,C,E,v)}return o}};Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Mh(t.settings)&&(i.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Mh(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,c=s-1;for(;o!==s&&i[o]<t;)++o;for(;c!==-1&&i[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let l=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*l,c*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let l=0;l!==o;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){ne("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(c!==null&&c>a){ne("KeyframeTrack: Out of order keys.",this,l,a,c),t=!1;break}c=a}if(s!==void 0&&C0(s))for(let l=0,a=s.length;l!==a;++l){let f=s[l];if(isNaN(f)){ne("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,o=t.length-1,c=1;for(let l=1;l<o;++l){let a=!1,f=t[l],d=t[l+1];if(f!==d&&(l!==1||f!==t[0]))if(s)a=!0;else{let g=l*i,p=g-i,m=g+i;for(let y=0;y!==i;++y){let b=e[g+y];if(b!==e[p+y]||b!==e[m+y]){a=!0;break}}}if(a){if(l!==c){t[c]=t[l];let g=l*i,p=c*i;for(let m=0;m!==i;++m)e[p+m]=e[g+m]}++c}}if(o>0){t[c]=t[o];for(let l=o*i,a=c*i,f=0;f!==i;++f)e[a+f]=e[l+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=sl;qi=class extends Un{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=yo;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;_l=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="color";bl=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";Ml=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),f=t*l;for(let d=f+l;f!==d;f+=4)Dn.slerpFlat(o,0,c,f-l,c,f,a);return o}},ko=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;Zi=class extends Un{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=yo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;Sl=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="vector";wl=class{constructor(t,e,i){let s=this,o=!1,c=0,l=0,a,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,o===!1&&s.onStart!==void 0&&s.onStart(d,c,l),o=!0},this.itemEnd=function(d){c++,s.onProgress!==void 0&&s.onProgress(d,c,l),c===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,g){return f.push(d,g),this},this.removeHandler=function(d){let g=f.indexOf(d);return g!==-1&&f.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=f.length;g<p;g+=2){let m=f[g],y=f[g+1];if(m.global&&(m.lastIndex=0),m.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new wl,El=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";zo=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vo=class extends zo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sh=new Ne,gd=new nt,xd=new nt,Tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,c=s?s.z/o.x:1,l=s?s.w/o.y:1,a=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xa=new nt,Wa=new Dn,ci=new nt,Ho=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,Wa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Wa,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Xa,Wa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Wa,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new nt,yd=new Jt,vd=new Jt,xn=class extends Ho{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,yd,vd),e.subVectors(vd,yd)}setViewOffset(t,e,i,s,o,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let a=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/a,e-=c.offsetY*i/f,s*=c.width/a,i*=c.height/f}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xr=class extends Ho{constructor(t=-1,e=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,c=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,c,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends Tl{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},nr=-90,ir=1,Al=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(nr,ir,t,e);s.layers=this.layers,this.add(s);let o=new xn(nr,ir,t,e);o.layers=this.layers,this.add(o);let c=new xn(nr,ir,t,e);c.layers=this.layers,this.add(c);let l=new xn(nr,ir,t,e);l.layers=this.layers,this.add(l);let a=new xn(nr,ir,t,e);a.layers=this.layers,this.add(a);let f=new xn(nr,ir,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,c,l,a]=e;for(let f of e)this.remove(f);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,c,l,a,f,d]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,p,m),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Cl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},cu="\\[\\]\\.:\\/",Rg=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",Lg="[^"+cu.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",hu),Dg=/(WCOD+)?/.source.replace("WCOD",Lg),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Ug=new RegExp("^"+Ng+Dg+Og+Fg+"$"),Bg=["material","materials","bones","map"],Nh=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Bg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let c=0;c<o.length;c++){let l=o[c];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[s];if(c===void 0){let f=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Nh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];JS=new Float32Array(1),_d=new Ne,Go=class{constructor(t,e,i=0,s=1/0){this.ray=new Gi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,i=[]){return Dh(t,this,i,e),i.sort(bd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Dh(t[s],this,i,e);return i.sort(bd),i}};vr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Oh=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}},Md=new nt,Xo=class extends en{constructor(t=new nt(0,0,1),e=new nt(0,0,0),i=1,s=16776960,o=i*.2,c=o*.2){super(),this.type="ArrowHelper",Ya===void 0&&(Ya=new He,Ya.setAttribute("position",new ze([0,0,0,0,1,0],3)),wh=new Ms(.5,1,5,1),wh.translate(0,-.5,0)),this.position.copy(e),this.line=new _s(Ya,new ti({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new we(wh,new On({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,o,c)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Md.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Md,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Wo=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Fp(){let n=null,t=!1,e=null,i=null;function s(o,c){i=n.requestAnimationFrame(s),e(o,c)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Vg(n){let t=new WeakMap;function e(l,a){let f=l.array,d=l.usage,g=f.byteLength,p=n.createBuffer();n.bindBuffer(a,p),n.bufferData(a,f,d),l.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function i(l,a,f){let d=a.array,g=a.updateRanges;if(n.bindBuffer(f,l),g.length===0)n.bufferSubData(f,0,d);else{g.sort((m,y)=>m.start-y.start);let p=0;for(let m=1;m<g.length;m++){let y=g[p],b=g[m];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++p,g[p]=b)}g.length=p+1;for(let m=0,y=g.length;m<y;m++){let b=g[m];n.bufferSubData(f,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function c(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,a));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,a),f.version=l.version}}return{get:s,remove:o,update:c}}function Sv(n,t,e,i,s,o){let c=new ae(0),l=s===!0?0:1,a,f,d=null,g=0,p=null;function m(T){let C=T.isScene===!0?T.background:null;if(C&&C.isTexture){let S=T.backgroundBlurriness>0;C=t.get(C,S)}return C}function y(T){let C=!1,S=m(T);S===null?v(c,l):S&&S.isColor&&(v(S,1),C=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(T,C){let S=m(C);S&&(S.isCubeTexture||S.mapping===$o)?(f===void 0&&(f=new we(new Wi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:As(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Up),f.material.toneMapped=be.getTransfer(S.colorSpace)!==Re,(d!==S||g!==S.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(a===void 0&&(a=new we(new Fo(2,2),new Fn({name:"BackgroundMaterial",uniforms:As(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=S,a.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,a.material.toneMapped=be.getTransfer(S.colorSpace)!==Re,S.matrixAutoUpdate===!0&&S.updateMatrix(),a.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function v(T,C){T.getRGB(xc,lu(n)),e.buffers.color.setClear(xc.r,xc.g,xc.b,C,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(T,C=1){c.set(T),l=C,v(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,v(c,l)},render:y,addToRenderList:b,dispose:_}}function wv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,c=!1;function l(N,k,z,B,$){let Y=!1,tt=g(N,B,z,k);o!==tt&&(o=tt,f(o.object)),Y=m(N,B,z,$),Y&&y(N,B,z,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(Y||c)&&(c=!1,S(N,k,z,B),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function a(){return n.createVertexArray()}function f(N){return n.bindVertexArray(N)}function d(N){return n.deleteVertexArray(N)}function g(N,k,z,B){let $=B.wireframe===!0,Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);let tt=N.isInstancedMesh===!0?N.id:0,H=Y[tt];H===void 0&&(H={},Y[tt]=H);let j=H[z.id];j===void 0&&(j={},H[z.id]=j);let X=j[$];return X===void 0&&(X=p(a()),j[$]=X),X}function p(N){let k=[],z=[],B=[];for(let $=0;$<e;$++)k[$]=0,z[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:B,object:N,attributes:{},index:null}}function m(N,k,z,B){let $=o.attributes,Y=k.attributes,tt=0,H=z.getAttributes();for(let j in H)if(H[j].location>=0){let it=$[j],gt=Y[j];if(gt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor)),it===void 0||it.attribute!==gt||gt&&it.data!==gt.data)return!0;tt++}return o.attributesNum!==tt||o.index!==B}function y(N,k,z,B){let $={},Y=k.attributes,tt=0,H=z.getAttributes();for(let j in H)if(H[j].location>=0){let it=Y[j];it===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let gt={};gt.attribute=it,it&&it.data&&(gt.data=it.data),$[j]=gt,tt++}o.attributes=$,o.attributesNum=tt,o.index=B}function b(){let N=o.newAttributes;for(let k=0,z=N.length;k<z;k++)N[k]=0}function v(N){_(N,0)}function _(N,k){let z=o.newAttributes,B=o.enabledAttributes,$=o.attributeDivisors;z[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),$[N]!==k&&(n.vertexAttribDivisor(N,k),$[N]=k)}function T(){let N=o.newAttributes,k=o.enabledAttributes;for(let z=0,B=k.length;z<B;z++)k[z]!==N[z]&&(n.disableVertexAttribArray(z),k[z]=0)}function C(N,k,z,B,$,Y,tt){tt===!0?n.vertexAttribIPointer(N,k,z,$,Y):n.vertexAttribPointer(N,k,z,B,$,Y)}function S(N,k,z,B){b();let $=B.attributes,Y=z.getAttributes(),tt=k.defaultAttributeValues;for(let H in Y){let j=Y[H];if(j.location>=0){let X=$[H];if(X===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){let it=X.normalized,gt=X.itemSize,yt=t.get(X);if(yt===void 0)continue;let Dt=yt.buffer,Lt=yt.type,Wt=yt.bytesPerElement,dt=Lt===n.INT||Lt===n.UNSIGNED_INT||X.gpuType===Ll;if(X.isInterleavedBufferAttribute){let pt=X.data,Ct=pt.stride,Qt=X.offset;if(pt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<j.locationSize;Ft++)_(j.location+Ft,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ft=0;Ft<j.locationSize;Ft++)v(j.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Ft=0;Ft<j.locationSize;Ft++)C(j.location+Ft,gt/j.locationSize,Lt,it,Ct*Wt,(Qt+gt/j.locationSize*Ft)*Wt,dt)}else{if(X.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)_(j.location+pt,X.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let pt=0;pt<j.locationSize;pt++)v(j.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let pt=0;pt<j.locationSize;pt++)C(j.location+pt,gt/j.locationSize,Lt,it,gt*Wt,gt/j.locationSize*pt*Wt,dt)}}else if(tt!==void 0){let it=tt[H];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(j.location,it);break;case 3:n.vertexAttrib3fv(j.location,it);break;case 4:n.vertexAttrib4fv(j.location,it);break;default:n.vertexAttrib1fv(j.location,it)}}}}T()}function L(){D();for(let N in i){let k=i[N];for(let z in k){let B=k[z];for(let $ in B){let Y=B[$];for(let tt in Y)d(Y[tt].object),delete Y[tt];delete B[$]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let z in k){let B=k[z];for(let $ in B){let Y=B[$];for(let tt in Y)d(Y[tt].object),delete Y[tt];delete B[$]}}delete i[N.id]}function A(N){for(let k in i){let z=i[k];for(let B in z){let $=z[B];if($[N.id]===void 0)continue;let Y=$[N.id];for(let tt in Y)d(Y[tt].object),delete Y[tt];delete $[N.id]}}}function w(N){for(let k in i){let z=i[k],B=N.isInstancedMesh===!0?N.id:0,$=z[B];if($!==void 0){for(let Y in $){let tt=$[Y];for(let H in tt)d(tt[H].object),delete tt[H];delete $[Y]}delete z[B],Object.keys(z).length===0&&delete i[k]}}}function D(){U(),c=!0,o!==s&&(o=s,f(o.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:v,disableUnusedAttributes:T}}function Ev(n,t,e){let i;function s(a){i=a}function o(a,f){n.drawArrays(i,a,f),e.update(f,i,1)}function c(a,f,d){d!==0&&(n.drawArraysInstanced(i,a,f,d),e.update(f,i,d))}function l(a,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,f,0,d);let p=0;for(let m=0;m<d;m++)p+=f[m];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Tv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(A){return!(A!==Xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let w=A===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Cn&&A!==ii&&!w&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=a(f);d!==f&&(ee("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let g=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:c,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:S,maxSamples:L,samples:E}}function Av(n){let t=this,e=null,i=0,s=!1,o=!1,c=new Ln,l=new ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let m=g.length!==0||p||i!==0||s;return s=p,i=g.length,m},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,p){e=d(g,p,0)},this.setState=function(g,p,m){let y=g.clippingPlanes,b=g.clipIntersection,v=g.clipShadows,_=n.get(g);if(!s||y===null||y.length===0||o&&!v)o?d(null):f();else{let T=o?0:i,C=T*4,S=_.clippingState||null;a.value=S,S=d(y,p,C,m);for(let L=0;L!==C;++L)S[L]=e[L];_.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function f(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,p,m,y){let b=g!==null?g.length:0,v=null;if(b!==0){if(v=a.value,y!==!0||v===null){let _=m+b*4,T=p.matrixWorldInverse;l.getNormalMatrix(T),(v===null||v.length<_)&&(v=new Float32Array(_));for(let C=0,S=m;C!==b;++C,S+=4)c.copy(g[C]).applyMatrix4(T,l),c.normal.toArray(v,S),v[S+3]=c.constant}a.value=v,a.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}function Lv(n){let t=[],e=[],i=n,s=n-Er+1+Cv;for(let o=0;o<s;o++){let c=Math.pow(2,i);t.push(c);let l=1/(c-2),a=-l,f=1+l,d=[a,a,f,a,f,f,a,a,f,f,a,f],g=6,p=6,m=3,y=new Float32Array(m*p*g),b=new Float32Array(m*p*g);for(let _=0;_<g;_++){let T=_%3*2/3-1,C=_>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(S,m*p*_);for(let L=0;L<p;L++){let E=d[L*2]*2-1,A=d[L*2+1]*2-1;_===0?Cs.set(1,A,E):_===1?Cs.set(-E,1,-A):_===2?Cs.set(-E,A,1):_===3?Cs.set(-1,A,-E):_===4?Cs.set(-E,-1,A):Cs.set(E,A,-1),Cs.toArray(b,(_*p+L)*m)}}let v=new He;v.setAttribute("position",new ke(y,m)),v.setAttribute("outputDirection",new ke(b,m)),e.push(new we(v,null)),i>Er&&i--}return{lodMeshes:e,sizeLods:t}}function gp(n,t,e){let i=new An(n,t,e);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Nv(n,t,e){return new Fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Iv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Dv(n,t,e){return new Fn({name:"SphericalGaussianBlur",defines:{SAMPLES:Pv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function yp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Mc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ov(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?c(p):o(p)}function o(p){if(p&&p.isTexture){let m=p.mapping;if(m===Pl||m===Il)if(t.has(p)){let y=t.get(p).texture;return l(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let b=new _c(y.height);return b.fromEquirectangularTexture(n,p),t.set(p,b),p.addEventListener("dispose",f),l(b.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){let m=p.mapping,y=m===Pl||m===Il,b=m===Qi||m===Es;if(y||b){let v=e.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return i===null&&(i=new vc(n)),v=y?i.fromEquirectangular(p,v):i.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),v.texture;if(v!==void 0)return v.texture;{let T=p.image;return y&&T&&T.height>0||b&&T&&a(T)?(i===null&&(i=new vc(n)),v=y?i.fromEquirectangular(p):i.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),p.addEventListener("dispose",d),v.texture):null}}}return p}function l(p,m){return m===Pl?p.mapping=Qi:m===Il&&(p.mapping=Es),p}function a(p){let m=0,y=6;for(let b=0;b<y;b++)p[b]!==void 0&&m++;return m===y}function f(p){let m=p.target;m.removeEventListener("dispose",f);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function d(p){let m=p.target;m.removeEventListener("dispose",d);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function Fv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ys("WebGLRenderer: "+i+" extension not supported."),s}}}function Uv(n,t,e,i){let s={},o=new WeakMap;function c(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",c),delete s[p.id];let m=o.get(p);m&&(t.remove(m),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(g,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function a(g){let p=g.attributes;for(let m in p)t.update(p[m],n.ARRAY_BUFFER)}function f(g){let p=[],m=g.index,y=g.attributes.position,b=0;if(y===void 0)return;if(m!==null){let T=m.array;b=m.version;for(let C=0,S=T.length;C<S;C+=3){let L=T[C+0],E=T[C+1],A=T[C+2];p.push(L,E,E,A,A,L)}}else{let T=y.array;b=y.version;for(let C=0,S=T.length/3-1;C<S;C+=3){let L=C+0,E=C+1,A=C+2;p.push(L,E,E,A,A,L)}}let v=new(y.count>=65535?To:Eo)(p,1);v.version=b;let _=o.get(g);_&&t.remove(_),o.set(g,v)}function d(g){let p=o.get(g);if(p){let m=g.index;m!==null&&p.version<m.version&&f(g)}else f(g);return o.get(g)}return{get:l,update:a,getWireframeAttribute:d}}function Bv(n,t,e){let i;function s(g){i=g}let o,c;function l(g){o=g.type,c=g.bytesPerElement}function a(g,p){n.drawElements(i,p,o,g*c),e.update(p,i,1)}function f(g,p,m){m!==0&&(n.drawElementsInstanced(i,p,o,g*c,m),e.update(p,i,m))}function d(g,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,g,0,m);let b=0;for(let v=0;v<m;v++)b+=p[v];e.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=f,this.renderMultiDraw=d}function kv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,l){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:ne("WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function zv(n,t,e){let i=new WeakMap,s=new Xe;function o(c,l,a){let f=c.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,p=i.get(l);if(p===void 0||p.count!==g){let D=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let m=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],C=0;m===!0&&(C=1),y===!0&&(C=2),b===!0&&(C=3);let S=l.attributes.position.count*C,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*L*4*g),A=new So(E,S,L,g);A.type=ii,A.needsUpdate=!0;let w=C*4;for(let U=0;U<g;U++){let N=v[U],k=_[U],z=T[U],B=S*L*4*U;for(let $=0;$<N.count;$++){let Y=$*w;m===!0&&(s.fromBufferAttribute(N,$),E[B+Y+0]=s.x,E[B+Y+1]=s.y,E[B+Y+2]=s.z,E[B+Y+3]=0),y===!0&&(s.fromBufferAttribute(k,$),E[B+Y+4]=s.x,E[B+Y+5]=s.y,E[B+Y+6]=s.z,E[B+Y+7]=0),b===!0&&(s.fromBufferAttribute(z,$),E[B+Y+8]=s.x,E[B+Y+9]=s.y,E[B+Y+10]=s.z,E[B+Y+11]=z.itemSize===4?s.w:1)}}p={count:g,texture:A,size:new Jt(S,L)},i.set(l,p),l.addEventListener("dispose",D)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let b=0;b<f.length;b++)m+=f[b];let y=l.morphTargetsRelative?1:1-m;a.getUniforms().setValue(n,"morphTargetBaseInfluence",y),a.getUniforms().setValue(n,"morphTargetInfluences",f)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function Vv(n,t,e,i,s){let o=new WeakMap;function c(f){let d=s.render.frame,g=f.geometry,p=t.get(f,g);if(o.get(p)!==d&&(t.update(p),o.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let m=f.skeleton;o.get(m)!==d&&(m.update(),o.set(m,d))}return p}function l(){o=new WeakMap}function a(f){let d=f.target;d.removeEventListener("dispose",a),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:c,dispose:l}}function Gv(n,t,e,i,s,o){let c=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,f=new He;f.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new we(f,d),p=new xr(-1,1,1,-1,0,1),m=null,y=null,b=!1,v,_=null,T=[],C=!1;this.setSize=function(S,L){c.setSize(S,L),l!==null&&l.setSize(S,L),a!==null&&a.setSize(S,L);for(let E=0;E<T.length;E++){let A=T[E];A.setSize&&A.setSize(S,L)}},this.setEffects=function(S){T=S,C=T.length>0&&T[0].isRenderPass===!0;let L=c.width,E=c.height;T.length>0&&l===null&&(l=new An(L,E,{type:si,depthBuffer:!1,stencilBuffer:!1}),a=new An(L,E,{type:si,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<T.length;A++){let w=T[A];w.setSize&&w.setSize(L,E)}},this.begin=function(S,L){if(b||S.toneMapping===ei&&T.length===0)return!1;if(_=L,L!==null){let E=L.width,A=L.height;(c.width!==E||c.height!==A)&&this.setSize(E,A)}return C===!1&&S.setRenderTarget(c),v=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return C},this.end=function(S,L){S.toneMapping=v,b=!0;let E=c,A=l;for(let w=0;w<T.length;w++){let D=T[w];D.enabled!==!1&&(D.render(S,A,E,L),D.needsSwap!==!1&&(E=A,A=A===l?a:l))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,d.defines={},be.getTransfer(m)===Re&&(d.defines.SRGB_TRANSFER="");let w=Hv[y];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(_),S.render(g,p),_=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),f.dispose(),d.dispose()}}function Ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=vp[s];if(o===void 0&&(o=new Float32Array(s),vp[s]=o),t!==0){i.toArray(o,0);for(let c=1,l=0;c!==t;++c)l+=e,n[c].toArray(o,l)}return o}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sc(n,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Sp.set(i),n.uniformMatrix2fv(this.addr,!1,Sp),sn(e,i)}}function Zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Mp.set(i),n.uniformMatrix3fv(this.addr,!1,Mp),sn(e,i)}}function Jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),sn(e,i)}}function jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function e_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(vu.compareFunction=e.isReversedDepthBuffer()?gc:mc,o=vu):o=Bp,e.setTexture2D(t||o,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zp,s)}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vp,s)}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kp,s)}function c_(n){switch(n){case 5126:return Xv;case 35664:return Wv;case 35665:return Yv;case 35666:return $v;case 35674:return qv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return jv;case 35667:case 35671:return Kv;case 35668:case 35672:return Qv;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(n,t){n.uniform1fv(this.addr,t)}function u_(n,t){let e=Ar(t,this.size,2);n.uniform2fv(this.addr,e)}function f_(n,t){let e=Ar(t,this.size,3);n.uniform3fv(this.addr,e)}function d_(n,t){let e=Ar(t,this.size,4);n.uniform4fv(this.addr,e)}function p_(n,t){let e=Ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function m_(n,t){let e=Ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function g_(n,t){let e=Ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function x_(n,t){n.uniform1iv(this.addr,t)}function y_(n,t){n.uniform2iv(this.addr,t)}function v_(n,t){n.uniform3iv(this.addr,t)}function __(n,t){n.uniform4iv(this.addr,t)}function b_(n,t){n.uniform1uiv(this.addr,t)}function M_(n,t){n.uniform2uiv(this.addr,t)}function S_(n,t){n.uniform3uiv(this.addr,t)}function w_(n,t){n.uniform4uiv(this.addr,t)}function E_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));let c;this.type===n.SAMPLER_2D_SHADOW?c=vu:c=Bp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||c,o[l])}function T_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||zp,o[c])}function A_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Vp,o[c])}function C_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||kp,o[c])}function P_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return v_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return C_}}function wp(n,t){n.seq.push(t),n.map[t.id]=t}function I_(n,t,e){let i=n.name,s=i.length;for(xu.lastIndex=0;;){let o=xu.exec(i),c=xu.lastIndex,l=o[1],a=o[2]==="]",f=o[3];if(a&&(l=l|0),f===void 0||f==="["&&c+2===s){wp(e,f===void 0?new _u(l,n,t):new bu(l,n,t));break}else{let g=e.map[l];g===void 0&&(g=new Mu(l),wp(e,g)),e=g}}}function Ep(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function N_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let c=s;c<o;c++){let l=c+1;i.push(`${l===t?">":" "} ${l}: ${e[c]}`)}return i.join(`
`)}function D_(n){be._getMatrix(Tp,be.workingColorSpace,n);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case _o:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let l=parseInt(c[1]);return e.toUpperCase()+`

`+o+`

`+N_(n.getShaderSource(t),l)}else return o}function O_(n,t){let e=D_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U_(n,t){let e=F_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function B_(){be.getLuminanceCoefficients(yc);let n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function z_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),c=o.name,l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[c]={type:o.type,location:n.getAttribLocation(t,c),locationSize:l}}return e}function ia(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Su(n){return n.replace(H_,X_)}function X_(n,t){let e=pe[t];if(e===void 0){let i=G_.get(t);if(i!==void 0)e=pe[i],ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Su(e)}function Ip(n){return n.replace(W_,Y_)}function Y_(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Rp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function q_(n){return $_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function J_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Z_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":j_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[n.combine]||"ENVMAP_BLENDING_NONE"}function eb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function nb(n,t,e,i){let s=n.getContext(),o=e.defines,c=e.vertexShader,l=e.fragmentShader,a=q_(e),f=J_(e),d=K_(e),g=tb(e),p=eb(e),m=k_(e),y=z_(o),b=s.createProgram(),v,_,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ia).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ia).join(`
`),_.length>0&&(_+=`
`)):(v=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),_=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?pe.tonemapping_pars_fragment:"",e.toneMapping!==ei?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,O_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),c=Su(c),c=Cp(c,e),c=Pp(c,e),l=Su(l),l=Cp(l,e),l=Pp(l,e),c=Ip(c),l=Ip(l),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let C=T+v+c,S=T+_+l,L=Ep(s,s.VERTEX_SHADER,C),E=Ep(s,s.FRAGMENT_SHADER,S);s.attachShader(b,L),s.attachShader(b,E),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(N){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(b)||"",z=s.getShaderInfoLog(L)||"",B=s.getShaderInfoLog(E)||"",$=k.trim(),Y=z.trim(),tt=B.trim(),H=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,E);else{let X=Ap(s,L,"vertex"),it=Ap(s,E,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+X+`
`+it)}else $!==""?ee("WebGLProgram: Program Info Log:",$):(Y===""||tt==="")&&(j=!1);j&&(N.diagnostics={runnable:H,programLog:$,vertexShader:{log:Y,prefix:v},fragmentShader:{log:tt,prefix:_}})}s.deleteShader(L),s.deleteShader(E),w=new Tr(s,b),D=V_(s,b)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let D;this.getAttributes=function(){return D===void 0&&A(this),D};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(b,R_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=E,this}function sb(n){return n===ns||n===Qo||n===ta}function rb(n,t,e,i,s,o){let c=new ur,l=new wu,a=new Set,f=[],d=new Map,g=i.logarithmicDepthBuffer,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return a.add(w),w===0?"uv":`uv${w}`}function b(w,D,U,N,k,z){let B=N.fog,$=k.geometry,Y=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,tt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,H=t.get(w.envMap||Y,tt),j=H&&H.mapping===$o?H.image.height:null,X=m[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&ee("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let it=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gt=it!==void 0?it.length:0,yt=0;$.morphAttributes.position!==void 0&&(yt=1),$.morphAttributes.normal!==void 0&&(yt=2),$.morphAttributes.color!==void 0&&(yt=3);let Dt,Lt,Wt,dt;if(X){let Ce=gi[X];Dt=Ce.vertexShader,Lt=Ce.fragmentShader}else{Dt=w.vertexShader,Lt=w.fragmentShader;let Ce=l.getVertexShaderStage(w),me=l.getFragmentShaderStage(w);l.update(w,Ce,me),Wt=Ce.id,dt=me.id}let pt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Qt=k.isInstancedMesh===!0,Ft=k.isBatchedMesh===!0,Kt=!!w.map,Oe=!!w.matcap,re=!!H,fe=!!w.aoMap,Me=!!w.lightMap,de=!!w.bumpMap&&w.wireframe===!1,Ee=!!w.normalMap,Fe=!!w.displacementMap,tn=!!w.emissiveMap,Pe=!!w.metalnessMap,Ge=!!w.roughnessMap,ot=w.anisotropy>0,Je=w.clearcoat>0,Se=w.dispersion>0,W=w.retroreflectivity>0,R=w.iridescence>0,lt=w.sheen>0,ht=w.transmission>0,mt=ot&&!!w.anisotropyMap,At=Je&&!!w.clearcoatMap,Nt=Je&&!!w.clearcoatNormalMap,xt=Je&&!!w.clearcoatRoughnessMap,Mt=R&&!!w.iridescenceMap,Ot=R&&!!w.iridescenceThicknessMap,Gt=lt&&!!w.sheenColorMap,Ut=lt&&!!w.sheenRoughnessMap,q=!!w.specularMap,Zt=!!w.specularColorMap,te=!!w.specularIntensityMap,se=ht&&!!w.transmissionMap,rt=ht&&!!w.thicknessMap,Rt=!!w.gradientMap,_t=!!w.alphaMap,Pt=w.alphaTest>0,kt=!!w.alphaHash,St=!!w.extensions,Yt=ei;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let Xt={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:Dt,fragmentShader:Lt,defines:w.defines,customVertexShaderID:Wt,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&k._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&k.instanceColor!==null,instancingMorph:Qt&&k.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:Oe,envMap:re,envMapMode:re&&H.mapping,envMapCubeUVHeight:j,aoMap:fe,lightMap:Me,bumpMap:de,normalMap:Ee,displacementMap:Fe,emissiveMap:tn,normalMapObjectSpace:Ee&&w.normalMapType===qd,normalMapTangentSpace:Ee&&w.normalMapType===pc,packedNormalMap:Ee&&w.normalMapType===pc&&sb(w.normalMap.format),metalnessMap:Pe,roughnessMap:Ge,anisotropy:ot,anisotropyMap:mt,clearcoat:Je,clearcoatMap:At,clearcoatNormalMap:Nt,clearcoatRoughnessMap:xt,dispersion:Se,retroreflection:W,iridescence:R,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:lt,sheenColorMap:Gt,sheenRoughnessMap:Ut,specularMap:q,specularColorMap:Zt,specularIntensityMap:te,transmission:ht,transmissionMap:se,thicknessMap:rt,gradientMap:Rt,opaque:w.transparent===!1&&w.blending===br&&w.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:kt,combine:w.combine,mapUv:Kt&&y(w.map.channel),aoMapUv:fe&&y(w.aoMap.channel),lightMapUv:Me&&y(w.lightMap.channel),bumpMapUv:de&&y(w.bumpMap.channel),normalMapUv:Ee&&y(w.normalMap.channel),displacementMapUv:Fe&&y(w.displacementMap.channel),emissiveMapUv:tn&&y(w.emissiveMap.channel),metalnessMapUv:Pe&&y(w.metalnessMap.channel),roughnessMapUv:Ge&&y(w.roughnessMap.channel),anisotropyMapUv:mt&&y(w.anisotropyMap.channel),clearcoatMapUv:At&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&y(w.sheenRoughnessMap.channel),specularMapUv:q&&y(w.specularMap.channel),specularColorMapUv:Zt&&y(w.specularColorMap.channel),specularIntensityMapUv:te&&y(w.specularIntensityMap.channel),transmissionMapUv:se&&y(w.transmissionMap.channel),thicknessMapUv:rt&&y(w.thicknessMap.channel),alphaMapUv:_t&&y(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ee||ot),vertexNormals:!!$.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Kt||_t),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||$.attributes.normal===void 0&&Ee===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ct,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:yt,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Re,decodeVideoTextureEmissive:tn&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yn,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:St&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&w.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xt.vertexUv1s=a.has(1),Xt.vertexUv2s=a.has(2),Xt.vertexUv3s=a.has(3),a.clear(),Xt}function v(w){let D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)D.push(U),D.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(_(D,w),T(D,w),D.push(n.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function _(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numSunLights),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numSunLightShadows),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function T(w,D){c.disableAll(),D.instancing&&c.enable(0),D.instancingColor&&c.enable(1),D.instancingMorph&&c.enable(2),D.matcap&&c.enable(3),D.envMap&&c.enable(4),D.normalMapObjectSpace&&c.enable(5),D.normalMapTangentSpace&&c.enable(6),D.clearcoat&&c.enable(7),D.iridescence&&c.enable(8),D.alphaTest&&c.enable(9),D.vertexColors&&c.enable(10),D.vertexAlphas&&c.enable(11),D.vertexUv1s&&c.enable(12),D.vertexUv2s&&c.enable(13),D.vertexUv3s&&c.enable(14),D.vertexTangents&&c.enable(15),D.anisotropy&&c.enable(16),D.alphaHash&&c.enable(17),D.batching&&c.enable(18),D.dispersion&&c.enable(19),D.retroreflection&&c.enable(24),D.batchingColor&&c.enable(20),D.gradientMap&&c.enable(21),D.packedNormalMap&&c.enable(22),D.vertexNormals&&c.enable(23),w.push(c.mask),c.disableAll(),D.fog&&c.enable(0),D.useFog&&c.enable(1),D.flatShading&&c.enable(2),D.logarithmicDepthBuffer&&c.enable(3),D.reversedDepthBuffer&&c.enable(4),D.skinning&&c.enable(5),D.morphTargets&&c.enable(6),D.morphNormals&&c.enable(7),D.morphColors&&c.enable(8),D.premultipliedAlpha&&c.enable(9),D.shadowMapEnabled&&c.enable(10),D.doubleSided&&c.enable(11),D.flipSided&&c.enable(12),D.useDepthPacking&&c.enable(13),D.dithering&&c.enable(14),D.transmission&&c.enable(15),D.sheen&&c.enable(16),D.opaque&&c.enable(17),D.pointsUvs&&c.enable(18),D.decodeVideoTexture&&c.enable(19),D.decodeVideoTextureEmissive&&c.enable(20),D.alphaToCoverage&&c.enable(21),D.numLightProbeGrids>0&&c.enable(22),D.hasPositionAttribute&&c.enable(23),w.push(c.mask)}function C(w){let D=m[w.type],U;if(D){let N=gi[D];U=fp.clone(N.uniforms)}else U=w.uniforms;return U}function S(w,D){let U=d.get(D);return U!==void 0?++U.usedTimes:(U=new nb(n,D,w,s),f.push(U),d.set(D,U)),U}function L(w){if(--w.usedTimes===0){let D=f.indexOf(w);f[D]=f[f.length-1],f.pop(),d.delete(w.cacheKey),w.destroy()}}function E(w){l.remove(w)}function A(){l.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:C,acquireProgram:S,releaseProgram:L,releaseShaderCache:E,programs:f,dispose:A}}function ob(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let l=n.get(c);return l===void 0&&(l={},n.set(c,l)),l}function i(c){n.delete(c)}function s(c,l,a){n.get(c)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function ab(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Np(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function c(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,y,b,v,_){let T=n[t];return T===void 0?(T={id:p.id,object:p,geometry:m,material:y,materialVariant:c(p),groupOrder:b,renderOrder:p.renderOrder,z:v,group:_},n[t]=T):(T.id=p.id,T.object=p,T.geometry=m,T.material=y,T.materialVariant=c(p),T.groupOrder=b,T.renderOrder=p.renderOrder,T.z=v,T.group=_),t++,T}function a(p,m,y,b,v,_,T){T.reversedDepth===!0&&(v=-v);let C=l(p,m,y,b,v,_);y.transmission>0?i.push(C):y.transparent===!0?s.push(C):e.push(C)}function f(p,m,y,b,v,_){let T=l(p,m,y,b,v,_);y.transmission>0?i.unshift(T):y.transparent===!0?s.unshift(T):e.unshift(T)}function d(p,m){e.length>1&&e.sort(p||ab),i.length>1&&i.sort(m||Lp),s.length>1&&s.sort(m||Lp)}function g(){for(let p=t,m=n.length;p<m;p++){let y=n[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:f,finish:g,sort:d}}function lb(){let n=new WeakMap;function t(i,s){let o=n.get(i),c;return o===void 0?(c=new Np,n.set(i,[c])):s>=o.length?(c=new Np,o.push(c)):c=o[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new ae};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function hb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function fb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function db(n){let t=new cb,e=hb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new nt);let s=new nt,o=new Ne,c=new Ne;function l(f){let d=0,g=0,p=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let m=0,y=0,b=0,v=0,_=0,T=0,C=0,S=0,L=0,E=0,A=0,w=0,D=0,U=0;f.sort(fb);for(let k=0,z=f.length;k<z;k++){let B=f[k],$=B.color,Y=B.intensity,tt=B.distance,H=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ns?H=B.shadow.map.texture:H=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=$.r*Y,g+=$.g*Y,p+=$.b*Y;else if(B.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(B.sh.coefficients[j],Y);U++}else if(B.isSunLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let X=B.shadow,it=e.get(B);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[y]=it,i.sunShadowMap[y]=H;let gt=X.getViewportCount();for(let yt=0;yt<gt;yt++)i.sunShadowMatrix[b+yt]=X.getMatrix(yt),i.sunShadowCascade[b+yt]=X._cascadeData[yt];b+=gt,y++}i.sun[m]=j,m++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let X=B.shadow,it=e.get(B);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.directionalShadow[v]=it,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=B.shadow.matrix,L++}i.directional[v]=j,v++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy($).multiplyScalar(Y),j.distance=tt,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,i.spot[T]=j;let X=B.shadow;if(B.map&&(i.spotLightMap[w]=B.map,w++,X.updateMatrices(B),B.castShadow&&D++),i.spotLightMatrix[T]=X.matrix,B.castShadow){let it=e.get(B);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.spotShadow[T]=it,i.spotShadowMap[T]=H,A++}T++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy($).multiplyScalar(Y),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),i.rectArea[C]=j,C++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let X=B.shadow,it=e.get(B);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,i.pointShadow[_]=it,i.pointShadowMap[_]=H,i.pointShadowMatrix[_]=B.shadow.matrix,E++}i.point[_]=j,_++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(Y),j.groundColor.copy(B.groundColor).multiplyScalar(Y),i.hemi[S]=j,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;let N=i.hash;(N.sunLength!==m||N.directionalLength!==v||N.pointLength!==_||N.spotLength!==T||N.rectAreaLength!==C||N.hemiLength!==S||N.numSunShadows!==y||N.numDirectionalShadows!==L||N.numPointShadows!==E||N.numSpotShadows!==A||N.numSpotMaps!==w||N.numLightProbes!==U)&&(i.sun.length=m,i.directional.length=v,i.spot.length=T,i.rectArea.length=C,i.point.length=_,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=U,N.sunLength=m,N.directionalLength=v,N.pointLength=_,N.spotLength=T,N.rectAreaLength=C,N.hemiLength=S,N.numSunShadows=y,N.numDirectionalShadows=L,N.numPointShadows=E,N.numSpotShadows=A,N.numSpotMaps=w,N.numLightProbes=U,i.version=ub++)}function a(f,d){let g=0,p=0,m=0,y=0,b=0,v=0,_=d.matrixWorldInverse;for(let T=0,C=f.length;T<C;T++){let S=f[T];if(S.isSunLight){let L=i.sun[g];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),g++}else if(S.isDirectionalLight){let L=i.directional[p];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),p++}else if(S.isSpotLight){let L=i.spot[y];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),y++}else if(S.isRectAreaLight){let L=i.rectArea[b];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),c.identity(),o.copy(S.matrixWorld),o.premultiply(_),c.extractRotation(o),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),b++}else if(S.isPointLight){let L=i.point[m];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),m++}else if(S.isHemisphereLight){let L=i.hemi[v];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),v++}}}return{setup:l,setupView:a,state:i}}function Dp(n){let t=new db(n),e=[],i=[],s=[];function o(p){g.camera=p,e.length=0,i.length=0,s.length=0}function c(p){e.push(p)}function l(p){i.push(p)}function a(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:l,pushLightProbeGrid:a}}function pb(n){let t=new WeakMap;function e(s,o=0){let c=t.get(s),l;return c===void 0?(l=new Dp(n),t.set(s,[l])):o>=c.length?(l=new Dp(n),c.push(l)):l=c[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function vb(n,t,e){let i=new pr,s=new Jt,o=new Jt,c=new Xe,l=new pl,a=new ml,f={},d=e.maxTextureSize,g={[Ki]:wn,[wn]:Ki,[yn]:yn},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:mb,fragmentShader:gb}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new He;y.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new we(y,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let _=this.type;this.render=function(E,A,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Ed&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let D=n.getRenderTarget(),U=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(pi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=_!==this.type;z&&A.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=E.length;B<$;B++){let Y=E[B],tt=Y.shadow;if(tt===void 0){ee("WebGLShadowMap:",Y,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let H=tt.getFrameExtents();s.multiply(H),o.copy(tt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/H.x),s.x=o.x*H.x,tt.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/H.y),s.y=o.y*H.y,tt.mapSize.y=o.y));let j=n.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=j,tt.map===null||z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===_r){if(Y.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new An(s.x,s.y,{format:ns,type:si,minFilter:fn,magFilter:fn,generateMipmaps:!1}),tt.map.texture.name=Y.name+".shadowMap",tt.map.depthTexture=new Xi(s.x,s.y,ii),tt.map.depthTexture.name=Y.name+".shadowMapDepth",tt.map.depthTexture.format=fi,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=ln,tt.map.depthTexture.magFilter=ln}else Y.isPointLight?(tt.map=new _c(s.x),tt.map.depthTexture=new fl(s.x,ni)):(tt.map=new An(s.x,s.y),tt.map.depthTexture=new Xi(s.x,s.y,ni)),tt.map.depthTexture.name=Y.name+".shadowMap",tt.map.depthTexture.format=fi,this.type===Yo?(tt.map.depthTexture.compareFunction=j?gc:mc,tt.map.depthTexture.minFilter=fn,tt.map.depthTexture.magFilter=fn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=ln,tt.map.depthTexture.magFilter=ln);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let X=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();Y.isPointLight!==!0&&tt.updateMatrices(Y,w);for(let it=0;it<X;it++){let gt=tt.getCamera(it);if(Y.isPointLight){let yt=tt.camera,Dt=tt.matrix,Lt=Y.distance||yt.far;Lt!==yt.far&&(yt.far=Lt,yt.updateProjectionMatrix()),na.setFromMatrixPosition(Y.matrixWorld),yt.position.copy(na),yu.copy(yt.position),yu.add(xb[it]),yt.up.copy(yb[it]),yt.lookAt(yu),yt.updateMatrixWorld(),Dt.makeTranslation(-na.x,-na.y,-na.z),Op.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Op,yt.coordinateSystem,yt.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)n.setRenderTarget(tt.map,it),n.clear();else{it===0&&(n.setRenderTarget(tt.map),n.clear());let yt=tt.getViewport(it);c.set(o.x*yt.x,o.y*yt.y,o.x*yt.z,o.y*yt.w),k.viewport(c)}i=tt.getFrustum(it),S(A,w,gt,Y,this.type)}tt.isPointLightShadow!==!0&&this.type===_r&&T(tt,w),tt.needsUpdate=!1}_=this.type,v.needsUpdate=!1,n.setRenderTarget(D,U,N)};function T(E,A){let w=t.update(b);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new An(s.x,s.y,{format:ns,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,w,p,b,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,w,m,b,null)}function C(E,A,w,D){let U=null,N=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)U=N;else if(U=w.isPointLight===!0?a:l,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let k=U.uuid,z=A.uuid,B=f[k];B===void 0&&(B={},f[k]=B);let $=B[z];$===void 0&&($=U.clone(),B[z]=$,A.addEventListener("dispose",L)),U=$}if(U.visible=A.visible,U.wireframe=A.wireframe,D===_r?U.side=A.shadowSide!==null?A.shadowSide:A.side:U.side=A.shadowSide!==null?A.shadowSide:g[A.side],U.alphaMap=A.alphaMap,U.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,U.map=A.map,U.clipShadows=A.clipShadows,U.clippingPlanes=A.clippingPlanes,U.clipIntersection=A.clipIntersection,U.displacementMap=A.displacementMap,U.displacementScale=A.displacementScale,U.displacementBias=A.displacementBias,U.wireframeLinewidth=A.wireframeLinewidth,U.linewidth=A.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let k=n.properties.get(U);k.light=w}return U}function S(E,A,w,D,U){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===_r)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let z=t.update(E),B=E.material;if(Array.isArray(B)){let $=z.groups;for(let Y=0,tt=$.length;Y<tt;Y++){let H=$[Y],j=B[H.materialIndex];if(j&&j.visible){let X=C(E,j,D,U);E.onBeforeShadow(n,E,A,w,z,X,H),n.renderBufferDirect(w,null,z,X,E,H),E.onAfterShadow(n,E,A,w,z,X,H)}}}else if(B.visible){let $=C(E,B,D,U);E.onBeforeShadow(n,E,A,w,z,$,null),n.renderBufferDirect(w,null,z,$,E,null),E.onAfterShadow(n,E,A,w,z,$,null)}}let k=E.children;for(let z=0,B=k.length;z<B;z++)S(k[z],A,w,D,U)}function L(E){E.target.removeEventListener("dispose",L);for(let w in f){let D=f[w],U=E.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}}function _b(n,t){function e(){let rt=!1,Rt=new Xe,_t=null,Pt=new Xe(0,0,0,0);return{setMask:function(kt){_t!==kt&&!rt&&(n.colorMask(kt,kt,kt,kt),_t=kt)},setLocked:function(kt){rt=kt},setClear:function(kt,St,Yt,Xt,Ce){Ce===!0&&(kt*=Xt,St*=Xt,Yt*=Xt),Rt.set(kt,St,Yt,Xt),Pt.equals(Rt)===!1&&(n.clearColor(kt,St,Yt,Xt),Pt.copy(Rt))},reset:function(){rt=!1,_t=null,Pt.set(-1,0,0,0)}}}function i(){let rt=!1,Rt=!1,_t=null,Pt=null,kt=null;return{setReversed:function(St){if(Rt!==St){let Yt=t.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Rt=St;let Xt=kt;kt=null,this.setClear(Xt)}},getReversed:function(){return Rt},setTest:function(St){St?pt(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(St){_t!==St&&!rt&&(n.depthMask(St),_t=St)},setFunc:function(St){if(Rt&&(St=rp[St]),Pt!==St){switch(St){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case Qa:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=St}},setLocked:function(St){rt=St},setClear:function(St){kt!==St&&(kt=St,Rt&&(St=1-St),n.clearDepth(St))},reset:function(){rt=!1,_t=null,Pt=null,kt=null,Rt=!1}}}function s(){let rt=!1,Rt=null,_t=null,Pt=null,kt=null,St=null,Yt=null,Xt=null,Ce=null;return{setTest:function(me){rt||(me?pt(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(me){Rt!==me&&!rt&&(n.stencilMask(me),Rt=me)},setFunc:function(me,dn,En){(_t!==me||Pt!==dn||kt!==En)&&(n.stencilFunc(me,dn,En),_t=me,Pt=dn,kt=En)},setOp:function(me,dn,En){(St!==me||Yt!==dn||Xt!==En)&&(n.stencilOp(me,dn,En),St=me,Yt=dn,Xt=En)},setLocked:function(me){rt=me},setClear:function(me){Ce!==me&&(n.clearStencil(me),Ce=me)},reset:function(){rt=!1,Rt=null,_t=null,Pt=null,kt=null,St=null,Yt=null,Xt=null,Ce=null}}}let o=new e,c=new i,l=new s,a=new WeakMap,f=new WeakMap,d={},g={},p={},m=new WeakMap,y=[],b=null,v=!1,_=null,T=null,C=null,S=null,L=null,E=null,A=null,w=new ae(0,0,0),D=0,U=!1,N=null,k=null,z=null,B=null,$=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,H=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(j)[1]),tt=H>=1):j.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),tt=H>=2);let X=null,it={},gt=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Dt=new Xe().fromArray(gt),Lt=new Xe().fromArray(yt);function Wt(rt,Rt,_t,Pt){let kt=new Uint8Array(4),St=n.createTexture();n.bindTexture(rt,St),n.texParameteri(rt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(rt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<_t;Yt++)rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,kt):n.texImage2D(Rt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,kt);return St}let dt={};dt[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pt(n.DEPTH_TEST),c.setFunc(or),de(!1),Ee(Fh),pt(n.CULL_FACE),fe(pi);function pt(rt){d[rt]!==!0&&(n.enable(rt),d[rt]=!0)}function Ct(rt){d[rt]!==!1&&(n.disable(rt),d[rt]=!1)}function Qt(rt,Rt){return p[rt]!==Rt?(n.bindFramebuffer(rt,Rt),p[rt]=Rt,rt===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Rt),rt===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ft(rt,Rt){let _t=y,Pt=!1;if(rt){_t=m.get(Rt),_t===void 0&&(_t=[],m.set(Rt,_t));let kt=rt.textures;if(_t.length!==kt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Yt=kt.length;St<Yt;St++)_t[St]=n.COLOR_ATTACHMENT0+St;_t.length=kt.length,Pt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(_t)}function Kt(rt){return b!==rt?(n.useProgram(rt),b=rt,!0):!1}let Oe={[ws]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Cd]:n.FUNC_REVERSE_SUBTRACT};Oe[Pd]=n.MIN,Oe[Id]=n.MAX;let re={[Rd]:n.ZERO,[Ld]:n.ONE,[Nd]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Od]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[Vh]:n.ONE_MINUS_SRC_ALPHA,[Bd]:n.ONE_MINUS_DST_COLOR,[Fd]:n.ONE_MINUS_DST_ALPHA,[zd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Hd]:n.CONSTANT_ALPHA,[Gd]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(rt,Rt,_t,Pt,kt,St,Yt,Xt,Ce,me){if(rt===pi){v===!0&&(Ct(n.BLEND),v=!1);return}if(v===!1&&(pt(n.BLEND),v=!0),rt!==Td){if(rt!==_||me!==U){if((T!==ws||L!==ws)&&(n.blendEquation(n.FUNC_ADD),T=ws,L=ws),me)switch(rt){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uh:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",rt);break}else switch(rt){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",rt);break}C=null,S=null,E=null,A=null,w.set(0,0,0),D=0,_=rt,U=me}return}kt=kt||Rt,St=St||_t,Yt=Yt||Pt,(Rt!==T||kt!==L)&&(n.blendEquationSeparate(Oe[Rt],Oe[kt]),T=Rt,L=kt),(_t!==C||Pt!==S||St!==E||Yt!==A)&&(n.blendFuncSeparate(re[_t],re[Pt],re[St],re[Yt]),C=_t,S=Pt,E=St,A=Yt),(Xt.equals(w)===!1||Ce!==D)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Ce),w.copy(Xt),D=Ce),_=rt,U=!1}function Me(rt,Rt){rt.side===yn?Ct(n.CULL_FACE):pt(n.CULL_FACE);let _t=rt.side===wn;Rt&&(_t=!_t),de(_t),rt.blending===br&&rt.transparent===!1?fe(pi):fe(rt.blending,rt.blendEquation,rt.blendSrc,rt.blendDst,rt.blendEquationAlpha,rt.blendSrcAlpha,rt.blendDstAlpha,rt.blendColor,rt.blendAlpha,rt.premultipliedAlpha),c.setFunc(rt.depthFunc),c.setTest(rt.depthTest),c.setMask(rt.depthWrite),o.setMask(rt.colorWrite);let Pt=rt.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(rt.stencilWriteMask),l.setFunc(rt.stencilFunc,rt.stencilRef,rt.stencilFuncMask),l.setOp(rt.stencilFail,rt.stencilZFail,rt.stencilZPass)),tn(rt.polygonOffset,rt.polygonOffsetFactor,rt.polygonOffsetUnits),rt.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(rt){N!==rt&&(rt?n.frontFace(n.CW):n.frontFace(n.CCW),N=rt)}function Ee(rt){rt!==Sd?(pt(n.CULL_FACE),rt!==k&&(rt===Fh?n.cullFace(n.BACK):rt===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),k=rt}function Fe(rt){rt!==z&&(tt&&n.lineWidth(rt),z=rt)}function tn(rt,Rt,_t){rt?(pt(n.POLYGON_OFFSET_FILL),(B!==Rt||$!==_t)&&(B=Rt,$=_t,c.getReversed()&&(Rt=-Rt),n.polygonOffset(Rt,_t))):Ct(n.POLYGON_OFFSET_FILL)}function Pe(rt){rt?pt(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function Ge(rt){rt===void 0&&(rt=n.TEXTURE0+Y-1),X!==rt&&(n.activeTexture(rt),X=rt)}function ot(rt,Rt,_t){_t===void 0&&(X===null?_t=n.TEXTURE0+Y-1:_t=X);let Pt=it[_t];Pt===void 0&&(Pt={type:void 0,texture:void 0},it[_t]=Pt),(Pt.type!==rt||Pt.texture!==Rt)&&(X!==_t&&(n.activeTexture(_t),X=_t),n.bindTexture(rt,Rt||dt[rt]),Pt.type=rt,Pt.texture=Rt)}function Je(){let rt=it[X];rt!==void 0&&rt.type!==void 0&&(n.bindTexture(rt.type,null),rt.type=void 0,rt.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function R(){try{n.texSubImage2D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function lt(){try{n.texSubImage3D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function At(){try{n.texStorage2D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function Nt(){try{n.texStorage3D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function xt(){try{n.texImage2D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function Mt(){try{n.texImage3D(...arguments)}catch(rt){ne("WebGLState:",rt)}}function Ot(rt){return g[rt]!==void 0?g[rt]:n.getParameter(rt)}function Gt(rt,Rt){g[rt]!==Rt&&(n.pixelStorei(rt,Rt),g[rt]=Rt)}function Ut(rt){Dt.equals(rt)===!1&&(n.scissor(rt.x,rt.y,rt.z,rt.w),Dt.copy(rt))}function q(rt){Lt.equals(rt)===!1&&(n.viewport(rt.x,rt.y,rt.z,rt.w),Lt.copy(rt))}function Zt(rt,Rt){let _t=f.get(Rt);_t===void 0&&(_t=new WeakMap,f.set(Rt,_t));let Pt=_t.get(rt);Pt===void 0&&(Pt=n.getUniformBlockIndex(Rt,rt.name),_t.set(rt,Pt))}function te(rt,Rt){let Pt=f.get(Rt).get(rt);a.get(Rt)!==Pt&&(n.uniformBlockBinding(Rt,Pt,rt.__bindingPointIndex),a.set(Rt,Pt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},X=null,it={},p={},m=new WeakMap,y=[],b=null,v=!1,_=null,T=null,C=null,S=null,L=null,E=null,A=null,w=new ae(0,0,0),D=0,U=!1,N=null,k=null,z=null,B=null,$=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:pt,disable:Ct,bindFramebuffer:Qt,drawBuffers:Ft,useProgram:Kt,setBlending:fe,setMaterial:Me,setFlipSided:de,setCullFace:Ee,setLineWidth:Fe,setPolygonOffset:tn,setScissorTest:Pe,activeTexture:Ge,bindTexture:ot,unbindTexture:Je,compressedTexImage2D:Se,compressedTexImage3D:W,texImage2D:xt,texImage3D:Mt,pixelStorei:Gt,getParameter:Ot,updateUBOMapping:Zt,uniformBlockBinding:te,texStorage2D:At,texStorage3D:Nt,texSubImage2D:R,texSubImage3D:lt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Ut,viewport:q,reset:se}}function bb(n,t,e,i,s,o,c){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Jt,d=new WeakMap,g=new Set,p,m=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(W,R){return y?new OffscreenCanvas(W,R):bo("canvas")}function v(W,R,lt){let ht=1,mt=Se(W);if((mt.width>lt||mt.height>lt)&&(ht=lt/Math.max(mt.width,mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let At=Math.floor(ht*mt.width),Nt=Math.floor(ht*mt.height);p===void 0&&(p=b(At,Nt));let xt=R?b(At,Nt):p;return xt.width=At,xt.height=Nt,xt.getContext("2d").drawImage(W,0,0,At,Nt),ee("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+At+"x"+Nt+")."),xt}else return"data"in W&&ee("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),W;return W}function _(W){return W.generateMipmaps}function T(W){n.generateMipmap(W)}function C(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(W,R,lt,ht,mt,At=!1){if(W!==null){if(n[W]!==void 0)return n[W];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Nt;ht&&(Nt=t.get("EXT_texture_norm16"),Nt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=R;if(R===n.RED&&(lt===n.FLOAT&&(xt=n.R32F),lt===n.HALF_FLOAT&&(xt=n.R16F),lt===n.UNSIGNED_BYTE&&(xt=n.R8),lt===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.R16_EXT),lt===n.SHORT&&Nt&&(xt=Nt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.R8UI),lt===n.UNSIGNED_SHORT&&(xt=n.R16UI),lt===n.UNSIGNED_INT&&(xt=n.R32UI),lt===n.BYTE&&(xt=n.R8I),lt===n.SHORT&&(xt=n.R16I),lt===n.INT&&(xt=n.R32I)),R===n.RG&&(lt===n.FLOAT&&(xt=n.RG32F),lt===n.HALF_FLOAT&&(xt=n.RG16F),lt===n.UNSIGNED_BYTE&&(xt=n.RG8),lt===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RG16_EXT),lt===n.SHORT&&Nt&&(xt=Nt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.RG8UI),lt===n.UNSIGNED_SHORT&&(xt=n.RG16UI),lt===n.UNSIGNED_INT&&(xt=n.RG32UI),lt===n.BYTE&&(xt=n.RG8I),lt===n.SHORT&&(xt=n.RG16I),lt===n.INT&&(xt=n.RG32I)),R===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),lt===n.UNSIGNED_INT&&(xt=n.RGB32UI),lt===n.BYTE&&(xt=n.RGB8I),lt===n.SHORT&&(xt=n.RGB16I),lt===n.INT&&(xt=n.RGB32I)),R===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),lt===n.UNSIGNED_INT&&(xt=n.RGBA32UI),lt===n.BYTE&&(xt=n.RGBA8I),lt===n.SHORT&&(xt=n.RGBA16I),lt===n.INT&&(xt=n.RGBA32I)),R===n.RGB&&(lt===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGB16_EXT),lt===n.SHORT&&Nt&&(xt=Nt.RGB16_SNORM_EXT),lt===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),R===n.RGBA){let Mt=At?_o:be.getTransfer(mt);lt===n.FLOAT&&(xt=n.RGBA32F),lt===n.HALF_FLOAT&&(xt=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(xt=Mt===Re?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT&&Nt&&(xt=Nt.RGBA16_EXT),lt===n.SHORT&&Nt&&(xt=Nt.RGBA16_SNORM_EXT),lt===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function L(W,R){let lt;return W?R===null||R===ni||R===Sr?lt=n.DEPTH24_STENCIL8:R===ii?lt=n.DEPTH32F_STENCIL8:R===Mr&&(lt=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ni||R===Sr?lt=n.DEPTH_COMPONENT24:R===ii?lt=n.DEPTH_COMPONENT32F:R===Mr&&(lt=n.DEPTH_COMPONENT16),lt}function E(W,R){return _(W)===!0||W.isFramebufferTexture&&W.minFilter!==ln&&W.minFilter!==fn?Math.log2(Math.max(R.width,R.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?R.mipmaps.length:1}function A(W){let R=W.target;R.removeEventListener("dispose",A),D(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&g.delete(R)}function w(W){let R=W.target;R.removeEventListener("dispose",w),N(R)}function D(W){let R=i.get(W);if(R.__webglInit===void 0)return;let lt=W.source,ht=m.get(lt);if(ht){let mt=ht[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&U(W),Object.keys(ht).length===0&&m.delete(lt)}i.remove(W)}function U(W){let R=i.get(W);n.deleteTexture(R.__webglTexture);let lt=W.source,ht=m.get(lt);delete ht[R.__cacheKey],c.memory.textures--}function N(W){let R=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(R.__webglFramebuffer[ht]))for(let mt=0;mt<R.__webglFramebuffer[ht].length;mt++)n.deleteFramebuffer(R.__webglFramebuffer[ht][mt]);else n.deleteFramebuffer(R.__webglFramebuffer[ht]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ht])}else{if(Array.isArray(R.__webglFramebuffer))for(let ht=0;ht<R.__webglFramebuffer.length;ht++)n.deleteFramebuffer(R.__webglFramebuffer[ht]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ht=0;ht<R.__webglColorRenderbuffer.length;ht++)R.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ht]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let lt=W.textures;for(let ht=0,mt=lt.length;ht<mt;ht++){let At=i.get(lt[ht]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),c.memory.textures--),i.remove(lt[ht])}i.remove(W)}let k=0;function z(){k=0}function B(){return k}function $(W){k=W}function Y(){let W=k;return W>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,W}function tt(W){let R=[];return R.push(W.wrapS),R.push(W.wrapT),R.push(W.wrapR||0),R.push(W.magFilter),R.push(W.minFilter),R.push(W.anisotropy),R.push(W.internalFormat),R.push(W.format),R.push(W.type),R.push(W.generateMipmaps),R.push(W.premultiplyAlpha),R.push(W.flipY),R.push(W.unpackAlignment),R.push(W.colorSpace),R.join()}function H(W,R){let lt=i.get(W);if(W.isVideoTexture&&ot(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&lt.__version!==W.version){let ht=W.image;if(ht===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(lt,W,R);return}}else W.isExternalTexture&&(lt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+R)}function j(W,R){let lt=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&lt.__version!==W.version){Ct(lt,W,R);return}else W.isExternalTexture&&(lt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+R)}function X(W,R){let lt=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&lt.__version!==W.version){Ct(lt,W,R);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+R)}function it(W,R){let lt=i.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&lt.__version!==W.version){Qt(lt,W,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+R)}let gt={[nl]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},yt={[ln]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},Dt={[Jd]:n.NEVER,[ep]:n.ALWAYS,[jd]:n.LESS,[mc]:n.LEQUAL,[Kd]:n.EQUAL,[gc]:n.GEQUAL,[Qd]:n.GREATER,[tp]:n.NOTEQUAL};function Lt(W,R){if(R.type===ii&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===fn||R.magFilter===Rl||R.magFilter===qo||R.magFilter===ts||R.minFilter===fn||R.minFilter===Rl||R.minFilter===qo||R.minFilter===ts)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,gt[R.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,gt[R.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,gt[R.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,yt[R.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,yt[R.minFilter]),R.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,Dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ln||R.minFilter!==qo&&R.minFilter!==ts||R.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Wt(W,R){let lt=!1;W.__webglInit===void 0&&(W.__webglInit=!0,R.addEventListener("dispose",A));let ht=R.source,mt=m.get(ht);mt===void 0&&(mt={},m.set(ht,mt));let At=tt(R);if(At!==W.__cacheKey){mt[At]===void 0&&(mt[At]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,lt=!0),mt[At].usedTimes++;let Nt=mt[W.__cacheKey];Nt!==void 0&&(mt[W.__cacheKey].usedTimes--,Nt.usedTimes===0&&U(R)),W.__cacheKey=At,W.__webglTexture=mt[At].texture}return lt}function dt(W,R,lt){return Math.floor(Math.floor(W/lt)/R)}function pt(W,R,lt,ht){let At=W.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,lt,ht,R.data);else{At.sort((Gt,Ut)=>Gt.start-Ut.start);let Nt=0;for(let Gt=1;Gt<At.length;Gt++){let Ut=At[Nt],q=At[Gt],Zt=Ut.start+Ut.count,te=dt(q.start,R.width,4),se=dt(Ut.start,R.width,4);q.start<=Zt+1&&te===se&&dt(q.start+q.count-1,R.width,4)===te?Ut.count=Math.max(Ut.count,q.start+q.count-Ut.start):(++Nt,At[Nt]=q)}At.length=Nt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),Mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Gt=0,Ut=At.length;Gt<Ut;Gt++){let q=At[Gt],Zt=Math.floor(q.start/4),te=Math.ceil(q.count/4),se=Zt%R.width,rt=Math.floor(Zt/R.width),Rt=te,_t=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,se),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,se,rt,Rt,_t,lt,ht,R.data)}W.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function Ct(W,R,lt){let ht=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ht=n.TEXTURE_3D);let mt=Wt(W,R),At=R.source;e.bindTexture(ht,W.__webglTexture,n.TEXTURE0+lt);let Nt=i.get(At);if(At.version!==Nt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+lt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let _t=be.getPrimaries(be.workingColorSpace),Pt=R.colorSpace===Pi?null:be.getPrimaries(R.colorSpace),kt=R.colorSpace===Pi||_t===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let Mt=v(R.image,!1,s.maxTextureSize);Mt=Je(R,Mt);let Ot=o.convert(R.format,R.colorSpace),Gt=o.convert(R.type),Ut=S(R.internalFormat,Ot,Gt,R.normalized,R.colorSpace,R.isVideoTexture);Lt(ht,R);let q,Zt=R.mipmaps,te=R.isVideoTexture!==!0,se=Nt.__version===void 0||mt===!0,rt=At.dataReady,Rt=E(R,Mt);if(R.isDepthTexture)Ut=L(R.format===es,R.type),se&&(te?e.texStorage2D(n.TEXTURE_2D,1,Ut,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,Ot,Gt,null));else if(R.isDataTexture)if(Zt.length>0){te&&se&&e.texStorage2D(n.TEXTURE_2D,Rt,Ut,Zt[0].width,Zt[0].height);for(let _t=0,Pt=Zt.length;_t<Pt;_t++)q=Zt[_t],te?rt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,q.width,q.height,Ot,Gt,q.data):e.texImage2D(n.TEXTURE_2D,_t,Ut,q.width,q.height,0,Ot,Gt,q.data);R.generateMipmaps=!1}else te?(se&&e.texStorage2D(n.TEXTURE_2D,Rt,Ut,Mt.width,Mt.height),rt&&pt(R,Mt,Ot,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,Ot,Gt,Mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){te&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Ut,Zt[0].width,Zt[0].height,Mt.depth);for(let _t=0,Pt=Zt.length;_t<Pt;_t++)if(q=Zt[_t],R.format!==Xn)if(Ot!==null)if(te){if(rt)if(R.layerUpdates.size>0){let kt=uu(q.width,q.height,R.format,R.type);for(let St of R.layerUpdates){let Yt=q.data.subarray(St*kt/q.data.BYTES_PER_ELEMENT,(St+1)*kt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,St,q.width,q.height,1,Ot,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,q.width,q.height,Mt.depth,Ot,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Ut,q.width,q.height,Mt.depth,0,q.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,q.width,q.height,Mt.depth,Ot,Gt,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Ut,q.width,q.height,Mt.depth,0,Ot,Gt,q.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{te&&se&&e.texStorage2D(n.TEXTURE_2D,Rt,Ut,Zt[0].width,Zt[0].height);for(let _t=0,Pt=Zt.length;_t<Pt;_t++)q=Zt[_t],R.format!==Xn?Ot!==null?te?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,q.width,q.height,Ot,q.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Ut,q.width,q.height,0,q.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?rt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,q.width,q.height,Ot,Gt,q.data):e.texImage2D(n.TEXTURE_2D,_t,Ut,q.width,q.height,0,Ot,Gt,q.data)}else if(R.isDataArrayTexture)if(te){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Ut,Mt.width,Mt.height,Mt.depth),rt)if(R.layerUpdates.size>0){let _t=uu(Mt.width,Mt.height,R.format,R.type);for(let Pt of R.layerUpdates){let kt=Mt.data.subarray(Pt*_t/Mt.data.BYTES_PER_ELEMENT,(Pt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,Mt.width,Mt.height,1,Ot,Gt,kt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ot,Gt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,Mt.width,Mt.height,Mt.depth,0,Ot,Gt,Mt.data);else if(R.isData3DTexture)te?(se&&e.texStorage3D(n.TEXTURE_3D,Rt,Ut,Mt.width,Mt.height,Mt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ot,Gt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,Mt.width,Mt.height,Mt.depth,0,Ot,Gt,Mt.data);else if(R.isFramebufferTexture){if(se)if(te)e.texStorage2D(n.TEXTURE_2D,Rt,Ut,Mt.width,Mt.height);else{let _t=Mt.width,Pt=Mt.height;for(let kt=0;kt<Rt;kt++)e.texImage2D(n.TEXTURE_2D,kt,Ut,_t,Pt,0,Ot,Gt,null),_t>>=1,Pt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let _t=n.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),Mt.parentNode!==_t){_t.appendChild(Mt),g.add(R),_t.onpaint=Pt=>{let kt=Pt.changedElements;for(let St of g)kt.includes(St.image)&&(St.needsUpdate=!0)},_t.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Mt);else{let kt=n.RGBA,St=n.RGBA,Yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,kt,St,Yt,Mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Zt.length>0){if(te&&se){let _t=Se(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Ut,_t.width,_t.height)}for(let _t=0,Pt=Zt.length;_t<Pt;_t++)q=Zt[_t],te?rt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Ot,Gt,q):e.texImage2D(n.TEXTURE_2D,_t,Ut,Ot,Gt,q);R.generateMipmaps=!1}else if(te){if(se){let _t=Se(Mt);e.texStorage2D(n.TEXTURE_2D,Rt,Ut,_t.width,_t.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,Gt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Ot,Gt,Mt);_(R)&&T(ht),Nt.__version=At.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version}function Qt(W,R,lt){if(R.image.length!==6)return;let ht=Wt(W,R),mt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+lt);let At=i.get(mt);if(mt.version!==At.__version||ht===!0){e.activeTexture(n.TEXTURE0+lt);let Nt=be.getPrimaries(be.workingColorSpace),xt=R.colorSpace===Pi?null:be.getPrimaries(R.colorSpace),Mt=R.colorSpace===Pi||Nt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Ot=R.isCompressedTexture||R.image[0].isCompressedTexture,Gt=R.image[0]&&R.image[0].isDataTexture,Ut=[];for(let St=0;St<6;St++)!Ot&&!Gt?Ut[St]=v(R.image[St],!0,s.maxCubemapSize):Ut[St]=Gt?R.image[St].image:R.image[St],Ut[St]=Je(R,Ut[St]);let q=Ut[0],Zt=o.convert(R.format,R.colorSpace),te=o.convert(R.type),se=S(R.internalFormat,Zt,te,R.normalized,R.colorSpace),rt=R.isVideoTexture!==!0,Rt=At.__version===void 0||ht===!0,_t=mt.dataReady,Pt=E(R,q);Lt(n.TEXTURE_CUBE_MAP,R);let kt;if(Ot){rt&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,se,q.width,q.height);for(let St=0;St<6;St++){kt=Ut[St].mipmaps;for(let Yt=0;Yt<kt.length;Yt++){let Xt=kt[Yt];R.format!==Xn?Zt!==null?rt?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,Xt.width,Xt.height,Zt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,se,Xt.width,Xt.height,0,Xt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,Xt.width,Xt.height,Zt,te,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,se,Xt.width,Xt.height,0,Zt,te,Xt.data)}}}else{if(kt=R.mipmaps,rt&&Rt){kt.length>0&&Pt++;let St=Se(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,se,St.width,St.height)}for(let St=0;St<6;St++)if(Gt){rt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ut[St].width,Ut[St].height,Zt,te,Ut[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,se,Ut[St].width,Ut[St].height,0,Zt,te,Ut[St].data);for(let Yt=0;Yt<kt.length;Yt++){let Ce=kt[Yt].image[St].image;rt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,Ce.width,Ce.height,Zt,te,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,se,Ce.width,Ce.height,0,Zt,te,Ce.data)}}else{rt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Zt,te,Ut[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,se,Zt,te,Ut[St]);for(let Yt=0;Yt<kt.length;Yt++){let Xt=kt[Yt];rt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,Zt,te,Xt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,se,Zt,te,Xt.image[St])}}}_(R)&&T(n.TEXTURE_CUBE_MAP),At.__version=mt.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version}function Ft(W,R,lt,ht,mt,At){let Nt=o.convert(lt.format,lt.colorSpace),xt=o.convert(lt.type),Mt=S(lt.internalFormat,Nt,xt,lt.normalized,lt.colorSpace),Ot=i.get(R),Gt=i.get(lt);if(Gt.__renderTarget=R,!Ot.__hasExternalTextures){let Ut=Math.max(1,R.width>>At),q=Math.max(1,R.height>>At);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,At,Mt,Ut,q,R.depth,0,Nt,xt,null):e.texImage2D(mt,At,Mt,Ut,q,0,Nt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),Ge(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,mt,Gt.__webglTexture,0,Pe(R)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,mt,Gt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(W,R,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,W),R.depthBuffer){let ht=R.depthTexture,mt=ht&&ht.isDepthTexture?ht.type:null,At=L(R.stencilBuffer,mt),Nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ge(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),At,R.width,R.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),At,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,W)}else{let ht=R.textures;for(let mt=0;mt<ht.length;mt++){let At=ht[mt],Nt=o.convert(At.format,At.colorSpace),xt=o.convert(At.type),Mt=S(At.internalFormat,Nt,xt,At.normalized,At.colorSpace);Ge(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),Mt,R.width,R.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),Mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(W,R,lt){let ht=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(R.depthTexture);if(mt.__renderTarget=R,(!mt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ht){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,R.depthTexture.addEventListener("dispose",A)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,R.depthTexture);let Ot=o.convert(R.depthTexture.format),Gt=o.convert(R.depthTexture.type),Ut;R.depthTexture.format===fi?Ut=n.DEPTH_COMPONENT24:R.depthTexture.format===es&&(Ut=n.DEPTH24_STENCIL8);for(let q=0;q<6;q++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ut,R.width,R.height,0,Ot,Gt,null)}}else H(R.depthTexture,0);let At=mt.__webglTexture,Nt=Pe(R),xt=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+lt:n.TEXTURE_2D,Mt=R.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===fi)Ge(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,xt,At,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,xt,At,0);else if(R.depthTexture.format===es)Ge(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,xt,At,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,xt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(W){let R=i.get(W),lt=W.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==W.depthTexture){let ht=W.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ht){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ht.removeEventListener("dispose",mt)};ht.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=ht}if(W.depthTexture&&!R.__autoAllocateDepthBuffer)if(lt)for(let ht=0;ht<6;ht++)Oe(R.__webglFramebuffer[ht],W,ht);else{let ht=W.texture.mipmaps;ht&&ht.length>0?Oe(R.__webglFramebuffer[0],W,0):Oe(R.__webglFramebuffer,W,0)}else if(lt){R.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ht]),R.__webglDepthbuffer[ht]===void 0)R.__webglDepthbuffer[ht]=n.createRenderbuffer(),Kt(R.__webglDepthbuffer[ht],W,!1);else{let mt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}else{let ht=W.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Kt(R.__webglDepthbuffer,W,!1);else{let mt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(W,R,lt){let ht=i.get(W);R!==void 0&&Ft(ht.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&re(W)}function Me(W){let R=W.texture,lt=i.get(W),ht=i.get(R);W.addEventListener("dispose",w);let mt=W.textures,At=W.isWebGLCubeRenderTarget===!0,Nt=mt.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=R.version,c.memory.textures++),At){lt.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer[xt]=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)lt.__webglFramebuffer[xt][Mt]=n.createFramebuffer()}else lt.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)lt.__webglFramebuffer[xt]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let xt=0,Mt=mt.length;xt<Mt;xt++){let Ot=i.get(mt[xt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),c.memory.textures++)}if(W.samples>0&&Ge(W)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let xt=0;xt<mt.length;xt++){let Mt=mt[xt];lt.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[xt]);let Ot=o.convert(Mt.format,Mt.colorSpace),Gt=o.convert(Mt.type),Ut=S(Mt.internalFormat,Ot,Gt,Mt.normalized,Mt.colorSpace,W.isXRRenderTarget===!0),q=Pe(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,Ut,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(lt.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Ft(lt.__webglFramebuffer[xt][Mt],W,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt);else Ft(lt.__webglFramebuffer[xt],W,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);_(R)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let xt=0,Mt=mt.length;xt<Mt;xt++){let Ot=mt[xt],Gt=i.get(Ot),Ut=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Ut=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,Gt.__webglTexture),Lt(Ut,Ot),Ft(lt.__webglFramebuffer,W,Ot,n.COLOR_ATTACHMENT0+xt,Ut,0),_(Ot)&&T(Ut)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(xt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ht.__webglTexture),Lt(xt,R),R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Ft(lt.__webglFramebuffer[Mt],W,R,n.COLOR_ATTACHMENT0,xt,Mt);else Ft(lt.__webglFramebuffer,W,R,n.COLOR_ATTACHMENT0,xt,0);_(R)&&T(xt),e.unbindTexture()}W.depthBuffer&&re(W)}function de(W){let R=W.textures;for(let lt=0,ht=R.length;lt<ht;lt++){let mt=R[lt];if(_(mt)){let At=C(W),Nt=i.get(mt).__webglTexture;e.bindTexture(At,Nt),T(At),e.unbindTexture()}}}let Ee=[],Fe=[];function tn(W){if(W.samples>0){if(Ge(W)===!1){let R=W.textures,lt=W.width,ht=W.height,mt=n.COLOR_BUFFER_BIT,At=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(W),xt=R.length>1;if(xt)for(let Ot=0;Ot<R.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Mt=W.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ot=0;Ot<R.length;Ot++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);let Gt=i.get(R[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,lt,ht,0,0,lt,ht,mt,n.NEAREST),a===!0&&(Ee.length=0,Fe.length=0,Ee.push(n.COLOR_ATTACHMENT0+Ot),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(Ee.push(At),Fe.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Ot=0;Ot<R.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);let Gt=i.get(R[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&a){let R=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Pe(W){return Math.min(s.maxSamples,W.samples)}function Ge(W){let R=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ot(W){let R=c.render.frame;d.get(W)!==R&&(d.set(W,R),W.update())}function Je(W,R){let lt=W.colorSpace,ht=W.format,mt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||lt!==vo&&lt!==Pi&&(be.getTransfer(lt)===Re?(ht!==Xn||mt!==Cn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",lt)),R}function Se(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(f.width=W.naturalWidth||W.width,f.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(f.width=W.displayWidth,f.height=W.displayHeight):(f.width=W.width,f.height=W.height),f}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=B,this.setTextureUnits=$,this.setTexture2D=H,this.setTexture2DArray=j,this.setTexture3D=X,this.setTextureCube=it,this.rebindTextures=fe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Mb(n,t){function e(i,s=Pi){let o,c=be.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Xn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===Zo||i===Jo||i===jo||i===Ko)if(c===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Zo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Zo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===kl||i===zl||i===Vl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Bl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Xl||i===Wl||i===Yl||i===Qo||i===$l)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Hl||i===Gl)return c===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Xl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return o.COMPRESSED_R11_EAC;if(i===Yl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Qo)return o.COMPRESSED_RG11_EAC;if(i===$l)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ql)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===lc)return c===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===ta||i===dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===uc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Tb(n,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function i(v,_){_.color.getRGB(v.fogColor.value,lu(n)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,T,C,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(v,_):_.isMeshLambertMaterial?(o(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(v,_),g(v,_)):_.isMeshPhongMaterial?(o(v,_),d(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(v,_),p(v,_),_.isMeshPhysicalMaterial&&m(v,_,S)):_.isMeshMatcapMaterial?(o(v,_),y(v,_)):_.isMeshDepthMaterial?o(v,_):_.isMeshDistanceMaterial?(o(v,_),b(v,_)):_.isMeshNormalMaterial?o(v,_):_.isLineBasicMaterial?(c(v,_),_.isLineDashedMaterial&&l(v,_)):_.isPointsMaterial?a(v,_,T,C):_.isSpriteMaterial?f(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===wn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===wn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let T=t.get(_),C=T.envMap,S=T.envMapRotation;C&&(v.envMap.value=C,v.envMapRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Hp),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function c(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function l(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function a(v,_,T,C){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*T,v.scale.value=C*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function d(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function g(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function m(v,_,T){v.ior.value=_.ior,_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===wn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=T.texture,v.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,_){_.matcap&&(v.matcap.value=_.matcap)}function b(v,_){let T=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(T.matrixWorld),v.nearDistance.value=T.shadow.camera.near,v.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ab(n,t,e,i){let s={},o={},c=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,L){let E=L.program;i.uniformBlockBinding(S,E)}function f(S,L){let E=s[S.id];E===void 0&&(v(S),E=d(S),s[S.id]=E,S.addEventListener("dispose",T));let A=L.program;i.updateUBOMapping(S,A);let w=t.render.frame;o[S.id]!==w&&(p(S),o[S.id]=w)}function d(S){let L=g();S.__bindingPointIndex=L;let E=n.createBuffer(),A=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,E),E}function g(){for(let S=0;S<l;S++)if(c.indexOf(S)===-1)return c.push(S),S;return ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let L=s[S.id],E=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let w=0,D=E.length;w<D;w++){let U=E[w];if(Array.isArray(U))for(let N=0,k=U.length;N<k;N++)m(U[N],w,N,A);else m(U,w,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,L,E,A){if(b(S,L,E,A)===!0){let w=S.__offset,D=S.value;if(Array.isArray(D)){let U=0;for(let N=0;N<D.length;N++){let k=D[N],z=_(k);y(k,S.__data,U),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(D,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function y(S,L,E){typeof S=="number"||typeof S=="boolean"?L[0]=S:S.isMatrix3?(L[0]=S.elements[0],L[1]=S.elements[1],L[2]=S.elements[2],L[3]=0,L[4]=S.elements[3],L[5]=S.elements[4],L[6]=S.elements[5],L[7]=0,L[8]=S.elements[6],L[9]=S.elements[7],L[10]=S.elements[8],L[11]=0):ArrayBuffer.isView(S)?L.set(new S.constructor(S.buffer,S.byteOffset,L.length)):S.toArray(L,E)}function b(S,L,E,A){let w=S.value,D=L+"_"+E;if(A[D]===void 0)return typeof w=="number"||typeof w=="boolean"?A[D]=w:ArrayBuffer.isView(w)?A[D]=w.slice():A[D]=w.clone(),!0;{let U=A[D];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return A[D]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(U.equals(w)===!1)return U.copy(w),!0}}return!1}function v(S){let L=S.uniforms,E=0,A=16;for(let D=0,U=L.length;D<U;D++){let N=Array.isArray(L[D])?L[D]:[L[D]];for(let k=0,z=N.length;k<z;k++){let B=N[k],$=Array.isArray(B.value)?B.value:[B.value];for(let Y=0,tt=$.length;Y<tt;Y++){let H=$[Y],j=_(H),X=E%A,it=X%j.boundary,gt=X+it;E+=it,gt!==0&&A-gt<j.storage&&(E+=A-gt),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=j.storage}}}let w=E%A;return w>0&&(E+=A-w),S.__size=E,S.__cache={},this}function _(S){let L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=48,L.storage=48):S.isMatrix4?(L.boundary=64,L.storage=64):S.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",S),L}function T(S){let L=S.target;L.removeEventListener("dispose",T);let E=c.indexOf(L.__bindingPointIndex);c.splice(E,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete o[L.id]}function C(){for(let S in s)n.deleteBuffer(s[S]);c=[],s={},o={}}return{bind:a,update:f,dispose:C}}function Pb(){return mi===null&&(mi=new cl(Cb,16,16,ns,si),mi.name="DFG_LUT",mi.minFilter=fn,mi.magFilter=fn,mi.wrapS=ui,mi.wrapT=ui,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Hg,Gg,Xg,Wg,Yg,$g,qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,Bx,kx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,_y,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,By,ky,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,_v,bv,pe,Vt,gi,xc,Mv,Up,Er,Cv,Pv,Iv,ea,mp,du,pu,mu,gu,Rv,Cs,vc,_c,Hv,Bp,vu,kp,zp,Vp,vp,_p,bp,Mp,Sp,_u,bu,Mu,xu,Tr,R_,L_,Tp,F_,yc,H_,G_,W_,$_,Z_,j_,Q_,ib,wu,Eu,ub,mb,gb,xb,yb,Op,na,yu,Sb,wb,Tu,Au,Eb,Hp,Cb,mi,bc,sa=le(()=>{fu();fu();Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,fx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,zx=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Vx=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uy=`#ifdef USE_NORMALMAP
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
#endif`,fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,my=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,My=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gy=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,Jy=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,fv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Xg,alphamap_pars_fragment:Wg,alphatest_fragment:Yg,alphatest_pars_fragment:$g,aomap_fragment:qg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:jg,begin_vertex:Kg,beginnormal_vertex:Qg,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ox,color_fragment:ax,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,cube_uv_reflection_fragment:fx,defaultnormal_vertex:dx,displacementmap_pars_vertex:px,displacementmap_vertex:mx,emissivemap_fragment:gx,emissivemap_pars_fragment:xx,colorspace_fragment:yx,colorspace_pars_fragment:vx,envmap_fragment:_x,envmap_common_pars_fragment:bx,envmap_pars_fragment:Mx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Dx,envmap_vertex:wx,fog_vertex:Ex,fog_pars_vertex:Tx,fog_fragment:Ax,fog_pars_fragment:Cx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Ix,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Lx,lights_pars_begin:Nx,lights_toon_fragment:Ox,lights_toon_pars_fragment:Fx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Bx,lights_physical_fragment:kx,lights_physical_pars_fragment:zx,lights_fragment_begin:Vx,lights_fragment_maps:Hx,lights_fragment_end:Gx,lightprobes_pars_fragment:Xx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:qx,map_fragment:Zx,map_pars_fragment:Jx,map_particle_fragment:jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:ty,morphinstance_vertex:ey,morphcolor_vertex:ny,morphnormal_vertex:iy,morphtarget_pars_vertex:sy,morphtarget_vertex:ry,normal_fragment_begin:oy,normal_fragment_maps:ay,normal_pars_fragment:ly,normal_pars_vertex:cy,normal_vertex:hy,normalmap_pars_fragment:uy,clearcoat_normal_fragment_begin:fy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:py,iridescence_pars_fragment:my,opaque_fragment:gy,packing:xy,premultiplied_alpha_fragment:yy,project_vertex:vy,dithering_fragment:_y,dithering_pars_fragment:by,roughnessmap_fragment:My,roughnessmap_pars_fragment:Sy,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ey,shadowmap_vertex:Ty,shadowmask_pars_fragment:Ay,skinbase_vertex:Cy,skinning_pars_vertex:Py,skinning_vertex:Iy,skinnormal_vertex:Ry,specularmap_fragment:Ly,specularmap_pars_fragment:Ny,tonemapping_fragment:Dy,tonemapping_pars_fragment:Oy,transmission_fragment:Fy,transmission_pars_fragment:Uy,uv_pars_fragment:By,uv_pars_vertex:ky,uv_vertex:zy,worldpos_vertex:Vy,background_vert:Hy,background_frag:Gy,backgroundCube_vert:Xy,backgroundCube_frag:Wy,cube_vert:Yy,cube_frag:$y,depth_vert:qy,depth_frag:Zy,distance_vert:Jy,distance_frag:jy,equirect_vert:Ky,equirect_frag:Qy,linedashed_vert:tv,linedashed_frag:ev,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:dv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:yv,shadow_frag:vv,sprite_vert:_v,sprite_frag:bv},Vt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new nt},probesMax:{value:new nt},probesResolution:{value:new nt}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},gi={basic:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:vn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:vn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:vn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:vn([Vt.points,Vt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:vn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:vn([Vt.common,Vt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:vn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:vn([Vt.sprite,Vt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:vn([Vt.common,Vt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:vn([Vt.lights,Vt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};gi.physical={uniforms:vn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};xc={r:0,b:0,g:0},Mv=new Ne,Up=new ue;Up.set(-1,0,0,0,1,0,0,0,1);Er=4,Cv=6,Pv=20,Iv=256,ea=new xr,mp=new ae,du=null,pu=0,mu=0,gu=!1,Rv=new nt,Cs=new nt,vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:c=256,position:l=Rv}=o;du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(du,pu,mu),this._renderer.xr.enabled=gu,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:si,format:Xn,colorSpace:vo,depthBuffer:!1},s=gp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(t,e,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Lv(o)),this._blurMaterial=Dv(o,t,e),this._ggxMaterial=Nv(o,t,e)}return s}_compileMaterial(t){let e=new we(new He,t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,i,s,o){let a=new xn(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,m=g.toneMapping;g.getClearColor(mp),g.toneMapping=ei,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new Wi,new On({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,v=b.material,_=!1,T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,_=!0):(v.color.copy(mp),_=!0);for(let C=0;C<6;C++){let S=C%3;S===0?(a.up.set(0,f[C],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+d[C],o.y,o.z)):S===1?(a.up.set(0,0,f[C]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+d[C],o.z)):(a.up.set(0,f[C],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+d[C]));let L=this._cubeSize;wr(s,S*L,C>2?L:0,L,L),g.setRenderTarget(s),_&&g.render(b,a),g.render(t,a)}g.toneMapping=m,g.autoClear=p,t.background=T}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Qi||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xp());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let l=o.uniforms;l.envMap.value=t;let a=this._cubeSize;wr(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(c,ea)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,l=this._lodMeshes[i];l.material=c;let a=c.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(f*f-d*d),p=f*1.25,m=g*p,{_lodMax:y}=this,b=this._sizeLods[i],v=3*b*(i>y-Er?i-y+Er:0),_=4*(this._cubeSize-b);a.envMap.value=t.texture,a.roughness.value=m,a.mipInt.value=y-e,wr(o,v,_,3*b,2*b),s.setRenderTarget(o),s.render(l,ea),a.envMap.value=o.texture,a.roughness.value=0,a.mipInt.value=y-i,wr(t,v,_,3*b,2*b),s.setRenderTarget(t),s.render(l,ea)}_blur(t,e,i,s){let o=this._pingPongRenderTarget,c=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,c),this._blurPass(o,t,i,i,c)}_blurPass(t,e,i,s,o){let c=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let f=l.uniforms;f.envMap.value=t.texture,f.sigma.value=o,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],g=3*d*(s>this._lodMax-Er?s-this._lodMax+Er:0),p=4*(this._cubeSize-d);wr(e,g,p,3*d,2*d),c.setRenderTarget(e),c.render(a,ea)}};_c=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),o=new Fn({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:pi});o.uniforms.tEquirect.value=e;let c=new we(s,o),l=e.minFilter;return e.minFilter===ts&&(e.minFilter=fn),new Al(1,10,this).update(t,c),e.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,s);t.setRenderTarget(o)}};Hv={[Gh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};Bp=new Mn,vu=new Xi(1,1),kp=new So,zp=new al,Vp=new Po,vp=[],_p=[],bp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);_u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let l=s[o];l.setValue(t,e[l.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){let l=t.getActiveUniform(e,c),a=t.getUniformLocation(e,l.name);I_(l,a,this)}let s=[],o=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,c=e.length;o!==c;++o){let l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let c=t[s];c.id in e&&i.push(c)}return i}};R_=37297,L_=0;Tp=new ue;F_={[Gh]:"Linear",[Xh]:"Reinhard",[Wh]:"Cineon",[Yh]:"ACESFilmic",[qh]:"AgX",[Zh]:"Neutral",[$h]:"Custom"};yc=new nt;H_=/^[ \t]*#include +<([\w\d./]+)>/gm;G_=new Map;W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;$_={[Yo]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};Z_={[Qi]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE",[$o]:"ENVMAP_TYPE_CUBE_UV"};j_={[Es]:"ENVMAP_MODE_REFRACTION"};Q_={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};ib=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eu(t),e.set(t,i)),i}},Eu=class{constructor(t){this.id=ib++,this.code=t,this.usedTimes=0}};ub=0;mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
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
}`,xb=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],yb=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Op=new Ne,na=new nt,yu=new nt;Sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wb=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:Sb,fragmentShader:wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Fo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Qn{constructor(t,e){super();let i=this,s=null,o=1,c=null,l="local-floor",a=1,f=null,d=null,g=null,p=null,m=null,y=null,b=typeof XRWebGLBinding<"u",v=new Tu,_={},T=e.getContextAttributes(),C=null,S=null,L=[],E=[],A=new Jt,w=null,D=null,U=new xn;U.viewport=new Xe;let N=new xn;N.viewport=new Xe;let k=[U,N],z=new Cl,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let pt=L[dt];return pt===void 0&&(pt=new fr,L[dt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(dt){let pt=L[dt];return pt===void 0&&(pt=new fr,L[dt]=pt),pt.getGripSpace()},this.getHand=function(dt){let pt=L[dt];return pt===void 0&&(pt=new fr,L[dt]=pt),pt.getHandSpace()};function Y(dt){let pt=E.indexOf(dt.inputSource);if(pt===-1)return;let Ct=L[pt];Ct!==void 0&&(Ct.update(dt.inputSource,dt.frame,f||c),Ct.dispatchEvent({type:dt.type,data:dt.inputSource}))}function tt(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",H);for(let dt=0;dt<L.length;dt++){let pt=E[dt];pt!==null&&(E[dt]=null,L[dt].disconnect(pt))}B=null,$=null,v.reset();for(let dt in _)delete _[dt];if(t.setRenderTarget(C),m=null,p=null,g=null,s=null,S=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),D!==null){let dt=D.camera;dt.fov=D.fov,dt.zoom=D.zoom,dt.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){o=dt,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){l=dt,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(dt){f=dt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",H),T.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Qt=null,Ft=null;T.depth&&(Ft=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=T.stencil?es:fi,Qt=T.stencil?Sr:ni);let Kt={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:o};g=this.getBinding(),p=g.createProjectionLayer(Kt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new An(p.textureWidth,p.textureHeight,{format:Xn,type:Cn,depthTexture:new Xi(p.textureWidth,p.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new An(m.framebufferWidth,m.framebufferHeight,{format:Xn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),f=null,c=await s.requestReferenceSpace(l),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(dt){for(let pt=0;pt<dt.removed.length;pt++){let Ct=dt.removed[pt],Qt=E.indexOf(Ct);Qt>=0&&(E[Qt]=null,L[Qt].disconnect(Ct))}for(let pt=0;pt<dt.added.length;pt++){let Ct=dt.added[pt],Qt=E.indexOf(Ct);if(Qt===-1){for(let Kt=0;Kt<L.length;Kt++)if(Kt>=E.length){E.push(Ct),Qt=Kt;break}else if(E[Kt]===null){E[Kt]=Ct,Qt=Kt;break}if(Qt===-1)break}let Ft=L[Qt];Ft&&Ft.connect(Ct)}}let j=new nt,X=new nt;function it(dt,pt,Ct){j.setFromMatrixPosition(pt.matrixWorld),X.setFromMatrixPosition(Ct.matrixWorld);let Qt=j.distanceTo(X),Ft=pt.projectionMatrix.elements,Kt=Ct.projectionMatrix.elements,Oe=Ft[14]/(Ft[10]-1),re=Ft[14]/(Ft[10]+1),fe=(Ft[9]+1)/Ft[5],Me=(Ft[9]-1)/Ft[5],de=(Ft[8]-1)/Ft[0],Ee=(Kt[8]+1)/Kt[0],Fe=Oe*de,tn=Oe*Ee,Pe=Qt/(-de+Ee),Ge=Pe*-de;if(pt.matrixWorld.decompose(dt.position,dt.quaternion,dt.scale),dt.translateX(Ge),dt.translateZ(Pe),dt.matrixWorld.compose(dt.position,dt.quaternion,dt.scale),dt.matrixWorldInverse.copy(dt.matrixWorld).invert(),Ft[10]===-1)dt.projectionMatrix.copy(pt.projectionMatrix),dt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let ot=Oe+Pe,Je=re+Pe,Se=Fe-Ge,W=tn+(Qt-Ge),R=fe*re/Je*ot,lt=Me*re/Je*ot;dt.projectionMatrix.makePerspective(Se,W,R,lt,ot,Je),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert()}}function gt(dt,pt){pt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(pt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let pt=dt.near,Ct=dt.far;v.texture!==null&&(v.depthNear>0&&(pt=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),z.near=N.near=U.near=pt,z.far=N.far=U.far=Ct,(B!==z.near||$!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,$=z.far),z.layers.mask=dt.layers.mask|6,U.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Qt=dt.parent,Ft=z.cameras;gt(z,Qt);for(let Kt=0;Kt<Ft.length;Kt++)gt(Ft[Kt],Qt);Ft.length===2?it(z,U,N):z.projectionMatrix.copy(U.projectionMatrix),D===null&&dt.isPerspectiveCamera&&(D={camera:dt,fov:dt.fov,zoom:dt.zoom}),yt(dt,z,Qt)};function yt(dt,pt,Ct){Ct===null?dt.matrix.copy(pt.matrixWorld):(dt.matrix.copy(Ct.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(pt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(pt.projectionMatrix),dt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=cr*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&m===null))return a},this.setFoveation=function(dt){a=dt,p!==null&&(p.fixedFoveation=dt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=dt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(dt){return _[dt]};let Dt=null;function Lt(dt,pt){if(d=pt.getViewerPose(f||c),y=pt,d!==null){let Ct=d.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let Qt=!1;Ct.length!==z.cameras.length&&(z.cameras.length=0,Qt=!0);for(let re=0;re<Ct.length;re++){let fe=Ct[re],Me=null;if(m!==null)Me=m.getViewport(fe);else{let Ee=g.getViewSubImage(p,fe);Me=Ee.viewport,re===0&&(t.setRenderTargetTextures(S,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(S))}let de=k[re];de===void 0&&(de=new xn,de.layers.enable(re),de.viewport=new Xe,k[re]=de),de.matrix.fromArray(fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Me.x,Me.y,Me.width,Me.height),re===0&&(z.matrix.copy(de.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Qt===!0&&z.cameras.push(de)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let re=g.getDepthInformation(Ct[0]);re&&re.isValid&&re.texture&&v.init(re,s.renderState)}if(Ft&&Ft.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let re=0;re<Ct.length;re++){let fe=Ct[re].camera;if(fe){let Me=_[fe];Me||(Me=new Ro,_[fe]=Me);let de=g.getCameraImage(fe);Me.sourceTexture=de}}}}for(let Ct=0;Ct<L.length;Ct++){let Qt=E[Ct],Ft=L[Ct];Qt!==null&&Ft!==void 0&&Ft.update(Qt,pt,f||c)}Dt&&Dt(dt,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),y=null}let Wt=new Fp;Wt.setAnimationLoop(Lt),this.setAnimationLoop=function(dt){Dt=dt},this.dispose=function(){}}},Eb=new Ne,Hp=new ue;Hp.set(-1,0,0,0,1,0,0,0,1);Cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;bc=class{constructor(t={}){let{canvas:e=np(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Cn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=c;let b=m,v=new Set([Ul,Fl,Ol]),_=new Set([Cn,ni,Mr,Sr,Nl,Dl]),T=new Uint32Array(4),C=new Int32Array(4),S=new nt,L=null,E=null,A=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,N=!1,k=null,z=null,B=null,$=null;this._outputColorSpace=bn;let Y=0,tt=0,H=null,j=-1,X=null,it=new Xe,gt=new Xe,yt=null,Dt=new ae(0),Lt=0,Wt=e.width,dt=e.height,pt=1,Ct=null,Qt=null,Ft=new Xe(0,0,Wt,dt),Kt=new Xe(0,0,Wt,dt),Oe=!1,re=new pr,fe=!1,Me=!1,de=new Ne,Ee=new nt,Fe=new Xe,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Ge(){return H===null?pt:1}let ot=i;function Je(P,V){return e.getContext(P,V)}let Se,W,R,lt,ht,mt,At,Nt,xt,Mt,Ot,Gt,Ut,q,Zt,te,se,rt,Rt,_t,Pt,kt,St;try{let P={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ce,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",dn,!1),ot===null){let V="webgl2";if(ot=Je(V,P),ot===null)throw Je(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(P){throw e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",dn,!1),ne("WebGLRenderer: "+P.message),P}function Yt(){Se=new Fv(ot),Se.init(),Pt=new Mb(ot,Se),W=new Tv(ot,Se,t,Pt),R=new _b(ot,Se),W.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),z=ot.createFramebuffer(),B=ot.createFramebuffer(),$=ot.createFramebuffer(),lt=new kv(ot),ht=new ob,mt=new bb(ot,Se,R,ht,W,Pt,lt),At=new Ov(U),Nt=new Vg(ot),kt=new wv(ot,Nt),xt=new Uv(ot,Nt,lt,kt),Mt=new Vv(ot,xt,Nt,kt,lt),rt=new zv(ot,W,mt),Zt=new Av(ht),Ot=new rb(U,At,Se,W,kt,Zt),Gt=new Tb(U,ht),Ut=new lb,q=new pb(Se),se=new Sv(U,At,R,Mt,y,a),te=new vb(U,Mt,W),St=new Ab(ot,lt,W,R),Rt=new Ev(ot,Se,lt),_t=new Bv(ot,Se,lt),lt.programs=Ot.programs,U.capabilities=W,U.extensions=Se,U.properties=ht,U.renderLists=Ut,U.shadowMap=te,U.state=R,U.info=lt}b!==Cn&&(D=new Gv(b,e.width,e.height,l,s,o));let Xt=new Au(U,ot);this.xr=Xt,this.getContext=function(){return ot},this.getContextAttributes=function(){return ot.getContextAttributes()},this.forceContextLoss=function(){let P=Se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(P){P!==void 0&&(pt=P,this.setSize(Wt,dt,!1))},this.getSize=function(P){return P.set(Wt,dt)},this.setSize=function(P,V,et=!0){if(Xt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=P,dt=V,e.width=Math.floor(P*pt),e.height=Math.floor(V*pt),et===!0&&(e.style.width=P+"px",e.style.height=V+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(Wt*pt,dt*pt).floor()},this.setDrawingBufferSize=function(P,V,et){Wt=P,dt=V,pt=et,e.width=Math.floor(P*et),e.height=Math.floor(V*et),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(b===Cn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(it)},this.getViewport=function(P){return P.copy(Ft)},this.setViewport=function(P,V,et,K){P.isVector4?Ft.set(P.x,P.y,P.z,P.w):Ft.set(P,V,et,K),R.viewport(it.copy(Ft).multiplyScalar(pt).round())},this.getScissor=function(P){return P.copy(Kt)},this.setScissor=function(P,V,et,K){P.isVector4?Kt.set(P.x,P.y,P.z,P.w):Kt.set(P,V,et,K),R.scissor(gt.copy(Kt).multiplyScalar(pt).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(P){R.setScissorTest(Oe=P)},this.setOpaqueSort=function(P){Ct=P},this.setTransparentSort=function(P){Qt=P},this.getClearColor=function(P){return P.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,et=!0){let K=0;if(P){let st=!1;if(H!==null){let wt=H.texture.format;st=v.has(wt)}if(st){let wt=H.texture.type,Et=_.has(wt),It=se.getClearColor(),zt=se.getClearAlpha(),$t=It.r,Bt=It.g,xe=It.b;Et?(T[0]=$t,T[1]=Bt,T[2]=xe,T[3]=zt,ot.clearBufferuiv(ot.COLOR,0,T)):(C[0]=$t,C[1]=Bt,C[2]=xe,C[3]=zt,ot.clearBufferiv(ot.COLOR,0,C))}else K|=ot.COLOR_BUFFER_BIT}V&&(K|=ot.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=ot.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&ot.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),k=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",dn,!1),se.dispose(),Ut.dispose(),q.dispose(),ht.dispose(),At.dispose(),Mt.dispose(),kt.dispose(),St.dispose(),Ot.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",Os),Xt.removeEventListener("sessionend",Fs),Ie.stop()};function Ce(P){P.preventDefault(),Mo("WebGLRenderer: Context Lost."),N=!0}function me(){Mo("WebGLRenderer: Context Restored."),N=!1;let P=lt.autoReset,V=te.enabled,et=te.autoUpdate,K=te.needsUpdate,st=te.type;Yt(),lt.autoReset=P,te.enabled=V,te.autoUpdate=et,te.needsUpdate=K,te.type=st}function dn(P){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function En(P){let V=P.target;V.removeEventListener("dispose",En),Ds(V)}function Ds(P){Lr(P),ht.remove(P)}function Lr(P){let V=ht.get(P).programs;V!==void 0&&(V.forEach(function(et){Ot.releaseProgram(et)}),P.isShaderMaterial&&Ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,et,K,st,wt){V===null&&(V=tn);let Et=st.isMesh&&st.matrixWorld.determinantAffine()<0,It=Q(P,V,et,K,st);R.setMaterial(K,Et);let zt=et.index,$t=1;if(K.wireframe===!0){if(zt=xt.getWireframeAttribute(et),zt===void 0)return;$t=2}let Bt=et.drawRange,xe=et.attributes.position,qt=Bt.start*$t,Ae=(Bt.start+Bt.count)*$t;wt!==null&&(qt=Math.max(qt,wt.start*$t),Ae=Math.min(Ae,(wt.start+wt.count)*$t)),zt!==null?(qt=Math.max(qt,0),Ae=Math.min(Ae,zt.count)):xe!=null&&(qt=Math.max(qt,0),Ae=Math.min(Ae,xe.count));let qe=Ae-qt;if(qe<0||qe===1/0)return;kt.setup(st,K,It,et,zt);let Ue,r=Rt;if(zt!==null&&(Ue=Nt.get(zt),r=_t,r.setIndex(Ue)),st.isMesh)K.wireframe===!0?(R.setLineWidth(K.wireframeLinewidth*Ge()),r.setMode(ot.LINES)):r.setMode(ot.TRIANGLES);else if(st.isLine){let h=K.linewidth;h===void 0&&(h=1),R.setLineWidth(h*Ge()),st.isLineSegments?r.setMode(ot.LINES):st.isLineLoop?r.setMode(ot.LINE_LOOP):r.setMode(ot.LINE_STRIP)}else st.isPoints?r.setMode(ot.POINTS):st.isSprite&&r.setMode(ot.TRIANGLES);if(st.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))r.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let h=st._multiDrawStarts,u=st._multiDrawCounts,x=st._multiDrawCount,M=zt?Nt.get(zt).bytesPerElement:1,I=ht.get(K).currentProgram.getUniforms();for(let F=0;F<x;F++)I.setValue(ot,"_gl_DrawID",F),r.render(h[F]/M,u[F])}else if(st.isInstancedMesh)r.renderInstances(qt,qe,st.count);else if(et.isInstancedBufferGeometry){let h=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,u=Math.min(et.instanceCount,h);r.renderInstances(qt,qe,u)}else r.render(qt,qe)};function Li(P,V,et,K){k!==null&&P.isNodeMaterial&&k.setObject(K,P),fe===!0&&Zt.setState(P,et,!1),P.transparent===!0&&P.side===yn&&P.forceSinglePass===!1?(P.side=wn,P.needsUpdate=!0,O(P,V,K),P.side=Ki,P.needsUpdate=!0,O(P,V,K),P.side=yn):O(P,V,K)}this.compile=function(P,V,et=null){et===null&&(et=P),k!==null&&k.renderStart(P,V,et),E=q.get(et),E.init(V),w.push(E),et.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(E.pushLight(st),st.castShadow&&E.pushShadow(st))}),P!==et&&P.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(E.pushLight(st),st.castShadow&&E.pushShadow(st))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Me=this.localClippingEnabled,fe=Zt.init(this.clippingPlanes,Me),fe===!0&&Zt.setGlobalState(this.clippingPlanes,V),k!==null&&te.render(E.state.shadowsArray,et,V);let K=new Set;return P.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let wt=st.material;if(wt)if(Array.isArray(wt))for(let Et=0;Et<wt.length;Et++){let It=wt[Et];Li(It,et,V,st),K.add(It)}else Li(wt,et,V,st),K.add(wt)}),E=w.pop(),k!==null&&k.renderEnd(),K},this.compileAsync=function(P,V,et=null){let K=this.compile(P,V,et);return new Promise(st=>{function wt(){if(K.forEach(function(Et){let zt=ht.get(Et).currentProgram;(zt===void 0||zt.isReady())&&K.delete(Et)}),K.size===0){st(P);return}setTimeout(wt,10)}Se.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ni=null;function Yn(P){Ni&&Ni(P)}function Os(){Ie.stop()}function Fs(){Ie.start()}let Ie=new Fp;Ie.setAnimationLoop(Yn),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(P){Ni=P,Xt.setAnimationLoop(P),P===null?Ie.stop():Ie.start()},Xt.addEventListener("sessionstart",Os),Xt.addEventListener("sessionend",Fs),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(P,V);let et=Xt.enabled===!0&&Xt.isPresenting===!0,K=D!==null&&(H===null||et)&&D.begin(U,H);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(V),V=Xt.getCamera()),P.isScene===!0&&P.onBeforeRender(U,P,V,H),E=q.get(P,w.length),E.init(V),E.state.textureUnits=mt.getTextureUnits(),w.push(E),de.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),re.setFromProjectionMatrix(de,Kn,V.reversedDepth),Me=this.localClippingEnabled,fe=Zt.init(this.clippingPlanes,Me),L=Ut.get(P,A.length),L.init(),A.push(L),Xt.enabled===!0&&Xt.isPresenting===!0){let Et=U.xr.getDepthSensingMesh();Et!==null&&Di(Et,V,-1/0,U.sortObjects)}Di(P,V,0,U.sortObjects),L.finish(),k!==null&&k.updateLights(E.state.lightsArray),U.sortObjects===!0&&L.sort(Ct,Qt),Pe=Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1,Pe&&se.addToRenderList(L,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&Zt.beginShadows();let st=E.state.shadowsArray;if(te.render(st,P,V),fe===!0&&Zt.endShadows(),(K&&D.hasRenderPass())===!1){let Et=L.opaque,It=L.transmissive;if(E.setupLights(),V.isArrayCamera){let zt=V.cameras;if(It.length>0)for(let $t=0,Bt=zt.length;$t<Bt;$t++){let xe=zt[$t];ri(Et,It,P,xe)}Pe&&se.render(P);for(let $t=0,Bt=zt.length;$t<Bt;$t++){let xe=zt[$t];as(L,P,xe,xe.viewport)}}else It.length>0&&ri(Et,It,P,V),Pe&&se.render(P),as(L,P,V)}H!==null&&tt===0&&(mt.updateMultisampleRenderTarget(H),mt.updateRenderTargetMipmap(H)),K&&D.end(U),P.isScene===!0&&P.onAfterRender(U,P,V),kt.resetDefaultState(),j=-1,X=null,w.pop(),w.length>0?(E=w[w.length-1],mt.setTextureUnits(E.state.textureUnits),fe===!0&&Zt.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?L=A[A.length-1]:L=null,k!==null&&k.renderEnd()};function Di(P,V,et,K){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLightProbeGrid)E.pushLightProbeGrid(P);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(re)){K&&Fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(de);let Et=Mt.update(P),It=P.material;It.visible&&L.push(P,Et,It,et,Fe.z,null,V)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(re))){let Et=Mt.update(P),It=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Fe.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Fe.copy(Et.boundingSphere.center)),Fe.applyMatrix4(P.matrixWorld).applyMatrix4(de)),Array.isArray(It)){let zt=Et.groups;for(let $t=0,Bt=zt.length;$t<Bt;$t++){let xe=zt[$t],qt=It[xe.materialIndex];qt&&qt.visible&&L.push(P,Et,qt,et,Fe.z,xe,V)}}else It.visible&&L.push(P,Et,It,et,Fe.z,null,V)}}let wt=P.children;for(let Et=0,It=wt.length;Et<It;Et++)Di(wt[Et],V,et,K)}function as(P,V,et,K){let{opaque:st,transmissive:wt,transparent:Et}=P;E.setupLightsView(et),fe===!0&&Zt.setGlobalState(U.clippingPlanes,et),K&&R.viewport(it.copy(K)),st.length>0&&xi(st,V,et),wt.length>0&&xi(wt,V,et),Et.length>0&&xi(Et,V,et),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ri(P,V,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let qt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new An(1,1,{generateMipmaps:!0,type:qt?si:Cn,minFilter:ts,samples:Math.max(4,W.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let wt=E.state.transmissionRenderTarget[K.id],Et=K.viewport||it;wt.setSize(Et.z*U.transmissionResolutionScale,Et.w*U.transmissionResolutionScale);let It=U.getRenderTarget(),zt=U.getActiveCubeFace(),$t=U.getActiveMipmapLevel();U.setRenderTarget(wt),U.getClearColor(Dt),Lt=U.getClearAlpha(),Lt<1&&U.setClearColor(16777215,.5),U.clear(),Pe&&se.render(et);let Bt=U.toneMapping;U.toneMapping=ei;let xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),fe===!0&&Zt.setGlobalState(U.clippingPlanes,K),xi(P,et,K),mt.updateMultisampleRenderTarget(wt),mt.updateRenderTargetMipmap(wt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ae=0,qe=V.length;Ae<qe;Ae++){let Ue=V[Ae],{object:r,geometry:h,material:u,group:x}=Ue;if(u.side===yn&&r.layers.test(K.layers)){let M=u.side;u.side=wn,u.needsUpdate=!0,ls(r,et,K,h,u,x),u.side=M,u.needsUpdate=!0,qt=!0}}qt===!0&&(mt.updateMultisampleRenderTarget(wt),mt.updateRenderTargetMipmap(wt))}U.setRenderTarget(It,zt,$t),U.setClearColor(Dt,Lt),xe!==void 0&&(K.viewport=xe),U.toneMapping=Bt}function xi(P,V,et){let K=V.isScene===!0?V.overrideMaterial:null;for(let st=0,wt=P.length;st<wt;st++){let Et=P[st],{object:It,geometry:zt,group:$t}=Et,Bt=Et.material;Bt.allowOverride===!0&&K!==null&&(Bt=K),It.layers.test(et.layers)&&ls(It,V,et,zt,Bt,$t)}}function ls(P,V,et,K,st,wt){k!==null&&st.isNodeMaterial&&k.setObject(P,st),P.onBeforeRender(U,V,et,K,st,wt),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),st.onBeforeRender(U,V,et,K,P,wt),st.transparent===!0&&st.side===yn&&st.forceSinglePass===!1?(st.side=wn,st.needsUpdate=!0,U.renderBufferDirect(et,V,K,st,P,wt),st.side=Ki,st.needsUpdate=!0,U.renderBufferDirect(et,V,K,st,P,wt),st.side=yn):U.renderBufferDirect(et,V,K,st,P,wt),P.onAfterRender(U,V,et,K,st,wt)}function O(P,V,et){V.isScene!==!0&&(V=tn);let K=ht.get(P),st=E.state.lights,wt=E.state.shadowsArray,Et=st.state.version,It=Ot.getParameters(P,st.state,wt,V,et,E.state.lightProbeGridArray),zt=Ot.getProgramCacheKey(It),$t=K.programs;K.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let Bt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;K.envMap=At.get(P.envMap||K.environment,Bt),K.envMapRotation=K.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,$t===void 0&&(P.addEventListener("dispose",En),$t=new Map,K.programs=$t);let xe=$t.get(zt);if(xe!==void 0){if(K.currentProgram===xe&&K.lightsStateVersion===Et)return ct(P,It),xe}else It.uniforms=Ot.getUniforms(P),k!==null&&P.isNodeMaterial&&k.build(P,et,It),P.onBeforeCompile(It,U),xe=Ot.acquireProgram(It,zt),$t.set(zt,xe),K.uniforms=It.uniforms;let qt=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qt.clippingPlanes=Zt.uniform),ct(P,It),K.needsLights=Ht(P),K.lightsStateVersion=Et,K.needsLights&&(qt.ambientLightColor.value=st.state.ambient,qt.lightProbe.value=st.state.probe,qt.sunLights.value=st.state.sun,qt.sunLightShadows.value=st.state.sunShadow,qt.directionalLights.value=st.state.directional,qt.directionalLightShadows.value=st.state.directionalShadow,qt.spotLights.value=st.state.spot,qt.spotLightShadows.value=st.state.spotShadow,qt.rectAreaLights.value=st.state.rectArea,qt.ltc_1.value=st.state.rectAreaLTC1,qt.ltc_2.value=st.state.rectAreaLTC2,qt.pointLights.value=st.state.point,qt.pointLightShadows.value=st.state.pointShadow,qt.hemisphereLights.value=st.state.hemi,qt.sunShadowMatrix.value=st.state.sunShadowMatrix,qt.sunShadowCascade.value=st.state.sunShadowCascade,qt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,qt.spotLightMatrix.value=st.state.spotLightMatrix,qt.spotLightMap.value=st.state.spotLightMap,qt.pointShadowMatrix.value=st.state.pointShadowMatrix),K.lightProbeGrid=E.state.lightProbeGridArray.length>0,K.currentProgram=xe,K.uniformsList=null,xe}function G(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=Tr.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function ct(P,V){let et=ht.get(P);et.outputColorSpace=V.outputColorSpace,et.batching=V.batching,et.batchingColor=V.batchingColor,et.instancing=V.instancing,et.instancingColor=V.instancingColor,et.instancingMorph=V.instancingMorph,et.skinning=V.skinning,et.morphTargets=V.morphTargets,et.morphNormals=V.morphNormals,et.morphColors=V.morphColors,et.morphTargetsCount=V.morphTargetsCount,et.numClippingPlanes=V.numClippingPlanes,et.numIntersection=V.numClipIntersection,et.vertexAlphas=V.vertexAlphas,et.vertexTangents=V.vertexTangents,et.toneMapping=V.toneMapping}function ut(P,V){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;S.setFromMatrixPosition(V.matrixWorld);for(let et=0,K=P.length;et<K;et++){let st=P[et];if(st.texture!==null&&st.boundingBox.containsPoint(S))return st}return null}function Q(P,V,et,K,st){V.isScene!==!0&&(V=tn),mt.resetTextureUnits();let wt=V.fog,Et=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,It=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:be.workingColorSpace,zt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$t=At.get(K.envMap||Et,zt),Bt=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qt=!!et.morphAttributes.position,Ae=!!et.morphAttributes.normal,qe=!!et.morphAttributes.color,Ue=ei;K.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ue=U.toneMapping);let r=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,h=r!==void 0?r.length:0,u=ht.get(K),x=E.state.lights;if(fe===!0&&(Me===!0||P!==X)){let Tt=P===X&&K.id===j;Zt.setState(K,P,Tt)}let M=!1;K.version===u.__version?(u.needsLights&&u.lightsStateVersion!==x.state.version||u.outputColorSpace!==It||st.isBatchedMesh&&u.batching===!1||!st.isBatchedMesh&&u.batching===!0||st.isBatchedMesh&&u.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&u.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&u.instancing===!1||!st.isInstancedMesh&&u.instancing===!0||st.isSkinnedMesh&&u.skinning===!1||!st.isSkinnedMesh&&u.skinning===!0||st.isInstancedMesh&&u.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&u.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&u.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&u.instancingMorph===!1&&st.morphTexture!==null||u.envMap!==$t||K.fog===!0&&u.fog!==wt||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==Zt.numPlanes||u.numIntersection!==Zt.numIntersection)||u.vertexAlphas!==Bt||u.vertexTangents!==xe||u.morphTargets!==qt||u.morphNormals!==Ae||u.morphColors!==qe||u.toneMapping!==Ue||u.morphTargetsCount!==h||!!u.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(M=!0):(M=!0,u.__version=K.version);let I=u.currentProgram;M===!0&&(I=O(K,V,st),k&&K.isNodeMaterial&&k.onUpdateProgram(K,I,u));let F=!1,Z=!1,J=!1,at=I.getUniforms(),bt=u.uniforms;if(R.useProgram(I.program)&&(F=!0,Z=!0,J=!0),K.id!==j&&(j=K.id,Z=!0),u.needsLights){let Tt=ut(E.state.lightProbeGridArray,st);u.lightProbeGrid!==Tt&&(u.lightProbeGrid=Tt,Z=!0)}if(F||X!==P){R.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),at.setValue(ot,"projectionMatrix",P.projectionMatrix),at.setValue(ot,"viewMatrix",P.matrixWorldInverse);let jt=at.map.cameraPosition;jt!==void 0&&jt.setValue(ot,Ee.setFromMatrixPosition(P.matrixWorld)),W.logarithmicDepthBuffer&&at.setValue(ot,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&at.setValue(ot,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,Z=!0,J=!0)}if(u.needsLights&&(x.state.sunShadowMap.length>0&&at.setValue(ot,"sunShadowMap",x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&at.setValue(ot,"directionalShadowMap",x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&at.setValue(ot,"spotShadowMap",x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&at.setValue(ot,"pointShadowMap",x.state.pointShadowMap,mt)),st.isSkinnedMesh){at.setOptional(ot,st,"bindMatrix"),at.setOptional(ot,st,"bindMatrixInverse");let Tt=st.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),at.setValue(ot,"boneTexture",Tt.boneTexture,mt))}st.isBatchedMesh&&(at.setOptional(ot,st,"batchingTexture"),at.setValue(ot,"batchingTexture",st._matricesTexture,mt),at.setOptional(ot,st,"batchingIdTexture"),at.setValue(ot,"batchingIdTexture",st._indirectTexture,mt),at.setOptional(ot,st,"batchingColorTexture"),st._colorsTexture!==null&&at.setValue(ot,"batchingColorTexture",st._colorsTexture,mt));let vt=et.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&rt.update(st,et,I),(Z||u.receiveShadow!==st.receiveShadow)&&(u.receiveShadow=st.receiveShadow,at.setValue(ot,"receiveShadow",st.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(bt.envMapIntensity.value=V.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=Pb()),Z){if(at.setValue(ot,"toneMappingExposure",U.toneMappingExposure),u.needsLights&&ft(bt,J),wt&&K.fog===!0&&Gt.refreshFogUniforms(bt,wt),Gt.refreshMaterialUniforms(bt,K,pt,dt,E.state.transmissionRenderTarget[P.id]),u.needsLights&&u.lightProbeGrid){let Tt=u.lightProbeGrid;bt.probesSH.value=Tt.texture,bt.probesMin.value.copy(Tt.boundingBox.min),bt.probesMax.value.copy(Tt.boundingBox.max),bt.probesResolution.value.copy(Tt.resolution)}Tr.upload(ot,G(u),bt,mt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Tr.upload(ot,G(u),bt,mt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&at.setValue(ot,"center",st.center),at.setValue(ot,"modelViewMatrix",st.modelViewMatrix),at.setValue(ot,"normalMatrix",st.normalMatrix),at.setValue(ot,"modelMatrix",st.matrixWorld),K.uniformsGroups!==void 0){let Tt=K.uniformsGroups;for(let jt=0,he=Tt.length;jt<he;jt++){let ye=Tt[jt];St.update(ye,I),St.bind(ye,I)}}return I}function ft(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Ht(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,V,et){let K=ht.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ht.get(P.texture).__webglTexture=V,ht.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let et=ht.get(P);et.__webglFramebuffer=V,et.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,et=0){H=P,Y=V,tt=et;let K=null,st=!1,wt=!1;if(P){let It=ht.get(P);if(It.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(ot.FRAMEBUFFER,It.__webglFramebuffer),it.copy(P.viewport),gt.copy(P.scissor),yt=P.scissorTest,R.viewport(it),R.scissor(gt),R.setScissorTest(yt),j=-1;return}else if(It.__webglFramebuffer===void 0)mt.setupRenderTarget(P);else if(It.__hasExternalTextures)mt.rebindTextures(P,ht.get(P.texture).__webglTexture,ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Bt=P.depthTexture;if(It.__boundDepthTexture!==Bt){if(Bt!==null&&ht.has(Bt)&&(P.width!==Bt.image.width||P.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(P)}}let zt=P.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);let $t=ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($t[V])?K=$t[V][et]:K=$t[V],st=!0):P.samples>0&&mt.useMultisampledRTT(P)===!1?K=ht.get(P).__webglMultisampledFramebuffer:Array.isArray($t)?K=$t[et]:K=$t,it.copy(P.viewport),gt.copy(P.scissor),yt=P.scissorTest}else it.copy(Ft).multiplyScalar(pt).floor(),gt.copy(Kt).multiplyScalar(pt).floor(),yt=Oe;if(et!==0&&(K=z),R.bindFramebuffer(ot.FRAMEBUFFER,K)&&R.drawBuffers(P,K),R.viewport(it),R.scissor(gt),R.setScissorTest(yt),st){let It=ht.get(P.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_CUBE_MAP_POSITIVE_X+V,It.__webglTexture,et)}else if(wt){let It=V;for(let zt=0;zt<P.textures.length;zt++){let $t=ht.get(P.textures[zt]);ot.framebufferTextureLayer(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0+zt,$t.__webglTexture,et,It)}}else if(P!==null&&et!==0){let It=ht.get(P.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,It.__webglTexture,et)}j=-1};function ce(P){let V=ht.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=W.textureFormatReadable(P.format),V.__typeReadable=W.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,et,K,st,wt,Et,It=0){if(!(P&&P.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(zt=zt[Et]),zt){R.bindFramebuffer(ot.FRAMEBUFFER,zt);try{let $t=P.textures[It],Bt=$t.format,xe=$t.type;P.textures.length>1&&ot.readBuffer(ot.COLOR_ATTACHMENT0+It);let qt=ce($t);if(qt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-K&&et>=0&&et<=P.height-st&&ot.readPixels(V,et,K,st,Pt.convert(Bt),Pt.convert(xe),wt)}finally{let $t=H!==null?ht.get(H).__webglFramebuffer:null;R.bindFramebuffer(ot.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(P,V,et,K,st,wt,Et,It=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(zt=zt[Et]),zt)if(V>=0&&V<=P.width-K&&et>=0&&et<=P.height-st){R.bindFramebuffer(ot.FRAMEBUFFER,zt);let $t=P.textures[It],Bt=$t.format,xe=$t.type;P.textures.length>1&&ot.readBuffer(ot.COLOR_ATTACHMENT0+It);let qt=ce($t);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=ot.createBuffer();ot.bindBuffer(ot.PIXEL_PACK_BUFFER,Ae),ot.bufferData(ot.PIXEL_PACK_BUFFER,wt.byteLength,ot.STREAM_READ),ot.readPixels(V,et,K,st,Pt.convert(Bt),Pt.convert(xe),0),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,null);let qe=H!==null?ht.get(H).__webglFramebuffer:null;R.bindFramebuffer(ot.FRAMEBUFFER,qe);let Ue=ot.fenceSync(ot.SYNC_GPU_COMMANDS_COMPLETE,0);return ot.flush(),await sp(ot,Ue,4),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,Ae),ot.getBufferSubData(ot.PIXEL_PACK_BUFFER,0,wt),ot.bindBuffer(ot.PIXEL_PACK_BUFFER,null),ot.deleteBuffer(Ae),ot.deleteSync(Ue),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,et=0){let K=Math.pow(2,-et),st=Math.floor(P.image.width*K),wt=Math.floor(P.image.height*K),Et=V!==null?V.x:0,It=V!==null?V.y:0;mt.setTexture2D(P,0),ot.copyTexSubImage2D(ot.TEXTURE_2D,et,0,0,Et,It,st,wt),R.unbindTexture()},this.copyTextureToTexture=function(P,V,et=null,K=null,st=0,wt=0){let Et,It,zt,$t,Bt,xe,qt,Ae,qe,Ue=P.isCompressedTexture?P.mipmaps[wt]:P.image;if(et!==null)Et=et.max.x-et.min.x,It=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,Bt=et.min.y,xe=et.isBox3?et.min.z:0;else{let bt=Math.pow(2,-st);Et=Math.floor(Ue.width*bt),It=Math.floor(Ue.height*bt),P.isDataArrayTexture?zt=Ue.depth:P.isData3DTexture?zt=Math.floor(Ue.depth*bt):zt=1,$t=0,Bt=0,xe=0}K!==null?(qt=K.x,Ae=K.y,qe=K.z):(qt=0,Ae=0,qe=0);let r=Pt.convert(V.format),h=Pt.convert(V.type),u;V.isData3DTexture?(mt.setTexture3D(V,0),u=ot.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(mt.setTexture2DArray(V,0),u=ot.TEXTURE_2D_ARRAY):(mt.setTexture2D(V,0),u=ot.TEXTURE_2D),R.activeTexture(ot.TEXTURE0),R.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,V.flipY),R.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),R.pixelStorei(ot.UNPACK_ALIGNMENT,V.unpackAlignment);let x=R.getParameter(ot.UNPACK_ROW_LENGTH),M=R.getParameter(ot.UNPACK_IMAGE_HEIGHT),I=R.getParameter(ot.UNPACK_SKIP_PIXELS),F=R.getParameter(ot.UNPACK_SKIP_ROWS),Z=R.getParameter(ot.UNPACK_SKIP_IMAGES);R.pixelStorei(ot.UNPACK_ROW_LENGTH,Ue.width),R.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,Ue.height),R.pixelStorei(ot.UNPACK_SKIP_PIXELS,$t),R.pixelStorei(ot.UNPACK_SKIP_ROWS,Bt),R.pixelStorei(ot.UNPACK_SKIP_IMAGES,xe);let J=P.isDataArrayTexture||P.isData3DTexture,at=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let bt=ht.get(P),vt=ht.get(V),Tt=ht.get(bt.__renderTarget),jt=ht.get(vt.__renderTarget);R.bindFramebuffer(ot.READ_FRAMEBUFFER,Tt.__webglFramebuffer),R.bindFramebuffer(ot.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let he=0;he<zt;he++)J&&(ot.framebufferTextureLayer(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ht.get(P).__webglTexture,st,xe+he),ot.framebufferTextureLayer(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ht.get(V).__webglTexture,wt,qe+he)),ot.blitFramebuffer($t,Bt,Et,It,qt,Ae,Et,It,ot.DEPTH_BUFFER_BIT,ot.NEAREST);R.bindFramebuffer(ot.READ_FRAMEBUFFER,null),R.bindFramebuffer(ot.DRAW_FRAMEBUFFER,null)}else if(st!==0||P.isRenderTargetTexture||ht.has(P)){let bt=ht.get(P),vt=ht.get(V);R.bindFramebuffer(ot.READ_FRAMEBUFFER,B),R.bindFramebuffer(ot.DRAW_FRAMEBUFFER,$);for(let Tt=0;Tt<zt;Tt++)J?ot.framebufferTextureLayer(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,bt.__webglTexture,st,xe+Tt):ot.framebufferTexture2D(ot.READ_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,bt.__webglTexture,st),at?ot.framebufferTextureLayer(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,vt.__webglTexture,wt,qe+Tt):ot.framebufferTexture2D(ot.DRAW_FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_2D,vt.__webglTexture,wt),st!==0?ot.blitFramebuffer($t,Bt,Et,It,qt,Ae,Et,It,ot.COLOR_BUFFER_BIT,ot.NEAREST):at?ot.copyTexSubImage3D(u,wt,qt,Ae,qe+Tt,$t,Bt,Et,It):ot.copyTexSubImage2D(u,wt,qt,Ae,$t,Bt,Et,It);R.bindFramebuffer(ot.READ_FRAMEBUFFER,null),R.bindFramebuffer(ot.DRAW_FRAMEBUFFER,null)}else at?P.isDataTexture||P.isData3DTexture?ot.texSubImage3D(u,wt,qt,Ae,qe,Et,It,zt,r,h,Ue.data):V.isCompressedArrayTexture?ot.compressedTexSubImage3D(u,wt,qt,Ae,qe,Et,It,zt,r,Ue.data):ot.texSubImage3D(u,wt,qt,Ae,qe,Et,It,zt,r,h,Ue):P.isDataTexture?ot.texSubImage2D(ot.TEXTURE_2D,wt,qt,Ae,Et,It,r,h,Ue.data):P.isCompressedTexture?ot.compressedTexSubImage2D(ot.TEXTURE_2D,wt,qt,Ae,Ue.width,Ue.height,r,Ue.data):ot.texSubImage2D(ot.TEXTURE_2D,wt,qt,Ae,Et,It,r,h,Ue);R.pixelStorei(ot.UNPACK_ROW_LENGTH,x),R.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,M),R.pixelStorei(ot.UNPACK_SKIP_PIXELS,I),R.pixelStorei(ot.UNPACK_SKIP_ROWS,F),R.pixelStorei(ot.UNPACK_SKIP_IMAGES,Z),wt===0&&V.generateMipmaps&&ot.generateMipmap(u),R.unbindTexture()},this.initRenderTarget=function(P){ht.get(P).__webglFramebuffer===void 0&&mt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?mt.setTextureCube(P,0):P.isData3DTexture?mt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?mt.setTexture2DArray(P,0):mt.setTexture2D(P,0),R.unbindTexture()},this.resetState=function(){Y=0,tt=0,H=null,R.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}});function Ps(n,t){let e=0;for(let i of t)_i(n,i)&&(e+=Ze(i)>0?1:-1);return e>0}function Cu(n){let t=Pu(n);return Rb(t)}function Pu(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?on(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],o=new Map;for(let p of t){let m=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?un(p.loops,ge(p.loops,-p.tool.diameter)):p.loops:null;if(!m?.length)continue;let y=Math.max(0,p.zBottom);o.set(y,[...o.get(y)||[],...m])}let c=[...o.keys()].sort((p,m)=>p-m),l=[],a=[];for(let p of c){let m=on(o.get(p)),y=je(pa(un(m,a),s),.01);p>0&&y.length&&l.push({z:p,region:y}),a=on([...a,...m])}let f=on(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?on([...o.values()].flat().filter(p=>Ps(p[0],f))):[],g=je(on([...un(s,a),...un(f,d)]),.01);return l.push({z:e,region:g}),l}function Gp(n){let t=[];for(let e of n.ops){if(e.enabled===!1)continue;let i=e.tool.diameter;e.kind==="cutout"?t.push(...un(ge(e.region,i),e.region)):e.kind==="inside"?t.push(...un(e.loops,ge(e.loops,-i))):e.kind==="pocket"&&t.push(...e.region)}return on(t)}function Rb(n){let t=o=>{for(let c of n)if(Ps(o,c.region))return c.z;return 0},e=[],i=[],s=(o,c,l)=>(e.push(o,c,l),e.length/3-1);for(let o of n)for(let[c,...l]of $n(o.region)){let a=y=>y.map(([b,v])=>new Jt(b,v)),f=a(c),d=l.map(a),g=Oo.triangulateShape(f,d),p=[...f,...d.flat()],m=e.length/3;for(let y of p)e.push(y.x,y.y,o.z);for(let y of g)i.push(m+y[0],m+y[1],m+y[2]);for(let y of[c,...l])for(let b=0;b<y.length;b++){let v=y[b],_=y[(b+1)%y.length],T=_[0]-v[0],C=_[1]-v[1],S=Math.hypot(T,C);if(S<1e-9)continue;let L=(v[0]+_[0])/2,E=(v[1]+_[1])/2,A=C/S*.05,w=-T/S*.05,D=Ps([L+A,E+w],o.region)?[L-A,E-w]:[L+A,E+w],U=t(D);if(U>=o.z-1e-6)continue;let N=s(v[0],v[1],o.z),k=s(_[0],_[1],o.z),z=s(_[0],_[1],U),B=s(v[0],v[1],U);i.push(N,k,z,N,z,B)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var Iu=le(()=>{sa();no()});function Wn(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,o)=>n-(o+1)*(n-t)/i)}function Is(n,t,e,i,s,o,c){let l=[...t.breaks(e,i),i];if(c)for(let f of c.edges(e,i))l.push(f);l.sort((f,d)=>f-d);let a=e;for(let f of l){if(f-a<1e-9)continue;let d=(a+f)/2,g=c&&c.inside(d)?c.top:-1/0,[p,m]=t.at(a),y=Math.max(s(a),g),b=n.at;b&&(Math.abs(b.z-y)>1e-6||Math.abs(b.x-p)>1e-6||Math.abs(b.y-m)>1e-6)&&n.feed(p,m,y,o);let[v,_]=t.at(f);n.feed(v,_,Math.max(s(f),g),o),a=f}}function Ob(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,o=n.p;for(let c=0;c<o.length;c++){let[l,a]=o[c],[f,d]=o[(c+1)%o.length],g=l*d-f*a;e+=g,i+=(l+f)*g,s+=(a+d)*g}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[c,l]of o)if(Math.hypot(c-i,l-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Fb(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Ob(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function Ec(n,t,e,i,s,o,c){let l=Math.tan(o.rampAngle*Math.PI/180),a=t.length<1?l:Fb(t,o),f=a>l*1.001,d=Math.max(0,(i-s)/a);if(t.length<1||d<1e-6||a>1){let[m,y]=t.at(e),b=f?Wn(i,s,o.stepdown):[s];for(let v of b)n.feed(m,y,c&&c.inside(e)?Math.max(v,c.top):v,f?Math.min(o.plunge,o.feed):o.plunge),Is(n,t,e,e+t.length,()=>v,o.feed,c);return e}let g=f?Math.max(1,Math.min(o.feed,Math.round(o.plunge*Math.sqrt(1+a*a)/a))):Math.min(o.feed,o.plunge*2),p=e+d;return Is(n,t,e,p,m=>i-(m-e)/d*(i-s),g,c),Is(n,t,p,p+t.length,()=>s,o.feed,c),p}function Ub(n,t,e,i){let s=[];for(let o=t,c=0;c<500;o+=e,c++){let l=zn(je(ge(n,-o,i),.001),.005);if(!l.length)break;s.push(l)}return s}function Bb(n){let t=n.map((s,o)=>s.map(c=>({loop:c,depth:o,kids:[]})));for(let s=1;s<t.length;s++)for(let o of t[s])(t[s-1].find(l=>_i(o.loop[0],l.loop)&&Math.sign(Ze(l.loop))===Math.sign(Ze(o.loop)))||t[s-1].find(l=>_i(o.loop[0],l.loop))||t[0][0]).kids.push(o);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let o of s.kids)i(o);e[e.length-1].push(s.loop)};for(let s of t[0]||[])Ze(s.loop)>0&&i(s);for(let s of t[0]||[])Ze(s.loop)<=0&&!t[0].some(o=>o.kids.includes(s))&&i(s);return e}function Pr(n,t){let e=0;for(let i of t)_i(n,i)&&(e+=Ze(i)>0?1:-1);return e>0}function kb(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let o=s/i;if(!Pr([n[0]+(t[0]-n[0])*o,n[1]+(t[1]-n[1])*o],e))return!1}return!0}function wc(n,t,e,i,s,o,c,l=null,a=null){let f=Math.min(i.stepover,e*.95),d=Ub(t,e+c,f,c>=.2?.05:void 0);if(!d.length)return;let g=ge(t,-(e+c)+.01),p=Bb(d),m=s;for(let y of Wn(s,o,i.stepdown)){for(let b of p){let v=new Bn(b[0]),[_,T]=v.at(0);n.goTo(_,T,Math.max(m,a?a(_,T):m)),n.feed(_,T,m,i.plunge);let C=Ec(n,v,0,m,y,i);for(let S=1;S<b.length;S++){let L=v.at(C),E=new Bn(b[S]),A=E.nearest(L);if(!kb(L,E.at(A),g)){[_,T]=E.at(A);let w=n.travel?Math.max(m+1,Math.min(l??1/0,n.travel({x:L[0],y:L[1]},{x:_,y:T}))):l??m+1;n.rapid(L[0],L[1],w),n.rapid(_,T,w);let D=Math.max(m,a?a(_,T):m)+1;w>D&&n.rapid(_,T,D),n.feed(_,T,y,i.plunge)}Is(n,E,A,A+E.length,()=>y,i.feed),v=E,C=A}}m=y}n.retract()}function Wp(n,t,e,i,s,o,c){let l=zn(je(ge(t,-e),.001),.005);for(let a of l){let f=new Bn(a),[d,g]=f.at(0);n.goTo(d,g,s);for(let p of Wn(s,o,c))n.feed(d,g,p,i.plunge),Is(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function zb(n,t,e,i,s,o,c,l){let a=e?ge(e,-(i-.05)):null,f=e?ge(e,-(i+.05)):null,d=g=>!e||Pr(g,a)&&!Pr(g,f);for(let g of zn(je(ge(t,-(i+.02)),.001),.005)){let p=new Bn(g),m=Math.max(8,Math.ceil(p.length/.5)),y=Array.from({length:m},(_,T)=>d(p.at(T/m*p.length)));if(!y.some(Boolean))continue;let b=y.every(Boolean),v=b?0:y.indexOf(!1);for(let _=0;_<m;_++){let T=(v+_)%m;if(!y[T]||!b&&y[(T-1+m)%m])continue;let C=T;for(;C-T<m-1&&y[(C+1)%m];)C++;let S=T/m*p.length,L=b?S+p.length:(C+1)/m*p.length,[E,A]=p.at(S);if(n.goTo(E,A,Math.max(o,l(E,A))),n.feed(E,A,c,s.plunge),Is(n,p,S,L,()=>c,s.feed*.9),n.retract(),b)break}}}function Vb(n,t,e){for(let i of t)for(let s of Cr(i.loops.map(o=>[o]),n.at).map(o=>o[0])){let o=new Bn(s.slice().reverse()),c=Math.max(8,Math.ceil(o.length/.25)),l=Array.from({length:c},(d,g)=>{let p=o.at(g/c*o.length);return!Pr(p,i.bad)&&(!i.keep||Pr(p,i.keep))});if(!l.some(Boolean))continue;let a=l.every(Boolean),f=a?0:l.indexOf(!1);for(let d=0;d<c;d++){let g=(f+d)%c;if(!l[g]||!a&&l[(g-1+c)%c])continue;let p=g;for(;p-g<c-1&&l[(p+1)%c];)p++;let m=g/c*o.length,y=a?m+o.length:p/c*o.length;if(!a&&y-m<.5)continue;let[b,v]=o.at(m);for(let _ of Wn(i.z,i.z-i.depth,Math.max(e.stepdown,i.depth/2)))a?(!n.at||Math.hypot(n.at.x-b,n.at.y-v)>1e-6)&&n.goTo(b,v,i.z):n.goTo(b,v,i.z),n.feed(b,v,_,e.plunge),Is(n,o,m,y,()=>_,e.feed),a||n.retract();if(n.retract(),a)break}}}function Hb(n,t,e,i,s,o,c){let l=je(un(t,ge(ge(t,-i),i)),.01);if(!l.length)return;let a=ge(l,e+.5);for(let f of zn(je(ge(t,-e),.001),.005)){let d=new Bn(f),g=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:g},(y,b)=>a.some(v=>_i(d.at(b/g*d.length),v)));if(p.every(Boolean)){Wp(n,t,e,s,o,c,s.stepdown);return}let m=p.indexOf(!1);for(let y=0;y<g;y++){let b=(m+y)%g;if(!p[b]||p[(b-1+g)%g])continue;let v=b;for(;p[(v+1)%g]&&v-b<g;)v++;let _=b/g*d.length,T=(v+1)/g*d.length,[C,S]=d.at(_);n.goTo(C,S,o);let L=!0;for(let E of Wn(o,c,s.stepdown)){let A=[...d.breaks(_,T),T],w=L?A:[...A.slice(0,-1).reverse(),_],[D,U]=d.at(L?_:T);n.feed(D,U,E,s.plunge);for(let N of w){let[k,z]=d.at(N);n.feed(k,z,E,s.feed)}L=!L}n.retract()}}}function Gb(n,t,e,i,s,o){let c=Math.min(i.stepover,e*1.6),l=t.minX-e-2,a=t.maxX+e+2;for(let f of Wn(s,o,i.stepdown)){let d=t.minY+e*.6;n.goTo(l,d,s),n.feed(l,d,f,i.plunge);let g=1;for(;n.feed(g>0?a:l,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+c,t.maxY-e*.6),n.feed(g>0?a:l,d,f,i.feed),g=-g}n.retract()}function Xb(n,t,e,i){let s=t.thread,o=t.tool.cut??t.tool.diameter,c=Math.max(0,(s.major-o)/2),l=s.pitch,a=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let g=n.at||d[0],p=0;d.forEach((y,b)=>{Math.hypot(y.x-g.x,y.y-g.y)<Math.hypot(d[p].x-g.x,d[p].y-g.y)&&(p=b)});let[m]=d.splice(p,1);n.goTo(m.x,m.y,t.zTop);for(let y of Xp[i]||Xp.balanced){let b=c*y;n.feed(m.x,m.y,t.zTop,e.plunge),n.feed(m.x,m.y,s.zLow,e.plunge);let v=s.zLow;for(let A=1;A<=f/2;A++){let w=Math.PI+Math.PI*A/(f/2);v=s.zLow+l/4*(A/(f/2)),n.feed(m.x+b/2+b/2*Math.cos(w),m.y+a*(b/2)*Math.sin(w),v,e.feed)}let _=(s.zHigh-v)/l,T=Math.max(1,Math.ceil(_*f)),C=0;for(let A=1;A<=T;A++)C=2*Math.PI*_*A/T,n.feed(m.x+b*Math.cos(C),m.y+a*b*Math.sin(C),v+l*C/(2*Math.PI),e.feed);let S=v+l*_,L=m.x+b/2*Math.cos(C),E=m.y+a*(b/2)*Math.sin(C);for(let A=1;A<=f/2;A++){let w=C+Math.PI*A/(f/2);n.feed(L+b/2*Math.cos(w),E+a*(b/2)*Math.sin(w),Math.min(t.zTop,S+l/4*(A/(f/2))),e.feed)}}n.feed(m.x,m.y,t.zTop,e.feed),n.retract()}}function Wb(n,t,e,i,s,o){let c=t.slice();for(;c.length;){let l=n.at||c[0],a=0;c.forEach((m,y)=>{Math.hypot(m.x-l.x,m.y-l.y)<Math.hypot(c[a].x-l.x,c[a].y-l.y)&&(a=y)});let[f]=c.splice(a,1),d=Math.max(0,f.d/2-e),g=Math.max(1,Math.ceil((s-o)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let m=1;m<=(g+1)*p;m++){let y=2*Math.PI*m/p,b=Math.max(o,s-(s-o)*m/(g*p));n.feed(f.x+d*Math.cos(y),f.y+d*Math.sin(y),b,i.feed)}n.feed(f.x,f.y,o,i.feed),n.retract()}}function Yb(n,t,e,i,s,o){let c=Math.max(.5,o*1.5);for(let l of t){n.goTo(l.x,l.y,i);let a=i;for(;a>s+1e-6;){let f=Math.max(s,a-c);a<i&&n.rapid(l.x,l.y,a+.5),n.feed(l.x,l.y,f,e.plunge),n.rapid(l.x,l.y,i+1),a=f}n.retract()}}function Yp(n,t,e,i,s=null){let o=s?s.length:Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!o)return null;let c=t.tabs.length??li(t.material).length,l=2*e+c,a=Array.from({length:o},(d,g)=>{let p=s?s[g]:(g+.5)/o*n;return[p-l/2,p+l/2]}),f=n;return{top:i+(t.tabs.height??li(t.material).height),inside:d=>{let g=(d%f+f)%f;return a.some(([p,m])=>g>p&&g<m)},edges:(d,g)=>{let p=[];for(let m=Math.floor(d/f);m*f<=g;m++)for(let[y,b]of a)for(let v of[y,b]){let _=m*f+v;_>d&&_<g&&p.push(_)}return p}}}function $p(n,t,e){if(!e.tabs.enabled)return[];let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of $n(n).map(c=>c[0]))for(let c of zn(je(ge([o],t),.001),.005).filter(l=>Ze(l)>0)){let l=new Bn(c.slice().reverse());for(let a=0;a<i;a++)s.push(l.at((a+.5)/i*l.length))}return s}function qp(n,t){let e=[];for(let i of n){let s=new Bn(i);for(let o=0;o<t;o++)e.push(s.at((o+.5)/t*s.length))}return e}function Zp(n,t,e,i){return!t||!t.length?null:t.map(s=>n.project(s)).filter(s=>s.dist<=i).map(s=>s.at).sort((s,o)=>s-o)}function $b(n,t,e,i,s,o,c,l){let a=[{off:e+l,fd:i}];l>0&&a.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let f=Math.max(0,Math.round(c.tabs.count));for(let d of a)for(let g of $n(t).map(p=>p[0])){let p=zn(je(ge([g],d.off),.001),.005).filter(y=>Ze(y)>0),m=l>0&&!d.finish&&c.tabs.enabled&&f?qp(zn(je(ge([g],e),.001),.005).filter(y=>Ze(y)>0).map(y=>y.slice().reverse()),f):null;for(let y of p){let b=new Bn(y.slice().reverse()),v=Yp(b.length,c,e,0,Zp(b,m,f,l+.05)),[_,T]=b.at(0);n.goTo(_,T,s),n.feed(_,T,s,i.plunge);let C=0,S=s,L=d.finish?Wn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Wn(s,o,i.stepdown);for(let E of L)C=Ec(n,b,C,S,E,d.fd,v),S=E;n.retract()}}}function qb(n,t,e,i,s,o,c,l,a){let f={...c,tabs:{...c.tabs,enabled:!!a}},d=[{off:e+l,fd:i}];l>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let g=new Set,p=Math.max(0,Math.round(f.tabs.count));for(let m of d)for(let y of Cr(t.map(b=>[Ze(b)<0?b.slice().reverse():b]),n.at).map(b=>b[0])){let b=zn(je(ge([y],-m.off),.001),.005).filter(_=>Ze(_)>0);!m.finish&&b.length&&g.add(y);let v=l>0&&!m.finish&&f.tabs.enabled&&p?qp(zn(je(ge([y],-e),.001),.005).filter(_=>Ze(_)>0),p):null;for(let _ of b){let T=new Bn(_),C=Yp(T.length,f,e,0,Zp(T,v,p,l+.05)),[S,L]=T.at(0);n.goTo(S,L,s),n.feed(S,L,s,i.plunge);let E=0,A=s,w=m.finish&&g.has(y)?Wn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Wn(s,o,i.stepdown);for(let D of w)E=Ec(n,T,E,A,D,m.fd,C),A=D;n.retract()}}}function Zb(n,t,e,i,s){let o=t.slice();for(;o.length;){let c=n.at||{x:o[0].pts[0][0],y:o[0].pts[0][1]},l=0,a=!1,f=1/0;o.forEach((p,m)=>{let y=p.pts[0],b=p.pts[p.pts.length-1],v=Math.hypot(y[0]-c.x,y[1]-c.y),_=p.closed?1/0:Math.hypot(b[0]-c.x,b[1]-c.y);Math.min(v,_)<f&&(f=Math.min(v,_),l=m,a=_<v)});let[d]=o.splice(l,1),g=a?d.pts.slice().reverse():d.pts;if(d.closed){let p=new Bn(g[0][0]===g.at(-1)[0]&&g[0][1]===g.at(-1)[1]?g.slice(0,-1):g),[m,y]=p.at(0);n.goTo(m,y,i),n.feed(m,y,i,e.plunge);let b=0,v=i;for(let _ of Wn(i,s,e.stepdown))b=Ec(n,p,b,v,_,e),v=_}else{let p=g;n.goTo(p[0][0],p[0][1],i);for(let m of Wn(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],m,e.plunge);for(let[y,b]of p.slice(1))n.feed(y,b,m,e.feed);p=p.slice().reverse()}}n.retract()}}function Jb(n,t,e){let i=t.diameter/2,s=n.cell,o=t.kind==="ball",c=s*Math.SQRT1_2,l=Math.ceil((i+c)/s),a=S=>o?i-Math.sqrt(Math.max(0,i*i-S*S)):0,f=[];for(let S=-l;S<=l;S++)for(let L=-l;L<=l;L++){let E=Math.max(0,Math.hypot(L,S)*s-c);E<=i+1e-9&&f.push(L,S,a(E))}let{nx:d,ny:g,h:p,x0:m,y0:y}=n,b={r:i,c:s,n:l,zFloor:e,x:S=>m+S*s,y:S=>y+S*s};b.drop=(S,L)=>{let E=-1/0;for(let A=0;A<f.length;A+=3){let w=S+f[A],D=L+f[A+1];if(w<0||D<0||w>=d||D>=g)continue;let U=p[D*d+w]-f[A+2];U>E&&(E=U)}return E===-1/0?null:Math.max(E,e)},b.dropAt=(S,L)=>{let E=(S-m)/s,A=(L-y)/s,w=(i+c)/s,D=-1/0;for(let U=Math.max(0,Math.ceil(A-w));U<=Math.min(g-1,Math.floor(A+w));U++)for(let N=Math.max(0,Math.ceil(E-w));N<=Math.min(d-1,Math.floor(E+w));N++){let k=Math.max(0,Math.hypot(N-E,U-A)*s-c);if(k>i)continue;let z=p[U*d+N]-a(k);z>D&&(D=z)}return D===-1/0?null:Math.max(D,e)},b.underAt=(S,L)=>{let E=(S-m)/s,A=(L-y)/s,w=(i+c)/s,D=e;for(let U=Math.max(0,Math.ceil(A-w));U<=Math.min(g-1,Math.floor(A+w));U++)for(let N=Math.max(0,Math.ceil(E-w));N<=Math.min(d-1,Math.floor(E+w));N++)p[U*d+N]>D&&(D=p[U*d+N]);return D};let v=1/0,_=-1,T=1/0,C=-1;for(let S=0;S<g;S++)for(let L=0;L<d;L++)p[S*d+L]!==-1/0&&(L<v&&(v=L),L>_&&(_=L),S<T&&(T=S),S>C&&(C=S));return b.box=_<0?null:{i0:Math.max(0,v-l),i1:Math.min(d-1,_+l),j0:Math.max(0,T-l),j1:Math.min(g-1,C+l)},b}function Jp(n,t,e,i,s,o){let c=e[0],l=n.at;if(l&&!l.r&&Math.hypot(c.x-l.x,c.y-l.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(c.x-l.x,c.y-l.y)/(t.c/2))),d=Math.max(l.z,c.z),g=!1;for(let p=1;p<f;p++){let m=p/f,y=t.dropAt(l.x+(c.x-l.x)*m,l.y+(c.y-l.y)*m)??t.zFloor;y>l.z+(c.z-l.z)*m+.001&&(g=!0,d=Math.max(d,y))}g&&(n.feed(l.x,l.y,d+.5,i.feed),n.feed(c.x,c.y,d+.5,i.feed)),n.feed(c.x,c.y,c.z,i.plunge)}else n.goTo(c.x,c.y,t.underAt(c.x,c.y)+o),n.feed(c.x,c.y,c.z,i.plunge);let a=c;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,a.z-f.z>jb*Math.hypot(f.x-a.x,f.y-a.y)?i.plunge:i.feed),a=f}function Qb(n,t,e,i,s,o,c,l=!0){let a=Jb(t,e,o);if(!a.box)return;let{r:f,c:d}=a,{i0:g,i1:p,j0:m,j1:y}=a.box,b=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,v=Math.max(1,Math.floor(Math.min(b,f)/d+1e-9)),_=3*v*d+1e-6,T=[];for(let C=m;C<=y;C+=v)T.push(C);T[T.length-1]!==y&&T.push(y),T.forEach((C,S)=>{let L=[],E=[];for(let A=g;A<=p;A++){let w=a.drop(A,C);if(w===null){E.length&&L.push(E),E=[];continue}E.push({x:a.x(A),y:a.y(C),z:w})}E.length&&L.push(E),S%2&&(L.reverse(),L.forEach(A=>A.reverse()));for(let A of L)Jp(n,a,jp(A,.005),i,_,c)}),l&&tM(n,a,i,Math.min(b,f),_,c),n.retract()}function tM(n,t,e,i,s,o){let{i0:l,i1:a,j0:f,j1:d}=t.box,g=Math.floor((a-l)/2)+1,p=Math.floor((d-f)/2)+1,m=new Float32Array(g*p),y=-1/0;for(let S=0;S<p;S++)for(let L=0;L<g;L++){let E=t.drop(l+L*2,f+S*2);m[S*g+L]=E===null?NaN:E,E!==null&&E>y&&(y=E)}let b=2*t.c,v=Kb*b,_=S=>t.x(l+S*2),T=S=>t.y(f+S*2),C=new Uint8Array(g*p);for(let S=0;S+1<p;S++)for(let L=0;L+1<g;L++){let E=m[S*g+L],A=m[S*g+L+1],w=m[(S+1)*g+L],D=m[(S+1)*g+L+1];[E,A,w,D].some(Number.isNaN)||(Math.abs(E-A)>v||Math.abs(w-D)>v||Math.abs(E-w)>v||Math.abs(A-D)>v)&&(C[S*g+L]=1)}for(let S=y-i/2;S>t.zFloor+.05;S-=i){let L=new Map,E=[],A=(N,k,z)=>{let B=z?`h${N},${k}`:`v${N},${k}`;if(!L.has(B)){let $=m[k*g+N],Y=z?m[k*g+N+1]:m[(k+1)*g+N],tt=(S-$)/(Y-$);L.set(B,{key:B,x:z?_(N)+tt*b:_(N),y:z?T(k):T(k)+tt*b,segs:[]})}return L.get(B)};for(let N=0;N+1<p;N++)for(let k=0;k+1<g;k++){if(!C[N*g+k])continue;let z=m[N*g+k]>S,B=m[N*g+k+1]>S,$=m[(N+1)*g+k]>S,Y=m[(N+1)*g+k+1]>S,tt=[];z!==B&&tt.push(A(k,N,!0)),B!==Y&&tt.push(A(k+1,N,!1)),$!==Y&&tt.push(A(k,N+1,!0)),z!==$&&tt.push(A(k,N,!1));for(let H=0;H+1<tt.length;H+=2){let j=[tt[H],tt[H+1]];E.push(j),j[0].segs.push(j),j[1].segs.push(j)}}let w=new Set,D=[];for(let N of E){if(w.has(N))continue;w.add(N);let k=[N[0],N[1]];for(let z of[!1,!0])for(;;){let B=z?k[0]:k[k.length-1],$=B.segs.find(tt=>!w.has(tt));if(!$)break;w.add($);let Y=$[0]===B?$[1]:$[0];z?k.unshift(Y):k.push(Y)}k.length>=3&&D.push(k)}let U=n.at;for(;D.length;){let N=0,k=1/0,z=!1;D.forEach((Y,tt)=>{for(let[H,j]of[[Y[0],!1],[Y[Y.length-1],!0]]){let X=U?Math.hypot(H.x-U.x,H.y-U.y):0;X<k&&(k=X,N=tt,z=j)}});let[B]=D.splice(N,1);z&&B.reverse();let $=B.map(Y=>({x:Y.x,y:Y.y,z:Math.max(S,t.dropAt(Y.x,Y.y)??S)}));Jp(n,t,jp($,.005),e,s,o),U=n.at}}}function jp(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,o]=i.pop(),c=n[s],l=n[o],a=l.x-c.x,f=l.y-c.y,d=l.z-c.z,g=a*a+f*f+d*d,p=-1,m=t;for(let y=s+1;y<o;y++){let b=n[y],v=g>0?((b.x-c.x)*a+(b.y-c.y)*f+(b.z-c.z)*d)/g:0,_=Math.hypot(c.x+a*v-b.x,c.y+f*v-b.y,c.z+d*v-b.z);_>m&&(m=_,p=y)}p>=0&&(e[p]=1,i.push([s,p],[p,o]))}return n.filter((s,o)=>e[o])}function eM(n){let t=[],e=[];n.forEach((i,s)=>{let o=[];for(let c of $n(i.region)){let l=eo([c[0]]),a=[...new Set(t.filter(d=>d.b.minX<l.maxX&&l.minX<d.b.maxX&&d.b.minY<l.maxY&&l.minY<d.b.maxY&&to(pa(d.last,c))>0).map(d=>d.spot))],f=a[0]||{parts:[]};a.length||e.push(f);for(let d of a.slice(1)){f.parts.push(...d.parts),e=e.filter(g=>g!==d);for(let g of[...t,...o])g.spot===d&&(g.spot=f)}f.parts.push({k:s,area:c}),o.push({k:s,b:l,last:c,spot:f})}t.length=0,t.push(...o)});for(let i of e)i.parts.sort((s,o)=>s.k-o.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function Cr(n,t){let e=c=>{let l=eo([c[0]]);return[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]},i=n.map(c=>({a:c,m:e(c)})),s=[],o=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let c=0;for(let a=1;a<i.length;a++)Math.hypot(i[a].m[0]-o[0],i[a].m[1]-o[1])<Math.hypot(i[c].m[0]-o[0],i[c].m[1]-o[1])&&(c=a);let[l]=i.splice(c,1);s.push(l.a),o=l.m}return s}function nM(n,t,e,i,s,o){let c=[...new Set(n.map(a=>a.z))].sort((a,f)=>f-a),l=o;for(let a of c){if(a<t-1e-6||!Pr([i,s],iM(n,a,e)))break;l=a}return Math.max(l,t)}function iM(n,t,e){let i=n.filter(l=>Math.abs(l.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,o=n.inner.get(s);if(o&&o.n===i.length)return o.loops;let c=ge(on(i.flatMap(l=>l.area)),-e-Db);return n.inner.set(s,{n:i.length,loops:c}),c}function Kp(n){let t=n.stock.top+Lb,e=[],i=null,s=(Vn[n.job.finish]||Vn.balanced).allowance,c=n.ops.some(l=>l.kind==="face"&&l.enabled)?n.analysis.top:n.stock.top;for(let l of n.ops){let a=new Ru(t),f=l.kind!=="face"&&l.zTop>=n.analysis.top-1e-6?Math.max(l.zTop,c):l.zTop,d=l.tool.diameter/2,g={...l.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!l.tool.cut},p=Math.min(l.tool.fluteLength||1/0,3*l.tool.diameter);switch(l.kind){case"face":Gb(a,n.stock,d,g,f,l.zBottom);break;case"hole":if(l.bore){Wb(a,l.centers,d,g,f,l.zBottom);break}case"pocket":case"step":for(let m of Cr($n(l.region),a.at))wc(a,m,d,g,f,l.zBottom,s),s>0&&Wp(a,m,d,g,f,l.zBottom,p);break;case"corners":{let m=n.ops.find(y=>y.id===l.after);Hb(a,l.region,d,m?m.tool.diameter/2:d*2,g,f,l.zBottom);break}case"rough3d":case"rest3d":{let m=l.kind==="rough3d"?l.allowance:0,y=b=>(v,_)=>nM(e,l.layers[b].zFrom,d,v,_,f);if(i||=new Lu(n.stock,c),a.travel=(b,v)=>i.over(b,v,d),l.kind==="rest3d"){for(let b of Cr(eM(l.layers),a.at))for(let{k:v,area:_}of b.parts){let T=l.layers[v],C=T.zFrom>=n.analysis.top-1e-6?f:T.zFrom;wc(a,_,d,g,C,T.z,0,f+1,y(v));let S=ge(ge(_,-d),d);S.length&&l.enabled&&(e.push({zFrom:C,z:T.z,area:S}),i.layer(S,C,T.z))}a.travel=null,a.retract();break}l.layers.forEach((b,v)=>{let _=b.zFrom>=n.analysis.top-1e-6?f:b.zFrom;for(let C of Cr($n(b.region),a.at))wc(a,C,d,g,_,b.z,m,f+1,y(v));for(let C of Cr($n(b.fresh||[]),a.at))wc(a,C,d,g,f,b.z,m,f+1);m>0&&v&&zb(a,b.exact||b.region,l.layers[v-1].exact||l.layers[v-1].region,d,g,_,b.z,y(v));let T=ge(ge([...b.region,...b.fresh||[]],-(d+m)),d);T.length&&l.enabled&&(e.push({zFrom:_,z:b.z,area:T}),i.layer(T,_,b.z))}),a.travel=null,a.retract();break}case"finish3d":Qb(a,l.surface,l.tool,g,l.ridge,0,l.left??Nb,l.steep!==!1);break;case"drill":Yb(a,l.centers,g,f,l.zBottom,l.tool.diameter);break;case"thread":Xb(a,l,g,n.job.finish);break;case"cutout":$b(a,l.region,d,g,f,l.zBottom,l.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":qb(a,l.loops,d,g,f,l.zBottom,n.job,s,l.tabs);break;case"online":case"vcarve":Zb(a,l.lines,g,f,l.zBottom);break;case"chamfer":Vb(a,l.levels.map(m=>m.z>=n.analysis.top-1e-6?{...m,z:m.z+c-n.analysis.top}:m),g);break}l.moves=a.moves}return n}var Lb,Nb,Db,Ru,Bn,Xp,jb,Kb,Lu,Nu=le(()=>{no();oo();Lb=3,Nb=3.5,Db=.02;Ru=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,o=this.clearZ;s&&this.travel&&(o=Math.min(o,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,o),this.rapid(t,e,o),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},Bn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let o=this.p[s-1],c=this.p[s%this.p.length],l=this.s[s]-this.s[s-1]||1,a=(i-this.s[s-1])/l;return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}breaks(t,e){let i=[],s=this.length;for(let o=Math.floor(t/s);o*s<=e;o++)for(let c=0;c<this.p.length;c++){let l=o*s+this.s[c];l>t+1e-9&&l<e-1e-9&&i.push(l)}return i}project([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=this.p[o],l=this.p[(o+1)%this.p.length],a=l[0]-c[0],f=l[1]-c[1],d=a*a+f*f||1,g=Math.max(0,Math.min(1,((t-c[0])*a+(e-c[1])*f)/d)),p=Math.hypot(t-(c[0]+a*g),e-(c[1]+f*g));p<s&&(s=p,i=this.s[o]+g*Math.sqrt(d))}return{at:i,dist:s}}nearest([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=(this.p[o][0]-t)**2+(this.p[o][1]-e)**2;c<s&&(s=c,i=this.s[o])}return i}};Xp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};jb=Math.tan(70*Math.PI/180);Kb=Math.tan(50*Math.PI/180);Lu=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=ge(t,-(s*Math.SQRT1_2+.02));for(let g=0;g<a;g++){let p=c+g*s,m=[];for(let y of d)for(let b=0;b<y.length;b++){let[v,_]=y[b],[T,C]=y[(b+1)%y.length];_<=p!=C<=p&&m.push(v+(p-_)/(C-_)*(T-v))}m.sort((y,b)=>y-b);for(let y=0;y+1<m.length;y+=2)for(let b=Math.max(0,Math.ceil((m[y]-o)/s));b<=Math.min(l-1,Math.floor((m[y+1]-o)/s));b++){let v=g*l+b;f[v]<=e+1e-6&&i<f[v]&&(f[v]=i)}}}over(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=(i+1.5*s)/s,g=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let m=0;m<=g;m++){let y=(t.x+(e.x-t.x)*m/g-o)/s,b=(t.y+(e.y-t.y)*m/g-c)/s;for(let v=Math.max(0,Math.ceil(b-d));v<=Math.min(a-1,Math.floor(b+d));v++)for(let _=Math.max(0,Math.ceil(y-d));_<=Math.min(l-1,Math.floor(y+d));_++)(_-y)**2+(v-b)**2<=d*d&&f[v*l+_]>p&&(p=f[v*l+_])}return p+1}}});function Cc(n){let t=n.flatMap(y=>y.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(y=>y[0])),i=Math.min(...t.map(y=>y[1])),s=Math.max(...t.map(y=>y[0])),o=Math.max(...t.map(y=>y[1])),c=n.map(y=>({...y,pts:y.pts.map(([b,v])=>[b-e,v-i])})),l=c.map(y=>y.closed&&y.pts.length>2&&Math.abs(Ze(tm(y.pts)))>Rs?im(tm(y.pts)):null),a=l.map(y=>y?Ze(y):0),f=c.map((y,b)=>{let v=y.pts[0],_=-1,T=0;return l.forEach((C,S)=>{!C||S===b||a[S]<=a[b]||!_i(v,C)||(T++,(_<0||a[S]<a[_])&&(_=S))}),{parent:_,depth:T}}),d=l.map(y=>y?sM(y):null),g=y=>c[y].layer??c[y].color,p=(y,b)=>d[y]&&d[b]&&g(y)===g(b)&&Math.hypot(d[y].x-d[b].x,d[y].y-d[b].y)<.05;f.forEach((y,b)=>{if(y.step=null,!d[b])return;let v=0,_=b;for(let C=y.parent;C>=0&&p(b,C);C=f[C].parent)v++,_=C;let T=f.some((C,S)=>C.parent===b&&p(b,S));(v||T)&&f[_].depth>0&&(y.step=v,y.last=!T,y.top=_)});let m=new Map;return f.forEach(y=>{y.top!==void 0&&y.step!==null&&m.set(y.top,(m.get(y.top)||0)+1)}),f.forEach(y=>{y.top!==void 0&&y.step!==null&&(y.of=m.get(y.top))}),{shapes:c,loops:l,areas:a,nest:f,circles:d,size:[s-e,o-i]}}function sM(n){if(n.length<12)return null;let t=n.reduce((o,c)=>o+c[0],0)/n.length,e=n.reduce((o,c)=>o+c[1],0)/n.length,i=n.map(o=>Math.hypot(o[0]-t,o[1]-e)),s=i.reduce((o,c)=>o+c,0)/i.length;return s>0&&i.every(o=>Math.abs(o-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(Ze(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function sm(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function rm(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...li("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1,vcarve:1},disabled:{},toolOverride:{}}}function Pc(n){let t=new Map,e=o=>Math.round(o*100)/100,i=new Set(n.shapes.map(o=>o.layer??o.color)).size>1;n.shapes.forEach((o,c)=>{let l=sm(n,c),a=n.nest[c],f=n.circles[c],d=i?`${o.layer??o.color}:`:"",g,p,m;if(!n.loops[c])g=`line:${d}`,p="line",m="line";else if(l==="outside"&&a.depth===0)g=`outline:${d}`,p="outline",m="outline";else if(f&&a.step!==null&&a.step!==void 0){let y=c;for(;n.nest[y].step>0;)y=n.nest[y].parent;let b=[];for(let v=y;v>=0;)b.push(e(2*n.circles[v].r)),v=n.nest.findIndex((T,C)=>T.parent===v&&n.nest[C].step===n.nest[v].step+1);g=`cb:${d}${b.join("/")}:${a.step}`,p="counterbore",m={d:2*f.r,sizes:b,step:a.step,last:a.last}}else if(f)g=`circle:${d}${e(2*f.r)}:${l}`,p="circle",m={d:2*f.r};else{let y=eo([n.loops[c]]),b=y.maxX-y.minX,v=y.maxY-y.minY,_=Math.abs(n.areas[c]-b*v)<.01*b*v;g=`shape:${d}${e(b)}x${e(v)}:${Math.round(n.areas[c])}:${l}`,p=_?"rect":"shape",m={w:b,h:v}}t.has(g)||t.set(g,{key:g,kind:p,label:m,layer:i?o.layer??o.color:null,idx:[],cut:l}),t.get(g).idx.push(c)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((o,c)=>s[o.kind]-s[c.kind]||(c.label?.d||0)-(o.label?.d||0)||o.key.localeCompare(c.key))}function Ls(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function Ii(n,t,e,i=null){let s=n.shapes[e],o=t.shapes?.[e]||i&&t.groups?.[i.get(e)],c=t.layers?.[s.layer??s.color],l=o?.cut||c?.cut||sm(n,e),a=n.nest[e],f=l==="pocket"&&a.step!==null&&a.step!==void 0,d=t.stock?.thickness,g=()=>{let y=t.depths.pocket*(a.step+1);return d>0?Math.min(y,d*(a.step+1)/(a.of||2)):y},p=o?.depth!==void 0?o.depth:c?.depth!==void 0?c.depth:f?g():l==="pocket"||l==="online"||l==="vcarve"?t.depths[l]:null;return{cut:l==="online"||l==="vcarve"||l==="off"||n.loops[e]?l:"online",depth:l==="vcarve"&&p==null?t.depths.vcarve??1:p}}function rM(n,t){let e=Ls(Pc(n)),i=1/0,s=1/0,o=-1/0,c=-1/0;return n.shapes.forEach((l,a)=>{if(Ii(n,t,a,e).cut!=="off")for(let[f,d]of l.pts)i=Math.min(i,f),s=Math.min(s,d),o=Math.max(o,f),c=Math.max(c,d)}),o>=i?{x0:i,y0:s,x1:o,y1:c}:{x0:0,y0:0,x1:n.size[0],y1:n.size[1]}}function Ic(n,t){let e=rM(n,t),i=e.x1-e.x0,s=e.y1-e.y0,o=t.stock,c=o.fit?i+2*o.margin:Math.max(i,o.width),l=o.fit?s+2*o.margin:Math.max(s,o.depth),a=o.thickness,f=(e.x0+e.x1)/2,d=(e.y0+e.y1)/2;return{minX:f-c/2,minY:d-l/2,maxX:f+c/2,maxY:d+l/2,bottom:0,top:a,width:c,depth:l,thickness:a}}function Du(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function om(n,t,e,i={}){e={...e,material:so(e.material)};let s=H=>Kc(H,e.units),o=Ic(n,e),c=o.top,l=[],a=[],f=t.filter(H=>H.kind==="flat").sort((H,j)=>j.diameter-H.diameter),d=e.material==="aluminum"?8:12.8,g=new Set,p=H=>(g.add(H.id),H),m=H=>H==null||H>=c-1e-6?-e.throughDepth:Math.max(c-H,0),y=H=>c-H,b=H=>H==null||H>=c-1e-6?"through":`${s(H)} deep`,v=new Map,_=Ls(Pc(n));n.shapes.forEach((H,j)=>{let X=Ii(n,e,j,_);if(X.cut==="off")return;let it=m(X.depth);if(it>=c-1e-6)return;let gt=`${X.cut}@${it}`;v.has(gt)||v.set(gt,{cut:X.cut,z:it,depth:X.depth,idx:[]}),v.get(gt).idx.push(j)});let T=[...v.values()],C=n.shapes.map((H,j)=>Ii(n,e,j,_).cut),S=H=>{for(let j=n.nest[H].parent;j>=0;j=n.nest[j].parent)if(C[j]==="pocket")return!0;return!1},L=H=>T.filter(j=>j.cut===H).sort((j,X)=>X.z-j.z),E=(H,j)=>to(ge(ge(H,-j),j))/Math.max(to(H),Rs);for(let H of L("pocket")){let j=n.loops.map((Dt,Lt)=>Dt&&C[Lt]==="outside"&&H.idx.some(Wt=>em(n,Lt,Wt))?Dt:null).filter(Boolean),X=je(un(Qp(H.idx.map(Dt=>n.loops[Dt])),on(j)),Rs);if(!X.length)continue;let it=f.filter(Dt=>Dt.diameter<=d&&Tc(Dt,y(H.z))&&ge(X,-Dt.diameter/2).length);if(!it.length){l.push({kind:"notool",text:`No end mill fits the pockets ${b(H.depth)}.`});continue}let gt=it.map(Dt=>({t:Dt,c:E(X,Dt.diameter/2)})),yt=gt.find(Dt=>Dt.c>=.95)||gt.reduce((Dt,Lt)=>Lt.c>Dt.c?Lt:Dt);yt.c<.995&&l.push({kind:"corners",text:`${yt.t.name} leaves the pockets' tightest corners rounded.`}),a.push({id:`pocket@${H.z}`,kind:"pocket",label:H.idx.length>1?`Clear ${H.idx.length} pockets`:"Clear the pocket",tool:p(yt.t),zTop:c,zBottom:H.z,region:X,detail:b(H.depth)})}let A=H=>H.slice().sort((j,X)=>Math.abs(j.diameter-6.35)-Math.abs(X.diameter-6.35))[0]||null,w=(H,j)=>{let X=f.filter(it=>it.diameter<=d&&Tc(it,H)&&j(it));return X.find(it=>g.has(it.id))||A(X)},D=H=>C[H]==="outside"&&n.loops[H]&&!S(H),U=H=>n.nest[H].depth>0,N=(Vn[e.finish]||Vn.balanced).allowance,k=(H,j)=>ge([j],-(H.diameter/2+N+.1)).length>0;function z(H,j,X){let it=f.filter(Lt=>Lt.diameter<=d&&Tc(Lt,y(H.z))),gt=A(it),yt=new Map,Dt=0;for(let Lt of j){let Wt=n.loops[Lt],dt=it.filter(Ct=>k(Ct,Wt)),pt=dt.find(Ct=>g.has(Ct.id))||A(dt);if(!pt){Dt++;continue}yt.has(pt)||yt.set(pt,[]),yt.get(pt).push(Wt)}Dt&&l.push({kind:"notool",text:`No end mill fits inside ${Dt>1?`${Dt} shapes`:"a shape"} cut ${b(H.depth)} with room to move: left uncut.`});for(let Lt=!0;Lt&&yt.size>1;){Lt=!1;for(let[Wt,dt]of[...yt].filter(([pt])=>!g.has(pt.id)&&pt!==gt).sort((pt,Ct)=>pt[1].length-Ct[1].length)){let pt=[...yt.keys()].filter(Ct=>Ct!==Wt).sort((Ct,Qt)=>Qt.diameter-Ct.diameter);if(dt.every(Ct=>pt.some(Qt=>k(Qt,Ct)))){for(let Ct of dt)yt.get(pt.find(Qt=>k(Qt,Ct))).push(Ct);yt.delete(Wt),Lt=!0;break}}}for(let[Lt,Wt]of[...yt].sort((dt,pt)=>pt[0].diameter-dt[0].diameter))a.push({id:`inside@${H.z}#${Lt.id}${X?":tabs":""}`,kind:"inside",label:`${X?"Cut round the windows":Wt.length>1?`Cut ${Wt.length} shapes inside`:"Cut inside the shape"}`,tool:p(Lt),zTop:c,zBottom:H.z,loops:Wt,region:Wt,tabs:X&&H.z<0&&e.tabs.enabled,detail:`${b(H.depth)}${X&&H.z<0&&e.tabs.enabled?" \xB7 tabs hold the parts in them":""}`})}for(let H of L("inside")){let j=X=>n.shapes.some((it,gt)=>D(gt)&&em(n,gt,X));z(H,H.idx.filter(X=>!j(X)),!1),z(H,H.idx.filter(j),!0)}for(let H of L("outside"))for(let j of[!0,!1]){let X=H.idx.filter(Dt=>D(Dt)&&U(Dt)===j);if(!X.length)continue;let it=Qp(X.map(Dt=>n.loops[Dt])),gt=w(y(H.z),()=>!0);if(!gt){l.push({kind:"notool",text:`No end mill is long enough to cut out ${b(H.depth)} (${s(y(H.z))}).`});continue}let yt=H.z<0;a.push({id:`cutout${j?"-in":""}@${H.z}`,kind:"cutout",inner:j,label:j?"Cut out the parts in the windows":"Cut out the parts",tool:p(gt),zTop:c,zBottom:H.z,region:it,tabs:yt,detail:`${b(H.depth)}${yt?` \xB7 ${e.tabs.enabled?`${e.tabs.count} tabs each`:"no tabs"}`:""}`})}for(let H of L("online")){let j=f.filter(gt=>Tc(gt,y(H.z))),X=j.filter(gt=>g.has(gt.id)).sort((gt,yt)=>gt.diameter-yt.diameter)[0]||j.sort((gt,yt)=>gt.diameter-yt.diameter)[0];if(!X){l.push({kind:"notool",text:`No end mill reaches ${b(H.depth)} for the lines.`});continue}let it=H.idx.map(gt=>({pts:n.shapes[gt].pts,closed:!!n.loops[gt]}));a.push({id:`online@${H.z}`,kind:"online",label:"Cut on the lines",tool:p(X),zTop:c,zBottom:H.z,lines:it,count:H.idx.length,detail:`${H.idx.length} line${H.idx.length>1?"s":""} \xB7 ${b(H.depth)} \xB7 a groove ${s(X.diameter)} wide`})}let B=t.filter(H=>(H.kind==="vbit"||H.kind==="chamfer")&&H.angle>0&&H.angle<180);for(let H of L("vcarve")){let j=y(H.z),X=Lt=>Lt.diameter/2>=j*Math.tan(ra(Lt))-1e-6&&(!Lt.fluteLength||Lt.fluteLength>=j-1e-6),it=B.filter(X),gt=it.find(Lt=>g.has(Lt.id))||it.sort((Lt,Wt)=>Math.abs(Lt.angle-90)-Math.abs(Wt.angle-90)||Lt.diameter-Wt.diameter)[0];if(!gt){l.push({kind:"notool",text:B.length?`No V-bit in your Tool Library reaches ${s(j)} deep for the V-carve.`:"A V-carve needs a V-bit in your Tool Library."});continue}let yt=H.idx.map(Lt=>({pts:n.shapes[Lt].pts,closed:!!n.loops[Lt]})),Dt=2*j*Math.tan(ra(gt));a.push({id:`vcarve@${H.z}`,kind:"vcarve",label:"V-carve the lines",tool:p(gt),zTop:c,zBottom:H.z,lines:yt,width:Dt,count:H.idx.length,detail:`${H.idx.length} line${H.idx.length>1?"s":""} \xB7 ${s(j)} deep \xB7 ${s(Dt)} wide at the top \xB7 ${Math.round(gt.angle)}\xB0 bit`})}let $=H=>H.kind==="online"||H.kind==="vcarve"?0:H.kind==="pocket"?1:H.kind==="cutout"&&H.inner?2:H.kind==="inside"?3:4;a.sort((H,j)=>$(H)-$(j)||j.zBottom-H.zBottom);for(let H of a){let j=e.toolOverride?.[H.id];if(j){let X=t.find(it=>it.id===j);X&&(H.tool=X)}H.enabled=!e.disabled?.[H.id],H.feeds=jc(H.kind==="vcarve"?{...H.tool,diameter:Math.min(H.tool.diameter,H.width)}:H.tool,e.material,e.finish,i)}if(e.chamfer?.size>0){let H=oM({a:n,job:e,tools:t,stock:o,ops:a,warnings:l,L:s});H&&(H.enabled=!e.disabled?.[H.id],H.feeds=jc({...H.tool,diameter:Math.min(H.tool.diameter,2*(H.size+Ir))},e.material,e.finish,i),a.push(H))}let Y=e.tabs.enabled?e:{...e,tabs:{...e.tabs,enabled:!1}},tt={top:c,size:[n.size[0],n.size[1],c]};return i.maxRpm>0&&i.maxRpm<Vf&&l.push({kind:"spindle",text:`Spindle max is ${Math.round(i.maxRpm)} RPM (${i.source||"$30"}), so every bit is planned at ${Math.round(i.maxRpm)} RPM and its feed slowed to match. If the spindle goes faster, ${String(i.source||"$").startsWith("$")?"set its maximum in Firmware settings":"check its settings in the drive and in Firmware settings"}.`}),{analysis:tt,stock:o,zero:Du(o,e.zero),ops:a,warnings:l,job:Y,limits:i}}function oM({job:n,tools:t,stock:e,ops:i,warnings:s,L:o}){let c=n.chamfer.size,l=n.chamfer.edges||"all",a=e.top,f=t.filter(X=>(X.kind==="vbit"||X.kind==="chamfer")&&X.angle>0&&X.angle<180),d=X=>X.diameter/2>=c+Ir+.1&&(!X.fluteLength||X.fluteLength>=(c+Ir)/Math.tan(ra(X))-1e-6),g=t.find(X=>X.id===n.toolOverride?.chamfer&&f.includes(X)),p=g&&d(g)?g:null;g&&!p&&s.push({kind:"chamfer",text:`${g.name} is too small for a ${o(c)} chamfer, so another V-bit is used.`});let m=p||f.filter(d).sort((X,it)=>Math.abs(X.angle-90)-Math.abs(it.angle-90)||X.diameter-it.diameter)[0];if(!m)return s.push({kind:"chamfer",text:f.length?`No V-bit in your Tool Library is wide enough for a ${o(c)} chamfer.`:"Adding a chamfer to top surfaces needs a V-bit in your Tool Library."}),null;let y=(c+Ir)/Math.tan(ra(m)),b={stock:e,ops:i},v=Pu(b),_=Gp(b);if(!_.length)return s.push({kind:"chamfer",text:"No cut makes an edge to chamfer."}),null;let T=[[e.minX,e.minY],[e.maxX,e.minY],[e.maxX,e.maxY],[e.minX,e.maxY]],C=on(v.flatMap(X=>X.region)),S=je(un(un([T],_),C),Rs),L=X=>X.kind==="cutout"?un(ge(X.region,X.tool.diameter),X.region):X.kind==="inside"?un(X.loops,ge(X.loops,-X.tool.diameter)):X.region,E=i.filter(X=>X.enabled!==!1&&X.kind!=="online"&&X.kind!=="vcarve"&&X.kind!=="chamfer"),A=E.filter(X=>X.zBottom>0).map(X=>{let it=E.filter(gt=>gt.zBottom<X.zBottom).flatMap(L);return{z:X.zBottom,area:it.length?un(L(X),it):L(X)}}),w=X=>on([...v.filter(it=>it.z>X).flatMap(it=>it.region),...a>X?S:[],...A.filter(it=>it.z>X).flatMap(it=>it.area)]),D=n.tabs.height??li(n.material).height,U=n.tabs.length??li(n.material).length,N=X=>{if(!n.tabs.enabled)return[];let it=[];for(let gt of i){if(gt.enabled===!1||!gt.tabs||gt.zBottom>0)continue;let yt=gt.tool.diameter/2,Dt=gt.kind==="cutout"?$p(gt.region,yt,n):gt.kind==="inside"?aM(gt.loops,yt,n):[];for(let Lt of Dt)it.push({q:Lt,rad:U/2+yt+X+.5})}return it.map(({q:[gt,yt],rad:Dt})=>Array.from({length:24},(Lt,Wt)=>[gt+Dt*Math.cos(Wt*Math.PI/12),yt+Dt*Math.sin(Wt*Math.PI/12)]))},k=ge(_,.05),z=m.diameter/2,B=c+Ir,$=!1,Y=!1,tt=0,H=[],j=[...new Set(v.map(X=>X.z))].filter(X=>X>is).sort((X,it)=>it-X);for(let X of j){let it=X-y;if(it<-n.throughDepth+.1){$=!0;continue}let gt=je(on(v.filter(Kt=>Kt.z>=X-is).flatMap(Kt=>Kt.region)),Rs);if(!gt.length)continue;let yt=X<a-is?w(X+is):[],Dt=je(un(w(Math.max(it,is)+is),ge(gt,.01)),Rs),Lt=n.tabs.enabled&&it<=Math.max(is,D+.2),Wt=Lt?N(z):[],dt=Math.min(z,(a-it)*Math.tan(ra(m))),pt=on([...X<a-is?ge(yt,z+.1):[],...ge(S,dt+.1),...ge(Dt,B+.1),...Wt]),Ct=[];for(let[Kt,...Oe]of $n(Nf(gt,Ir)))l!=="inside"&&Ct.push(Kt),l!=="outside"&&Ct.push(...Oe);let Qt=Kt=>!Ps(Kt,k)||Ps(Kt,pt),Ft=Ct.filter(Kt=>{if(!Kt.some(re=>Ps(re,k)))return!1;let Oe=0;for(let re=0;re<Kt.length;re++){let fe=Kt[re],Me=Kt[(re+1)%Kt.length],de=Math.hypot(Me[0]-fe[0],Me[1]-fe[1]),Ee=Math.max(1,Math.ceil(de/.25));for(let Fe=0;Fe<Ee;Fe++)if(Qt([fe[0]+(Me[0]-fe[0])*Fe/Ee,fe[1]+(Me[1]-fe[1])*Fe/Ee]))Oe=0;else if((Oe+=de/Ee)>=.5)return!0}return tt++,!1});Ft.length&&(H.push({z:X,depth:y,loops:Ft,bad:pt,keep:k}),Lt&&Wt.length&&l!=="inside"&&(Y=!0))}return $&&s.push({kind:"chamfer",text:`Some edges are too low to chamfer ${o(c)} without cutting the spoilboard.`}),H.length?(Y&&s.push({kind:"chamfer",text:"The chamfer lifts over the tabs: sand those spots after breaking the part free."}),tt&&s.push({kind:"chamfer",text:`${tt} edge${tt>1?"s are":" is"} left square: a step below or other material is too close for a ${o(c)} chamfer.`}),{id:"chamfer",kind:"chamfer",label:"Add Chamfer to top surfaces",tool:m,zTop:a,zBottom:Math.min(...H.map(X=>X.z-X.depth)),region:on(v.flatMap(X=>X.region)),levels:H,show:H.map(X=>({z:X.z,loops:X.loops})),size:c,angle:m.angle/2,detail:`${o(c)} wide \xB7 ${Math.round(m.angle)}\xB0 bit \xB7 ${{all:"all edges",outside:"outside edges",inside:"pockets and holes"}[l]}`}):(s.push({kind:"chamfer",text:`No edge can take a ${o(c)} chamfer with ${m.name}.`}),null)}function aM(n,t,e){let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of n)for(let c of zn(je(ge([im(o)],-t),.001),.005).filter(l=>Ze(l)>0)){let l=c.map((f,d)=>Math.hypot(c[(d+1)%c.length][0]-f[0],c[(d+1)%c.length][1]-f[1])),a=l.reduce((f,d)=>f+d,0);for(let f=0;f<i;f++){let d=(f+.5)/i*a,g=0;for(;g<c.length-1&&d>l[g];)d-=l[g++];let p=c[g],m=c[(g+1)%c.length],y=l[g]?d/l[g]:0;s.push([p[0]+(m[0]-p[0])*y,p[1]+(m[1]-p[1])*y])}}return s}function em(n,t,e){if(!n.loops[e]||n.areas[t]>=n.areas[e])return!1;for(let i=n.nest[t].parent;i>=0;i=n.nest[i].parent)if(i===e)return!0;return!1}function Rc(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Ac,Rs,is,ra,Ir,Qp,nm,Tc,tm,im,am=le(()=>{no();oo();Qc();Iu();Nu();Ac={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",vcarve:"V-carve on the line",off:"Off"},Rs=.01,is=1e-4,ra=n=>n.angle*Math.PI/360,Ir=.25,Qp=n=>je(ge(ge(on(n),.01),-.01),Rs),nm=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],Tc=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t,tm=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,im=n=>Ze(n)<0?n.slice().reverse():n});function lm(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:o=!1,spindleDelay:c=3}=t,l=o?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${ss(s)}`:"G53 G0 Z0",a=n.zero,f=n.stock,d=[Ns(`ncCAM: ${e}`),Ns(`Stock ${ss(f.width)} x ${ss(f.depth)} x ${ss(f.thickness)} mm, ${(us[n.job.material]||{}).name||n.job.material}, ${(Vn[n.job.finish]||{}).name||n.job.finish}`),Ns(`Zero: X Y at the ${cM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],g=n.ops.filter(T=>T.enabled&&T.moves&&T.moves.length);for(let T of[...new Map(g.map(C=>[C.tool.id,C.tool])).values()])d.push(Ns(`T${fs(T,i)}: ${T.name}, ${ss(T.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,m=null,y={},b=null,v=null,_=-1/0;for(let T of g){(!m||T.tool.id!==m.id)&&(m&&d.push("M5"),d.push(l,`M6 T${fs(T.tool,i)}`,Ns(T.tool.name)),m=T.tool,_=!ro(T.tool)&&T.tool.fluteLength>0?p-T.tool.fluteLength:-1/0,ro(T.tool)?(d.push(`M3 S${T.feeds.rpm}`),c>0&&d.push(`G4 P${c}`)):d.push(Ns("No spindle: this tool does not spin")),y={},b=null,v=null),d.push(Ns(`${T.label}${T.detail?": "+T.detail:""}`));for(let C of T.moves){let S=ss(C.x-a.x),L=ss(C.y-a.y),E=ss(Math.max(C.z,_)-a.z);if(C.r&&(S!==y.x||L!==y.y)&&E!==y.z){let U=y.z===void 0||+E<+y.z?[`X${S} Y${L}`,`Z${E}`]:[`Z${E}`,`X${S} Y${L}`];for(let N of U)d.push(`${v==="G0"?"":"G0 "}${N}`),v="G0";y={x:S,y:L,z:E};continue}if(S===y.x&&L===y.y&&E===y.z)continue;let A=C.r?"G0":"G1",w=A===v?"":A;S!==y.x&&(w+=` X${S}`),L!==y.y&&(w+=` Y${L}`),E!==y.z&&(w+=` Z${E}`),!C.r&&C.f!==b&&(w+=` F${Math.round(C.f)}`,b=C.f),w=w.trim(),!(!w||w===A)&&(d.push(w),v=A,y={x:S,y:L,z:E})}}return d.push("M5",l,"M30",""),d.join(`
`)}function cm(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,o=null,c=null;for(let l of n.ops){if(!l.enabled||!l.moves)continue;(!c||l.tool.id!==c.id)&&(s+=(ro(l.tool)?e:0)+(c?i:0),c=l.tool);let a=0;for(let f of l.moves){if(o){let d=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);a+=d/(f.r?t:f.f)*60}o=f}l.seconds=a,s+=a}return s}var ss,lM,Ns,cM,hm=le(()=>{oo();ss=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},lM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Ns=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>lM[t]??"")})`,cM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function hM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let o=0;o<3;o++){let c=Number(i[o+1])-s[o];if(c)return c>0}return!i[4]}function um(n="",t=5e3){let e=async o=>{let c=await fetch(n+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([o,c])=>hM(o?.edition,c?.currentVersion)).catch(()=>!1),s=new Promise(o=>setTimeout(()=>o(!1),t));return Promise.race([i,s])}function fm({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let o=e||(c=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}));return new Promise(c=>{let l=[],a=null,f=()=>{t.removeEventListener("message",d),clearTimeout(a),clearTimeout(g),c(l)},d=p=>{let m=p?.data;m?.type!=="cnc-data"||typeof m.data!="string"||!m.data.trim().startsWith("[SPINDLE:")||(l.push(m.data.trim()),clearTimeout(a),a=setTimeout(f,s))},g=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>o({command:"$SPINDLESH",meta:{sourceId:"ncCut2D",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var dm=le(()=>{});function Ou(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++){let a=Math.hypot(l,c)*t;if(a>e+1e-6)continue;let f=Math.min(a,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let g=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(g)}s.push(l,c,d,a)}let o=Float32Array.from(s);return o.inner=Math.max(0,e-t*Math.SQRT1_2),o}function uM(n,t,e,i,s,o){let c=Math.hypot(i.x-e.x,i.y-e.y),l=Math.max(1,Math.ceil(c/(n.cell*.5))),a=!1;for(let f=s?0:1;f<=l;f++){let d=f/l,g=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,m=e.z+(i.z-e.z)*d;if(m>=n.top)continue;let y=Math.round(g),b=Math.round(p);for(let v=0;v<t.length;v+=4){let _=y+t[v],T=b+t[v+1];if(_<0||T<0||_>=n.nx||T>=n.ny)continue;let C=T*n.nx+_,S=m+t[v+2];if(n.h[C]>S+1e-4){if(s){n.h[C]>S+.05&&t[v+3]<=t.inner&&(a=!0);continue}n.h[C]=S,n.op[C]=o+1}}}return a}function pm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Fu(n,t,e,i,s){let o=(t.kind==="threadmill"?t.neck:t.diameter)/2,c=n.cell,l=o/c,a=t.kind==="ball"?z=>o-Math.sqrt(Math.max(0,o*o-z*z)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(z=>B=>B/z)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:g,sy:p,wx:m,wy:y,gap:b,deep:v,nx:_,ny:T}=n,C=1.5*c,S=l+1.5,L=(z,B,$,Y)=>{let tt=!f&&(m[z]||y[z]),H=tt?B+g[z]/c:B,j=tt?$+p[z]/c:$,X=Math.hypot(H,j);if(X>S)return;let it=X*c;if(it<=o){let gt=Y+a(it);if(d[z]>gt+1e-4){if(d[z]=gt,n.op[z]=s+1,tt)return;b[z]=1/0,v[z]=-1/0}else if(d[z]<gt-1e-4)return;o-it>v[z]&&(v[z]=o-it,f&&o-it<C&&X>1e-6?(g[z]=H/X*(o-it),p[z]=j/X*(o-it),m[z]=-H/X,y[z]=-j/X):(g[z]=0,p[z]=0,m[z]=0,y[z]=0))}else f&&d[z]>Y+1e-4&&it-o<b[z]&&(b[z]=it-o,g[z]=H/X*(o-it),p[z]=j/X*(o-it),m[z]=-H/X,y[z]=-j/X)},E=(e.x-n.x0)/c,A=(e.y-n.y0)/c,w=(i.x-n.x0)/c,D=(i.y-n.y0)/c;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let z=w-E,B=D-A,$=z*z+B*B,Y=Math.max(0,Math.floor(Math.min(E,w)-S)),tt=Math.min(_-1,Math.ceil(Math.max(E,w)+S)),H=Math.max(0,Math.floor(Math.min(A,D)-S)),j=Math.min(T-1,Math.ceil(Math.max(A,D)+S));for(let X=H;X<=j;X++)for(let it=Y;it<=tt;it++){let gt=$>0?Math.max(0,Math.min(1,((it-E)*z+(X-A)*B)/$)):0;L(X*_+it,it-(E+z*gt),X-(A+B*gt),e.z)}return}let U=Math.hypot(i.x-e.x,i.y-e.y),N=Math.max(1,Math.ceil(U/(c*.5))),k=Math.ceil(S);for(let z=1;z<=N;z++){let B=z/N,$=E+(w-E)*B,Y=A+(D-A)*B,tt=e.z+(i.z-e.z)*B;if(tt>=n.top)continue;let H=Math.max(0,Math.floor($-k)),j=Math.min(_-1,Math.ceil($+k)),X=Math.max(0,Math.floor(Y-k)),it=Math.min(T-1,Math.ceil(Y+k));for(let gt=X;gt<=it;gt++)for(let yt=H;yt<=j;yt++)L(gt*_+yt,yt-$,gt-Y,tt)}}function mm(n,t){let e=new Ri(n.stock,t||Ri.cellFor(n.stock)),i=[];return n.ops.forEach((s,o)=>{if(!s.enabled||!s.moves)return;let c=Ou(s.tool,e.cell),l=null;for(let a of s.moves)l&&uM(e,c,l,a,!!a.r,o)&&i.push({op:s.id,at:a}),l=a}),{hm:e,collisions:i}}var Ri,gm=le(()=>{Ri=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Lc=le(()=>{Dr();Qu();Ef();Cf();Pf();am();Iu();Nu();hm();dm();gm();oo();Qc();no()});function dM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function mM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_m),this.state=De.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function gM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=De.DOLLY;break;case Ji.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=De.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=De.ROTATE}break;case Ji.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=De.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=De.PAN}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(ku)}function xM(n){switch(this.state){case De.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case De.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case De.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function yM(n){this.enabled===!1||this.enableZoom===!1||this.state!==De.NONE||(n.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_m))}function vM(n){this.enabled!==!1&&this._handleKeyDown(n)}function _M(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=De.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=De.TOUCH_PAN;break;default:this.state=De.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=De.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=De.TOUCH_DOLLY_ROTATE;break;default:this.state=De.NONE}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(ku)}function bM(n){switch(this._trackPointer(n),this.state){case De.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case De.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case De.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case De.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=De.NONE}}function MM(n){this.enabled!==!1&&n.preventDefault()}function SM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ym,ku,_m,Nc,vm,fM,rn,Pn,De,Bu,Dc,bm=le(()=>{sa();ym={type:"change"},ku={type:"start"},_m={type:"end"},Nc=new Gi,vm=new Ln,fM=Math.cos(70*au.DEG2RAD),rn=new nt,Pn=2*Math.PI,De={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,Dc=class extends Wo{constructor(t,e=null){super(t,e),this.state=De.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Dn,this._lastTargetPosition=new nt,this._quat=new Dn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new nt,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new nt,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pM.bind(this),this._onPointerDown=dM.bind(this),this._onPointerUp=mM.bind(this),this._onContextMenu=MM.bind(this),this._onMouseWheel=yM.bind(this),this._onKeyDown=vM.bind(this),this._onTouchStart=_M.bind(this),this._onTouchMove=bM.bind(this),this._onMouseDown=gM.bind(this),this._onMouseMove=xM.bind(this),this._interceptControlDown=SM.bind(this),this._interceptControlUp=wM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=De.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ym),this.update(),this.state=De.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===De.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let l=rn.length();c=this._clampDistance(l*this._scale);let a=l-c;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let l=new nt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let f=new nt(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(l),this.object.updateMatrixWorld(),c=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Nc.origin.copy(this.object.position),Nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nc.direction))<fM?this.object.lookAt(this.target):(vm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nc.intersectPlane(vm,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(ym),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pn/60*this.autoRotateSpeed*t:Pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let o=rn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,c=i.width,l=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(c,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function Mm(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new ae(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
uniform float uBottom;
`+(e?"":`attribute vec4 wall;
varying vec4 vWall;
`)+s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(e?"objectNormal = vec3(0.0, 0.0, -1.0);":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vZ = transformed.z;
`+(e?"transformed.z = uBottom;":"vWall = wall;")),s.fragmentShader=`varying float vZ;
uniform float uCut;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vZ < uCut) discard;`),e||(s.fragmentShader=`varying vec4 vWall;
uniform vec3 uBase;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float onWall = dot(vWall.xy, vWall.xy) > 1e-6 ? smoothstep(0.0, 0.03, vZ - vWall.z) * smoothstep(0.0, 0.03, vWall.w - vZ) : 0.0;
diffuseColor.rgb = mix(diffuseColor.rgb, uBase, onWall);`).replace("#include <normal_fragment_begin>",pe.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")+`
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function Sm(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new ae(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let o=new Io(i);o.colorSpace=bn;let c=new Co(new dr({map:o,depthTest:!1,transparent:!0}));return c.scale.set(e*2,e,1),c.renderOrder=6,c}var kn,Rr,EM,Oc,wm=le(()=>{sa();bm();kn={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524",vcarve:"#e11d74"},Rr={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};EM=(n,t)=>n.some(e=>e.key===t);Oc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new bc({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new wo,this.camera=new xn(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Dc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new Vo(16777215,4478310,1.6));let t=new yr(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new yr(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Nn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new nt((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),o=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),c=new nt(-.45,-.8,.75).normalize(),l=[];for(let g of[t[0],e[0]])for(let p of[t[1],e[1]])for(let m of[t[2],e[2]])l.push(new nt(g,p,m));let a=s.clone(),f=o*2,d=()=>{this.camera.position.copy(a).addScaledVector(c,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(a),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let g=0;g<8;g++){d();let p=1/0,m=-1/0,y=1/0,b=-1/0;for(let L of l){let E=L.clone().project(this.camera);p=Math.min(p,E.x),m=Math.max(m,E.x),y=Math.min(y,E.y),b=Math.max(b,E.y)}let v=Math.max((m-p)/2,(b-y)/2);if(!(v>0))break;let _=f*Math.tan(this.camera.fov*Math.PI/360),T=_*this.camera.aspect,C=new nt().setFromMatrixColumn(this.camera.matrixWorld,0),S=new nt().setFromMatrixColumn(this.camera.matrixWorld,1);a.addScaledVector(C,(p+m)/2*T).addScaledVector(S,(y+b)/2*_),f*=v/(1-i)}d(),this.controls.target.copy(a),this.controls.update()}showPart(t,e=[]){this.clear();let i=new He;i.setAttribute("position",new ke(t.positions,3)),i.setIndex(new ke(t.indices,1)),i.computeVertexNormals();let s=new we(i,new Sn({color:9348283,metalness:.15,roughness:.55,side:yn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let o=new bs(new mr(i,25),new ti({color:2832972,transparent:!0,opacity:.55}));this.content.add(o);for(let l of e)this.addLoops(l.loops,l.z,l.color,l.dashed,l.opacity);i.computeBoundingBox();let c=i.boundingBox;this.keepCamera||this.frame(c.min.toArray(),c.max.toArray())}addLoops(t,e,i,s,o=.95){for(let c of t){let l=c.map(([g,p])=>new nt(g,p,e)),a=new He().setFromPoints([...l,l[0]]),f=s?new Bo({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:o,depthTest:!1}):new ti({color:i,transparent:!0,opacity:o,depthTest:!1}),d=new _s(a,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),o=new Go;if(o.setFromCamera(new Jt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let a=o.intersectObjects(this.markers)[0];if(a?.object.userData.axis){this.onAxis?.(a.object.userData.axis);return}if(a){this.onMarker(a.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let c=o.intersectObject(this.pickMesh)[0];if(!c||!c.face)return;let l=c.face.normal.clone();l.dot(o.ray.direction)>0&&l.negate(),this.onPick([l.x,l.y,l.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:o,color:c,accent:l="#4c6ef5"}){this.clear();let a=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,g=Math.max(a,f,d),p=new Wi(a,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let m=new we(p,new Sn({color:c,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(m.renderOrder=2,this.content.add(m),this.content.add(new bs(new mr(p),new ti({color:new ae(c).multiplyScalar(.6)}))),e){let _=new He;_.setAttribute("position",new ke(e.positions,3)),_.setIndex(new ke(e.indices,1)),_.computeVertexNormals(),this.partMesh=new we(_,new Sn({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let y=o==="bed"?t.bottom:t.top,b=g*.014;this.markers=[];for(let _ of i){let T=_.key===s,C=new we(new Yi(T?b*1.3:b,24,16),new On({color:T?l:16777215}));if(C.position.set(_.x,_.y,y),C.userData.key=_.key,C.renderOrder=4,C.material.depthTest=!1,!T){let L=new we(new Yi(b*1.25,24,16),new On({color:6187893,depthTest:!1}));L.renderOrder=3,C.add(L)}let S=new we(new Yi(b*3.5,12,8),new On({visible:!1}));if(S.userData.key=_.key,C.add(S),this.markers.push(S),this.content.add(C),T){let L=new we(new Uo(b*1.6,b*2,40),new On({color:l,transparent:!0,depthTest:!1,side:yn}));L.position.copy(C.position),L.renderOrder=4,this.content.add(L),this.pulse=L;let E=g*.24;for(let[A,w,D]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let U=new Xo(new nt(...A),C.position,E,w,E*.15,E*.065);U.line.visible=!1;let N=new we(new Gn(g*.0028,g*.0028,E*.86,12),new On({color:w,depthTest:!1}));N.position.y=E*.43,N.renderOrder=5,U.add(N),U.cone.material.depthTest=!1,U.renderOrder=5,U.cone.renderOrder=5,this.content.add(U);let k=Sm(D,w,g*.05);k.position.copy(C.position).add(new nt(...A).multiplyScalar(E*1.18)),this.content.add(k);let z=new we(new Gn(E*.1,E*.1,E*1.3,10),new On({visible:!1}));z.quaternion.setFromUnitVectors(new nt(0,1,0),new nt(...A)),z.position.copy(C.position).add(new nt(...A).multiplyScalar(E*.65)),z.userData.axis=D.toLowerCase(),this.content.add(z),this.markers.unshift(z)}}}let v=Sm("Front",9675444,g*.04);v.position.set((t.minX+t.maxX)/2,t.minY-g*.08,t.bottom),this.content.add(v),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),EM(i,s)||(this.pulse=null),this.onFrame=_=>{if(!this.pulse)return;let T=_%1600/1600;this.pulse.scale.setScalar(1+T*1.6),this.pulse.material.opacity=.8*(1-T),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new nt),o=t==="x"?new nt(1,0,0):new nt(0,0,1);i.matrixAutoUpdate=!1;let c=performance.now();return new Promise(l=>{let a=f=>{let d=Math.min(1,(f-c)/e),g=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Ne().makeRotationAxis(o,Math.PI*g)).multiply(new Ne().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(a):l()};requestAnimationFrame(a)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,o=t.ny,c=s*o,l=new Float32Array(c*3),a=new Float32Array(c*3),f=new ae(e);for(let T=0;T<o;T++)for(let C=0;C<s;C++){let S=T*s+C;l[S*3]=t.x0+C*t.cell,l[S*3+1]=t.y0+T*t.cell,l[S*3+2]=t.h[S],a[S*3]=f.r,a[S*3+1]=f.g,a[S*3+2]=f.b}let d=new Uint32Array((s-1)*(o-1)*6),g=0;for(let T=0;T<o-1;T++)for(let C=0;C<s-1;C++){let S=T*s+C,L=S+1,E=S+s,A=E+1;d[g++]=S,d[g++]=L,d[g++]=A,d[g++]=S,d[g++]=A,d[g++]=E}let p=new He;p.setAttribute("position",new ke(l,3).setUsage(Ts)),p.setAttribute("color",new ke(a,3).setUsage(Ts));let m=new Float32Array(c*3);for(let T=0;T<c;T++)m[T*3+2]=1;p.setAttribute("normal",new ke(m,3).setUsage(Ts));let y=new Float32Array(c*4);for(let T=0;T<c;T++)y[T*4+2]=t.h[T],y[T*4+3]=t.h[T];p.setAttribute("wall",new ke(y,4).setUsage(Ts)),p.setIndex(new ke(d,1));let b=new Sn({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Rr.aluminum?.5:.05,side:yn});Mm(b,t.bottom,!1,f);let v=new we(p,b);this.content.add(v),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let _=new Sn({color:f.clone().multiplyScalar(.7),roughness:.9,side:yn});if(Mm(_,t.bottom,!0),this.content.add(new we(p,_)),i){let T=new He;T.setAttribute("position",new ke(i.positions,3)),T.setIndex(new ke(i.indices,1)),T.computeVertexNormals(),this.partGhost=new we(T,new Sn({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Nn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(o-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let g=0;g<t.nx;g++)i.push(g);for(let g=1;g<t.ny;g++)i.push(g*t.nx+t.nx-1);for(let g=t.nx-2;g>=0;g--)i.push((t.ny-1)*t.nx+g);for(let g=t.ny-2;g>=0;g--)i.push(g*t.nx);let s=new Float32Array(i.length*6),o=new Float32Array(i.length*6),c=[],l=[[0,-1],[1,0],[0,1],[-1,0]],a=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let g=0;g<i.length;g++){let p=i[g],m=t.x0+p%t.nx*t.cell,y=t.y0+Math.floor(p/t.nx)*t.cell;s.set([m,y,t.h[p],m,y,t.bottom],g*6);let[b,v]=l[g<a[0]?0:g<a[1]?1:g<a[2]?2:3];if(o.set([b,v,0,b,v,0],g*6),g<i.length-1){let _=g*2;c.push(_,_+1,_+3,_,_+3,_+2)}}let f=new He;f.setAttribute("position",new ke(s,3).setUsage(Ts)),f.setAttribute("normal",new ke(o,3)),f.setIndex(c);let d=new we(f,new Sn({color:e.clone().multiplyScalar(.85),roughness:.85,side:yn}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:o,geo:c,base:l}=s,a=o.nx,f=o.ny,d=o.h,g=c.attributes.position,p=c.attributes.color,m=c.attributes.normal,y=c.attributes.wall,b=new ae,v=Math.max(0,t),_=Math.min(f-1,e),T=o.cell*1.5,C=(w,D,U)=>{let N=d[D*a+w],k=0;for(let z=-1;z<=1;z++)for(let B=-1;B<=1;B++){let $=w+B,Y=D+z;(B||z)&&$>=0&&Y>=0&&$<a&&Y<f&&(k=Math.max(k,U*(d[Y*a+$]-N)))}return k};for(let w=v;w<=_;w++)for(let D=0;D<a;D++){let U=w*a+D;g.array[U*3]=o.x0+D*o.cell+(o.sx?o.sx[U]:0),g.array[U*3+1]=o.y0+w*o.cell+(o.sy?o.sy[U]:0),g.array[U*3+2]=d[U];let N=o.op[U];if(N){let k=i[N-1];k.ink?b.copy(l).lerp(k,.9):(b.copy(l).lerp(k,.28),b.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[U]-o.bottom)/Math.max(1,o.top-o.bottom)))))}else b.copy(l);p.array[U*3]=b.r,p.array[U*3+1]=b.g,p.array[U*3+2]=b.b}let S=g.array,L=Math.max(0,v-1),E=Math.min(f-1,_+1);for(let w=L;w<=E;w++)for(let D=0;D<a;D++){let U=w*a+D,N=y.array,k=C(D,w,1),z=C(D,w,-1);if(N[U*4]=0,N[U*4+1]=0,N[U*4+2]=d[U],N[U*4+3]=d[U],o.wx&&(o.wx[U]||o.wy[U])&&(k>T||z>T)){N[U*4]=o.wx[U],N[U*4+1]=o.wy[U],N[U*4+2]=d[U]-z,N[U*4+3]=d[U]+k,m.array[U*3]=0,m.array[U*3+1]=0,m.array[U*3+2]=1;continue}let B=(w*a+Math.max(0,D-1))*3,$=(w*a+Math.min(a-1,D+1))*3,Y=(Math.max(0,w-1)*a+D)*3,tt=(Math.min(f-1,w+1)*a+D)*3,H=S[$]-S[B],j=S[$+1]-S[B+1],X=S[$+2]-S[B+2],it=S[tt]-S[Y],gt=S[tt+1]-S[Y+1],yt=S[tt+2]-S[Y+2],Dt=j*yt-X*gt,Lt=X*it-H*yt,Wt=H*gt-j*it,dt=Math.hypot(Dt,Lt,Wt)||1;Wt<0&&(Dt=-Dt,Lt=-Lt,Wt=-Wt),m.array[U*3]=Dt/dt,m.array[U*3+1]=Lt/dt,m.array[U*3+2]=Wt/dt}g.addUpdateRange(v*a*3,(_-v+1)*a*3),p.addUpdateRange(v*a*3,(_-v+1)*a*3),m.addUpdateRange(L*a*3,(E-L+1)*a*3),y.addUpdateRange(L*a*4,(E-L+1)*a*4),g.needsUpdate=!0,p.needsUpdate=!0,m.needsUpdate=!0,y.needsUpdate=!0;let A=s.sides.g.attributes.position;s.sides.edge.forEach((w,D)=>{A.array[D*6+2]=d[w]}),A.needsUpdate=!0}setTool(t,e){for(let g of[...this.tool.children])this.tool.remove(g),g.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let g=new Sn({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new Sn({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),m=6,y=26,b=3.5,v=new we(new Ms(b*.55,m,32),p);v.rotation.x=-Math.PI/2,v.position.z=m/2;let _=new we(new Gn(b,b,y,32),g);_.rotation.x=Math.PI/2,_.position.z=m+y/2,this.tool.add(v,_);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,o=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),c=new Sn({color:14015457,metalness:.85,roughness:.3}),l;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let g=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);l=new Nn;let p=new we(new Ms(i,g,48),c);if(p.rotation.x=-Math.PI/2,p.position.z=g/2,l.add(p),o>g){let m=new we(new Gn(i,i,o-g,48),c);m.rotation.x=Math.PI/2,m.position.z=g+(o-g)/2,l.add(m)}}else if(t.kind==="ball"){l=new Nn;let g=new we(new Gn(i,i,o-i,64),c);g.rotation.x=Math.PI/2,g.position.z=i+(o-i)/2;let p=new we(new Yi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),c);p.rotation.x=Math.PI/2,p.position.z=i,l.add(g,p)}else l=new we(new Gn(i,i,o,64),c),l.rotation.x=Math.PI/2,l.position.z=o/2;let a=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new we(new Gn(a,a,f,32),new Sn({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=o+f/2,this.tool.add(l,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Nn;for(let e of t){let i=e.track;if(!i)continue;let s=[],o=[];for(let l=4;l<i.length;l+=4)(i[l+3]>0?s:o).push(i[l-4],i[l-3],i[l-2]+.02,i[l],i[l+1],i[l+2]+.02);let c=(l,a,f)=>{if(!l.length)return;let d=new He;d.setAttribute("position",new ze(l,3));let g=new bs(d,new ti({color:a,transparent:!0,opacity:f}));g.renderOrder=3,this.paths.add(g)};c(s,kn[e.kind]||"#1abc9c",.75),c(o,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function CM(){return new Promise((n,t)=>{let e=indexedDB.open(TM,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function zu(n,t){let e=await CM();return new Promise((i,s)=>{let o=e.transaction("kv",n),c=t(o.objectStore("kv"));o.oncomplete=()=>{e.close(),i(c?.result)},o.onerror=o.onabort=()=>{e.close(),s(o.error)}})}function PM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function RM(){try{if(await os("migrated"))return;let n=await new Promise(t=>{let e=indexedDB.open(AM,1);e.onupgradeneeded=()=>{e.transaction.abort(),t(null)},e.onsuccess=()=>t(e.result),e.onerror=e.onblocked=()=>t(null)});if(n)try{let t=i=>new Promise(s=>{let o=n.transaction("kv","readonly").objectStore("kv").get(i);o.onsuccess=()=>s(o.result),o.onerror=()=>s(void 0)}),e=(await t("recent")||[]).filter(Uc);for(let i of e){let s=await t(`part:${i.key}`);s&&await rs(`part:${i.key}`,s)}e.length&&!Array.isArray(await os("recent"))&&await rs("recent",e)}finally{n.close()}await rs("migrated",!0)}catch{}}async function Am(){await RM();let n=await os("recent");if(Array.isArray(n))return n.filter(Uc);let t=await os("last");if(!t?.bytes)return[];let e=Bc(t.name,t.bytes);await rs(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await rs("recent",i),await Fc("last"),i}async function Cm(n,t,e=Bc(n.name,n.bytes)){await rs(`part:${e}`,n);let i=IM(n.name,n.bytes);t.some(c=>c.key===i)&&await Fc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(c=>c.key!==e&&c.key!==i)];for(let c of s.slice(Em))await Fc(`part:${c.key}`);let o=s.slice(0,Em);return await rs("recent",[...o,...(await Tm()).filter(c=>!Uc(c))]),o}async function Vu(n,t){await Fc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await rs("recent",[...e,...(await Tm()).filter(i=>!Uc(i))]),e}var TM,AM,os,rs,Fc,Em,Uc,Tm,Bc,IM,Pm=le(()=>{TM="nccut2d",AM="nccam";os=n=>zu("readonly",t=>t.get(n)).catch(()=>null),rs=(n,t)=>zu("readwrite",e=>e.put(t,n)).catch(()=>{}),Fc=n=>zu("readwrite",t=>t.delete(n)).catch(()=>{}),Em=10,Uc=n=>/\.(dxf|svg|pdf|ai)$/i.test(n?.name||""),Tm=async()=>{let n=await os("recent");return Array.isArray(n)?n:[]},Bc=(n,t)=>`${n}|${t.byteLength}|${PM(t)}`;IM=(n,t)=>`${n}|${t.byteLength}`});function Im(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=NM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Rm(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Lm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,o=Im(e.getAttribute("width")),c=Im(e.getAttribute("height")),l=s?i[2]:o?.user??0,a=s?i[3]:c?.user??0,f=o&&s?o.mm/i[2]:c&&s?c.mm/i[3]:o?o.mm/o.user:25.4/96,d=o&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",g=document.createElement("div");g.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(l&&p.setAttribute("width",String(l)),a&&p.setAttribute("height",String(a))),g.appendChild(p),document.body.appendChild(g);let m=[],y={},b=v=>{y[v]=(y[v]||0)+1};try{FM(p);let v=s?i[3]:a||p.getBBox().height,_=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let T of _){if(T.closest(DM))continue;let C=getComputedStyle(T);if(C.display==="none"||C.visibility==="hidden")continue;let S=T.nodeName.toLowerCase();if(S==="text"){b("text");continue}if(S==="image"){b("image");continue}let L=C.stroke!=="none"&&parseFloat(C.strokeOpacity)!==0?Rm(C.stroke):null,E=C.fill!=="none"&&parseFloat(C.fillOpacity)!==0?Rm(C.fill):null;if(!L&&!E)continue;let A=T.getCTM();if(!A)continue;let w=OM(T);for(let D of UM(T,S)){let U=D.pts.map(([k,z])=>[(A.a*k+A.c*z+A.e)*f,(v-(A.b*k+A.d*z+A.f))*f]),N=cs(U,D.closed);N.length<2||m.push({pts:N,closed:D.closed&&N.length>2,color:L||E,layer:w,filled:!!E})}}}finally{g.remove()}return{shapes:m,units:d,skipped:y}}function OM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function FM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",o=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,c=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||c.setAttribute(f.name,f.value);let l=parseFloat(i.getAttribute("x"))||0,a=parseFloat(i.getAttribute("y"))||0;if(c.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${l} ${a})`),o&&!o.contains(i)){let f=o.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:o.innerHTML}):o.cloneNode(!0);f.removeAttribute("id"),c.appendChild(f)}i.replaceWith(c)}}}function UM(n,t){switch(t){case"path":try{return Xc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[cn(n,"x1"),cn(n,"y1")],[cn(n,"x2"),cn(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=cn(n,"r");return e>0?[{pts:la(cn(n,"cx"),cn(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=cn(n,"rx"),i=cn(n,"ry");if(!(e>0&&i>0))return[];let s=ca(cn(n,"cx"),cn(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=cn(n,"x"),i=cn(n,"y"),s=cn(n,"width"),o=cn(n,"height");if(!(s>0&&o>0))return[];let c=n.hasAttribute("rx")?cn(n,"rx"):cn(n,"ry"),l=n.hasAttribute("ry")?cn(n,"ry"):c;if(c=Math.min(c,s/2),l=Math.min(l,o/2),!(c>0))return[{pts:[[e,i],[e+s,i],[e+s,i+o],[e,i+o],[e,i]],closed:!0}];let a=Math.max(c,l),f=(g,p,m)=>ks(0,0,a,m,m+Math.PI/2,!0).map(([y,b])=>[g+y/a*c,p+b/a*l]),d=[...f(e+s-c,i+o-l,0),...f(e+c,i+o-l,Math.PI/2),...f(e+c,i+l,Math.PI),...f(e+s-c,i+l,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var NM,DM,cn,Nm=le(()=>{Lc();NM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},DM="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";cn=(n,t)=>parseFloat(n.getAttribute(t))||0});function Om(n){return Dm||=(async()=>{let t=async o=>{let c=await fetch(n.file(`lib/${o}`));if(!c.ok)throw new Error(`lib/${o}: ${c.status}`);return URL.createObjectURL(new Blob([await c.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw Dm=null,t})}var Dm,Fm=le(()=>{Dm=null});function oa(n,t,e){if(n=String(n??""),BM.test(n))return null;n=n.replace(/,/g,".");var i=zM(n,t,e);return i!==null?i:kM(n,t,e)}function Um(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function kM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Um(e),o=t?25.4:1,c=0,l=function(){for(;i[c]===" ";)c++},a=function(){var m=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(c));if(!m||+m[2]==0)return null;c+=m[0].length;var y=m[1]!=null?m[1]/m[2]:parseFloat(m[3]);return m[4]?Object.prototype.hasOwnProperty.call(s,m[4])?{v:y*s[m[4]],d:1}:null:{v:y,d:0}},f,d=function(m){if(l(),!m&&(i[c]==="-"||i[c]==="+")){var y=i[c++]==="-",b=d(!0);return b&&{v:y?-b.v:b.v,d:b.d}}if(i[c]!=="(")return a();c++;var v=f();return l(),!v||i[c]!==")"?null:(c++,v)},g=function(){for(var m=d();;){l();var y=i[c];if(y!=="*"&&y!=="/")return m;c++;var b=d();if(!m||!b)return null;if(y==="*"){if(m.d+b.d>1)return null;m={v:m.v*b.v,d:m.d+b.d}}else{if(b.d||b.v===0)return null;m={v:m.v/b.v,d:m.d}}}};f=function(){for(var m=g();;){l();var y=i[c];if(y!=="+"&&y!=="-")return m;c++;var b=g();if(!m||!b)return null;m.d!==b.d&&(m.d?b={v:b.v*o,d:1}:m={v:m.v*o,d:1}),m={v:y==="+"?m.v+b.v:m.v-b.v,d:m.d}}};var p=f();return l(),!p||c<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/o:p.v).toFixed(t?4:3))}function zM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var o=parseFloat(s[2]),c;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;c=o+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;c=o/+s[5]}else c=o;s[1]==="-"&&(c=-c);var l=Um(e),a=s[6];if(!a)return c;if(!Object.prototype.hasOwnProperty.call(l,a))return null;var f=c*l[a],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function Gu(n,t){return parseFloat(n.toFixed(t?4:3))}function VM(n,t){return t?n/Hu:n}function HM(n,t){if(!t)return n;for(var e=n*Hu,i=Gu(n,!0),s=0;s<=4;s++){var o=parseFloat(e.toFixed(s));if(Gu(o/Hu,!0)===i)return o}return e}function Bm(n,t){return String(Gu(VM(n,t),t))}function km(n,t,e){var i=oa(n,t,e);return i==null?null:HM(i,t)}function Xu(n,t){return n==="length"?t?{step:.0625,fine:.005}:{step:1,fine:.1}:n==="feed"?t?{step:5,fine:.5}:{step:100,fine:10}:{step:1,fine:.1}}function zm(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(l){return l&&l.getAttribute&&l.tagName==="INPUT"&&l.getAttribute("data-unit")?l:null}function s(l){var a=oa(l.value,e(),l.getAttribute("data-unit"));a==null||String(a)===l.value.trim()||(l.value=a,l.dispatchEvent(new Event("input",{bubbles:!0})))}function o(l){var a=i(l.target);a&&s(a)}function c(l){var a=i(l.target);if(!(!a||a.disabled||a.readOnly)){if(l.key==="Enter"){s(a);return}if(!(t.arrows===!1||l.key!=="ArrowUp"&&l.key!=="ArrowDown")&&!(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("nc-step"))){var f=e(),d=oa(a.value,f,a.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var g=Xu(a.getAttribute("data-unit"),f),p=parseFloat(a.getAttribute("data-step")),m=p>0?p:g.step,y=l.ctrlKey||l.metaKey?.001:l.shiftKey?m*10:l.altKey?g.fine:m;a.hasAttribute("data-integer")&&(y=Math.max(1,y));var b=d+(l.key==="ArrowUp"?y:-y),v=parseFloat(a.getAttribute("data-min")!=null?a.getAttribute("data-min"):a.getAttribute("min"));if(isFinite(v)&&b<v){if(!Number.isInteger(v)){l.preventDefault();return}b=v}b=parseFloat(b.toFixed(f?4:3)),l.preventDefault(),String(b)!==a.value&&(a.value=b,a.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(a))}}}return n.addEventListener("blur",o,!0),n.addEventListener("keydown",c,!0),function(){n.removeEventListener("blur",o,!0),n.removeEventListener("keydown",c,!0)}}function WM(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(m,y){var b=n.getAttribute(m)!=null?n.getAttribute(m):n.getAttribute(y),v=b==null||b===""?NaN:parseFloat(b);return isFinite(v)?v:null}function o(){var m=i(),y=t.stepOf&&t.stepOf(n,m)||{step:s("data-step","step"),min:s("data-min","min"),max:s("data-max","max")};return{step:y.step>0?y.step:Xu(n.getAttribute("data-unit"),m).step,min:y.min==null?-1/0:y.min,max:y.max==null?1/0:y.max}}function c(){var m=n.value.trim();if(!m){var y=t.startOf?Number(t.startOf(n)):0;return isFinite(y)?y:0}var b=n.getAttribute("data-unit")?oa(m,i(),n.getAttribute("data-unit")):Number(m.replace(",","."));return b==null||!isFinite(b)?0:b}function l(m){var y=String(m);return y.indexOf(".")<0?0:y.length-y.indexOf(".")-1}function a(m){n.dispatchEvent(new Event(m,{bubbles:!0}))}if(t.css!==!1&&e.head&&!e.getElementById("nc-scrub-css")){var f=e.createElement("style");f.id="nc-scrub-css",f.textContent=XM,e.head.appendChild(f)}var d=t.pxPerStep>0?t.pxPerStep:4;function g(m){m.preventDefault()}function p(m){if(n.disabled||n.readOnly||m.button>0)return;var y=m.pointerType==="touch"||m.pointerType==="pen",b=function(Y){return y?Y.clientX:Y.clientX-(Y.clientY||0)},v=o(),_=m.clientX,T=m.clientY||0,C=b(m),S=C,L=!1,E=n.value,A=e.activeElement===n,w=function(Y){return Math.min(v.max,Math.max(v.min,Y))},D=w(c()),U=m.pointerId,N=function(Y){return U==null||Y.pointerId==null||Y.pointerId===U};A||m.preventDefault();function k(Y){if(N(Y)){var tt=b(Y),H=Math.abs(Y.clientX-_),j=Math.abs((Y.clientY||0)-T);if(!L){if(H<5&&j<5)return;if(y&&j>=H)return z();L=!0,S=C,n.blur(),n.classList.add("nc-scrub-live"),e.body&&e.body.classList.add("nc-scrubbing");var X=e.defaultView&&e.defaultView.getSelection&&e.defaultView.getSelection();X&&X.removeAllRanges()}var it=Math.pow(2,Math.min(4,Math.floor(Math.abs(tt-C)/80))),gt=Y.shiftKey?v.step/10:v.step;D=w(D+(tt-S)/d*v.step*it*(Y.shiftKey?.1:1)),S=tt;var yt=w(Math.round(D/gt)*gt),Dt=String(Number(yt.toFixed(l(v.step)+3)));Dt!==n.value.trim()&&(n.value=Dt,t.events!==!1&&a("input"),t.onStep&&t.onStep(n)),Y.preventDefault()}}function z(){e.removeEventListener("pointermove",k,!0),e.removeEventListener("pointerup",$,!0),e.removeEventListener("pointercancel",B,!0),n.classList.remove("nc-scrub-live"),e.body&&e.body.classList.remove("nc-scrubbing")}function B(Y){Y&&!N(Y)||(z(),L&&n.value!==E&&(n.value=E,t.events!==!1&&a("input"),t.onStep&&t.onStep(n)))}function $(Y){if(!(Y&&!N(Y))){if(z(),!L){A||n.focus();return}n.value!==E&&(t.events!==!1&&a("change"),t.onCommit&&t.onCommit(n))}}e.addEventListener("pointermove",k,!0),e.addEventListener("pointerup",$,!0),e.addEventListener("pointercancel",B,!0)}return n.setAttribute("data-scrub",""),n.addEventListener("pointerdown",p),n.addEventListener("dragstart",g),function(){n.removeEventListener("pointerdown",p),n.removeEventListener("dragstart",g),n.removeAttribute&&n.removeAttribute("data-scrub")}}function Vm(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(N,k,z){var B=N.getAttribute(k)!=null?N.getAttribute(k):N.getAttribute(z),$=B==null||B===""?NaN:parseFloat(B);return isFinite($)?$:null}function o(N){var k=i(),z=t.stepOf&&t.stepOf(N,k)||{step:s(N,"data-step","step"),min:s(N,"data-min","min"),max:s(N,"data-max","max")};return{step:z.step>0?z.step:Xu(N.getAttribute("data-unit"),k).step,min:z.min==null?-1/0:z.min,max:z.max==null?1/0:z.max,blankOk:!!z.blankOk||N.hasAttribute("data-blank-ok")}}function c(N){var k=N.value.trim();if(!k)return null;var z=N.getAttribute("data-unit")?oa(k,i(),N.getAttribute("data-unit")):Number(k.replace(",","."));return z==null||!isFinite(z)?null:z}function l(N){var k=String(N);return k.indexOf(".")<0?0:k.length-k.indexOf(".")-1}function a(N,k){N.dispatchEvent(new Event(k,{bubbles:!0}))}function f(N,k,z){if(N.disabled||N.readOnly)return!1;var B=o(N),$=B.step*(z||1),Y=c(N);if(Y==null&&k<0&&B.blankOk)return!1;Y==null&&(Y=0);var tt=(k>0?Math.floor(Y/$+1e-6)+1:Math.ceil(Y/$-1e-6)-1)*$;if(!isFinite(tt))return!1;tt=Math.min(B.max,Math.max(B.min,tt));var H=String(Number(tt.toFixed(l(B.step)+2)));return H===N.value.trim()?!1:(N.value=H,a(N,"input"),!0)}function d(N,k){if(N===k||/^(SELECT|BUTTON|TEXTAREA|INPUT)$/.test(N.tagName))return"";if(N.nodeType===3)return N.nodeValue;for(var z="",B=N.firstChild;B;B=B.nextSibling)z+=d(B,k);return z}function g(N){var k=N.input,z="",B=k.labels&&k.labels.length?k.labels[0]:N.el.closest&&N.el.closest("label");B&&(z=d(B,N.el));var $=!z.trim()&&k.getAttribute("aria-labelledby");return $&&(z=$.split(/\s+/).map(function(Y){var tt=Y&&e.getElementById(Y);return tt?d(tt,N.el):""}).join(" ")),z.trim()||(z=k.getAttribute("aria-label")||""),z.replace(/\s+/g," ").trim()||"value"}function p(N,k){N.getAttribute("aria-label")!==k&&N.setAttribute("aria-label",k)}function m(N){var k=N.input,z=o(k),B=c(k),$=k.disabled||k.readOnly,Y=t.nameOf&&t.nameOf(k)||g(N);N.minus.disabled=$||(B!=null?B<=z.min+1e-9:z.blankOk),N.plus.disabled=$||B!=null&&B>=z.max-1e-9,N.el.classList.toggle("is-disabled",!!k.disabled),N.el.classList.toggle("is-readonly",!!k.readOnly),p(N.minus,"Decrease "+Y),p(N.plus,"Increase "+Y)}var y=null,b=null,v=null,_=!1;function T(N){a(N,"change"),t.onCommit&&t.onCommit(N)}function C(){if(y&&(clearTimeout(y),y=null),b){var N=b;b=null,N.value!==v&&T(N)}}function S(){if(b&&!_){var N=b;y&&(clearTimeout(y),y=null),b=null,N.value!==v&&(N.value=v,a(N,"input"));return}C()}function L(N,k,z){var B=e.createElement("button");return B.type="button",B.className="nc-step-btn",B.textContent=N,B.tabIndex=-1,B.addEventListener("pointerdown",function($){if(!($.button!==0||B.disabled)){$.preventDefault(),C(),b=z,v=z.value,_=!1,f(z,k);var Y=400,tt=function(){if(_=!0,!f(z,k))return C();Y=Math.max(50,Y*.8),y=setTimeout(tt,Y)};y=setTimeout(tt,Y)}}),B.addEventListener("pointerup",C),B.addEventListener("pointerleave",C),B.addEventListener("pointercancel",S),B.addEventListener("contextmenu",function($){$.preventDefault()}),B.addEventListener("click",function($){$.detail===0&&!B.disabled&&f(z,k)&&T(z)}),B}function E(N){N.key!=="ArrowUp"&&N.key!=="ArrowDown"||(N.preventDefault(),f(N.target,N.key==="ArrowUp"?1:-1,N.shiftKey?10:1)&&T(N.target))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var A=e.createElement("style");A.id="nc-step-css",A.textContent=GM,e.head.appendChild(A)}var w=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(N){if(!(N.parentNode&&N.parentNode.classList&&N.parentNode.classList.contains("nc-step"))){var k={el:e.createElement("div"),input:N,minus:L("\u2212",-1,N),plus:L("+",1,N)};k.el.className="nc-step",N.parentNode.insertBefore(k.el,N),k.el.appendChild(k.minus),k.el.appendChild(N),k.el.appendChild(k.plus),N.addEventListener("keydown",E),t.scrub&&(k.unscrub=WM(N,{imperial:t.imperial,stepOf:t.stepOf,onCommit:t.onCommit,startOf:t.startOf,css:t.css})),w.push(k)}});function D(){w.forEach(m)}function U(N){for(var k=N&&N.target,z=0;z<w.length;z++)if(w[z].input===k){m(w[z]);return}D()}return n.addEventListener("input",U),n.addEventListener("change",D),D(),{refresh:D,unwire:function(){C(),n.removeEventListener("input",U),n.removeEventListener("change",D),w.forEach(function(N){N.input.removeEventListener("keydown",E),N.unscrub&&N.unscrub(),N.el.parentNode.insertBefore(N.input,N.el),N.el.parentNode.removeChild(N.el)}),w=[]}}}var Hu,BM,GM,XM,Hm=le(()=>{Hu=25.4;BM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;GM='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step.is-readonly .nc-step-btn{visibility:hidden}.nc-step>input{flex:1 1 0;min-width:0;width:0;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}',XM="input[data-scrub]{cursor:ew-resize;touch-action:pan-y}input[data-scrub]:focus{cursor:text}input.nc-scrub-live{border-color:var(--color-accent,#1abc9c) !important}.nc-step:has(.nc-scrub-live){border-color:var(--color-accent,#1abc9c)}body.nc-scrubbing,body.nc-scrubbing *{user-select:none !important;-webkit-user-select:none !important;cursor:ew-resize !important}"});var Gm={};Yu(Gm,{mountApp:()=>$M});function $M(n,t,e){let i={get:async O=>{let G=await fetch(t.base+O);if(!G.ok)throw new Error(`${O}: ${G.status}`);return G.json()},post:(O,G)=>fetch(t.base+O,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)}),put:(O,G)=>fetch(t.base+O,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)})},s="/api/plugins/com.tmuka.nccut2d/settings",o={},c=O=>l({tabs:{...o.tabs,[O]:a.job.tabs[O]}}),l=async O=>{let G={...o,...O};try{let ct=await i.put(s,G);if(!ct.ok)throw new Error(`ncSender said ${ct.status}`);return o=G,!0}catch(ct){return console.warn("[ncCut2D] settings save failed:",ct),!1}},a={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,orient:{turn:0,fx:!1,fy:!1},scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},f=new Oc,d=O=>!!O.toolNumber&&(!a.slots||O.toolNumber<=a.slots),g=(O,G)=>ds.num(O,a.units,G),p=(O,G)=>ds.len(O,a.units,G),m=()=>a.units==="in",y=O=>Bm(O,m()),b=O=>{let G=km(O.value,m());return G!=null&&Number.isFinite(G)&&G>0?G:null},v=0,_=um(t.base).then(O=>{a.safeZCommand=O});(async()=>{let[O,G,ct,ut,Q,ft]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);o=Q&&typeof Q=="object"?Q:{};try{let It=(Array.isArray(ft)?ft:ft?.plugins||[]).find(zt=>zt.id==="com.tmuka.spoilboard-toolbox");if(It&&It.enabled!==!1){let zt=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),$t=parseFloat(zt?.stockT);a.stockT=$t>0?$t*(zt.units==="imperial"?25.4:1):0}}catch{a.stockT=0}a.saveToFm=!!o.saveToFileManager,a.units=ds.unitsFrom(O?.unitsPreference),a.numbering=O?.tool?.numbering==="toolId"?"toolId":"slot",a.slots=Math.max(0,Number(O?.tool?.count)||0);let Ht=O?.tool?.probe?Number(O?.tool?.probeToolNumber)||99:null,ce=Number(O?.safeZHeight);a.safeZ=Number.isFinite(ce)?ce:null,a.tools=Bf(Array.isArray(G)?G:G?.tools),a.numbering=Uf(a.numbering,a.tools,a.slots,Ht);let P=ct?.settings||{},V=It=>{let zt=parseFloat(P[It]?.value);return Number.isFinite(zt)&&zt>0?zt:null},et=ut?.machineState,K=!!P[395]||/grblhal/i.test(ut?.greetingMessage||""),st=et?.connected&&et?.status==="Idle"&&(!ut?.senderStatus||ut.senderStatus==="idle"),wt=K&&st?kf(await fm({base:t.base})):[];a.limits={...zf(P,wt),maxFeed:Math.min(V("110")||1/0,V("111")||1/0,1/0),maxPlunge:V("112")||void 0},Number.isFinite(a.limits.maxFeed)||delete a.limits.maxFeed;let Et=Math.min(V("120")||1/0,V("121")||1/0);Number.isFinite(Et)&&(a.limits.accel=Et),a.maxRapid=Math.min(V("110")||5e3,V("111")||5e3),V("130")&&V("131")&&(a.travel={x:V("130"),y:V("131"),z:V("132")}),a.connected=!!ut?.machineState?.connected,yt(),a.recent=await Am(),a.recent.length&&!a.a&&!a.loading&&tt(a.recent[0].key)})();let T=0,C=/\.(dxf|svg|pdf|ai)$/i;async function S(O,G=null){if(!O&&!G)return;let ct=++T,ut=()=>ct!==T,Q=G?G.name:O.name;if(!C.test(Q)){a.error=/\.(step|stp|stl|3mf)$/i.test(Q)?"That\u2019s a 3D part: open it in ncCAM. ncCut2D reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",yt();return}a.fileName=Q,a.loading=`Reading ${Q}\u2026`,a.error="",a.plan=null,a.result=null,a.a=null,a.part=null,a.sel=new Set,a.step=1,a.maxStep=1,yt();try{let ft=G?G.bytes:await O.arrayBuffer();if(ut())return;let Ht=Bc(Q,ft);if(!G&&a.recent.some(K=>K.key===Ht)){let K=await os(`part:${Ht}`);if(ut())return;K?.bytes&&H(K.bytes,ft)&&(G={...K,bytes:ft})}let ce=Q.split(".").pop().toLowerCase(),P;if(ce==="dxf"?P=$c(new TextDecoder().decode(ft)):ce==="svg"?P=Lm(new TextDecoder().decode(ft)):P=await qc(new Uint8Array(ft.slice(0)),await Om(t)),ut())return;let V=Ku(P.shapes);if(!V.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let et=Object.entries(P.skipped||{}).filter(([,K])=>K>0).map(([K,st])=>`${st} ${K}`);if(a.info={units:P.units,notes:et.length?`Not drawn: ${et.join(", ")} (convert text and hatches to curves to cut them).`:""},a.raw=V.shapes,a.bytes=ft.slice(0),a.partKey=Ht,a.scale=G?.scale||1,a.orient={turn:0,fx:!1,fy:!1,...G?.orient},await L(G?.job),ut())return;Y()}catch(ft){if(ut())return;a.error=ft.message||String(ft),a.fileName="",a.a=null}a.loading="",yt()}async function L(O){let G=a.orient,ct=a.scale===1&&!G.turn&&!G.fx&&!G.fy,ut=([K,st])=>{let wt=G.fx?-K:K,Et=G.fy?-st:st;for(let It=0;It<G.turn;It++)[wt,Et]=[-Et,wt];return[wt*a.scale,Et*a.scale]},[Q,ft]=ut([1,0]),[Ht,ce]=ut([0,1]),P=ct?a.raw:ju(a.raw,[Q,ft,Ht,ce,0,0]),V=a.groups;if(a.a=Cc(P),a.groups=Pc(a.a),O?.groups&&V?.length){let K={};for(let st of a.groups){let wt=V.find(Et=>Et.idx.includes(st.idx[0]));wt&&O.groups[wt.key]&&(K[st.key]=O.groups[wt.key])}O={...O,groups:K}}await e("load",{shapes:P});let et=rm(a.a,null);if(o.tabs)for(let K of["count","height","length"])o.tabs[K]>0&&(et.tabs[K]=o.tabs[K]);(o.zeroZ==="top"||o.zeroZ==="bed")&&(et.zero.z=o.zeroZ),O?.material&&(O={...O,material:so(O.material)}),a.job=O?{...et,...O,stock:{...et.stock,...O.stock,...O.stock?.fit!==!1?{width:et.stock.width,depth:et.stock.depth}:{}},groups:O.groups||{},shapes:O.shapes||{}}:et;for(let K of Object.keys(a.job.shapes))+K>=a.a.shapes.length&&delete a.job.shapes[K];a.sel=new Set([...a.sel].filter(K=>K<a.a.shapes.length)),await w()}let E=Promise.resolve();function A(O){return E=E.then(async()=>{a.loading="Resizing the drawing\u2026",yt();try{a.scale=O,a.result=null,a.maxStep=Math.min(a.maxStep,3),await L(a.job),Y()}catch(G){a.error=G.message||String(G)}a.loading="",yt()}),E}async function w(O=!1){if(!a.a||!(a.job?.stock.thickness>0)){a.plan=null,a.part=null,yt();return}let G=++v;a.planning=!0,O&&(a.result=null),yt(),O&&await _;let ct=performance.now();try{let ut=await e("plan",{tools:a.tools,job:{...a.job,units:a.units},limits:a.limits,paths:O,gcodeOptions:{name:a.fileName,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}});if(G!==v)return;a.slow=N(performance.now()-ct,O)??(O?null:a.slow),a.plan=ut.plan,a.part=ut.part,Y(),O&&(a.result=ut,a.simChecks=null)}catch(ut){G===v&&(a.error=ut.message||String(ut))}G===v&&(a.planning=!1,yt())}let D={plan:6e3,paths:15e3,tip:5e3},U=()=>{let O=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,G=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return O&&G};function N(O,G){return!U()||O<(G?D.paths:D.plan)?null:`${G?"Making the toolpaths":"Planning"} took ${Math.round(O/1e3)} s on this small computer. ncCut2D runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function k(O,G=""){return`<div class="ncc-busy" ${G?`style="${G}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${ie(O)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): ncCut2D works there, usually several times faster.</div></div></div>`}let z=null,B=setInterval(()=>{if(!n.isConnected){clearInterval(B);return}if(!(a.loading||a.planning||a.result&&!a.simChecks&&a.step===4)){z=null;return}z??=performance.now();let G=performance.now()-z,ct=Math.floor(G/1e3);n.querySelectorAll("[data-elapsed]").forEach(ut=>{ut.textContent=ct>=2?` ${ct} s`:""}),G>=D.tip&&U()&&n.querySelectorAll("[data-slowtip]").forEach(ut=>{ut.hidden=!1})},500),$=null;function Y(){if(!a.bytes||!a.job)return;clearTimeout($);let O={name:a.fileName,bytes:a.bytes,job:a.job,scale:a.scale,orient:a.orient,savedAt:Date.now()},G=a.partKey,ct=a.recent[0]?.key!==G;$=setTimeout(async()=>{a.recent=await Cm(O,a.recent,G),ct&&yt()},400)}async function tt(O){let G=await os(`part:${O}`);if(G?.bytes)return S(null,G);a.recent=await Vu(O,a.recent),a.error="That drawing is no longer kept in this browser.",yt()}function H(O,G){if(O.byteLength!==G.byteLength)return!1;let ct=new Uint8Array(O),ut=new Uint8Array(G);for(let Q=0;Q<ct.length;Q++)if(ct[Q]!==ut[Q])return!1;return!0}function j(){let O=a.bytes?a.partKey:null;return a.recent.filter(G=>G.key!==O)}function X(O){let G=(Date.now()-O)/864e5;return G<1?"today":G<2?"yesterday":G<30?`${Math.floor(G)} days ago`:new Date(O).toLocaleDateString()}let it=null,gt=(O,G)=>O.dataset.tabcount!==void 0?{step:1,min:1,max:12}:O.dataset.tabsize?G?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:O.dataset.chamfersize!==void 0?G?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:G?.0625:1,min:0};function yt(){if(!n.isConnected)return;let O=n.querySelector("[data-keep-scroll]"),G=O?O.scrollTop:0,ct=n.querySelector(".ncc-body"),ut=ct&&n.dataset.step===String(a.step)?ct.scrollTop:0;n.dataset.step=a.step;let Q=a.step,ft=[a.a?"Give the stock\u2019s thickness, then choose how each kind of shape is cut and how deep.":"Drop a drawing. ncCut2D groups alike shapes so you choose each kind once.","Pick the material. ncCAM sets the speeds, feeds and depth of each pass.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][Q-1],Ht=[a.a?"What to cut":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",a.simChecks&&!a.simChecks.ok?"Check the warnings":"Ready to cut"][Q-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">ncCut2D<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">DXF, SVG, PDF or AI to G-code</div></div>
        <div class="ncc-steps">${YM.map((et,K)=>{let st=K+1,wt=st===Q?"on":st<a.maxStep||st<Q?"done":"";return`<button class="ncc-step ${wt}" type="button" data-go="${st}" ${st<=a.maxStep?"":"disabled"}><span class="ncc-num">${wt==="done"?"\u2713":st}</span>${ie(et)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${We.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${ie(Ht)}</h1><p class="ncc-lede">${ie(ft)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${a.connected?"ok":""}"></span>${a.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${Q===3?"fixed":""}">${[dt,Ge,At,Ot][Q-1]()}</div>
        <div class="ncc-foot">${Dt()}</div>
      </section>
      ${a.toast?`<div class="ncc-toast" role="status">${ie(a.toast)}</div>`:""}`;let ce=n.querySelector("[data-keep-scroll]");ce&&(ce.scrollTop=G),it&&it.unwire(),it=Vm(n,{selector:"input[data-unit], input[data-tabcount]",imperial:m,stepOf:gt});let P=n.querySelector("[data-viewer]");if(P){P.replaceWith(f.el);let et=a.loading||Q===4&&!a.result?k(a.loading||"Making toolpaths\u2026"):"";f.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach(K=>K.remove()),f.el.insertAdjacentHTML("beforeend",(Q===4?te():"")+et),f.fit(),Q===2&&mt(),Q===3&&Nt(),Q===4&&a.result&&rt()}let V=n.querySelector(".ncc-body");V&&ut&&(V.scrollTop=ut)}function Dt(){let O=`<button class="ncc-back" type="button" data-go="${a.step-1}" ${a.step>1?"":"disabled"}>Back</button>`;if(a.step===1){let ct=a.a?a.job?.stock.thickness>0?a.plan&&!a.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${O}${ct?`<span class="ncc-foot-note">${ct}</span>`:""}<button class="ncc-next" type="button" data-go="2" ${a.plan&&a.plan.ops.length&&!a.loading&&!a.planning?"":"disabled"}>Next: Stock ${We.next}</button>`}if(a.step===2)return`${O}<button class="ncc-next" type="button" data-go="3">Next: Operations ${We.next}</button>`;if(a.step===3){let ct=a.plan&&a.plan.ops.some(ut=>ut.enabled);return`${O}<button class="ncc-next" type="button" data-go="4" ${ct&&!a.planning?"":"disabled"}>Make toolpaths ${We.next}</button>`}let G=a.simChecks&&!a.simChecks.ok;return`${O}${G?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next" type="button" data-act="load" ${a.result&&a.simChecks&&!G?"":"disabled"}>${We.load}Load into ncSender</button>`}let Lt={outside:kn.cutout,inside:kn.inside,pocket:kn.pocket,online:kn.online,vcarve:kn.vcarve,off:"#8a94a3"},Wt=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function dt(){if(!a.a&&!a.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${We.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${Wt}" data-file hidden></label>
        ${a.error?`<div class="ncc-hint bad" style="max-width: 520px">${We.warn}<span>${ie(a.error)}</span></div>`:""}
        ${j().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${j().map(G=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${ie(G.key)}"><span class="ncc-file-name">${ie(G.name)}</span><span class="ncc-file-sub">${X(G.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${ie(G.key)}" aria-label="Forget ${ie(G.name)}" title="Forget">${We.close}</button></div>`).join("")}</div>`:""}
        ${a.tools.length?"":`<div class="ncc-hint" style="max-width: 520px">${We.info}<span>Your Tool Library is empty. Add your end mills in Settings \u2192 Tool Library so ncCut2D can pick them.</span></div>`}
      </div>`;let O=a.a;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${We.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${ie(a.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${O?`${g(O.size[0])} \xD7 ${p(O.size[1])} \xB7 ${O.shapes.length} shape${O.shapes.length===1?"":"s"}`:"&nbsp;"}</div></div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${j().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${a.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${j().map(G=>`<option value="${ie(G.key)}">${ie(G.name)} \xB7 ${X(G.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${Wt}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${O?Ct():k(a.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Click a shape to choose its cut on its own; shift-click for more. ${pt()}</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${O?`${Fe()}${Ee()}${de()}${Me()}${tn(!0)}`:""}
      </div>`}let pt=()=>["outside","inside","pocket","online","vcarve","off"].map(O=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${Lt[O]}"></span> ${ie(Ac[O])}</span>`).join(" ");function Ct(){let O=a.a,[G,ct]=O.size,ut=Math.max(G,ct)*.03+1,Q=Ls(a.groups),ft=O.shapes.map((P,V)=>V).sort((P,V)=>(O.areas[V]||0)-(O.areas[P]||0)),Ht=Math.max(G,ct)/500,ce=ft.map(P=>{let V=O.shapes[P],et=Ii(O,a.job,P,Q),K=V.pts.map((It,zt)=>`${zt?"L":"M"}${It[0].toFixed(3)} ${(ct-It[1]).toFixed(3)}`).join("")+(O.loops[P]?"Z":""),st=Lt[et.cut],wt=a.sel.has(P),Et=et.cut==="pocket"&&O.loops[P]?`fill="${st}" fill-opacity="0.22"`:O.loops[P]?'fill="transparent"':'fill="none"';return`<path d="${K}" data-shape="${P}" stroke="${wt?"var(--color-accent)":st}" stroke-width="${(wt?3:1.4)*Ht}" ${et.cut==="off"?`stroke-dasharray="${4*Ht} ${3*Ht}"`:""} ${Et} vector-effect="non-scaling-stroke" style="cursor: pointer"><title>${ie(Ft(P))} \xB7 ${ie(Ac[et.cut])}${Qt(et)}</title></path>`}).join("");return`<svg viewBox="${-ut} ${-ut} ${G+2*ut} ${ct+2*ut}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">${ce}</svg>`}let Qt=O=>O.cut==="off"?"":O.depth===null||O.depth===void 0?" \xB7 through":` \xB7 ${p(O.depth)} deep`;function Ft(O){let G=a.a,ct=G.circles[O];if(!G.loops[O])return"Line";if(ct)return`\xD8${p(2*ct.r)} circle`;let ut=Gc([G.shapes[O]]);return`${g(ut.w)} \xD7 ${p(ut.h)} shape`}function Kt(O){let G=O.idx.length,ct=G>1?`${G} \xD7 `:"";if(O.kind==="outline")return G>1?`Outline (${G} shapes joined)`:"Outline";if(O.kind==="line")return G>1?`${G} lines`:"A line";if(O.kind==="counterbore"){let{sizes:ut,step:Q,last:ft}=O.label;return`${ct}\xD8${p(ut[Q])} ${ft?"hole through the":Q?"inner step of the":"outer step of the"} counterbore${G>1?"s":""} (${ut.map(Ht=>g(Ht)).join(" / ")})`}return O.kind==="circle"?`${ct}\xD8${p(O.label.d)} circle${G>1?"s":""}`:`${ct}${g(O.label.w)} \xD7 ${p(O.label.h)} ${O.kind==="rect"?"rectangle":"shape"}${G>1?"s":""}`}let Oe={outside:"Outer",inside:"Inner",pocket:"Clear",online:"On line",vcarve:"V-carve",off:"Off"},re=O=>O?["outside","inside","pocket","online","vcarve","off"]:["online","vcarve","off"];function fe(O,G,ct){let ut=re(ct).map(Ht=>`<label class="${G.cut===Ht?"sel":""}" title="${ie(Ac[Ht])}"><input type="radio" name="cut-${ie(O)}" value="${Ht}" data-cut="${ie(O)}" ${G.cut===Ht?"checked":""}>${ie(Oe[Ht])}</label>`).join(""),Q=G.depth===null||G.depth===void 0,ft=G.cut==="off"?"":`${G.cut==="vcarve"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${ie(O)}" ${Q?"checked":""}> Through</label>`}
      ${Q&&G.cut!=="vcarve"?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${a.units})" data-depth="${ie(O)}" value="${y(G.depth)}"><span class="ncc-unit">${a.units} deep</span>`}`;return`<div class="ncc-choose"><div class="ncc-cutseg" role="radiogroup" aria-label="Cut">${ut}</div>${ft}</div>`}function Me(){let O=Ls(a.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${a.groups.map(ct=>{let ut=Ii(a.a,a.job,ct.idx[0],O),Q=ct.idx.filter(ft=>a.job.shapes[ft]).length;return`<div class="ncc-decide" data-hover="${ie(ct.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${Lt[ut.cut]}"></span>${ie(Kt(ct))}${Q?`<small> \xB7 ${Q} set on ${Q>1?"their":"its"} own</small> <button type="button" class="ncc-link" data-act="group-reset" data-group="${ie(ct.key)}">Reset</button>`:""}</div>
        ${fe(ct.key,ut,ct.kind!=="line")}
      </div>`}).join("")}</div>`}function de(){if(!a.sel.size)return"";let O=[...a.sel],G=Ls(a.groups),ct=Ii(a.a,a.job,O[0],G),ut=O.every(ft=>a.a.loops[ft]),Q=O.some(ft=>a.job.shapes[ft]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${O.length>1?`${O.length} shapes selected`:ie(Ft(O[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${fe("sel",ct,ut)}
        ${Q?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function Ee(){let O=a.job.stock.thickness,G=O?y(O):"";return`<div class="ncc-card ${O?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${O?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${a.units})" data-thick data-blank-ok value="${G}" placeholder="?"><span class="ncc-unit">${a.units}</span>${a.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${y(a.stockT)} ${a.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${y(a.stockT)} ${a.units}">Stock</button>`:""}</div></div>
      </div>`}function Fe(){let O=a.a,G=Gc(a.raw),ct=a.info?.units==null||a.info?.units==="unitless",ut=Math.round(a.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((Q,ft)=>`<div class="ncc-field"><label for="ncc-size${ft}">${Q} (${a.units})</label><input id="ncc-size${ft}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${ft}" value="${y(O.size[ft])}"></div>`).join("")}</div>
        <div class="ncc-seg" style="padding: 3px; margin-top: 8px" role="group" aria-label="Turn or flip the drawing">
          <button type="button" data-orient="turn" title="Turn the drawing a quarter turn counter-clockwise (swaps X and Y)">${a.orient.turn?`Turned ${a.orient.turn*90}\xB0`:"Turn 90\xB0"}</button>
          <button type="button" class="${a.orient.fx?"sel":""}" data-orient="fx" title="Mirror the drawing left to right (X)">Flip X</button>
          <button type="button" class="${a.orient.fy?"sel":""}" data-orient="fy" title="Mirror the drawing front to back (Y)">Flip Y</button>
        </div>
        <div class="ncc-row-sub">${ut===100?"As drawn":`Scaled to ${ut}%`}${a.info?.units?` \xB7 the file says ${ie(a.info.units)}`:""}.${ut!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${ct&&ut===100&&Math.max(G.w,G.h)<50?`<div class="ncc-hint">${We.info}<span>Only ${g(Math.max(G.w,G.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${a.info?.notes?`<div class="ncc-hint">${We.info}<span>${ie(a.info.notes)}</span></div>`:""}
      </div>`}function tn(){let O=a.slow?`<div class="ncc-hint">${We.info}<span>${ie(a.slow)}</span></div>`:"";return a.plan?O+a.plan.warnings.map(G=>`<div class="ncc-hint ${G.kind==="notool"?"bad":""}">${G.kind==="notool"?We.warn:We.info}<span>${ie(G.text)}</span></div>`).join(""):O}let Pe=null;function Ge(){let O=a.job,G=a.plan?.stock||Ic(a.a,O),ct=Object.entries(us).map(([Q,ft])=>`<button class="ncc-pick ncc-mat ${O.material===Q?"sel":""}" type="button" data-material="${Q}"><span class="ncc-mat-swatch" style="background: ${Rr[Q]}"></span>${ie(ft.name)}<small>${ie(ft.note)}</small></button>`).join(""),ut=(Q,ft,Ht)=>`<div class="ncc-field"><label for="ncc-${Q}">${ft}</label><input id="ncc-${Q}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-stock="${Q}" value="${y(Ht)}" ${O.stock.fit&&Q!=="thickness"?"disabled":""}></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${ct}</div></div>
        <div class="ncc-card">
          ${ot("fit","Size the stock to the drawing",`Adds ${p(O.stock.margin)} on every side`,O.stock.fit)}
          <div class="ncc-fields">${ut("width",`Width X (${a.units})`,G.width)}${ut("depth",`Depth Y (${a.units})`,G.depth)}${ut("thickness",`Thickness Z (${a.units})`,G.thickness)}</div>
        </div>
        <div class="ncc-card">
          ${ot("tabs","Leave tabs to hold the part",O.tabs.enabled?`${g(Se().height)} \xD7 ${p(Se().length)}, so the part stays put until you cut it free`:"The part comes loose at the end",O.tabs.enabled)}
          ${O.tabs.enabled?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Number of tabs</span><input class="ncc-input ncc-mono" type="text" inputmode="numeric" autocomplete="off" data-tabcount aria-label="Number of tabs" value="${O.tabs.count}"></div>
          ${R("height","Tab thickness","Thinner tabs","Thicker tabs")}
          ${R("length","Tab length","Shorter tabs","Longer tabs")}`:""}
        </div>
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${lt(G)}
          <div style="font-size: 14px">X Y zero: <strong>${ie(Je(O.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${O.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${O.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let ot=(O,G,ct,ut)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${ie(G)}</div><div class="ncc-row-sub">${ie(ct)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${ut}" aria-label="${ie(G)}" data-toggle="${O}"></button></div>`;function Je(O){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[O]}let Se=()=>({...li(a.job.material),...Object.fromEntries(["height","length"].filter(O=>a.job.tabs[O]!=null).map(O=>[O,a.job.tabs[O]]))}),W=()=>a.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function R(O,G,ct,ut){let Q=Se()[O];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${G}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${O}" aria-label="${G} (${a.units})" value="${y(Q)}"></div>`}function lt(O){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${g(O.width)} \xD7 ${g(O.depth)} \xD7 ${p(O.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let ht=null;function mt(){let O=a.plan?.stock||Ic(a.a,a.job),G=nm.map(Q=>({key:Q,...Du(O,{xy:Q,z:"top"})})),ct=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",ut=`${a.part?.positions?.length}|${O.width}|${O.depth}|${O.thickness}`;f.keepCamera=ht===ut,f.showZero({stock:O,part:a.part,points:G,selected:a.job.zero.xy,zFace:a.job.zero.z,color:Rr[a.job.material],accent:ct}),ht=ut,Pe=null,se=null,f.onPick=null,f.onMarker=Q=>{Q!==a.job.zero.xy&&(a.job.zero.xy=Q,Ie())},f.onAxis=null}function At(){let O=a.plan;if(!O)return k("Planning\u2026","position: static; flex: 1");let G=O.ops.map(P=>{let V=Mt(P);return`<div class="ncc-op ${P.enabled?"":"off"} ${a.focusOp===P.id?"focus":""}" data-focus="${P.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${kn[P.kind]} 16%, transparent); color: ${kn[P.kind]}">${We[P.kind]||We.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${ie(P.label)}</div><div class="ncc-op-sub ncc-mono">${ie(P.detail)}</div></div>
        <select class="ncc-select" data-tool="${P.id}" aria-label="Tool for ${ie(P.label)}">${V.map(et=>`<option value="${et.id}" ${et.id===P.tool.id?"selected":""}>T${fs(et,a.numbering)} \xB7 ${ie(et.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${P.enabled}" aria-label="${ie(P.label)}" data-op="${P.id}"></button>
      </div>`}).join(""),ct=Rc(O),ut=new Map;for(let P of O.ops)P.enabled&&P.kind!=="face"&&ut.set(P.tool.id,(ut.get(P.tool.id)||0)+1);let Q=[...ut].sort((P,V)=>V[1]-P[1])[0]?.[0],ft=O.ops.find(P=>P.enabled&&P.tool.id===Q)||O.ops.find(P=>P.enabled),Ht=ft?.feeds,ce=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(Vn).map(([P,V])=>`<button type="button" class="${a.job.finish===P?"sel":""}" data-finish="${P}">${V.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${p(.2,a.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[a.job.finish]}</div>
            ${Ht?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${ie(ft.tool.name)}<br>${ie(us[a.job.material].name)}${Ht.rpm>0?` \xB7 ${Ht.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${a.units==="in"?`${g(Ht.feed,1)} in/min`:`${Ht.feed.toLocaleString()} mm/min`} \xB7 ${p(Ht.stepdown,a.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${ct.map(P=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${fs(P,a.numbering)}</span> ${ie(P.name)}</span><span class="ncc-slot ${d(P)?"":"hand"}">${d(P)?`Slot ${P.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${ct.some(P=>!P.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-ops">${G}</div>${xt()}${tn(!1)}<div class="ncc-plan-pair-in">${ce}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${ce}</div>
      </div>`}function Nt(){let G=(a.plan?.ops||[]).filter(ct=>ct.enabled&&ct.kind!=="face").flatMap(ct=>{let ut=a.focusOp&&a.focusOp!==ct.id;return ct.kind==="chamfer"?ct.show.map(ft=>({loops:ft.loops,z:ft.z+.05,color:kn.chamfer,opacity:ut?.2:1,top:ft.z})):{loops:ct.region||(ct.lines||[]).map(ft=>ft.pts)||[],z:ct.kind==="cutout"?ct.zTop+.05:Math.max(ct.zBottom,0)+.05,color:kn[ct.kind],dashed:ct.kind==="cutout",opacity:ut?.2:1,top:ct.zTop}});f.keepCamera=Pe===a.part?.positions,f.showPart(a.part,G),Pe=a.part?.positions,se=null,ht=null,f.onFrame=null,f.onMarker=null,f.onPick=null}function xt(){let O=a.job.chamfer,G=O?.size>0,ct=G?O.size:kc.size,ut=O?.edges||"all",Q=G?a.plan.ops.some(ft=>ft.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${ie(Q)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${G}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${G?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${a.units})" value="${y(ct)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([ft,Ht])=>`<button type="button" class="${ut===ft?"sel":""}" data-chamfer-edges="${ft}">${Ht}</button>`).join("")}</div>`:""}
      </div>`}function Mt(O){let G=O.kind==="drill"?["drill"]:O.kind==="face"?["surfacing","flat"]:O.kind==="finish3d"?["ball","flat"]:O.kind==="chamfer"||O.kind==="vcarve"?["vbit","chamfer"]:O.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(O.kind)?["flat","pen","drag knife"]:["flat"],ct=a.tools.filter(ut=>G.includes(ut.kind)&&(O.angle==null||Math.abs(ut.angle/2-O.angle)<=1.5)).sort((ut,Q)=>Q.diameter-ut.diameter);return ct.some(ut=>ut.id===O.tool.id)?ct:[O.tool,...ct]}function Ot(){let O=a.result,G=O?.plan,ct=G?Rc(G):[],ut=G?G.ops.filter(Q=>Q.enabled).reduce((Q,ft,Ht,ce)=>Q+(Ht>0&&ce[Ht-1].tool.id!==ft.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${Zt()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${G?Math.max(1,Math.round(O.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${ct.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${G?ut:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        ${G?`<div class="ncc-card"><div class="ncc-label">Stock and zero</div>
          <div class="ncc-row-sub" style="margin: 0">Stock <span class="ncc-mono">${p(G.stock.width)} \xD7 ${p(G.stock.depth)} \xD7 ${p(G.stock.thickness)}</span> (X \xD7 Y \xD7 Z)</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">X Y zero: ${ie(Je(a.job.zero.xy))} of the stock</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">Z zero: ${a.job.zero.z==="bed"?"on the bed":"on top of the stock"}</div>
        </div>`:""}
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${Ut()}</div>
        ${a.slow?`<div class="ncc-hint">${We.info}<span>${ie(a.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${ie(Gt())}${O?` \xB7 ${(O.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A ncCut2D"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${a.saveToFm?"Load into ncSender also saves it in ncCut2D.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!a.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
        </div>
      </div>`}let Gt=()=>`${(a.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")}.nc`;function Ut(){let O=a.simChecks;return O?O.items.map(G=>`<div class="ncc-check"><span class="ncc-ck ${G.state}">${G.state==="bad"?We.cross:G.state==="info"?"!":We.check}</span><span>${ie(G.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${a.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let q={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function Zt(){if(!a.result)return"";let G=a.result.plan.ops.filter(Q=>Q.enabled&&Q.track),ct=q.total||1,ut=G[Math.max(0,q.opIndexAt?.(q.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${q.playing?"Pause":"Play"}">${q.playing?We.pause:We.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(ct)}" aria-valuenow="${Math.round(q.t)}">
          ${G.map(Q=>`<i style="width: ${(Q.seconds||0)/ct*100}%; background: ${kn[Q.kind]}"></i>`).join("")}
          <b style="width: ${q.t/ct*100}%"></b><em style="left: ${q.t/ct*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${Ni(G,ut)}</span><span class="ncc-mono" data-pb="clock">${zc(q.t)} / ${zc(ct)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([Q,ft])=>`<button type="button" style="padding: 6px 8px" class="${q.speed===Q?"sel":""}" data-speed="${Q}">${ft}</button>`).join("")}</div>`}function te(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${f.paths?.visible!==!1&&a.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${a.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let se=null;function rt(){if(se===a.result){Rt();return}se=a.result,Pe=null,ht=null,f.onMarker=null,f.onPick=null;let O=a.result.plan,G=O.ops.filter(V=>V.enabled&&V.track),ct=Ri.cellFor(O.stock,U()?380*380:520*520),ut=O.ops.find(V=>V.enabled!==!1&&V.kind==="chamfer");ut&&ut.size>0&&(ct=Math.min(ct,Math.max(ut.size/(U()?6:10),Math.max(O.stock.width,O.stock.depth)/(U()?900:1400)))),q.ops=G,q.hm=pm(new Ri(O.stock,ct)),q.colors=O.ops.map(V=>{let et=new ae(V.tool.kind==="pen"?"#1d3fae":V.tool.kind==="drag knife"?"#1a1410":kn[V.kind]);return(V.tool.kind==="pen"||V.tool.kind==="drag knife")&&(et.ink=!0),et}),q.stamps=O.ops.map(V=>Ou(V.tool,ct));let Q=0;for(let V of G)Q+=V.track.length/4;q.moves=new Float32Array(Q*4),q.opOf=new Uint16Array(Q),q.cum=new Float64Array(Q);let ft=0,Ht=0,ce=null,P=a.maxRapid||5e3;for(let V of G){let et=O.ops.indexOf(V);for(let K=0;K<V.track.length;K+=4,ft++){if(q.moves.set(V.track.subarray(K,K+4),ft*4),q.opOf[ft]=et,ce){let st=Math.hypot(V.track[K]-ce[0],V.track[K+1]-ce[1],V.track[K+2]-ce[2]);Ht+=st/(V.track[K+3]>0?V.track[K+3]:P)*60}ce=[V.track[K],V.track[K+1],V.track[K+2]],q.cum[ft]=Ht}}q.total=Ht,q.opIndexAt=V=>{let et=Math.min(Q-1,_t(q.cum,V));return G.indexOf(O.ops[q.opOf[et]])},q.t=0,q.i=1,q.cursor=null,q.toolOp=-1,q.snaps=[],q.goal=null,q.cutT=0,f.showStock(q.hm,Rr[O.job.material]||Rr.mdf,a.part);{let V=q.hm,et=[V.x0,V.y0,V.bottom],K=[V.x0+(V.nx-1)*V.cell,V.y0+(V.ny-1)*V.cell,V.top];for(let st of G){let wt=st.tool.diameter/2;for(let Et=0;Et<st.track.length;Et+=4)st.track[Et+3]!==0&&(et[0]=Math.min(et[0],st.track[Et]-wt),K[0]=Math.max(K[0],st.track[Et]+wt),et[1]=Math.min(et[1],st.track[Et+1]-wt),K[1]=Math.max(K[1],st.track[Et+1]+wt))}f.frame(et,K)}f.showPaths(G),a.showPaths=a.showPaths??!1,Rt(),St(0),q.speed=[1,5,25].includes(o.playSpeed)?o.playSpeed:5,q.rate=Math.max(1,q.total/600/5),f.onFrame=En,Os(O),q.playing=!1,Yn()}function Rt(){f.paths&&(f.paths.visible=!!a.showPaths),f.partGhost&&(f.partGhost.visible=!!a.showPart)}function _t(O,G){let ct=0,ut=O.length;for(;ct<ut;){let Q=ct+ut>>1;O[Q]<G?ct=Q+1:ut=Q}return ct}let Pt=O=>({x:q.moves[O*4],y:q.moves[O*4+1],z:q.moves[O*4+2],r:q.moves[O*4+3]===0});function kt(O,G=1/0){let ct=q.hm,ut=q.cum.length,Q=1/0,ft=-1,Ht=(P,V,et)=>{let K=a.result.plan.ops[et].tool.diameter/2/ct.cell+3,st=Math.floor((Math.min(P.y,V.y)-ct.y0)/ct.cell-K),wt=Math.ceil((Math.max(P.y,V.y)-ct.y0)/ct.cell+K);Q=Math.min(Q,Math.max(0,st)),ft=Math.max(ft,Math.min(ct.ny-1,wt))},ce=0;for(;q.i<ut&&q.cum[q.i]<=O;){if((++ce&31)===0&&performance.now()>G)return q.cutT=q.cum[q.i-1],[Q,ft,!1];!q.cursor&&(q.opOf[q.i]!==q.opOf[q.i-1]||Math.floor(q.cum[q.i]/q.total*10)>Math.floor(q.cum[q.i-1]/q.total*10))&&Lr();let P=q.cursor||Pt(q.i-1),V=Pt(q.i),et=q.opOf[q.i];V.r||(Fu(ct,a.result.plan.ops[et].tool,P,V,et),Ht(P,V,et)),q.cursor=null,q.i++}if(q.i<ut&&O>q.cum[q.i-1]){let P=q.cursor||Pt(q.i-1),V=Pt(q.i),et=q.opOf[q.i],K=q.cum[q.i-1],st=(O-K)/(q.cum[q.i]-K||1),wt=Pt(q.i-1),Et={x:wt.x+(V.x-wt.x)*st,y:wt.y+(V.y-wt.y)*st,z:wt.z+(V.z-wt.z)*st};V.r||(Fu(ct,a.result.plan.ops[et].tool,P,Et,et),Ht(P,Et,et)),q.cursor=Et}return q.cutT=O,[Q,ft,!0]}function St(O){let G=q.cum.length;if(!G)return;let ct=Math.min(G-1,_t(q.cum,O)),ut=q.opOf[ct];if(ut!==q.toolOp){let P=a.result.plan.ops[ut];f.setTool(P.tool,P.zTop-P.zBottom),q.toolOp=ut}let Q=Pt(Math.max(0,ct-1)),ft=Pt(ct),Ht=ct>0?q.cum[ct-1]:0,ce=ct>0?Math.max(0,Math.min(1,(O-Ht)/(q.cum[ct]-Ht||1))):1;f.moveTool(Q.x+(ft.x-Q.x)*ce,Q.y+(ft.y-Q.y)*ce,Q.z+(ft.z-Q.z)*ce)}let Yt=0,Xt=0,Ce=0,me=[1/0,-1],dn={drag:12,catchUp:250};function En(O){let G=Yt?Math.min(.1,(O-Yt)/1e3):0;if(Yt=O,!q.cum||(q.playing&&(q.t=Math.min(q.total,q.t+G*q.speed*q.rate),q.goal=q.t),q.goal==null))return;let[ct,ut,Q]=kt(q.goal,performance.now()+(q.dragging||q.playing?dn.drag:dn.catchUp));me[0]=Math.min(me[0],ct),me[1]=Math.max(me[1],ut),(Q||q.playing||O-Ce>250)&&(f.refreshStock(me[0],me[1],q.colors),me[0]=1/0,me[1]=-1,Ce=O),Q&&(q.goal=null),q.playing&&(St(q.t),q.t>=q.total?(q.playing=!1,Yn()):O-Xt>200&&(Xt=O,Yn()))}let Ds=["h","op","sx","sy","wx","wy","gap","deep"];function Lr(){q.snaps.some(O=>O.i===q.i)||q.snaps.push({i:q.i,data:Ds.map(O=>q.hm[O].slice())})}function Li(O){if(O=Math.max(0,Math.min(q.total,O)),O<(q.cutT??0)){let G=q.snaps.filter(ct=>q.cum[ct.i-1]<=O).sort((ct,ut)=>ut.i-ct.i)[0];G?(Ds.forEach((ct,ut)=>q.hm[ct].set(G.data[ut])),q.i=G.i):(q.hm.h.fill(q.hm.top),q.hm.op.fill(0),q.hm.sx.fill(0),q.hm.sy.fill(0),q.hm.wx.fill(0),q.hm.wy.fill(0),q.hm.gap.fill(1/0),q.hm.deep.fill(-1/0),q.i=1),q.cursor=null,q.cutT=q.i>1?q.cum[q.i-1]:0,f.refreshStock(0,q.hm.ny-1,q.colors)}q.goal=O,q.t=O,St(O),Yn()}let Ni=(O,G)=>G?`Step ${O.indexOf(G)+1} of ${O.length} \xB7 ${ie(G.label)} \xB7 T${fs(G.tool,a.numbering)}`:"";function Yn(){let O=n.querySelector("[data-playbar]");if(!O)return;if(O._result!==a.result||O._total!==q.total||!O.querySelector("[data-scrub]")){O.innerHTML=Zt(),O._result=a.result,O._total=q.total;return}let G=a.result.plan.ops.filter(V=>V.enabled&&V.track),ct=q.total||1,ut=`${q.t/ct*100}%`,Q=G[Math.max(0,q.opIndexAt?.(q.t)??0)],ft=O.querySelector("[data-scrub]");ft.querySelector("b").style.width=ut,ft.querySelector("em").style.left=ut,ft.setAttribute("aria-valuenow",String(Math.round(q.t)));let Ht=(V,et)=>{V&&V.innerHTML!==et&&(V.innerHTML=et)};Ht(O.querySelector('[data-pb="step"]'),Ni(G,Q)),Ht(O.querySelector('[data-pb="clock"]'),`${zc(q.t)} / ${zc(ct)}`);let ce=O.querySelector('[data-act="play"]'),P=q.playing?"Pause":"Play";ce.getAttribute("aria-label")!==P&&(ce.setAttribute("aria-label",P),ce.innerHTML=q.playing?We.pause:We.play);for(let V of O.querySelectorAll("[data-speed]"))V.classList.toggle("sel",+V.dataset.speed===q.speed)}function Os(O){setTimeout(()=>{if(a.result?.plan!==O)return;let G=a.result?.collisions||[],ct=[];if(ct.push(G.length?{state:"bad",text:`${G.length} fast move${G.length>1?"s go":" goes"} into the material (${[...new Set(G.map(ft=>O.ops.find(Ht=>Ht.id===ft.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),a.travel){let ft=O.stock.width<=a.travel.x&&O.stock.depth<=a.travel.y;ct.push(ft?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${g(a.travel.x)} \xD7 ${p(a.travel.y)}).`})}let ut=Rc(O);ct.push(ut.every(ft=>ft.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),O.ops.find(ft=>ft.kind==="cutout"&&ft.enabled)&&ct.push({state:"ok",text:`The cut-out goes ${p(O.job.throughDepth,a.units==="in"?3:1)} into the spoilboard${O.job.tabs.enabled?`, with ${O.job.tabs.count} tabs`:""}`}),O.warnings.some(ft=>ft.kind==="undercut")&&ct.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),a.simChecks={ok:!ct.some(ft=>ft.state==="bad"),items:ct},yt()},50)}let Fs=O=>{if(!(O<1||O>4||O>a.maxStep+1)){if(O===4&&a.step!==4){q.playing=!1,a.step=4,a.maxStep=4,yt(),w(!0);return}a.step=O,a.maxStep=Math.max(a.maxStep,O),O!==4&&(q.playing=!1),yt()}},Ie=()=>{a.maxStep=Math.min(a.maxStep,Math.max(a.step,3)),a.result=null,w(!1)};n.addEventListener("click",O=>{let G=O.target.closest("[data-shape]");if(G||O.target.closest("[data-drawing]")){let ft=G?+G.dataset.shape:null;return ft===null?a.sel=new Set:O.shiftKey||O.metaKey||O.ctrlKey?a.sel.has(ft)?a.sel.delete(ft):a.sel.add(ft):a.sel=a.sel.size===1&&a.sel.has(ft)?new Set:new Set([ft]),yt()}let ct=O.target.closest("[data-focus]");if(ct&&!O.target.closest("button, select")){a.focusOp=a.focusOp===ct.dataset.focus?null:ct.dataset.focus,yt();return}let ut=O.target.closest("button, [data-scrub]");if(!ut||ut.disabled)return;let Q=ut.dataset;if(Q.go)return Fs(+Q.go);if(Q.stockT!==void 0)return a.stockT>0&&(a.job.stock.thickness=a.stockT),Ie();if(Q.material)return a.job.material=Q.material,Object.assign(a.job.tabs,li(Q.material)),Ie();if(Q.zero)return a.job.zero.xy=Q.zero,Ie();if(Q.z)return a.job.zero.z=Q.z,l({zeroZ:Q.z}),Ie();if(Q.finish)return a.job.finish=Q.finish,Ie();if(Q.toggle==="fit"){let ft=a.plan?.stock;return a.job.stock.fit=!a.job.stock.fit,!a.job.stock.fit&&ft&&Object.assign(a.job.stock,{width:ft.width,depth:ft.depth,thickness:ft.thickness}),Ie()}if(Q.orient){let ft=a.orient;return Q.orient==="turn"?ft.turn=(ft.turn+1)%4:ft[Q.orient]=!ft[Q.orient],A(a.scale)}if(Q.scale==="reset")return A(1);if(Q.scale==="inch")return A(ds.INCH);if(Q.act==="unselect")return a.sel=new Set,yt();if(Q.act==="group-reset"){let ft=a.groups.find(Ht=>Ht.key===Q.group);if(ft)for(let Ht of ft.idx)delete a.job.shapes[Ht];return Ie()}if(Q.act==="sel-reset"){for(let ft of a.sel)delete a.job.shapes[ft];return Ie()}if(Q.toggle==="tabs")return a.job.tabs.enabled=!a.job.tabs.enabled,Ie();if(Q.toggle==="savefm")return a.saveToFm=!a.saveToFm,yt(),l({saveToFileManager:a.saveToFm}).then(ft=>ft||as("Couldn\u2019t remember Save to File Manager for next time."));if(Q.toggle==="chamfer"){let ft=a.job.chamfer||{};return a.job.chamfer=ft.size>0?{...ft,last:ft.size,size:0}:{edges:"all",...ft,size:ft.last||kc.size},Ie()}if(Q.chamferEdges)return a.job.chamfer.edges=Q.chamferEdges,Ie();if(Q.op)return a.job.disabled[Q.op]=!a.job.disabled[Q.op],Ie();if(Q.speed)return q.speed=+Q.speed,l({playSpeed:q.speed}),Yn();if(Q.act==="play")return q.t>=q.total&&Li(0),q.playing=!q.playing,Yt=0,Yn();if(Q.act==="paths"){a.showPaths=!a.showPaths,Rt(),ut.classList.toggle("on",a.showPaths);return}if(Q.act==="ghost"){a.showPart=!a.showPart,Rt(),ut.classList.toggle("on",a.showPart);return}if(Q.act==="close")return ls();if(Q.recentOpen)return tt(Q.recentOpen);if(Q.forget)return Vu(Q.forget,a.recent).then(ft=>{a.recent=ft,yt()});if(Q.act==="load")return ri(ut)}),n.addEventListener("pointerdown",O=>{if(!O.target.closest("[data-scrub]")||!q.cum)return;let ct=q.playing;q.playing=!1,q.dragging=!0;let ut=ce=>{let P=n.querySelector("[data-scrub]").getBoundingClientRect();P.width>0&&Li((ce-P.left)/P.width*q.total)};ut(O.clientX);let Q=null,ft=ce=>{Q===null&&requestAnimationFrame(()=>{let P=Q;Q=null,ut(P)}),Q=ce.clientX},Ht=()=>{q.dragging=!1,window.removeEventListener("pointermove",ft),window.removeEventListener("pointerup",Ht),q.playing=ct&&q.t<q.total,Yt=0,Yn()};window.addEventListener("pointermove",ft),window.addEventListener("pointerup",Ht)}),n.addEventListener("change",O=>{let G=O.target;if(G.matches("input[data-unit]")){if(G.dataset.done===G.value)return;G.dataset.done=G.defaultValue=G.value}if(G.matches("[data-file]"))return S(G.files[0]);if(G.matches("[data-recent]"))return G.value&&tt(G.value);if(G.dataset.tabcount!==void 0){let ut=Math.round(parseFloat(G.value.replace(",",".")));return Number.isFinite(ut)?(a.job.tabs.count=Math.max(1,Math.min(12,ut)),c("count"),Ie()):yt()}if(G.dataset.tabsize){let ut=b(G),Q=W();return ut?(a.job.tabs[G.dataset.tabsize]=Math.max(Q.min,Math.min(Q.max,Math.round(ut/Q.grid)*Q.grid)),c(G.dataset.tabsize),Ie()):yt()}if(G.dataset.chamfersize!==void 0){let ut=b(G),Q=a.job.chamfer;return ut?(Q.size=Math.max(kc.min,Math.min(kc.max,ut)),Q.last=Q.size,Ie()):yt()}if(G.dataset.tool)return a.job.toolOverride[G.dataset.tool]=+G.value||G.value,Ie();if(G.dataset.size){let ut=+G.dataset.size,Q=b(G);if(!(Q&&a.a?.size[ut]>0))return yt();let ft=Q/a.a.size[ut];return Math.abs(ft-1)<1e-9?yt():A(a.scale*ft)}if(G.matches("[data-thick]")){let ut=b(G);return ut&&(a.job.stock.thickness=ut),Ie()}let ct=G.dataset.cut??G.dataset.through??G.dataset.depth;if(ct!==void 0){let ut=ct==="sel"?[...a.sel].map(Q=>a.job.shapes[Q]||={}):[a.job.groups[ct]||={}];if(ct==="sel"){let Q=Ls(a.groups);[...a.sel].forEach((ft,Ht)=>{let ce=Ii(a.a,{...a.job,shapes:{}},ft,Q);ut[Ht].cut===void 0&&Object.assign(ut[Ht],{cut:ce.cut,depth:ce.depth})})}else{let Q=a.groups.find(Ht=>Ht.key===ct),ft=Ii(a.a,{...a.job,groups:{},shapes:{}},Q.idx[0],null);ut[0].cut===void 0&&Object.assign(ut[0],{cut:ft.cut,depth:ft.depth})}for(let Q of ut)if(G.dataset.cut!==void 0)Q.cut=G.value,Q.depth=G.value==="pocket"||G.value==="online"||G.value==="vcarve"?Q.depth??a.job.depths[G.value]:G.value==="off"?Q.depth:null;else if(G.dataset.through!==void 0)Q.depth=G.checked?null:Math.max(.1,Math.min(a.job.depths[Q.cut]||a.job.depths.pocket,(a.job.stock.thickness||6)-.5));else{let ft=b(G);ft&&(Q.depth=ft)}return Ie()}if(G.dataset.stock){let ut=b(G);return ut&&(a.job.stock[G.dataset.stock]=ut),Ie()}}),zm(n,{imperial:m});let Di=O=>{O?.isConnected&&O.matches("input[data-unit]")&&O.value!==O.defaultValue&&O.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",O=>Di(O.target)),n.addEventListener("keydown",O=>{O.key==="Enter"&&Di(O.target)}),n.addEventListener("dragover",O=>{let G=O.target.closest("[data-drop]");G&&(O.preventDefault(),G.classList.add("over"))}),n.addEventListener("dragleave",O=>{let G=O.target.closest("[data-drop]");G&&G.classList.remove("over")}),n.addEventListener("drop",O=>{O.target.closest("[data-drop]")&&(O.preventDefault(),S(O.dataTransfer.files[0]))});function as(O){a.toast=O,yt(),setTimeout(()=>{a.toast===O&&(a.toast="",yt())},2600)}async function ri(O){O.disabled=!0;let G=!!a.saveToFm,ct=G?xi(Gt()).catch(ut=>ut):null;try{let ut=await i.post("/api/gcode-files/load-temp",{filename:Gt(),content:a.result.gcode});if(!ut.ok)throw new Error(`ncSender said ${ut.status}`);if(G)try{let Q=await ct;if(Q instanceof Error)throw Q;let ft=await i.post("/api/gcode-files/file/save",{path:Q,content:a.result.gcode});if(!ft.ok)throw new Error(`save failed (${ft.status})`)}catch(Q){alert(`The program was loaded, but saving it to File Manager failed: ${Q.message}`)}ls()}catch(ut){O.disabled=!1,as(`Couldn\u2019t load the program: ${ut.message}`)}}async function xi(O){let G=O.replace(/\.nc$/,""),ct=new Set,ut=Q=>{for(let ft of Q||[])ft.type==="folder"?ut(ft.children):ct.add(ft.path)};ut((await i.get("/api/gcode-files"))?.tree);for(let Q=1;Q<1e3;Q++){let ft=`ncCut2D/${Q<2?O:`${G} (${Q}).nc`}`;if(!ct.has(ft))return ft}throw new Error("too many saved copies")}function ls(){q.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}yt(),window.__nccut2d={S:a,PLAY:q,viewer:f,seek:O=>Li(O)}}var kc,YM,ie,zc,Ke,We,Xm=le(()=>{sa();Lc();wm();Pm();Nm();Fm();Hm();kc={size:1,min:.5,max:6,step:.5},YM=["Drawing","Stock & Zero","Operations","Preview & Load"],ie=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),zc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ke=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,We={close:Ke('<path d="M6 6l12 12M18 6L6 18"/>'),next:Ke('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:Ke('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:Ke('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:Ke('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:Ke('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:Ke('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:Ke('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:Ke('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:Ke('<path d="M3 9h18M3 15h18"/>'),pocket:Ke('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:Ke('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:Ke('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:Ke('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:Ke('<path d="M3 18h6v-6h6V6h6"/>'),cutout:Ke('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:Ke('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:Ke('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:Ke('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Lc();function Uu(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=Cc(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:o,gcodeOptions:c,timing:l}){if(!n)throw new Error("No drawing open.");let a=om(n,e,i,s),f=Cu(a);o&&Kp(a);let d=o?cm(a,l):0,g=o?lm(a,c):"",p=o?mm(a,Ri.cellFor(a.stock,300*300)).collisions.map(m=>({op:m.op,at:m.at})):[];for(let m of a.ops){if(!m.moves)continue;let y=new Float32Array(m.moves.length*4);m.moves.forEach((b,v)=>{y[v*4]=b.x,y[v*4+1]=b.y,y[v*4+2]=b.z,y[v*4+3]=b.r?0:b.f}),m.track=y,delete m.moves}return{plan:a,gcode:g,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var Wm="0.1.9-mxhjyoi3";if(typeof document>"u"){let n=Uu();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcCut2D=window.NcCut2D||{};n.build!==Wm&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=Wm,n.mount=async(i,s)=>{let{mountApp:o}=await Promise.resolve().then(()=>(Xm(),Gm));try{o(i,s,await t(s))}catch(c){i.textContent=`ncCut2D could not start: ${c.message||c}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let c=0,l=new Map;s.onmessage=({data:d})=>{let g=l.get(d.id);g&&(l.delete(d.id),d.ok?g.resolve(d.result):g.reject(new Error(d.error)))};let a=(d,g={},p=[])=>new Promise((m,y)=>{let b=++c;l.set(b,{resolve:m,reject:y}),s.postMessage({...g,id:b,type:d},p)});if(await Promise.race([a("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return a.worker=s,a;s.terminate()}let o=Uu();return await o({type:"init"}),(c,l={})=>o({...l,type:c})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
