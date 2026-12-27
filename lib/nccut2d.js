(()=>{var Jm=Object.create;var zc=Object.defineProperty;var jm=Object.getOwnPropertyDescriptor;var Km=Object.getOwnPropertyNames;var Qm=Object.getPrototypeOf,t0=Object.prototype.hasOwnProperty;var ce=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Xu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Wu=(n,t)=>{for(var e in t)zc(n,e,{get:t[e],enumerable:!0})},e0=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Km(t))!t0.call(n,s)&&s!==e&&zc(n,s,{get:()=>t[s],enumerable:!(i=jm(t,s))||i.enumerable});return n};var Yu=(n,t,e)=>(e=n!=null?Jm(Qm(n)):{},e0(t||!n||!n.__esModule?zc(e,"default",{value:n,enumerable:!0}):e,n));function la(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function Bs(n,t,e,i,s,o=!0){let c=s-i;o&&c<=0&&(c+=Math.PI*2),!o&&c>=0&&(c-=Math.PI*2);let l=la(e,c);return Array.from({length:l+1},(a,f)=>{let d=i+c*f/l;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function ha(n,t,e,i,s,o=0,c=Math.PI*2){let l=Math.hypot(e,i),a=Math.atan2(i,e),f=l*s,d=c-o;d<=0&&(d+=Math.PI*2);let g=la(l,d),p=Math.cos(a),x=Math.sin(a);return Array.from({length:g+1},(y,b)=>{let v=o+d*b/g,_=l*Math.cos(v),A=f*Math.sin(v);return[n+_*p-A*x,t+_*x+A*p]})}function Di(n,t,e,i,s=[n],o=.01,c=0){let l=$u(t,n,i),a=$u(e,n,i);if(c>16||Math.max(l,a)<=o)return s.push(i),s;let f=(v,_)=>[(v[0]+_[0])/2,(v[1]+_[1])/2],d=f(n,t),g=f(t,e),p=f(e,i),x=f(d,g),y=f(g,p),b=f(x,y);return Di(n,d,x,b,s,o,c+1),Di(b,y,p,i,s,o,c+1),s}function $u(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],o=Math.hypot(i,s);return o<1e-12?yi(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/o}function qu(n,t,e,i,s,o,c){if(!t||!e||n[0]===c[0]&&n[1]===c[1])return[n,c];t=Math.abs(t),e=Math.abs(e);let l=i*Math.PI/180,a=Math.cos(l),f=Math.sin(l),d=(n[0]-c[0])/2,g=(n[1]-c[1])/2,p=a*d+f*g,x=-f*d+a*g,y=p*p/(t*t)+x*x/(e*e);y>1&&(t*=Math.sqrt(y),e*=Math.sqrt(y));let b=t*t*e*e-t*t*x*x-e*e*p*p,v=Math.sqrt(Math.max(0,b/(t*t*x*x+e*e*p*p)));!!s==!!o&&(v=-v);let _=v*t*x/e,A=-v*e*p/t,P=a*_-f*A+(n[0]+c[0])/2,S=f*_+a*A+(n[1]+c[1])/2,L=(U,N,k,z)=>Math.atan2(U*z-N*k,U*k+N*z),E=L(1,0,(p-_)/t,(x-A)/e),C=L((p-_)/t,(x-A)/e,(-p-_)/t,(-x-A)/e);!o&&C>0&&(C-=Math.PI*2),o&&C<0&&(C+=Math.PI*2);let w=la(Math.max(t,e),C),D=[];for(let U=0;U<=w;U++){let N=E+C*U/w,k=t*Math.cos(N),z=e*Math.sin(N);D.push([a*k-f*z+P,f*k+a*z+S])}return D[0]=n,D[w]=c,D}function Hc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o.pts)c<t&&(t=c),l<e&&(e=l),c>i&&(i=c),l>s&&(s=l);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function cs(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||yi(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&yi(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function ju(n,t=.05){let e=[],i=[];for(let l of n){if(l.closed||l.pts.length<2){e.push(l);continue}if(yi(l.pts[0],l.pts[l.pts.length-1])<=t&&l.pts.length>2){e.push({...l,closed:!0,pts:cs(l.pts.slice(0,-1).concat([l.pts[0]]),!0)});continue}i.push({...l,pts:l.pts.slice()})}let s=0,o=new Map;for(let l of i){let a=l.color+"|"+(l.layer||"");o.has(a)||o.set(a,[]),o.get(a).push(l)}let c=[];for(let l of o.values()){let a=new Array(l.length).fill(!1);for(let f=0;f<l.length;f++){if(a[f])continue;a[f]=!0;let d=l[f],g=!0;for(;g;){g=!1;let p=d.pts[0],x=d.pts[d.pts.length-1];for(let y=0;y<l.length;y++){if(a[y])continue;let b=l[y].pts,v=b[0],_=b[b.length-1];if(yi(x,v)<=t)d.pts.push(...b.slice(1));else if(yi(x,_)<=t)d.pts.push(...b.slice(0,-1).reverse());else if(yi(p,_)<=t)d.pts.unshift(...b.slice(0,-1));else if(yi(p,v)<=t)d.pts.unshift(...b.slice(1).reverse());else continue;a[y]=!0,s++,g=!0;break}}d.pts.length>2&&yi(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),c.push(d)}}return{shapes:e.concat(c),joined:s}}var yi,ca,Vc,Zu,Oi,Dr,Ju,Or=ce(()=>{yi=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);ca=(n,t,e)=>{let i=Bs(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};Vc=(n,t,e,i)=>Di(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);Zu=[1,0,0,1,0,0],Oi=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Dr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];Ju=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Dr(t,i))}))});function Gc(n){let t=[];for(let x of String(n||"").matchAll(n0))t.push(x[1]||+x[2]);let e=[],i=0,s="",o=[0,0],c=[0,0],l=null,a=null,f="",d=()=>{let x=t[i++];if(typeof x!="number")throw new Error("bad path data");return x},g=()=>{let x=t[i];if(typeof x=="number"&&(x===0||x===1))return i++,x;if(typeof x=="number"){let y=String(x);return t.splice(i,1,+y[0],+y.slice(1)),i++,+y[0]}throw new Error("bad arc flag")},p=x=>{l&&l.length>1&&e.push({pts:l,closed:!1}),l=[x],c=x};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let x=s===s.toLowerCase(),y=s.toUpperCase(),b=(v,_)=>x?[o[0]+v,o[1]+_]:[v,_];switch(y){case"M":{let v=b(d(),d());p(v),o=v,s=x?"l":"L",a=null;break}case"L":{let v=b(d(),d());l.push(v),o=v,a=null;break}case"H":{let v=d(),_=[x?o[0]+v:v,o[1]];l.push(_),o=_,a=null;break}case"V":{let v=d(),_=[o[0],x?o[1]+v:v];l.push(_),o=_,a=null;break}case"C":{let v=b(d(),d()),_=b(d(),d()),A=b(d(),d());Di(o,v,_,A,l),a=_,o=A;break}case"S":{let v=a&&"CS".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d()),A=b(d(),d());Di(o,v,_,A,l),a=_,o=A;break}case"Q":{let v=b(d(),d()),_=b(d(),d());Vc(o,v,_,l),a=v,o=_;break}case"T":{let v=a&&"QT".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d());Vc(o,v,_,l),a=v,o=_;break}case"A":{let v=d(),_=d(),A=d(),P=g(),S=g(),L=b(d(),d());l.push(...qu(o,v,_,A,P,S,L).slice(1)),o=L,a=null;break}case"Z":{l&&l.length>1&&(l.push(c.slice()),e.push({pts:l,closed:!0})),l=[c],o=c,a=null;break}default:throw new Error(`unknown path command ${s}`)}f=y,y==="Z"&&(s="")}return l&&l.length>1&&e.push({pts:l,closed:!1}),e}var n0,Ku=ce(()=>{Or();n0=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function Qu(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?i0(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function i0(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Fr,tf=ce(()=>{Fr=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=Qu(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=Qu(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var ua,Xc=ce(()=>{ua=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function s0(n){return ua[n]}function oe(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function Te(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=s0(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var un=ce(()=>{Xc()});function r0(n,t){var e=[],i=!1,s=!1,o=4;for(let l=0;l<=o;l++){for(var c={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}c.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:c.y=t.value;break;case 30:case 31:case 32:case 33:c.z=t.value;break;default:return e}t=n.next()}e.push(c),i=!1,s=!1}return n.rewind(),e}var Ur,ef=ce(()=>{un();Ur=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=r0(t,e),e=t.lastReadGroup;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Br,nf=ce(()=>{un();Br=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=oe(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var kr,sf=ce(()=>{un();kr=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=oe(t);break;case 11:i.endPoint=oe(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var zr,rf=ce(()=>{un();zr=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=oe(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Vr,of=ce(()=>{un();Vr=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=oe(t);break;case 11:i.middleOfText=oe(t);break;case 12:i.insertionPoint=oe(t);break;case 13:i.linearOrAngularPoint1=oe(t);break;case 14:i.linearOrAngularPoint2=oe(t);break;case 15:i.diameterOrRadiusPoint=oe(t);break;case 16:i.arcPoint=oe(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Hr,af=ce(()=>{un();Hr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=oe(t);break;case 11:i.majorAxisEndPoint=oe(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Gr,lf=ce(()=>{un();Gr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=oe(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i}}});var Xr,cf=ce(()=>{un();Xr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(oe(t));break;case 11:i.vertices.push(oe(t));break;case 210:i.extrusionDirection=oe(t);break;case 100:break;default:Te(i,e,t);break}e=t.next()}return i}}});function o0(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,o=t.lastReadGroup;for(let c=0;c<n;c++){let l={};for(;!t.isEOF()&&!(o.code===0||s);){switch(o.code){case 10:if(i){s=!0;continue}l.x=o.value,i=!0;break;case 20:l.y=o.value;break;case 30:l.z=o.value;break;case 40:l.startWidth=o.value;break;case 41:l.endWidth=o.value;break;case 42:o.value!=0&&(l.bulge=o.value);break;default:return t.rewind(),i&&e.push(l),t.rewind(),e}o=t.next()}e.push(l),i=!1,s=!1}return t.rewind(),e}var Wr,hf=ce(()=>{un();Wr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=o0(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var Yr,uf=ce(()=>{un();Yr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=oe(t);break;case 11:i.directionVector=oe(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var $r,ff=ce(()=>{un();$r=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=oe(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=oe(t);break;case 100:break;default:Te(s,e,t);break}e=t.next()}return s}}});var qr,df=ce(()=>{un();qr=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});function a0(n,t){let e=new qr,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){l0(n,t);break}}return i}function l0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)Te(e,t,n),t=n.next();return e}var Zr,pf=ce(()=>{un();df();Zr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i.vertices=a0(t,e),i}}});var Jr,mf=ce(()=>{un();Jr=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=oe(t);break;case 11:i.points[1]=oe(t);break;case 12:i.points[2]=oe(t);break;case 13:i.points[3]=oe(t);break;case 210:i.extrusionDirection=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i}}});var jr,gf=ce(()=>{un();jr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(oe(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(oe(t));break;case 12:i.startTangent=oe(t);break;case 13:i.endTangent=oe(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=oe(t);break;default:Te(i,e,t);break}e=t.next()}return i}}});var Kr,xf=ce(()=>{un();Kr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=oe(t);break;case 11:i.endPoint=oe(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:Te(i,e,t);break}e=t.next()}return i}}});var vf=Xu((yf,fa)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof fa=="object"&&fa.exports?fa.exports=t():n.log=t()})(yf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},o=null;function c(y,b){var v=y[b];if(typeof v.bind=="function")return v.bind(y);try{return Function.prototype.bind.call(v,y)}catch{return function(){return Function.prototype.apply.apply(v,[y,arguments])}}}function l(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function a(y){return y==="debug"&&(y="log"),typeof console===t?!1:y==="trace"&&e?l:console[y]!==void 0?c(console,y):console.log!==void 0?c(console,"log"):n}function f(){for(var y=this.getLevel(),b=0;b<i.length;b++){var v=i[b];this[v]=b<y?n:this.methodFactory(v,y,this.name)}if(this.log=this.debug,typeof console===t&&y<this.levels.SILENT)return"No console available for logging"}function d(y){return function(){typeof console!==t&&(f.call(this),this[y].apply(this,arguments))}}function g(y,b,v){return a(y)||d.apply(this,arguments)}function p(y,b){var v=this,_,A,P,S="loglevel";typeof y=="string"?S+=":"+y:typeof y=="symbol"&&(S=void 0);function L(U){var N=(i[U]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=N;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+N+";"}catch{}}}function E(){var U;if(!(typeof window===t||!S)){try{U=window.localStorage[S]}catch{}if(typeof U===t)try{var N=window.document.cookie,k=encodeURIComponent(S),z=N.indexOf(k+"=");z!==-1&&(U=/^([^;]+)/.exec(N.slice(z+k.length+1))[1])}catch{}return v.levels[U]===void 0&&(U=void 0),U}}function C(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function w(U){var N=U;if(typeof N=="string"&&v.levels[N.toUpperCase()]!==void 0&&(N=v.levels[N.toUpperCase()]),typeof N=="number"&&N>=0&&N<=v.levels.SILENT)return N;throw new TypeError("log.setLevel() called with invalid level: "+U)}v.name=y,v.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},v.methodFactory=b||g,v.getLevel=function(){return P??A??_},v.setLevel=function(U,N){return P=w(U),N!==!1&&L(P),f.call(v)},v.setDefaultLevel=function(U){A=w(U),E()||v.setLevel(U,!1)},v.resetLevel=function(){P=null,C(),f.call(v)},v.enableAll=function(U){v.setLevel(v.levels.TRACE,U)},v.disableAll=function(U){v.setLevel(v.levels.SILENT,U)},v.rebuild=function(){if(o!==v&&(_=w(o.getLevel())),f.call(v),o===v)for(var U in s)s[U].rebuild()},_=w(o?o.getLevel():"WARN");var D=E();D!=null&&(P=w(D)),f.call(v)}o=new p,o.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var v=s[b];return v||(v=s[b]=new p(b,o.methodFactory)),v};var x=typeof window!==t?window.log:void 0;return o.noConflict=function(){return typeof window!==t&&window.log===o&&(window.log=x),o},o.getLoggers=function(){return s},o.default=o,o})});function c0(n){n.registerEntityHandler(Ur),n.registerEntityHandler(Br),n.registerEntityHandler(kr),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Wr),n.registerEntityHandler(Yr),n.registerEntityHandler($r),n.registerEntityHandler(Zr),n.registerEntityHandler(Jr),n.registerEntityHandler(jr),n.registerEntityHandler(Kr)}function ai(n,t,e){return n.code===t&&n.value===e}function hs(n){_e.default.debug("unhandled group "+_f(n))}function _f(n){return n.code+":"+n.value}function h0(n){return ua[n]}var _e,ks,Wc=ce(()=>{tf();Xc();ef();nf();sf();rf();of();af();lf();cf();hf();uf();ff();pf();mf();gf();xf();_e=Yu(vf());_e.default.setLevel("error");ks=class{constructor(){this._entityHandlers={},c0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,o)=>{t.on("data",c=>{e+=c}),t.on("end",()=>{try{s(i._parse(e))}catch(c){o(c)}}),t.on("error",c=>{o(c)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),o=new Fr(s);if(!o.hasNext())throw Error("Empty file");let c=this,l;function a(){for(l=o.next();!o.isEOF();)if(l.code===0&&l.value==="SECTION"){if(l=o.next(),l.code!==2){console.error("Unexpected code %s after 0:SECTION",_f(l)),l=o.next();continue}l.value==="HEADER"?(_e.default.debug("> HEADER"),e.header=f(),_e.default.debug("<")):l.value==="BLOCKS"?(_e.default.debug("> BLOCKS"),e.blocks=d(),_e.default.debug("<")):l.value==="ENTITIES"?(_e.default.debug("> ENTITIES"),e.entities=P(!1),_e.default.debug("<")):l.value==="TABLES"?(_e.default.debug("> TABLES"),e.tables=p(),_e.default.debug("<")):l.value==="EOF"?_e.default.debug("EOF"):_e.default.warn("Skipping section '%s'",l.value)}else l=o.next()}function f(){let E=null,C=null,w={};for(l=o.next();;){if(ai(l,0,"ENDSEC")){E&&(w[E]=C);break}else l.code===9?(E&&(w[E]=C),E=l.value):l.code===10?C={x:l.value}:l.code===20?C.y=l.value:l.code===30?C.z=l.value:C=l.value;l=o.next()}return l=o.next(),w}function d(){let E={};for(l=o.next();l.value!=="EOF"&&!ai(l,0,"ENDSEC");)if(ai(l,0,"BLOCK")){_e.default.debug("block {");let C=g();_e.default.debug("}"),L(C),C.name?E[C.name]=C:_e.default.error('block with handle "'+C.handle+'" is missing a name.')}else hs(l),l=o.next();return E}function g(){let E={};for(l=o.next();l.value!=="EOF";){switch(l.code){case 1:E.xrefPath=l.value,l=o.next();break;case 2:E.name=l.value,l=o.next();break;case 3:E.name2=l.value,l=o.next();break;case 5:E.handle=l.value,l=o.next();break;case 8:E.layer=l.value,l=o.next();break;case 10:E.position=S(l),l=o.next();break;case 67:E.paperSpace=!!(l.value&&l.value==1),l=o.next();break;case 70:l.value!=0&&(E.type=l.value),l=o.next();break;case 100:l=o.next();break;case 330:E.ownerHandle=l.value,l=o.next();break;case 0:if(l.value=="ENDBLK")break;E.entities=P(!0);break;default:hs(l),l=o.next()}if(ai(l,0,"ENDBLK")){l=o.next();break}}return E}function p(){let E={};for(l=o.next();l.value!=="EOF"&&!ai(l,0,"ENDSEC");)ai(l,0,"TABLE")?(l=o.next(),A[l.value]?(_e.default.debug(l.value+" Table {"),E[A[l.value].tableName]=y(l),_e.default.debug("}")):_e.default.debug("Unhandled Table "+l.value)):l=o.next();return l=o.next(),E}let x="ENDTAB";function y(E){let C=A[E.value],w={},D=0;for(l=o.next();!ai(l,0,x);)switch(l.code){case 5:w.handle=l.value,l=o.next();break;case 330:w.ownerHandle=l.value,l=o.next();break;case 100:l.value==="AcDbSymbolTable"||hs(l),l=o.next();break;case 70:D=l.value,l=o.next();break;case 0:l.value===C.dxfSymbolName?w[C.tableRecordsProperty]=C.parseTableRecords():(hs(l),l=o.next());break;default:hs(l),l=o.next()}let U=w[C.tableRecordsProperty];if(U){let N=(()=>{if(U.constructor===Array)return U.length;if(typeof U=="object")return Object.keys(U).length})();D!==N&&_e.default.warn("Parsed "+N+" "+C.dxfSymbolName+"'s but expected "+D)}return l=o.next(),w}function b(){let E=[],C={};for(_e.default.debug("ViewPort {"),l=o.next();!ai(l,0,x);)switch(l.code){case 2:C.name=l.value,l=o.next();break;case 10:C.lowerLeftCorner=S(l),l=o.next();break;case 11:C.upperRightCorner=S(l),l=o.next();break;case 12:C.center=S(l),l=o.next();break;case 13:C.snapBasePoint=S(l),l=o.next();break;case 14:C.snapSpacing=S(l),l=o.next();break;case 15:C.gridSpacing=S(l),l=o.next();break;case 16:C.viewDirectionFromTarget=S(l),l=o.next();break;case 17:C.viewTarget=S(l),l=o.next();break;case 42:C.lensLength=l.value,l=o.next();break;case 43:C.frontClippingPlane=l.value,l=o.next();break;case 44:C.backClippingPlane=l.value,l=o.next();break;case 45:C.viewHeight=l.value,l=o.next();break;case 50:C.snapRotationAngle=l.value,l=o.next();break;case 51:C.viewTwistAngle=l.value,l=o.next();break;case 79:C.orthographicType=l.value,l=o.next();break;case 110:C.ucsOrigin=S(l),l=o.next();break;case 111:C.ucsXAxis=S(l),l=o.next();break;case 112:C.ucsYAxis=S(l),l=o.next();break;case 110:C.ucsOrigin=S(l),l=o.next();break;case 281:C.renderMode=l.value,l=o.next();break;case 281:C.defaultLightingType=l.value,l=o.next();break;case 292:C.defaultLightingOn=l.value,l=o.next();break;case 330:C.ownerHandle=l.value,l=o.next();break;case 63:case 421:case 431:C.ambientColor=l.value,l=o.next();break;case 0:l.value==="VPORT"&&(_e.default.debug("}"),E.push(C),_e.default.debug("ViewPort {"),C={},l=o.next());break;default:hs(l),l=o.next();break}return _e.default.debug("}"),E.push(C),E}function v(){let E={},C={},w=0,D;for(_e.default.debug("LType {"),l=o.next();!ai(l,0,"ENDTAB");)switch(l.code){case 2:C.name=l.value,D=l.value,l=o.next();break;case 3:C.description=l.value,l=o.next();break;case 73:w=l.value,w>0&&(C.pattern=[]),l=o.next();break;case 40:C.patternLength=l.value,l=o.next();break;case 49:C.pattern.push(l.value),l=o.next();break;case 0:_e.default.debug("}"),w>0&&w!==C.pattern.length&&_e.default.warn("lengths do not match on LTYPE pattern"),E[D]=C,C={},_e.default.debug("LType {"),l=o.next();break;default:l=o.next()}return _e.default.debug("}"),E[D]=C,E}function _(){let E={},C={},w;for(_e.default.debug("Layer {"),l=o.next();!ai(l,0,"ENDTAB");)switch(l.code){case 2:C.name=l.value,w=l.value,l=o.next();break;case 62:C.visible=l.value>=0,C.colorIndex=Math.abs(l.value),C.color=h0(C.colorIndex),l=o.next();break;case 70:C.frozen=(l.value&1)!=0||(l.value&2)!=0,l=o.next();break;case 0:l.value==="LAYER"&&(_e.default.debug("}"),E[w]=C,_e.default.debug("Layer {"),C={},w=void 0,l=o.next());break;default:hs(l),l=o.next();break}return _e.default.debug("}"),E[w]=C,E}let A={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:b},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:v},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:_}};function P(E){let C=[],w=E?"ENDBLK":"ENDSEC";for(E||(l=o.next());;)if(l.code===0){if(l.value===w)break;let D=c._entityHandlers[l.value];if(D!=null){_e.default.debug(l.value+" {");let U=D.parseEntity(o,l);l=o.lastReadGroup,_e.default.debug("}"),L(U),C.push(U)}else{_e.default.warn("Unhandled entity "+l.value),l=o.next();continue}}else l=o.next();return w=="ENDSEC"&&(l=o.next()),C}function S(E){let C={},w=E.code;if(C.x=E.value,w+=10,E=o.next(),E.code!=w)throw new Error("Expected code for point value to be "+w+" but got "+E.code+".");return C.y=E.value,w+=10,E=o.next(),E.code!=w?(o.rewind(),C):(C.z=E.value,C)}function L(E){if(!E)throw new TypeError("entity cannot be undefined or null");E.handle||(E.handle=i++)}return a(),e}}});var bf,Mf=ce(()=>{Wc();Wc();bf=ks});function Yc(n){let t;try{t=new bf().parseSync(n)}catch(b){throw new Error(`This DXF could not be read (${b.message||b}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=u0[e]??1,s=t.tables?.layer?.layers||{},o=[],c={},l=b=>{c[b]=(c[b]||0)+1},a=(b,v)=>{let _=b.colorIndex;if(b.color!==void 0&&_!==0&&_!==256)return Sf(b.color);if(_===0&&v)return v;let A=s[b.layer];return A&&A.color!==void 0?Sf(A.color):v||"#000000"},f=(b,v,_,A,P)=>{if(b.length<2)return;let S=cs(b.map(L=>Dr(A,L)),v);S.length<2||o.push({pts:S,closed:v&&S.length>2,color:P,layer:_.layer||"0"})},d=b=>(b.extrusionDirectionZ??b.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:Zu;function g(b,v,_){let A=Math.hypot(v.x-b.x,v.y-b.y);if(A<1e-12)return[];let P=Math.abs(_),S=A*(1+P*P)/(4*P),L=(b.x+v.x)/2,E=(b.y+v.y)/2,C=Math.sign(_)*(S-P*A/2),w=-(v.y-b.y)/A,D=(v.x-b.x)/A,U=L+w*C,N=E+D*C,k=Math.atan2(b.y-N,b.x-U),z=Math.atan2(v.y-N,v.x-U);return Bs(U,N,S,k,z,_>0).slice(1)}function p(b,v,_){let A=(b.vertices||[]).filter(E=>Number.isFinite(E.x)&&Number.isFinite(E.y));if(A.length<2)return;let P=!!b.shape,S=[[A[0].x,A[0].y]],L=P?A.length:A.length-1;for(let E=0;E<L;E++){let C=A[E],w=A[(E+1)%A.length];C.bulge?S.push(...g(C,w,C.bulge)):S.push([w.x,w.y])}f(S,P,b,v,_)}function x(b,v,_){let A=(b.controlPoints||[]).map(E=>[E.x,E.y]),P=b.knotValues||[],S=b.degreeOfSplineCurve||3;if(A.length>S&&P.length===A.length+S+1){let E=P[S],C=P[A.length],w=0;for(let N=1;N<A.length;N++)w+=Math.hypot(A[N][0]-A[N-1][0],A[N][1]-A[N-1][1]);let D=Math.max(A.length*8,Math.min(4e3,Math.ceil(w/.2))),U=[];for(let N=0;N<=D;N++)U.push(d0(S,A,P,E+(C-E)*N/D));return f(U,!!b.closed,b,v,_)}let L=(b.fitPoints||[]).map(E=>[E.x,E.y]);L.length>1&&f(L,!!b.closed,b,v,_)}function y(b,v,_,A){if(!(A>8))for(let P of b||[]){if(P.inPaperSpace||P.visible===!1)continue;let S=s[P.layer];if(S&&(S.visible===!1||S.frozen))continue;let L=a(P,_),E=Oi(v,d(P));switch(P.type){case"LINE":P.vertices?.length>=2&&f(P.vertices.map(C=>[C.x,C.y]),!1,P,v,L);break;case"LWPOLYLINE":case"POLYLINE":if(P.is3dPolygonMesh||P.isPolyfaceMesh){l("mesh");break}p(P,E,L);break;case"CIRCLE":f(ca(P.center.x,P.center.y,P.radius),!0,P,E,L);break;case"ARC":f(Bs(P.center.x,P.center.y,P.radius,P.startAngle,P.endAngle,!0),!1,P,E,L);break;case"ELLIPSE":{let C=P.startAngle===void 0||Math.abs((P.endAngle??0)-(P.startAngle??0)-Math.PI*2)<1e-6||P.startAngle===0&&Math.abs(P.endAngle-Math.PI*2)<1e-6,w=ha(P.center.x,P.center.y,P.majorAxisEndPoint.x,P.majorAxisEndPoint.y,P.axisRatio,P.startAngle??0,P.endAngle??Math.PI*2);f(w,C,P,E,L);break}case"SPLINE":x(P,v,L);break;case"SOLID":{let C=(P.points||[]).filter(Boolean);if(C.length>=3){let w=C.length===4?[C[0],C[1],C[3],C[2]]:C;f(w.map(D=>[D.x,D.y]).concat([[w[0].x,w[0].y]]),!0,P,E,L)}break}case"INSERT":{let C=t.blocks?.[P.name];if(!C){l("missing block");break}let w=(P.rotation||0)*Math.PI/180,D=Math.cos(w),U=Math.sin(w),N=P.xScale??1,k=P.yScale??1,z=C.position||{x:0,y:0},B=Math.max(1,P.columnCount||1),W=Math.max(1,P.rowCount||1);for(let Z=0;Z<W;Z++)for(let Q=0;Q<B;Q++){let V=(P.position?.x||0)+Q*(P.columnSpacing||0)*D-Z*(P.rowSpacing||0)*U,j=(P.position?.y||0)+Q*(P.columnSpacing||0)*U+Z*(P.rowSpacing||0)*D,Y=Oi(Oi(v,[D*N,U*N,-U*k,D*k,V,j]),[1,0,0,1,-z.x,-z.y]);y(C.entities,Y,L,A+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":l("text");break;case"DIMENSION":l("dimension");break;case"POINT":break;default:l(P.type.toLowerCase())}}}return y(t.entities,[i,0,0,i,0,0],null,0),{shapes:o,units:f0[e]??"mm",skipped:c}}function d0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let o=[];for(let c=0;c<=n;c++)o.push(t[c+s-n].slice());for(let c=1;c<=n;c++)for(let l=n;l>=c;l--){let a=l+s-n,f=e[a+n-c+1]-e[a],d=f===0?0:(i-e[a])/f;o[l]=[(1-d)*o[l-1][0]+d*o[l][0],(1-d)*o[l-1][1]+d*o[l][1]]}return o[n]}var u0,f0,Sf,wf=ce(()=>{Mf();Or();u0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},f0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},Sf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function $c(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let o=0;o<Math.min(e.length-4,1024)&&i<0;o++)x0(e.subarray(o))&&(i=o);if(i<0)throw new Error(p0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let o=await s.getPage(1),c=await o.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),l=await s.getOptionalContentConfig().catch(()=>null);return{...y0(o,c,t.OPS,l),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function y0(n,{fnArray:t,argsArray:e},i,s){let o=[];for(let B in i)o[i[B]]=B;let c=n.getViewport({scale:1}),l=Oi([Qr,0,0,-Qr,0,c.height*Qr],c.transform),a=c.width*Qr,f=c.height*Qr,d=[],g={},p=B=>{g[B]=(g[B]||0)+1},x={ctm:l,stroke:"#000000",fill:"#000000"},y=[],b=[],v=[],_=null,A=[0,0],P=[0,0],S=!1,L=()=>{for(let B=b.length-1;B>=0;B--)if(b[B]?.layer!==void 0)return b[B].layer;return""},E=()=>b.some(B=>B?.hidden),C=(B,W)=>Dr(x.ctm,[B,W]),w=(B,W)=>{_={pts:[C(B,W)],closed:!1},v.push(_),A=P=[B,W]},D=()=>{_||w(A[0],A[1])},U=()=>{_&&(_.closed=!0,_=null,A=P)};function N(B,W){let Z=0;for(let Q of B)switch(o[Q]){case"moveTo":w(W[Z],W[Z+1]),Z+=2;break;case"lineTo":D(),A=[W[Z],W[Z+1]],_.pts.push(C(...A)),Z+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{D();let V,j,Y;o[Q]==="curveTo"?(V=[W[Z],W[Z+1]],j=[W[Z+2],W[Z+3]],Y=[W[Z+4],W[Z+5]],Z+=6):o[Q]==="curveTo2"?(V=A,j=[W[Z],W[Z+1]],Y=[W[Z+2],W[Z+3]],Z+=4):(V=[W[Z],W[Z+1]],Y=[W[Z+2],W[Z+3]],j=Y,Z+=4),Di(_.pts[_.pts.length-1],C(...V),C(...j),C(...Y),_.pts),A=Y;break}case"closePath":U();break;case"rectangle":{let[V,j,Y,ot]=W.slice(Z,Z+4);Z+=4,w(V,j),_.pts.push(C(V+Y,j),C(V+Y,j+ot),C(V,j+ot)),U();break}}}let k=B=>{if(!B.filled||B.stroked||B.color!=="#ffffff"||B.pts.length!==5)return!1;let W=B.pts.map(yt=>yt[0]),Z=B.pts.map(yt=>yt[1]),Q=Math.min(...W),V=Math.max(...W),j=Math.min(...Z),Y=Math.max(...Z),ot=.1;return Q>ot||j>ot||V<a-ot||Y<f-ot?!1:B.pts.every(yt=>(Math.abs(yt[0]-Q)<ot||Math.abs(yt[0]-V)<ot)&&(Math.abs(yt[1]-j)<ot||Math.abs(yt[1]-Y)<ot))};function z([B,W,Z]){Z&&U();let Q=E();for(let V of v){let j=V.closed||W,Y=cs(V.pts,j);if(Y.length<2)continue;let ot={pts:Y,closed:j&&Y.length>2,color:B?x.stroke:x.fill,layer:L(),filled:W};if(Q){p("hidden");continue}if(k({...ot,stroked:B})){p("background");continue}d.push(ot)}v=[],_=null}for(let B=0;B<t.length;B++){let W=o[t[B]],Z=e[B];if(Tf[W]){z(Tf[W]);continue}if(m0.includes(W)){S=!0;continue}if(g0.includes(W)){p("image");continue}switch(W){case"constructPath":N(Z[0],Z[1]);break;case"endPath":v=[],_=null;break;case"save":y.push({...x});break;case"restore":y.length&&(x=y.pop());break;case"transform":x.ctm=Oi(x.ctm,Z);break;case"paintFormXObjectBegin":y.push({...x}),Z[0]&&(x.ctm=Oi(x.ctm,Z[0]));break;case"paintFormXObjectEnd":y.length&&(x=y.pop());break;case"setStrokeRGBColor":x.stroke=Ef(Z);break;case"setFillRGBColor":x.fill=Ef(Z);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":S=!1;break;case"endText":S&&p("text"),S=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let Q=Z[0]==="OC"?Z[1]:null;if(!Q){b.push(null);break}let V=Q.type==="OCG"?s?.getGroup(Q.id):null;b.push({layer:V?.name??"",hidden:s?!s.isVisible(Q):!1});break}case"beginMarkedContent":b.push(null);break;case"endMarkedContent":b.pop();break}}return{shapes:d,skipped:g}}var Qr,Ef,p0,Tf,m0,g0,x0,Af=ce(()=>{Or();Qr=25.4/72,Ef=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),p0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',Tf={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},m0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],g0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],x0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Cf=ce(()=>{});var Pf=Xu((YS,da)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof da<"u"&&da.exports?(da.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,c=0xdeadbeefcafe,l=(c&16777215)==15715070;function a(r,h,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof h>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,h,u):h==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,h))}function f(){return new a(null,void 0,void 0)}function d(r,h,u,m,M,I){for(;--I>=0;){var F=h*this[r++]+u[m]+M;M=Math.floor(F/67108864),u[m++]=F&67108863}return M}function g(r,h,u,m,M,I){for(var F=h&32767,q=h>>15;--I>=0;){var J=this[r]&32767,at=this[r++]>>15,bt=q*J+at*F;J=F*J+((bt&32767)<<15)+u[m]+(M&1073741823),M=(J>>>30)+(bt>>>15)+q*at+(M>>>30),u[m++]=J&1073741823}return M}function p(r,h,u,m,M,I){for(var F=h&16383,q=h>>14;--I>=0;){var J=this[r]&16383,at=this[r++]>>14,bt=q*J+at*F;J=F*J+((bt&16383)<<14)+u[m]+M,M=(J>>28)+(bt>>14)+q*at,u[m++]=J&268435455}return M}l&&e=="Microsoft Internet Explorer"?(a.prototype.am=g,o=30):l&&e!="Netscape"?(a.prototype.am=d,o=26):(a.prototype.am=p,o=28),a.prototype.DB=o,a.prototype.DM=(1<<o)-1,a.prototype.DV=1<<o;var x=52;a.prototype.FV=Math.pow(2,x),a.prototype.F1=x-o,a.prototype.F2=2*o-x;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,v,_;for(v=48,_=0;_<=9;++_)b[v++]=_;for(v=97,_=10;_<36;++_)b[v++]=_;for(v=65,_=10;_<36;++_)b[v++]=_;function A(r){return y.charAt(r)}function P(r,h){var u=b[r.charCodeAt(h)];return u??-1}function S(r){for(var h=this.t-1;h>=0;--h)r[h]=this[h];r.t=this.t,r.s=this.s}function L(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function E(r){var h=f();return h.fromInt(r),h}function C(r,h){var u;if(h==16)u=4;else if(h==8)u=3;else if(h==256)u=8;else if(h==2)u=1;else if(h==32)u=5;else if(h==4)u=2;else{this.fromRadix(r,h);return}this.t=0,this.s=0;for(var m=r.length,M=!1,I=0;--m>=0;){var F=u==8?r[m]&255:P(r,m);if(F<0){r.charAt(m)=="-"&&(M=!0);continue}M=!1,I==0?this[this.t++]=F:I+u>this.DB?(this[this.t-1]|=(F&(1<<this.DB-I)-1)<<I,this[this.t++]=F>>this.DB-I):this[this.t-1]|=F<<I,I+=u,I>=this.DB&&(I-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,I>0&&(this[this.t-1]|=(1<<this.DB-I)-1<<I)),this.clamp(),M&&a.ZERO.subTo(this,this)}function w(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function D(r){if(this.s<0)return"-"+this.negate().toString(r);var h;if(r==16)h=4;else if(r==8)h=3;else if(r==2)h=1;else if(r==32)h=5;else if(r==4)h=2;else return this.toRadix(r);var u=(1<<h)-1,m,M=!1,I="",F=this.t,q=this.DB-F*this.DB%h;if(F-- >0)for(q<this.DB&&(m=this[F]>>q)>0&&(M=!0,I=A(m));F>=0;)q<h?(m=(this[F]&(1<<q)-1)<<h-q,m|=this[--F]>>(q+=this.DB-h)):(m=this[F]>>(q-=h)&u,q<=0&&(q+=this.DB,--F)),m>0&&(M=!0),M&&(I+=A(m));return M?I:"0"}function U(){var r=f();return a.ZERO.subTo(this,r),r}function N(){return this.s<0?this.negate():this}function k(r){var h=this.s-r.s;if(h!=0)return h;var u=this.t;if(h=u-r.t,h!=0)return this.s<0?-h:h;for(;--u>=0;)if((h=this[u]-r[u])!=0)return h;return 0}function z(r){var h=1,u;return(u=r>>>16)!=0&&(r=u,h+=16),(u=r>>8)!=0&&(r=u,h+=8),(u=r>>4)!=0&&(r=u,h+=4),(u=r>>2)!=0&&(r=u,h+=2),(u=r>>1)!=0&&(r=u,h+=1),h}function B(){return this.t<=0?0:this.DB*(this.t-1)+z(this[this.t-1]^this.s&this.DM)}function W(r,h){var u;for(u=this.t-1;u>=0;--u)h[u+r]=this[u];for(u=r-1;u>=0;--u)h[u]=0;h.t=this.t+r,h.s=this.s}function Z(r,h){for(var u=r;u<this.t;++u)h[u-r]=this[u];h.t=Math.max(this.t-r,0),h.s=this.s}function Q(r,h){var u=r%this.DB,m=this.DB-u,M=(1<<m)-1,I=Math.floor(r/this.DB),F=this.s<<u&this.DM,q;for(q=this.t-1;q>=0;--q)h[q+I+1]=this[q]>>m|F,F=(this[q]&M)<<u;for(q=I-1;q>=0;--q)h[q]=0;h[I]=F,h.t=this.t+I+1,h.s=this.s,h.clamp()}function V(r,h){h.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){h.t=0;return}var m=r%this.DB,M=this.DB-m,I=(1<<m)-1;h[0]=this[u]>>m;for(var F=u+1;F<this.t;++F)h[F-u-1]|=(this[F]&I)<<M,h[F-u]=this[F]>>m;m>0&&(h[this.t-u-1]|=(this.s&I)<<M),h.t=this.t-u,h.clamp()}function j(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]-r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m-=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m-=r[u],h[u++]=m&this.DM,m>>=this.DB;m-=r.s}h.s=m<0?-1:0,m<-1?h[u++]=this.DV+m:m>0&&(h[u++]=m),h.t=u,h.clamp()}function Y(r,h){var u=this.abs(),m=r.abs(),M=u.t;for(h.t=M+m.t;--M>=0;)h[M]=0;for(M=0;M<m.t;++M)h[M+u.t]=u.am(0,m[M],h,M,0,u.t);h.s=0,h.clamp(),this.s!=r.s&&a.ZERO.subTo(h,h)}function ot(r){for(var h=this.abs(),u=r.t=2*h.t;--u>=0;)r[u]=0;for(u=0;u<h.t-1;++u){var m=h.am(u,h[u],r,2*u,0,1);(r[u+h.t]+=h.am(u+1,2*h[u],r,2*u+1,m,h.t-u-1))>=h.DV&&(r[u+h.t]-=h.DV,r[u+h.t+1]=1)}r.t>0&&(r[r.t-1]+=h.am(u,h[u],r,2*u,0,1)),r.s=0,r.clamp()}function yt(r,h,u){var m=r.abs();if(!(m.t<=0)){var M=this.abs();if(M.t<m.t){h?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var I=f(),F=this.s,q=r.s,J=this.DB-z(m[m.t-1]);J>0?(m.lShiftTo(J,I),M.lShiftTo(J,u)):(m.copyTo(I),M.copyTo(u));var at=I.t,bt=I[at-1];if(bt!=0){var xt=bt*(1<<this.F1)+(at>1?I[at-2]>>this.F2:0),Et=this.FV/xt,jt=(1<<this.F1)/xt,he=1<<this.F2,ye=u.t,Be=ye-at,Tn=h??f();for(I.dlShiftTo(Be,Tn),u.compareTo(Tn)>=0&&(u[u.t++]=1,u.subTo(Tn,u)),a.ONE.dlShiftTo(at,Tn),Tn.subTo(I,I);I.t<at;)I[I.t++]=0;for(;--Be>=0;){var oi=u[--ye]==bt?this.DM:Math.floor(u[ye]*Et+(u[ye-1]+he)*jt);if((u[ye]+=I.am(0,oi,u,Be,0,at))<oi)for(I.dlShiftTo(Be,Tn),u.subTo(Tn,u);u[ye]<--oi;)u.subTo(Tn,u)}h!=null&&(u.drShiftTo(at,h),F!=q&&a.ZERO.subTo(h,h)),u.t=at,u.clamp(),J>0&&u.rShiftTo(J,u),F<0&&a.ZERO.subTo(u,u)}}}function vt(r){var h=f();return this.abs().divRemTo(r,null,h),this.s<0&&h.compareTo(a.ZERO)>0&&r.subTo(h,h),h}function Bt(r){this.m=r}function Lt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Wt(r){return r}function dt(r){r.divRemTo(this.m,null,r)}function pt(r,h,u){r.multiplyTo(h,u),this.reduce(u)}function Ct(r,h){r.squareTo(h),this.reduce(h)}Bt.prototype.convert=Lt,Bt.prototype.revert=Wt,Bt.prototype.reduce=dt,Bt.prototype.mulTo=pt,Bt.prototype.sqrTo=Ct;function Qt(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var h=r&3;return h=h*(2-(r&15)*h)&15,h=h*(2-(r&255)*h)&255,h=h*(2-((r&65535)*h&65535))&65535,h=h*(2-r*h%this.DV)%this.DV,h>0?this.DV-h:-h}function Ot(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function Kt(r){var h=f();return r.abs().dlShiftTo(this.m.t,h),h.divRemTo(this.m,null,h),r.s<0&&h.compareTo(a.ZERO)>0&&this.m.subTo(h,h),h}function Oe(r){var h=f();return r.copyTo(h),this.reduce(h),h}function re(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var h=0;h<this.m.t;++h){var u=r[h]&32767,m=u*this.mpl+((u*this.mph+(r[h]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=h+this.m.t,r[u]+=this.m.am(0,m,r,h,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function fe(r,h){r.squareTo(h),this.reduce(h)}function Me(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Ot.prototype.convert=Kt,Ot.prototype.revert=Oe,Ot.prototype.reduce=re,Ot.prototype.mulTo=Me,Ot.prototype.sqrTo=fe;function de(){return(this.t>0?this[0]&1:this.s)==0}function Ee(r,h){if(r>4294967295||r<1)return a.ONE;var u=f(),m=f(),M=h.convert(this),I=z(r)-1;for(M.copyTo(u);--I>=0;)if(h.sqrTo(u,m),(r&1<<I)>0)h.mulTo(m,M,u);else{var F=u;u=m,m=F}return h.revert(u)}function Fe(r,h){var u;return r<256||h.isEven()?u=new Bt(h):u=new Ot(h),this.exp(r,u)}a.prototype.copyTo=S,a.prototype.fromInt=L,a.prototype.fromString=C,a.prototype.clamp=w,a.prototype.dlShiftTo=W,a.prototype.drShiftTo=Z,a.prototype.lShiftTo=Q,a.prototype.rShiftTo=V,a.prototype.subTo=j,a.prototype.multiplyTo=Y,a.prototype.squareTo=ot,a.prototype.divRemTo=yt,a.prototype.invDigit=Qt,a.prototype.isEven=de,a.prototype.exp=Ee,a.prototype.toString=D,a.prototype.negate=U,a.prototype.abs=N,a.prototype.compareTo=k,a.prototype.bitLength=B,a.prototype.mod=vt,a.prototype.modPowInt=Fe,a.ZERO=E(0),a.ONE=E(1);function tn(){var r=f();return this.copyTo(r),r}function Pe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Ge(){return this.t==0?this.s:this[0]<<24>>24}function st(){return this.t==0?this.s:this[0]<<16>>16}function je(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function Se(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function G(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var h=this.chunkSize(r),u=Math.pow(r,h),m=E(u),M=f(),I=f(),F="";for(this.divRemTo(m,M,I);M.signum()>0;)F=(u+I.intValue()).toString(r).substr(1)+F,M.divRemTo(m,M,I);return I.intValue().toString(r)+F}function R(r,h){this.fromInt(0),h==null&&(h=10);for(var u=this.chunkSize(h),m=Math.pow(h,u),M=!1,I=0,F=0,q=0;q<r.length;++q){var J=P(r,q);if(J<0){r.charAt(q)=="-"&&this.signum()==0&&(M=!0);continue}F=h*F+J,++I>=u&&(this.dMultiply(m),this.dAddOffset(F,0),I=0,F=0)}I>0&&(this.dMultiply(Math.pow(h,I)),this.dAddOffset(F,0)),M&&a.ZERO.subTo(this,this)}function lt(r,h,u){if(typeof h=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(a.ONE.shiftLeft(r-1),Gt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(h);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(a.ONE.shiftLeft(r-1),this);else{var m=new Array,M=r&7;m.length=(r>>3)+1,h.nextBytes(m),M>0?m[0]&=(1<<M)-1:m[0]=0,this.fromString(m,256)}}function ht(){var r=this.t,h=new Array;h[0]=this.s;var u=this.DB-r*this.DB%8,m,M=0;if(r-- >0)for(u<this.DB&&(m=this[r]>>u)!=(this.s&this.DM)>>u&&(h[M++]=m|this.s<<this.DB-u);r>=0;)u<8?(m=(this[r]&(1<<u)-1)<<8-u,m|=this[--r]>>(u+=this.DB-8)):(m=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(m&128)!=0&&(m|=-256),M==0&&(this.s&128)!=(m&128)&&++M,(M>0||m!=this.s)&&(h[M++]=m);return h}function mt(r){return this.compareTo(r)==0}function At(r){return this.compareTo(r)<0?this:r}function Nt(r){return this.compareTo(r)>0?this:r}function gt(r,h,u){var m,M,I=Math.min(r.t,this.t);for(m=0;m<I;++m)u[m]=h(this[m],r[m]);if(r.t<this.t){for(M=r.s&this.DM,m=I;m<this.t;++m)u[m]=h(this[m],M);u.t=this.t}else{for(M=this.s&this.DM,m=I;m<r.t;++m)u[m]=h(M,r[m]);u.t=r.t}u.s=h(this.s,r.s),u.clamp()}function Mt(r,h){return r&h}function Dt(r){var h=f();return this.bitwiseTo(r,Mt,h),h}function Gt(r,h){return r|h}function Ft(r){var h=f();return this.bitwiseTo(r,Gt,h),h}function $(r,h){return r^h}function Zt(r){var h=f();return this.bitwiseTo(r,$,h),h}function te(r,h){return r&~h}function se(r){var h=f();return this.bitwiseTo(r,te,h),h}function it(){for(var r=f(),h=0;h<this.t;++h)r[h]=this.DM&~this[h];return r.t=this.t,r.s=~this.s,r}function Rt(r){var h=f();return r<0?this.rShiftTo(-r,h):this.lShiftTo(r,h),h}function _t(r){var h=f();return r<0?this.lShiftTo(-r,h):this.rShiftTo(r,h),h}function Pt(r){if(r==0)return-1;var h=0;return(r&65535)==0&&(r>>=16,h+=16),(r&255)==0&&(r>>=8,h+=8),(r&15)==0&&(r>>=4,h+=4),(r&3)==0&&(r>>=2,h+=2),(r&1)==0&&++h,h}function kt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Pt(this[r]);return this.s<0?this.t*this.DB:-1}function St(r){for(var h=0;r!=0;)r&=r-1,++h;return h}function Yt(){for(var r=0,h=this.s&this.DM,u=0;u<this.t;++u)r+=St(this[u]^h);return r}function Xt(r){var h=Math.floor(r/this.DB);return h>=this.t?this.s!=0:(this[h]&1<<r%this.DB)!=0}function Ce(r,h){var u=a.ONE.shiftLeft(r);return this.bitwiseTo(u,h,u),u}function me(r){return this.changeBit(r,Gt)}function dn(r){return this.changeBit(r,te)}function En(r){return this.changeBit(r,$)}function Ns(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]+r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m+=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m+=r[u],h[u++]=m&this.DM,m>>=this.DB;m+=r.s}h.s=m<0?-1:0,m>0?h[u++]=m:m<-1&&(h[u++]=this.DV+m),h.t=u,h.clamp()}function Nr(r){var h=f();return this.addTo(r,h),h}function Ri(r){var h=f();return this.subTo(r,h),h}function Li(r){var h=f();return this.multiplyTo(r,h),h}function Yn(){var r=f();return this.squareTo(r),r}function Ds(r){var h=f();return this.divRemTo(r,h,null),h}function Os(r){var h=f();return this.divRemTo(r,null,h),h}function Ie(r){var h=f(),u=f();return this.divRemTo(r,h,u),new Array(h,u)}function Ni(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function as(r,h){if(r!=0){for(;this.t<=h;)this[this.t++]=0;for(this[h]+=r;this[h]>=this.DV;)this[h]-=this.DV,++h>=this.t&&(this[this.t++]=0),++this[h]}}function ri(){}function xi(r){return r}function ls(r,h,u){r.multiplyTo(h,u)}function O(r,h){r.squareTo(h)}ri.prototype.convert=xi,ri.prototype.revert=xi,ri.prototype.mulTo=ls,ri.prototype.sqrTo=O;function H(r){return this.exp(r,new ri)}function ut(r,h,u){var m=Math.min(this.t+r.t,h);for(u.s=0,u.t=m;m>0;)u[--m]=0;var M;for(M=u.t-this.t;m<M;++m)u[m+this.t]=this.am(0,r[m],u,m,0,this.t);for(M=Math.min(r.t,h);m<M;++m)this.am(0,r[m],u,m,0,h-m);u.clamp()}function ct(r,h,u){--h;var m=u.t=this.t+r.t-h;for(u.s=0;--m>=0;)u[m]=0;for(m=Math.max(h-this.t,0);m<r.t;++m)u[this.t+m-h]=this.am(h-m,r[m],u,0,0,this.t+m-h);u.clamp(),u.drShiftTo(1,u)}function et(r){this.r2=f(),this.q3=f(),a.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function ft(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var h=f();return r.copyTo(h),this.reduce(h),h}function Ht(r){return r}function ge(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function T(r,h){r.squareTo(h),this.reduce(h)}function X(r,h,u){r.multiplyTo(h,u),this.reduce(u)}et.prototype.convert=ft,et.prototype.revert=Ht,et.prototype.reduce=ge,et.prototype.mulTo=X,et.prototype.sqrTo=T;function tt(r,h){var u=r.bitLength(),m,M=E(1),I;if(u<=0)return M;u<18?m=1:u<48?m=3:u<144?m=4:u<768?m=5:m=6,u<8?I=new Bt(h):h.isEven()?I=new et(h):I=new Ot(h);var F=new Array,q=3,J=m-1,at=(1<<m)-1;if(F[1]=I.convert(this),m>1){var bt=f();for(I.sqrTo(F[1],bt);q<=at;)F[q]=f(),I.mulTo(bt,F[q-2],F[q]),q+=2}var xt=r.t-1,Et,jt=!0,he=f(),ye;for(u=z(r[xt])-1;xt>=0;){for(u>=J?Et=r[xt]>>u-J&at:(Et=(r[xt]&(1<<u+1)-1)<<J-u,xt>0&&(Et|=r[xt-1]>>this.DB+u-J)),q=m;(Et&1)==0;)Et>>=1,--q;if((u-=q)<0&&(u+=this.DB,--xt),jt)F[Et].copyTo(M),jt=!1;else{for(;q>1;)I.sqrTo(M,he),I.sqrTo(he,M),q-=2;q>0?I.sqrTo(M,he):(ye=M,M=he,he=ye),I.mulTo(he,F[Et],M)}for(;xt>=0&&(r[xt]&1<<u)==0;)I.sqrTo(M,he),ye=M,M=he,he=ye,--u<0&&(u=this.DB-1,--xt)}return I.revert(M)}function K(r){var h=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(h.compareTo(u)<0){var m=h;h=u,u=m}var M=h.getLowestSetBit(),I=u.getLowestSetBit();if(I<0)return h;for(M<I&&(I=M),I>0&&(h.rShiftTo(I,h),u.rShiftTo(I,u));h.signum()>0;)(M=h.getLowestSetBit())>0&&h.rShiftTo(M,h),(M=u.getLowestSetBit())>0&&u.rShiftTo(M,u),h.compareTo(u)>=0?(h.subTo(u,h),h.rShiftTo(1,h)):(u.subTo(h,u),u.rShiftTo(1,u));return I>0&&u.lShiftTo(I,u),u}function rt(r){if(r<=0)return 0;var h=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(h==0)u=this[0]%r;else for(var m=this.t-1;m>=0;--m)u=(h*u+this[m])%r;return u}function wt(r){var h=r.isEven();if(this.isEven()&&h||r.signum()==0)return a.ZERO;for(var u=r.clone(),m=this.clone(),M=E(1),I=E(0),F=E(0),q=E(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),h?((!M.isEven()||!I.isEven())&&(M.addTo(this,M),I.subTo(r,I)),M.rShiftTo(1,M)):I.isEven()||I.subTo(r,I),I.rShiftTo(1,I);for(;m.isEven();)m.rShiftTo(1,m),h?((!F.isEven()||!q.isEven())&&(F.addTo(this,F),q.subTo(r,q)),F.rShiftTo(1,F)):q.isEven()||q.subTo(r,q),q.rShiftTo(1,q);u.compareTo(m)>=0?(u.subTo(m,u),h&&M.subTo(F,M),I.subTo(q,I)):(m.subTo(u,m),h&&F.subTo(M,F),q.subTo(I,q))}if(m.compareTo(a.ONE)!=0)return a.ZERO;if(q.compareTo(r)>=0)return q.subtract(r);if(q.signum()<0)q.addTo(r,q);else return q;return q.signum()<0?q.add(r):q}var Tt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],It=(1<<26)/Tt[Tt.length-1];function zt(r){var h,u=this.abs();if(u.t==1&&u[0]<=Tt[Tt.length-1]){for(h=0;h<Tt.length;++h)if(u[0]==Tt[h])return!0;return!1}if(u.isEven())return!1;for(h=1;h<Tt.length;){for(var m=Tt[h],M=h+1;M<Tt.length&&m<It;)m*=Tt[M++];for(m=u.modInt(m);h<M;)if(m%Tt[h++]==0)return!1}return u.millerRabin(r)}function $t(r){var h=this.subtract(a.ONE),u=h.getLowestSetBit();if(u<=0)return!1;var m=h.shiftRight(u);r=r+1>>1,r>Tt.length&&(r=Tt.length);for(var M=f(),I=0;I<r;++I){M.fromInt(Tt[Math.floor(Math.random()*Tt.length)]);var F=M.modPow(m,this);if(F.compareTo(a.ONE)!=0&&F.compareTo(h)!=0){for(var q=1;q++<u&&F.compareTo(h)!=0;)if(F=F.modPowInt(2,this),F.compareTo(a.ONE)==0)return!1;if(F.compareTo(h)!=0)return!1}}return!0}a.prototype.chunkSize=je,a.prototype.toRadix=G,a.prototype.fromRadix=R,a.prototype.fromNumber=lt,a.prototype.bitwiseTo=gt,a.prototype.changeBit=Ce,a.prototype.addTo=Ns,a.prototype.dMultiply=Ni,a.prototype.dAddOffset=as,a.prototype.multiplyLowerTo=ut,a.prototype.multiplyUpperTo=ct,a.prototype.modInt=rt,a.prototype.millerRabin=$t,a.prototype.clone=tn,a.prototype.intValue=Pe,a.prototype.byteValue=Ge,a.prototype.shortValue=st,a.prototype.signum=Se,a.prototype.toByteArray=ht,a.prototype.equals=mt,a.prototype.min=At,a.prototype.max=Nt,a.prototype.and=Dt,a.prototype.or=Ft,a.prototype.xor=Zt,a.prototype.andNot=se,a.prototype.not=it,a.prototype.shiftLeft=Rt,a.prototype.shiftRight=_t,a.prototype.getLowestSetBit=kt,a.prototype.bitCount=Yt,a.prototype.testBit=Xt,a.prototype.setBit=me,a.prototype.clearBit=dn,a.prototype.flipBit=En,a.prototype.add=Nr,a.prototype.subtract=Ri,a.prototype.multiply=Li,a.prototype.divide=Ds,a.prototype.remainder=Os,a.prototype.divideAndRemainder=Ie,a.prototype.modPow=tt,a.prototype.modInverse=wt,a.prototype.pow=H,a.prototype.gcd=K,a.prototype.isProbablePrime=zt,a.prototype.square=Yn;var Ut=a;Ut.prototype.IsNegative=function(){return this.compareTo(Ut.ZERO)==-1},Ut.op_Equality=function(r,h){return r.compareTo(h)==0},Ut.op_Inequality=function(r,h){return r.compareTo(h)!=0},Ut.op_GreaterThan=function(r,h){return r.compareTo(h)>0},Ut.op_LessThan=function(r,h){return r.compareTo(h)<0},Ut.op_Addition=function(r,h){return new Ut(r,void 0,void 0).add(new Ut(h,void 0,void 0))},Ut.op_Subtraction=function(r,h){return new Ut(r,void 0,void 0).subtract(new Ut(h,void 0,void 0))},Ut.Int128Mul=function(r,h){return new Ut(r,void 0,void 0).multiply(new Ut(h,void 0,void 0))},Ut.op_Division=function(r,h){return r.divide(h)},Ut.prototype.ToDouble=function(){return parseFloat(this.toString())};var xe=function(r,h){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in h.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=h.prototype[u]);for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}else{for(var m=Object.getOwnPropertyNames(h.prototype),M=0;M<m.length;M++)typeof Object.getOwnPropertyDescriptor(r.prototype,m[M])>"u"&&Object.defineProperty(r.prototype,m[M],Object.getOwnPropertyDescriptor(h.prototype,m[M]));for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,h){this.X=r,this.Y=h},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,h=this.m_Parent;h!==null;)r=!r,h=h.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var h=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=h},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,h=this.m_AllPolys.length;r<h;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},xe(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,h){return Math.max(r,h)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,h=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,h===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(h===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var m=r[0];typeof m.Z>"u"&&(m.Z=0),this.X=m.X,this.Y=m.Y,this.Z=m.Z}else this.X=0,this.Y=0,this.Z=0;else if(h===2)this.X=r[0],this.Y=r[1];else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var m=r[0];this.X=m.X,this.Y=m.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,h){return r.X===h.X&&r.Y===h.Y},n.IntPoint.op_Inequality=function(r,h){return r.X!==h.X||r.Y!==h.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,h,u){this.X=r,this.Y=h,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,h=r.length;if(h===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(h===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,h,u,m){this.left=r,this.top=h,this.right=u,this.bottom=m},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,h){var u=h.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,h){var u=h;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==h);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,h,u,m){return m?r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&Ut.op_Equality(Ut.Int128Mul(r.X-h.X,u.Y-h.Y),Ut.Int128Mul(u.X-h.X,r.Y-h.Y)):r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&(r.X-h.X)*(u.Y-h.Y)===(u.X-h.X)*(r.Y-h.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,h,u){for(var m=h;;){if(this.PointOnLineSegment(r,m.Pt,m.Next.Pt,u))return!0;if(m=m.Next,m===h)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,h=r.length,u,m,M,I,F,q,J;return h===3?(u=r[0],m=r[1],J=r[2],J?Ut.op_Equality(Ut.Int128Mul(u.Delta.Y,m.Delta.X),Ut.Int128Mul(u.Delta.X,m.Delta.Y)):n.Cast_Int64(u.Delta.Y*m.Delta.X)===n.Cast_Int64(u.Delta.X*m.Delta.Y)):h===4?(M=r[0],I=r[1],F=r[2],J=r[3],J?Ut.op_Equality(Ut.Int128Mul(M.Y-I.Y,I.X-F.X),Ut.Int128Mul(M.X-I.X,I.Y-F.Y)):n.Cast_Int64((M.Y-I.Y)*(I.X-F.X))-n.Cast_Int64((M.X-I.X)*(I.Y-F.Y))===0):(M=r[0],I=r[1],F=r[2],q=r[3],J=r[4],J?Ut.op_Equality(Ut.Int128Mul(M.Y-I.Y,F.X-q.X),Ut.Int128Mul(M.X-I.X,F.Y-q.Y)):n.Cast_Int64((M.Y-I.Y)*(F.X-q.X))-n.Cast_Int64((M.X-I.X)*(F.Y-q.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,h,u){return u?Ut.op_Equality(Ut.Int128Mul(r.Delta.Y,h.Delta.X),Ut.Int128Mul(r.Delta.X,h.Delta.Y)):n.Cast_Int64(r.Delta.Y*h.Delta.X)===n.Cast_Int64(r.Delta.X*h.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,h,u,m){return m?Ut.op_Equality(Ut.Int128Mul(r.Y-h.Y,h.X-u.X),Ut.Int128Mul(r.X-h.X,h.Y-u.Y)):n.Cast_Int64((r.Y-h.Y)*(h.X-u.X))-n.Cast_Int64((r.X-h.X)*(h.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,h,u,m,M){return M?Ut.op_Equality(Ut.Int128Mul(r.Y-h.Y,u.X-m.X),Ut.Int128Mul(r.X-h.X,u.Y-m.Y)):n.Cast_Int64((r.Y-h.Y)*(u.X-m.X))-n.Cast_Int64((r.X-h.X)*(u.Y-m.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,h=this.m_edges.length;r<h;++r){for(var u=0,m=this.m_edges[r].length;u<m;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,h){h.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(h.Value=!0,this.RangeTest(r,h))},n.ClipperBase.prototype.InitEdge=function(r,h,u,m){r.Next=h,r.Prev=u,r.Curr.X=m.X,r.Curr.Y=m.Y,n.use_xyz&&(r.Curr.Z=m.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,h){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=h},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var h;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(h=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){h.Prev.Bot.X<r.Bot.X&&(r=h);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,h){var u,m=r,M;if(m.OutIdx===n.ClipperBase.Skip){if(r=m,h){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===m)h?m=r.Next:m=r.Prev;else{h?r=m.Next:r=m.Prev;var I=new n.LocalMinima;I.Next=null,I.Y=r.Bot.Y,I.LeftBound=null,I.RightBound=r,r.WindDelta=0,m=this.ProcessBound(r,h),this.InsertLocalMinima(I)}return m}if(r.Dx===n.ClipperBase.horizontal&&(h?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,h){for(;m.Top.Y===m.Next.Bot.Y&&m.Next.OutIdx!==n.ClipperBase.Skip;)m=m.Next;if(m.Dx===n.ClipperBase.horizontal&&m.Next.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Prev.Dx===n.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>m.Next.Top.X&&(m=M.Prev)}for(;r!==m;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),m=m.Next}else{for(;m.Top.Y===m.Prev.Bot.Y&&m.Prev.OutIdx!==n.ClipperBase.Skip;)m=m.Prev;if(m.Dx===n.ClipperBase.horizontal&&m.Prev.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Next.Dx===n.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===m.Prev.Top.X||M.Next.Top.X>m.Prev.Top.X)&&(m=M.Next)}for(;r!==m;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),m=m.Prev}return m},n.ClipperBase.prototype.AddPath=function(r,h,u){n.use_lines?!u&&h===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var m=r.length-1;if(u)for(;m>0&&n.IntPoint.op_Equality(r[m],r[0]);)--m;for(;m>0&&n.IntPoint.op_Equality(r[m],r[m-1]);)--m;if(u&&m<2||!u&&m<1)return!1;for(var M=new Array,I=0;I<=m;I++)M.push(new n.TEdge);var F=!0;M[1].Curr.X=r[1].X,M[1].Curr.Y=r[1].Y,n.use_xyz&&(M[1].Curr.Z=r[1].Z);var q={Value:this.m_UseFullRange};this.RangeTest(r[0],q),this.m_UseFullRange=q.Value,q.Value=this.m_UseFullRange,this.RangeTest(r[m],q),this.m_UseFullRange=q.Value,this.InitEdge(M[0],M[1],M[m],r[0]),this.InitEdge(M[m],M[0],M[m-1],r[m]);for(var I=m-1;I>=1;--I)q.Value=this.m_UseFullRange,this.RangeTest(r[I],q),this.m_UseFullRange=q.Value,this.InitEdge(M[I],M[I+1],M[I-1],r[I]);for(var J=M[0],at=J,bt=J;;){if(at.Curr===at.Next.Curr&&(u||at.Next!==J)){if(at===at.Next)break;at===J&&(J=at.Next),at=this.RemoveEdge(at),bt=at;continue}if(at.Prev===at.Next)break;if(u&&n.ClipperBase.SlopesEqual4(at.Prev.Curr,at.Curr,at.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(at.Prev.Curr,at.Curr,at.Next.Curr))){at===J&&(J=at.Next),at=this.RemoveEdge(at),at=at.Prev,bt=at;continue}if(at=at.Next,at===bt||!u&&at.Next===J)break}if(!u&&at===at.Next||u&&at.Prev===at.Next)return!1;u||(this.m_HasOpenPaths=!0,J.Prev.OutIdx=n.ClipperBase.Skip),at=J;do this.InitEdge2(at,h),at=at.Next,F&&at.Curr.Y!==J.Curr.Y&&(F=!1);while(at!==J);if(F){if(u)return!1;at.Prev.OutIdx=n.ClipperBase.Skip;var xt=new n.LocalMinima;for(xt.Next=null,xt.Y=at.Bot.Y,xt.LeftBound=null,xt.RightBound=at,xt.RightBound.Side=n.EdgeSide.esRight,xt.RightBound.WindDelta=0;at.Bot.X!==at.Prev.Top.X&&this.ReverseHorizontal(at),at.Next.OutIdx!==n.ClipperBase.Skip;)at.NextInLML=at.Next,at=at.Next;return this.InsertLocalMinima(xt),this.m_edges.push(M),!0}this.m_edges.push(M);var Et,jt=null;for(n.IntPoint.op_Equality(at.Prev.Bot,at.Prev.Top)&&(at=at.Next);at=this.FindNextLocMin(at),at!==jt;){jt===null&&(jt=at);var xt=new n.LocalMinima;xt.Next=null,xt.Y=at.Bot.Y,at.Dx<at.Prev.Dx?(xt.LeftBound=at.Prev,xt.RightBound=at,Et=!1):(xt.LeftBound=at,xt.RightBound=at.Prev,Et=!0),xt.LeftBound.Side=n.EdgeSide.esLeft,xt.RightBound.Side=n.EdgeSide.esRight,u?xt.LeftBound.Next===xt.RightBound?xt.LeftBound.WindDelta=-1:xt.LeftBound.WindDelta=1:xt.LeftBound.WindDelta=0,xt.RightBound.WindDelta=-xt.LeftBound.WindDelta,at=this.ProcessBound(xt.LeftBound,Et),at.OutIdx===n.ClipperBase.Skip&&(at=this.ProcessBound(at,Et));var he=this.ProcessBound(xt.RightBound,!Et);he.OutIdx===n.ClipperBase.Skip&&(he=this.ProcessBound(he,!Et)),xt.LeftBound.OutIdx===n.ClipperBase.Skip?xt.LeftBound=null:xt.RightBound.OutIdx===n.ClipperBase.Skip&&(xt.RightBound=null),this.InsertLocalMinima(xt),Et||(at=he)}return!0},n.ClipperBase.prototype.AddPaths=function(r,h,u){for(var m=!1,M=0,I=r.length;M<I;++M)this.AddPath(r[M],h,u)&&(m=!0);return m},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,h,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(u,h)?!1:r.X!==u.X?h.X>r.X==h.X<u.X:h.Y>r.Y==h.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var h=r.Next;return r.Prev=null,h},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var h=this.m_MinimaList;h.Next!==null&&r.Y<h.Next.Y;)h=h.Next;r.Next=h.Next,h.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,h){return h.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var h=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=h,n.use_xyz&&(h=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=h)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var h=r.LeftBound;h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),h=r.RightBound,h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var h=new n.Scanbeam;h.Y=r,h.Next=this.m_Scanbeam,this.m_Scanbeam=h}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var m=new n.Scanbeam;m.Y=r,m.Next=u.Next,u.Next=m}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var h=this.m_PolyOuts[r];h.Pts=null,h=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var h=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,h!==null?h.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=h,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,h){if(!(r.NextInAEL===r.PrevInAEL||h.NextInAEL===h.PrevInAEL)){if(r.NextInAEL===h){var u=h.NextInAEL;u!==null&&(u.PrevInAEL=r);var m=r.PrevInAEL;m!==null&&(m.NextInAEL=h),h.PrevInAEL=m,h.NextInAEL=r,r.PrevInAEL=h,r.NextInAEL=u}else if(h.NextInAEL===r){var M=r.NextInAEL;M!==null&&(M.PrevInAEL=h);var I=h.PrevInAEL;I!==null&&(I.NextInAEL=r),r.PrevInAEL=I,r.NextInAEL=h,h.PrevInAEL=r,h.NextInAEL=M}else{var F=r.NextInAEL,q=r.PrevInAEL;r.NextInAEL=h.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=h.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),h.NextInAEL=F,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=h),h.PrevInAEL=q,h.PrevInAEL!==null&&(h.PrevInAEL.NextInAEL=h)}r.PrevInAEL===null?this.m_ActiveEdges=r:h.PrevInAEL===null&&(this.m_ActiveEdges=h)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var h=r.PrevInAEL,u=r.NextInAEL;h===null&&u===null&&r!==this.m_ActiveEdges||(h!==null?h.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=h),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var h=new n.Maxima;if(h.X=r,this.m_Maxima===null)this.m_Maxima=h,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)h.Next=this.m_Maxima,h.Prev=null,this.m_Maxima=h;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;h.Next=u.Next,h.Prev=u,u.Next!==null&&(u.Next.Prev=h),u.Next=h}},n.Clipper.prototype.Execute=function(){var r=arguments,h=r.length,u=r[1]instanceof n.PolyTree;if(h===4&&!u){var m=r[0],M=r[1],I=r[2],F=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(M),this.m_SubjFillType=I,this.m_ClipFillType=F,this.m_ClipType=m,this.m_UsingPolyTree=!1;try{var q=this.ExecuteInternal();q&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return q}else if(h===4&&u){var m=r[0],J=r[1],I=r[2],F=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=I,this.m_ClipFillType=F,this.m_ClipType=m,this.m_UsingPolyTree=!0;try{var q=this.ExecuteInternal();q&&this.BuildResult2(J)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return q}else if(h===2&&!u){var m=r[0],M=r[1];return this.Execute(m,M,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(h===2&&u){var m=r[0],J=r[1];return this.Execute(m,J,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var h=r.FirstLeft;h!==null&&(h.IsHole===r.IsHole||h.Pts===null);)h=h.FirstLeft;r.FirstLeft=h}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},h={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(h)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(h.v))return!1;this.ProcessEdgesAtTopOfScanbeam(h.v),r.v=h.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,m,M;for(m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,h=this.m_PolyOuts.length;r<h;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,h,u){var m=new n.Join;m.OutPt1=r,m.OutPt2=h,m.OffPt.X=u.X,m.OffPt.Y=u.Y,n.use_xyz&&(m.OffPt.Z=u.Z),this.m_Joins.push(m)},n.Clipper.prototype.AddGhostJoin=function(r,h){var u=new n.Join;u.OutPt1=r,u.OffPt.X=h.X,u.OffPt.Y=h.Y,n.use_xyz&&(u.OffPt.Z=h.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,h,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(h.Bot,h.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var h={},u,m;this.PopLocalMinima(r,h);){u=h.v.LeftBound,m=h.v.RightBound;var M=null;if(u===null?(this.InsertEdgeIntoAEL(m,null),this.SetWindingCount(m),this.IsContributing(m)&&(M=this.AddOutPt(m,m.Bot))):m===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(M=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(m,u),this.SetWindingCount(u),m.WindCnt=u.WindCnt,m.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(M=this.AddLocalMinPoly(u,m,u.Bot)),this.InsertScanbeam(u.Top.Y)),m!==null&&(n.ClipperBase.IsHorizontal(m)?(m.NextInLML!==null&&this.InsertScanbeam(m.NextInLML.Top.Y),this.AddEdgeToSEL(m)):this.InsertScanbeam(m.Top.Y)),!(u===null||m===null)){if(M!==null&&n.ClipperBase.IsHorizontal(m)&&this.m_GhostJoins.length>0&&m.WindDelta!==0)for(var I=0,F=this.m_GhostJoins.length;I<F;I++){var q=this.m_GhostJoins[I];this.HorzSegmentsOverlap(q.OutPt1.Pt.X,q.OffPt.X,m.Bot.X,m.Top.X)&&this.AddJoin(q.OutPt1,M,q.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var J=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(M,J,u.Top)}if(u.NextInAEL!==m){if(m.OutIdx>=0&&m.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(m.PrevInAEL.Curr,m.PrevInAEL.Top,m.Curr,m.Top,this.m_UseFullRange)&&m.WindDelta!==0&&m.PrevInAEL.WindDelta!==0){var J=this.AddOutPt(m.PrevInAEL,m.Bot);this.AddJoin(M,J,m.Top)}var at=u.NextInAEL;if(at!==null)for(;at!==m;)this.IntersectEdges(m,at,u.Curr),at=at.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,h){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(h===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(h===null&&(h=this.m_ActiveEdges);h.NextInAEL!==null&&!this.E2InsertsBeforeE1(h.NextInAEL,r);)h=h.NextInAEL;r.NextInAEL=h.NextInAEL,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=r),r.PrevInAEL=h,h.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,h){return h.Curr.X===r.Curr.X?h.Top.Y>r.Top.Y?h.Top.X<n.Clipper.TopX(r,h.Top.Y):r.Top.X>n.Clipper.TopX(h,r.Top.Y):h.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var h,u;switch(r.PolyTyp===n.PolyType.ptSubject?(h=this.m_SubjFillType,u=this.m_ClipFillType):(h=this.m_ClipFillType,u=this.m_SubjFillType),h){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var h=r.PrevInAEL;h!==null&&(h.PolyTyp!==r.PolyTyp||h.WindDelta===0);)h=h.PrevInAEL;if(h===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,h=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var m=!0,M=h.PrevInAEL;M!==null;)M.PolyTyp===h.PolyTyp&&M.WindDelta!==0&&(m=!m),M=M.PrevInAEL;r.WindCnt=m?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=h.WindCnt2,h=h.NextInAEL}else h.WindCnt*h.WindDelta<0?Math.abs(h.WindCnt)>1?h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=h.WindCnt<0?h.WindCnt-1:h.WindCnt+1:h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;h!==r;)h.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),h=h.NextInAEL;else for(;h!==r;)r.WindCnt2+=h.WindDelta,h=h.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var h=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),h.NextInSEL=null,h.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,h){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(h.NextInSEL===null&&h.PrevInSEL===null)){if(r.NextInSEL===h){var u=h.NextInSEL;u!==null&&(u.PrevInSEL=r);var m=r.PrevInSEL;m!==null&&(m.NextInSEL=h),h.PrevInSEL=m,h.NextInSEL=r,r.PrevInSEL=h,r.NextInSEL=u}else if(h.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=h);var m=h.PrevInSEL;m!==null&&(m.NextInSEL=r),r.PrevInSEL=m,r.NextInSEL=h,h.PrevInSEL=r,h.NextInSEL=u}else{var u=r.NextInSEL,m=r.PrevInSEL;r.NextInSEL=h.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=h.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),h.NextInSEL=u,h.NextInSEL!==null&&(h.NextInSEL.PrevInSEL=h),h.PrevInSEL=m,h.PrevInSEL!==null&&(h.PrevInSEL.NextInSEL=h)}r.PrevInSEL===null?this.m_SortedEdges=r:h.PrevInSEL===null&&(this.m_SortedEdges=h)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,h,u){this.AddOutPt(r,u),h.WindDelta===0&&this.AddOutPt(h,u),r.OutIdx===h.OutIdx?(r.OutIdx=-1,h.OutIdx=-1):r.OutIdx<h.OutIdx?this.AppendPolygon(r,h):this.AppendPolygon(h,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,h,u){var m,M,I;if(n.ClipperBase.IsHorizontal(h)||r.Dx>h.Dx?(m=this.AddOutPt(r,u),h.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,h.Side=n.EdgeSide.esRight,M=r,M.PrevInAEL===h?I=h.PrevInAEL:I=M.PrevInAEL):(m=this.AddOutPt(h,u),r.OutIdx=h.OutIdx,r.Side=n.EdgeSide.esRight,h.Side=n.EdgeSide.esLeft,M=h,M.PrevInAEL===r?I=r.PrevInAEL:I=M.PrevInAEL),I!==null&&I.OutIdx>=0&&I.Top.Y<u.Y&&M.Top.Y<u.Y){var F=n.Clipper.TopX(I,u.Y),q=n.Clipper.TopX(M,u.Y);if(F===q&&M.WindDelta!==0&&I.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(F,u.Y),I.Top,new n.IntPoint2(q,u.Y),M.Top,this.m_UseFullRange)){var J=this.AddOutPt(I,u);this.AddJoin(m,J,M.Top)}}return m},n.Clipper.prototype.AddOutPt=function(r,h){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var m=new n.OutPt;return u.Pts=m,m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=m,m.Prev=m,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,m}else{var u=this.m_PolyOuts[r.OutIdx],M=u.Pts,I=r.Side===n.EdgeSide.esLeft;if(I&&n.IntPoint.op_Equality(h,M.Pt))return M;if(!I&&n.IntPoint.op_Equality(h,M.Prev.Pt))return M.Prev;var m=new n.OutPt;return m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=M,m.Prev=M.Prev,m.Prev.Next=m,M.Prev=m,I&&(u.Pts=m),m}},n.Clipper.prototype.GetLastOutPt=function(r){var h=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?h.Pts:h.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,h){var u=new n.IntPoint1(r.Value);r.Value.X=h.Value.X,r.Value.Y=h.Value.Y,n.use_xyz&&(r.Value.Z=h.Value.Z),h.Value.X=u.X,h.Value.Y=u.Y,n.use_xyz&&(h.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,h,u,m){var M;return r>h&&(M=r,r=h,h=M),u>m&&(M=u,u=m,m=M),r<m&&u<h},n.Clipper.prototype.SetHoleState=function(r,h){for(var u=r.PrevInAEL,m=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(m===null?m=u:m.OutIdx===u.OutIdx&&(m=null)),u=u.PrevInAEL;m===null?(h.FirstLeft=null,h.IsHole=!1):(h.FirstLeft=this.m_PolyOuts[m.OutIdx],h.IsHole=!h.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,h){return r.Y===h.Y?n.ClipperBase.horizontal:(h.X-r.X)/(h.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,h){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var m=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var M=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=h.Prev;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Prev;var I=Math.abs(this.GetDx(h.Pt,u.Pt));for(u=h.Next;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Next;var F=Math.abs(this.GetDx(h.Pt,u.Pt));return Math.max(m,M)===Math.max(I,F)&&Math.min(m,M)===Math.min(I,F)?this.Area(r)>0:m>=I&&m>=F||M>=I&&M>=F},n.Clipper.prototype.GetBottomPt=function(r){for(var h=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,h=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(h=null,r=u):u.Next!==r&&u.Prev!==r&&(h=u)),u=u.Next;if(h!==null)for(;h!==u;)for(this.FirstIsBottomPt(u,h)||(r=h),h=h.Next;n.IntPoint.op_Inequality(h.Pt,r.Pt);)h=h.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,h){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),h.BottomPt===null&&(h.BottomPt=this.GetBottomPt(h.Pts));var u=r.BottomPt,m=h.BottomPt;return u.Pt.Y>m.Pt.Y?r:u.Pt.Y<m.Pt.Y?h:u.Pt.X<m.Pt.X?r:u.Pt.X>m.Pt.X||u.Next===u?h:m.Next===m||this.FirstIsBottomPt(u,m)?r:h},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,h){do if(r=r.FirstLeft,r===h)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var h=this.m_PolyOuts[r];h!==this.m_PolyOuts[h.Idx];)h=this.m_PolyOuts[h.Idx];return h},n.Clipper.prototype.AppendPolygon=function(r,h){var u=this.m_PolyOuts[r.OutIdx],m=this.m_PolyOuts[h.OutIdx],M;this.OutRec1RightOfOutRec2(u,m)?M=m:this.OutRec1RightOfOutRec2(m,u)?M=u:M=this.GetLowermostRec(u,m);var I=u.Pts,F=I.Prev,q=m.Pts,J=q.Prev;r.Side===n.EdgeSide.esLeft?h.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(q),q.Next=I,I.Prev=q,F.Next=J,J.Prev=F,u.Pts=J):(J.Next=I,I.Prev=J,q.Prev=F,F.Next=q,u.Pts=q):h.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(q),F.Next=J,J.Prev=F,q.Next=I,I.Prev=q):(F.Next=q,q.Prev=F,I.Prev=J,J.Next=I),u.BottomPt=null,M===m&&(m.FirstLeft!==u&&(u.FirstLeft=m.FirstLeft),u.IsHole=m.IsHole),m.Pts=null,m.BottomPt=null,m.FirstLeft=u;var at=r.OutIdx,bt=h.OutIdx;r.OutIdx=-1,h.OutIdx=-1;for(var xt=this.m_ActiveEdges;xt!==null;){if(xt.OutIdx===bt){xt.OutIdx=at,xt.Side=r.Side;break}xt=xt.NextInAEL}m.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var h,u;h=r;do u=h.Next,h.Next=h.Prev,h.Prev=u,h=u;while(h!==r)}},n.Clipper.SwapSides=function(r,h){var u=r.Side;r.Side=h.Side,h.Side=u},n.Clipper.SwapPolyIndexes=function(r,h){var u=r.OutIdx;r.OutIdx=h.OutIdx,h.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,h,u){var m=r.OutIdx>=0,M=h.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,h),n.use_lines&&(r.WindDelta===0||h.WindDelta===0)){if(r.WindDelta===0&&h.WindDelta===0)return;r.PolyTyp===h.PolyTyp&&r.WindDelta!==h.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?M&&(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):m&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)):r.PolyTyp!==h.PolyTyp&&(r.WindDelta===0&&Math.abs(h.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||h.WindCnt2===0)?(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):h.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)));return}if(r.PolyTyp===h.PolyTyp)if(this.IsEvenOddFillType(r)){var I=r.WindCnt;r.WindCnt=h.WindCnt,h.WindCnt=I}else r.WindCnt+h.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=h.WindDelta,h.WindCnt-r.WindDelta===0?h.WindCnt=-h.WindCnt:h.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(h)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=h.WindDelta,this.IsEvenOddFillType(r)?h.WindCnt2=h.WindCnt2===0?1:0:h.WindCnt2-=r.WindDelta;var F,q,J,at;r.PolyTyp===n.PolyType.ptSubject?(F=this.m_SubjFillType,J=this.m_ClipFillType):(F=this.m_ClipFillType,J=this.m_SubjFillType),h.PolyTyp===n.PolyType.ptSubject?(q=this.m_SubjFillType,at=this.m_ClipFillType):(q=this.m_ClipFillType,at=this.m_SubjFillType);var bt,xt;switch(F){case n.PolyFillType.pftPositive:bt=r.WindCnt;break;case n.PolyFillType.pftNegative:bt=-r.WindCnt;break;default:bt=Math.abs(r.WindCnt);break}switch(q){case n.PolyFillType.pftPositive:xt=h.WindCnt;break;case n.PolyFillType.pftNegative:xt=-h.WindCnt;break;default:xt=Math.abs(h.WindCnt);break}if(m&&M)bt!==0&&bt!==1||xt!==0&&xt!==1||r.PolyTyp!==h.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,h,u):(this.AddOutPt(r,u),this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(m)(xt===0||xt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(M)(bt===0||bt===1)&&(this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if((bt===0||bt===1)&&(xt===0||xt===1)){var Et,jt;switch(J){case n.PolyFillType.pftPositive:Et=r.WindCnt2;break;case n.PolyFillType.pftNegative:Et=-r.WindCnt2;break;default:Et=Math.abs(r.WindCnt2);break}switch(at){case n.PolyFillType.pftPositive:jt=h.WindCnt2;break;case n.PolyFillType.pftNegative:jt=-h.WindCnt2;break;default:jt=Math.abs(h.WindCnt2);break}if(r.PolyTyp!==h.PolyTyp)this.AddLocalMinPoly(r,h,u);else if(bt===1&&xt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Et>0&&jt>0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctUnion:Et<=0&&jt<=0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Et>0&&jt>0||r.PolyTyp===n.PolyType.ptSubject&&Et<=0&&jt<=0)&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,h,u);break}else n.Clipper.SwapSides(r,h)}},n.Clipper.prototype.DeleteFromSEL=function(r){var h=r.PrevInSEL,u=r.NextInSEL;h===null&&u===null&&r!==this.m_SortedEdges||(h!==null?h.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=h),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,h){r.Bot.X<r.Top.X?(h.Left=r.Bot.X,h.Right=r.Top.X,h.Dir=n.Direction.dLeftToRight):(h.Left=r.Top.X,h.Right=r.Bot.X,h.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var h={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,h);for(var u=h.Dir,m=h.Left,M=h.Right,I=r.WindDelta===0,F=r,q=null;F.NextInLML!==null&&n.ClipperBase.IsHorizontal(F.NextInLML);)F=F.NextInLML;F.NextInLML===null&&(q=this.GetMaximaPair(F));var J=this.m_Maxima;if(J!==null)if(u===n.Direction.dLeftToRight){for(;J!==null&&J.X<=r.Bot.X;)J=J.Next;J!==null&&J.X>=F.Top.X&&(J=null)}else{for(;J.Next!==null&&J.Next.X<r.Bot.X;)J=J.Next;J.X<=F.Top.X&&(J=null)}for(var at=null;;){for(var bt=r===F,xt=this.GetNextInAEL(r,u);xt!==null;){if(J!==null)if(u===n.Direction.dLeftToRight)for(;J!==null&&J.X<xt.Curr.X;)r.OutIdx>=0&&!I&&this.AddOutPt(r,new n.IntPoint2(J.X,r.Bot.Y)),J=J.Next;else for(;J!==null&&J.X>xt.Curr.X;)r.OutIdx>=0&&!I&&this.AddOutPt(r,new n.IntPoint2(J.X,r.Bot.Y)),J=J.Prev;if(u===n.Direction.dLeftToRight&&xt.Curr.X>M||u===n.Direction.dRightToLeft&&xt.Curr.X<m||xt.Curr.X===r.Top.X&&r.NextInLML!==null&&xt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!I){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(xt.Curr,r,xt):this.SetZ(xt.Curr,xt,r)),at=this.AddOutPt(r,xt.Curr);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var jt=this.GetLastOutPt(Et);this.AddJoin(jt,at,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(at,r.Bot)}if(xt===q&&bt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,q,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(q);return}if(u===n.Direction.dLeftToRight){var he=new n.IntPoint2(xt.Curr.X,r.Curr.Y);this.IntersectEdges(r,xt,he)}else{var he=new n.IntPoint2(xt.Curr.X,r.Curr.Y);this.IntersectEdges(xt,r,he)}var ye=this.GetNextInAEL(xt,u);this.SwapPositionsInAEL(r,xt),xt=ye}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),h={Dir:u,Left:m,Right:M},this.GetHorzDirection(r,h),u=h.Dir,m=h.Left,M=h.Right}if(r.OutIdx>=0&&at===null){at=this.GetLastOutPt(r);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var jt=this.GetLastOutPt(Et);this.AddJoin(jt,at,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(at,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(at=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Be=r.PrevInAEL,ye=r.NextInAEL;if(Be!==null&&Be.Curr.X===r.Bot.X&&Be.Curr.Y===r.Bot.Y&&Be.WindDelta===0&&Be.OutIdx>=0&&Be.Curr.Y>Be.Top.Y&&n.ClipperBase.SlopesEqual3(r,Be,this.m_UseFullRange)){var jt=this.AddOutPt(Be,r.Bot);this.AddJoin(at,jt,r.Top)}else if(ye!==null&&ye.Curr.X===r.Bot.X&&ye.Curr.Y===r.Bot.Y&&ye.WindDelta!==0&&ye.OutIdx>=0&&ye.Curr.Y>ye.Top.Y&&n.ClipperBase.SlopesEqual3(r,ye,this.m_UseFullRange)){var jt=this.AddOutPt(ye,r.Bot);this.AddJoin(at,jt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,h){return h===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,h){return r!==null&&r.Top.Y===h&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,h){return r.Top.Y===h&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var h=this.GetMaximaPair(r);return h===null||h.OutIdx===n.ClipperBase.Skip||h.NextInAEL===h.PrevInAEL&&!n.ClipperBase.IsHorizontal(h)?null:h},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var h=this.m_ActiveEdges;for(this.m_SortedEdges=h;h!==null;)h.PrevInSEL=h.PrevInAEL,h.NextInSEL=h.NextInAEL,h.Curr.X=n.Clipper.TopX(h,r),h=h.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,h=this.m_SortedEdges;h.NextInSEL!==null;){var m=h.NextInSEL,M=new n.IntPoint0;if(h.Curr.X>m.Curr.X){this.IntersectPoint(h,m,M),M.Y<r&&(M=new n.IntPoint2(n.Clipper.TopX(h,r),r));var I=new n.IntersectNode;I.Edge1=h,I.Edge2=m,I.Pt.X=M.X,I.Pt.Y=M.Y,n.use_xyz&&(I.Pt.Z=M.Z),this.m_IntersectList.push(I),this.SwapPositionsInSEL(h,m),u=!0}else h=m}if(h.PrevInSEL!==null)h.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,h){return h.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,h=0;h<r;h++){if(!this.EdgesAdjacent(this.m_IntersectList[h])){for(var u=h+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var m=this.m_IntersectList[h];this.m_IntersectList[h]=this.m_IntersectList[u],this.m_IntersectList[u]=m}this.SwapPositionsInSEL(this.m_IntersectList[h].Edge1,this.m_IntersectList[h].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,h=this.m_IntersectList.length;r<h;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var qt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Ae=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},Ze=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Ue=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=qt:s.chromium?n.Clipper.Round=Ze:s.safari?n.Clipper.Round=Ue:n.Clipper.Round=Ae,n.Clipper.TopX=function(r,h){return h===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(h-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,h,u){u.X=0,u.Y=0;var m,M;if(r.Dx===h.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(h)?u.Y=h.Bot.Y:(M=h.Bot.Y-h.Bot.X/h.Dx,u.Y=n.Clipper.Round(u.X/h.Dx+M));else if(h.Delta.X===0)u.X=h.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(m=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+m));else{m=r.Bot.X-r.Bot.Y*r.Dx,M=h.Bot.X-h.Bot.Y*h.Dx;var I=(M-m)/(r.Dx-h.Dx);u.Y=n.Clipper.Round(I),Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.Round(r.Dx*I+m):u.X=n.Clipper.Round(h.Dx*I+M)}if(u.Y<r.Top.Y||u.Y<h.Top.Y){if(r.Top.Y>h.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(h,r.Top.Y),u.X<r.Top.X;u.Y=h.Top.Y,Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(h,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(h.Dx)?u.X=n.Clipper.TopX(h,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var h=this.m_ActiveEdges;h!==null;){var u=this.IsMaxima(h,r);if(u){var m=this.GetMaximaPairEx(h);u=m===null||!n.ClipperBase.IsHorizontal(m)}if(u){this.StrictlySimple&&this.InsertMaxima(h.Top.X);var M=h.PrevInAEL;this.DoMaxima(h),M===null?h=this.m_ActiveEdges:h=M.NextInAEL}else{if(this.IsIntermediate(h,r)&&n.ClipperBase.IsHorizontal(h.NextInLML)?(h=this.UpdateEdgeIntoAEL(h),h.OutIdx>=0&&this.AddOutPt(h,h.Bot),this.AddEdgeToSEL(h)):(h.Curr.X=n.Clipper.TopX(h,r),h.Curr.Y=r),n.use_xyz&&(h.Top.Y===r?h.Curr.Z=h.Top.Z:h.Bot.Y===r?h.Curr.Z=h.Bot.Z:h.Curr.Z=0),this.StrictlySimple){var M=h.PrevInAEL;if(h.OutIdx>=0&&h.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===h.Curr.X&&M.WindDelta!==0){var I=new n.IntPoint1(h.Curr);n.use_xyz&&this.SetZ(I,M,h);var F=this.AddOutPt(M,I),q=this.AddOutPt(h,I);this.AddJoin(F,q,I)}}h=h.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,h=this.m_ActiveEdges;h!==null;){if(this.IsIntermediate(h,r)){var F=null;h.OutIdx>=0&&(F=this.AddOutPt(h,h.Top)),h=this.UpdateEdgeIntoAEL(h);var M=h.PrevInAEL,J=h.NextInAEL;if(M!==null&&M.Curr.X===h.Bot.X&&M.Curr.Y===h.Bot.Y&&F!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,M.Curr,M.Top,this.m_UseFullRange)&&h.WindDelta!==0&&M.WindDelta!==0){var q=this.AddOutPt(ePrev2,h.Bot);this.AddJoin(F,q,h.Top)}else if(J!==null&&J.Curr.X===h.Bot.X&&J.Curr.Y===h.Bot.Y&&F!==null&&J.OutIdx>=0&&J.Curr.Y===J.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,J.Curr,J.Top,this.m_UseFullRange)&&h.WindDelta!==0&&J.WindDelta!==0){var q=this.AddOutPt(J,h.Bot);this.AddJoin(F,q,h.Top)}}h=h.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var h=this.GetMaximaPairEx(r);if(h===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==h;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&h.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(h)):r.OutIdx>=0&&h.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,h,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(h)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),h.OutIdx>=0&&(this.AddOutPt(h,r.Top),h.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(h)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var h=0,u=r.length;h<u;h++)r[h].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var h=0,u=r;do h++,u=u.Next;while(u!==r);return h},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];if(m.Pts!==null){var M=m.Pts.Prev,I=this.PointCount(M);if(!(I<2)){for(var F=new Array(I),q=0;q<I;q++)F[q]=M.Pt,M=M.Prev;r.push(F)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h],M=this.PointCount(m.Pts);if(!(m.IsOpen&&M<2||!m.IsOpen&&M<3)){this.FixHoleLinkage(m);var I=new n.PolyNode;r.m_AllPolys.push(I),m.PolyNode=I,I.m_polygon.length=M;for(var F=m.Pts.Prev,q=0;q<M;q++)I.m_polygon[q]=F.Pt,F=F.Prev}}for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];m.PolyNode!==null&&(m.IsOpen?(m.PolyNode.IsOpen=!0,r.AddChild(m.PolyNode)):m.FirstLeft!==null&&m.FirstLeft.PolyNode!==null?m.FirstLeft.PolyNode.AddChild(m.PolyNode):r.AddChild(m.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var h=r.Pts,u=h.Prev;h!==u;)if(h=h.Next,n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)){h===u&&(u=h.Prev);var m=h.Prev;m.Next=h.Next,h.Next.Prev=m,h=m}h===h.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var h=null;r.BottomPt=null;for(var u=r.Pts,m=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!m||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))h=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===h)break;h===null&&(h=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,h){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,h?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,h,u,m,M){return r<h?u<m?(M.Left=Math.max(r,u),M.Right=Math.min(h,m)):(M.Left=Math.max(r,m),M.Right=Math.min(h,u)):u<m?(M.Left=Math.max(h,u),M.Right=Math.min(r,m)):(M.Left=Math.max(h,m),M.Right=Math.min(r,u)),M.Left<M.Right},n.Clipper.prototype.JoinHorz=function(r,h,u,m,M,I){var F=r.Pt.X>h.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,q=u.Pt.X>m.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(F===q)return!1;if(F===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=M.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;I&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,!I),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,!I))}else{for(;r.Next.Pt.X>=M.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;!I&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,I),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,I))}if(q===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=M.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;I&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,!I),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,!I))}else{for(;u.Next.Pt.X>=M.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;!I&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,I),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,I))}return F===n.Direction.dLeftToRight===I?(r.Prev=u,u.Next=r,h.Next=m,m.Prev=h):(r.Next=u,u.Prev=r,h.Prev=m,m.Next=h),!0},n.Clipper.prototype.JoinPoints=function(r,h,u){var m=r.OutPt1,M=new n.OutPt,I=r.OutPt2,F=new n.OutPt,q=r.OutPt1.Pt.Y===r.OffPt.Y;if(q&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(h!==u)return!1;for(M=r.OutPt1.Next;M!==m&&n.IntPoint.op_Equality(M.Pt,r.OffPt);)M=M.Next;var J=M.Pt.Y>r.OffPt.Y;for(F=r.OutPt2.Next;F!==I&&n.IntPoint.op_Equality(F.Pt,r.OffPt);)F=F.Next;var at=F.Pt.Y>r.OffPt.Y;return J===at?!1:J?(M=this.DupOutPt(m,!1),F=this.DupOutPt(I,!0),m.Prev=I,I.Next=m,M.Next=F,F.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),F=this.DupOutPt(I,!1),m.Next=I,I.Prev=m,M.Prev=F,F.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}else if(q){for(M=m;m.Prev.Pt.Y===m.Pt.Y&&m.Prev!==M&&m.Prev!==I;)m=m.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==m&&M.Next!==I;)M=M.Next;if(M.Next===m||M.Next===I)return!1;for(F=I;I.Prev.Pt.Y===I.Pt.Y&&I.Prev!==F&&I.Prev!==M;)I=I.Prev;for(;F.Next.Pt.Y===F.Pt.Y&&F.Next!==I&&F.Next!==m;)F=F.Next;if(F.Next===I||F.Next===m)return!1;var bt={Left:null,Right:null};if(!this.GetOverlap(m.Pt.X,M.Pt.X,I.Pt.X,F.Pt.X,bt))return!1;var xt=bt.Left,Et=bt.Right,jt=new n.IntPoint0,he;return m.Pt.X>=xt&&m.Pt.X<=Et?(jt.X=m.Pt.X,jt.Y=m.Pt.Y,n.use_xyz&&(jt.Z=m.Pt.Z),he=m.Pt.X>M.Pt.X):I.Pt.X>=xt&&I.Pt.X<=Et?(jt.X=I.Pt.X,jt.Y=I.Pt.Y,n.use_xyz&&(jt.Z=I.Pt.Z),he=I.Pt.X>F.Pt.X):M.Pt.X>=xt&&M.Pt.X<=Et?(jt.X=M.Pt.X,jt.Y=M.Pt.Y,n.use_xyz&&(jt.Z=M.Pt.Z),he=M.Pt.X>m.Pt.X):(jt.X=F.Pt.X,jt.Y=F.Pt.Y,n.use_xyz&&(jt.Z=F.Pt.Z),he=F.Pt.X>I.Pt.X),r.OutPt1=m,r.OutPt2=I,this.JoinHorz(m,M,I,F,jt,he)}else{for(M=m.Next;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Next;var ye=M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange);if(ye){for(M=m.Prev;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Prev;if(M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange))return!1}for(F=I.Next;n.IntPoint.op_Equality(F.Pt,I.Pt)&&F!==I;)F=F.Next;var Be=F.Pt.Y>I.Pt.Y||!n.ClipperBase.SlopesEqual4(I.Pt,F.Pt,r.OffPt,this.m_UseFullRange);if(Be){for(F=I.Prev;n.IntPoint.op_Equality(F.Pt,I.Pt)&&F!==I;)F=F.Prev;if(F.Pt.Y>I.Pt.Y||!n.ClipperBase.SlopesEqual4(I.Pt,F.Pt,r.OffPt,this.m_UseFullRange))return!1}return M===m||F===I||M===F||h===u&&ye===Be?!1:ye?(M=this.DupOutPt(m,!1),F=this.DupOutPt(I,!0),m.Prev=I,I.Next=m,M.Next=F,F.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),F=this.DupOutPt(I,!1),m.Next=I,I.Prev=m,M.Prev=F,F.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}},n.Clipper.GetBounds=function(r){for(var h=0,u=r.length;h<u&&r[h].length===0;)h++;if(h===u)return new n.IntRect(0,0,0,0);var m=new n.IntRect;for(m.left=r[h][0].X,m.right=m.left,m.top=r[h][0].Y,m.bottom=m.top;h<u;h++)for(var M=0,I=r[h].length;M<I;M++)r[h][M].X<m.left?m.left=r[h][M].X:r[h][M].X>m.right&&(m.right=r[h][M].X),r[h][M].Y<m.top?m.top=r[h][M].Y:r[h][M].Y>m.bottom&&(m.bottom=r[h][M].Y);return m},n.Clipper.prototype.GetBounds2=function(r){var h=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==h;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,h){var u=0,m=h.length;if(m<3)return 0;for(var M=h[0],I=1;I<=m;++I){var F=I===m?h[0]:h[I];if(F.Y===r.Y&&(F.X===r.X||M.Y===r.Y&&F.X>r.X==M.X<r.X))return-1;if(M.Y<r.Y!=F.Y<r.Y){if(M.X>=r.X)if(F.X>r.X)u=1-u;else{var q=(M.X-r.X)*(F.Y-r.Y)-(F.X-r.X)*(M.Y-r.Y);if(q===0)return-1;q>0==F.Y>M.Y&&(u=1-u)}else if(F.X>r.X){var q=(M.X-r.X)*(F.Y-r.Y)-(F.X-r.X)*(M.Y-r.Y);if(q===0)return-1;q>0==F.Y>M.Y&&(u=1-u)}}M=F}return u},n.Clipper.prototype.PointInPolygon=function(r,h){var u=0,m=h,M=r.X,I=r.Y,F=h.Pt.X,q=h.Pt.Y;do{h=h.Next;var J=h.Pt.X,at=h.Pt.Y;if(at===I&&(J===M||q===I&&J>M==F<M))return-1;if(q<I!=at<I){if(F>=M)if(J>M)u=1-u;else{var bt=(F-M)*(at-I)-(J-M)*(q-I);if(bt===0)return-1;bt>0==at>q&&(u=1-u)}else if(J>M){var bt=(F-M)*(at-I)-(J-M)*(q-I);if(bt===0)return-1;bt>0==at>q&&(u=1-u)}}F=J,q=at}while(m!==h);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,h){var u=r;do{var m=this.PointInPolygon(u.Pt,h);if(m>=0)return m>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,h){for(var u,m,M=0,I=this.m_PolyOuts.length;M<I;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&this.Poly2ContainsPoly1(u.Pts,h.Pts)&&(u.FirstLeft=h)},n.Clipper.prototype.FixupFirstLefts2=function(r,h){for(var u=h.FirstLeft,m,M,I=0,F=this.m_PolyOuts.length;I<F;I++)m=this.m_PolyOuts[I],!(m.Pts===null||m===h||m===r)&&(M=n.Clipper.ParseFirstLeft(m.FirstLeft),!(M!==u&&M!==r&&M!==h)&&(this.Poly2ContainsPoly1(m.Pts,r.Pts)?m.FirstLeft=r:this.Poly2ContainsPoly1(m.Pts,h.Pts)?m.FirstLeft=h:(m.FirstLeft===r||m.FirstLeft===h)&&(m.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,h){for(var u,m,M=0,I=this.m_PolyOuts.length;M<I;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&(u.FirstLeft=h)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,h=this.m_Joins.length;r<h;r++){var u=this.m_Joins[r],m=this.GetOutRec(u.OutPt1.Idx),M=this.GetOutRec(u.OutPt2.Idx);if(!(m.Pts===null||M.Pts===null)&&!(m.IsOpen||M.IsOpen)){var I;m===M?I=m:this.OutRec1RightOfOutRec2(m,M)?I=M:this.OutRec1RightOfOutRec2(M,m)?I=m:I=this.GetLowermostRec(m,M),this.JoinPoints(u,m,M)&&(m===M?(m.Pts=u.OutPt1,m.BottomPt=null,M=this.CreateOutRec(),M.Pts=u.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,m.Pts)?(M.IsHole=!m.IsHole,M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,m),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(m.Pts,M.Pts)?(M.IsHole=m.IsHole,m.IsHole=!M.IsHole,M.FirstLeft=m.FirstLeft,m.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,M),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):(M.IsHole=m.IsHole,M.FirstLeft=m.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(m,M))):(M.Pts=null,M.BottomPt=null,M.Idx=m.Idx,m.IsHole=I.IsHole,I===M&&(m.FirstLeft=M.FirstLeft),M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,m)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var h=r.Pts;do h.Idx=r.Idx,h=h.Prev;while(h!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var h=this.m_PolyOuts[r++],u=h.Pts;if(!(u===null||h.IsOpen))do{for(var m=u.Next;m!==h.Pts;){if(n.IntPoint.op_Equality(u.Pt,m.Pt)&&m.Next!==u&&m.Prev!==u){var M=u.Prev,I=m.Prev;u.Prev=I,I.Next=u,m.Prev=M,M.Next=m,h.Pts=u;var F=this.CreateOutRec();F.Pts=m,this.UpdateOutPtIdxs(F),this.Poly2ContainsPoly1(F.Pts,h.Pts)?(F.IsHole=!h.IsHole,F.FirstLeft=h,this.m_UsingPolyTree&&this.FixupFirstLefts2(F,h)):this.Poly2ContainsPoly1(h.Pts,F.Pts)?(F.IsHole=h.IsHole,h.IsHole=!F.IsHole,F.FirstLeft=h.FirstLeft,h.FirstLeft=F,this.m_UsingPolyTree&&this.FixupFirstLefts2(h,F)):(F.IsHole=h.IsHole,F.FirstLeft=h.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(h,F)),m=u}m=m.Next}u=u.Next}while(u!==h.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var h=r.length;if(h<3)return 0;for(var u=0,m=0,M=h-1;m<h;++m)u+=(r[M].X+r[m].X)*(r[M].Y-r[m].Y),M=m;return-u*.5},n.Clipper.prototype.Area=function(r){var h=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==h);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,h){var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPath(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.SimplifyPolygons=function(r,h){typeof h>"u"&&(h=n.PolyFillType.pftEvenOdd);var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPaths(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.DistanceSqrd=function(r,h){var u=r.X-h.X,m=r.Y-h.Y;return u*u+m*m},n.Clipper.DistanceFromLineSqrd=function(r,h,u){var m=h.Y-u.Y,M=u.X-h.X,I=m*h.X+M*h.Y;return I=m*r.X+M*r.Y-I,I*I/(m*m+M*M)},n.Clipper.SlopesNearCollinear=function(r,h,u,m){return Math.abs(r.X-h.X)>Math.abs(r.Y-h.Y)?r.X>h.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.X>r.X==h.X<u.X?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m:r.Y>h.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.Y>r.Y==h.Y<u.Y?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m},n.Clipper.PointsAreClose=function(r,h,u){var m=r.X-h.X,M=r.Y-h.Y;return m*m+M*M<=u},n.Clipper.ExcludeOp=function(r){var h=r.Prev;return h.Next=r.Next,r.Next.Prev=h,h.Idx=0,h},n.Clipper.CleanPolygon=function(r,h){typeof h>"u"&&(h=1.415);var u=r.length;if(u===0)return new Array;for(var m=new Array(u),M=0;M<u;++M)m[M]=new n.OutPt;for(var M=0;M<u;++M)m[M].Pt=r[M],m[M].Next=m[(M+1)%u],m[M].Next.Prev=m[M],m[M].Idx=0;for(var I=h*h,F=m[0];F.Idx===0&&F.Next!==F.Prev;)n.Clipper.PointsAreClose(F.Pt,F.Prev.Pt,I)?(F=n.Clipper.ExcludeOp(F),u--):n.Clipper.PointsAreClose(F.Prev.Pt,F.Next.Pt,I)?(n.Clipper.ExcludeOp(F.Next),F=n.Clipper.ExcludeOp(F),u-=2):n.Clipper.SlopesNearCollinear(F.Prev.Pt,F.Pt,F.Next.Pt,I)?(F=n.Clipper.ExcludeOp(F),u--):(F.Idx=1,F=F.Next);u<3&&(u=0);for(var q=new Array(u),M=0;M<u;++M)q[M]=new n.IntPoint1(F.Pt),F=F.Next;return m=null,q},n.Clipper.CleanPolygons=function(r,h){for(var u=new Array(r.length),m=0,M=r.length;m<M;m++)u[m]=n.Clipper.CleanPolygon(r[m],h);return u},n.Clipper.Minkowski=function(r,h,u,m){var M=m?1:0,I=r.length,F=h.length,q=new Array;if(u)for(var J=0;J<F;J++){for(var at=new Array(I),bt=0,xt=r.length,Et=r[bt];bt<xt;bt++,Et=r[bt])at[bt]=new n.IntPoint2(h[J].X+Et.X,h[J].Y+Et.Y);q.push(at)}else for(var J=0;J<F;J++){for(var at=new Array(I),bt=0,xt=r.length,Et=r[bt];bt<xt;bt++,Et=r[bt])at[bt]=new n.IntPoint2(h[J].X-Et.X,h[J].Y-Et.Y);q.push(at)}for(var jt=new Array,J=0;J<F-1+M;J++)for(var bt=0;bt<I;bt++){var he=new Array;he.push(q[J%F][bt%I]),he.push(q[(J+1)%F][bt%I]),he.push(q[(J+1)%F][(bt+1)%I]),he.push(q[J%F][(bt+1)%I]),n.Clipper.Orientation(he)||he.reverse(),jt.push(he)}return jt},n.Clipper.MinkowskiSum=function(r,h,u){if(h[0]instanceof Array){for(var M=h,F=new n.Paths,I=new n.Clipper,q=0;q<M.length;++q){var J=n.Clipper.Minkowski(r,M[q],!0,u);if(I.AddPaths(J,n.PolyType.ptSubject,!0),u){var m=n.Clipper.TranslatePath(M[q],r[0]);I.AddPath(m,n.PolyType.ptClip,!0)}}return I.Execute(n.ClipType.ctUnion,F,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),F}else{var m=h,M=n.Clipper.Minkowski(r,m,!0,u),I=new n.Clipper;return I.AddPaths(M,n.PolyType.ptSubject,!0),I.Execute(n.ClipType.ctUnion,M,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),M}},n.Clipper.TranslatePath=function(r,h){for(var u=new n.Path,m=0;m<r.length;m++)u.push(new n.IntPoint2(r[m].X+h.X,r[m].Y+h.Y));return u},n.Clipper.MinkowskiDiff=function(r,h){var u=n.Clipper.Minkowski(r,h,!1,!0),m=new n.Clipper;return m.AddPaths(u,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var h=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,h),h},n.Clipper.AddPolyNodeToPaths=function(r,h,u){var m=!0;switch(h){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:m=!r.IsOpen;break;default:break}r.m_polygon.length>0&&m&&u.push(r.m_polygon);for(var M=0,I=r.Childs(),F=I.length,q=I[M];M<F;M++,q=I[M])n.Clipper.AddPolyNodeToPaths(q,h,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var h=new n.Paths,u=0,m=r.ChildCount();u<m;u++)r.Childs()[u].IsOpen&&h.push(r.Childs()[u].m_polygon);return h},n.Clipper.ClosedPathsFromPolyTree=function(r){var h=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,h),h},xe(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,h){typeof r>"u"&&(r=2),typeof h>"u"&&(h=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=h,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,h,u){var m=r.length-1;if(!(m<0)){var M=new n.PolyNode;if(M.m_jointype=h,M.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;m>0&&n.IntPoint.op_Equality(r[0],r[m]);)m--;M.m_polygon.push(r[0]);for(var I=0,F=0,q=1;q<=m;q++)n.IntPoint.op_Inequality(M.m_polygon[I],r[q])&&(I++,M.m_polygon.push(r[q]),(r[q].Y>M.m_polygon[F].Y||r[q].Y===M.m_polygon[F].Y&&r[q].X<M.m_polygon[F].X)&&(F=I));if(!(u===n.EndType.etClosedPolygon&&I<2)&&(this.m_polyNodes.AddChild(M),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,F);else{var J=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[F].Y>J.Y||M.m_polygon[F].Y===J.Y&&M.m_polygon[F].X<J.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,F))}}},n.ClipperOffset.prototype.AddPaths=function(r,h,u){for(var m=0,M=r.length;m<M;m++)this.AddPath(r[m],h,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];(h.m_endtype===n.EndType.etClosedPolygon||h.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(h.m_polygon))&&h.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];h.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(h.m_polygon)&&h.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,h){var u=h.X-r.X,m=h.Y-r.Y;if(u===0&&m===0)return new n.DoublePoint2(0,0);var M=1/Math.sqrt(u*u+m*m);return u*=M,m*=M,new n.DoublePoint2(m,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var m;this.ArcTolerance<=0?m=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?m=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:m=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-m/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/M),this.m_cos=Math.cos(n.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];this.m_srcPoly=u.m_polygon;var I=this.m_srcPoly.length;if(!(I===0||r<=0&&(I<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,I===1){if(u.m_jointype===n.JoinType.jtRound)for(var F=1,q=0,J=1;J<=M;J++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+F*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+q*r)));var at=F;F=F*this.m_cos-this.m_sin*q,q=at*this.m_sin+q*this.m_cos}else for(var F=-1,q=-1,J=0;J<4;++J)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+F*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+q*r))),F<0?F=1:q<0?q=1:F=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var J=0;J<I-1;J++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[J],this.m_srcPoly[J+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[I-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[I-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var bt=I-1,J=0;J<I;J++)bt=this.OffsetPoint(J,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var bt=I-1,J=0;J<I;J++)bt=this.OffsetPoint(J,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var xt=this.m_normals[I-1],J=I-1;J>0;J--)this.m_normals[J]=new n.DoublePoint2(-this.m_normals[J-1].X,-this.m_normals[J-1].Y);this.m_normals[0]=new n.DoublePoint2(-xt.X,-xt.Y),bt=0;for(var J=I-1;J>=0;J--)bt=this.OffsetPoint(J,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var bt=0,J=1;J<I-1;++J)bt=this.OffsetPoint(J,bt,u.m_jointype);var Et;if(u.m_endtype===n.EndType.etOpenButt){var J=I-1;Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[J].X+this.m_normals[J].X*r),n.ClipperOffset.Round(this.m_srcPoly[J].Y+this.m_normals[J].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[J].X-this.m_normals[J].X*r),n.ClipperOffset.Round(this.m_srcPoly[J].Y-this.m_normals[J].Y*r)),this.m_destPoly.push(Et)}else{var J=I-1;bt=I-2,this.m_sinA=0,this.m_normals[J]=new n.DoublePoint2(-this.m_normals[J].X,-this.m_normals[J].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(J,bt):this.DoRound(J,bt)}for(var J=I-1;J>0;J--)this.m_normals[J]=new n.DoublePoint2(-this.m_normals[J-1].X,-this.m_normals[J-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),bt=I-1;for(var J=bt-1;J>0;--J)bt=this.OffsetPoint(J,bt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Et)):(bt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,h=r[0]instanceof n.PolyTree;if(h){var u=r[0],m=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var I=n.Clipper.GetBounds(this.m_destPolys),F=new n.Path;if(F.push(new n.IntPoint2(I.left-10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.top-10)),F.push(new n.IntPoint2(I.left-10,I.top-10)),M.AddPath(F,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var q=u.Childs()[0];u.Childs()[0]=q.Childs()[0],u.Childs()[0].m_Parent=u;for(var J=1;J<q.ChildCount();J++)u.AddChild(q.Childs()[J])}else u.Clear()}}else{var u=r[0],m=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var I=n.Clipper.GetBounds(this.m_destPolys),F=new n.Path;F.push(new n.IntPoint2(I.left-10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.bottom+10)),F.push(new n.IntPoint2(I.right+10,I.top-10)),F.push(new n.IntPoint2(I.left-10,I.top-10)),M.AddPath(F,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,h,u){if(this.m_sinA=this.m_normals[h].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[h].Y,Math.abs(this.m_sinA*this.m_delta)<1){var m=this.m_normals[h].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[h].Y;if(m>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),h}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var M=1+(this.m_normals[r].X*this.m_normals[h].X+this.m_normals[r].Y*this.m_normals[h].Y);M>=this.m_miterLim?this.DoMiter(r,h,M):this.DoSquare(r,h);break}case n.JoinType.jtSquare:this.DoSquare(r,h);break;case n.JoinType.jtRound:this.DoRound(r,h);break}return h=r,h},n.ClipperOffset.prototype.DoSquare=function(r,h){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[h].X-this.m_normals[h].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[h].Y+this.m_normals[h].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,h,u){var m=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[h].X+this.m_normals[r].X)*m),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[h].Y+this.m_normals[r].Y)*m)))},n.ClipperOffset.prototype.DoRound=function(r,h){for(var u=Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y),m=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),M=this.m_normals[h].X,I=this.m_normals[h].Y,F,q=0;q<m;++q)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+M*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+I*this.m_delta))),F=M,M=M*this.m_cos-this.m_sin*I,I=F*this.m_sin+I*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(h){alert(h.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,h){return h||(h=1),n.Clipper.Area(r)/(h*h)},n.JS.AreaOfPolygons=function(r,h){h||(h=1);for(var u=0,m=0;m<r.length;m++)u+=n.Clipper.Area(r[m]);return u/(h*h)},n.JS.BoundsOfPath=function(r,h){return n.JS.BoundsOfPaths([r],h)},n.JS.BoundsOfPaths=function(r,h){h||(h=1);var u=n.Clipper.GetBounds(r);return u.left/=h,u.bottom/=h,u.right/=h,u.top/=h,u},n.JS.Clean=function(m,h){if(!(m instanceof Array))return[];var u=m[0]instanceof Array,m=n.JS.Clone(m);if(typeof h!="number"||h===null)return n.Error("Delta is not a number in Clean()."),m;if(m.length===0||m.length===1&&m[0].length===0||h<0)return m;u||(m=[m]);for(var M=m.length,I,F,q,J,at,bt,xt,Et=[],jt=0;jt<M;jt++)if(F=m[jt],I=F.length,I!==0){if(I<3){q=F,Et.push(q);continue}for(q=F,J=h*h,at=F[0],bt=1,xt=1;xt<I;xt++)(F[xt].X-at.X)*(F[xt].X-at.X)+(F[xt].Y-at.Y)*(F[xt].Y-at.Y)<=J||(q[bt]=F[xt],at=F[xt],bt++);at=F[bt-1],(F[0].X-at.X)*(F[0].X-at.X)+(F[0].Y-at.Y)*(F[0].Y-at.Y)<=J&&bt--,bt<I&&q.splice(bt,I-bt),q.length&&Et.push(q)}return!u&&Et.length?Et=Et[0]:!u&&Et.length===0?Et=[]:u&&Et.length===0&&(Et=[[]]),Et},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var h=r[0]instanceof Array;h||(r=[r]);var u=r.length,m,M,I,F,q=new Array(u);for(M=0;M<u;M++){for(m=r[M].length,F=new Array(m),I=0;I<m;I++)F[I]={X:r[M][I].X,Y:r[M][I].Y};q[M]=F}return h||(q=q[0]),q},n.JS.Lighten=function(r,h){if(!(r instanceof Array))return[];if(typeof h!="number"||h===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||h<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var m,M,I,F,q,J,at,bt,xt,Et,jt,he,ye,Be,Tn,oi,Fs,qm=r.length,Zm=h*h,Us=[];for(m=0;m<qm;m++)if(I=r[m],J=I.length,J!==0){for(F=0;F<1e6;F++){for(q=[],J=I.length,I[J-1].X!==I[0].X||I[J-1].Y!==I[0].Y?(he=1,I.push({X:I[0].X,Y:I[0].Y}),J=I.length):he=0,jt=[],M=0;M<J-2;M++)at=I[M],xt=I[M+1],bt=I[M+2],oi=at.X,Fs=at.Y,ye=bt.X-oi,Be=bt.Y-Fs,(ye!==0||Be!==0)&&(Tn=((xt.X-oi)*ye+(xt.Y-Fs)*Be)/(ye*ye+Be*Be),Tn>1?(oi=bt.X,Fs=bt.Y):Tn>0&&(oi+=ye*Tn,Fs+=Be*Tn)),ye=xt.X-oi,Be=xt.Y-Fs,Et=ye*ye+Be*Be,Et<=Zm&&(jt[M+1]=1,M++);for(q.push({X:I[0].X,Y:I[0].Y}),M=1;M<J-1;M++)jt[M]||q.push({X:I[M].X,Y:I[M].Y});if(q.push({X:I[J-1].X,Y:I[J-1].Y}),he&&I.pop(),jt.length)I=q;else break}J=q.length,q[J-1].X===q[0].X&&q[J-1].Y===q[0].Y&&q.pop(),q.length>2&&Us.push(q)}return u||(Us=Us[0]),typeof Us>"u"&&(Us=[]),Us},n.JS.PerimeterOfPath=function(r,h,u){if(typeof r>"u")return 0;var m=Math.sqrt,M=0,I,F,q=0,J=0,at=0,bt=0,xt=r.length;if(xt<2)return 0;for(h&&(r[xt]=r[0],xt++);--xt;)I=r[xt],q=I.X,J=I.Y,F=r[xt-1],at=F.X,bt=F.Y,M+=m((q-at)*(q-at)+(J-bt)*(J-bt));return h&&r.pop(),M/u},n.JS.PerimeterOfPaths=function(r,h,u){u||(u=1);for(var m=0,M=0;M<r.length;M++)m+=n.JS.PerimeterOfPath(r[M],h,u);return m},n.JS.ScaleDownPath=function(r,h){var u,m;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=m.X/h,m.Y=m.Y/h},n.JS.ScaleDownPaths=function(r,h){var u,m,M;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=M.X/h,M.Y=M.Y/h},n.JS.ScaleUpPath=function(r,h){var u,m,M=Math.round;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=M(m.X*h),m.Y=M(m.Y*h)},n.JS.ScaleUpPaths=function(r,h){var u,m,M,I=Math.round;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=I(M.X*h),M.Y=I(M.Y*h)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,h){var u=new n.ExPolygon;u.outer=r.Contour();var m=r.Childs(),M=m.length;u.holes=new Array(M);var I,F,q,J,at,bt;for(q=0;q<M;q++)for(I=m[q],u.holes[q]=I.Contour(),J=0,at=I.Childs(),bt=at.length;J<bt;J++)F=at[J],n.JS.AddOuterPolyNodeToExPolygons(F,h);h.push(u)},n.JS.ExPolygonsToPaths=function(r){var h,u,m,M,I=new n.Paths;for(h=0,m=r.length;h<m;h++)for(I.push(r[h].outer),u=0,M=r[h].holes.length;u<M;u++)I.push(r[h].holes[u]);return I},n.JS.PolyTreeToExPolygons=function(r){var h=new n.ExPolygons,u,m,M,I;for(m=0,M=r.Childs(),I=M.length;m<I;m++)u=M[m],n.JS.AddOuterPolyNodeToExPolygons(u,h);return h}})()});function Zc(n,t,e,i=Ye.default.PolyFillType.pftNonZero){let s=new Ye.default.Clipper;s.AddPaths(to(t),Ye.default.PolyType.ptSubject,!0),e&&s.AddPaths(to(e),Ye.default.PolyType.ptClip,!0);let o=new Ye.default.Paths;return s.Execute(n,o,i,i),pa(o)}function ae(n,t,e=Rf/vi){return n.length?(t<-2*qc&&(n=If(n,-qc,e),t+=qc),If(n,t,e)):[]}function If(n,t,e){if(!n.length)return[];let i=new Ye.default.ClipperOffset(2,e*vi);i.AddPaths(to(n),Ye.default.JoinType.jtRound,Ye.default.EndType.etClosedPolygon);let s=new Ye.default.Paths;return i.Execute(s,t*vi),pa(s)}function Lf(n,t){if(!n.length)return[];let e=new Ye.default.ClipperOffset(4,Rf);e.AddPaths(to(n),Ye.default.JoinType.jtMiter,Ye.default.EndType.etClosedPolygon);let i=new Ye.default.Paths;return e.Execute(i,t*vi),pa(i)}function Je(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function no(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o)c<t&&(t=c),c>i&&(i=c),l<e&&(e=l),l>s&&(s=l);return{minX:t,minY:e,maxX:i,maxY:s}}function zn(n){if(!n.length)return[];let t=new Ye.default.Clipper;t.AddPaths(to(n),Ye.default.PolyType.ptSubject,!0);let e=new Ye.default.PolyTree;t.Execute(Ye.default.ClipType.ctUnion,e,Ye.default.PolyFillType.pftNonZero,Ye.default.PolyFillType.pftNonZero);let i=[],s=o=>{for(let c of o.Childs()){if(c.IsHole()){s(c);continue}let l=c.Childs().map(a=>a.Contour());i.push(pa([c.Contour(),...l]));for(let a of c.Childs())s(a)}};return s(e),i}function _i([n,t],e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){let[c,l]=e[s],[a,f]=e[o];l>t!=f>t&&n<(a-c)*(t-l)/(f-l)+c&&(i=!i)}return i}function $e(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(Je(e))>t)}function v0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let l=1;l<n.length;l++){let a=(n[l][0]-n[0][0])**2+(n[l][1]-n[0][1])**2;a>i&&(i=a,e=l)}let s=l=>{let a=new Uint8Array(l.length);a[0]=a[l.length-1]=1;let f=[[0,l.length-1]];for(;f.length;){let[d,g]=f.pop(),[p,x]=l[d],[y,b]=l[g],v=Math.hypot(y-p,b-x)||1e-12,_=-1,A=t;for(let P=d+1;P<g;P++){let S=Math.abs((y-p)*(x-l[P][1])-(p-l[P][0])*(b-x))/v;S>A&&(A=S,_=P)}_>0&&(a[_]=1,f.push([d,_],[_,g]))}return l.filter((d,g)=>a[g])},o=s(n.slice(0,e+1)),c=s([...n.slice(e),n[0]]);return[...o,...c.slice(1,-1)]}var Ye,vi,Rf,to,pa,on,an,zs,qc,eo,In,io=ce(()=>{Ye=Yu(Pf(),1),vi=1e3,Rf=.01*vi,to=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*vi),Y:Math.round(i*vi)}))),pa=n=>n.map(t=>t.map(e=>[e.X/vi,e.Y/vi]));on=n=>Zc(Ye.default.ClipType.ctUnion,n,null),an=(n,t)=>Zc(Ye.default.ClipType.ctDifference,n,t),zs=(n,t)=>Zc(Ye.default.ClipType.ctIntersection,n,t);qc=.005;eo=n=>n.reduce((t,e)=>t+Je(e),0);In=(n,t)=>n.map(e=>v0(e,t)).filter(e=>e.length>=3)});function Nf(n,t,e,i,s,o){var c=ga[e]||ga.mdf,l=i||{},a={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(l.maxRpm||24e3,Math.max(l.minRpm||0,c.rpm))),d=n>0?n:0,g=Math.min(c.maxChip,c.chip*d),p=t>=1?t:2,x=Math.min(l.maxFeed||4e3,4e3),y=Math.min(f,Math.max(l.minRpm||0,12e3)),b=f*p*g>x&&f>y;b&&(f=Math.max(y,Math.round(x/(p*g)/100)*100));var v=f<=y&&f*p*g>x?Math.max(x,l.maxFeed||0):x,_=Math.floor(l.maxRpm||24e3),A=Math.min(150,x),P=!b&&g>0&&f*p*g<A&&f<_;P&&(f=Math.min(_,Math.ceil(A/(p*g)/100)*100));var S=f*p,L=Math.min(v,S*g),E=a.chip<1?L*(c.keepChip?1:a.chip):S*Math.min(c.maxChip,c.chip*d*a.chip),C=o||{},w=Math.max(.05,n*c.stepdown*a.cut),D=0;if(C.compression&&c.wood&&C.depthMm>0&&n>0){var U=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,N=Math.min(C.fluteMm>0?C.fluteMm:1/0,U*n);D=Math.max(1,Math.ceil(C.depthMm/N-1e-9)),w=C.depthMm/D}C.fluteMm>0&&(w=Math.min(w,C.fluteMm));var k=C.stepMm>0?C.stepMm:w,z=n>0?k/n:0,B=Math.min(v,E);if(!c.keepChip&&z>1&&E>0){var W=E*Math.max(.75,1-.125*(z-1)),Z=Math.min(E,S*(c.minChip||0)*a.chip);E=Math.max(W,Z)}var Q=Math.min(v,E),V=Math.round(Q),j=B>0?Q/B:1;return{rpm:f,chipMm:Q/S,feedMm:V,capped:E>v,maxFeedMm:v,rpmLowered:b,rpmRaised:P,deepChip:j,passes:D,plungeMm:Math.round(Math.min(l.maxPlunge||1/0,x*.3,Math.max(V*.3,Math.min(60,V*.5)))),stepMm:w,stepoverPct:Math.round(Math.min(.9,c.stepover*a.cut)*100)}}var ga,Df=ce(()=>{ga={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function so(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Of.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":b0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function fs(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function Ff(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(a=>a.toolNumber).map(a=>a.toolNumber));for(let a=1;a<=e;a++)s.add(a);i&&s.add(i);let o=new Map,c=t.filter(a=>!a.toolNumber);for(let a of c){let f=a.toolId??a.id;f>e&&!s.has(f)&&(o.set(a.id,f),s.add(f))}let l=e+1;for(let a of c)if(!o.has(a.id)){for(;s.has(l);)l++;o.set(a.id,l),s.add(l)}return{mode:n,manual:o}}function Uf(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${so(t)}`,kind:so(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:M0(t),.../^(vbit|chamfer)$/.test(so(t))?{angle:w0(t)}:{},...so(t)==="threadmill"?S0(t):{}}))}function M0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function S0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),o=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:o||3*s,reachAssumed:!o,neck:Number(t.neck_diameter)||.7*s}}function w0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function Bf(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,o,c,l="",a="",f=""]=i[1].split("|"),[d,g]=f.split(",").map(Number);t.push({id:Number(s),num:o==="-"||o===""?null:Number(o),type:Number(c),current:l.includes("*"),name:a.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(g)&&g>0?g:void 0})}return t}function kf(n={},t=[]){let e=t.find(c=>c.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=c=>{let l=parseFloat(n[c]?.value);return Number.isFinite(l)&&l>0?l:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(c=>c.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function Jc(n,t,e,i={}){let s=ro(t),o=us[s],c=Vn[e]||Vn.balanced;if(!oo(n)){let g=Math.round(Math.min(i.maxFeed||1/0,E0*c.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,g*.3)));return{rpm:0,feed:g,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let l=n.fluteLength>0?n.fluteLength:0,a=Nf(n.diameter,n.flutes,s,i,"average",{fluteMm:l}),f=Math.round(Math.min(a.maxFeedMm,Math.max(Math.min(150,a.feedMm),a.feedMm*c.feed))),d=Math.max(.05,a.stepMm*c.stepdown);return{rpm:a.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(f*.3,Math.min(60,f*.5)))),stepdown:l?Math.min(d,l):d,stepover:Math.max(.05,n.diameter*Math.min(.9,o.stepover*c.stepover)),rampAngle:o.ramp}}var us,_0,ro,Vn,b0,Of,oo,zf,E0,li,ao=ce(()=>{Df();us=ga,_0={plastic:"acrylic"},ro=n=>_0[n]||(us[n]?n:"mdf"),Vn={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},b0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Of=new Set(["pen","drag knife"]),oo=n=>!Of.has(n.kind??so(n));zf=5e3,E0=1905;li=n=>n==="aluminum"?{height:1,length:1}:{height:3,length:2}});var ds={};Wu(ds,{INCH:()=>T0,len:()=>jc,num:()=>Vf,toMm:()=>C0,unitsFrom:()=>A0});function Vf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var T0,A0,jc,C0,Kc=ce(()=>{T0=25.4,A0=n=>n==="imperial"?"in":"mm";jc=(n,t="mm",e)=>`${Vf(n,t,e)} ${t}`,C0=(n,t="mm")=>t==="in"?n*25.4:n});function P0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function I0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){let n=Mo("canvas");return n.style.display="block",n}function So(...n){let t="THREE."+n.shift();lr?lr("log",t,...n):console.log(t,...n)}function np(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=np(n);let t="THREE."+n.shift();if(lr)lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=np(n);let t="THREE."+n.shift();if(lr)lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ys(...n){let t=n.join(" ");t in Hf||(Hf[t]=!0,ee(...n))}function ip(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Ti(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function ru(n,t){return(n%t+t)%t}function R0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function L0(n,t,e){return n!==t?(e-n)/(t-n):0}function yo(n,t,e){return(1-e)*n+e*t}function N0(n,t,e,i){return yo(n,t,1-Math.exp(-e*i))}function D0(n,t=1){return t-Math.abs(ru(n,t*2)-t)}function O0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function F0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function U0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function B0(n,t){return n+Math.random()*(t-n)}function k0(n){return n*(.5-Math.random())}function z0(n){n!==void 0&&(Gf=n);let t=Gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V0(n){return n*sr}function H0(n){return n*cr}function G0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function X0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function W0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y0(n,t,e,i,s){let o=Math.cos,c=Math.sin,l=o(e/2),a=c(e/2),f=o((t+i)/2),d=c((t+i)/2),g=o((t-i)/2),p=c((t-i)/2),x=o((i-t)/2),y=c((i-t)/2);switch(s){case"XYX":n.set(l*d,a*g,a*p,l*f);break;case"YZY":n.set(a*p,l*d,a*g,l*f);break;case"ZXZ":n.set(a*g,a*p,l*d,l*f);break;case"XZX":n.set(l*d,a*y,a*x,l*f);break;case"YXY":n.set(a*x,l*d,a*y,l*f);break;case"ZYZ":n.set(a*y,a*x,l*d,l*f);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $0(){let n={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Re&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Re&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_o]:{primaries:t,whitePoint:i,transfer:bo,toXYZ:Wf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Wf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function sh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function fh(n,t,e,i,s){for(let o=0,c=n.length-3;o<=c;o+=3){ms.fromArray(n,o);let l=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),a=t.dot(ms),f=e.dot(ms),d=i.dot(ms);if(Math.max(-Math.max(a,f,d),Math.min(a,f,d))>l)return!1}return!0}function Ta(n,t,e,i,s,o){tr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(po.x=o*tr.x-s*tr.y,po.y=s*tr.x+o*tr.y):po.copy(tr),n.copy(t),n.x+=po.x,n.y+=po.y,n.applyMatrix4(op)}function cg(n,t,e,i,s,o,c,l){let a;if(t.side===wn?a=i.intersectTriangle(c,o,s,!0,l):a=i.intersectTriangle(s,o,c,t.side===ji,l),a===null)return null;Da.copy(l),Da.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Da);return f<e.near||f>e.far?null:{distance:f,point:Da.clone(),object:n}}function Oa(n,t,e,i,s,o,c,l,a,f){n.getVertexPosition(l,Ia),n.getVertexPosition(a,Ra),n.getVertexPosition(f,La);let d=cg(n,t,e,i,Ia,Ra,La,rd);if(d){let g=new nt;hi.getBarycoord(rd,Ia,Ra,La,g),s&&(d.uv=hi.getInterpolatedAttribute(s,l,a,f,g,new Jt)),o&&(d.uv1=hi.getInterpolatedAttribute(o,l,a,f,g,new Jt)),c&&(d.normal=hi.getInterpolatedAttribute(c,l,a,f,g,new nt),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:a,c:f,normal:new nt,materialIndex:0};hi.getNormal(Ia,Ra,La,p.normal),d.face=p,d.barycoord=g}return d}function Ba(n,t,e,i,s,o,c){let l=n.geometry.attributes.position;if(hl.fromBufferAttribute(l,s),ul.fromBufferAttribute(l,o),e.distanceSqToSegment(hl,ul,vh,ad)>i)return;vh.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(vh);if(!(f<t.near||f>t.far))return{distance:f,point:ad.clone().applyMatrix4(n.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:n}}function ug(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=ap(n,0,s,e,!0),c=[];if(!o||o.next===o.prev)return c;let l,a,f;if(i&&(o=gg(n,t,o,e)),n.length>80*e){l=n[0],a=n[1];let d=l,g=a;for(let p=e;p<s;p+=e){let x=n[p],y=n[p+1];x<l&&(l=x),y<a&&(a=y),x>d&&(d=x),y>g&&(g=y)}f=Math.max(d-l,g-a),f=f!==0?32767/f:0}return No(o,c,e,l,a,f,0),c}function ap(n,t,e,i,s){let o;if(s===Ag(n,t,e,i)>0)for(let c=t;c<e;c+=i)o=hd(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=hd(c/i|0,n[c],n[c+1],o);return o&&gr(o,o.next)&&(Oo(o),o=o.next),o}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gr(e,e.next)||qe(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(n,t,e,i,s,o,c){if(!n)return;!c&&o&&bg(n,i,s,o);let l=n;for(;n.prev!==n.next;){let a=n.prev,f=n.next;if(o?dg(n,i,s,o):fg(n)){t.push(a.i,n.i,f.i),Oo(n),n=f.next,l=f.next;continue}if(n=f,n===l){c?c===1?(n=pg(Ss(n),t),No(n,t,e,i,s,o,2)):c===2&&mg(n,t,e,i,s,o):No(Ss(n),t,e,i,s,o,1);break}}}function fg(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,o=e.x,c=i.x,l=t.y,a=e.y,f=i.y,d=Math.min(s,o,c),g=Math.min(l,a,f),p=Math.max(s,o,c),x=Math.max(l,a,f),y=i.next;for(;y!==t;){if(y.x>=d&&y.x<=p&&y.y>=g&&y.y<=x&&xo(s,l,o,a,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function dg(n,t,e,i){let s=n.prev,o=n,c=n.next;if(qe(s,o,c)>=0)return!1;let l=s.x,a=o.x,f=c.x,d=s.y,g=o.y,p=c.y,x=Math.min(l,a,f),y=Math.min(d,g,p),b=Math.max(l,a,f),v=Math.max(d,g,p),_=Ch(x,y,t,e,i),A=Ch(b,v,t,e,i),P=n.prevZ,S=n.nextZ;for(;P&&P.z>=_&&S&&S.z<=A;){if(P.x>=x&&P.x<=b&&P.y>=y&&P.y<=v&&P!==s&&P!==c&&xo(l,d,a,g,f,p,P.x,P.y)&&qe(P.prev,P,P.next)>=0||(P=P.prevZ,S.x>=x&&S.x<=b&&S.y>=y&&S.y<=v&&S!==s&&S!==c&&xo(l,d,a,g,f,p,S.x,S.y)&&qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;P&&P.z>=_;){if(P.x>=x&&P.x<=b&&P.y>=y&&P.y<=v&&P!==s&&P!==c&&xo(l,d,a,g,f,p,P.x,P.y)&&qe(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;S&&S.z<=A;){if(S.x>=x&&S.x<=b&&S.y>=y&&S.y<=v&&S!==s&&S!==c&&xo(l,d,a,g,f,p,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function pg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!gr(i,s)&&cp(i,e,e.next,s)&&Do(i,s)&&Do(s,i)&&(t.push(i.i,e.i,s.i),Oo(e),Oo(e.next),e=n=s),e=e.next}while(e!==n);return Ss(e)}function mg(n,t,e,i,s,o){let c=n;do{let l=c.next.next;for(;l!==c.prev;){if(c.i!==l.i&&wg(c,l)){let a=hp(c,l);c=Ss(c,c.next),a=Ss(a,a.next),No(c,t,e,i,s,o,0),No(a,t,e,i,s,o,0);return}l=l.next}c=c.next}while(c!==n)}function gg(n,t,e,i){let s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o]*i,a=o<c-1?t[o+1]*i:n.length,f=ap(n,l,a,i,!1);f===f.next&&(f.steiner=!0),s.push(Sg(f))}s.sort(xg);for(let o=0;o<s.length;o++)e=yg(s[o],e);return e}function xg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function yg(n,t){let e=vg(n,t);if(!e)return t;let i=hp(e,n);return Ss(i,i.next),Ss(e,e.next)}function vg(n,t){let e=t,i=n.x,s=n.y,o=-1/0,c;if(gr(n,e))return e;do{if(gr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,c=e.x<e.next.x?e:e.next,g===i))return c}e=e.next}while(e!==t);if(!c)return null;let l=c,a=c.x,f=c.y,d=1/0;e=c;do{if(i>=e.x&&e.x>=a&&i!==e.x&&lp(s<f?i:o,s,a,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);Do(e,n)&&(g<d||g===d&&(e.x>c.x||e.x===c.x&&_g(c,e)))&&(c=e,d=g)}e=e.next}while(e!==l);return c}function _g(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function bg(n,t,e,i){let s=n;do s.z===0&&(s.z=Ch(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let c=i,l=0;for(let f=0;f<e&&(l++,c=c.nextZ,!!c);f++);let a=e;for(;l>0||a>0&&c;)l!==0&&(a===0||!c||i.z<=c.z)?(s=i,i=i.nextZ,l--):(s=c,c=c.nextZ,a--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=c}o.nextZ=null,e*=2}while(t>1);return n}function Ch(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lp(n,t,e,i,s,o,c,l){return(s-c)*(t-l)>=(n-c)*(o-l)&&(n-c)*(i-l)>=(e-c)*(t-l)&&(e-c)*(o-l)>=(s-c)*(i-l)}function xo(n,t,e,i,s,o,c,l){return!(n===c&&t===l)&&lp(n,t,e,i,s,o,c,l)}function wg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Eg(n,t)&&(Do(n,t)&&Do(t,n)&&Tg(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||gr(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gr(n,t){return n.x===t.x&&n.y===t.y}function cp(n,t,e,i){let s=Ga(qe(n,t,e)),o=Ga(qe(n,t,i)),c=Ga(qe(e,i,n)),l=Ga(qe(e,i,t));return!!(s!==o&&c!==l||s===0&&Ha(n,e,t)||o===0&&Ha(n,i,t)||c===0&&Ha(e,n,i)||l===0&&Ha(e,t,i))}function Ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ga(n){return n>0?1:n<0?-1:0}function Eg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Do(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function Tg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function hp(n,t){let e=Ph(n.i,n.x,n.y),i=Ph(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function hd(n,t,e,i){let s=Ph(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ph(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(n,t,e,i){let s=0;for(let o=t,c=e-i;o<e;o+=i)s+=(n[c]-n[o])*(n[o+1]+n[c+1]),c=o;return s}function ud(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function fd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(dd(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let o=[];for(let c=0,l=s.length;c<l;c++)o[c]=s[c].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function au(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}function er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function bh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function fp(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function Rg(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Lg(n,t,e,i,s){let o=(n-t)/(s-t);for(let c=0;c<8;c++){let l=fp(o,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Rg(o,t,e,i,s);if(Math.abs(a)<1e-10)break;o=Math.max(0,Math.min(1,o-l/a))}return o}function pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function _d(n,t){return n.distance-t.distance}function Nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let c=0,l=o.length;c<l;c++)Nh(o[c],t,e,!0)}}function hu(n,t,e,i){let s=Vg(i);switch(e){case tu:return n*t;case nu:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case es:return n*t*2/s.components*s.byteLength;case Fl:return n*t*2/s.components*s.byteLength;case eu:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case Jo:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ko:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case Bl:case zl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:case Wl:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:case ta:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ea:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(n){switch(n){case Cn:case Jh:return{byteLength:1,components:1};case Mr:case jh:case si:return{byteLength:2,components:1};case Nl:case Dl:return{byteLength:2,components:4};case ni:case Ll:case ii:return{byteLength:4,components:1};case Kh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Zi,Ji,Md,Oh,Sd,$o,wd,_r,ji,wn,yn,pi,br,Fh,Uh,Bh,Ed,ws,Td,Ad,Cd,Pd,Id,Rd,Ld,Nd,kh,zh,Dd,Od,Fd,Ud,Bd,kd,zd,Vd,Hd,Za,Ja,ja,or,Ka,Qa,tl,el,Vh,Gd,Xd,ei,Hh,Gh,Xh,Wh,Yh,$h,qh,Zh,Ki,Es,Pl,Il,qo,nl,ui,il,cn,Wd,Zo,fn,Rl,Qi,Cn,Jh,jh,Mr,Ll,ni,ii,si,Nl,Dl,Sr,Kh,Qh,tu,eu,Xn,fi,ts,nu,Ol,es,Fl,Ul,Jo,jo,Ko,Qo,Bl,kl,zl,Vl,Hl,Gl,Xl,Wl,Yl,ta,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,fc,ea,dc,vo,sl,$a,wh,Eh,Th,Ah,Yd,pc,$d,Pi,bn,_o,bo,Re,qa,qd,Zd,Jd,jd,mc,Kd,Qd,gc,tp,iu,Ts,su,jn,ar,Hf,lr,sp,Kn,mn,Gf,sr,cr,ou,Jt,Dn,nt,Qc,Xf,ue,th,Wf,Yf,be,Vs,rl,q0,hr,Z0,nh,Mn,Xe,ol,An,wo,al,Ne,Hs,$n,J0,j0,Fi,xa,Rn,$f,qf,Ci,ur,K0,Zf,Gs,bi,ya,lo,Q0,tg,Jf,jf,Kf,Qf,eg,Xs,ih,en,Gn,ng,fr,rp,Ui,va,le,gn,Eo,qn,Mi,rh,Si,Ws,Ys,td,oh,ah,lh,ch,hh,uh,hi,Vi,wi,Zn,_a,$s,qs,Zs,Bi,ki,ps,co,ba,Ma,ms,Qe,Sa,ig,ke,To,Ao,ze,sg,ho,dh,vs,rg,Hn,ph,Js,Ln,uo,ln,He,ll,_n,Co,mh,og,ag,Nn,lg,di,dr,js,fo,Ks,Qs,tr,po,op,wa,mo,Ea,ed,gh,nd,Po,Ei,xh,Aa,Ca,Hi,On,id,gs,Pa,sd,Ia,Ra,La,yh,Na,rd,Da,we,cl,xs,hg,Fa,pr,Qn,hl,ul,od,go,Ua,vh,ad,_s,ld,cd,bs,Io,Ro,Gi,fl,Lo,Xi,ti,Ms,ka,za,_h,Va,mr,Ih,Fo,Uo,Bo,Wi,up,Pg,Ig,Fn,dl,Sn,pl,ml,ko,Yi,gl,xl,yl,vl,Un,$i,_l,bl,Ml,zo,qi,Sl,wl,dp,El,Vo,Ho,Mh,md,gd,Tl,Xa,Wa,ci,Go,zi,xd,yd,xn,xr,Rh,yr,nr,ir,Al,Cl,lu,Ng,cu,Dg,Og,Fg,Ug,Bg,kg,zg,Lh,Ve,JS,vd,Xo,vr,Dh,bd,Ya,Sh,Wo,Yo,uu=ce(()=>{Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,Oh=1,Sd=2,$o=1,wd=2,_r=3,ji=0,wn=1,yn=2,pi=0,br=1,Fh=2,Uh=3,Bh=4,Ed=5,ws=100,Td=101,Ad=102,Cd=103,Pd=104,Id=200,Rd=201,Ld=202,Nd=203,kh=204,zh=205,Dd=206,Od=207,Fd=208,Ud=209,Bd=210,kd=211,zd=212,Vd=213,Hd=214,Za=0,Ja=1,ja=2,or=3,Ka=4,Qa=5,tl=6,el=7,Vh=0,Gd=1,Xd=2,ei=0,Hh=1,Gh=2,Xh=3,Wh=4,Yh=5,$h=6,qh=7,Zh=300,Ki=301,Es=302,Pl=303,Il=304,qo=306,nl=1e3,ui=1001,il=1002,cn=1003,Wd=1004,Zo=1005,fn=1006,Rl=1007,Qi=1008,Cn=1009,Jh=1010,jh=1011,Mr=1012,Ll=1013,ni=1014,ii=1015,si=1016,Nl=1017,Dl=1018,Sr=1020,Kh=35902,Qh=35899,tu=1021,eu=1022,Xn=1023,fi=1026,ts=1027,nu=1028,Ol=1029,es=1030,Fl=1031,Ul=1033,Jo=33776,jo=33777,Ko=33778,Qo=33779,Bl=35840,kl=35841,zl=35842,Vl=35843,Hl=36196,Gl=37492,Xl=37496,Wl=37488,Yl=37489,ta=37490,$l=37491,ql=37808,Zl=37809,Jl=37810,jl=37811,Kl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,ea=36285,dc=36286,vo=2300,sl=2301,$a=2302,wh=2303,Eh=2400,Th=2401,Ah=2402,Yd=3200,pc=0,$d=1,Pi="",bn="srgb",_o="srgb-linear",bo="linear",Re="srgb",qa=7680,qd=519,Zd=512,Jd=513,jd=514,mc=515,Kd=516,Qd=517,gc=518,tp=519,iu=35044,Ts=35048,su="300 es",jn=2e3,ar=2001;Hf={},lr=null;sp={[Za]:Ja,[ja]:tl,[Ka]:el,[or]:Qa,[Ja]:Za,[tl]:ja,[el]:Ka,[Qa]:or},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,sr=Math.PI/180,cr=180/Math.PI;ou={DEG2RAD:sr,RAD2DEG:cr,generateUUID:Ti,clamp:ve,euclideanModulo:ru,mapLinear:R0,inverseLerp:L0,lerp:yo,damp:N0,pingpong:D0,smoothstep:O0,smootherstep:F0,randInt:U0,randFloat:B0,randFloatSpread:k0,seededRandom:z0,degToRad:V0,radToDeg:H0,isPowerOfTwo:G0,ceilPowerOfTwo:X0,floorPowerOfTwo:W0,setQuaternionFromProperEuler:Y0,normalize:Le,denormalize:Jn},Jt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*i-c*s+t.x,this.y=o*s+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,c,l){let a=i[s+0],f=i[s+1],d=i[s+2],g=i[s+3],p=o[c+0],x=o[c+1],y=o[c+2],b=o[c+3];if(g!==b||a!==p||f!==x||d!==y){let v=a*p+f*x+d*y+g*b;v<0&&(p=-p,x=-x,y=-y,b=-b,v=-v);let _=1-l;if(v<.9995){let A=Math.acos(v),P=Math.sin(A);_=Math.sin(_*A)/P,l=Math.sin(l*A)/P,a=a*_+p*l,f=f*_+x*l,d=d*_+y*l,g=g*_+b*l}else{a=a*_+p*l,f=f*_+x*l,d=d*_+y*l,g=g*_+b*l;let A=1/Math.sqrt(a*a+f*f+d*d+g*g);a*=A,f*=A,d*=A,g*=A}}t[e]=a,t[e+1]=f,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,c){let l=i[s],a=i[s+1],f=i[s+2],d=i[s+3],g=o[c],p=o[c+1],x=o[c+2],y=o[c+3];return t[e]=l*y+d*g+a*x-f*p,t[e+1]=a*y+d*p+f*g-l*x,t[e+2]=f*y+d*x+l*p-a*g,t[e+3]=d*y-l*g-a*p-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,c=t._order,l=Math.cos,a=Math.sin,f=l(i/2),d=l(s/2),g=l(o/2),p=a(i/2),x=a(s/2),y=a(o/2);switch(c){case"XYZ":this._x=p*d*g+f*x*y,this._y=f*x*g-p*d*y,this._z=f*d*y+p*x*g,this._w=f*d*g-p*x*y;break;case"YXZ":this._x=p*d*g+f*x*y,this._y=f*x*g-p*d*y,this._z=f*d*y-p*x*g,this._w=f*d*g+p*x*y;break;case"ZXY":this._x=p*d*g-f*x*y,this._y=f*x*g+p*d*y,this._z=f*d*y+p*x*g,this._w=f*d*g-p*x*y;break;case"ZYX":this._x=p*d*g-f*x*y,this._y=f*x*g+p*d*y,this._z=f*d*y-p*x*g,this._w=f*d*g+p*x*y;break;case"YZX":this._x=p*d*g+f*x*y,this._y=f*x*g+p*d*y,this._z=f*d*y-p*x*g,this._w=f*d*g-p*x*y;break;case"XZY":this._x=p*d*g-f*x*y,this._y=f*x*g-p*d*y,this._z=f*d*y+p*x*g,this._w=f*d*g+p*x*y;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],c=e[1],l=e[5],a=e[9],f=e[2],d=e[6],g=e[10],p=i+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-a)*x,this._y=(o-f)*x,this._z=(c-s)*x}else if(i>l&&i>g){let x=2*Math.sqrt(1+i-l-g);this._w=(d-a)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(o+f)/x}else if(l>g){let x=2*Math.sqrt(1+l-i-g);this._w=(o-f)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(a+d)/x}else{let x=2*Math.sqrt(1+g-i-l);this._w=(c-s)/x,this._x=(o+f)/x,this._y=(a+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=e._x,a=e._y,f=e._z,d=e._w;return this._x=i*d+c*l+s*f-o*a,this._y=s*d+c*a+o*l-i*f,this._z=o*d+c*f+i*a-s*l,this._w=c*d-i*l-s*a-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,o=-o,c=-c,l=-l);let a=1-e;if(l<.9995){let f=Math.acos(l),d=Math.sin(f);a=Math.sin(a*f)/d,e=Math.sin(e*f)/d,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,c=t.y,l=t.z,a=t.w,f=2*(c*s-l*i),d=2*(l*e-o*s),g=2*(o*i-c*e);return this.x=e+a*f+c*g-l*d,this.y=i+a*d+l*f-o*g,this.z=s+a*g+o*d-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,c=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*c-i*a,this.z=i*l-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new nt,Xf=new Dn,ue=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,o,c,l,a,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f)}set(t,e,i,s,o,c,l,a,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=a,d[6]=i,d[7]=c,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[3],a=i[6],f=i[1],d=i[4],g=i[7],p=i[2],x=i[5],y=i[8],b=s[0],v=s[3],_=s[6],A=s[1],P=s[4],S=s[7],L=s[2],E=s[5],C=s[8];return o[0]=c*b+l*A+a*L,o[3]=c*v+l*P+a*E,o[6]=c*_+l*S+a*C,o[1]=f*b+d*A+g*L,o[4]=f*v+d*P+g*E,o[7]=f*_+d*S+g*C,o[2]=p*b+x*A+y*L,o[5]=p*v+x*P+y*E,o[8]=p*_+x*S+y*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8];return e*c*d-e*l*f-i*o*d+i*l*a+s*o*f-s*c*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=d*c-l*f,p=l*a-d*o,x=f*o-c*a,y=e*g+i*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=g*b,t[1]=(s*f-d*i)*b,t[2]=(l*i-s*c)*b,t[3]=p*b,t[4]=(d*e-s*a)*b,t[5]=(s*o-l*e)*b,t[6]=x*b,t[7]=(i*a-f*e)*b,t[8]=(c*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,c,l){let a=Math.cos(o),f=Math.sin(o);return this.set(i*a,i*f,-i*(a*c+f*l)+c+t,-s*f,s*a,-s*(-f*c+a*l)+l+e,0,0,1),this}scale(t,e){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(t,e)),this}rotate(t){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-t)),this}translate(t,e){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new ue,Wf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be=$0();rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=Mo("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Ai(o[c]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q0=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,l=s.length;c<l;c++)s[c].isDataTexture?o.push(eh(s[c].image)):o.push(eh(s[c]))}else o=eh(s);i.url=o}return e||(t.images[this.uuid]=i),i}};Z0=0,nh=new nt,Mn=class n extends Kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ui,s=ui,o=fn,c=Qi,l=Xn,a=Cn,f=n.DEFAULT_ANISOTROPY,d=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ti(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nl:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nl:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Zh;Mn.DEFAULT_ANISOTROPY=1;Xe=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*i+c[11]*s+c[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,a=t.elements,f=a[0],d=a[4],g=a[8],p=a[1],x=a[5],y=a[9],b=a[2],v=a[6],_=a[10];if(Math.abs(d-p)<.01&&Math.abs(g-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+b)<.1&&Math.abs(y+v)<.1&&Math.abs(f+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(f+1)/2,S=(x+1)/2,L=(_+1)/2,E=(d+p)/4,C=(g+b)/4,w=(y+v)/4;return P>S&&P>L?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=E/i,o=C/i):S>L?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=E/s,o=w/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=C/o,s=w/o),this.set(i,s,o,e),this}let A=Math.sqrt((v-y)*(v-y)+(g-b)*(g-b)+(p-d)*(p-d));return Math.abs(A)<.001&&(A=1),this.x=(v-y)/A,this.y=(g-b)/A,this.z=(p-d)/A,this.w=Math.acos((f+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Kn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},o=new Mn(s),c=i.count;for(let l=0;l<c;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wo=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},al=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ne=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,o,c,l,a,f,d,g,p,x,y,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f,d,g,p,x,y,b,v)}set(t,e,i,s,o,c,l,a,f,d,g,p,x,y,b,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=o,_[5]=c,_[9]=l,_[13]=a,_[2]=f,_[6]=d,_[10]=g,_[14]=p,_[3]=x,_[7]=y,_[11]=b,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),o=1/Hs.setFromMatrixColumn(t,1).length(),c=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,c=Math.cos(i),l=Math.sin(i),a=Math.cos(s),f=Math.sin(s),d=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let p=c*d,x=c*g,y=l*d,b=l*g;e[0]=a*d,e[4]=-a*g,e[8]=f,e[1]=x+y*f,e[5]=p-b*f,e[9]=-l*a,e[2]=b-p*f,e[6]=y+x*f,e[10]=c*a}else if(t.order==="YXZ"){let p=a*d,x=a*g,y=f*d,b=f*g;e[0]=p+b*l,e[4]=y*l-x,e[8]=c*f,e[1]=c*g,e[5]=c*d,e[9]=-l,e[2]=x*l-y,e[6]=b+p*l,e[10]=c*a}else if(t.order==="ZXY"){let p=a*d,x=a*g,y=f*d,b=f*g;e[0]=p-b*l,e[4]=-c*g,e[8]=y+x*l,e[1]=x+y*l,e[5]=c*d,e[9]=b-p*l,e[2]=-c*f,e[6]=l,e[10]=c*a}else if(t.order==="ZYX"){let p=c*d,x=c*g,y=l*d,b=l*g;e[0]=a*d,e[4]=y*f-x,e[8]=p*f+b,e[1]=a*g,e[5]=b*f+p,e[9]=x*f-y,e[2]=-f,e[6]=l*a,e[10]=c*a}else if(t.order==="YZX"){let p=c*a,x=c*f,y=l*a,b=l*f;e[0]=a*d,e[4]=b-p*g,e[8]=y*g+x,e[1]=g,e[5]=c*d,e[9]=-l*d,e[2]=-f*d,e[6]=x*g+y,e[10]=p-b*g}else if(t.order==="XZY"){let p=c*a,x=c*f,y=l*a,b=l*f;e[0]=a*d,e[4]=-g,e[8]=f*d,e[1]=p*g+b,e[5]=c*d,e[9]=x*g-y,e[2]=y*g-x,e[6]=l*d,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,j0)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Fi.crossVectors(i,Rn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Fi.crossVectors(i,Rn)),Fi.normalize(),xa.crossVectors(Rn,Fi),s[0]=Fi.x,s[4]=xa.x,s[8]=Rn.x,s[1]=Fi.y,s[5]=xa.y,s[9]=Rn.y,s[2]=Fi.z,s[6]=xa.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[4],a=i[8],f=i[12],d=i[1],g=i[5],p=i[9],x=i[13],y=i[2],b=i[6],v=i[10],_=i[14],A=i[3],P=i[7],S=i[11],L=i[15],E=s[0],C=s[4],w=s[8],D=s[12],U=s[1],N=s[5],k=s[9],z=s[13],B=s[2],W=s[6],Z=s[10],Q=s[14],V=s[3],j=s[7],Y=s[11],ot=s[15];return o[0]=c*E+l*U+a*B+f*V,o[4]=c*C+l*N+a*W+f*j,o[8]=c*w+l*k+a*Z+f*Y,o[12]=c*D+l*z+a*Q+f*ot,o[1]=d*E+g*U+p*B+x*V,o[5]=d*C+g*N+p*W+x*j,o[9]=d*w+g*k+p*Z+x*Y,o[13]=d*D+g*z+p*Q+x*ot,o[2]=y*E+b*U+v*B+_*V,o[6]=y*C+b*N+v*W+_*j,o[10]=y*w+b*k+v*Z+_*Y,o[14]=y*D+b*z+v*Q+_*ot,o[3]=A*E+P*U+S*B+L*V,o[7]=A*C+P*N+S*W+L*j,o[11]=A*w+P*k+S*Z+L*Y,o[15]=A*D+P*z+S*Q+L*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],c=t[1],l=t[5],a=t[9],f=t[13],d=t[2],g=t[6],p=t[10],x=t[14],y=t[3],b=t[7],v=t[11],_=t[15],A=a*x-f*p,P=l*x-f*g,S=l*p-a*g,L=c*x-f*d,E=c*p-a*d,C=c*g-l*d;return e*(b*A-v*P+_*S)-i*(y*A-v*L+_*E)+s*(y*P-b*L+_*C)-o*(y*S-b*E+v*C)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],a=t[2],f=t[6],d=t[10];return e*(c*d-l*f)-i*(o*d-l*a)+s*(o*f-c*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=t[9],p=t[10],x=t[11],y=t[12],b=t[13],v=t[14],_=t[15],A=e*l-i*c,P=e*a-s*c,S=e*f-o*c,L=i*a-s*l,E=i*f-o*l,C=s*f-o*a,w=d*b-g*y,D=d*v-p*y,U=d*_-x*y,N=g*v-p*b,k=g*_-x*b,z=p*_-x*v,B=A*z-P*k+S*N+L*U-E*D+C*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(l*z-a*k+f*N)*W,t[1]=(s*k-i*z-o*N)*W,t[2]=(b*C-v*E+_*L)*W,t[3]=(p*E-g*C-x*L)*W,t[4]=(a*U-c*z-f*D)*W,t[5]=(e*z-s*U+o*D)*W,t[6]=(v*S-y*C-_*P)*W,t[7]=(d*C-p*S+x*P)*W,t[8]=(c*k-l*U+f*w)*W,t[9]=(i*U-e*k-o*w)*W,t[10]=(y*E-b*S+_*A)*W,t[11]=(g*S-d*E-x*A)*W,t[12]=(l*D-c*N-a*w)*W,t[13]=(e*N-i*D+s*w)*W,t[14]=(b*P-y*L-v*A)*W,t[15]=(d*L-g*P+p*A)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,c=t.x,l=t.y,a=t.z,f=o*c,d=o*l;return this.set(f*c+i,f*l-s*a,f*a+s*l,0,f*l+s*a,d*l+i,d*a-s*c,0,f*a-s*l,d*a+s*c,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,c){return this.set(1,i,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,c=e._y,l=e._z,a=e._w,f=o+o,d=c+c,g=l+l,p=o*f,x=o*d,y=o*g,b=c*d,v=c*g,_=l*g,A=a*f,P=a*d,S=a*g,L=i.x,E=i.y,C=i.z;return s[0]=(1-(b+_))*L,s[1]=(x+S)*L,s[2]=(y-P)*L,s[3]=0,s[4]=(x-S)*E,s[5]=(1-(p+_))*E,s[6]=(v+A)*E,s[7]=0,s[8]=(y+P)*C,s[9]=(v-A)*C,s[10]=(1-(p+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let c=Hs.set(s[0],s[1],s[2]).length(),l=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();o<0&&(c=-c),$n.copy(this);let f=1/c,d=1/l,g=1/a;return $n.elements[0]*=f,$n.elements[1]*=f,$n.elements[2]*=f,$n.elements[4]*=d,$n.elements[5]*=d,$n.elements[6]*=d,$n.elements[8]*=g,$n.elements[9]*=g,$n.elements[10]*=g,e.setFromRotationMatrix($n),i.x=c,i.y=l,i.z=a,this}makePerspective(t,e,i,s,o,c,l=jn,a=!1){let f=this.elements,d=2*o/(e-t),g=2*o/(i-s),p=(e+t)/(e-t),x=(i+s)/(i-s),y,b;if(a)y=o/(c-o),b=c*o/(c-o);else if(l===jn)y=-(c+o)/(c-o),b=-2*c*o/(c-o);else if(l===ar)y=-c/(c-o),b=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,c,l=jn,a=!1){let f=this.elements,d=2/(e-t),g=2/(i-s),p=-(e+t)/(e-t),x=-(i+s)/(i-s),y,b;if(a)y=1/(c-o),b=c/(c-o);else if(l===jn)y=-2/(c-o),b=-(c+o)/(c-o);else if(l===ar)y=-1/(c-o),b=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new nt,$n=new Ne,J0=new nt(0,0,0),j0=new nt(1,1,1),Fi=new nt,xa=new nt,Rn=new nt,$f=new Ne,qf=new Dn,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],c=s[4],l=s[8],a=s[1],f=s[5],d=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,Zf=new nt,Gs=new Dn,bi=new Ne,ya=new nt,lo=new nt,Q0=new nt,tg=new Dn,Jf=new nt(1,0,0),jf=new nt(0,1,0),Kf=new nt(0,0,1),Qf={type:"added"},eg={type:"removed"},Xs={type:"childadded",child:null},ih={type:"childremoved",child:null},en=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Ci,i=new Dn,s=new nt(1,1,1);function o(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ue}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(lo,ya,this.up):bi.lookAt(ya,lo,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(bi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let c=0,l=o.length;c<l;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let f=0,d=a.length;f<d;f++){let g=a[f];o(t.shapes,g)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,f=this.material.length;a<f;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){let l=c(t.geometries),a=c(t.materials),f=c(t.textures),d=c(t.images),g=c(t.shapes),p=c(t.skeletons),x=c(t.animations),y=c(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=s,i;function c(l){let a=[];for(let f in l){let d=l[f];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new nt(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,c=null,l=this._targetRay,a=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,i),_=this._getHandJoint(f,b);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let d=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],p=d.position.distanceTo(g.position),x=.02,y=.005;f.inputState.pinching&&p>x+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=x-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},va={h:0,s:0,l:0};le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=ru(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,c=2*i-o;this.r=sh(c,o,t+1/3),this.g=sh(c,o,t),this.b=sh(c,o,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function i(o){o!==void 0&&parseFloat(o)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],l=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let i=rp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return be.workingToColorSpace(gn.copy(this),t),Math.round(ve(gn.r*255,0,255))*65536+Math.round(ve(gn.g*255,0,255))*256+Math.round(ve(gn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,o=gn.b,c=Math.max(i,s,o),l=Math.min(i,s,o),a,f,d=(l+c)/2;if(l===c)a=0,f=0;else{let g=c-l;switch(f=d<=.5?g/(c+l):g/(2-c-l),c){case i:a=(s-o)/g+(s<o?6:0);break;case s:a=(o-i)/g+2;break;case o:a=(i-s)/g+4;break}a/=6}return t.h=a,t.s=f,t.l=d,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=bn){be.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(va);let i=yo(Ui.h,va.h,e),s=yo(Ui.s,va.s,e),o=yo(Ui.l,va.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new le;le.NAMES=rp;Eo=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new nt,Mi=new nt,rh=new nt,Si=new nt,Ws=new nt,Ys=new nt,td=new nt,oh=new nt,ah=new nt,lh=new nt,ch=new Xe,hh=new Xe,uh=new Xe,hi=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){qn.subVectors(s,e),Mi.subVectors(i,e),rh.subVectors(t,e);let c=qn.dot(qn),l=qn.dot(Mi),a=qn.dot(rh),f=Mi.dot(Mi),d=Mi.dot(rh),g=c*f-l*l;if(g===0)return o.set(0,0,0),null;let p=1/g,x=(f*a-l*d)*p,y=(c*d-l*a)*p;return o.set(1-x-y,y,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,o,c,l,a){return this.getBarycoord(t,e,i,s,Si)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,Si.x),a.addScaledVector(c,Si.y),a.addScaledVector(l,Si.z),a)}static getInterpolatedAttribute(t,e,i,s,o,c){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(ch,o.x),c.addScaledVector(hh,o.y),c.addScaledVector(uh,o.z),c}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),Mi.subVectors(t,e),qn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,c,l;Ws.subVectors(s,i),Ys.subVectors(o,i),oh.subVectors(t,i);let a=Ws.dot(oh),f=Ys.dot(oh);if(a<=0&&f<=0)return e.copy(i);ah.subVectors(t,s);let d=Ws.dot(ah),g=Ys.dot(ah);if(d>=0&&g<=d)return e.copy(s);let p=a*g-d*f;if(p<=0&&a>=0&&d<=0)return c=a/(a-d),e.copy(i).addScaledVector(Ws,c);lh.subVectors(t,o);let x=Ws.dot(lh),y=Ys.dot(lh);if(y>=0&&x<=y)return e.copy(o);let b=x*f-a*y;if(b<=0&&f>=0&&y<=0)return l=f/(f-y),e.copy(i).addScaledVector(Ys,l);let v=d*y-x*g;if(v<=0&&g-d>=0&&x-y>=0)return td.subVectors(o,s),l=(g-d)/(g-d+(x-y)),e.copy(s).addScaledVector(td,l);let _=1/(v+b+p);return c=b*_,l=p*_,e.copy(i).addScaledVector(Ws,c).addScaledVector(Ys,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,l=o.count;c<l;c++)t.isMesh===!0?t.getVertexPosition(c,Zn):Zn.fromBufferAttribute(o,c),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),ba.subVectors(this.max,co),$s.subVectors(t.a,co),qs.subVectors(t.b,co),Zs.subVectors(t.c,co),Bi.subVectors(qs,$s),ki.subVectors(Zs,qs),ps.subVectors($s,Zs);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ps.z,ps.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ps.z,0,-ps.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ps.y,ps.x,0];return!fh(e,$s,qs,Zs,ba)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,$s,qs,Zs,ba))?!1:(Ma.crossVectors(Bi,ki),e=[Ma.x,Ma.y,Ma.z],fh(e,$s,qs,Zs,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Zn=new nt,_a=new Vi,$s=new nt,qs=new nt,Zs=new nt,Bi=new nt,ki=new nt,ps=new nt,co=new nt,ba=new nt,Ma=new nt,ms=new nt;Qe=new nt,Sa=new Jt,ig=0,ke=class extends Kn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},To=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ao=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ze=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},sg=new Vi,ho=new nt,dh=new nt,vs=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(dh)),this.expandByPoint(ho.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rg=0,Hn=new Ne,ph=new en,Js=new nt,Ln=new Vi,uo=new Vi,ln=new nt,He=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P0(t)?Ao:To)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ue().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let c=t[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let o=0,c=e.length;o<c;o++){let l=e[o];uo.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Ln.min,uo.min),Ln.expandByPoint(ln),ln.addVectors(Ln.max,uo.max),Ln.expandByPoint(ln)):(Ln.expandByPoint(uo.min),Ln.expandByPoint(uo.max))}Ln.getCenter(i);let s=0;for(let o=0,c=t.count;o<c;o++)ln.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let o=0,c=e.length;o<c;o++){let l=e[o],a=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)ln.fromBufferAttribute(l,f),a&&(Js.fromBufferAttribute(t,f),ln.add(Js)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));let l=[],a=[];for(let w=0;w<i.count;w++)l[w]=new nt,a[w]=new nt;let f=new nt,d=new nt,g=new nt,p=new Jt,x=new Jt,y=new Jt,b=new nt,v=new nt;function _(w,D,U){f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),g.fromBufferAttribute(i,U),p.fromBufferAttribute(o,w),x.fromBufferAttribute(o,D),y.fromBufferAttribute(o,U),d.sub(f),g.sub(f),x.sub(p),y.sub(p);let N=1/(x.x*y.y-y.x*x.y);isFinite(N)&&(b.copy(d).multiplyScalar(y.y).addScaledVector(g,-x.y).multiplyScalar(N),v.copy(g).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(N),l[w].add(b),l[D].add(b),l[U].add(b),a[w].add(v),a[D].add(v),a[U].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let w=0,D=A.length;w<D;++w){let U=A[w],N=U.start,k=U.count;for(let z=N,B=N+k;z<B;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let P=new nt,S=new nt,L=new nt,E=new nt;function C(w){L.fromBufferAttribute(s,w),E.copy(L);let D=l[w];P.copy(D),P.sub(L.multiplyScalar(L.dot(D))).normalize(),S.crossVectors(E,D);let N=S.dot(a[w])<0?-1:1;c.setXYZW(w,P.x,P.y,P.z,N)}for(let w=0,D=A.length;w<D;++w){let U=A[w],N=U.start,k=U.count;for(let z=N,B=N+k;z<B;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new nt,o=new nt,c=new nt,l=new nt,a=new nt,f=new nt,d=new nt,g=new nt;if(t)for(let p=0,x=t.count;p<x;p+=3){let y=t.getX(p+0),b=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,b),c.fromBufferAttribute(e,v),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),l.fromBufferAttribute(i,y),a.fromBufferAttribute(i,b),f.fromBufferAttribute(i,v),l.add(d),a.add(d),f.add(d),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(b,a.x,a.y,a.z),i.setXYZ(v,f.x,f.y,f.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(l,a){let f=l.array,d=l.itemSize,g=l.normalized,p=new f.constructor(a.length*d),x=0,y=0;for(let b=0,v=a.length;b<v;b++){l.isInterleavedBufferAttribute?x=a[b]*l.data.stride+l.offset:x=a[b]*d;for(let _=0;_<d;_++)p[y++]=f[x++]}return new ke(p,d,g)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],f=t(a,i);e.setAttribute(l,f)}let o=this.morphAttributes;for(let l in o){let a=[],f=o[l];for(let d=0,g=f.length;d<g;d++){let p=f[d],x=t(p,i);a.push(x)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,a=c.length;l<a;l++){let f=c[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let f in a)a[f]!==void 0&&(t[f]=a[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let f=i[a];t.data.attributes[a]=f.toJSON(t.data)}let s={},o=!1;for(let a in this.morphAttributes){let f=this.morphAttributes[a],d=[];for(let g=0,p=f.length;g<p;g++){let x=f[g];d.push(x.toJSON(t.data))}d.length>0&&(s[a]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],g=o[f];for(let p=0,x=g.length;p<x;p++)d.push(g[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,d=c.length;f<d;f++){let g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ll=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},_n=new nt,Co=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){So("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){So("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mh=new nt,og=new nt,ag=new ue,Nn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mh.subVectors(i,e).cross(og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(s,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ag.getNormalMatrix(t),s=this.coplanarPoint(mh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lg=0,di=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=br,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=zh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let c=[];for(let l in o){let a=o[l];delete a.metadata,c.push(a)}return c}if(e){let o=s(t.textures),c=s(t.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dr=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fo=new nt,Ks=new nt,Qs=new nt,tr=new Jt,po=new Jt,op=new Ne,wa=new nt,mo=new nt,Ea=new nt,ed=new Jt,gh=new Jt,nd=new Jt,Po=class extends en{constructor(t=new dr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ll(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Co(i,3,0,!1)),js.setAttribute("uv",new Co(i,2,3,!1))}this.geometry=js,this.material=t,this.center=new Jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let c=this.center;Ta(wa.set(-.5,-.5,0),Qs,c,Ks,s,o),Ta(mo.set(.5,-.5,0),Qs,c,Ks,s,o),Ta(Ea.set(.5,.5,0),Qs,c,Ks,s,o),ed.set(0,0),gh.set(1,0),nd.set(1,1);let l=t.ray.intersectTriangle(wa,mo,Ea,!1,fo);if(l===null&&(Ta(mo.set(-.5,.5,0),Qs,c,Ks,s,o),gh.set(0,1),l=t.ray.intersectTriangle(wa,Ea,mo,!1,fo),l===null))return;let a=t.ray.origin.distanceTo(fo);a<t.near||a>t.far||e.push({distance:a,point:fo.clone(),uv:hi.getInterpolation(fo,wa,mo,Ea,ed,gh,nd,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ei=new nt,xh=new nt,Aa=new nt,Ca=new nt,Hi=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xh.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(xh);let o=t.distanceTo(e)*.5,c=-this.direction.dot(Aa),l=Ca.dot(this.direction),a=-Ca.dot(Aa),f=Ca.lengthSq(),d=Math.abs(1-c*c),g,p,x,y;if(d>0)if(g=c*a-l,p=c*l-a,y=o*d,g>=0)if(p>=-y)if(p<=y){let b=1/d;g*=b,p*=b,x=g*(g+c*p+2*l)+p*(c*g+p+2*a)+f}else p=o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p=-o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p<=-y?(g=Math.max(0,-(-c*o+l)),p=g>0?-o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f):p<=y?(g=0,p=Math.min(Math.max(-o,-a),o),x=p*(p+2*a)+f):(g=Math.max(0,-(c*o+l)),p=g>0?o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f);else p=c>0?-o:o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(xh).addScaledVector(Aa,p),x}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,o=t.radius*t.radius;if(s>o)return null;let c=Math.sqrt(o-s),l=i-c,a=i+c;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,c,l,a,f=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(o=(t.min.y-p.y)*d,c=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,c=(t.min.y-p.y)*d),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),g>=0?(l=(t.min.z-p.z)*g,a=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,a=(t.min.z-p.z)*g),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,o){let c=this.origin,l=this.direction,a=l.x,f=l.y,d=l.z,g=t.x-c.x,p=t.y-c.y,x=t.z-c.z,y=e.x-c.x,b=e.y-c.y,v=e.z-c.z,_=i.x-c.x,A=i.y-c.y,P=i.z-c.z,S=Math.abs(a),L=Math.abs(f),E=Math.abs(d),C,w,D,U,N,k,z,B,W,Z,Q,V;if(S>=L&&S>=E?(D=a,k=g,W=y,V=_,a>=0?(C=f,w=d,U=p,N=x,z=b,B=v,Z=A,Q=P):(C=d,w=f,U=x,N=p,z=v,B=b,Z=P,Q=A)):L>=E?(D=f,k=p,W=b,V=A,f>=0?(C=d,w=a,U=x,N=g,z=v,B=y,Z=P,Q=_):(C=a,w=d,U=g,N=x,z=y,B=v,Z=_,Q=P)):(D=d,k=x,W=v,V=P,d>=0?(C=a,w=f,U=g,N=p,z=y,B=b,Z=_,Q=A):(C=f,w=a,U=p,N=g,z=b,B=y,Z=A,Q=_)),D===0)return null;let j=C/D,Y=w/D,ot=1/D,yt=U-j*k,vt=N-Y*k,Bt=z-j*W,Lt=B-Y*W,Wt=Z-j*V,dt=Q-Y*V,pt=Wt*Lt-dt*Bt,Ct=yt*dt-vt*Wt,Qt=Bt*vt-Lt*yt;if(s){if(pt<0||Ct<0||Qt<0)return null}else if((pt<0||Ct<0||Qt<0)&&(pt>0||Ct>0||Qt>0))return null;let Ot=pt+Ct+Qt;if(Ot===0)return null;let Kt=ot*(pt*k+Ct*W+Qt*V);return(Ot>0?Kt<0:Kt>0)?null:this.at(Kt/Ot,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new Ne,gs=new Hi,Pa=new vs,sd=new nt,Ia=new nt,Ra=new nt,La=new nt,yh=new nt,Na=new nt,rd=new nt,Da=new nt,we=class extends en{constructor(t=new He,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Na.set(0,0,0);for(let a=0,f=o.length;a<f;a++){let d=l[a],g=o[a];d!==0&&(yh.fromBufferAttribute(g,t),c?Na.addScaledVector(yh,d):Na.addScaledVector(yh.sub(e),d))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(o),gs.copy(t.ray).recast(t.near),!(Pa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Pa,sd)===null||gs.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(o).invert(),gs.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,o=this.geometry,c=this.material,l=o.index,a=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,g=o.attributes.normal,p=o.groups,x=o.drawRange;if(l!==null)if(Array.isArray(c))for(let y=0,b=p.length;y<b;y++){let v=p[y],_=c[v.materialIndex],A=Math.max(v.start,x.start),P=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let S=A,L=P;S<L;S+=3){let E=l.getX(S),C=l.getX(S+1),w=l.getX(S+2);s=Oa(this,_,t,i,f,d,g,E,C,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(l.count,x.start+x.count);for(let v=y,_=b;v<_;v+=3){let A=l.getX(v),P=l.getX(v+1),S=l.getX(v+2);s=Oa(this,c,t,i,f,d,g,A,P,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(c))for(let y=0,b=p.length;y<b;y++){let v=p[y],_=c[v.materialIndex],A=Math.max(v.start,x.start),P=Math.min(a.count,Math.min(v.start+v.count,x.start+x.count));for(let S=A,L=P;S<L;S+=3){let E=S,C=S+1,w=S+2;s=Oa(this,_,t,i,f,d,g,E,C,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(a.count,x.start+x.count);for(let v=y,_=b;v<_;v+=3){let A=v,P=v+1,S=v+2;s=Oa(this,c,t,i,f,d,g,A,P,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};cl=class extends Mn{constructor(t=null,e=1,i=1,s,o,c,l,a,f=cn,d=cn,g,p){super(null,c,l,a,f,d,s,o,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=new vs,hg=new Jt(.5,.5),Fa=new nt,pr=class{constructor(t=new Nn,e=new Nn,i=new Nn,s=new Nn,o=new Nn,c=new Nn){this.planes=[t,e,i,s,o,c]}set(t,e,i,s,o,c){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(c),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){let s=this.planes,o=t.elements,c=o[0],l=o[1],a=o[2],f=o[3],d=o[4],g=o[5],p=o[6],x=o[7],y=o[8],b=o[9],v=o[10],_=o[11],A=o[12],P=o[13],S=o[14],L=o[15];if(s[0].setComponents(f-c,x-d,_-y,L-A).normalize(),s[1].setComponents(f+c,x+d,_+y,L+A).normalize(),s[2].setComponents(f+l,x+g,_+b,L+P).normalize(),s[3].setComponents(f-l,x-g,_-b,L-P).normalize(),i)s[4].setComponents(a,p,v,S).normalize(),s[5].setComponents(f-a,x-p,_-v,L-S).normalize();else if(s[4].setComponents(f-a,x-p,_-v,L-S).normalize(),e===jn)s[5].setComponents(f+a,x+p,_+v,L+S).normalize();else if(e===ar)s[5].setComponents(a,p,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=hg.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qn=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hl=new nt,ul=new nt,od=new Ne,go=new Hi,Ua=new vs,vh=new nt,ad=new nt,_s=class extends en{constructor(t=new He,e=new Qn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)hl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=hl.distanceTo(ul);t.setAttribute("lineDistance",new ze(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=o,t.ray.intersectsSphere(Ua)===!1)return;od.copy(s).invert(),go.copy(t.ray).applyMatrix4(od);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,c.start),y=Math.min(d.count,c.start+c.count);for(let b=x,v=y-1;b<v;b+=f){let _=d.getX(b),A=d.getX(b+1),P=Ba(this,t,go,a,_,A,b);P&&e.push(P)}if(this.isLineLoop){let b=d.getX(y-1),v=d.getX(x),_=Ba(this,t,go,a,b,v,y-1);_&&e.push(_)}}else{let x=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let b=x,v=y-1;b<v;b+=f){let _=Ba(this,t,go,a,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=Ba(this,t,go,a,y-1,x,y-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};ld=new nt,cd=new nt,bs=class extends _s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new ze(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Io=class extends Mn{constructor(t=[],e=Ki,i,s,o,c,l,a,f,d){super(t,e,i,s,o,c,l,a,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ro=class extends Mn{constructor(t,e,i,s,o,c,l,a,f){super(t,e,i,s,o,c,l,a,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends Mn{constructor(t,e,i=ni,s,o,c,l=cn,a=cn,f,d=fi,g=1){if(d!==fi&&d!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,o,c,l,a,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fl=class extends Gi{constructor(t,e=ni,i=Ki,s,o,c=cn,l=cn,a,f=fi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,o,c,l,a,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lo=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class n extends He{constructor(t=1,e=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};let l=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let a=[],f=[],d=[],g=[],p=0,x=0;y("z","y","x",-1,-1,i,e,t,c,o,0),y("z","y","x",1,-1,i,e,-t,c,o,1),y("x","z","y",1,1,t,i,e,s,c,2),y("x","z","y",1,-1,t,i,-e,s,c,3),y("x","y","z",1,-1,t,e,i,s,o,4),y("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(g,2));function y(b,v,_,A,P,S,L,E,C,w,D){let U=S/C,N=L/w,k=S/2,z=L/2,B=E/2,W=C+1,Z=w+1,Q=0,V=0,j=new nt;for(let Y=0;Y<Z;Y++){let ot=Y*N-z;for(let yt=0;yt<W;yt++){let vt=yt*U-k;j[b]=vt*A,j[v]=ot*P,j[_]=B,f.push(j.x,j.y,j.z),j[b]=0,j[v]=0,j[_]=E>0?1:-1,d.push(j.x,j.y,j.z),g.push(yt/C),g.push(1-Y/w),Q+=1}}for(let Y=0;Y<w;Y++)for(let ot=0;ot<C;ot++){let yt=p+ot+W*Y,vt=p+ot+W*(Y+1),Bt=p+(ot+1)+W*(Y+1),Lt=p+(ot+1)+W*Y;a.push(yt,vt,Lt),a.push(vt,Bt,Lt),V+=6}l.addGroup(x,V,D),x+=V,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ti=class n extends He{constructor(t=1,e=1,i=1,s=32,o=1,c=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:l,thetaLength:a};let f=this;s=Math.floor(s),o=Math.floor(o);let d=[],g=[],p=[],x=[],y=0,b=[],v=i/2,_=0;A(),c===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(x,2));function A(){let S=new nt,L=new nt,E=0,C=(e-t)/i;for(let w=0;w<=o;w++){let D=[],U=w/o,N=U*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,B=z*a+l,W=Math.sin(B),Z=Math.cos(B);L.x=N*W,L.y=-U*i+v,L.z=N*Z,g.push(L.x,L.y,L.z),S.set(W,C,Z).normalize(),p.push(S.x,S.y,S.z),x.push(z,1-U),D.push(y++)}b.push(D)}for(let w=0;w<s;w++)for(let D=0;D<o;D++){let U=b[D][w],N=b[D+1][w],k=b[D+1][w+1],z=b[D][w+1];(t>0||D!==0)&&(d.push(U,N,z),E+=3),(e>0||D!==o-1)&&(d.push(N,k,z),E+=3)}f.addGroup(_,E,0),_+=E}function P(S){let L=y,E=new Jt,C=new nt,w=0,D=S===!0?t:e,U=S===!0?1:-1;for(let k=1;k<=s;k++)g.push(0,v*U,0),p.push(0,U,0),x.push(.5,.5),y++;let N=y;for(let k=0;k<=s;k++){let B=k/s*a+l,W=Math.cos(B),Z=Math.sin(B);C.x=D*Z,C.y=v*U,C.z=D*W,g.push(C.x,C.y,C.z),p.push(0,U,0),E.x=W*.5+.5,E.y=Z*.5*U+.5,x.push(E.x,E.y),y++}for(let k=0;k<s;k++){let z=L+k,B=N+k;S===!0?d.push(B,B+1,z):d.push(B+1,B,z),w+=3}f.addGroup(_,w,S===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class n extends ti{constructor(t=1,e=1,i=32,s=1,o=!1,c=0,l=Math.PI*2){super(0,t,e,i,s,o,c,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=new nt,za=new nt,_h=new nt,Va=new hi,mr=class extends He{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),o=Math.cos(sr*e),c=t.getIndex(),l=t.getAttribute("position"),a=c?c.count:l.count,f=[0,0,0],d=["a","b","c"],g=new Array(3),p={},x=[];for(let y=0;y<a;y+=3){c?(f[0]=c.getX(y),f[1]=c.getX(y+1),f[2]=c.getX(y+2)):(f[0]=y,f[1]=y+1,f[2]=y+2);let{a:b,b:v,c:_}=Va;if(b.fromBufferAttribute(l,f[0]),v.fromBufferAttribute(l,f[1]),_.fromBufferAttribute(l,f[2]),Va.getNormal(_h),g[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,g[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,g[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let A=0;A<3;A++){let P=(A+1)%3,S=g[A],L=g[P],E=Va[d[A]],C=Va[d[P]],w=`${S}_${L}`,D=`${L}_${S}`;D in p&&p[D]?(_h.dot(p[D].normal)<=o&&(x.push(E.x,E.y,E.z),x.push(C.x,C.y,C.z)),p[D]=null):w in p||(p[w]={index0:f[A],index1:f[P],normal:_h.clone()})}}for(let y in p)if(p[y]){let{index0:b,index1:v}=p[y];ka.fromBufferAttribute(l,b),za.fromBufferAttribute(l,v),x.push(ka.x,ka.y,ka.z),x.push(za.x,za.y,za.z)}this.setAttribute("position",new ze(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Ih=class{static triangulate(t,e,i=2){return ug(t,e,i)}},Fo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];ud(t),fd(i,t);let c=t.length;e.forEach(ud);for(let a=0;a<e.length;a++)s.push(c),c+=e[a].length,fd(i,e[a]);let l=Ih.triangulate(i,s);for(let a=0;a<l.length;a+=3)o.push(l.slice(a,a+3));return o}};Uo=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,c=e/2,l=Math.floor(i),a=Math.floor(s),f=l+1,d=a+1,g=t/l,p=e/a,x=[],y=[],b=[],v=[];for(let _=0;_<d;_++){let A=_*p-c;for(let P=0;P<f;P++){let S=P*g-o;y.push(S,-A,0),b.push(0,0,1),v.push(P/l),v.push(1-_/a)}}for(let _=0;_<a;_++)for(let A=0;A<l;A++){let P=A+f*_,S=A+f*(_+1),L=A+1+f*(_+1),E=A+1+f*_;x.push(P,S,E),x.push(S,L,E)}this.setIndex(x),this.setAttribute("position",new ze(y,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bo=class n extends He{constructor(t=.5,e=1,i=32,s=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],f=[],d=[],g=t,p=(e-t)/s,x=new nt,y=new Jt;for(let b=0;b<=s;b++){for(let v=0;v<=i;v++){let _=o+v/i*c;x.x=g*Math.cos(_),x.y=g*Math.sin(_),a.push(x.x,x.y,x.z),f.push(0,0,1),y.x=(x.x/e+1)/2,y.y=(x.y/e+1)/2,d.push(y.x,y.y)}g+=p}for(let b=0;b<s;b++){let v=b*(i+1);for(let _=0;_<i;_++){let A=_+v,P=A,S=A+i+1,L=A+i+2,E=A+1;l.push(P,S,E),l.push(S,L,E)}}this.setIndex(l),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wi=class n extends He{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,c=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(c+l,Math.PI),f=0,d=[],g=new nt,p=new nt,x=[],y=[],b=[],v=[];for(let _=0;_<=i;_++){let A=[],P=_/i,S=c+P*l,L=t*Math.cos(S),E=Math.sqrt(t*t-L*L),C=0;_===0&&c===0?C=.5/e:_===i&&a===Math.PI&&(C=-.5/e);for(let w=0;w<=e;w++){let D=w/e,U=s+D*o;g.x=-E*Math.cos(U),g.y=L,g.z=E*Math.sin(U),y.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),v.push(D+C,1-P),A.push(f++)}d.push(A)}for(let _=0;_<i;_++)for(let A=0;A<e;A++){let P=d[_][A+1],S=d[_][A],L=d[_+1][A],E=d[_+1][A+1];(_!==0||c>0)&&x.push(P,S,E),(_!==i-1||a<Math.PI)&&x.push(S,L,E)}this.setIndex(x),this.setAttribute("position",new ze(y,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};up={clone:As,merge:vn},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ko=class extends Qn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Yi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let c;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=s,s=e[++i],t<s)break t}c=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(i=2,o=l);for(let a=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=o,o=e[--i-1],t>=o)break t}c=i,i=0;break e}break n}for(;i<c;){let l=i+c>>>1;t<e[l]?c=l:i=l+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=i[o+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,c=t+1,l=s[o],a=s[c];if(l===void 0)switch(this.getSettings_().endingStart){case Th:o=t,l=2*e-i;break;case Ah:o=s.length-2,l=e+s[o]-s[o+1];break;default:o=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Th:c=t,a=2*i-e;break;case Ah:c=1,a=i+s[1]-s[0];break;default:c=t-1,a=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(a-i),this._offsetPrev=o*d,this._offsetNext=c*d}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(i-e)/(s-e),b=y*y,v=b*y,_=-p*v+2*p*b-p*y,A=(1+p)*v+(-1.5-2*p)*b+(-.5+p)*y+1,P=(-1-x)*v+(1.5+x)*b+.5*y,S=x*v-x*b;for(let L=0;L!==l;++L)o[L]=_*c[d+L]+A*c[f+L]+P*c[a+L]+S*c[g+L];return o}},xl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=(i-e)/(s-e),g=1-d;for(let p=0;p!==l;++p)o[p]=c[f+p]*g+c[a+p]*d;return o}},yl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends Yi{interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this.inTangents,g=this.outTangents;if(!d||!g){let y=(i-e)/(s-e),b=1-y;for(let v=0;v!==l;++v)o[v]=c[f+v]*b+c[a+v]*y;return o}let p=l*2,x=t-1;for(let y=0;y!==l;++y){let b=c[f+y],v=c[a+y],_=x*p+y*2,A=g[_],P=g[_+1],S=t*p+y*2,L=d[S],E=d[S+1],C=Lg(i,e,A,L,s);o[y]=fp(C,b,P,E,v)}return o}};Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),bh(t.settings)&&(i.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;bh(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,c=s-1;for(;o!==s&&i[o]<t;)++o;for(;c!==-1&&i[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let l=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*l,c*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let l=0;l!==o;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){ne("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(c!==null&&c>a){ne("KeyframeTrack: Out of order keys.",this,l,a,c),t=!1;break}c=a}if(s!==void 0&&I0(s))for(let l=0,a=s.length;l!==a;++l){let f=s[l];if(isNaN(f)){ne("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,o=t.length-1,c=1;for(let l=1;l<o;++l){let a=!1,f=t[l],d=t[l+1];if(f!==d&&(l!==1||f!==t[0]))if(s)a=!0;else{let g=l*i,p=g-i,x=g+i;for(let y=0;y!==i;++y){let b=e[g+y];if(b!==e[p+y]||b!==e[x+y]){a=!0;break}}}if(a){if(l!==c){t[c]=t[l];let g=l*i,p=c*i;for(let x=0;x!==i;++x)e[p+x]=e[g+x]}++c}}if(o>0){t[c]=t[o];for(let l=o*i,a=c*i,f=0;f!==i;++f)e[a+f]=e[l+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,bh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=sl;$i=class extends Un{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=vo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;_l=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="color";bl=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";Ml=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),f=t*l;for(let d=f+l;f!==d;f+=4)Dn.slerpFlat(o,0,c,f-l,c,f,a);return o}},zo=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Un{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=vo;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Sl=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="vector";wl=class{constructor(t,e,i){let s=this,o=!1,c=0,l=0,a,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,o===!1&&s.onStart!==void 0&&s.onStart(d,c,l),o=!0},this.itemEnd=function(d){c++,s.onProgress!==void 0&&s.onProgress(d,c,l),c===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,g){return f.push(d,g),this},this.removeHandler=function(d){let g=f.indexOf(d);return g!==-1&&f.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=f.length;g<p;g+=2){let x=f[g],y=f[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new wl,El=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";Vo=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ho=class extends Vo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new Ne,md=new nt,gd=new nt,Tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,c=s?s.z/o.x:1,l=s?s.w/o.y:1,a=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xa=new nt,Wa=new Dn,ci=new nt,Go=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,Wa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Wa,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Xa,Wa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Wa,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new nt,xd=new Jt,yd=new Jt,xn=class extends Go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,xd,yd),e.subVectors(yd,xd)}setViewOffset(t,e,i,s,o,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let a=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/a,e-=c.offsetY*i/f,s*=c.width/a,i*=c.height/f}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xr=class extends Go{constructor(t=-1,e=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,c=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,c,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends Tl{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},nr=-90,ir=1,Al=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(nr,ir,t,e);s.layers=this.layers,this.add(s);let o=new xn(nr,ir,t,e);o.layers=this.layers,this.add(o);let c=new xn(nr,ir,t,e);c.layers=this.layers,this.add(c);let l=new xn(nr,ir,t,e);l.layers=this.layers,this.add(l);let a=new xn(nr,ir,t,e);a.layers=this.layers,this.add(a);let f=new xn(nr,ir,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,c,l,a]=e;for(let f of e)this.remove(f);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,c,l,a,f,d]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,p,x),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Cl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},lu="\\[\\]\\.:\\/",Ng=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",Dg="[^"+lu.replace("\\.","")+"]",Og=/((?:WC+[\/:])*)/.source.replace("WC",cu),Fg=/(WCOD+)?/.source.replace("WCOD",Dg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),kg=new RegExp("^"+Og+Fg+Ug+Bg+"$"),zg=["material","materials","bones","map"],Lh=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(t){let e=kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);zg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let c=0;c<o.length;c++){let l=o[c];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[s];if(c===void 0){let f=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Lh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];JS=new Float32Array(1),vd=new Ne,Xo=class{constructor(t,e,i=0,s=1/0){this.ray=new Hi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return Nh(t,this,i,e),i.sort(_d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Nh(t[s],this,i,e);return i.sort(_d),i}};vr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Dh=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}},bd=new nt,Wo=class extends en{constructor(t=new nt(0,0,1),e=new nt(0,0,0),i=1,s=16776960,o=i*.2,c=o*.2){super(),this.type="ArrowHelper",Ya===void 0&&(Ya=new He,Ya.setAttribute("position",new ze([0,0,0,0,1,0],3)),Sh=new Ms(.5,1,5,1),Sh.translate(0,-.5,0)),this.position.copy(e),this.line=new _s(Ya,new Qn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new we(Sh,new On({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,o,c)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{bd.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(bd,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Yo=class extends Kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Op(){let n=null,t=!1,e=null,i=null;function s(o,c){i=n.requestAnimationFrame(s),e(o,c)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Gg(n){let t=new WeakMap;function e(l,a){let f=l.array,d=l.usage,g=f.byteLength,p=n.createBuffer();n.bindBuffer(a,p),n.bufferData(a,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function i(l,a,f){let d=a.array,g=a.updateRanges;if(n.bindBuffer(f,l),g.length===0)n.bufferSubData(f,0,d);else{g.sort((x,y)=>x.start-y.start);let p=0;for(let x=1;x<g.length;x++){let y=g[p],b=g[x];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++p,g[p]=b)}g.length=p+1;for(let x=0,y=g.length;x<y;x++){let b=g[x];n.bufferSubData(f,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function c(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,a));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,a),f.version=l.version}}return{get:s,remove:o,update:c}}function Ev(n,t,e,i,s,o){let c=new le(0),l=s===!0?0:1,a,f,d=null,g=0,p=null;function x(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){let S=A.backgroundBlurriness>0;P=t.get(P,S)}return P}function y(A){let P=!1,S=x(A);S===null?v(c,l):S&&S.isColor&&(v(S,1),P=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(A,P){let S=x(P);S&&(S.isCubeTexture||S.mapping===qo)?(f===void 0&&(f=new we(new Xi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:As(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(P.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Fp),f.material.toneMapped=be.getTransfer(S.colorSpace)!==Re,(d!==S||g!==S.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(a===void 0&&(a=new we(new Uo(2,2),new Fn({name:"BackgroundMaterial",uniforms:As(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=S,a.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,a.material.toneMapped=be.getTransfer(S.colorSpace)!==Re,S.matrixAutoUpdate===!0&&S.updateMatrix(),a.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function v(A,P){A.getRGB(xc,au(n)),e.buffers.color.setClear(xc.r,xc.g,xc.b,P,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,P=1){c.set(A),l=P,v(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,v(c,l)},render:y,addToRenderList:b,dispose:_}}function Tv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,c=!1;function l(N,k,z,B,W){let Z=!1,Q=g(N,B,z,k);o!==Q&&(o=Q,f(o.object)),Z=x(N,B,z,W),Z&&y(N,B,z,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||c)&&(c=!1,S(N,k,z,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function a(){return n.createVertexArray()}function f(N){return n.bindVertexArray(N)}function d(N){return n.deleteVertexArray(N)}function g(N,k,z,B){let W=B.wireframe===!0,Z=i[k.id];Z===void 0&&(Z={},i[k.id]=Z);let Q=N.isInstancedMesh===!0?N.id:0,V=Z[Q];V===void 0&&(V={},Z[Q]=V);let j=V[z.id];j===void 0&&(j={},V[z.id]=j);let Y=j[W];return Y===void 0&&(Y=p(a()),j[W]=Y),Y}function p(N){let k=[],z=[],B=[];for(let W=0;W<e;W++)k[W]=0,z[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:B,object:N,attributes:{},index:null}}function x(N,k,z,B){let W=o.attributes,Z=k.attributes,Q=0,V=z.getAttributes();for(let j in V)if(V[j].location>=0){let ot=W[j],yt=Z[j];if(yt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(yt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(yt=N.instanceColor)),ot===void 0||ot.attribute!==yt||yt&&ot.data!==yt.data)return!0;Q++}return o.attributesNum!==Q||o.index!==B}function y(N,k,z,B){let W={},Z=k.attributes,Q=0,V=z.getAttributes();for(let j in V)if(V[j].location>=0){let ot=Z[j];ot===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor));let yt={};yt.attribute=ot,ot&&ot.data&&(yt.data=ot.data),W[j]=yt,Q++}o.attributes=W,o.attributesNum=Q,o.index=B}function b(){let N=o.newAttributes;for(let k=0,z=N.length;k<z;k++)N[k]=0}function v(N){_(N,0)}function _(N,k){let z=o.newAttributes,B=o.enabledAttributes,W=o.attributeDivisors;z[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),W[N]!==k&&(n.vertexAttribDivisor(N,k),W[N]=k)}function A(){let N=o.newAttributes,k=o.enabledAttributes;for(let z=0,B=k.length;z<B;z++)k[z]!==N[z]&&(n.disableVertexAttribArray(z),k[z]=0)}function P(N,k,z,B,W,Z,Q){Q===!0?n.vertexAttribIPointer(N,k,z,W,Z):n.vertexAttribPointer(N,k,z,B,W,Z)}function S(N,k,z,B){b();let W=B.attributes,Z=z.getAttributes(),Q=k.defaultAttributeValues;for(let V in Z){let j=Z[V];if(j.location>=0){let Y=W[V];if(Y===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let ot=Y.normalized,yt=Y.itemSize,vt=t.get(Y);if(vt===void 0)continue;let Bt=vt.buffer,Lt=vt.type,Wt=vt.bytesPerElement,dt=Lt===n.INT||Lt===n.UNSIGNED_INT||Y.gpuType===Ll;if(Y.isInterleavedBufferAttribute){let pt=Y.data,Ct=pt.stride,Qt=Y.offset;if(pt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<j.locationSize;Ot++)_(j.location+Ot,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ot=0;Ot<j.locationSize;Ot++)v(j.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let Ot=0;Ot<j.locationSize;Ot++)P(j.location+Ot,yt/j.locationSize,Lt,ot,Ct*Wt,(Qt+yt/j.locationSize*Ot)*Wt,dt)}else{if(Y.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)_(j.location+pt,Y.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<j.locationSize;pt++)v(j.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let pt=0;pt<j.locationSize;pt++)P(j.location+pt,yt/j.locationSize,Lt,ot,yt*Wt,yt/j.locationSize*pt*Wt,dt)}}else if(Q!==void 0){let ot=Q[V];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(j.location,ot);break;case 3:n.vertexAttrib3fv(j.location,ot);break;case 4:n.vertexAttrib4fv(j.location,ot);break;default:n.vertexAttrib1fv(j.location,ot)}}}}A()}function L(){D();for(let N in i){let k=i[N];for(let z in k){let B=k[z];for(let W in B){let Z=B[W];for(let Q in Z)d(Z[Q].object),delete Z[Q];delete B[W]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let z in k){let B=k[z];for(let W in B){let Z=B[W];for(let Q in Z)d(Z[Q].object),delete Z[Q];delete B[W]}}delete i[N.id]}function C(N){for(let k in i){let z=i[k];for(let B in z){let W=z[B];if(W[N.id]===void 0)continue;let Z=W[N.id];for(let Q in Z)d(Z[Q].object),delete Z[Q];delete W[N.id]}}}function w(N){for(let k in i){let z=i[k],B=N.isInstancedMesh===!0?N.id:0,W=z[B];if(W!==void 0){for(let Z in W){let Q=W[Z];for(let V in Q)d(Q[V].object),delete Q[V];delete W[Z]}delete z[B],Object.keys(z).length===0&&delete i[k]}}}function D(){U(),c=!0,o!==s&&(o=s,f(o.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:v,disableUnusedAttributes:A}}function Av(n,t,e){let i;function s(a){i=a}function o(a,f){n.drawArrays(i,a,f),e.update(f,i,1)}function c(a,f,d){d!==0&&(n.drawArraysInstanced(i,a,f,d),e.update(f,i,d))}function l(a,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Cv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(C){return!(C!==Xn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let w=C===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Cn&&C!==ii&&!w&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=a(f);d!==f&&(ee("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let g=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:c,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:S,maxSamples:L,samples:E}}function Pv(n){let t=this,e=null,i=0,s=!1,o=!1,c=new Nn,l=new ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,p){e=d(g,p,0)},this.setState=function(g,p,x){let y=g.clippingPlanes,b=g.clipIntersection,v=g.clipShadows,_=n.get(g);if(!s||y===null||y.length===0||o&&!v)o?d(null):f();else{let A=o?0:i,P=A*4,S=_.clippingState||null;a.value=S,S=d(y,p,P,x);for(let L=0;L!==P;++L)S[L]=e[L];_.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function f(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,p,x,y){let b=g!==null?g.length:0,v=null;if(b!==0){if(v=a.value,y!==!0||v===null){let _=x+b*4,A=p.matrixWorldInverse;l.getNormalMatrix(A),(v===null||v.length<_)&&(v=new Float32Array(_));for(let P=0,S=x;P!==b;++P,S+=4)c.copy(g[P]).applyMatrix4(A,l),c.normal.toArray(v,S),v[S+3]=c.constant}a.value=v,a.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}function Dv(n){let t=[],e=[],i=n,s=n-Er+1+Iv;for(let o=0;o<s;o++){let c=Math.pow(2,i);t.push(c);let l=1/(c-2),a=-l,f=1+l,d=[a,a,f,a,f,f,a,a,f,f,a,f],g=6,p=6,x=3,y=new Float32Array(x*p*g),b=new Float32Array(x*p*g);for(let _=0;_<g;_++){let A=_%3*2/3-1,P=_>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(S,x*p*_);for(let L=0;L<p;L++){let E=d[L*2]*2-1,C=d[L*2+1]*2-1;_===0?Cs.set(1,C,E):_===1?Cs.set(-E,1,-C):_===2?Cs.set(-E,C,1):_===3?Cs.set(-1,C,-E):_===4?Cs.set(-E,-1,C):Cs.set(E,C,-1),Cs.toArray(b,(_*p+L)*x)}}let v=new He;v.setAttribute("position",new ke(y,x)),v.setAttribute("outputDirection",new ke(b,x)),e.push(new we(v,null)),i>Er&&i--}return{lodMeshes:e,sizeLods:t}}function mp(n,t,e){let i=new An(n,t,e);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ov(n,t,e){return new Fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Fv(n,t,e){return new Fn({name:"SphericalGaussianBlur",defines:{SAMPLES:Rv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function gp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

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
	`}function Uv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?c(p):o(p)}function o(p){if(p&&p.isTexture){let x=p.mapping;if(x===Pl||x===Il)if(t.has(p)){let y=t.get(p).texture;return l(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let b=new _c(y.height);return b.fromEquirectangularTexture(n,p),t.set(p,b),p.addEventListener("dispose",f),l(b.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){let x=p.mapping,y=x===Pl||x===Il,b=x===Ki||x===Es;if(y||b){let v=e.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return i===null&&(i=new vc(n)),v=y?i.fromEquirectangular(p,v):i.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),v.texture;if(v!==void 0)return v.texture;{let A=p.image;return y&&A&&A.height>0||b&&A&&a(A)?(i===null&&(i=new vc(n)),v=y?i.fromEquirectangular(p):i.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),p.addEventListener("dispose",d),v.texture):null}}}return p}function l(p,x){return x===Pl?p.mapping=Ki:x===Il&&(p.mapping=Es),p}function a(p){let x=0,y=6;for(let b=0;b<y;b++)p[b]!==void 0&&x++;return x===y}function f(p){let x=p.target;x.removeEventListener("dispose",f);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function d(p){let x=p.target;x.removeEventListener("dispose",d);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function Bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ys("WebGLRenderer: "+i+" extension not supported."),s}}}function kv(n,t,e,i){let s={},o=new WeakMap;function c(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",c),delete s[p.id];let x=o.get(p);x&&(t.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(g,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function a(g){let p=g.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(g){let p=[],x=g.index,y=g.attributes.position,b=0;if(y===void 0)return;if(x!==null){let A=x.array;b=x.version;for(let P=0,S=A.length;P<S;P+=3){let L=A[P+0],E=A[P+1],C=A[P+2];p.push(L,E,E,C,C,L)}}else{let A=y.array;b=y.version;for(let P=0,S=A.length/3-1;P<S;P+=3){let L=P+0,E=P+1,C=P+2;p.push(L,E,E,C,C,L)}}let v=new(y.count>=65535?Ao:To)(p,1);v.version=b;let _=o.get(g);_&&t.remove(_),o.set(g,v)}function d(g){let p=o.get(g);if(p){let x=g.index;x!==null&&p.version<x.version&&f(g)}else f(g);return o.get(g)}return{get:l,update:a,getWireframeAttribute:d}}function zv(n,t,e){let i;function s(g){i=g}let o,c;function l(g){o=g.type,c=g.bytesPerElement}function a(g,p){n.drawElements(i,p,o,g*c),e.update(p,i,1)}function f(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,o,g*c,x),e.update(p,i,x))}function d(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,g,0,x);let b=0;for(let v=0;v<x;v++)b+=p[v];e.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=f,this.renderMultiDraw=d}function Vv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,l){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:ne("WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Hv(n,t,e){let i=new WeakMap,s=new Xe;function o(c,l,a){let f=c.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,p=i.get(l);if(p===void 0||p.count!==g){let D=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],P=0;x===!0&&(P=1),y===!0&&(P=2),b===!0&&(P=3);let S=l.attributes.position.count*P,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*L*4*g),C=new wo(E,S,L,g);C.type=ii,C.needsUpdate=!0;let w=P*4;for(let U=0;U<g;U++){let N=v[U],k=_[U],z=A[U],B=S*L*4*U;for(let W=0;W<N.count;W++){let Z=W*w;x===!0&&(s.fromBufferAttribute(N,W),E[B+Z+0]=s.x,E[B+Z+1]=s.y,E[B+Z+2]=s.z,E[B+Z+3]=0),y===!0&&(s.fromBufferAttribute(k,W),E[B+Z+4]=s.x,E[B+Z+5]=s.y,E[B+Z+6]=s.z,E[B+Z+7]=0),b===!0&&(s.fromBufferAttribute(z,W),E[B+Z+8]=s.x,E[B+Z+9]=s.y,E[B+Z+10]=s.z,E[B+Z+11]=z.itemSize===4?s.w:1)}}p={count:g,texture:C,size:new Jt(S,L)},i.set(l,p),l.addEventListener("dispose",D)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let y=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",y),a.getUniforms().setValue(n,"morphTargetInfluences",f)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function Gv(n,t,e,i,s){let o=new WeakMap;function c(f){let d=s.render.frame,g=f.geometry,p=t.get(f,g);if(o.get(p)!==d&&(t.update(p),o.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return p}function l(){o=new WeakMap}function a(f){let d=f.target;d.removeEventListener("dispose",a),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:c,dispose:l}}function Wv(n,t,e,i,s,o){let c=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,f=new He;f.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new we(f,d),p=new xr(-1,1,1,-1,0,1),x=null,y=null,b=!1,v,_=null,A=[],P=!1;this.setSize=function(S,L){c.setSize(S,L),l!==null&&l.setSize(S,L),a!==null&&a.setSize(S,L);for(let E=0;E<A.length;E++){let C=A[E];C.setSize&&C.setSize(S,L)}},this.setEffects=function(S){A=S,P=A.length>0&&A[0].isRenderPass===!0;let L=c.width,E=c.height;A.length>0&&l===null&&(l=new An(L,E,{type:si,depthBuffer:!1,stencilBuffer:!1}),a=new An(L,E,{type:si,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<A.length;C++){let w=A[C];w.setSize&&w.setSize(L,E)}},this.begin=function(S,L){if(b||S.toneMapping===ei&&A.length===0)return!1;if(_=L,L!==null){let E=L.width,C=L.height;(c.width!==E||c.height!==C)&&this.setSize(E,C)}return P===!1&&S.setRenderTarget(c),v=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return P},this.end=function(S,L){S.toneMapping=v,b=!0;let E=c,C=l;for(let w=0;w<A.length;w++){let D=A[w];D.enabled!==!1&&(D.render(S,C,E,L),D.needsSwap!==!1&&(E=C,C=C===l?a:l))}if(x!==S.outputColorSpace||y!==S.toneMapping){x=S.outputColorSpace,y=S.toneMapping,d.defines={},be.getTransfer(x)===Re&&(d.defines.SRGB_TRANSFER="");let w=Xv[y];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(_),S.render(g,p),_=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),f.dispose(),d.dispose()}}function Ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=yp[s];if(o===void 0&&(o=new Float32Array(s),yp[s]=o),t!==0){i.toArray(o,0);for(let c=1,l=0;c!==t;++c)l+=e,n[c].toArray(o,l)}return o}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sc(n,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function Jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),sn(e,i)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),sn(e,i)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;_p.set(i),n.uniformMatrix4fv(this.addr,!1,_p),sn(e,i)}}function Qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function i_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(yu.compareFunction=e.isReversedDepthBuffer()?gc:mc,o=yu):o=Up,e.setTexture2D(t||o,s)}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kp,s)}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||zp,s)}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bp,s)}function u_(n){switch(n){case 5126:return Yv;case 35664:return $v;case 35665:return qv;case 35666:return Zv;case 35674:return Jv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(n,t){n.uniform1fv(this.addr,t)}function d_(n,t){let e=Ar(t,this.size,2);n.uniform2fv(this.addr,e)}function p_(n,t){let e=Ar(t,this.size,3);n.uniform3fv(this.addr,e)}function m_(n,t){let e=Ar(t,this.size,4);n.uniform4fv(this.addr,e)}function g_(n,t){let e=Ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function x_(n,t){let e=Ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function y_(n,t){let e=Ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v_(n,t){n.uniform1iv(this.addr,t)}function __(n,t){n.uniform2iv(this.addr,t)}function b_(n,t){n.uniform3iv(this.addr,t)}function M_(n,t){n.uniform4iv(this.addr,t)}function S_(n,t){n.uniform1uiv(this.addr,t)}function w_(n,t){n.uniform2uiv(this.addr,t)}function E_(n,t){n.uniform3uiv(this.addr,t)}function T_(n,t){n.uniform4uiv(this.addr,t)}function A_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));let c;this.type===n.SAMPLER_2D_SHADOW?c=yu:c=Up;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||c,o[l])}function C_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||kp,o[c])}function P_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||zp,o[c])}function I_(n,t,e){let i=this.cache,s=t.length,o=Sc(e,s);nn(i,o)||(n.uniform1iv(this.addr,o),sn(i,o));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Bp,o[c])}function R_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return __;case 35668:case 35672:return b_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function Sp(n,t){n.seq.push(t),n.map[t.id]=t}function L_(n,t,e){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let o=gu.exec(i),c=gu.lastIndex,l=o[1],a=o[2]==="]",f=o[3];if(a&&(l=l|0),f===void 0||f==="["&&c+2===s){Sp(e,f===void 0?new vu(l,n,t):new _u(l,n,t));break}else{let g=e.map[l];g===void 0&&(g=new bu(l),Sp(e,g)),e=g}}}function wp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function O_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let c=s;c<o;c++){let l=c+1;i.push(`${l===t?">":" "} ${l}: ${e[c]}`)}return i.join(`
`)}function F_(n){be._getMatrix(Ep,be.workingColorSpace,n);let t=`mat3( ${Ep.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case bo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let l=parseInt(c[1]);return e.toUpperCase()+`

`+o+`

`+O_(n.getShaderSource(t),l)}else return o}function U_(n,t){let e=F_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k_(n,t){let e=B_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function z_(){be.getLuminanceCoefficients(yc);let n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function H_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),c=o.name,l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[c]={type:o.type,location:n.getAttribLocation(t,c),locationSize:l}}return e}function sa(n){return n!==""}function Ap(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Mu(n){return n.replace(X_,Y_)}function Y_(n,t){let e=pe[t];if(e===void 0){let i=W_.get(t);if(i!==void 0)e=pe[i],ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Mu(e)}function Pp(n){return n.replace($_,q_)}function q_(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ip(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function J_(n){return Z_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function K_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":j_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function tb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function nb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eb[n.combine]||"ENVMAP_BLENDING_NONE"}function ib(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sb(n,t,e,i){let s=n.getContext(),o=e.defines,c=e.vertexShader,l=e.fragmentShader,a=J_(e),f=K_(e),d=tb(e),g=nb(e),p=ib(e),x=V_(e),y=H_(o),b=s.createProgram(),v,_,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(sa).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(sa).join(`
`),_.length>0&&(_+=`
`)):(v=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),_=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?pe.tonemapping_pars_fragment:"",e.toneMapping!==ei?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,U_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),c=Mu(c),c=Ap(c,e),c=Cp(c,e),l=Mu(l),l=Ap(l,e),l=Cp(l,e),c=Pp(c),l=Pp(l),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let P=A+v+c,S=A+_+l,L=wp(s,s.VERTEX_SHADER,P),E=wp(s,s.FRAGMENT_SHADER,S);s.attachShader(b,L),s.attachShader(b,E),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(N){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(b)||"",z=s.getShaderInfoLog(L)||"",B=s.getShaderInfoLog(E)||"",W=k.trim(),Z=z.trim(),Q=B.trim(),V=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,E);else{let Y=Tp(s,L,"vertex"),ot=Tp(s,E,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+W+`
`+Y+`
`+ot)}else W!==""?ee("WebGLProgram: Program Info Log:",W):(Z===""||Q==="")&&(j=!1);j&&(N.diagnostics={runnable:V,programLog:W,vertexShader:{log:Z,prefix:v},fragmentShader:{log:Q,prefix:_}})}s.deleteShader(L),s.deleteShader(E),w=new Tr(s,b),D=G_(s,b)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let D;this.getAttributes=function(){return D===void 0&&C(this),D};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(b,N_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=E,this}function ob(n){return n===es||n===ta||n===ea}function ab(n,t,e,i,s,o){let c=new ur,l=new Su,a=new Set,f=[],d=new Map,g=i.logarithmicDepthBuffer,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return a.add(w),w===0?"uv":`uv${w}`}function b(w,D,U,N,k,z){let B=N.fog,W=k.geometry,Z=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,Q=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,V=t.get(w.envMap||Z,Q),j=V&&V.mapping===qo?V.image.height:null,Y=x[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&ee("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=ot!==void 0?ot.length:0,vt=0;W.morphAttributes.position!==void 0&&(vt=1),W.morphAttributes.normal!==void 0&&(vt=2),W.morphAttributes.color!==void 0&&(vt=3);let Bt,Lt,Wt,dt;if(Y){let Ce=gi[Y];Bt=Ce.vertexShader,Lt=Ce.fragmentShader}else{Bt=w.vertexShader,Lt=w.fragmentShader;let Ce=l.getVertexShaderStage(w),me=l.getFragmentShaderStage(w);l.update(w,Ce,me),Wt=Ce.id,dt=me.id}let pt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Qt=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,Kt=!!w.map,Oe=!!w.matcap,re=!!V,fe=!!w.aoMap,Me=!!w.lightMap,de=!!w.bumpMap&&w.wireframe===!1,Ee=!!w.normalMap,Fe=!!w.displacementMap,tn=!!w.emissiveMap,Pe=!!w.metalnessMap,Ge=!!w.roughnessMap,st=w.anisotropy>0,je=w.clearcoat>0,Se=w.dispersion>0,G=w.retroreflectivity>0,R=w.iridescence>0,lt=w.sheen>0,ht=w.transmission>0,mt=st&&!!w.anisotropyMap,At=je&&!!w.clearcoatMap,Nt=je&&!!w.clearcoatNormalMap,gt=je&&!!w.clearcoatRoughnessMap,Mt=R&&!!w.iridescenceMap,Dt=R&&!!w.iridescenceThicknessMap,Gt=lt&&!!w.sheenColorMap,Ft=lt&&!!w.sheenRoughnessMap,$=!!w.specularMap,Zt=!!w.specularColorMap,te=!!w.specularIntensityMap,se=ht&&!!w.transmissionMap,it=ht&&!!w.thicknessMap,Rt=!!w.gradientMap,_t=!!w.alphaMap,Pt=w.alphaTest>0,kt=!!w.alphaHash,St=!!w.extensions,Yt=ei;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let Xt={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Bt,fragmentShader:Lt,defines:w.defines,customVertexShaderID:Wt,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&k.instanceColor!==null,instancingMorph:Qt&&k.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:Oe,envMap:re,envMapMode:re&&V.mapping,envMapCubeUVHeight:j,aoMap:fe,lightMap:Me,bumpMap:de,normalMap:Ee,displacementMap:Fe,emissiveMap:tn,normalMapObjectSpace:Ee&&w.normalMapType===$d,normalMapTangentSpace:Ee&&w.normalMapType===pc,packedNormalMap:Ee&&w.normalMapType===pc&&ob(w.normalMap.format),metalnessMap:Pe,roughnessMap:Ge,anisotropy:st,anisotropyMap:mt,clearcoat:je,clearcoatMap:At,clearcoatNormalMap:Nt,clearcoatRoughnessMap:gt,dispersion:Se,retroreflection:G,iridescence:R,iridescenceMap:Mt,iridescenceThicknessMap:Dt,sheen:lt,sheenColorMap:Gt,sheenRoughnessMap:Ft,specularMap:$,specularColorMap:Zt,specularIntensityMap:te,transmission:ht,transmissionMap:se,thicknessMap:it,gradientMap:Rt,opaque:w.transparent===!1&&w.blending===br&&w.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:kt,combine:w.combine,mapUv:Kt&&y(w.map.channel),aoMapUv:fe&&y(w.aoMap.channel),lightMapUv:Me&&y(w.lightMap.channel),bumpMapUv:de&&y(w.bumpMap.channel),normalMapUv:Ee&&y(w.normalMap.channel),displacementMapUv:Fe&&y(w.displacementMap.channel),emissiveMapUv:tn&&y(w.emissiveMap.channel),metalnessMapUv:Pe&&y(w.metalnessMap.channel),roughnessMapUv:Ge&&y(w.roughnessMap.channel),anisotropyMapUv:mt&&y(w.anisotropyMap.channel),clearcoatMapUv:At&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&y(w.sheenRoughnessMap.channel),specularMapUv:$&&y(w.specularMap.channel),specularColorMapUv:Zt&&y(w.specularColorMap.channel),specularIntensityMapUv:te&&y(w.specularIntensityMap.channel),transmissionMapUv:se&&y(w.transmissionMap.channel),thicknessMapUv:it&&y(w.thicknessMap.channel),alphaMapUv:_t&&y(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ee||st),vertexNormals:!!W.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(Kt||_t),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||W.attributes.normal===void 0&&Ee===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ct,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:vt,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Re,decodeVideoTextureEmissive:tn&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yn,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:St&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&w.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xt.vertexUv1s=a.has(1),Xt.vertexUv2s=a.has(2),Xt.vertexUv3s=a.has(3),a.clear(),Xt}function v(w){let D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)D.push(U),D.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(_(D,w),A(D,w),D.push(n.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function _(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numSunLights),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numSunLightShadows),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function A(w,D){c.disableAll(),D.instancing&&c.enable(0),D.instancingColor&&c.enable(1),D.instancingMorph&&c.enable(2),D.matcap&&c.enable(3),D.envMap&&c.enable(4),D.normalMapObjectSpace&&c.enable(5),D.normalMapTangentSpace&&c.enable(6),D.clearcoat&&c.enable(7),D.iridescence&&c.enable(8),D.alphaTest&&c.enable(9),D.vertexColors&&c.enable(10),D.vertexAlphas&&c.enable(11),D.vertexUv1s&&c.enable(12),D.vertexUv2s&&c.enable(13),D.vertexUv3s&&c.enable(14),D.vertexTangents&&c.enable(15),D.anisotropy&&c.enable(16),D.alphaHash&&c.enable(17),D.batching&&c.enable(18),D.dispersion&&c.enable(19),D.retroreflection&&c.enable(24),D.batchingColor&&c.enable(20),D.gradientMap&&c.enable(21),D.packedNormalMap&&c.enable(22),D.vertexNormals&&c.enable(23),w.push(c.mask),c.disableAll(),D.fog&&c.enable(0),D.useFog&&c.enable(1),D.flatShading&&c.enable(2),D.logarithmicDepthBuffer&&c.enable(3),D.reversedDepthBuffer&&c.enable(4),D.skinning&&c.enable(5),D.morphTargets&&c.enable(6),D.morphNormals&&c.enable(7),D.morphColors&&c.enable(8),D.premultipliedAlpha&&c.enable(9),D.shadowMapEnabled&&c.enable(10),D.doubleSided&&c.enable(11),D.flipSided&&c.enable(12),D.useDepthPacking&&c.enable(13),D.dithering&&c.enable(14),D.transmission&&c.enable(15),D.sheen&&c.enable(16),D.opaque&&c.enable(17),D.pointsUvs&&c.enable(18),D.decodeVideoTexture&&c.enable(19),D.decodeVideoTextureEmissive&&c.enable(20),D.alphaToCoverage&&c.enable(21),D.numLightProbeGrids>0&&c.enable(22),D.hasPositionAttribute&&c.enable(23),w.push(c.mask)}function P(w){let D=x[w.type],U;if(D){let N=gi[D];U=up.clone(N.uniforms)}else U=w.uniforms;return U}function S(w,D){let U=d.get(D);return U!==void 0?++U.usedTimes:(U=new sb(n,D,w,s),f.push(U),d.set(D,U)),U}function L(w){if(--w.usedTimes===0){let D=f.indexOf(w);f[D]=f[f.length-1],f.pop(),d.delete(w.cacheKey),w.destroy()}}function E(w){l.remove(w)}function C(){l.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:P,acquireProgram:S,releaseProgram:L,releaseShaderCache:E,programs:f,dispose:C}}function lb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let l=n.get(c);return l===void 0&&(l={},n.set(c,l)),l}function i(c){n.delete(c)}function s(c,l,a){n.get(c)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function cb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Rp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lp(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function c(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,y,b,v,_){let A=n[t];return A===void 0?(A={id:p.id,object:p,geometry:x,material:y,materialVariant:c(p),groupOrder:b,renderOrder:p.renderOrder,z:v,group:_},n[t]=A):(A.id=p.id,A.object=p,A.geometry=x,A.material=y,A.materialVariant=c(p),A.groupOrder=b,A.renderOrder=p.renderOrder,A.z=v,A.group=_),t++,A}function a(p,x,y,b,v,_,A){A.reversedDepth===!0&&(v=-v);let P=l(p,x,y,b,v,_);y.transmission>0?i.push(P):y.transparent===!0?s.push(P):e.push(P)}function f(p,x,y,b,v,_){let A=l(p,x,y,b,v,_);y.transmission>0?i.unshift(A):y.transparent===!0?s.unshift(A):e.unshift(A)}function d(p,x){e.length>1&&e.sort(p||cb),i.length>1&&i.sort(x||Rp),s.length>1&&s.sort(x||Rp)}function g(){for(let p=t,x=n.length;p<x;p++){let y=n[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:f,finish:g,sort:d}}function hb(){let n=new WeakMap;function t(i,s){let o=n.get(i),c;return o===void 0?(c=new Lp,n.set(i,[c])):s>=o.length?(c=new Lp,o.push(c)):c=o[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function ub(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new le};break;case"SpotLight":e={position:new nt,direction:new nt,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function fb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function pb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mb(n){let t=new ub,e=fb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new nt);let s=new nt,o=new Ne,c=new Ne;function l(f){let d=0,g=0,p=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let x=0,y=0,b=0,v=0,_=0,A=0,P=0,S=0,L=0,E=0,C=0,w=0,D=0,U=0;f.sort(pb);for(let k=0,z=f.length;k<z;k++){let B=f[k],W=B.color,Z=B.intensity,Q=B.distance,V=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===es?V=B.shadow.map.texture:V=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=W.r*Z,g+=W.g*Z,p+=W.b*Z;else if(B.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(B.sh.coefficients[j],Z);U++}else if(B.isSunLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,ot=e.get(B);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=V;let yt=Y.getViewportCount();for(let vt=0;vt<yt;vt++)i.sunShadowMatrix[b+vt]=Y.getMatrix(vt),i.sunShadowCascade[b+vt]=Y._cascadeData[vt];b+=yt,y++}i.sun[x]=j,x++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,ot=e.get(B);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize=Y.mapSize,i.directionalShadow[v]=ot,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=B.shadow.matrix,L++}i.directional[v]=j,v++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(W).multiplyScalar(Z),j.distance=Q,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,i.spot[A]=j;let Y=B.shadow;if(B.map&&(i.spotLightMap[w]=B.map,w++,Y.updateMatrices(B),B.castShadow&&D++),i.spotLightMatrix[A]=Y.matrix,B.castShadow){let ot=e.get(B);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize=Y.mapSize,i.spotShadow[A]=ot,i.spotShadowMap[A]=V,C++}A++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy(W).multiplyScalar(Z),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),i.rectArea[P]=j,P++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let Y=B.shadow,ot=e.get(B);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize=Y.mapSize,ot.shadowCameraNear=Y.camera.near,ot.shadowCameraFar=Y.camera.far,i.pointShadow[_]=ot,i.pointShadowMap[_]=V,i.pointShadowMatrix[_]=B.shadow.matrix,E++}i.point[_]=j,_++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(Z),j.groundColor.copy(B.groundColor).multiplyScalar(Z),i.hemi[S]=j,S++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;let N=i.hash;(N.sunLength!==x||N.directionalLength!==v||N.pointLength!==_||N.spotLength!==A||N.rectAreaLength!==P||N.hemiLength!==S||N.numSunShadows!==y||N.numDirectionalShadows!==L||N.numPointShadows!==E||N.numSpotShadows!==C||N.numSpotMaps!==w||N.numLightProbes!==U)&&(i.sun.length=x,i.directional.length=v,i.spot.length=A,i.rectArea.length=P,i.point.length=_,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=U,N.sunLength=x,N.directionalLength=v,N.pointLength=_,N.spotLength=A,N.rectAreaLength=P,N.hemiLength=S,N.numSunShadows=y,N.numDirectionalShadows=L,N.numPointShadows=E,N.numSpotShadows=C,N.numSpotMaps=w,N.numLightProbes=U,i.version=db++)}function a(f,d){let g=0,p=0,x=0,y=0,b=0,v=0,_=d.matrixWorldInverse;for(let A=0,P=f.length;A<P;A++){let S=f[A];if(S.isSunLight){let L=i.sun[g];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),g++}else if(S.isDirectionalLight){let L=i.directional[p];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),p++}else if(S.isSpotLight){let L=i.spot[y];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),y++}else if(S.isRectAreaLight){let L=i.rectArea[b];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),c.identity(),o.copy(S.matrixWorld),o.premultiply(_),c.extractRotation(o),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),b++}else if(S.isPointLight){let L=i.point[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),x++}else if(S.isHemisphereLight){let L=i.hemi[v];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),v++}}}return{setup:l,setupView:a,state:i}}function Np(n){let t=new mb(n),e=[],i=[],s=[];function o(p){g.camera=p,e.length=0,i.length=0,s.length=0}function c(p){e.push(p)}function l(p){i.push(p)}function a(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:l,pushLightProbeGrid:a}}function gb(n){let t=new WeakMap;function e(s,o=0){let c=t.get(s),l;return c===void 0?(l=new Np(n),t.set(s,[l])):o>=c.length?(l=new Np(n),c.push(l)):l=c[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function bb(n,t,e){let i=new pr,s=new Jt,o=new Jt,c=new Xe,l=new pl,a=new ml,f={},d=e.maxTextureSize,g={[ji]:wn,[wn]:ji,[yn]:yn},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:xb,fragmentShader:yb}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new He;y.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new we(y,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let _=this.type;this.render=function(E,C,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===wd&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$o);let D=n.getRenderTarget(),U=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(pi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=_!==this.type;z&&C.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=E.length;B<W;B++){let Z=E[B],Q=Z.shadow;if(Q===void 0){ee("WebGLShadowMap:",Z,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let V=Q.getFrameExtents();s.multiply(V),o.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/V.x),s.x=o.x*V.x,Q.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/V.y),s.y=o.y*V.y,Q.mapSize.y=o.y));let j=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=j,Q.map===null||z===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===_r){if(Z.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new An(s.x,s.y,{format:es,type:si,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Q.map.texture.name=Z.name+".shadowMap",Q.map.depthTexture=new Gi(s.x,s.y,ii),Q.map.depthTexture.name=Z.name+".shadowMapDepth",Q.map.depthTexture.format=fi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cn,Q.map.depthTexture.magFilter=cn}else Z.isPointLight?(Q.map=new _c(s.x),Q.map.depthTexture=new fl(s.x,ni)):(Q.map=new An(s.x,s.y),Q.map.depthTexture=new Gi(s.x,s.y,ni)),Q.map.depthTexture.name=Z.name+".shadowMap",Q.map.depthTexture.format=fi,this.type===$o?(Q.map.depthTexture.compareFunction=j?gc:mc,Q.map.depthTexture.minFilter=fn,Q.map.depthTexture.magFilter=fn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cn,Q.map.depthTexture.magFilter=cn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let Y=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();Z.isPointLight!==!0&&Q.updateMatrices(Z,w);for(let ot=0;ot<Y;ot++){let yt=Q.getCamera(ot);if(Z.isPointLight){let vt=Q.camera,Bt=Q.matrix,Lt=Z.distance||vt.far;Lt!==vt.far&&(vt.far=Lt,vt.updateProjectionMatrix()),ia.setFromMatrixPosition(Z.matrixWorld),vt.position.copy(ia),xu.copy(vt.position),xu.add(vb[ot]),vt.up.copy(_b[ot]),vt.lookAt(xu),vt.updateMatrixWorld(),Bt.makeTranslation(-ia.x,-ia.y,-ia.z),Dp.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Dp,vt.coordinateSystem,vt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(Q.map),n.clear());let vt=Q.getViewport(ot);c.set(o.x*vt.x,o.y*vt.y,o.x*vt.z,o.y*vt.w),k.viewport(c)}i=Q.getFrustum(ot),S(C,w,yt,Z,this.type)}Q.isPointLightShadow!==!0&&this.type===_r&&A(Q,w),Q.needsUpdate=!1}_=this.type,v.needsUpdate=!1,n.setRenderTarget(D,U,N)};function A(E,C){let w=t.update(b);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new An(s.x,s.y,{format:es,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,w,p,b,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,w,x,b,null)}function P(E,C,w,D){let U=null,N=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)U=N;else if(U=w.isPointLight===!0?a:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=U.uuid,z=C.uuid,B=f[k];B===void 0&&(B={},f[k]=B);let W=B[z];W===void 0&&(W=U.clone(),B[z]=W,C.addEventListener("dispose",L)),U=W}if(U.visible=C.visible,U.wireframe=C.wireframe,D===_r?U.side=C.shadowSide!==null?C.shadowSide:C.side:U.side=C.shadowSide!==null?C.shadowSide:g[C.side],U.alphaMap=C.alphaMap,U.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,U.map=C.map,U.clipShadows=C.clipShadows,U.clippingPlanes=C.clippingPlanes,U.clipIntersection=C.clipIntersection,U.displacementMap=C.displacementMap,U.displacementScale=C.displacementScale,U.displacementBias=C.displacementBias,U.wireframeLinewidth=C.wireframeLinewidth,U.linewidth=C.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let k=n.properties.get(U);k.light=w}return U}function S(E,C,w,D,U){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===_r)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let z=t.update(E),B=E.material;if(Array.isArray(B)){let W=z.groups;for(let Z=0,Q=W.length;Z<Q;Z++){let V=W[Z],j=B[V.materialIndex];if(j&&j.visible){let Y=P(E,j,D,U);E.onBeforeShadow(n,E,C,w,z,Y,V),n.renderBufferDirect(w,null,z,Y,E,V),E.onAfterShadow(n,E,C,w,z,Y,V)}}}else if(B.visible){let W=P(E,B,D,U);E.onBeforeShadow(n,E,C,w,z,W,null),n.renderBufferDirect(w,null,z,W,E,null),E.onAfterShadow(n,E,C,w,z,W,null)}}let k=E.children;for(let z=0,B=k.length;z<B;z++)S(k[z],C,w,D,U)}function L(E){E.target.removeEventListener("dispose",L);for(let w in f){let D=f[w],U=E.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}}function Mb(n,t){function e(){let it=!1,Rt=new Xe,_t=null,Pt=new Xe(0,0,0,0);return{setMask:function(kt){_t!==kt&&!it&&(n.colorMask(kt,kt,kt,kt),_t=kt)},setLocked:function(kt){it=kt},setClear:function(kt,St,Yt,Xt,Ce){Ce===!0&&(kt*=Xt,St*=Xt,Yt*=Xt),Rt.set(kt,St,Yt,Xt),Pt.equals(Rt)===!1&&(n.clearColor(kt,St,Yt,Xt),Pt.copy(Rt))},reset:function(){it=!1,_t=null,Pt.set(-1,0,0,0)}}}function i(){let it=!1,Rt=!1,_t=null,Pt=null,kt=null;return{setReversed:function(St){if(Rt!==St){let Yt=t.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Rt=St;let Xt=kt;kt=null,this.setClear(Xt)}},getReversed:function(){return Rt},setTest:function(St){St?pt(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(St){_t!==St&&!it&&(n.depthMask(St),_t=St)},setFunc:function(St){if(Rt&&(St=sp[St]),Pt!==St){switch(St){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case Qa:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=St}},setLocked:function(St){it=St},setClear:function(St){kt!==St&&(kt=St,Rt&&(St=1-St),n.clearDepth(St))},reset:function(){it=!1,_t=null,Pt=null,kt=null,Rt=!1}}}function s(){let it=!1,Rt=null,_t=null,Pt=null,kt=null,St=null,Yt=null,Xt=null,Ce=null;return{setTest:function(me){it||(me?pt(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(me){Rt!==me&&!it&&(n.stencilMask(me),Rt=me)},setFunc:function(me,dn,En){(_t!==me||Pt!==dn||kt!==En)&&(n.stencilFunc(me,dn,En),_t=me,Pt=dn,kt=En)},setOp:function(me,dn,En){(St!==me||Yt!==dn||Xt!==En)&&(n.stencilOp(me,dn,En),St=me,Yt=dn,Xt=En)},setLocked:function(me){it=me},setClear:function(me){Ce!==me&&(n.clearStencil(me),Ce=me)},reset:function(){it=!1,Rt=null,_t=null,Pt=null,kt=null,St=null,Yt=null,Xt=null,Ce=null}}}let o=new e,c=new i,l=new s,a=new WeakMap,f=new WeakMap,d={},g={},p={},x=new WeakMap,y=[],b=null,v=!1,_=null,A=null,P=null,S=null,L=null,E=null,C=null,w=new le(0,0,0),D=0,U=!1,N=null,k=null,z=null,B=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,V=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=V>=2);let Y=null,ot={},yt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),Bt=new Xe().fromArray(yt),Lt=new Xe().fromArray(vt);function Wt(it,Rt,_t,Pt){let kt=new Uint8Array(4),St=n.createTexture();n.bindTexture(it,St),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<_t;Yt++)it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,kt):n.texImage2D(Rt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,kt);return St}let dt={};dt[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pt(n.DEPTH_TEST),c.setFunc(or),de(!1),Ee(Oh),pt(n.CULL_FACE),fe(pi);function pt(it){d[it]!==!0&&(n.enable(it),d[it]=!0)}function Ct(it){d[it]!==!1&&(n.disable(it),d[it]=!1)}function Qt(it,Rt){return p[it]!==Rt?(n.bindFramebuffer(it,Rt),p[it]=Rt,it===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Rt),it===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ot(it,Rt){let _t=y,Pt=!1;if(it){_t=x.get(Rt),_t===void 0&&(_t=[],x.set(Rt,_t));let kt=it.textures;if(_t.length!==kt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Yt=kt.length;St<Yt;St++)_t[St]=n.COLOR_ATTACHMENT0+St;_t.length=kt.length,Pt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(_t)}function Kt(it){return b!==it?(n.useProgram(it),b=it,!0):!1}let Oe={[ws]:n.FUNC_ADD,[Td]:n.FUNC_SUBTRACT,[Ad]:n.FUNC_REVERSE_SUBTRACT};Oe[Cd]=n.MIN,Oe[Pd]=n.MAX;let re={[Id]:n.ZERO,[Rd]:n.ONE,[Ld]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[Bd]:n.SRC_ALPHA_SATURATE,[Fd]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[zh]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[kd]:n.CONSTANT_COLOR,[zd]:n.ONE_MINUS_CONSTANT_COLOR,[Vd]:n.CONSTANT_ALPHA,[Hd]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(it,Rt,_t,Pt,kt,St,Yt,Xt,Ce,me){if(it===pi){v===!0&&(Ct(n.BLEND),v=!1);return}if(v===!1&&(pt(n.BLEND),v=!0),it!==Ed){if(it!==_||me!==U){if((A!==ws||L!==ws)&&(n.blendEquation(n.FUNC_ADD),A=ws,L=ws),me)switch(it){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",it);break}else switch(it){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",it);break}P=null,S=null,E=null,C=null,w.set(0,0,0),D=0,_=it,U=me}return}kt=kt||Rt,St=St||_t,Yt=Yt||Pt,(Rt!==A||kt!==L)&&(n.blendEquationSeparate(Oe[Rt],Oe[kt]),A=Rt,L=kt),(_t!==P||Pt!==S||St!==E||Yt!==C)&&(n.blendFuncSeparate(re[_t],re[Pt],re[St],re[Yt]),P=_t,S=Pt,E=St,C=Yt),(Xt.equals(w)===!1||Ce!==D)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Ce),w.copy(Xt),D=Ce),_=it,U=!1}function Me(it,Rt){it.side===yn?Ct(n.CULL_FACE):pt(n.CULL_FACE);let _t=it.side===wn;Rt&&(_t=!_t),de(_t),it.blending===br&&it.transparent===!1?fe(pi):fe(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),c.setFunc(it.depthFunc),c.setTest(it.depthTest),c.setMask(it.depthWrite),o.setMask(it.colorWrite);let Pt=it.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(it.stencilWriteMask),l.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),l.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),tn(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(it){N!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),N=it)}function Ee(it){it!==Md?(pt(n.CULL_FACE),it!==k&&(it===Oh?n.cullFace(n.BACK):it===Sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),k=it}function Fe(it){it!==z&&(Q&&n.lineWidth(it),z=it)}function tn(it,Rt,_t){it?(pt(n.POLYGON_OFFSET_FILL),(B!==Rt||W!==_t)&&(B=Rt,W=_t,c.getReversed()&&(Rt=-Rt),n.polygonOffset(Rt,_t))):Ct(n.POLYGON_OFFSET_FILL)}function Pe(it){it?pt(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function Ge(it){it===void 0&&(it=n.TEXTURE0+Z-1),Y!==it&&(n.activeTexture(it),Y=it)}function st(it,Rt,_t){_t===void 0&&(Y===null?_t=n.TEXTURE0+Z-1:_t=Y);let Pt=ot[_t];Pt===void 0&&(Pt={type:void 0,texture:void 0},ot[_t]=Pt),(Pt.type!==it||Pt.texture!==Rt)&&(Y!==_t&&(n.activeTexture(_t),Y=_t),n.bindTexture(it,Rt||dt[it]),Pt.type=it,Pt.texture=Rt)}function je(){let it=ot[Y];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function R(){try{n.texSubImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function lt(){try{n.texSubImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function At(){try{n.texStorage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function Nt(){try{n.texStorage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function gt(){try{n.texImage2D(...arguments)}catch(it){ne("WebGLState:",it)}}function Mt(){try{n.texImage3D(...arguments)}catch(it){ne("WebGLState:",it)}}function Dt(it){return g[it]!==void 0?g[it]:n.getParameter(it)}function Gt(it,Rt){g[it]!==Rt&&(n.pixelStorei(it,Rt),g[it]=Rt)}function Ft(it){Bt.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),Bt.copy(it))}function $(it){Lt.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),Lt.copy(it))}function Zt(it,Rt){let _t=f.get(Rt);_t===void 0&&(_t=new WeakMap,f.set(Rt,_t));let Pt=_t.get(it);Pt===void 0&&(Pt=n.getUniformBlockIndex(Rt,it.name),_t.set(it,Pt))}function te(it,Rt){let Pt=f.get(Rt).get(it);a.get(Rt)!==Pt&&(n.uniformBlockBinding(Rt,Pt,it.__bindingPointIndex),a.set(Rt,Pt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},Y=null,ot={},p={},x=new WeakMap,y=[],b=null,v=!1,_=null,A=null,P=null,S=null,L=null,E=null,C=null,w=new le(0,0,0),D=0,U=!1,N=null,k=null,z=null,B=null,W=null,Bt.set(0,0,n.canvas.width,n.canvas.height),Lt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:pt,disable:Ct,bindFramebuffer:Qt,drawBuffers:Ot,useProgram:Kt,setBlending:fe,setMaterial:Me,setFlipSided:de,setCullFace:Ee,setLineWidth:Fe,setPolygonOffset:tn,setScissorTest:Pe,activeTexture:Ge,bindTexture:st,unbindTexture:je,compressedTexImage2D:Se,compressedTexImage3D:G,texImage2D:gt,texImage3D:Mt,pixelStorei:Gt,getParameter:Dt,updateUBOMapping:Zt,uniformBlockBinding:te,texStorage2D:At,texStorage3D:Nt,texSubImage2D:R,texSubImage3D:lt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Ft,viewport:$,reset:se}}function Sb(n,t,e,i,s,o,c){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Jt,d=new WeakMap,g=new Set,p,x=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(G,R){return y?new OffscreenCanvas(G,R):Mo("canvas")}function v(G,R,lt){let ht=1,mt=Se(G);if((mt.width>lt||mt.height>lt)&&(ht=lt/Math.max(mt.width,mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let At=Math.floor(ht*mt.width),Nt=Math.floor(ht*mt.height);p===void 0&&(p=b(At,Nt));let gt=R?b(At,Nt):p;return gt.width=At,gt.height=Nt,gt.getContext("2d").drawImage(G,0,0,At,Nt),ee("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+At+"x"+Nt+")."),gt}else return"data"in G&&ee("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),G;return G}function _(G){return G.generateMipmaps}function A(G){n.generateMipmap(G)}function P(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(G,R,lt,ht,mt,At=!1){if(G!==null){if(n[G]!==void 0)return n[G];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Nt;ht&&(Nt=t.get("EXT_texture_norm16"),Nt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=R;if(R===n.RED&&(lt===n.FLOAT&&(gt=n.R32F),lt===n.HALF_FLOAT&&(gt=n.R16F),lt===n.UNSIGNED_BYTE&&(gt=n.R8),lt===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.R16_EXT),lt===n.SHORT&&Nt&&(gt=Nt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(gt=n.R8UI),lt===n.UNSIGNED_SHORT&&(gt=n.R16UI),lt===n.UNSIGNED_INT&&(gt=n.R32UI),lt===n.BYTE&&(gt=n.R8I),lt===n.SHORT&&(gt=n.R16I),lt===n.INT&&(gt=n.R32I)),R===n.RG&&(lt===n.FLOAT&&(gt=n.RG32F),lt===n.HALF_FLOAT&&(gt=n.RG16F),lt===n.UNSIGNED_BYTE&&(gt=n.RG8),lt===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.RG16_EXT),lt===n.SHORT&&Nt&&(gt=Nt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(gt=n.RG8UI),lt===n.UNSIGNED_SHORT&&(gt=n.RG16UI),lt===n.UNSIGNED_INT&&(gt=n.RG32UI),lt===n.BYTE&&(gt=n.RG8I),lt===n.SHORT&&(gt=n.RG16I),lt===n.INT&&(gt=n.RG32I)),R===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(gt=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(gt=n.RGB16UI),lt===n.UNSIGNED_INT&&(gt=n.RGB32UI),lt===n.BYTE&&(gt=n.RGB8I),lt===n.SHORT&&(gt=n.RGB16I),lt===n.INT&&(gt=n.RGB32I)),R===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(gt=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(gt=n.RGBA16UI),lt===n.UNSIGNED_INT&&(gt=n.RGBA32UI),lt===n.BYTE&&(gt=n.RGBA8I),lt===n.SHORT&&(gt=n.RGBA16I),lt===n.INT&&(gt=n.RGBA32I)),R===n.RGB&&(lt===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.RGB16_EXT),lt===n.SHORT&&Nt&&(gt=Nt.RGB16_SNORM_EXT),lt===n.UNSIGNED_INT_5_9_9_9_REV&&(gt=n.RGB9_E5),lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(gt=n.R11F_G11F_B10F)),R===n.RGBA){let Mt=At?bo:be.getTransfer(mt);lt===n.FLOAT&&(gt=n.RGBA32F),lt===n.HALF_FLOAT&&(gt=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(gt=Mt===Re?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.RGBA16_EXT),lt===n.SHORT&&Nt&&(gt=Nt.RGBA16_SNORM_EXT),lt===n.UNSIGNED_SHORT_4_4_4_4&&(gt=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(gt=n.RGB5_A1)}return(gt===n.R16F||gt===n.R32F||gt===n.RG16F||gt===n.RG32F||gt===n.RGBA16F||gt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function L(G,R){let lt;return G?R===null||R===ni||R===Sr?lt=n.DEPTH24_STENCIL8:R===ii?lt=n.DEPTH32F_STENCIL8:R===Mr&&(lt=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ni||R===Sr?lt=n.DEPTH_COMPONENT24:R===ii?lt=n.DEPTH_COMPONENT32F:R===Mr&&(lt=n.DEPTH_COMPONENT16),lt}function E(G,R){return _(G)===!0||G.isFramebufferTexture&&G.minFilter!==cn&&G.minFilter!==fn?Math.log2(Math.max(R.width,R.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?R.mipmaps.length:1}function C(G){let R=G.target;R.removeEventListener("dispose",C),D(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&g.delete(R)}function w(G){let R=G.target;R.removeEventListener("dispose",w),N(R)}function D(G){let R=i.get(G);if(R.__webglInit===void 0)return;let lt=G.source,ht=x.get(lt);if(ht){let mt=ht[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&U(G),Object.keys(ht).length===0&&x.delete(lt)}i.remove(G)}function U(G){let R=i.get(G);n.deleteTexture(R.__webglTexture);let lt=G.source,ht=x.get(lt);delete ht[R.__cacheKey],c.memory.textures--}function N(G){let R=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(R.__webglFramebuffer[ht]))for(let mt=0;mt<R.__webglFramebuffer[ht].length;mt++)n.deleteFramebuffer(R.__webglFramebuffer[ht][mt]);else n.deleteFramebuffer(R.__webglFramebuffer[ht]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ht])}else{if(Array.isArray(R.__webglFramebuffer))for(let ht=0;ht<R.__webglFramebuffer.length;ht++)n.deleteFramebuffer(R.__webglFramebuffer[ht]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ht=0;ht<R.__webglColorRenderbuffer.length;ht++)R.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ht]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let lt=G.textures;for(let ht=0,mt=lt.length;ht<mt;ht++){let At=i.get(lt[ht]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),c.memory.textures--),i.remove(lt[ht])}i.remove(G)}let k=0;function z(){k=0}function B(){return k}function W(G){k=G}function Z(){let G=k;return G>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,G}function Q(G){let R=[];return R.push(G.wrapS),R.push(G.wrapT),R.push(G.wrapR||0),R.push(G.magFilter),R.push(G.minFilter),R.push(G.anisotropy),R.push(G.internalFormat),R.push(G.format),R.push(G.type),R.push(G.generateMipmaps),R.push(G.premultiplyAlpha),R.push(G.flipY),R.push(G.unpackAlignment),R.push(G.colorSpace),R.join()}function V(G,R){let lt=i.get(G);if(G.isVideoTexture&&st(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&lt.__version!==G.version){let ht=G.image;if(ht===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(lt,G,R);return}}else G.isExternalTexture&&(lt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+R)}function j(G,R){let lt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&lt.__version!==G.version){Ct(lt,G,R);return}else G.isExternalTexture&&(lt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+R)}function Y(G,R){let lt=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&lt.__version!==G.version){Ct(lt,G,R);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+R)}function ot(G,R){let lt=i.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&lt.__version!==G.version){Qt(lt,G,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+R)}let yt={[nl]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},vt={[cn]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},Bt={[Zd]:n.NEVER,[tp]:n.ALWAYS,[Jd]:n.LESS,[mc]:n.LEQUAL,[jd]:n.EQUAL,[gc]:n.GEQUAL,[Kd]:n.GREATER,[Qd]:n.NOTEQUAL};function Lt(G,R){if(R.type===ii&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===fn||R.magFilter===Rl||R.magFilter===Zo||R.magFilter===Qi||R.minFilter===fn||R.minFilter===Rl||R.minFilter===Zo||R.minFilter===Qi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,yt[R.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,yt[R.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,yt[R.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,vt[R.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,vt[R.minFilter]),R.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Bt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===cn||R.minFilter!==Zo&&R.minFilter!==Qi||R.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Wt(G,R){let lt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,R.addEventListener("dispose",C));let ht=R.source,mt=x.get(ht);mt===void 0&&(mt={},x.set(ht,mt));let At=Q(R);if(At!==G.__cacheKey){mt[At]===void 0&&(mt[At]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,lt=!0),mt[At].usedTimes++;let Nt=mt[G.__cacheKey];Nt!==void 0&&(mt[G.__cacheKey].usedTimes--,Nt.usedTimes===0&&U(R)),G.__cacheKey=At,G.__webglTexture=mt[At].texture}return lt}function dt(G,R,lt){return Math.floor(Math.floor(G/lt)/R)}function pt(G,R,lt,ht){let At=G.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,lt,ht,R.data);else{At.sort((Gt,Ft)=>Gt.start-Ft.start);let Nt=0;for(let Gt=1;Gt<At.length;Gt++){let Ft=At[Nt],$=At[Gt],Zt=Ft.start+Ft.count,te=dt($.start,R.width,4),se=dt(Ft.start,R.width,4);$.start<=Zt+1&&te===se&&dt($.start+$.count-1,R.width,4)===te?Ft.count=Math.max(Ft.count,$.start+$.count-Ft.start):(++Nt,At[Nt]=$)}At.length=Nt+1;let gt=e.getParameter(n.UNPACK_ROW_LENGTH),Mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Gt=0,Ft=At.length;Gt<Ft;Gt++){let $=At[Gt],Zt=Math.floor($.start/4),te=Math.ceil($.count/4),se=Zt%R.width,it=Math.floor(Zt/R.width),Rt=te,_t=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,se),e.pixelStorei(n.UNPACK_SKIP_ROWS,it),e.texSubImage2D(n.TEXTURE_2D,0,se,it,Rt,_t,lt,ht,R.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,gt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Ct(G,R,lt){let ht=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ht=n.TEXTURE_3D);let mt=Wt(G,R),At=R.source;e.bindTexture(ht,G.__webglTexture,n.TEXTURE0+lt);let Nt=i.get(At);if(At.version!==Nt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+lt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let _t=be.getPrimaries(be.workingColorSpace),Pt=R.colorSpace===Pi?null:be.getPrimaries(R.colorSpace),kt=R.colorSpace===Pi||_t===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let Mt=v(R.image,!1,s.maxTextureSize);Mt=je(R,Mt);let Dt=o.convert(R.format,R.colorSpace),Gt=o.convert(R.type),Ft=S(R.internalFormat,Dt,Gt,R.normalized,R.colorSpace,R.isVideoTexture);Lt(ht,R);let $,Zt=R.mipmaps,te=R.isVideoTexture!==!0,se=Nt.__version===void 0||mt===!0,it=At.dataReady,Rt=E(R,Mt);if(R.isDepthTexture)Ft=L(R.format===ts,R.type),se&&(te?e.texStorage2D(n.TEXTURE_2D,1,Ft,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,Mt.width,Mt.height,0,Dt,Gt,null));else if(R.isDataTexture)if(Zt.length>0){te&&se&&e.texStorage2D(n.TEXTURE_2D,Rt,Ft,Zt[0].width,Zt[0].height);for(let _t=0,Pt=Zt.length;_t<Pt;_t++)$=Zt[_t],te?it&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,$.width,$.height,Dt,Gt,$.data):e.texImage2D(n.TEXTURE_2D,_t,Ft,$.width,$.height,0,Dt,Gt,$.data);R.generateMipmaps=!1}else te?(se&&e.texStorage2D(n.TEXTURE_2D,Rt,Ft,Mt.width,Mt.height),it&&pt(R,Mt,Dt,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ft,Mt.width,Mt.height,0,Dt,Gt,Mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){te&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Ft,Zt[0].width,Zt[0].height,Mt.depth);for(let _t=0,Pt=Zt.length;_t<Pt;_t++)if($=Zt[_t],R.format!==Xn)if(Dt!==null)if(te){if(it)if(R.layerUpdates.size>0){let kt=hu($.width,$.height,R.format,R.type);for(let St of R.layerUpdates){let Yt=$.data.subarray(St*kt/$.data.BYTES_PER_ELEMENT,(St+1)*kt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,St,$.width,$.height,1,Dt,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,$.width,$.height,Mt.depth,Dt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Ft,$.width,$.height,Mt.depth,0,$.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?it&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,$.width,$.height,Mt.depth,Dt,Gt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Ft,$.width,$.height,Mt.depth,0,Dt,Gt,$.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{te&&se&&e.texStorage2D(n.TEXTURE_2D,Rt,Ft,Zt[0].width,Zt[0].height);for(let _t=0,Pt=Zt.length;_t<Pt;_t++)$=Zt[_t],R.format!==Xn?Dt!==null?te?it&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,$.width,$.height,Dt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Ft,$.width,$.height,0,$.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?it&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,$.width,$.height,Dt,Gt,$.data):e.texImage2D(n.TEXTURE_2D,_t,Ft,$.width,$.height,0,Dt,Gt,$.data)}else if(R.isDataArrayTexture)if(te){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Ft,Mt.width,Mt.height,Mt.depth),it)if(R.layerUpdates.size>0){let _t=hu(Mt.width,Mt.height,R.format,R.type);for(let Pt of R.layerUpdates){let kt=Mt.data.subarray(Pt*_t/Mt.data.BYTES_PER_ELEMENT,(Pt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,Mt.width,Mt.height,1,Dt,Gt,kt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Dt,Gt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,Mt.width,Mt.height,Mt.depth,0,Dt,Gt,Mt.data);else if(R.isData3DTexture)te?(se&&e.texStorage3D(n.TEXTURE_3D,Rt,Ft,Mt.width,Mt.height,Mt.depth),it&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Dt,Gt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,Mt.width,Mt.height,Mt.depth,0,Dt,Gt,Mt.data);else if(R.isFramebufferTexture){if(se)if(te)e.texStorage2D(n.TEXTURE_2D,Rt,Ft,Mt.width,Mt.height);else{let _t=Mt.width,Pt=Mt.height;for(let kt=0;kt<Rt;kt++)e.texImage2D(n.TEXTURE_2D,kt,Ft,_t,Pt,0,Dt,Gt,null),_t>>=1,Pt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let _t=n.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),Mt.parentNode!==_t){_t.appendChild(Mt),g.add(R),_t.onpaint=Pt=>{let kt=Pt.changedElements;for(let St of g)kt.includes(St.image)&&(St.needsUpdate=!0)},_t.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Mt);else{let kt=n.RGBA,St=n.RGBA,Yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,kt,St,Yt,Mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Zt.length>0){if(te&&se){let _t=Se(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Ft,_t.width,_t.height)}for(let _t=0,Pt=Zt.length;_t<Pt;_t++)$=Zt[_t],te?it&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Dt,Gt,$):e.texImage2D(n.TEXTURE_2D,_t,Ft,Dt,Gt,$);R.generateMipmaps=!1}else if(te){if(se){let _t=Se(Mt);e.texStorage2D(n.TEXTURE_2D,Rt,Ft,_t.width,_t.height)}it&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Gt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,Dt,Gt,Mt);_(R)&&A(ht),Nt.__version=At.version,R.onUpdate&&R.onUpdate(R)}G.__version=R.version}function Qt(G,R,lt){if(R.image.length!==6)return;let ht=Wt(G,R),mt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+lt);let At=i.get(mt);if(mt.version!==At.__version||ht===!0){e.activeTexture(n.TEXTURE0+lt);let Nt=be.getPrimaries(be.workingColorSpace),gt=R.colorSpace===Pi?null:be.getPrimaries(R.colorSpace),Mt=R.colorSpace===Pi||Nt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Dt=R.isCompressedTexture||R.image[0].isCompressedTexture,Gt=R.image[0]&&R.image[0].isDataTexture,Ft=[];for(let St=0;St<6;St++)!Dt&&!Gt?Ft[St]=v(R.image[St],!0,s.maxCubemapSize):Ft[St]=Gt?R.image[St].image:R.image[St],Ft[St]=je(R,Ft[St]);let $=Ft[0],Zt=o.convert(R.format,R.colorSpace),te=o.convert(R.type),se=S(R.internalFormat,Zt,te,R.normalized,R.colorSpace),it=R.isVideoTexture!==!0,Rt=At.__version===void 0||ht===!0,_t=mt.dataReady,Pt=E(R,$);Lt(n.TEXTURE_CUBE_MAP,R);let kt;if(Dt){it&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,se,$.width,$.height);for(let St=0;St<6;St++){kt=Ft[St].mipmaps;for(let Yt=0;Yt<kt.length;Yt++){let Xt=kt[Yt];R.format!==Xn?Zt!==null?it?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,Xt.width,Xt.height,Zt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,se,Xt.width,Xt.height,0,Xt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,Xt.width,Xt.height,Zt,te,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,se,Xt.width,Xt.height,0,Zt,te,Xt.data)}}}else{if(kt=R.mipmaps,it&&Rt){kt.length>0&&Pt++;let St=Se(Ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,se,St.width,St.height)}for(let St=0;St<6;St++)if(Gt){it?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ft[St].width,Ft[St].height,Zt,te,Ft[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,se,Ft[St].width,Ft[St].height,0,Zt,te,Ft[St].data);for(let Yt=0;Yt<kt.length;Yt++){let Ce=kt[Yt].image[St].image;it?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,Ce.width,Ce.height,Zt,te,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,se,Ce.width,Ce.height,0,Zt,te,Ce.data)}}else{it?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Zt,te,Ft[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,se,Zt,te,Ft[St]);for(let Yt=0;Yt<kt.length;Yt++){let Xt=kt[Yt];it?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,Zt,te,Xt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,se,Zt,te,Xt.image[St])}}}_(R)&&A(n.TEXTURE_CUBE_MAP),At.__version=mt.version,R.onUpdate&&R.onUpdate(R)}G.__version=R.version}function Ot(G,R,lt,ht,mt,At){let Nt=o.convert(lt.format,lt.colorSpace),gt=o.convert(lt.type),Mt=S(lt.internalFormat,Nt,gt,lt.normalized,lt.colorSpace),Dt=i.get(R),Gt=i.get(lt);if(Gt.__renderTarget=R,!Dt.__hasExternalTextures){let Ft=Math.max(1,R.width>>At),$=Math.max(1,R.height>>At);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,At,Mt,Ft,$,R.depth,0,Nt,gt,null):e.texImage2D(mt,At,Mt,Ft,$,0,Nt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Ge(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,mt,Gt.__webglTexture,0,Pe(R)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,mt,Gt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(G,R,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,G),R.depthBuffer){let ht=R.depthTexture,mt=ht&&ht.isDepthTexture?ht.type:null,At=L(R.stencilBuffer,mt),Nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ge(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),At,R.width,R.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),At,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,G)}else{let ht=R.textures;for(let mt=0;mt<ht.length;mt++){let At=ht[mt],Nt=o.convert(At.format,At.colorSpace),gt=o.convert(At.type),Mt=S(At.internalFormat,Nt,gt,At.normalized,At.colorSpace);Ge(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),Mt,R.width,R.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),Mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(G,R,lt){let ht=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(R.depthTexture);if(mt.__renderTarget=R,(!mt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ht){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,R.depthTexture.addEventListener("dispose",C)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,R.depthTexture);let Dt=o.convert(R.depthTexture.format),Gt=o.convert(R.depthTexture.type),Ft;R.depthTexture.format===fi?Ft=n.DEPTH_COMPONENT24:R.depthTexture.format===ts&&(Ft=n.DEPTH24_STENCIL8);for(let $=0;$<6;$++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ft,R.width,R.height,0,Dt,Gt,null)}}else V(R.depthTexture,0);let At=mt.__webglTexture,Nt=Pe(R),gt=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+lt:n.TEXTURE_2D,Mt=R.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===fi)Ge(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,gt,At,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,gt,At,0);else if(R.depthTexture.format===ts)Ge(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,gt,At,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,gt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(G){let R=i.get(G),lt=G.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==G.depthTexture){let ht=G.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ht){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ht.removeEventListener("dispose",mt)};ht.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=ht}if(G.depthTexture&&!R.__autoAllocateDepthBuffer)if(lt)for(let ht=0;ht<6;ht++)Oe(R.__webglFramebuffer[ht],G,ht);else{let ht=G.texture.mipmaps;ht&&ht.length>0?Oe(R.__webglFramebuffer[0],G,0):Oe(R.__webglFramebuffer,G,0)}else if(lt){R.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ht]),R.__webglDepthbuffer[ht]===void 0)R.__webglDepthbuffer[ht]=n.createRenderbuffer(),Kt(R.__webglDepthbuffer[ht],G,!1);else{let mt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}else{let ht=G.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Kt(R.__webglDepthbuffer,G,!1);else{let mt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(G,R,lt){let ht=i.get(G);R!==void 0&&Ot(ht.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&re(G)}function Me(G){let R=G.texture,lt=i.get(G),ht=i.get(R);G.addEventListener("dispose",w);let mt=G.textures,At=G.isWebGLCubeRenderTarget===!0,Nt=mt.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=R.version,c.memory.textures++),At){lt.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer[gt]=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)lt.__webglFramebuffer[gt][Mt]=n.createFramebuffer()}else lt.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer=[];for(let gt=0;gt<R.mipmaps.length;gt++)lt.__webglFramebuffer[gt]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let gt=0,Mt=mt.length;gt<Mt;gt++){let Dt=i.get(mt[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),c.memory.textures++)}if(G.samples>0&&Ge(G)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let gt=0;gt<mt.length;gt++){let Mt=mt[gt];lt.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[gt]);let Dt=o.convert(Mt.format,Mt.colorSpace),Gt=o.convert(Mt.type),Ft=S(Mt.internalFormat,Dt,Gt,Mt.normalized,Mt.colorSpace,G.isXRRenderTarget===!0),$=Pe(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,Ft,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(lt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,R);for(let gt=0;gt<6;gt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Ot(lt.__webglFramebuffer[gt][Mt],G,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Mt);else Ot(lt.__webglFramebuffer[gt],G,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);_(R)&&A(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let gt=0,Mt=mt.length;gt<Mt;gt++){let Dt=mt[gt],Gt=i.get(Dt),Ft=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Ft=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ft,Gt.__webglTexture),Lt(Ft,Dt),Ot(lt.__webglFramebuffer,G,Dt,n.COLOR_ATTACHMENT0+gt,Ft,0),_(Dt)&&A(Ft)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(gt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,ht.__webglTexture),Lt(gt,R),R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Ot(lt.__webglFramebuffer[Mt],G,R,n.COLOR_ATTACHMENT0,gt,Mt);else Ot(lt.__webglFramebuffer,G,R,n.COLOR_ATTACHMENT0,gt,0);_(R)&&A(gt),e.unbindTexture()}G.depthBuffer&&re(G)}function de(G){let R=G.textures;for(let lt=0,ht=R.length;lt<ht;lt++){let mt=R[lt];if(_(mt)){let At=P(G),Nt=i.get(mt).__webglTexture;e.bindTexture(At,Nt),A(At),e.unbindTexture()}}}let Ee=[],Fe=[];function tn(G){if(G.samples>0){if(Ge(G)===!1){let R=G.textures,lt=G.width,ht=G.height,mt=n.COLOR_BUFFER_BIT,At=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(G),gt=R.length>1;if(gt)for(let Dt=0;Dt<R.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Mt=G.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<R.length;Dt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let Gt=i.get(R[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,lt,ht,0,0,lt,ht,mt,n.NEAREST),a===!0&&(Ee.length=0,Fe.length=0,Ee.push(n.COLOR_ATTACHMENT0+Dt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(Ee.push(At),Fe.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<R.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let Gt=i.get(R[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&a){let R=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Pe(G){return Math.min(s.maxSamples,G.samples)}function Ge(G){let R=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function st(G){let R=c.render.frame;d.get(G)!==R&&(d.set(G,R),G.update())}function je(G,R){let lt=G.colorSpace,ht=G.format,mt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||lt!==_o&&lt!==Pi&&(be.getTransfer(lt)===Re?(ht!==Xn||mt!==Cn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",lt)),R}function Se(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(f.width=G.naturalWidth||G.width,f.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(f.width=G.displayWidth,f.height=G.displayHeight):(f.width=G.width,f.height=G.height),f}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.getTextureUnits=B,this.setTextureUnits=W,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=Y,this.setTextureCube=ot,this.rebindTextures=fe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function wb(n,t){function e(i,s=Pi){let o,c=be.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===jh)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===Xn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===es)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===Jo||i===jo||i===Ko||i===Qo)if(c===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===kl||i===zl||i===Vl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Bl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Xl||i===Wl||i===Yl||i===ta||i===$l)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Hl||i===Gl)return c===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Xl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return o.COMPRESSED_R11_EAC;if(i===Yl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return o.COMPRESSED_RG11_EAC;if(i===$l)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ql)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===lc)return c===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===ea||i===dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===uc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Cb(n,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function i(v,_){_.color.getRGB(v.fogColor.value,au(n)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,A,P,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(v,_):_.isMeshLambertMaterial?(o(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(v,_),g(v,_)):_.isMeshPhongMaterial?(o(v,_),d(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(v,_),p(v,_),_.isMeshPhysicalMaterial&&x(v,_,S)):_.isMeshMatcapMaterial?(o(v,_),y(v,_)):_.isMeshDepthMaterial?o(v,_):_.isMeshDistanceMaterial?(o(v,_),b(v,_)):_.isMeshNormalMaterial?o(v,_):_.isLineBasicMaterial?(c(v,_),_.isLineDashedMaterial&&l(v,_)):_.isPointsMaterial?a(v,_,A,P):_.isSpriteMaterial?f(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===wn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===wn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let A=t.get(_),P=A.envMap,S=A.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(Ab.makeRotationFromEuler(S)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Vp),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function c(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function l(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function a(v,_,A,P){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*A,v.scale.value=P*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function d(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function g(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function x(v,_,A){v.ior.value=_.ior,_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===wn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,_){_.matcap&&(v.matcap.value=_.matcap)}function b(v,_){let A=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Pb(n,t,e,i){let s={},o={},c=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,L){let E=L.program;i.uniformBlockBinding(S,E)}function f(S,L){let E=s[S.id];E===void 0&&(v(S),E=d(S),s[S.id]=E,S.addEventListener("dispose",A));let C=L.program;i.updateUBOMapping(S,C);let w=t.render.frame;o[S.id]!==w&&(p(S),o[S.id]=w)}function d(S){let L=g();S.__bindingPointIndex=L;let E=n.createBuffer(),C=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,E),E}function g(){for(let S=0;S<l;S++)if(c.indexOf(S)===-1)return c.push(S),S;return ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let L=s[S.id],E=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let w=0,D=E.length;w<D;w++){let U=E[w];if(Array.isArray(U))for(let N=0,k=U.length;N<k;N++)x(U[N],w,N,C);else x(U,w,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,L,E,C){if(b(S,L,E,C)===!0){let w=S.__offset,D=S.value;if(Array.isArray(D)){let U=0;for(let N=0;N<D.length;N++){let k=D[N],z=_(k);y(k,S.__data,U),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(D,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function y(S,L,E){typeof S=="number"||typeof S=="boolean"?L[0]=S:S.isMatrix3?(L[0]=S.elements[0],L[1]=S.elements[1],L[2]=S.elements[2],L[3]=0,L[4]=S.elements[3],L[5]=S.elements[4],L[6]=S.elements[5],L[7]=0,L[8]=S.elements[6],L[9]=S.elements[7],L[10]=S.elements[8],L[11]=0):ArrayBuffer.isView(S)?L.set(new S.constructor(S.buffer,S.byteOffset,L.length)):S.toArray(L,E)}function b(S,L,E,C){let w=S.value,D=L+"_"+E;if(C[D]===void 0)return typeof w=="number"||typeof w=="boolean"?C[D]=w:ArrayBuffer.isView(w)?C[D]=w.slice():C[D]=w.clone(),!0;{let U=C[D];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return C[D]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(U.equals(w)===!1)return U.copy(w),!0}}return!1}function v(S){let L=S.uniforms,E=0,C=16;for(let D=0,U=L.length;D<U;D++){let N=Array.isArray(L[D])?L[D]:[L[D]];for(let k=0,z=N.length;k<z;k++){let B=N[k],W=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,Q=W.length;Z<Q;Z++){let V=W[Z],j=_(V),Y=E%C,ot=Y%j.boundary,yt=Y+ot;E+=ot,yt!==0&&C-yt<j.storage&&(E+=C-yt),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=j.storage}}}let w=E%C;return w>0&&(E+=C-w),S.__size=E,S.__cache={},this}function _(S){let L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=48,L.storage=48):S.isMatrix4?(L.boundary=64,L.storage=64):S.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",S),L}function A(S){let L=S.target;L.removeEventListener("dispose",A);let E=c.indexOf(L.__bindingPointIndex);c.splice(E,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete o[L.id]}function P(){for(let S in s)n.deleteBuffer(s[S]);c=[],s={},o={}}return{bind:a,update:f,dispose:P}}function Rb(){return mi===null&&(mi=new cl(Ib,16,16,es,si),mi.name="DFG_LUT",mi.minFilter=fn,mi.magFilter=fn,mi.wrapS=ui,mi.wrapT=ui,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Xg,Wg,Yg,$g,qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,Bx,kx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,_y,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,By,ky,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,_v,bv,Mv,Sv,pe,Vt,gi,xc,wv,Fp,Er,Iv,Rv,Lv,na,pp,fu,du,pu,mu,Nv,Cs,vc,_c,Xv,Up,yu,Bp,kp,zp,yp,vp,_p,bp,Mp,vu,_u,bu,gu,Tr,N_,D_,Ep,B_,yc,X_,W_,$_,Z_,j_,Q_,eb,rb,Su,wu,db,xb,yb,vb,_b,Dp,ia,xu,Eb,Tb,Eu,Tu,Ab,Vp,Ib,mi,bc,ra=ce(()=>{uu();uu();Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dx=`#define PI 3.141592653589793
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
}`,Gx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,by=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Py=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,jy=`#if DEPTH_PACKING == 3200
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
}`,Ky=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Mv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Xg,alphahash_pars_fragment:Wg,alphamap_fragment:Yg,alphamap_pars_fragment:$g,alphatest_fragment:qg,alphatest_pars_fragment:Zg,aomap_fragment:Jg,aomap_pars_fragment:jg,batching_pars_vertex:Kg,batching_vertex:Qg,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:ax,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:fx,common:dx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:yx,emissivemap_pars_fragment:vx,colorspace_fragment:_x,colorspace_pars_fragment:bx,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Fx,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Cx,fog_fragment:Px,fog_pars_fragment:Ix,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Lx,lights_lambert_fragment:Nx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Ox,lights_toon_fragment:Ux,lights_toon_pars_fragment:Bx,lights_phong_fragment:kx,lights_phong_pars_fragment:zx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Gx,lights_fragment_maps:Xx,lights_fragment_end:Wx,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:jx,map_pars_fragment:Kx,map_particle_fragment:Qx,map_particle_pars_fragment:ty,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:oy,morphtarget_vertex:ay,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:fy,normalmap_pars_fragment:dy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:xy,opaque_fragment:yy,packing:vy,premultiplied_alpha_fragment:_y,project_vertex:by,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ey,shadowmap_pars_fragment:Ty,shadowmap_pars_vertex:Ay,shadowmap_vertex:Cy,shadowmask_pars_fragment:Py,skinbase_vertex:Iy,skinning_pars_vertex:Ry,skinning_vertex:Ly,skinnormal_vertex:Ny,specularmap_fragment:Dy,specularmap_pars_fragment:Oy,tonemapping_fragment:Fy,tonemapping_pars_fragment:Uy,transmission_fragment:By,transmission_pars_fragment:ky,uv_pars_fragment:zy,uv_pars_vertex:Vy,uv_vertex:Hy,worldpos_vertex:Gy,background_vert:Xy,background_frag:Wy,backgroundCube_vert:Yy,backgroundCube_frag:$y,cube_vert:qy,cube_frag:Zy,depth_vert:Jy,depth_frag:jy,distance_vert:Ky,distance_frag:Qy,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:yv,points_frag:vv,shadow_vert:_v,shadow_frag:bv,sprite_vert:Mv,sprite_frag:Sv},Vt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new nt},probesMax:{value:new nt},probesResolution:{value:new nt}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},gi={basic:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:vn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:vn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:vn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:vn([Vt.points,Vt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:vn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:vn([Vt.common,Vt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:vn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:vn([Vt.sprite,Vt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:vn([Vt.common,Vt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:vn([Vt.lights,Vt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};gi.physical={uniforms:vn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};xc={r:0,b:0,g:0},wv=new Ne,Fp=new ue;Fp.set(-1,0,0,0,1,0,0,0,1);Er=4,Iv=6,Rv=20,Lv=256,na=new xr,pp=new le,fu=null,du=0,pu=0,mu=!1,Nv=new nt,Cs=new nt,vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:c=256,position:l=Nv}=o;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:si,format:Xn,colorSpace:_o,depthBuffer:!1},s=mp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Dv(o)),this._blurMaterial=Fv(o,t,e),this._ggxMaterial=Ov(o,t,e)}return s}_compileMaterial(t){let e=new we(new He,t);this._renderer.compile(e,na)}_sceneToCubeUV(t,e,i,s,o){let a=new xn(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,x=g.toneMapping;g.getClearColor(pp),g.toneMapping=ei,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new Xi,new On({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,v=b.material,_=!1,A=t.background;A?A.isColor&&(v.color.copy(A),t.background=null,_=!0):(v.color.copy(pp),_=!0);for(let P=0;P<6;P++){let S=P%3;S===0?(a.up.set(0,f[P],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+d[P],o.y,o.z)):S===1?(a.up.set(0,0,f[P]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+d[P],o.z)):(a.up.set(0,f[P],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+d[P]));let L=this._cubeSize;wr(s,S*L,P>2?L:0,L,L),g.setRenderTarget(s),_&&g.render(b,a),g.render(t,a)}g.toneMapping=x,g.autoClear=p,t.background=A}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ki||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let l=o.uniforms;l.envMap.value=t;let a=this._cubeSize;wr(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(c,na)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,l=this._lodMeshes[i];l.material=c;let a=c.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(f*f-d*d),p=f*1.25,x=g*p,{_lodMax:y}=this,b=this._sizeLods[i],v=3*b*(i>y-Er?i-y+Er:0),_=4*(this._cubeSize-b);a.envMap.value=t.texture,a.roughness.value=x,a.mipInt.value=y-e,wr(o,v,_,3*b,2*b),s.setRenderTarget(o),s.render(l,na),a.envMap.value=o.texture,a.roughness.value=0,a.mipInt.value=y-i,wr(t,v,_,3*b,2*b),s.setRenderTarget(t),s.render(l,na)}_blur(t,e,i,s){let o=this._pingPongRenderTarget,c=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,c),this._blurPass(o,t,i,i,c)}_blurPass(t,e,i,s,o){let c=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let f=l.uniforms;f.envMap.value=t.texture,f.sigma.value=o,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],g=3*d*(s>this._lodMax-Er?s-this._lodMax+Er:0),p=4*(this._cubeSize-d);wr(e,g,p,3*d,2*d),c.setRenderTarget(e),c.render(a,na)}};_c=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),o=new Fn({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:pi});o.uniforms.tEquirect.value=e;let c=new we(s,o),l=e.minFilter;return e.minFilter===Qi&&(e.minFilter=fn),new Al(1,10,this).update(t,c),e.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,s);t.setRenderTarget(o)}};Xv={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};Up=new Mn,yu=new Gi(1,1),Bp=new wo,kp=new al,zp=new Io,yp=[],vp=[],_p=new Float32Array(16),bp=new Float32Array(9),Mp=new Float32Array(4);vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u_(e.type)}},_u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R_(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let l=s[o];l.setValue(t,e[l.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){let l=t.getActiveUniform(e,c),a=t.getUniformLocation(e,l.name);L_(l,a,this)}let s=[],o=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,c=e.length;o!==c;++o){let l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let c=t[s];c.id in e&&i.push(c)}return i}};N_=37297,D_=0;Ep=new ue;B_={[Hh]:"Linear",[Gh]:"Reinhard",[Xh]:"Cineon",[Wh]:"ACESFilmic",[$h]:"AgX",[qh]:"Neutral",[Yh]:"Custom"};yc=new nt;X_=/^[ \t]*#include +<([\w\d./]+)>/gm;W_=new Map;$_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Z_={[$o]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};j_={[Ki]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE",[qo]:"ENVMAP_TYPE_CUBE_UV"};Q_={[Es]:"ENVMAP_MODE_REFRACTION"};eb={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};rb=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wu(t),e.set(t,i)),i}},wu=class{constructor(t){this.id=rb++,this.code=t,this.usedTimes=0}};db=0;xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yb=`uniform sampler2D shadow_pass;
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
}`,vb=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],_b=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Dp=new Ne,ia=new nt,xu=new nt;Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tb=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:Eb,fragmentShader:Tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Uo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Kn{constructor(t,e){super();let i=this,s=null,o=1,c=null,l="local-floor",a=1,f=null,d=null,g=null,p=null,x=null,y=null,b=typeof XRWebGLBinding<"u",v=new Eu,_={},A=e.getContextAttributes(),P=null,S=null,L=[],E=[],C=new Jt,w=null,D=null,U=new xn;U.viewport=new Xe;let N=new xn;N.viewport=new Xe;let k=[U,N],z=new Cl,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let pt=L[dt];return pt===void 0&&(pt=new fr,L[dt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(dt){let pt=L[dt];return pt===void 0&&(pt=new fr,L[dt]=pt),pt.getGripSpace()},this.getHand=function(dt){let pt=L[dt];return pt===void 0&&(pt=new fr,L[dt]=pt),pt.getHandSpace()};function Z(dt){let pt=E.indexOf(dt.inputSource);if(pt===-1)return;let Ct=L[pt];Ct!==void 0&&(Ct.update(dt.inputSource,dt.frame,f||c),Ct.dispatchEvent({type:dt.type,data:dt.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",V);for(let dt=0;dt<L.length;dt++){let pt=E[dt];pt!==null&&(E[dt]=null,L[dt].disconnect(pt))}B=null,W=null,v.reset();for(let dt in _)delete _[dt];if(t.setRenderTarget(P),x=null,p=null,g=null,s=null,S=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),D!==null){let dt=D.camera;dt.fov=D.fov,dt.zoom=D.zoom,dt.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){o=dt,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){l=dt,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(dt){f=dt},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",V),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Qt=null,Ot=null;A.depth&&(Ot=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=A.stencil?ts:fi,Qt=A.stencil?Sr:ni);let Kt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:o};g=this.getBinding(),p=g.createProjectionLayer(Kt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new An(p.textureWidth,p.textureHeight,{format:Xn,type:Cn,depthTexture:new Gi(p.textureWidth,p.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new An(x.framebufferWidth,x.framebufferHeight,{format:Xn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),f=null,c=await s.requestReferenceSpace(l),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(dt){for(let pt=0;pt<dt.removed.length;pt++){let Ct=dt.removed[pt],Qt=E.indexOf(Ct);Qt>=0&&(E[Qt]=null,L[Qt].disconnect(Ct))}for(let pt=0;pt<dt.added.length;pt++){let Ct=dt.added[pt],Qt=E.indexOf(Ct);if(Qt===-1){for(let Kt=0;Kt<L.length;Kt++)if(Kt>=E.length){E.push(Ct),Qt=Kt;break}else if(E[Kt]===null){E[Kt]=Ct,Qt=Kt;break}if(Qt===-1)break}let Ot=L[Qt];Ot&&Ot.connect(Ct)}}let j=new nt,Y=new nt;function ot(dt,pt,Ct){j.setFromMatrixPosition(pt.matrixWorld),Y.setFromMatrixPosition(Ct.matrixWorld);let Qt=j.distanceTo(Y),Ot=pt.projectionMatrix.elements,Kt=Ct.projectionMatrix.elements,Oe=Ot[14]/(Ot[10]-1),re=Ot[14]/(Ot[10]+1),fe=(Ot[9]+1)/Ot[5],Me=(Ot[9]-1)/Ot[5],de=(Ot[8]-1)/Ot[0],Ee=(Kt[8]+1)/Kt[0],Fe=Oe*de,tn=Oe*Ee,Pe=Qt/(-de+Ee),Ge=Pe*-de;if(pt.matrixWorld.decompose(dt.position,dt.quaternion,dt.scale),dt.translateX(Ge),dt.translateZ(Pe),dt.matrixWorld.compose(dt.position,dt.quaternion,dt.scale),dt.matrixWorldInverse.copy(dt.matrixWorld).invert(),Ot[10]===-1)dt.projectionMatrix.copy(pt.projectionMatrix),dt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let st=Oe+Pe,je=re+Pe,Se=Fe-Ge,G=tn+(Qt-Ge),R=fe*re/je*st,lt=Me*re/je*st;dt.projectionMatrix.makePerspective(Se,G,R,lt,st,je),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert()}}function yt(dt,pt){pt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(pt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let pt=dt.near,Ct=dt.far;v.texture!==null&&(v.depthNear>0&&(pt=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),z.near=N.near=U.near=pt,z.far=N.far=U.far=Ct,(B!==z.near||W!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,W=z.far),z.layers.mask=dt.layers.mask|6,U.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Qt=dt.parent,Ot=z.cameras;yt(z,Qt);for(let Kt=0;Kt<Ot.length;Kt++)yt(Ot[Kt],Qt);Ot.length===2?ot(z,U,N):z.projectionMatrix.copy(U.projectionMatrix),D===null&&dt.isPerspectiveCamera&&(D={camera:dt,fov:dt.fov,zoom:dt.zoom}),vt(dt,z,Qt)};function vt(dt,pt,Ct){Ct===null?dt.matrix.copy(pt.matrixWorld):(dt.matrix.copy(Ct.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(pt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(pt.projectionMatrix),dt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=cr*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(dt){a=dt,p!==null&&(p.fixedFoveation=dt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=dt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(dt){return _[dt]};let Bt=null;function Lt(dt,pt){if(d=pt.getViewerPose(f||c),y=pt,d!==null){let Ct=d.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let Qt=!1;Ct.length!==z.cameras.length&&(z.cameras.length=0,Qt=!0);for(let re=0;re<Ct.length;re++){let fe=Ct[re],Me=null;if(x!==null)Me=x.getViewport(fe);else{let Ee=g.getViewSubImage(p,fe);Me=Ee.viewport,re===0&&(t.setRenderTargetTextures(S,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(S))}let de=k[re];de===void 0&&(de=new xn,de.layers.enable(re),de.viewport=new Xe,k[re]=de),de.matrix.fromArray(fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Me.x,Me.y,Me.width,Me.height),re===0&&(z.matrix.copy(de.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Qt===!0&&z.cameras.push(de)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let re=g.getDepthInformation(Ct[0]);re&&re.isValid&&re.texture&&v.init(re,s.renderState)}if(Ot&&Ot.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let re=0;re<Ct.length;re++){let fe=Ct[re].camera;if(fe){let Me=_[fe];Me||(Me=new Lo,_[fe]=Me);let de=g.getCameraImage(fe);Me.sourceTexture=de}}}}for(let Ct=0;Ct<L.length;Ct++){let Qt=E[Ct],Ot=L[Ct];Qt!==null&&Ot!==void 0&&Ot.update(Qt,pt,f||c)}Bt&&Bt(dt,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),y=null}let Wt=new Op;Wt.setAnimationLoop(Lt),this.setAnimationLoop=function(dt){Bt=dt},this.dispose=function(){}}},Ab=new Ne,Vp=new ue;Vp.set(-1,0,0,0,1,0,0,0,1);Ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;bc=class{constructor(t={}){let{canvas:e=ep(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Cn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=c;let b=x,v=new Set([Ul,Fl,Ol]),_=new Set([Cn,ni,Mr,Sr,Nl,Dl]),A=new Uint32Array(4),P=new Int32Array(4),S=new nt,L=null,E=null,C=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,N=!1,k=null,z=null,B=null,W=null;this._outputColorSpace=bn;let Z=0,Q=0,V=null,j=-1,Y=null,ot=new Xe,yt=new Xe,vt=null,Bt=new le(0),Lt=0,Wt=e.width,dt=e.height,pt=1,Ct=null,Qt=null,Ot=new Xe(0,0,Wt,dt),Kt=new Xe(0,0,Wt,dt),Oe=!1,re=new pr,fe=!1,Me=!1,de=new Ne,Ee=new nt,Fe=new Xe,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Ge(){return V===null?pt:1}let st=i;function je(T,X){return e.getContext(T,X)}let Se,G,R,lt,ht,mt,At,Nt,gt,Mt,Dt,Gt,Ft,$,Zt,te,se,it,Rt,_t,Pt,kt,St;try{let T={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ce,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",dn,!1),st===null){let X="webgl2";if(st=je(X,T),st===null)throw je(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",dn,!1),ne("WebGLRenderer: "+T.message),T}function Yt(){Se=new Bv(st),Se.init(),Pt=new wb(st,Se),G=new Cv(st,Se,t,Pt),R=new Mb(st,Se),G.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),z=st.createFramebuffer(),B=st.createFramebuffer(),W=st.createFramebuffer(),lt=new Vv(st),ht=new lb,mt=new Sb(st,Se,R,ht,G,Pt,lt),At=new Uv(U),Nt=new Gg(st),kt=new Tv(st,Nt),gt=new kv(st,Nt,lt,kt),Mt=new Gv(st,gt,Nt,kt,lt),it=new Hv(st,G,mt),Zt=new Pv(ht),Dt=new ab(U,At,Se,G,kt,Zt),Gt=new Cb(U,ht),Ft=new hb,$=new gb(Se),se=new Ev(U,At,R,Mt,y,a),te=new bb(U,Mt,G),St=new Pb(st,lt,G,R),Rt=new Av(st,Se,lt),_t=new zv(st,Se,lt),lt.programs=Dt.programs,U.capabilities=G,U.extensions=Se,U.properties=ht,U.renderLists=Ft,U.shadowMap=te,U.state=R,U.info=lt}b!==Cn&&(D=new Wv(b,e.width,e.height,l,s,o));let Xt=new Tu(U,st);this.xr=Xt,this.getContext=function(){return st},this.getContextAttributes=function(){return st.getContextAttributes()},this.forceContextLoss=function(){let T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T!==void 0&&(pt=T,this.setSize(Wt,dt,!1))},this.getSize=function(T){return T.set(Wt,dt)},this.setSize=function(T,X,tt=!0){if(Xt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=T,dt=X,e.width=Math.floor(T*pt),e.height=Math.floor(X*pt),tt===!0&&(e.style.width=T+"px",e.style.height=X+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(Wt*pt,dt*pt).floor()},this.setDrawingBufferSize=function(T,X,tt){Wt=T,dt=X,pt=tt,e.width=Math.floor(T*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(b===Cn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(Ot)},this.setViewport=function(T,X,tt,K){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,X,tt,K),R.viewport(ot.copy(Ot).multiplyScalar(pt).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,X,tt,K){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,X,tt,K),R.scissor(yt.copy(Kt).multiplyScalar(pt).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(T){R.setScissorTest(Oe=T)},this.setOpaqueSort=function(T){Ct=T},this.setTransparentSort=function(T){Qt=T},this.getClearColor=function(T){return T.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,tt=!0){let K=0;if(T){let rt=!1;if(V!==null){let wt=V.texture.format;rt=v.has(wt)}if(rt){let wt=V.texture.type,Tt=_.has(wt),It=se.getClearColor(),zt=se.getClearAlpha(),$t=It.r,Ut=It.g,xe=It.b;Tt?(A[0]=$t,A[1]=Ut,A[2]=xe,A[3]=zt,st.clearBufferuiv(st.COLOR,0,A)):(P[0]=$t,P[1]=Ut,P[2]=xe,P[3]=zt,st.clearBufferiv(st.COLOR,0,P))}else K|=st.COLOR_BUFFER_BIT}X&&(K|=st.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=st.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&st.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",dn,!1),se.dispose(),Ft.dispose(),$.dispose(),ht.dispose(),At.dispose(),Mt.dispose(),kt.dispose(),St.dispose(),Dt.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",Ds),Xt.removeEventListener("sessionend",Os),Ie.stop()};function Ce(T){T.preventDefault(),So("WebGLRenderer: Context Lost."),N=!0}function me(){So("WebGLRenderer: Context Restored."),N=!1;let T=lt.autoReset,X=te.enabled,tt=te.autoUpdate,K=te.needsUpdate,rt=te.type;Yt(),lt.autoReset=T,te.enabled=X,te.autoUpdate=tt,te.needsUpdate=K,te.type=rt}function dn(T){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function En(T){let X=T.target;X.removeEventListener("dispose",En),Ns(X)}function Ns(T){Nr(T),ht.remove(T)}function Nr(T){let X=ht.get(T).programs;X!==void 0&&(X.forEach(function(tt){Dt.releaseProgram(tt)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,tt,K,rt,wt){X===null&&(X=tn);let Tt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,It=et(T,X,tt,K,rt);R.setMaterial(K,Tt);let zt=tt.index,$t=1;if(K.wireframe===!0){if(zt=gt.getWireframeAttribute(tt),zt===void 0)return;$t=2}let Ut=tt.drawRange,xe=tt.attributes.position,qt=Ut.start*$t,Ae=(Ut.start+Ut.count)*$t;wt!==null&&(qt=Math.max(qt,wt.start*$t),Ae=Math.min(Ae,(wt.start+wt.count)*$t)),zt!==null?(qt=Math.max(qt,0),Ae=Math.min(Ae,zt.count)):xe!=null&&(qt=Math.max(qt,0),Ae=Math.min(Ae,xe.count));let Ze=Ae-qt;if(Ze<0||Ze===1/0)return;kt.setup(rt,K,It,tt,zt);let Ue,r=Rt;if(zt!==null&&(Ue=Nt.get(zt),r=_t,r.setIndex(Ue)),rt.isMesh)K.wireframe===!0?(R.setLineWidth(K.wireframeLinewidth*Ge()),r.setMode(st.LINES)):r.setMode(st.TRIANGLES);else if(rt.isLine){let h=K.linewidth;h===void 0&&(h=1),R.setLineWidth(h*Ge()),rt.isLineSegments?r.setMode(st.LINES):rt.isLineLoop?r.setMode(st.LINE_LOOP):r.setMode(st.LINE_STRIP)}else rt.isPoints?r.setMode(st.POINTS):rt.isSprite&&r.setMode(st.TRIANGLES);if(rt.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))r.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let h=rt._multiDrawStarts,u=rt._multiDrawCounts,m=rt._multiDrawCount,M=zt?Nt.get(zt).bytesPerElement:1,I=ht.get(K).currentProgram.getUniforms();for(let F=0;F<m;F++)I.setValue(st,"_gl_DrawID",F),r.render(h[F]/M,u[F])}else if(rt.isInstancedMesh)r.renderInstances(qt,Ze,rt.count);else if(tt.isInstancedBufferGeometry){let h=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,u=Math.min(tt.instanceCount,h);r.renderInstances(qt,Ze,u)}else r.render(qt,Ze)};function Ri(T,X,tt,K){k!==null&&T.isNodeMaterial&&k.setObject(K,T),fe===!0&&Zt.setState(T,tt,!1),T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,O(T,X,K),T.side=ji,T.needsUpdate=!0,O(T,X,K),T.side=yn):O(T,X,K)}this.compile=function(T,X,tt=null){tt===null&&(tt=T),k!==null&&k.renderStart(T,X,tt),E=$.get(tt),E.init(X),w.push(E),tt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),T!==tt&&T.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Me=this.localClippingEnabled,fe=Zt.init(this.clippingPlanes,Me),fe===!0&&Zt.setGlobalState(this.clippingPlanes,X),k!==null&&te.render(E.state.shadowsArray,tt,X);let K=new Set;return T.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let wt=rt.material;if(wt)if(Array.isArray(wt))for(let Tt=0;Tt<wt.length;Tt++){let It=wt[Tt];Ri(It,tt,X,rt),K.add(It)}else Ri(wt,tt,X,rt),K.add(wt)}),E=w.pop(),k!==null&&k.renderEnd(),K},this.compileAsync=function(T,X,tt=null){let K=this.compile(T,X,tt);return new Promise(rt=>{function wt(){if(K.forEach(function(Tt){let zt=ht.get(Tt).currentProgram;(zt===void 0||zt.isReady())&&K.delete(Tt)}),K.size===0){rt(T);return}setTimeout(wt,10)}Se.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Li=null;function Yn(T){Li&&Li(T)}function Ds(){Ie.stop()}function Os(){Ie.start()}let Ie=new Op;Ie.setAnimationLoop(Yn),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(T){Li=T,Xt.setAnimationLoop(T),T===null?Ie.stop():Ie.start()},Xt.addEventListener("sessionstart",Ds),Xt.addEventListener("sessionend",Os),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(T,X);let tt=Xt.enabled===!0&&Xt.isPresenting===!0,K=D!==null&&(V===null||tt)&&D.begin(U,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(X),X=Xt.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,X,V),E=$.get(T,w.length),E.init(X),E.state.textureUnits=mt.getTextureUnits(),w.push(E),de.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),re.setFromProjectionMatrix(de,jn,X.reversedDepth),Me=this.localClippingEnabled,fe=Zt.init(this.clippingPlanes,Me),L=Ft.get(T,C.length),L.init(),C.push(L),Xt.enabled===!0&&Xt.isPresenting===!0){let Tt=U.xr.getDepthSensingMesh();Tt!==null&&Ni(Tt,X,-1/0,U.sortObjects)}Ni(T,X,0,U.sortObjects),L.finish(),k!==null&&k.updateLights(E.state.lightsArray),U.sortObjects===!0&&L.sort(Ct,Qt),Pe=Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1,Pe&&se.addToRenderList(L,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&Zt.beginShadows();let rt=E.state.shadowsArray;if(te.render(rt,T,X),fe===!0&&Zt.endShadows(),(K&&D.hasRenderPass())===!1){let Tt=L.opaque,It=L.transmissive;if(E.setupLights(),X.isArrayCamera){let zt=X.cameras;if(It.length>0)for(let $t=0,Ut=zt.length;$t<Ut;$t++){let xe=zt[$t];ri(Tt,It,T,xe)}Pe&&se.render(T);for(let $t=0,Ut=zt.length;$t<Ut;$t++){let xe=zt[$t];as(L,T,xe,xe.viewport)}}else It.length>0&&ri(Tt,It,T,X),Pe&&se.render(T),as(L,T,X)}V!==null&&Q===0&&(mt.updateMultisampleRenderTarget(V),mt.updateRenderTargetMipmap(V)),K&&D.end(U),T.isScene===!0&&T.onAfterRender(U,T,X),kt.resetDefaultState(),j=-1,Y=null,w.pop(),w.length>0?(E=w[w.length-1],mt.setTextureUnits(E.state.textureUnits),fe===!0&&Zt.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?L=C[C.length-1]:L=null,k!==null&&k.renderEnd()};function Ni(T,X,tt,K){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLightProbeGrid)E.pushLightProbeGrid(T);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(re)){K&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);let Tt=Mt.update(T),It=T.material;It.visible&&L.push(T,Tt,It,tt,Fe.z,null,X)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(re))){let Tt=Mt.update(T),It=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Fe.copy(Tt.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(It)){let zt=Tt.groups;for(let $t=0,Ut=zt.length;$t<Ut;$t++){let xe=zt[$t],qt=It[xe.materialIndex];qt&&qt.visible&&L.push(T,Tt,qt,tt,Fe.z,xe,X)}}else It.visible&&L.push(T,Tt,It,tt,Fe.z,null,X)}}let wt=T.children;for(let Tt=0,It=wt.length;Tt<It;Tt++)Ni(wt[Tt],X,tt,K)}function as(T,X,tt,K){let{opaque:rt,transmissive:wt,transparent:Tt}=T;E.setupLightsView(tt),fe===!0&&Zt.setGlobalState(U.clippingPlanes,tt),K&&R.viewport(ot.copy(K)),rt.length>0&&xi(rt,X,tt),wt.length>0&&xi(wt,X,tt),Tt.length>0&&xi(Tt,X,tt),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ri(T,X,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let qt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new An(1,1,{generateMipmaps:!0,type:qt?si:Cn,minFilter:Qi,samples:Math.max(4,G.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let wt=E.state.transmissionRenderTarget[K.id],Tt=K.viewport||ot;wt.setSize(Tt.z*U.transmissionResolutionScale,Tt.w*U.transmissionResolutionScale);let It=U.getRenderTarget(),zt=U.getActiveCubeFace(),$t=U.getActiveMipmapLevel();U.setRenderTarget(wt),U.getClearColor(Bt),Lt=U.getClearAlpha(),Lt<1&&U.setClearColor(16777215,.5),U.clear(),Pe&&se.render(tt);let Ut=U.toneMapping;U.toneMapping=ei;let xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),fe===!0&&Zt.setGlobalState(U.clippingPlanes,K),xi(T,tt,K),mt.updateMultisampleRenderTarget(wt),mt.updateRenderTargetMipmap(wt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ae=0,Ze=X.length;Ae<Ze;Ae++){let Ue=X[Ae],{object:r,geometry:h,material:u,group:m}=Ue;if(u.side===yn&&r.layers.test(K.layers)){let M=u.side;u.side=wn,u.needsUpdate=!0,ls(r,tt,K,h,u,m),u.side=M,u.needsUpdate=!0,qt=!0}}qt===!0&&(mt.updateMultisampleRenderTarget(wt),mt.updateRenderTargetMipmap(wt))}U.setRenderTarget(It,zt,$t),U.setClearColor(Bt,Lt),xe!==void 0&&(K.viewport=xe),U.toneMapping=Ut}function xi(T,X,tt){let K=X.isScene===!0?X.overrideMaterial:null;for(let rt=0,wt=T.length;rt<wt;rt++){let Tt=T[rt],{object:It,geometry:zt,group:$t}=Tt,Ut=Tt.material;Ut.allowOverride===!0&&K!==null&&(Ut=K),It.layers.test(tt.layers)&&ls(It,X,tt,zt,Ut,$t)}}function ls(T,X,tt,K,rt,wt){k!==null&&rt.isNodeMaterial&&k.setObject(T,rt),T.onBeforeRender(U,X,tt,K,rt,wt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),rt.onBeforeRender(U,X,tt,K,T,wt),rt.transparent===!0&&rt.side===yn&&rt.forceSinglePass===!1?(rt.side=wn,rt.needsUpdate=!0,U.renderBufferDirect(tt,X,K,rt,T,wt),rt.side=ji,rt.needsUpdate=!0,U.renderBufferDirect(tt,X,K,rt,T,wt),rt.side=yn):U.renderBufferDirect(tt,X,K,rt,T,wt),T.onAfterRender(U,X,tt,K,rt,wt)}function O(T,X,tt){X.isScene!==!0&&(X=tn);let K=ht.get(T),rt=E.state.lights,wt=E.state.shadowsArray,Tt=rt.state.version,It=Dt.getParameters(T,rt.state,wt,X,tt,E.state.lightProbeGridArray),zt=Dt.getProgramCacheKey(It),$t=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,K.fog=X.fog;let Ut=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=At.get(T.envMap||K.environment,Ut),K.envMapRotation=K.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,$t===void 0&&(T.addEventListener("dispose",En),$t=new Map,K.programs=$t);let xe=$t.get(zt);if(xe!==void 0){if(K.currentProgram===xe&&K.lightsStateVersion===Tt)return ut(T,It),xe}else It.uniforms=Dt.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,tt,It),T.onBeforeCompile(It,U),xe=Dt.acquireProgram(It,zt),$t.set(zt,xe),K.uniforms=It.uniforms;let qt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=Zt.uniform),ut(T,It),K.needsLights=Ht(T),K.lightsStateVersion=Tt,K.needsLights&&(qt.ambientLightColor.value=rt.state.ambient,qt.lightProbe.value=rt.state.probe,qt.sunLights.value=rt.state.sun,qt.sunLightShadows.value=rt.state.sunShadow,qt.directionalLights.value=rt.state.directional,qt.directionalLightShadows.value=rt.state.directionalShadow,qt.spotLights.value=rt.state.spot,qt.spotLightShadows.value=rt.state.spotShadow,qt.rectAreaLights.value=rt.state.rectArea,qt.ltc_1.value=rt.state.rectAreaLTC1,qt.ltc_2.value=rt.state.rectAreaLTC2,qt.pointLights.value=rt.state.point,qt.pointLightShadows.value=rt.state.pointShadow,qt.hemisphereLights.value=rt.state.hemi,qt.sunShadowMatrix.value=rt.state.sunShadowMatrix,qt.sunShadowCascade.value=rt.state.sunShadowCascade,qt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,qt.spotLightMatrix.value=rt.state.spotLightMatrix,qt.spotLightMap.value=rt.state.spotLightMap,qt.pointShadowMatrix.value=rt.state.pointShadowMatrix),K.lightProbeGrid=E.state.lightProbeGridArray.length>0,K.currentProgram=xe,K.uniformsList=null,xe}function H(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Tr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function ut(T,X){let tt=ht.get(T);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function ct(T,X){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;S.setFromMatrixPosition(X.matrixWorld);for(let tt=0,K=T.length;tt<K;tt++){let rt=T[tt];if(rt.texture!==null&&rt.boundingBox.containsPoint(S))return rt}return null}function et(T,X,tt,K,rt){X.isScene!==!0&&(X=tn),mt.resetTextureUnits();let wt=X.fog,Tt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?X.environment:null,It=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:be.workingColorSpace,zt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$t=At.get(K.envMap||Tt,zt),Ut=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,xe=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qt=!!tt.morphAttributes.position,Ae=!!tt.morphAttributes.normal,Ze=!!tt.morphAttributes.color,Ue=ei;K.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ue=U.toneMapping);let r=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,h=r!==void 0?r.length:0,u=ht.get(K),m=E.state.lights;if(fe===!0&&(Me===!0||T!==Y)){let Et=T===Y&&K.id===j;Zt.setState(K,T,Et)}let M=!1;K.version===u.__version?(u.needsLights&&u.lightsStateVersion!==m.state.version||u.outputColorSpace!==It||rt.isBatchedMesh&&u.batching===!1||!rt.isBatchedMesh&&u.batching===!0||rt.isBatchedMesh&&u.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&u.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&u.instancing===!1||!rt.isInstancedMesh&&u.instancing===!0||rt.isSkinnedMesh&&u.skinning===!1||!rt.isSkinnedMesh&&u.skinning===!0||rt.isInstancedMesh&&u.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&u.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&u.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&u.instancingMorph===!1&&rt.morphTexture!==null||u.envMap!==$t||K.fog===!0&&u.fog!==wt||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==Zt.numPlanes||u.numIntersection!==Zt.numIntersection)||u.vertexAlphas!==Ut||u.vertexTangents!==xe||u.morphTargets!==qt||u.morphNormals!==Ae||u.morphColors!==Ze||u.toneMapping!==Ue||u.morphTargetsCount!==h||!!u.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(M=!0):(M=!0,u.__version=K.version);let I=u.currentProgram;M===!0&&(I=O(K,X,rt),k&&K.isNodeMaterial&&k.onUpdateProgram(K,I,u));let F=!1,q=!1,J=!1,at=I.getUniforms(),bt=u.uniforms;if(R.useProgram(I.program)&&(F=!0,q=!0,J=!0),K.id!==j&&(j=K.id,q=!0),u.needsLights){let Et=ct(E.state.lightProbeGridArray,rt);u.lightProbeGrid!==Et&&(u.lightProbeGrid=Et,q=!0)}if(F||Y!==T){R.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(st,"projectionMatrix",T.projectionMatrix),at.setValue(st,"viewMatrix",T.matrixWorldInverse);let jt=at.map.cameraPosition;jt!==void 0&&jt.setValue(st,Ee.setFromMatrixPosition(T.matrixWorld)),G.logarithmicDepthBuffer&&at.setValue(st,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&at.setValue(st,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,q=!0,J=!0)}if(u.needsLights&&(m.state.sunShadowMap.length>0&&at.setValue(st,"sunShadowMap",m.state.sunShadowMap,mt),m.state.directionalShadowMap.length>0&&at.setValue(st,"directionalShadowMap",m.state.directionalShadowMap,mt),m.state.spotShadowMap.length>0&&at.setValue(st,"spotShadowMap",m.state.spotShadowMap,mt),m.state.pointShadowMap.length>0&&at.setValue(st,"pointShadowMap",m.state.pointShadowMap,mt)),rt.isSkinnedMesh){at.setOptional(st,rt,"bindMatrix"),at.setOptional(st,rt,"bindMatrixInverse");let Et=rt.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),at.setValue(st,"boneTexture",Et.boneTexture,mt))}rt.isBatchedMesh&&(at.setOptional(st,rt,"batchingTexture"),at.setValue(st,"batchingTexture",rt._matricesTexture,mt),at.setOptional(st,rt,"batchingIdTexture"),at.setValue(st,"batchingIdTexture",rt._indirectTexture,mt),at.setOptional(st,rt,"batchingColorTexture"),rt._colorsTexture!==null&&at.setValue(st,"batchingColorTexture",rt._colorsTexture,mt));let xt=tt.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&it.update(rt,tt,I),(q||u.receiveShadow!==rt.receiveShadow)&&(u.receiveShadow=rt.receiveShadow,at.setValue(st,"receiveShadow",rt.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&X.environment!==null&&(bt.envMapIntensity.value=X.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=Rb()),q){if(at.setValue(st,"toneMappingExposure",U.toneMappingExposure),u.needsLights&&ft(bt,J),wt&&K.fog===!0&&Gt.refreshFogUniforms(bt,wt),Gt.refreshMaterialUniforms(bt,K,pt,dt,E.state.transmissionRenderTarget[T.id]),u.needsLights&&u.lightProbeGrid){let Et=u.lightProbeGrid;bt.probesSH.value=Et.texture,bt.probesMin.value.copy(Et.boundingBox.min),bt.probesMax.value.copy(Et.boundingBox.max),bt.probesResolution.value.copy(Et.resolution)}Tr.upload(st,H(u),bt,mt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Tr.upload(st,H(u),bt,mt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&at.setValue(st,"center",rt.center),at.setValue(st,"modelViewMatrix",rt.modelViewMatrix),at.setValue(st,"normalMatrix",rt.normalMatrix),at.setValue(st,"modelMatrix",rt.matrixWorld),K.uniformsGroups!==void 0){let Et=K.uniformsGroups;for(let jt=0,he=Et.length;jt<he;jt++){let ye=Et[jt];St.update(ye,I),St.bind(ye,I)}}return I}function ft(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Ht(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,X,tt){let K=ht.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ht.get(T.texture).__webglTexture=X,ht.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let tt=ht.get(T);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,tt=0){V=T,Z=X,Q=tt;let K=null,rt=!1,wt=!1;if(T){let It=ht.get(T);if(It.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(st.FRAMEBUFFER,It.__webglFramebuffer),ot.copy(T.viewport),yt.copy(T.scissor),vt=T.scissorTest,R.viewport(ot),R.scissor(yt),R.setScissorTest(vt),j=-1;return}else if(It.__webglFramebuffer===void 0)mt.setupRenderTarget(T);else if(It.__hasExternalTextures)mt.rebindTextures(T,ht.get(T.texture).__webglTexture,ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(It.__boundDepthTexture!==Ut){if(Ut!==null&&ht.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);let $t=ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[X])?K=$t[X][tt]:K=$t[X],rt=!0):T.samples>0&&mt.useMultisampledRTT(T)===!1?K=ht.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?K=$t[tt]:K=$t,ot.copy(T.viewport),yt.copy(T.scissor),vt=T.scissorTest}else ot.copy(Ot).multiplyScalar(pt).floor(),yt.copy(Kt).multiplyScalar(pt).floor(),vt=Oe;if(tt!==0&&(K=z),R.bindFramebuffer(st.FRAMEBUFFER,K)&&R.drawBuffers(T,K),R.viewport(ot),R.scissor(yt),R.setScissorTest(vt),rt){let It=ht.get(T.texture);st.framebufferTexture2D(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,tt)}else if(wt){let It=X;for(let zt=0;zt<T.textures.length;zt++){let $t=ht.get(T.textures[zt]);st.framebufferTextureLayer(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0+zt,$t.__webglTexture,tt,It)}}else if(T!==null&&tt!==0){let It=ht.get(T.texture);st.framebufferTexture2D(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_2D,It.__webglTexture,tt)}j=-1};function ge(T){let X=ht.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=G.textureFormatReadable(T.format),X.__typeReadable=G.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,tt,K,rt,wt,Tt,It=0){if(!(T&&T.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(zt=zt[Tt]),zt){R.bindFramebuffer(st.FRAMEBUFFER,zt);try{let $t=T.textures[It],Ut=$t.format,xe=$t.type;T.textures.length>1&&st.readBuffer(st.COLOR_ATTACHMENT0+It);let qt=ge($t);if(qt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-K&&tt>=0&&tt<=T.height-rt&&st.readPixels(X,tt,K,rt,Pt.convert(Ut),Pt.convert(xe),wt)}finally{let $t=V!==null?ht.get(V).__webglFramebuffer:null;R.bindFramebuffer(st.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(T,X,tt,K,rt,wt,Tt,It=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(zt=zt[Tt]),zt)if(X>=0&&X<=T.width-K&&tt>=0&&tt<=T.height-rt){R.bindFramebuffer(st.FRAMEBUFFER,zt);let $t=T.textures[It],Ut=$t.format,xe=$t.type;T.textures.length>1&&st.readBuffer(st.COLOR_ATTACHMENT0+It);let qt=ge($t);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=st.createBuffer();st.bindBuffer(st.PIXEL_PACK_BUFFER,Ae),st.bufferData(st.PIXEL_PACK_BUFFER,wt.byteLength,st.STREAM_READ),st.readPixels(X,tt,K,rt,Pt.convert(Ut),Pt.convert(xe),0),st.bindBuffer(st.PIXEL_PACK_BUFFER,null);let Ze=V!==null?ht.get(V).__webglFramebuffer:null;R.bindFramebuffer(st.FRAMEBUFFER,Ze);let Ue=st.fenceSync(st.SYNC_GPU_COMMANDS_COMPLETE,0);return st.flush(),await ip(st,Ue,4),st.bindBuffer(st.PIXEL_PACK_BUFFER,Ae),st.getBufferSubData(st.PIXEL_PACK_BUFFER,0,wt),st.bindBuffer(st.PIXEL_PACK_BUFFER,null),st.deleteBuffer(Ae),st.deleteSync(Ue),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,tt=0){let K=Math.pow(2,-tt),rt=Math.floor(T.image.width*K),wt=Math.floor(T.image.height*K),Tt=X!==null?X.x:0,It=X!==null?X.y:0;mt.setTexture2D(T,0),st.copyTexSubImage2D(st.TEXTURE_2D,tt,0,0,Tt,It,rt,wt),R.unbindTexture()},this.copyTextureToTexture=function(T,X,tt=null,K=null,rt=0,wt=0){let Tt,It,zt,$t,Ut,xe,qt,Ae,Ze,Ue=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(tt!==null)Tt=tt.max.x-tt.min.x,It=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,$t=tt.min.x,Ut=tt.min.y,xe=tt.isBox3?tt.min.z:0;else{let bt=Math.pow(2,-rt);Tt=Math.floor(Ue.width*bt),It=Math.floor(Ue.height*bt),T.isDataArrayTexture?zt=Ue.depth:T.isData3DTexture?zt=Math.floor(Ue.depth*bt):zt=1,$t=0,Ut=0,xe=0}K!==null?(qt=K.x,Ae=K.y,Ze=K.z):(qt=0,Ae=0,Ze=0);let r=Pt.convert(X.format),h=Pt.convert(X.type),u;X.isData3DTexture?(mt.setTexture3D(X,0),u=st.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(mt.setTexture2DArray(X,0),u=st.TEXTURE_2D_ARRAY):(mt.setTexture2D(X,0),u=st.TEXTURE_2D),R.activeTexture(st.TEXTURE0),R.pixelStorei(st.UNPACK_FLIP_Y_WEBGL,X.flipY),R.pixelStorei(st.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),R.pixelStorei(st.UNPACK_ALIGNMENT,X.unpackAlignment);let m=R.getParameter(st.UNPACK_ROW_LENGTH),M=R.getParameter(st.UNPACK_IMAGE_HEIGHT),I=R.getParameter(st.UNPACK_SKIP_PIXELS),F=R.getParameter(st.UNPACK_SKIP_ROWS),q=R.getParameter(st.UNPACK_SKIP_IMAGES);R.pixelStorei(st.UNPACK_ROW_LENGTH,Ue.width),R.pixelStorei(st.UNPACK_IMAGE_HEIGHT,Ue.height),R.pixelStorei(st.UNPACK_SKIP_PIXELS,$t),R.pixelStorei(st.UNPACK_SKIP_ROWS,Ut),R.pixelStorei(st.UNPACK_SKIP_IMAGES,xe);let J=T.isDataArrayTexture||T.isData3DTexture,at=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let bt=ht.get(T),xt=ht.get(X),Et=ht.get(bt.__renderTarget),jt=ht.get(xt.__renderTarget);R.bindFramebuffer(st.READ_FRAMEBUFFER,Et.__webglFramebuffer),R.bindFramebuffer(st.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let he=0;he<zt;he++)J&&(st.framebufferTextureLayer(st.READ_FRAMEBUFFER,st.COLOR_ATTACHMENT0,ht.get(T).__webglTexture,rt,xe+he),st.framebufferTextureLayer(st.DRAW_FRAMEBUFFER,st.COLOR_ATTACHMENT0,ht.get(X).__webglTexture,wt,Ze+he)),st.blitFramebuffer($t,Ut,Tt,It,qt,Ae,Tt,It,st.DEPTH_BUFFER_BIT,st.NEAREST);R.bindFramebuffer(st.READ_FRAMEBUFFER,null),R.bindFramebuffer(st.DRAW_FRAMEBUFFER,null)}else if(rt!==0||T.isRenderTargetTexture||ht.has(T)){let bt=ht.get(T),xt=ht.get(X);R.bindFramebuffer(st.READ_FRAMEBUFFER,B),R.bindFramebuffer(st.DRAW_FRAMEBUFFER,W);for(let Et=0;Et<zt;Et++)J?st.framebufferTextureLayer(st.READ_FRAMEBUFFER,st.COLOR_ATTACHMENT0,bt.__webglTexture,rt,xe+Et):st.framebufferTexture2D(st.READ_FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_2D,bt.__webglTexture,rt),at?st.framebufferTextureLayer(st.DRAW_FRAMEBUFFER,st.COLOR_ATTACHMENT0,xt.__webglTexture,wt,Ze+Et):st.framebufferTexture2D(st.DRAW_FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_2D,xt.__webglTexture,wt),rt!==0?st.blitFramebuffer($t,Ut,Tt,It,qt,Ae,Tt,It,st.COLOR_BUFFER_BIT,st.NEAREST):at?st.copyTexSubImage3D(u,wt,qt,Ae,Ze+Et,$t,Ut,Tt,It):st.copyTexSubImage2D(u,wt,qt,Ae,$t,Ut,Tt,It);R.bindFramebuffer(st.READ_FRAMEBUFFER,null),R.bindFramebuffer(st.DRAW_FRAMEBUFFER,null)}else at?T.isDataTexture||T.isData3DTexture?st.texSubImage3D(u,wt,qt,Ae,Ze,Tt,It,zt,r,h,Ue.data):X.isCompressedArrayTexture?st.compressedTexSubImage3D(u,wt,qt,Ae,Ze,Tt,It,zt,r,Ue.data):st.texSubImage3D(u,wt,qt,Ae,Ze,Tt,It,zt,r,h,Ue):T.isDataTexture?st.texSubImage2D(st.TEXTURE_2D,wt,qt,Ae,Tt,It,r,h,Ue.data):T.isCompressedTexture?st.compressedTexSubImage2D(st.TEXTURE_2D,wt,qt,Ae,Ue.width,Ue.height,r,Ue.data):st.texSubImage2D(st.TEXTURE_2D,wt,qt,Ae,Tt,It,r,h,Ue);R.pixelStorei(st.UNPACK_ROW_LENGTH,m),R.pixelStorei(st.UNPACK_IMAGE_HEIGHT,M),R.pixelStorei(st.UNPACK_SKIP_PIXELS,I),R.pixelStorei(st.UNPACK_SKIP_ROWS,F),R.pixelStorei(st.UNPACK_SKIP_IMAGES,q),wt===0&&X.generateMipmaps&&st.generateMipmap(u),R.unbindTexture()},this.initRenderTarget=function(T){ht.get(T).__webglFramebuffer===void 0&&mt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?mt.setTextureCube(T,0):T.isData3DTexture?mt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?mt.setTexture2DArray(T,0):mt.setTexture2D(T,0),R.unbindTexture()},this.resetState=function(){Z=0,Q=0,V=null,R.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}});function Ps(n,t){let e=0;for(let i of t)_i(n,i)&&(e+=Je(i)>0?1:-1);return e>0}function Au(n){let t=Cu(n);return Nb(t)}function Cu(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?on(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],o=new Map;for(let p of t){let x=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?an(p.loops,ae(p.loops,-p.tool.diameter)):p.loops:null;if(!x?.length)continue;let y=Math.max(0,p.zBottom);o.set(y,[...o.get(y)||[],...x])}let c=[...o.keys()].sort((p,x)=>p-x),l=[],a=[];for(let p of c){let x=on(o.get(p)),y=$e(zs(an(x,a),s),.01);p>0&&y.length&&l.push({z:p,region:y}),a=on([...a,...x])}let f=on(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?on([...o.values()].flat().filter(p=>Ps(p[0],f))):[],g=$e(on([...an(s,a),...an(f,d)]),.01);return l.push({z:e,region:g}),l}function Hp(n){let t=[];for(let e of n.ops){if(e.enabled===!1)continue;let i=e.tool.diameter;e.kind==="cutout"?t.push(...an(ae(e.region,i),e.region)):e.kind==="inside"?t.push(...an(e.loops,ae(e.loops,-i))):e.kind==="pocket"&&t.push(...e.region)}return on(t)}function Nb(n){let t=o=>{for(let c of n)if(Ps(o,c.region))return c.z;return 0},e=[],i=[],s=(o,c,l)=>(e.push(o,c,l),e.length/3-1);for(let o of n)for(let[c,...l]of zn(o.region)){let a=y=>y.map(([b,v])=>new Jt(b,v)),f=a(c),d=l.map(a),g=Fo.triangulateShape(f,d),p=[...f,...d.flat()],x=e.length/3;for(let y of p)e.push(y.x,y.y,o.z);for(let y of g)i.push(x+y[0],x+y[1],x+y[2]);for(let y of[c,...l])for(let b=0;b<y.length;b++){let v=y[b],_=y[(b+1)%y.length],A=_[0]-v[0],P=_[1]-v[1],S=Math.hypot(A,P);if(S<1e-9)continue;let L=(v[0]+_[0])/2,E=(v[1]+_[1])/2,C=P/S*.05,w=-A/S*.05,D=Ps([L+C,E+w],o.region)?[L-C,E-w]:[L+C,E+w],U=t(D);if(U>=o.z-1e-6)continue;let N=s(v[0],v[1],o.z),k=s(_[0],_[1],o.z),z=s(_[0],_[1],U),B=s(v[0],v[1],U);i.push(N,k,z,N,z,B)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var Pu=ce(()=>{ra();io()});function Wn(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,o)=>n-(o+1)*(n-t)/i)}function Is(n,t,e,i,s,o,c){let l=[...t.breaks(e,i),i];if(c)for(let f of c.edges(e,i))l.push(f);l.sort((f,d)=>f-d);let a=e;for(let f of l){if(f-a<1e-9)continue;let d=(a+f)/2,g=c&&c.inside(d)?c.top:-1/0,[p,x]=t.at(a),y=Math.max(s(a),g),b=n.at;b&&(Math.abs(b.z-y)>1e-6||Math.abs(b.x-p)>1e-6||Math.abs(b.y-x)>1e-6)&&n.feed(p,x,y,o);let[v,_]=t.at(f);n.feed(v,_,Math.max(s(f),g),o),a=f}}function Ub(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,o=n.p;for(let c=0;c<o.length;c++){let[l,a]=o[c],[f,d]=o[(c+1)%o.length],g=l*d-f*a;e+=g,i+=(l+f)*g,s+=(a+d)*g}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[c,l]of o)if(Math.hypot(c-i,l-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Bb(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Ub(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function wc(n,t,e,i,s,o,c){let l=Math.tan(o.rampAngle*Math.PI/180),a=t.length<1?l:Bb(t,o),f=a>l*1.001,d=Math.max(0,(i-s)/a);if(t.length<1||d<1e-6||a>1){let[x,y]=t.at(e),b=f?Wn(i,s,o.stepdown):[s];for(let v of b)n.feed(x,y,c&&c.inside(e)?Math.max(v,c.top):v,f?Math.min(o.plunge,o.feed):o.plunge),Is(n,t,e,e+t.length,()=>v,o.feed,c);return e}let g=f?Math.max(1,Math.min(o.feed,Math.round(o.plunge*Math.sqrt(1+a*a)/a))):Math.min(o.feed,o.plunge*2),p=e+d;return Is(n,t,e,p,x=>i-(x-e)/d*(i-s),g,c),Is(n,t,p,p+t.length,()=>s,o.feed,c),p}function kb(n,t,e,i){let s=[];for(let o=t,c=0;c<500;o+=e,c++){let l=Xp(n,o,i);if(!l.length)break;s.push(l)}return s}function zb(n){let t=n.map((s,o)=>s.map(c=>({loop:c,depth:o,kids:[]})));for(let s=1;s<t.length;s++)for(let o of t[s])(t[s-1].find(l=>_i(o.loop[0],l.loop)&&Math.sign(Je(l.loop))===Math.sign(Je(o.loop)))||t[s-1].find(l=>_i(o.loop[0],l.loop))||t[0][0]).kids.push(o);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let o of s.kids)i(o);e[e.length-1].push(s.loop)};for(let s of t[0]||[])Je(s.loop)>0&&i(s);for(let s of t[0]||[])Je(s.loop)<=0&&!t[0].some(o=>o.kids.includes(s))&&i(s);return e}function Pr(n,t){let e=0;for(let i of t)_i(n,i)&&(e+=Je(i)>0?1:-1);return e>0}function Vb(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let o=s/i;if(!Pr([n[0]+(t[0]-n[0])*o,n[1]+(t[1]-n[1])*o],e))return!1}return!0}function oa(n,t,e,i,s,o,c,l=null,a=null){let f=Math.min(i.stepover,e*.95),d=kb(t,e+c,f,Wp(c));if(!d.length)return;let g=ae(t,-(e+c)+.01),p=zb(d),x=s;for(let y of Wn(s,o,i.stepdown)){for(let b of p){let v=new Bn(b[0]),[_,A]=v.at(0);n.goTo(_,A,Math.max(x,a?a(_,A):x)),n.feed(_,A,x,i.plunge);let P=wc(n,v,0,x,y,i);for(let S=1;S<b.length;S++){let L=v.at(P),E=new Bn(b[S]),C=E.nearest(L);if(!Vb(L,E.at(C),g)){[_,A]=E.at(C);let w=n.travel?Math.max(x+1,Math.min(l??1/0,n.travel({x:L[0],y:L[1]},{x:_,y:A}))):l??s+1;n.rapid(L[0],L[1],w),n.rapid(_,A,w);let D=Math.max(x,a?a(_,A):x)+1;w>D&&n.rapid(_,A,D),n.feed(_,A,y,i.plunge)}Is(n,E,C,C+E.length,()=>y,i.feed),v=E,P=C}}x=y}n.retract()}function Hb(n,t,e){let i=(a,f)=>ae(In(a,.005),f),s=t+e,o=zs(i(ae(n,-s),s),i(Xp(n,s,Wp(e)),s)),c=e/2+.05,l=ae($e(ae(an(i(ae(n,-t),t),o),-c),.001),c);return l.length?zn($e(zs(n,ae(l,2*t+.5)),.001)):[]}function Yp(n,t,e,i,s,o,c){let l=In($e(ae(t,-e),.001),.005);for(let a of l){let f=new Bn(a),[d,g]=f.at(0);n.goTo(d,g,s);for(let p of Wn(s,o,c))n.feed(d,g,p,i.plunge),Is(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function Gb(n,t,e,i,s,o,c,l){let a=e?ae(e,-(i-.05)):null,f=e?ae(e,-(i+.05)):null,d=g=>!e||Pr(g,a)&&!Pr(g,f);for(let g of In($e(ae(t,-(i+.02)),.001),.005)){let p=new Bn(g),x=Math.max(8,Math.ceil(p.length/.5)),y=Array.from({length:x},(_,A)=>d(p.at(A/x*p.length)));if(!y.some(Boolean))continue;let b=y.every(Boolean),v=b?0:y.indexOf(!1);for(let _=0;_<x;_++){let A=(v+_)%x;if(!y[A]||!b&&y[(A-1+x)%x])continue;let P=A;for(;P-A<x-1&&y[(P+1)%x];)P++;let S=A/x*p.length,L=b?S+p.length:(P+1)/x*p.length,[E,C]=p.at(S);if(n.goTo(E,C,Math.max(o,l(E,C))),n.feed(E,C,c,s.plunge),Is(n,p,S,L,()=>c,s.feed*.9),n.retract(),b)break}}}function Xb(n,t,e){for(let i of t)for(let s of Cr(i.loops.map(o=>[o]),n.at).map(o=>o[0])){let o=new Bn(s.slice().reverse()),c=Math.max(8,Math.ceil(o.length/.25)),l=Array.from({length:c},(d,g)=>{let p=o.at(g/c*o.length);return!Pr(p,i.bad)&&(!i.keep||Pr(p,i.keep))});if(!l.some(Boolean))continue;let a=l.every(Boolean),f=a?0:l.indexOf(!1);for(let d=0;d<c;d++){let g=(f+d)%c;if(!l[g]||!a&&l[(g-1+c)%c])continue;let p=g;for(;p-g<c-1&&l[(p+1)%c];)p++;let x=g/c*o.length,y=a?x+o.length:p/c*o.length;if(!a&&y-x<.5)continue;let[b,v]=o.at(x);for(let _ of Wn(i.z,i.z-i.depth,e.stepdown))a?(!n.at||Math.hypot(n.at.x-b,n.at.y-v)>1e-6)&&n.goTo(b,v,i.z):n.goTo(b,v,i.z),n.feed(b,v,_,e.plunge),Is(n,o,x,y,()=>_,e.feed),a||n.retract();if(n.retract(),a)break}}}function Wb(n,t,e,i,s,o,c){let l=$e(an(t,ae(ae(t,-i),i)),.01);if(!l.length)return;let a=ae(l,e+.5);for(let f of In($e(ae(t,-e),.001),.005)){let d=new Bn(f),g=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:g},(y,b)=>a.some(v=>_i(d.at(b/g*d.length),v)));if(p.every(Boolean)){Yp(n,t,e,s,o,c,s.stepdown);return}let x=p.indexOf(!1);for(let y=0;y<g;y++){let b=(x+y)%g;if(!p[b]||p[(b-1+g)%g])continue;let v=b;for(;p[(v+1)%g]&&v-b<g;)v++;let _=b/g*d.length,A=(v+1)/g*d.length,[P,S]=d.at(_);n.goTo(P,S,o);let L=!0;for(let E of Wn(o,c,s.stepdown)){let C=[...d.breaks(_,A),A],w=L?C:[...C.slice(0,-1).reverse(),_],[D,U]=d.at(L?_:A);n.feed(D,U,E,s.plunge);for(let N of w){let[k,z]=d.at(N);n.feed(k,z,E,s.feed)}L=!L}n.retract()}}}function Yb(n,t,e,i,s,o){let c=Math.min(i.stepover,e*1.6),l=t.minX-e-2,a=t.maxX+e+2;for(let f of Wn(s,o,i.stepdown)){let d=t.minY+e*.6;n.goTo(l,d,s),n.feed(l,d,f,i.plunge);let g=1;for(;n.feed(g>0?a:l,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+c,t.maxY-e*.6),n.feed(g>0?a:l,d,f,i.feed),g=-g}n.retract()}function $b(n,t,e,i){let s=t.thread,o=t.tool.cut??t.tool.diameter,c=Math.max(0,(s.major-o)/2),l=s.pitch,a=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let g=n.at||d[0],p=0;d.forEach((y,b)=>{Math.hypot(y.x-g.x,y.y-g.y)<Math.hypot(d[p].x-g.x,d[p].y-g.y)&&(p=b)});let[x]=d.splice(p,1);n.goTo(x.x,x.y,t.zTop);for(let y of Gp[i]||Gp.balanced){let b=c*y;n.feed(x.x,x.y,t.zTop,e.plunge),n.feed(x.x,x.y,s.zLow,e.plunge);let v=s.zLow;for(let C=1;C<=f/2;C++){let w=Math.PI+Math.PI*C/(f/2);v=s.zLow+l/4*(C/(f/2)),n.feed(x.x+b/2+b/2*Math.cos(w),x.y+a*(b/2)*Math.sin(w),v,e.feed)}let _=(s.zHigh-v)/l,A=Math.max(1,Math.ceil(_*f)),P=0;for(let C=1;C<=A;C++)P=2*Math.PI*_*C/A,n.feed(x.x+b*Math.cos(P),x.y+a*b*Math.sin(P),v+l*P/(2*Math.PI),e.feed);let S=v+l*_,L=x.x+b/2*Math.cos(P),E=x.y+a*(b/2)*Math.sin(P);for(let C=1;C<=f/2;C++){let w=P+Math.PI*C/(f/2);n.feed(L+b/2*Math.cos(w),E+a*(b/2)*Math.sin(w),Math.min(t.zTop,S+l/4*(C/(f/2))),e.feed)}}n.feed(x.x,x.y,t.zTop,e.feed),n.retract()}}function qb(n,t,e,i,s,o){let c=t.slice();for(;c.length;){let l=n.at||c[0],a=0;c.forEach((x,y)=>{Math.hypot(x.x-l.x,x.y-l.y)<Math.hypot(c[a].x-l.x,c[a].y-l.y)&&(a=y)});let[f]=c.splice(a,1),d=Math.max(0,f.d/2-e),g=Math.max(1,Math.ceil((s-o)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let x=1;x<=(g+1)*p;x++){let y=2*Math.PI*x/p,b=Math.max(o,s-(s-o)*x/(g*p));n.feed(f.x+d*Math.cos(y),f.y+d*Math.sin(y),b,i.feed)}n.feed(f.x,f.y,o,i.feed),n.retract()}}function Zb(n,t,e,i,s,o){let c=Math.max(.5,o*1.5);for(let l of t){n.goTo(l.x,l.y,i);let a=i;for(;a>s+1e-6;){let f=Math.max(s,a-c);a<i&&n.rapid(l.x,l.y,a+.5),n.feed(l.x,l.y,f,e.plunge),n.rapid(l.x,l.y,i+1),a=f}n.retract()}}function $p(n,t,e,i,s=null){let o=Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!o)return null;let c=t.tabs.length??li(t.material).length,l=2*e+c,a=Array.from({length:o},(d,g)=>{let p=s?s[g]:(g+.5)/o*n;return[p-l/2,p+l/2]}),f=n;return{top:i+(t.tabs.height??li(t.material).height),inside:d=>{let g=(d%f+f)%f;return a.some(([p,x])=>g>p&&g<x)},edges:(d,g)=>{let p=[];for(let x=Math.floor(d/f);x*f<=g;x++)for(let[y,b]of a)for(let v of[y,b]){let _=x*f+v;_>d&&_<g&&p.push(_)}return p}}}function qp(n,t,e){if(!e.tabs.enabled)return[];let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of zn(n).map(c=>c[0]))for(let c of In($e(ae([o],t),.001),.005).filter(l=>Je(l)>0)){let l=new Bn(c.slice().reverse());for(let a=0;a<i;a++)s.push(l.at((a+.5)/i*l.length))}return s}function Zp(n,t){let e=[];for(let i of n){let s=new Bn(i);for(let o=0;o<t;o++)e.push(s.at((o+.5)/t*s.length))}return e}function Jp(n,t,e,i){if(!t||!t.length)return null;let s=t.map(o=>n.project(o)).filter(o=>o.dist<=i).map(o=>o.at).sort((o,c)=>o-c);return s.length===e?s:null}function Jb(n,t,e,i,s,o,c,l){let a=[{off:e+l,fd:i}];l>0&&a.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let f=Math.max(0,Math.round(c.tabs.count));for(let d of a)for(let g of zn(t).map(p=>p[0])){let p=In($e(ae([g],d.off),.001),.005).filter(y=>Je(y)>0),x=l>0&&!d.finish&&c.tabs.enabled&&f?Zp(In($e(ae([g],e),.001),.005).filter(y=>Je(y)>0).map(y=>y.slice().reverse()),f):null;for(let y of p){let b=new Bn(y.slice().reverse()),v=$p(b.length,c,e,0,Jp(b,x,f,l+.05)),[_,A]=b.at(0);n.goTo(_,A,s),n.feed(_,A,s,i.plunge);let P=0,S=s,L=d.finish?Wn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Wn(s,o,i.stepdown);for(let E of L)P=wc(n,b,P,S,E,d.fd,v),S=E;n.retract()}}}function jb(n,t,e,i,s,o,c,l,a){let f={...c,tabs:{...c.tabs,enabled:!!a}},d=[{off:e+l,fd:i}];l>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let g=new Set,p=Math.max(0,Math.round(f.tabs.count));for(let x of d)for(let y of Cr(t.map(b=>[Je(b)<0?b.slice().reverse():b]),n.at).map(b=>b[0])){let b=In($e(ae([y],-x.off),.001),.005).filter(_=>Je(_)>0);!x.finish&&b.length&&g.add(y);let v=l>0&&!x.finish&&f.tabs.enabled&&p?Zp(In($e(ae([y],-e),.001),.005).filter(_=>Je(_)>0),p):null;for(let _ of b){let A=new Bn(_),P=$p(A.length,f,e,0,Jp(A,v,p,l+.05)),[S,L]=A.at(0);n.goTo(S,L,s),n.feed(S,L,s,i.plunge);let E=0,C=s,w=x.finish&&g.has(y)?Wn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Wn(s,o,i.stepdown);for(let D of w)E=wc(n,A,E,C,D,x.fd,P),C=D;n.retract()}}}function Kb(n,t,e,i,s){let o=t.slice();for(;o.length;){let c=n.at||{x:o[0].pts[0][0],y:o[0].pts[0][1]},l=0,a=!1,f=1/0;o.forEach((p,x)=>{let y=p.pts[0],b=p.pts[p.pts.length-1],v=Math.hypot(y[0]-c.x,y[1]-c.y),_=p.closed?1/0:Math.hypot(b[0]-c.x,b[1]-c.y);Math.min(v,_)<f&&(f=Math.min(v,_),l=x,a=_<v)});let[d]=o.splice(l,1),g=a?d.pts.slice().reverse():d.pts;if(d.closed){let p=new Bn(g[0][0]===g.at(-1)[0]&&g[0][1]===g.at(-1)[1]?g.slice(0,-1):g),[x,y]=p.at(0);n.goTo(x,y,i),n.feed(x,y,i,e.plunge);let b=0,v=i;for(let _ of Wn(i,s,e.stepdown))b=wc(n,p,b,v,_,e),v=_}else{let p=g;n.goTo(p[0][0],p[0][1],i);for(let x of Wn(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],x,e.plunge);for(let[y,b]of p.slice(1))n.feed(y,b,x,e.feed);p=p.slice().reverse()}}n.retract()}}function Qb(n,t,e){let i=t.diameter/2,s=n.cell,o=t.kind==="ball",c=s*Math.SQRT1_2,l=Math.ceil((i+c)/s),a=S=>o?i-Math.sqrt(Math.max(0,i*i-S*S)):0,f=[];for(let S=-l;S<=l;S++)for(let L=-l;L<=l;L++){let E=Math.max(0,Math.hypot(L,S)*s-c);E<=i+1e-9&&f.push(L,S,a(E))}let{nx:d,ny:g,h:p,x0:x,y0:y}=n,b={r:i,c:s,n:l,zFloor:e,x:S=>x+S*s,y:S=>y+S*s};b.drop=(S,L)=>{let E=-1/0;for(let C=0;C<f.length;C+=3){let w=S+f[C],D=L+f[C+1];if(w<0||D<0||w>=d||D>=g)continue;let U=p[D*d+w]-f[C+2];U>E&&(E=U)}return E===-1/0?null:Math.max(E,e)},b.dropAt=(S,L)=>{let E=(S-x)/s,C=(L-y)/s,w=(i+c)/s,D=-1/0;for(let U=Math.max(0,Math.ceil(C-w));U<=Math.min(g-1,Math.floor(C+w));U++)for(let N=Math.max(0,Math.ceil(E-w));N<=Math.min(d-1,Math.floor(E+w));N++){let k=Math.max(0,Math.hypot(N-E,U-C)*s-c);if(k>i)continue;let z=p[U*d+N]-a(k);z>D&&(D=z)}return D===-1/0?null:Math.max(D,e)},b.underAt=(S,L)=>{let E=(S-x)/s,C=(L-y)/s,w=(i+c)/s,D=e;for(let U=Math.max(0,Math.ceil(C-w));U<=Math.min(g-1,Math.floor(C+w));U++)for(let N=Math.max(0,Math.ceil(E-w));N<=Math.min(d-1,Math.floor(E+w));N++)p[U*d+N]>D&&(D=p[U*d+N]);return D};let v=1/0,_=-1,A=1/0,P=-1;for(let S=0;S<g;S++)for(let L=0;L<d;L++)p[S*d+L]!==-1/0&&(L<v&&(v=L),L>_&&(_=L),S<A&&(A=S),S>P&&(P=S));return b.box=_<0?null:{i0:Math.max(0,v-l),i1:Math.min(d-1,_+l),j0:Math.max(0,A-l),j1:Math.min(g-1,P+l)},b}function jp(n,t,e,i,s,o){let c=e[0],l=n.at;if(l&&!l.r&&Math.hypot(c.x-l.x,c.y-l.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(c.x-l.x,c.y-l.y)/(t.c/2))),d=Math.max(l.z,c.z),g=!1;for(let p=1;p<f;p++){let x=p/f,y=t.dropAt(l.x+(c.x-l.x)*x,l.y+(c.y-l.y)*x)??t.zFloor;y>l.z+(c.z-l.z)*x+.001&&(g=!0,d=Math.max(d,y))}g&&(n.feed(l.x,l.y,d+.5,i.feed),n.feed(c.x,c.y,d+.5,i.feed)),n.feed(c.x,c.y,c.z,i.plunge)}else n.goTo(c.x,c.y,t.underAt(c.x,c.y)+o),n.feed(c.x,c.y,c.z,i.plunge);let a=c;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,a.z-f.z>tM*Math.hypot(f.x-a.x,f.y-a.y)?i.plunge:i.feed),a=f}function nM(n,t,e,i,s,o,c,l=!0){let a=Qb(t,e,o);if(!a.box)return;let{r:f,c:d}=a,{i0:g,i1:p,j0:x,j1:y}=a.box,b=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,v=Math.max(1,Math.floor(Math.min(b,f)/d+1e-9)),_=3*v*d+1e-6,A=[];for(let P=x;P<=y;P+=v)A.push(P);A[A.length-1]!==y&&A.push(y),A.forEach((P,S)=>{let L=[],E=[];for(let C=g;C<=p;C++){let w=a.drop(C,P);if(w===null){E.length&&L.push(E),E=[];continue}E.push({x:a.x(C),y:a.y(P),z:w})}E.length&&L.push(E),S%2&&(L.reverse(),L.forEach(C=>C.reverse()));for(let C of L)jp(n,a,Kp(C,.005),i,_,c)}),l&&iM(n,a,i,Math.min(b,f),_,c),n.retract()}function iM(n,t,e,i,s,o){let{i0:l,i1:a,j0:f,j1:d}=t.box,g=Math.floor((a-l)/2)+1,p=Math.floor((d-f)/2)+1,x=new Float32Array(g*p),y=-1/0;for(let S=0;S<p;S++)for(let L=0;L<g;L++){let E=t.drop(l+L*2,f+S*2);x[S*g+L]=E===null?NaN:E,E!==null&&E>y&&(y=E)}let b=2*t.c,v=eM*b,_=S=>t.x(l+S*2),A=S=>t.y(f+S*2),P=new Uint8Array(g*p);for(let S=0;S+1<p;S++)for(let L=0;L+1<g;L++){let E=x[S*g+L],C=x[S*g+L+1],w=x[(S+1)*g+L],D=x[(S+1)*g+L+1];[E,C,w,D].some(Number.isNaN)||(Math.abs(E-C)>v||Math.abs(w-D)>v||Math.abs(E-w)>v||Math.abs(C-D)>v)&&(P[S*g+L]=1)}for(let S=y-i/2;S>t.zFloor+.05;S-=i){let L=new Map,E=[],C=(N,k,z)=>{let B=z?`h${N},${k}`:`v${N},${k}`;if(!L.has(B)){let W=x[k*g+N],Z=z?x[k*g+N+1]:x[(k+1)*g+N],Q=(S-W)/(Z-W);L.set(B,{key:B,x:z?_(N)+Q*b:_(N),y:z?A(k):A(k)+Q*b,segs:[]})}return L.get(B)};for(let N=0;N+1<p;N++)for(let k=0;k+1<g;k++){if(!P[N*g+k])continue;let z=x[N*g+k]>S,B=x[N*g+k+1]>S,W=x[(N+1)*g+k]>S,Z=x[(N+1)*g+k+1]>S,Q=[];z!==B&&Q.push(C(k,N,!0)),B!==Z&&Q.push(C(k+1,N,!1)),W!==Z&&Q.push(C(k,N+1,!0)),z!==W&&Q.push(C(k,N,!1));for(let V=0;V+1<Q.length;V+=2){let j=[Q[V],Q[V+1]];E.push(j),j[0].segs.push(j),j[1].segs.push(j)}}let w=new Set,D=[];for(let N of E){if(w.has(N))continue;w.add(N);let k=[N[0],N[1]];for(let z of[!1,!0])for(;;){let B=z?k[0]:k[k.length-1],W=B.segs.find(Q=>!w.has(Q));if(!W)break;w.add(W);let Z=W[0]===B?W[1]:W[0];z?k.unshift(Z):k.push(Z)}k.length>=3&&D.push(k)}let U=n.at;for(;D.length;){let N=0,k=1/0,z=!1;D.forEach((Z,Q)=>{for(let[V,j]of[[Z[0],!1],[Z[Z.length-1],!0]]){let Y=U?Math.hypot(V.x-U.x,V.y-U.y):0;Y<k&&(k=Y,N=Q,z=j)}});let[B]=D.splice(N,1);z&&B.reverse();let W=B.map(Z=>({x:Z.x,y:Z.y,z:Math.max(S,t.dropAt(Z.x,Z.y)??S)}));jp(n,t,Kp(W,.005),e,s,o),U=n.at}}}function Kp(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,o]=i.pop(),c=n[s],l=n[o],a=l.x-c.x,f=l.y-c.y,d=l.z-c.z,g=a*a+f*f+d*d,p=-1,x=t;for(let y=s+1;y<o;y++){let b=n[y],v=g>0?((b.x-c.x)*a+(b.y-c.y)*f+(b.z-c.z)*d)/g:0,_=Math.hypot(c.x+a*v-b.x,c.y+f*v-b.y,c.z+d*v-b.z);_>x&&(x=_,p=y)}p>=0&&(e[p]=1,i.push([s,p],[p,o]))}return n.filter((s,o)=>e[o])}function sM(n){let t=[],e=[];n.forEach((i,s)=>{let o=[];for(let c of zn(i.region)){let l=no([c[0]]),a=[...new Set(t.filter(d=>d.b.minX<l.maxX&&l.minX<d.b.maxX&&d.b.minY<l.maxY&&l.minY<d.b.maxY&&eo(zs(d.last,c))>0).map(d=>d.spot))],f=a[0]||{parts:[]};a.length||e.push(f);for(let d of a.slice(1)){f.parts.push(...d.parts),e=e.filter(g=>g!==d);for(let g of[...t,...o])g.spot===d&&(g.spot=f)}f.parts.push({k:s,area:c}),o.push({k:s,b:l,last:c,spot:f})}t.length=0,t.push(...o)});for(let i of e)i.parts.sort((s,o)=>s.k-o.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function Cr(n,t){let e=c=>{let l=no([c[0]]);return[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]},i=n.map(c=>({a:c,m:e(c)})),s=[],o=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let c=0;for(let a=1;a<i.length;a++)Math.hypot(i[a].m[0]-o[0],i[a].m[1]-o[1])<Math.hypot(i[c].m[0]-o[0],i[c].m[1]-o[1])&&(c=a);let[l]=i.splice(c,1);s.push(l.a),o=l.m}return s}function rM(n,t,e,i,s,o){let c=[...new Set(n.map(a=>a.z))].sort((a,f)=>f-a),l=o;for(let a of c){if(a<t-1e-6||!Pr([i,s],oM(n,a,e)))break;l=a}return Math.max(l,t)}function oM(n,t,e){let i=n.filter(l=>Math.abs(l.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,o=n.inner.get(s);if(o&&o.n===i.length)return o.loops;let c=ae(on(i.flatMap(l=>l.area)),-e-Fb);return n.inner.set(s,{n:i.length,loops:c}),c}function Qp(n){let t=n.stock.top+Db,e=[],i=null,s=(Vn[n.job.finish]||Vn.balanced).allowance,c=n.ops.some(l=>l.kind==="face"&&l.enabled)?n.analysis.top:n.stock.top;for(let l of n.ops){let a=new Iu(t),f=l.kind!=="face"&&l.zTop>=n.analysis.top-1e-6?Math.max(l.zTop,c):l.zTop,d=l.tool.diameter/2,g={...l.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!l.tool.cut},p=Math.min(l.tool.fluteLength||1/0,3*l.tool.diameter);switch(l.kind){case"face":Yb(a,n.stock,d,g,f,l.zBottom);break;case"hole":if(l.bore){qb(a,l.centers,d,g,f,l.zBottom);break}case"pocket":case"step":for(let x of Cr(zn(l.region),a.at)){if(oa(a,x,d,g,f,l.zBottom,s),s>0)for(let y of Hb(x,d,s))oa(a,y,d,g,f,l.zBottom,0);s>0&&Yp(a,x,d,g,f,l.zBottom,p)}break;case"corners":{let x=n.ops.find(y=>y.id===l.after);Wb(a,l.region,d,x?x.tool.diameter/2:d*2,g,f,l.zBottom);break}case"rough3d":case"rest3d":{let x=l.kind==="rough3d"?l.allowance:0,y=b=>(v,_)=>rM(e,l.layers[b].zFrom,d,v,_,f);if(i||=new Ru(n.stock,c),a.travel=(b,v)=>i.over(b,v,d),l.kind==="rest3d"){for(let b of Cr(sM(l.layers),a.at))for(let{k:v,area:_}of b.parts){let A=l.layers[v],P=A.zFrom>=n.analysis.top-1e-6?f:A.zFrom;oa(a,_,d,g,P,A.z,0,f+1,y(v));let S=ae(ae(_,-d),d);S.length&&l.enabled&&(e.push({zFrom:P,z:A.z,area:S}),i.layer(S,P,A.z))}a.travel=null,a.retract();break}l.layers.forEach((b,v)=>{let _=b.zFrom>=n.analysis.top-1e-6?f:b.zFrom;for(let P of Cr(zn(b.region),a.at))oa(a,P,d,g,_,b.z,x,f+1,y(v));for(let P of Cr(zn(b.fresh||[]),a.at))oa(a,P,d,g,f,b.z,x,f+1);x>0&&v&&Gb(a,b.exact||b.region,l.layers[v-1].exact||l.layers[v-1].region,d,g,_,b.z,y(v));let A=ae(ae([...b.region,...b.fresh||[]],-(d+x)),d);A.length&&l.enabled&&(e.push({zFrom:_,z:b.z,area:A}),i.layer(A,_,b.z))}),a.travel=null,a.retract();break}case"finish3d":nM(a,l.surface,l.tool,g,l.ridge,0,l.left??Ob,l.steep!==!1);break;case"drill":Zb(a,l.centers,g,f,l.zBottom,l.tool.diameter);break;case"thread":$b(a,l,g,n.job.finish);break;case"cutout":Jb(a,l.region,d,g,f,l.zBottom,l.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":jb(a,l.loops,d,g,f,l.zBottom,n.job,s,l.tabs);break;case"online":case"vcarve":Kb(a,l.lines,g,f,l.zBottom);break;case"chamfer":Xb(a,l.levels.map(x=>x.z>=n.analysis.top-1e-6?{...x,z:x.z+c-n.analysis.top}:x),g);break}l.moves=a.moves}return n}var Db,Ob,Fb,Iu,Bn,Xp,Wp,Gp,tM,eM,Ru,Lu=ce(()=>{io();ao();Db=3,Ob=3.5,Fb=.02;Iu=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,o=this.clearZ;s&&this.travel&&(o=Math.min(o,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,o),this.rapid(t,e,o),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},Bn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let o=this.p[s-1],c=this.p[s%this.p.length],l=this.s[s]-this.s[s-1]||1,a=(i-this.s[s-1])/l;return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}breaks(t,e){let i=[],s=this.length;for(let o=Math.floor(t/s);o*s<=e;o++)for(let c=0;c<this.p.length;c++){let l=o*s+this.s[c];l>t+1e-9&&l<e-1e-9&&i.push(l)}return i}project([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=this.p[o],l=this.p[(o+1)%this.p.length],a=l[0]-c[0],f=l[1]-c[1],d=a*a+f*f||1,g=Math.max(0,Math.min(1,((t-c[0])*a+(e-c[1])*f)/d)),p=Math.hypot(t-(c[0]+a*g),e-(c[1]+f*g));p<s&&(s=p,i=this.s[o]+g*Math.sqrt(d))}return{at:i,dist:s}}nearest([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=(this.p[o][0]-t)**2+(this.p[o][1]-e)**2;c<s&&(s=c,i=this.s[o])}return i}};Xp=(n,t,e)=>In($e(ae(n,-t,e),.001),.005),Wp=n=>n>=.2?.05:void 0;Gp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};tM=Math.tan(70*Math.PI/180);eM=Math.tan(50*Math.PI/180);Ru=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=ae(t,-(s*Math.SQRT1_2+.02));for(let g=0;g<a;g++){let p=c+g*s,x=[];for(let y of d)for(let b=0;b<y.length;b++){let[v,_]=y[b],[A,P]=y[(b+1)%y.length];_<=p!=P<=p&&x.push(v+(p-_)/(P-_)*(A-v))}x.sort((y,b)=>y-b);for(let y=0;y+1<x.length;y+=2)for(let b=Math.max(0,Math.ceil((x[y]-o)/s));b<=Math.min(l-1,Math.floor((x[y+1]-o)/s));b++){let v=g*l+b;f[v]<=e+1e-6&&i<f[v]&&(f[v]=i)}}}over(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=(i+1.5*s)/s,g=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let x=0;x<=g;x++){let y=(t.x+(e.x-t.x)*x/g-o)/s,b=(t.y+(e.y-t.y)*x/g-c)/s;for(let v=Math.max(0,Math.ceil(b-d));v<=Math.min(a-1,Math.floor(b+d));v++)for(let _=Math.max(0,Math.ceil(y-d));_<=Math.min(l-1,Math.floor(y+d));_++)(_-y)**2+(v-b)**2<=d*d&&f[v*l+_]>p&&(p=f[v*l+_])}return p+1}}});function Ac(n){let t=n.flatMap(y=>y.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(y=>y[0])),i=Math.min(...t.map(y=>y[1])),s=Math.max(...t.map(y=>y[0])),o=Math.max(...t.map(y=>y[1])),c=n.map(y=>({...y,pts:y.pts.map(([b,v])=>[b-e,v-i])})),l=c.map(y=>y.closed&&y.pts.length>2&&Math.abs(Je(em(y.pts)))>Rs?sm(em(y.pts)):null),a=l.map(y=>y?Je(y):0),f=c.map((y,b)=>{let v=y.pts[0],_=-1,A=0;return l.forEach((P,S)=>{!P||S===b||a[S]<=a[b]||!_i(v,P)||(A++,(_<0||a[S]<a[_])&&(_=S))}),{parent:_,depth:A}}),d=l.map(y=>y?aM(y):null),g=y=>c[y].layer??c[y].color,p=(y,b)=>d[y]&&d[b]&&g(y)===g(b)&&Math.hypot(d[y].x-d[b].x,d[y].y-d[b].y)<.05;f.forEach((y,b)=>{if(y.step=null,!d[b])return;let v=0,_=b;for(let P=y.parent;P>=0&&p(b,P);P=f[P].parent)v++,_=P;let A=f.some((P,S)=>P.parent===b&&p(b,S));(v||A)&&f[_].depth>0&&(y.step=v,y.last=!A,y.top=_)});let x=new Map;return f.forEach(y=>{y.top!==void 0&&y.step!==null&&x.set(y.top,(x.get(y.top)||0)+1)}),f.forEach(y=>{y.top!==void 0&&y.step!==null&&(y.of=x.get(y.top))}),{shapes:c,loops:l,areas:a,nest:f,circles:d,size:[s-e,o-i]}}function aM(n){if(n.length<12)return null;let t=n.reduce((o,c)=>o+c[0],0)/n.length,e=n.reduce((o,c)=>o+c[1],0)/n.length,i=n.map(o=>Math.hypot(o[0]-t,o[1]-e)),s=i.reduce((o,c)=>o+c,0)/i.length;return s>0&&i.every(o=>Math.abs(o-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(Je(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function rm(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function om(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...li("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1,vcarve:1},disabled:{},toolOverride:{}}}function Nu(n){let t=new Map,e=o=>Math.round(o*100)/100,i=new Set(n.shapes.map(o=>o.layer??o.color)).size>1;n.shapes.forEach((o,c)=>{let l=rm(n,c),a=n.nest[c],f=n.circles[c],d=i?`${o.layer??o.color}:`:"",g,p,x;if(!n.loops[c])g=`line:${d}`,p="line",x="line";else if(l==="outside"&&a.depth===0)g=`outline:${d}`,p="outline",x="outline";else if(f&&a.step!==null&&a.step!==void 0){let y=c;for(;n.nest[y].step>0;)y=n.nest[y].parent;let b=[];for(let v=y;v>=0;)b.push(e(2*n.circles[v].r)),v=n.nest.findIndex((A,P)=>A.parent===v&&n.nest[P].step===n.nest[v].step+1);g=`cb:${d}${b.join("/")}:${a.step}`,p="counterbore",x={d:2*f.r,sizes:b,step:a.step,last:a.last}}else if(f)g=`circle:${d}${e(2*f.r)}:${l}`,p="circle",x={d:2*f.r};else{let y=no([n.loops[c]]),b=y.maxX-y.minX,v=y.maxY-y.minY,_=Math.abs(n.areas[c]-b*v)<.01*b*v;g=`shape:${d}${e(b)}x${e(v)}:${Math.round(n.areas[c])}:${l}`,p=_?"rect":"shape",x={w:b,h:v}}t.has(g)||t.set(g,{key:g,kind:p,label:x,layer:i?o.layer??o.color:null,idx:[],cut:l}),t.get(g).idx.push(c)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((o,c)=>s[o.kind]-s[c.kind]||(c.label?.d||0)-(o.label?.d||0)||o.key.localeCompare(c.key))}function Rr(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function is(n,t,e,i=null){let s=n.shapes[e],o=t.shapes?.[e]||i&&t.groups?.[i.get(e)],c=t.layers?.[s.layer??s.color],l=o?.cut||c?.cut||rm(n,e),a=n.nest[e],f=l==="pocket"&&a.step!==null&&a.step!==void 0,d=t.stock?.thickness,g=()=>{let y=t.depths.pocket*(a.step+1);return d>0?Math.min(y,d*(a.step+1)/(a.of||2)):y},p=o?.depth!==void 0?o.depth:c?.depth!==void 0?c.depth:f?g():l==="pocket"||l==="online"||l==="vcarve"?t.depths[l]:null;return{cut:l==="online"||l==="vcarve"||l==="off"||n.loops[e]?l:"online",depth:l==="vcarve"&&p==null?t.depths.vcarve??1:p}}function Cc(n,t){let[e,i]=n.size,s=t.stock,o=s.fit?e+2*s.margin:Math.max(e,s.width),c=s.fit?i+2*s.margin:Math.max(i,s.depth),l=s.thickness;return{minX:(e-o)/2,minY:(i-c)/2,maxX:(e+o)/2,maxY:(i+c)/2,bottom:0,top:l,width:o,depth:c,thickness:l}}function Du(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function am(n,t,e,i={}){e={...e,material:ro(e.material)};let s=V=>jc(V,e.units),o=Cc(n,e),c=o.top,l=[],a=[],f=t.filter(V=>V.kind==="flat").sort((V,j)=>j.diameter-V.diameter),d=e.material==="aluminum"?8:12.8,g=new Set,p=V=>(g.add(V.id),V),x=V=>V==null||V>=c-1e-6?-e.throughDepth:Math.max(c-V,0),y=V=>c-V,b=V=>V==null||V>=c-1e-6?"through":`${s(V)} deep`,v=new Map,_=Rr(Nu(n));n.shapes.forEach((V,j)=>{let Y=is(n,e,j,_);if(Y.cut==="off")return;let ot=x(Y.depth);if(ot>=c-1e-6)return;let yt=`${Y.cut}@${ot}`;v.has(yt)||v.set(yt,{cut:Y.cut,z:ot,depth:Y.depth,idx:[]}),v.get(yt).idx.push(j)});let A=[...v.values()],P=n.shapes.map((V,j)=>is(n,e,j,_).cut),S=V=>{for(let j=n.nest[V].parent;j>=0;j=n.nest[j].parent)if(P[j]==="pocket")return!0;return!1},L=V=>A.filter(j=>j.cut===V).sort((j,Y)=>Y.z-j.z),E=(V,j)=>eo(ae(ae(V,-j),j))/Math.max(eo(V),Rs);for(let V of L("pocket")){let j=n.loops.map((Bt,Lt)=>Bt&&P[Lt]==="outside"&&V.idx.some(Wt=>nm(n,Lt,Wt))?Bt:null).filter(Boolean),Y=$e(an(tm(V.idx.map(Bt=>n.loops[Bt])),on(j)),Rs);if(!Y.length)continue;let ot=f.filter(Bt=>Bt.diameter<=d&&Ec(Bt,y(V.z))&&ae(Y,-Bt.diameter/2).length);if(!ot.length){l.push({kind:"notool",text:`No end mill fits the pockets ${b(V.depth)}.`});continue}let yt=ot.map(Bt=>({t:Bt,c:E(Y,Bt.diameter/2)})),vt=yt.find(Bt=>Bt.c>=.95)||yt.reduce((Bt,Lt)=>Lt.c>Bt.c?Lt:Bt);vt.c<.995&&l.push({kind:"corners",text:`${vt.t.name} leaves the pockets' tightest corners rounded.`}),a.push({id:`pocket@${V.z}`,kind:"pocket",label:V.idx.length>1?`Clear ${V.idx.length} pockets`:"Clear the pocket",tool:p(vt.t),zTop:c,zBottom:V.z,region:Y,detail:b(V.depth)})}let C=V=>V.slice().sort((j,Y)=>Math.abs(j.diameter-6.35)-Math.abs(Y.diameter-6.35))[0]||null,w=(V,j)=>{let Y=f.filter(ot=>ot.diameter<=d&&Ec(ot,V)&&j(ot));return Y.find(ot=>g.has(ot.id))||C(Y)},D=V=>P[V]==="outside"&&n.loops[V]&&!S(V),U=V=>n.nest[V].depth>0,N=(Vn[e.finish]||Vn.balanced).allowance,k=(V,j)=>ae([j],-(V.diameter/2+N+.1)).length>0;function z(V,j,Y){let ot=f.filter(Lt=>Lt.diameter<=d&&Ec(Lt,y(V.z))),yt=C(ot),vt=new Map,Bt=0;for(let Lt of j){let Wt=n.loops[Lt],dt=ot.filter(Ct=>k(Ct,Wt)),pt=dt.find(Ct=>g.has(Ct.id))||C(dt);if(!pt){Bt++;continue}vt.has(pt)||vt.set(pt,[]),vt.get(pt).push(Wt)}Bt&&l.push({kind:"notool",text:`No end mill fits inside ${Bt>1?`${Bt} shapes`:"a shape"} cut ${b(V.depth)} with room to move: left uncut.`});for(let Lt=!0;Lt&&vt.size>1;){Lt=!1;for(let[Wt,dt]of[...vt].filter(([pt])=>!g.has(pt.id)&&pt!==yt).sort((pt,Ct)=>pt[1].length-Ct[1].length)){let pt=[...vt.keys()].filter(Ct=>Ct!==Wt).sort((Ct,Qt)=>Qt.diameter-Ct.diameter);if(dt.every(Ct=>pt.some(Qt=>k(Qt,Ct)))){for(let Ct of dt)vt.get(pt.find(Qt=>k(Qt,Ct))).push(Ct);vt.delete(Wt),Lt=!0;break}}}for(let[Lt,Wt]of[...vt].sort((dt,pt)=>pt[0].diameter-dt[0].diameter))a.push({id:`inside@${V.z}#${Lt.id}${Y?":tabs":""}`,kind:"inside",label:`${Y?"Cut round the windows":Wt.length>1?`Cut ${Wt.length} shapes inside`:"Cut inside the shape"}`,tool:p(Lt),zTop:c,zBottom:V.z,loops:Wt,region:Wt,tabs:Y&&V.z<0&&e.tabs.enabled,detail:`${b(V.depth)}${Y&&V.z<0&&e.tabs.enabled?" \xB7 tabs hold the parts in them":""}`})}for(let V of L("inside")){let j=Y=>n.shapes.some((ot,yt)=>D(yt)&&nm(n,yt,Y));z(V,V.idx.filter(Y=>!j(Y)),!1),z(V,V.idx.filter(j),!0)}for(let V of L("outside"))for(let j of[!0,!1]){let Y=V.idx.filter(Bt=>D(Bt)&&U(Bt)===j);if(!Y.length)continue;let ot=tm(Y.map(Bt=>n.loops[Bt])),yt=w(y(V.z),()=>!0);if(!yt){l.push({kind:"notool",text:`No end mill is long enough to cut out ${b(V.depth)} (${s(y(V.z))}).`});continue}let vt=V.z<0;a.push({id:`cutout${j?"-in":""}@${V.z}`,kind:"cutout",inner:j,label:j?"Cut out the parts in the windows":"Cut out the parts",tool:p(yt),zTop:c,zBottom:V.z,region:ot,tabs:vt,detail:`${b(V.depth)}${vt?` \xB7 ${e.tabs.enabled?`${e.tabs.count} tabs each`:"no tabs"}`:""}`})}for(let V of L("online")){let j=f.filter(yt=>Ec(yt,y(V.z))),Y=j.filter(yt=>g.has(yt.id)).sort((yt,vt)=>yt.diameter-vt.diameter)[0]||j.sort((yt,vt)=>yt.diameter-vt.diameter)[0];if(!Y){l.push({kind:"notool",text:`No end mill reaches ${b(V.depth)} for the lines.`});continue}let ot=V.idx.map(yt=>({pts:n.shapes[yt].pts,closed:!!n.loops[yt]}));a.push({id:`online@${V.z}`,kind:"online",label:"Cut on the lines",tool:p(Y),zTop:c,zBottom:V.z,lines:ot,count:V.idx.length,detail:`${V.idx.length} line${V.idx.length>1?"s":""} \xB7 ${b(V.depth)} \xB7 a groove ${s(Y.diameter)} wide`})}let B=t.filter(V=>(V.kind==="vbit"||V.kind==="chamfer")&&V.angle>0&&V.angle<180);for(let V of L("vcarve")){let j=y(V.z),Y=Lt=>Lt.diameter/2>=j*Math.tan(aa(Lt))-1e-6&&(!Lt.fluteLength||Lt.fluteLength>=j-1e-6),ot=B.filter(Y),yt=ot.find(Lt=>g.has(Lt.id))||ot.sort((Lt,Wt)=>Math.abs(Lt.angle-90)-Math.abs(Wt.angle-90)||Lt.diameter-Wt.diameter)[0];if(!yt){l.push({kind:"notool",text:B.length?`No V-bit in your Tool Library reaches ${s(j)} deep for the V-carve.`:"A V-carve needs a V-bit in your Tool Library."});continue}let vt=V.idx.map(Lt=>({pts:n.shapes[Lt].pts,closed:!!n.loops[Lt]})),Bt=2*j*Math.tan(aa(yt));a.push({id:`vcarve@${V.z}`,kind:"vcarve",label:"V-carve the lines",tool:p(yt),zTop:c,zBottom:V.z,lines:vt,width:Bt,count:V.idx.length,detail:`${V.idx.length} line${V.idx.length>1?"s":""} \xB7 ${s(j)} deep \xB7 ${s(Bt)} wide at the top \xB7 ${Math.round(yt.angle)}\xB0 bit`})}let W=V=>V.kind==="online"||V.kind==="vcarve"?0:V.kind==="pocket"?1:V.kind==="cutout"&&V.inner?2:V.kind==="inside"?3:4;a.sort((V,j)=>W(V)-W(j)||j.zBottom-V.zBottom);for(let V of a){let j=e.toolOverride?.[V.id];if(j){let Y=t.find(ot=>ot.id===j);Y&&(V.tool=Y)}V.enabled=!e.disabled?.[V.id],V.feeds=Jc(V.kind==="vcarve"?{...V.tool,diameter:Math.min(V.tool.diameter,V.width)}:V.tool,e.material,e.finish,i)}if(e.chamfer?.size>0){let V=lM({a:n,job:e,tools:t,stock:o,ops:a,warnings:l,L:s});V&&(V.enabled=!e.disabled?.[V.id],V.feeds=Jc({...V.tool,diameter:Math.min(V.tool.diameter,2*(V.size+Ir))},e.material,e.finish,i),a.push(V))}let Z=e.tabs.enabled?e:{...e,tabs:{...e.tabs,enabled:!1}},Q={top:c,size:[n.size[0],n.size[1],c]};return i.maxRpm>0&&i.maxRpm<zf&&l.push({kind:"spindle",text:`Spindle max is ${Math.round(i.maxRpm)} RPM (${i.source||"$30"}), so every bit is planned at ${Math.round(i.maxRpm)} RPM and its feed slowed to match. If the spindle goes faster, ${String(i.source||"$").startsWith("$")?"set its maximum in Firmware settings":"check its settings in the drive and in Firmware settings"}.`}),{analysis:Q,stock:o,zero:Du(o,e.zero),ops:a,warnings:l,job:Z,limits:i}}function lM({job:n,tools:t,stock:e,ops:i,warnings:s,L:o}){let c=n.chamfer.size,l=n.chamfer.edges||"all",a=e.top,f=t.filter(Y=>(Y.kind==="vbit"||Y.kind==="chamfer")&&Y.angle>0&&Y.angle<180),d=Y=>Y.diameter/2>=c+Ir+.1&&(!Y.fluteLength||Y.fluteLength>=(c+Ir)/Math.tan(aa(Y))-1e-6),g=t.find(Y=>Y.id===n.toolOverride?.chamfer&&f.includes(Y)),p=g&&d(g)?g:null;g&&!p&&s.push({kind:"chamfer",text:`${g.name} is too small for a ${o(c)} chamfer, so another V-bit is used.`});let x=p||f.filter(d).sort((Y,ot)=>Math.abs(Y.angle-90)-Math.abs(ot.angle-90)||Y.diameter-ot.diameter)[0];if(!x)return s.push({kind:"chamfer",text:f.length?`No V-bit in your Tool Library is wide enough for a ${o(c)} chamfer.`:"Adding a chamfer to top surfaces needs a V-bit in your Tool Library."}),null;let y=(c+Ir)/Math.tan(aa(x)),b={stock:e,ops:i},v=Cu(b),_=Hp(b);if(!_.length)return s.push({kind:"chamfer",text:"No cut makes an edge to chamfer."}),null;let A=[[e.minX,e.minY],[e.maxX,e.minY],[e.maxX,e.maxY],[e.minX,e.maxY]],P=on(v.flatMap(Y=>Y.region)),S=$e(an(an([A],_),P),Rs),L=Y=>Y.kind==="cutout"?an(ae(Y.region,Y.tool.diameter),Y.region):Y.kind==="inside"?an(Y.loops,ae(Y.loops,-Y.tool.diameter)):Y.region,E=i.filter(Y=>Y.enabled!==!1&&Y.kind!=="online"&&Y.kind!=="vcarve"&&Y.kind!=="chamfer"),C=E.filter(Y=>Y.zBottom>0).map(Y=>{let ot=E.filter(yt=>yt.zBottom<Y.zBottom).flatMap(L);return{z:Y.zBottom,area:ot.length?an(L(Y),ot):L(Y)}}),w=Y=>on([...v.filter(ot=>ot.z>Y).flatMap(ot=>ot.region),...a>Y?S:[],...C.filter(ot=>ot.z>Y).flatMap(ot=>ot.area)]),D=n.tabs.height??li(n.material).height,U=n.tabs.length??li(n.material).length,N=Y=>{if(!n.tabs.enabled)return[];let ot=[];for(let yt of i){if(yt.enabled===!1||!yt.tabs||yt.zBottom>0)continue;let vt=yt.tool.diameter/2,Bt=yt.kind==="cutout"?qp(yt.region,vt,n):yt.kind==="inside"?cM(yt.loops,vt,n):[];for(let Lt of Bt)ot.push({q:Lt,rad:U/2+vt+Y+.5})}return ot.map(({q:[yt,vt],rad:Bt})=>Array.from({length:24},(Lt,Wt)=>[yt+Bt*Math.cos(Wt*Math.PI/12),vt+Bt*Math.sin(Wt*Math.PI/12)]))},k=ae(_,.05),z=x.diameter/2,B=c+Ir,W=!1,Z=!1,Q=0,V=[],j=[...new Set(v.map(Y=>Y.z))].filter(Y=>Y>ns).sort((Y,ot)=>ot-Y);for(let Y of j){let ot=Y-y;if(ot<-n.throughDepth+.1){W=!0;continue}let yt=$e(on(v.filter(Kt=>Kt.z>=Y-ns).flatMap(Kt=>Kt.region)),Rs);if(!yt.length)continue;let vt=Y<a-ns?w(Y+ns):[],Bt=$e(an(w(Math.max(ot,ns)+ns),ae(yt,.01)),Rs),Lt=n.tabs.enabled&&ot<=Math.max(ns,D+.2),Wt=Lt?N(z):[],dt=Math.min(z,(a-ot)*Math.tan(aa(x))),pt=on([...Y<a-ns?ae(vt,z+.1):[],...ae(S,dt+.1),...ae(Bt,B+.1),...Wt]),Ct=[];for(let[Kt,...Oe]of zn(Lf(yt,Ir)))l!=="inside"&&Ct.push(Kt),l!=="outside"&&Ct.push(...Oe);let Qt=Kt=>!Ps(Kt,k)||Ps(Kt,pt),Ot=Ct.filter(Kt=>{if(!Kt.some(re=>Ps(re,k)))return!1;let Oe=0;for(let re=0;re<Kt.length;re++){let fe=Kt[re],Me=Kt[(re+1)%Kt.length],de=Math.hypot(Me[0]-fe[0],Me[1]-fe[1]),Ee=Math.max(1,Math.ceil(de/.25));for(let Fe=0;Fe<Ee;Fe++)if(Qt([fe[0]+(Me[0]-fe[0])*Fe/Ee,fe[1]+(Me[1]-fe[1])*Fe/Ee]))Oe=0;else if((Oe+=de/Ee)>=.5)return!0}return Q++,!1});Ot.length&&(V.push({z:Y,depth:y,loops:Ot,bad:pt,keep:k}),Lt&&Wt.length&&l!=="inside"&&(Z=!0))}return W&&s.push({kind:"chamfer",text:`Some edges are too low to chamfer ${o(c)} without cutting the spoilboard.`}),V.length?(Z&&s.push({kind:"chamfer",text:"The chamfer lifts over the tabs: sand those spots after breaking the part free."}),Q&&s.push({kind:"chamfer",text:`${Q} edge${Q>1?"s are":" is"} left square: a step below or other material is too close for a ${o(c)} chamfer.`}),{id:"chamfer",kind:"chamfer",label:"Add Chamfer to top surfaces",tool:x,zTop:a,zBottom:Math.min(...V.map(Y=>Y.z-Y.depth)),region:on(v.flatMap(Y=>Y.region)),levels:V,show:V.map(Y=>({z:Y.z,loops:Y.loops})),size:c,angle:x.angle/2,detail:`${o(c)} wide \xB7 ${Math.round(x.angle)}\xB0 bit \xB7 ${{all:"all edges",outside:"outside edges",inside:"pockets and holes"}[l]}`}):(s.push({kind:"chamfer",text:`No edge can take a ${o(c)} chamfer with ${x.name}.`}),null)}function cM(n,t,e){let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of n)for(let c of In($e(ae([sm(o)],-t),.001),.005).filter(l=>Je(l)>0)){let l=c.map((f,d)=>Math.hypot(c[(d+1)%c.length][0]-f[0],c[(d+1)%c.length][1]-f[1])),a=l.reduce((f,d)=>f+d,0);for(let f=0;f<i;f++){let d=(f+.5)/i*a,g=0;for(;g<c.length-1&&d>l[g];)d-=l[g++];let p=c[g],x=c[(g+1)%c.length],y=l[g]?d/l[g]:0;s.push([p[0]+(x[0]-p[0])*y,p[1]+(x[1]-p[1])*y])}}return s}function nm(n,t,e){if(!n.loops[e]||n.areas[t]>=n.areas[e])return!1;for(let i=n.nest[t].parent;i>=0;i=n.nest[i].parent)if(i===e)return!0;return!1}function Pc(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Tc,Rs,ns,aa,Ir,tm,im,Ec,em,sm,lm=ce(()=>{io();ao();Kc();Pu();Lu();Tc={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",vcarve:"V-carve on the line",off:"Off"},Rs=.01,ns=1e-4,aa=n=>n.angle*Math.PI/360,Ir=.25,tm=n=>$e(ae(ae(on(n),.01),-.01),Rs),im=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],Ec=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t,em=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,sm=n=>Je(n)<0?n.slice().reverse():n});function cm(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:o=!1,spindleDelay:c=3}=t,l=o?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${ss(s)}`:"G53 G0 Z0",a=n.zero,f=n.stock,d=[Ls(`ncCAM: ${e}`),Ls(`Stock ${ss(f.width)} x ${ss(f.depth)} x ${ss(f.thickness)} mm, ${(us[n.job.material]||{}).name||n.job.material}, ${(Vn[n.job.finish]||{}).name||n.job.finish}`),Ls(`Zero: X Y at the ${uM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],g=n.ops.filter(A=>A.enabled&&A.moves&&A.moves.length);for(let A of[...new Map(g.map(P=>[P.tool.id,P.tool])).values()])d.push(Ls(`T${fs(A,i)}: ${A.name}, ${ss(A.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,x=null,y={},b=null,v=null,_=-1/0;for(let A of g){(!x||A.tool.id!==x.id)&&(x&&d.push("M5"),d.push(l,`M6 T${fs(A.tool,i)}`,Ls(A.tool.name)),x=A.tool,_=!oo(A.tool)&&A.tool.fluteLength>0?p-A.tool.fluteLength:-1/0,oo(A.tool)?(d.push(`M3 S${A.feeds.rpm}`),c>0&&d.push(`G4 P${c}`)):d.push(Ls("No spindle: this tool does not spin")),y={},b=null,v=null),d.push(Ls(`${A.label}${A.detail?": "+A.detail:""}`));for(let P of A.moves){let S=ss(P.x-a.x),L=ss(P.y-a.y),E=ss(Math.max(P.z,_)-a.z);if(P.r&&(S!==y.x||L!==y.y)&&E!==y.z){let U=y.z===void 0||+E<+y.z?[`X${S} Y${L}`,`Z${E}`]:[`Z${E}`,`X${S} Y${L}`];for(let N of U)d.push(`${v==="G0"?"":"G0 "}${N}`),v="G0";y={x:S,y:L,z:E};continue}if(S===y.x&&L===y.y&&E===y.z)continue;let C=P.r?"G0":"G1",w=C===v?"":C;S!==y.x&&(w+=` X${S}`),L!==y.y&&(w+=` Y${L}`),E!==y.z&&(w+=` Z${E}`),!P.r&&P.f!==b&&(w+=` F${Math.round(P.f)}`,b=P.f),w=w.trim(),!(!w||w===C)&&(d.push(w),v=C,y={x:S,y:L,z:E})}}return d.push("M5",l,"M30",""),d.join(`
`)}function hm(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,o=null,c=null;for(let l of n.ops){if(!l.enabled||!l.moves)continue;(!c||l.tool.id!==c.id)&&(s+=(oo(l.tool)?e:0)+(c?i:0),c=l.tool);let a=0;for(let f of l.moves){if(o){let d=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);a+=d/(f.r?t:f.f)*60}o=f}l.seconds=a,s+=a}return s}var ss,hM,Ls,uM,um=ce(()=>{ao();ss=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},hM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Ls=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>hM[t]??"")})`,uM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function fM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let o=0;o<3;o++){let c=Number(i[o+1])-s[o];if(c)return c>0}return!i[4]}function fm(n="",t=5e3){let e=async o=>{let c=await fetch(n+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([o,c])=>fM(o?.edition,c?.currentVersion)).catch(()=>!1),s=new Promise(o=>setTimeout(()=>o(!1),t));return Promise.race([i,s])}function dm({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let o=e||(c=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}));return new Promise(c=>{let l=[],a=null,f=()=>{t.removeEventListener("message",d),clearTimeout(a),clearTimeout(g),c(l)},d=p=>{let x=p?.data;x?.type!=="cnc-data"||typeof x.data!="string"||!x.data.trim().startsWith("[SPINDLE:")||(l.push(x.data.trim()),clearTimeout(a),a=setTimeout(f,s))},g=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>o({command:"$SPINDLESH",meta:{sourceId:"ncCut2D",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var pm=ce(()=>{});function Ou(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++){let a=Math.hypot(l,c)*t;if(a>e+1e-6)continue;let f=Math.min(a,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let g=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(g)}s.push(l,c,d,a)}let o=Float32Array.from(s);return o.inner=Math.max(0,e-t*Math.SQRT1_2),o}function dM(n,t,e,i,s,o){let c=Math.hypot(i.x-e.x,i.y-e.y),l=Math.max(1,Math.ceil(c/(n.cell*.5))),a=!1;for(let f=s?0:1;f<=l;f++){let d=f/l,g=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,x=e.z+(i.z-e.z)*d;if(x>=n.top)continue;let y=Math.round(g),b=Math.round(p);for(let v=0;v<t.length;v+=4){let _=y+t[v],A=b+t[v+1];if(_<0||A<0||_>=n.nx||A>=n.ny)continue;let P=A*n.nx+_,S=x+t[v+2];if(n.h[P]>S+1e-4){if(s){n.h[P]>S+.05&&t[v+3]<=t.inner&&(a=!0);continue}n.h[P]=S,n.op[P]=o+1}}}return a}function mm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Fu(n,t,e,i,s){let o=(t.kind==="threadmill"?t.neck:t.diameter)/2,c=n.cell,l=o/c,a=t.kind==="ball"?z=>o-Math.sqrt(Math.max(0,o*o-z*z)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(z=>B=>B/z)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:g,sy:p,wx:x,wy:y,gap:b,deep:v,nx:_,ny:A}=n,P=1.5*c,S=l+1.5,L=(z,B,W,Z)=>{let Q=Math.hypot(B,W);if(Q>S)return;let V=Q*c;if(V<=o){let j=Z+a(V);if(d[z]>j+1e-4)d[z]=j,n.op[z]=s+1,b[z]=1/0,v[z]=-1/0;else if(d[z]<j-1e-4)return;o-V>v[z]&&(v[z]=o-V,f&&o-V<P&&Q>1e-6?(g[z]=B/Q*(o-V),p[z]=W/Q*(o-V),x[z]=-B/Q,y[z]=-W/Q):(g[z]=0,p[z]=0,x[z]=0,y[z]=0))}else f&&d[z]>Z+1e-4&&V-o<b[z]&&(b[z]=V-o,g[z]=B/Q*(o-V),p[z]=W/Q*(o-V),x[z]=-B/Q,y[z]=-W/Q)},E=(e.x-n.x0)/c,C=(e.y-n.y0)/c,w=(i.x-n.x0)/c,D=(i.y-n.y0)/c;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let z=w-E,B=D-C,W=z*z+B*B,Z=Math.max(0,Math.floor(Math.min(E,w)-S)),Q=Math.min(_-1,Math.ceil(Math.max(E,w)+S)),V=Math.max(0,Math.floor(Math.min(C,D)-S)),j=Math.min(A-1,Math.ceil(Math.max(C,D)+S));for(let Y=V;Y<=j;Y++)for(let ot=Z;ot<=Q;ot++){let yt=W>0?Math.max(0,Math.min(1,((ot-E)*z+(Y-C)*B)/W)):0;L(Y*_+ot,ot-(E+z*yt),Y-(C+B*yt),e.z)}return}let U=Math.hypot(i.x-e.x,i.y-e.y),N=Math.max(1,Math.ceil(U/(c*.5))),k=Math.ceil(S);for(let z=1;z<=N;z++){let B=z/N,W=E+(w-E)*B,Z=C+(D-C)*B,Q=e.z+(i.z-e.z)*B;if(Q>=n.top)continue;let V=Math.max(0,Math.floor(W-k)),j=Math.min(_-1,Math.ceil(W+k)),Y=Math.max(0,Math.floor(Z-k)),ot=Math.min(A-1,Math.ceil(Z+k));for(let yt=Y;yt<=ot;yt++)for(let vt=V;vt<=j;vt++)L(yt*_+vt,vt-W,yt-Z,Q)}}function gm(n,t){let e=new Ii(n.stock,t||Ii.cellFor(n.stock)),i=[];return n.ops.forEach((s,o)=>{if(!s.enabled||!s.moves)return;let c=Ou(s.tool,e.cell),l=null;for(let a of s.moves)l&&dM(e,c,l,a,!!a.r,o)&&i.push({op:s.id,at:a}),l=a}),{hm:e,collisions:i}}var Ii,xm=ce(()=>{Ii=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Ic=ce(()=>{Or();Ku();wf();Af();Cf();lm();Pu();Lu();um();pm();xm();ao();Kc();io()});function mM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function xM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bm),this.state=De.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=De.DOLLY;break;case Zi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=De.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=De.ROTATE}break;case Zi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=De.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=De.PAN}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(ku)}function vM(n){switch(this.state){case De.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case De.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case De.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _M(n){this.enabled===!1||this.enableZoom===!1||this.state!==De.NONE||(n.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(bm))}function bM(n){this.enabled!==!1&&this._handleKeyDown(n)}function MM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=De.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=De.TOUCH_PAN;break;default:this.state=De.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=De.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=De.TOUCH_DOLLY_ROTATE;break;default:this.state=De.NONE}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(ku)}function SM(n){switch(this._trackPointer(n),this.state){case De.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case De.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case De.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case De.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=De.NONE}}function wM(n){this.enabled!==!1&&n.preventDefault()}function EM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function TM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var vm,ku,bm,Rc,_m,pM,rn,Pn,De,Bu,Lc,Mm=ce(()=>{ra();vm={type:"change"},ku={type:"start"},bm={type:"end"},Rc=new Hi,_m=new Nn,pM=Math.cos(70*ou.DEG2RAD),rn=new nt,Pn=2*Math.PI,De={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,Lc=class extends Yo{constructor(t,e=null){super(t,e),this.state=De.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Dn,this._lastTargetPosition=new nt,this._quat=new Dn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new nt,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new nt,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gM.bind(this),this._onPointerDown=mM.bind(this),this._onPointerUp=xM.bind(this),this._onContextMenu=wM.bind(this),this._onMouseWheel=_M.bind(this),this._onKeyDown=bM.bind(this),this._onTouchStart=MM.bind(this),this._onTouchMove=SM.bind(this),this._onMouseDown=yM.bind(this),this._onMouseMove=vM.bind(this),this._interceptControlDown=EM.bind(this),this._interceptControlUp=TM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=De.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vm),this.update(),this.state=De.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===De.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let l=rn.length();c=this._clampDistance(l*this._scale);let a=l-c;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let l=new nt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let f=new nt(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(l),this.object.updateMatrixWorld(),c=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<pM?this.object.lookAt(this.target):(_m.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(_m,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(vm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pn/60*this.autoRotateSpeed*t:Pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let o=rn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,c=i.width,l=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(c,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function Sm(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new le(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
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
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function wm(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new le(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let o=new Ro(i);o.colorSpace=bn;let c=new Po(new dr({map:o,depthTest:!1,transparent:!0}));return c.scale.set(e*2,e,1),c.renderOrder=6,c}var kn,Lr,AM,Nc,Em=ce(()=>{ra();Mm();kn={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524",vcarve:"#e11d74"},Lr={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};AM=(n,t)=>n.some(e=>e.key===t);Nc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new bc({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new Eo,this.camera=new xn(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Lc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new Ho(16777215,4478310,1.6));let t=new yr(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new yr(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Gn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new nt((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),o=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),c=new nt(-.45,-.8,.75).normalize(),l=[];for(let g of[t[0],e[0]])for(let p of[t[1],e[1]])for(let x of[t[2],e[2]])l.push(new nt(g,p,x));let a=s.clone(),f=o*2,d=()=>{this.camera.position.copy(a).addScaledVector(c,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(a),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let g=0;g<8;g++){d();let p=1/0,x=-1/0,y=1/0,b=-1/0;for(let L of l){let E=L.clone().project(this.camera);p=Math.min(p,E.x),x=Math.max(x,E.x),y=Math.min(y,E.y),b=Math.max(b,E.y)}let v=Math.max((x-p)/2,(b-y)/2);if(!(v>0))break;let _=f*Math.tan(this.camera.fov*Math.PI/360),A=_*this.camera.aspect,P=new nt().setFromMatrixColumn(this.camera.matrixWorld,0),S=new nt().setFromMatrixColumn(this.camera.matrixWorld,1);a.addScaledVector(P,(p+x)/2*A).addScaledVector(S,(y+b)/2*_),f*=v/(1-i)}d(),this.controls.target.copy(a),this.controls.update()}showPart(t,e=[]){this.clear();let i=new He;i.setAttribute("position",new ke(t.positions,3)),i.setIndex(new ke(t.indices,1)),i.computeVertexNormals();let s=new we(i,new Sn({color:9348283,metalness:.15,roughness:.55,side:yn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let o=new bs(new mr(i,25),new Qn({color:2832972,transparent:!0,opacity:.55}));this.content.add(o);for(let l of e)this.addLoops(l.loops,l.z,l.color,l.dashed,l.opacity);i.computeBoundingBox();let c=i.boundingBox;this.keepCamera||this.frame(c.min.toArray(),c.max.toArray())}addLoops(t,e,i,s,o=.95){for(let c of t){let l=c.map(([g,p])=>new nt(g,p,e)),a=new He().setFromPoints([...l,l[0]]),f=s?new ko({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:o,depthTest:!1}):new Qn({color:i,transparent:!0,opacity:o,depthTest:!1}),d=new _s(a,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),o=new Xo;if(o.setFromCamera(new Jt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let a=o.intersectObjects(this.markers)[0];if(a?.object.userData.axis){this.onAxis?.(a.object.userData.axis);return}if(a){this.onMarker(a.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let c=o.intersectObject(this.pickMesh)[0];if(!c||!c.face)return;let l=c.face.normal.clone();l.dot(o.ray.direction)>0&&l.negate(),this.onPick([l.x,l.y,l.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:o,color:c,accent:l="#4c6ef5"}){this.clear();let a=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,g=Math.max(a,f,d),p=new Xi(a,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let x=new we(p,new Sn({color:c,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(x.renderOrder=2,this.content.add(x),this.content.add(new bs(new mr(p),new Qn({color:new le(c).multiplyScalar(.6)}))),e){let _=new He;_.setAttribute("position",new ke(e.positions,3)),_.setIndex(new ke(e.indices,1)),_.computeVertexNormals(),this.partMesh=new we(_,new Sn({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let y=o==="bed"?t.bottom:t.top,b=g*.014;this.markers=[];for(let _ of i){let A=_.key===s,P=new we(new Wi(A?b*1.3:b,24,16),new On({color:A?l:16777215}));if(P.position.set(_.x,_.y,y),P.userData.key=_.key,P.renderOrder=4,P.material.depthTest=!1,!A){let L=new we(new Wi(b*1.25,24,16),new On({color:6187893,depthTest:!1}));L.renderOrder=3,P.add(L)}let S=new we(new Wi(b*3.5,12,8),new On({visible:!1}));if(S.userData.key=_.key,P.add(S),this.markers.push(S),this.content.add(P),A){let L=new we(new Bo(b*1.6,b*2,40),new On({color:l,transparent:!0,depthTest:!1,side:yn}));L.position.copy(P.position),L.renderOrder=4,this.content.add(L),this.pulse=L;let E=g*.24;for(let[C,w,D]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let U=new Wo(new nt(...C),P.position,E,w,E*.15,E*.065);U.line.visible=!1;let N=new we(new ti(g*.0028,g*.0028,E*.86,12),new On({color:w,depthTest:!1}));N.position.y=E*.43,N.renderOrder=5,U.add(N),U.cone.material.depthTest=!1,U.renderOrder=5,U.cone.renderOrder=5,this.content.add(U);let k=wm(D,w,g*.05);k.position.copy(P.position).add(new nt(...C).multiplyScalar(E*1.18)),this.content.add(k);let z=new we(new ti(E*.1,E*.1,E*1.3,10),new On({visible:!1}));z.quaternion.setFromUnitVectors(new nt(0,1,0),new nt(...C)),z.position.copy(P.position).add(new nt(...C).multiplyScalar(E*.65)),z.userData.axis=D.toLowerCase(),this.content.add(z),this.markers.unshift(z)}}}let v=wm("Front",9675444,g*.04);v.position.set((t.minX+t.maxX)/2,t.minY-g*.08,t.bottom),this.content.add(v),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),AM(i,s)||(this.pulse=null),this.onFrame=_=>{if(!this.pulse)return;let A=_%1600/1600;this.pulse.scale.setScalar(1+A*1.6),this.pulse.material.opacity=.8*(1-A),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new nt),o=t==="x"?new nt(1,0,0):new nt(0,0,1);i.matrixAutoUpdate=!1;let c=performance.now();return new Promise(l=>{let a=f=>{let d=Math.min(1,(f-c)/e),g=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Ne().makeRotationAxis(o,Math.PI*g)).multiply(new Ne().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(a):l()};requestAnimationFrame(a)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,o=t.ny,c=s*o,l=new Float32Array(c*3),a=new Float32Array(c*3),f=new le(e);for(let A=0;A<o;A++)for(let P=0;P<s;P++){let S=A*s+P;l[S*3]=t.x0+P*t.cell,l[S*3+1]=t.y0+A*t.cell,l[S*3+2]=t.h[S],a[S*3]=f.r,a[S*3+1]=f.g,a[S*3+2]=f.b}let d=new Uint32Array((s-1)*(o-1)*6),g=0;for(let A=0;A<o-1;A++)for(let P=0;P<s-1;P++){let S=A*s+P,L=S+1,E=S+s,C=E+1;d[g++]=S,d[g++]=L,d[g++]=C,d[g++]=S,d[g++]=C,d[g++]=E}let p=new He;p.setAttribute("position",new ke(l,3).setUsage(Ts)),p.setAttribute("color",new ke(a,3).setUsage(Ts));let x=new Float32Array(c*3);for(let A=0;A<c;A++)x[A*3+2]=1;p.setAttribute("normal",new ke(x,3).setUsage(Ts));let y=new Float32Array(c*4);for(let A=0;A<c;A++)y[A*4+2]=t.h[A],y[A*4+3]=t.h[A];p.setAttribute("wall",new ke(y,4).setUsage(Ts)),p.setIndex(new ke(d,1));let b=new Sn({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Lr.aluminum?.5:.05,side:yn});Sm(b,t.bottom,!1,f);let v=new we(p,b);this.content.add(v),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let _=new Sn({color:f.clone().multiplyScalar(.7),roughness:.9,side:yn});if(Sm(_,t.bottom,!0),this.content.add(new we(p,_)),i){let A=new He;A.setAttribute("position",new ke(i.positions,3)),A.setIndex(new ke(i.indices,1)),A.computeVertexNormals(),this.partGhost=new we(A,new Sn({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Gn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(o-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let g=0;g<t.nx;g++)i.push(g);for(let g=1;g<t.ny;g++)i.push(g*t.nx+t.nx-1);for(let g=t.nx-2;g>=0;g--)i.push((t.ny-1)*t.nx+g);for(let g=t.ny-2;g>=0;g--)i.push(g*t.nx);let s=new Float32Array(i.length*6),o=new Float32Array(i.length*6),c=[],l=[[0,-1],[1,0],[0,1],[-1,0]],a=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let g=0;g<i.length;g++){let p=i[g],x=t.x0+p%t.nx*t.cell,y=t.y0+Math.floor(p/t.nx)*t.cell;s.set([x,y,t.h[p],x,y,t.bottom],g*6);let[b,v]=l[g<a[0]?0:g<a[1]?1:g<a[2]?2:3];if(o.set([b,v,0,b,v,0],g*6),g<i.length-1){let _=g*2;c.push(_,_+1,_+3,_,_+3,_+2)}}let f=new He;f.setAttribute("position",new ke(s,3).setUsage(Ts)),f.setAttribute("normal",new ke(o,3)),f.setIndex(c);let d=new we(f,new Sn({color:e.clone().multiplyScalar(.85),roughness:.85,side:yn}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:o,geo:c,base:l}=s,a=o.nx,f=o.ny,d=o.h,g=c.attributes.position,p=c.attributes.color,x=c.attributes.normal,y=c.attributes.wall,b=new le,v=Math.max(0,t),_=Math.min(f-1,e),A=o.cell*1.5,P=(w,D,U)=>{let N=d[D*a+w],k=0;for(let z=-1;z<=1;z++)for(let B=-1;B<=1;B++){let W=w+B,Z=D+z;(B||z)&&W>=0&&Z>=0&&W<a&&Z<f&&(k=Math.max(k,U*(d[Z*a+W]-N)))}return k};for(let w=v;w<=_;w++)for(let D=0;D<a;D++){let U=w*a+D;g.array[U*3]=o.x0+D*o.cell+(o.sx?o.sx[U]:0),g.array[U*3+1]=o.y0+w*o.cell+(o.sy?o.sy[U]:0),g.array[U*3+2]=d[U];let N=o.op[U];if(N){let k=i[N-1];k.ink?b.copy(l).lerp(k,.9):(b.copy(l).lerp(k,.28),b.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[U]-o.bottom)/Math.max(1,o.top-o.bottom)))))}else b.copy(l);p.array[U*3]=b.r,p.array[U*3+1]=b.g,p.array[U*3+2]=b.b}let S=g.array,L=Math.max(0,v-1),E=Math.min(f-1,_+1);for(let w=L;w<=E;w++)for(let D=0;D<a;D++){let U=w*a+D,N=y.array,k=P(D,w,1),z=P(D,w,-1);if(N[U*4]=0,N[U*4+1]=0,N[U*4+2]=d[U],N[U*4+3]=d[U],o.wx&&(o.wx[U]||o.wy[U])&&(k>A||z>A)){N[U*4]=o.wx[U],N[U*4+1]=o.wy[U],N[U*4+2]=d[U]-z,N[U*4+3]=d[U]+k,x.array[U*3]=0,x.array[U*3+1]=0,x.array[U*3+2]=1;continue}let B=(w*a+Math.max(0,D-1))*3,W=(w*a+Math.min(a-1,D+1))*3,Z=(Math.max(0,w-1)*a+D)*3,Q=(Math.min(f-1,w+1)*a+D)*3,V=S[W]-S[B],j=S[W+1]-S[B+1],Y=S[W+2]-S[B+2],ot=S[Q]-S[Z],yt=S[Q+1]-S[Z+1],vt=S[Q+2]-S[Z+2],Bt=j*vt-Y*yt,Lt=Y*ot-V*vt,Wt=V*yt-j*ot,dt=Math.hypot(Bt,Lt,Wt)||1;Wt<0&&(Bt=-Bt,Lt=-Lt,Wt=-Wt),x.array[U*3]=Bt/dt,x.array[U*3+1]=Lt/dt,x.array[U*3+2]=Wt/dt}g.addUpdateRange(v*a*3,(_-v+1)*a*3),p.addUpdateRange(v*a*3,(_-v+1)*a*3),x.addUpdateRange(L*a*3,(E-L+1)*a*3),y.addUpdateRange(L*a*4,(E-L+1)*a*4),g.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=!0,y.needsUpdate=!0;let C=s.sides.g.attributes.position;s.sides.edge.forEach((w,D)=>{C.array[D*6+2]=d[w]}),C.needsUpdate=!0}setTool(t,e){for(let g of[...this.tool.children])this.tool.remove(g),g.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let g=new Sn({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new Sn({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),x=6,y=26,b=3.5,v=new we(new Ms(b*.55,x,32),p);v.rotation.x=-Math.PI/2,v.position.z=x/2;let _=new we(new ti(b,b,y,32),g);_.rotation.x=Math.PI/2,_.position.z=x+y/2,this.tool.add(v,_);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,o=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),c=new Sn({color:14015457,metalness:.85,roughness:.3}),l;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let g=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);l=new we(new Ms(i,g,48),c),l.rotation.x=-Math.PI/2,l.position.z=g/2}else if(t.kind==="ball"){l=new Gn;let g=new we(new ti(i,i,o-i,64),c);g.rotation.x=Math.PI/2,g.position.z=i+(o-i)/2;let p=new we(new Wi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),c);p.rotation.x=Math.PI/2,p.position.z=i,l.add(g,p)}else l=new we(new ti(i,i,o,64),c),l.rotation.x=Math.PI/2,l.position.z=o/2;let a=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new we(new ti(a,a,f,32),new Sn({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=o+f/2,this.tool.add(l,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Gn;for(let e of t){let i=e.track;if(!i)continue;let s=[],o=[];for(let l=4;l<i.length;l+=4)(i[l+3]>0?s:o).push(i[l-4],i[l-3],i[l-2]+.02,i[l],i[l+1],i[l+2]+.02);let c=(l,a,f)=>{if(!l.length)return;let d=new He;d.setAttribute("position",new ze(l,3));let g=new bs(d,new Qn({color:a,transparent:!0,opacity:f}));g.renderOrder=3,this.paths.add(g)};c(s,kn[e.kind]||"#1abc9c",.75),c(o,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function IM(){return new Promise((n,t)=>{let e=indexedDB.open(CM,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function zu(n,t){let e=await IM();return new Promise((i,s)=>{let o=e.transaction("kv",n),c=t(o.objectStore("kv"));o.oncomplete=()=>{e.close(),i(c?.result)},o.onerror=o.onabort=()=>{e.close(),s(o.error)}})}function RM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function NM(){try{if(await os("migrated"))return;let n=await new Promise(t=>{let e=indexedDB.open(PM,1);e.onupgradeneeded=()=>{e.transaction.abort(),t(null)},e.onsuccess=()=>t(e.result),e.onerror=e.onblocked=()=>t(null)});if(n)try{let t=i=>new Promise(s=>{let o=n.transaction("kv","readonly").objectStore("kv").get(i);o.onsuccess=()=>s(o.result),o.onerror=()=>s(void 0)}),e=(await t("recent")||[]).filter(Oc);for(let i of e){let s=await t(`part:${i.key}`);s&&await rs(`part:${i.key}`,s)}e.length&&!Array.isArray(await os("recent"))&&await rs("recent",e)}finally{n.close()}await rs("migrated",!0)}catch{}}async function Cm(){await NM();let n=await os("recent");if(Array.isArray(n))return n.filter(Oc);let t=await os("last");if(!t?.bytes)return[];let e=Fc(t.name,t.bytes);await rs(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await rs("recent",i),await Dc("last"),i}async function Pm(n,t,e=Fc(n.name,n.bytes)){await rs(`part:${e}`,n);let i=LM(n.name,n.bytes);t.some(c=>c.key===i)&&await Dc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(c=>c.key!==e&&c.key!==i)];for(let c of s.slice(Tm))await Dc(`part:${c.key}`);let o=s.slice(0,Tm);return await rs("recent",[...o,...(await Am()).filter(c=>!Oc(c))]),o}async function Vu(n,t){await Dc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await rs("recent",[...e,...(await Am()).filter(i=>!Oc(i))]),e}var CM,PM,os,rs,Dc,Tm,Oc,Am,Fc,LM,Im=ce(()=>{CM="nccut2d",PM="nccam";os=n=>zu("readonly",t=>t.get(n)).catch(()=>null),rs=(n,t)=>zu("readwrite",e=>e.put(t,n)).catch(()=>{}),Dc=n=>zu("readwrite",t=>t.delete(n)).catch(()=>{}),Tm=10,Oc=n=>/\.(dxf|svg|pdf|ai)$/i.test(n?.name||""),Am=async()=>{let n=await os("recent");return Array.isArray(n)?n:[]},Fc=(n,t)=>`${n}|${t.byteLength}|${RM(t)}`;LM=(n,t)=>`${n}|${t.byteLength}`});function Rm(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=OM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Lm(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Nm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,o=Rm(e.getAttribute("width")),c=Rm(e.getAttribute("height")),l=s?i[2]:o?.user??0,a=s?i[3]:c?.user??0,f=o&&s?o.mm/i[2]:c&&s?c.mm/i[3]:o?o.mm/o.user:25.4/96,d=o&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",g=document.createElement("div");g.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(l&&p.setAttribute("width",String(l)),a&&p.setAttribute("height",String(a))),g.appendChild(p),document.body.appendChild(g);let x=[],y={},b=v=>{y[v]=(y[v]||0)+1};try{BM(p);let v=s?i[3]:a||p.getBBox().height,_=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let A of _){if(A.closest(FM))continue;let P=getComputedStyle(A);if(P.display==="none"||P.visibility==="hidden")continue;let S=A.nodeName.toLowerCase();if(S==="text"){b("text");continue}if(S==="image"){b("image");continue}let L=P.stroke!=="none"&&parseFloat(P.strokeOpacity)!==0?Lm(P.stroke):null,E=P.fill!=="none"&&parseFloat(P.fillOpacity)!==0?Lm(P.fill):null;if(!L&&!E)continue;let C=A.getCTM();if(!C)continue;let w=UM(A);for(let D of kM(A,S)){let U=D.pts.map(([k,z])=>[(C.a*k+C.c*z+C.e)*f,(v-(C.b*k+C.d*z+C.f))*f]),N=cs(U,D.closed);N.length<2||x.push({pts:N,closed:D.closed&&N.length>2,color:L||E,layer:w,filled:!!E})}}}finally{g.remove()}return{shapes:x,units:d,skipped:y}}function UM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function BM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",o=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,c=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||c.setAttribute(f.name,f.value);let l=parseFloat(i.getAttribute("x"))||0,a=parseFloat(i.getAttribute("y"))||0;if(c.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${l} ${a})`),o&&!o.contains(i)){let f=o.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:o.innerHTML}):o.cloneNode(!0);f.removeAttribute("id"),c.appendChild(f)}i.replaceWith(c)}}}function kM(n,t){switch(t){case"path":try{return Gc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[hn(n,"x1"),hn(n,"y1")],[hn(n,"x2"),hn(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=hn(n,"r");return e>0?[{pts:ca(hn(n,"cx"),hn(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=hn(n,"rx"),i=hn(n,"ry");if(!(e>0&&i>0))return[];let s=ha(hn(n,"cx"),hn(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=hn(n,"x"),i=hn(n,"y"),s=hn(n,"width"),o=hn(n,"height");if(!(s>0&&o>0))return[];let c=n.hasAttribute("rx")?hn(n,"rx"):hn(n,"ry"),l=n.hasAttribute("ry")?hn(n,"ry"):c;if(c=Math.min(c,s/2),l=Math.min(l,o/2),!(c>0))return[{pts:[[e,i],[e+s,i],[e+s,i+o],[e,i+o],[e,i]],closed:!0}];let a=Math.max(c,l),f=(g,p,x)=>Bs(0,0,a,x,x+Math.PI/2,!0).map(([y,b])=>[g+y/a*c,p+b/a*l]),d=[...f(e+s-c,i+o-l,0),...f(e+c,i+o-l,Math.PI/2),...f(e+c,i+l,Math.PI),...f(e+s-c,i+l,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var OM,FM,hn,Dm=ce(()=>{Ic();OM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},FM="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";hn=(n,t)=>parseFloat(n.getAttribute(t))||0});function Fm(n){return Om||=(async()=>{let t=async o=>{let c=await fetch(n.file(`lib/${o}`));if(!c.ok)throw new Error(`lib/${o}: ${c.status}`);return URL.createObjectURL(new Blob([await c.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw Om=null,t})}var Om,Um=ce(()=>{Om=null});function Uc(n,t,e){if(n=String(n??""),zM.test(n))return null;n=n.replace(/,/g,".");var i=HM(n,t,e);return i!==null?i:VM(n,t,e)}function Bm(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function VM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Bm(e),o=t?25.4:1,c=0,l=function(){for(;i[c]===" ";)c++},a=function(){var x=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(c));if(!x||+x[2]==0)return null;c+=x[0].length;var y=x[1]!=null?x[1]/x[2]:parseFloat(x[3]);return x[4]?Object.prototype.hasOwnProperty.call(s,x[4])?{v:y*s[x[4]],d:1}:null:{v:y,d:0}},f,d=function(x){if(l(),!x&&(i[c]==="-"||i[c]==="+")){var y=i[c++]==="-",b=d(!0);return b&&{v:y?-b.v:b.v,d:b.d}}if(i[c]!=="(")return a();c++;var v=f();return l(),!v||i[c]!==")"?null:(c++,v)},g=function(){for(var x=d();;){l();var y=i[c];if(y!=="*"&&y!=="/")return x;c++;var b=d();if(!x||!b)return null;if(y==="*"){if(x.d+b.d>1)return null;x={v:x.v*b.v,d:x.d+b.d}}else{if(b.d||b.v===0)return null;x={v:x.v/b.v,d:x.d}}}};f=function(){for(var x=g();;){l();var y=i[c];if(y!=="+"&&y!=="-")return x;c++;var b=g();if(!x||!b)return null;x.d!==b.d&&(x.d?b={v:b.v*o,d:1}:x={v:x.v*o,d:1}),x={v:y==="+"?x.v+b.v:x.v-b.v,d:x.d}}};var p=f();return l(),!p||c<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/o:p.v).toFixed(t?4:3))}function HM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var o=parseFloat(s[2]),c;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;c=o+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;c=o/+s[5]}else c=o;s[1]==="-"&&(c=-c);var l=Bm(e),a=s[6];if(!a)return c;if(!Object.prototype.hasOwnProperty.call(l,a))return null;var f=c*l[a],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function Gu(n,t){return parseFloat(n.toFixed(t?4:3))}function GM(n,t){return t?n/Hu:n}function XM(n,t){if(!t)return n;for(var e=n*Hu,i=Gu(n,!0),s=0;s<=4;s++){var o=parseFloat(e.toFixed(s));if(Gu(o/Hu,!0)===i)return o}return e}function km(n,t){return String(Gu(GM(n,t),t))}function zm(n,t,e){var i=Uc(n,t,e);return i==null?null:XM(i,t)}function Vm(n,t){return n==="length"?t?{step:.0625,fine:.005}:{step:1,fine:.1}:n==="feed"?t?{step:5,fine:.5}:{step:100,fine:10}:{step:1,fine:.1}}function Hm(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(l){return l&&l.getAttribute&&l.tagName==="INPUT"&&l.getAttribute("data-unit")?l:null}function s(l){var a=Uc(l.value,e(),l.getAttribute("data-unit"));a==null||String(a)===l.value.trim()||(l.value=a,l.dispatchEvent(new Event("input",{bubbles:!0})))}function o(l){var a=i(l.target);a&&s(a)}function c(l){var a=i(l.target);if(!(!a||a.disabled||a.readOnly)){if(l.key==="Enter"){s(a);return}if(!(t.arrows===!1||l.key!=="ArrowUp"&&l.key!=="ArrowDown")&&!(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("nc-step"))){var f=e(),d=Uc(a.value,f,a.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var g=Vm(a.getAttribute("data-unit"),f),p=parseFloat(a.getAttribute("data-step")),x=p>0?p:g.step,y=l.ctrlKey||l.metaKey?.001:l.shiftKey?x*10:l.altKey?g.fine:x;a.hasAttribute("data-integer")&&(y=Math.max(1,y));var b=d+(l.key==="ArrowUp"?y:-y),v=parseFloat(a.getAttribute("data-min")!=null?a.getAttribute("data-min"):a.getAttribute("min"));if(isFinite(v)&&b<v){if(!Number.isInteger(v)){l.preventDefault();return}b=v}b=parseFloat(b.toFixed(f?4:3)),l.preventDefault(),String(b)!==a.value&&(a.value=b,a.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(a))}}}return n.addEventListener("blur",o,!0),n.addEventListener("keydown",c,!0),function(){n.removeEventListener("blur",o,!0),n.removeEventListener("keydown",c,!0)}}function Gm(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(N,k,z){var B=N.getAttribute(k)!=null?N.getAttribute(k):N.getAttribute(z),W=B==null||B===""?NaN:parseFloat(B);return isFinite(W)?W:null}function o(N){var k=i(),z=t.stepOf&&t.stepOf(N,k)||{step:s(N,"data-step","step"),min:s(N,"data-min","min"),max:s(N,"data-max","max")};return{step:z.step>0?z.step:Vm(N.getAttribute("data-unit"),k).step,min:z.min==null?-1/0:z.min,max:z.max==null?1/0:z.max,blankOk:!!z.blankOk||N.hasAttribute("data-blank-ok")}}function c(N){var k=N.value.trim();if(!k)return null;var z=N.getAttribute("data-unit")?Uc(k,i(),N.getAttribute("data-unit")):Number(k.replace(",","."));return z==null||!isFinite(z)?null:z}function l(N){var k=String(N);return k.indexOf(".")<0?0:k.length-k.indexOf(".")-1}function a(N,k){N.dispatchEvent(new Event(k,{bubbles:!0}))}function f(N,k,z){if(N.disabled||N.readOnly)return!1;var B=o(N),W=B.step*(z||1),Z=c(N);if(Z==null&&k<0&&B.blankOk)return!1;Z==null&&(Z=0);var Q=(k>0?Math.floor(Z/W+1e-6)+1:Math.ceil(Z/W-1e-6)-1)*W;if(!isFinite(Q))return!1;Q=Math.min(B.max,Math.max(B.min,Q));var V=String(Number(Q.toFixed(l(B.step)+2)));return V===N.value.trim()?!1:(N.value=V,a(N,"input"),!0)}function d(N,k){if(N===k||/^(SELECT|BUTTON|TEXTAREA|INPUT)$/.test(N.tagName))return"";if(N.nodeType===3)return N.nodeValue;for(var z="",B=N.firstChild;B;B=B.nextSibling)z+=d(B,k);return z}function g(N){var k=N.input,z="",B=k.labels&&k.labels.length?k.labels[0]:N.el.closest&&N.el.closest("label");B&&(z=d(B,N.el));var W=!z.trim()&&k.getAttribute("aria-labelledby");return W&&(z=W.split(/\s+/).map(function(Z){var Q=Z&&e.getElementById(Z);return Q?d(Q,N.el):""}).join(" ")),z.trim()||(z=k.getAttribute("aria-label")||""),z.replace(/\s+/g," ").trim()||"value"}function p(N,k){N.getAttribute("aria-label")!==k&&N.setAttribute("aria-label",k)}function x(N){var k=N.input,z=o(k),B=c(k),W=k.disabled||k.readOnly,Z=t.nameOf&&t.nameOf(k)||g(N);N.minus.disabled=W||(B!=null?B<=z.min+1e-9:z.blankOk),N.plus.disabled=W||B!=null&&B>=z.max-1e-9,N.el.classList.toggle("is-disabled",!!k.disabled),N.el.classList.toggle("is-readonly",!!k.readOnly),p(N.minus,"Decrease "+Z),p(N.plus,"Increase "+Z)}var y=null,b=null,v=null,_=!1;function A(N){a(N,"change"),t.onCommit&&t.onCommit(N)}function P(){if(y&&(clearTimeout(y),y=null),b){var N=b;b=null,N.value!==v&&A(N)}}function S(){if(b&&!_){var N=b;y&&(clearTimeout(y),y=null),b=null,N.value!==v&&(N.value=v,a(N,"input"));return}P()}function L(N,k,z){var B=e.createElement("button");return B.type="button",B.className="nc-step-btn",B.textContent=N,B.tabIndex=-1,B.addEventListener("pointerdown",function(W){if(!(W.button!==0||B.disabled)){W.preventDefault(),P(),b=z,v=z.value,_=!1,f(z,k);var Z=400,Q=function(){if(_=!0,!f(z,k))return P();Z=Math.max(50,Z*.8),y=setTimeout(Q,Z)};y=setTimeout(Q,Z)}}),B.addEventListener("pointerup",P),B.addEventListener("pointerleave",P),B.addEventListener("pointercancel",S),B.addEventListener("contextmenu",function(W){W.preventDefault()}),B.addEventListener("click",function(W){W.detail===0&&!B.disabled&&f(z,k)&&A(z)}),B}function E(N){N.key!=="ArrowUp"&&N.key!=="ArrowDown"||(N.preventDefault(),f(N.target,N.key==="ArrowUp"?1:-1,N.shiftKey?10:1)&&A(N.target))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var C=e.createElement("style");C.id="nc-step-css",C.textContent=WM,e.head.appendChild(C)}var w=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(N){if(!(N.parentNode&&N.parentNode.classList&&N.parentNode.classList.contains("nc-step"))){var k={el:e.createElement("div"),input:N,minus:L("\u2212",-1,N),plus:L("+",1,N)};k.el.className="nc-step",N.parentNode.insertBefore(k.el,N),k.el.appendChild(k.minus),k.el.appendChild(N),k.el.appendChild(k.plus),N.addEventListener("keydown",E),w.push(k)}});function D(){w.forEach(x)}function U(N){for(var k=N&&N.target,z=0;z<w.length;z++)if(w[z].input===k){x(w[z]);return}D()}return n.addEventListener("input",U),n.addEventListener("change",D),D(),{refresh:D,unwire:function(){P(),n.removeEventListener("input",U),n.removeEventListener("change",D),w.forEach(function(N){N.input.removeEventListener("keydown",E),N.el.parentNode.insertBefore(N.input,N.el),N.el.parentNode.removeChild(N.el)}),w=[]}}}var Hu,zM,WM,Xm=ce(()=>{Hu=25.4;zM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;WM='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step.is-readonly .nc-step-btn{visibility:hidden}.nc-step>input{flex:1 1 0;min-width:0;width:0;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}'});var Wm={};Wu(Wm,{mountApp:()=>$M});function $M(n,t,e){let i={get:async O=>{let H=await fetch(t.base+O);if(!H.ok)throw new Error(`${O}: ${H.status}`);return H.json()},post:(O,H)=>fetch(t.base+O,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)}),put:(O,H)=>fetch(t.base+O,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(H)})},s="/api/plugins/com.tmuka.nccut2d/settings",o={},c=O=>l({tabs:{...o.tabs,[O]:a.job.tabs[O]}}),l=async O=>{let H={...o,...O};try{let ut=await i.put(s,H);if(!ut.ok)throw new Error(`ncSender said ${ut.status}`);return o=H,!0}catch(ut){return console.warn("[ncCut2D] settings save failed:",ut),!1}},a={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,orient:{turn:0,fx:!1,fy:!1},scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},f=new Nc,d=O=>!!O.toolNumber&&(!a.slots||O.toolNumber<=a.slots),g=(O,H)=>ds.num(O,a.units,H),p=(O,H)=>ds.len(O,a.units,H),x=()=>a.units==="in",y=O=>km(O,x()),b=O=>{let H=zm(O.value,x());return H!=null&&Number.isFinite(H)&&H>0?H:null},v=0,_=fm(t.base).then(O=>{a.safeZCommand=O});(async()=>{let[O,H,ut,ct,et,ft]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);o=et&&typeof et=="object"?et:{};try{let It=(Array.isArray(ft)?ft:ft?.plugins||[]).find(zt=>zt.id==="com.tmuka.spoilboard-toolbox");if(It&&It.enabled!==!1){let zt=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),$t=parseFloat(zt?.stockT);a.stockT=$t>0?$t*(zt.units==="imperial"?25.4:1):0}}catch{a.stockT=0}a.saveToFm=!!o.saveToFileManager,a.units=ds.unitsFrom(O?.unitsPreference),a.numbering=O?.tool?.numbering==="toolId"?"toolId":"slot",a.slots=Math.max(0,Number(O?.tool?.count)||0);let Ht=O?.tool?.probe?Number(O?.tool?.probeToolNumber)||99:null,ge=Number(O?.safeZHeight);a.safeZ=Number.isFinite(ge)?ge:null,a.tools=Uf(Array.isArray(H)?H:H?.tools),a.numbering=Ff(a.numbering,a.tools,a.slots,Ht);let T=ut?.settings||{},X=It=>{let zt=parseFloat(T[It]?.value);return Number.isFinite(zt)&&zt>0?zt:null},tt=ct?.machineState,K=!!T[395]||/grblhal/i.test(ct?.greetingMessage||""),rt=tt?.connected&&tt?.status==="Idle"&&(!ct?.senderStatus||ct.senderStatus==="idle"),wt=K&&rt?Bf(await dm({base:t.base})):[];a.limits={...kf(T,wt),maxFeed:Math.min(X("110")||1/0,X("111")||1/0,1/0),maxPlunge:X("112")||void 0},Number.isFinite(a.limits.maxFeed)||delete a.limits.maxFeed;let Tt=Math.min(X("120")||1/0,X("121")||1/0);Number.isFinite(Tt)&&(a.limits.accel=Tt),a.maxRapid=Math.min(X("110")||5e3,X("111")||5e3),X("130")&&X("131")&&(a.travel={x:X("130"),y:X("131"),z:X("132")}),a.connected=!!ct?.machineState?.connected,vt(),a.recent=await Cm(),a.recent.length&&!a.a&&!a.loading&&Q(a.recent[0].key)})();let A=0,P=/\.(dxf|svg|pdf|ai)$/i;async function S(O,H=null){if(!O&&!H)return;let ut=++A,ct=()=>ut!==A,et=H?H.name:O.name;if(!P.test(et)){a.error=/\.(step|stp|stl|3mf)$/i.test(et)?"That\u2019s a 3D part: open it in ncCAM. ncCut2D reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",vt();return}a.fileName=et,a.loading=`Reading ${et}\u2026`,a.error="",a.plan=null,a.result=null,a.a=null,a.part=null,a.sel=new Set,a.step=1,a.maxStep=1,vt();try{let ft=H?H.bytes:await O.arrayBuffer();if(ct())return;let Ht=Fc(et,ft);if(!H&&a.recent.some(K=>K.key===Ht)){let K=await os(`part:${Ht}`);if(ct())return;K?.bytes&&V(K.bytes,ft)&&(H={...K,bytes:ft})}let ge=et.split(".").pop().toLowerCase(),T;if(ge==="dxf"?T=Yc(new TextDecoder().decode(ft)):ge==="svg"?T=Nm(new TextDecoder().decode(ft)):T=await $c(new Uint8Array(ft.slice(0)),await Fm(t)),ct())return;let X=ju(T.shapes);if(!X.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let tt=Object.entries(T.skipped||{}).filter(([,K])=>K>0).map(([K,rt])=>`${rt} ${K}`);if(a.info={units:T.units,notes:tt.length?`Not drawn: ${tt.join(", ")} (convert text and hatches to curves to cut them).`:""},a.raw=X.shapes,a.bytes=ft.slice(0),a.partKey=Ht,a.scale=H?.scale||1,a.orient={turn:0,fx:!1,fy:!1,...H?.orient},await L(H?.job),ct())return;Z()}catch(ft){if(ct())return;a.error=ft.message||String(ft),a.fileName="",a.a=null}a.loading="",vt()}async function L(O){let H=a.orient,ut=a.scale===1&&!H.turn&&!H.fx&&!H.fy,ct=([K,rt])=>{let wt=H.fx?-K:K,Tt=H.fy?-rt:rt;for(let It=0;It<H.turn;It++)[wt,Tt]=[-Tt,wt];return[wt*a.scale,Tt*a.scale]},[et,ft]=ct([1,0]),[Ht,ge]=ct([0,1]),T=ut?a.raw:Ju(a.raw,[et,ft,Ht,ge,0,0]),X=a.groups;if(a.a=Ac(T),a.groups=Nu(a.a),O?.groups&&X?.length){let K={};for(let rt of a.groups){let wt=X.find(Tt=>Tt.idx.includes(rt.idx[0]));wt&&O.groups[wt.key]&&(K[rt.key]=O.groups[wt.key])}O={...O,groups:K}}await e("load",{shapes:T});let tt=om(a.a,null);if(o.tabs)for(let K of["count","height","length"])o.tabs[K]>0&&(tt.tabs[K]=o.tabs[K]);(o.zeroZ==="top"||o.zeroZ==="bed")&&(tt.zero.z=o.zeroZ),O?.material&&(O={...O,material:ro(O.material)}),a.job=O?{...tt,...O,stock:{...tt.stock,...O.stock,...O.stock?.fit!==!1?{width:tt.stock.width,depth:tt.stock.depth}:{}},groups:O.groups||{},shapes:O.shapes||{}}:tt;for(let K of Object.keys(a.job.shapes))+K>=a.a.shapes.length&&delete a.job.shapes[K];a.sel=new Set([...a.sel].filter(K=>K<a.a.shapes.length)),await w()}let E=Promise.resolve();function C(O){return E=E.then(async()=>{a.loading="Resizing the drawing\u2026",vt();try{a.scale=O,a.result=null,a.maxStep=Math.min(a.maxStep,3),await L(a.job),Z()}catch(H){a.error=H.message||String(H)}a.loading="",vt()}),E}async function w(O=!1){if(!a.a||!(a.job?.stock.thickness>0)){a.plan=null,a.part=null,vt();return}let H=++v;a.planning=!0,O&&(a.result=null),vt(),O&&await _;let ut=performance.now();try{let ct=await e("plan",{tools:a.tools,job:{...a.job,units:a.units},limits:a.limits,paths:O,gcodeOptions:{name:a.fileName,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}});if(H!==v)return;a.slow=N(performance.now()-ut,O)??(O?null:a.slow),a.plan=ct.plan,a.part=ct.part,Z(),O&&(a.result=ct,a.simChecks=null)}catch(ct){H===v&&(a.error=ct.message||String(ct))}H===v&&(a.planning=!1,vt())}let D={plan:6e3,paths:15e3,tip:5e3},U=()=>{let O=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,H=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return O&&H};function N(O,H){return!U()||O<(H?D.paths:D.plan)?null:`${H?"Making the toolpaths":"Planning"} took ${Math.round(O/1e3)} s on this small computer. ncCut2D runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function k(O,H=""){return`<div class="ncc-busy" ${H?`style="${H}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${ie(O)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): ncCut2D works there, usually several times faster.</div></div></div>`}let z=null,B=setInterval(()=>{if(!n.isConnected){clearInterval(B);return}if(!(a.loading||a.planning||a.result&&!a.simChecks&&a.step===4)){z=null;return}z??=performance.now();let H=performance.now()-z,ut=Math.floor(H/1e3);n.querySelectorAll("[data-elapsed]").forEach(ct=>{ct.textContent=ut>=2?` ${ut} s`:""}),H>=D.tip&&U()&&n.querySelectorAll("[data-slowtip]").forEach(ct=>{ct.hidden=!1})},500),W=null;function Z(){if(!a.bytes||!a.job)return;clearTimeout(W);let O={name:a.fileName,bytes:a.bytes,job:a.job,scale:a.scale,orient:a.orient,savedAt:Date.now()},H=a.partKey,ut=a.recent[0]?.key!==H;W=setTimeout(async()=>{a.recent=await Pm(O,a.recent,H),ut&&vt()},400)}async function Q(O){let H=await os(`part:${O}`);if(H?.bytes)return S(null,H);a.recent=await Vu(O,a.recent),a.error="That drawing is no longer kept in this browser.",vt()}function V(O,H){if(O.byteLength!==H.byteLength)return!1;let ut=new Uint8Array(O),ct=new Uint8Array(H);for(let et=0;et<ut.length;et++)if(ut[et]!==ct[et])return!1;return!0}function j(){let O=a.bytes?a.partKey:null;return a.recent.filter(H=>H.key!==O)}function Y(O){let H=(Date.now()-O)/864e5;return H<1?"today":H<2?"yesterday":H<30?`${Math.floor(H)} days ago`:new Date(O).toLocaleDateString()}let ot=null,yt=(O,H)=>O.dataset.tabcount!==void 0?{step:1,min:1,max:12}:O.dataset.tabsize?H?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:O.dataset.chamfersize!==void 0?H?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:H?.0625:1,min:0};function vt(){if(!n.isConnected)return;let O=n.querySelector("[data-keep-scroll]"),H=O?O.scrollTop:0,ut=n.querySelector(".ncc-body"),ct=ut&&n.dataset.step===String(a.step)?ut.scrollTop:0;n.dataset.step=a.step;let et=a.step,ft=[a.a?"Give the stock\u2019s thickness, then choose how each kind of shape is cut and how deep.":"Drop a drawing. ncCut2D groups alike shapes so you choose each kind once.","Pick the material. ncCAM sets the speeds, feeds and depth of each pass.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][et-1],Ht=[a.a?"What to cut":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",a.simChecks&&!a.simChecks.ok?"Check the warnings":"Ready to cut"][et-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">ncCut2D<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">DXF, SVG, PDF or AI to G-code</div></div>
        <div class="ncc-steps">${YM.map((tt,K)=>{let rt=K+1,wt=rt===et?"on":rt<a.maxStep||rt<et?"done":"";return`<button class="ncc-step ${wt}" type="button" data-go="${rt}" ${rt<=a.maxStep?"":"disabled"}><span class="ncc-num">${wt==="done"?"\u2713":rt}</span>${ie(tt)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${We.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${ie(Ht)}</h1><p class="ncc-lede">${ie(ft)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${a.connected?"ok":""}"></span>${a.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${et===3?"fixed":""}">${[dt,Ge,At,Dt][et-1]()}</div>
        <div class="ncc-foot">${Bt()}</div>
      </section>
      ${a.toast?`<div class="ncc-toast" role="status">${ie(a.toast)}</div>`:""}`;let ge=n.querySelector("[data-keep-scroll]");ge&&(ge.scrollTop=H),ot&&ot.unwire(),ot=Gm(n,{selector:"input[data-unit], input[data-tabcount]",imperial:x,stepOf:yt});let T=n.querySelector("[data-viewer]");if(T){T.replaceWith(f.el);let tt=a.loading||et===4&&!a.result?k(a.loading||"Making toolpaths\u2026"):"";f.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach(K=>K.remove()),f.el.insertAdjacentHTML("beforeend",(et===4?te():"")+tt),f.fit(),et===2&&mt(),et===3&&Nt(),et===4&&a.result&&it()}let X=n.querySelector(".ncc-body");X&&ct&&(X.scrollTop=ct)}function Bt(){let O=`<button class="ncc-back" type="button" data-go="${a.step-1}" ${a.step>1?"":"disabled"}>Back</button>`;if(a.step===1){let ut=a.a?a.job?.stock.thickness>0?a.plan&&!a.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${O}${ut?`<span class="ncc-foot-note">${ut}</span>`:""}<button class="ncc-next" type="button" data-go="2" ${a.plan&&a.plan.ops.length&&!a.loading&&!a.planning?"":"disabled"}>Next: Stock ${We.next}</button>`}if(a.step===2)return`${O}<button class="ncc-next" type="button" data-go="3">Next: Operations ${We.next}</button>`;if(a.step===3){let ut=a.plan&&a.plan.ops.some(ct=>ct.enabled);return`${O}<button class="ncc-next" type="button" data-go="4" ${ut&&!a.planning?"":"disabled"}>Make toolpaths ${We.next}</button>`}let H=a.simChecks&&!a.simChecks.ok;return`${O}${H?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next" type="button" data-act="load" ${a.result&&a.simChecks&&!H?"":"disabled"}>${We.load}Load into ncSender</button>`}let Lt={outside:kn.cutout,inside:kn.inside,pocket:kn.pocket,online:kn.online,vcarve:kn.vcarve,off:"#8a94a3"},Wt=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function dt(){if(!a.a&&!a.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${We.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${Wt}" data-file hidden></label>
        ${a.error?`<div class="ncc-hint bad" style="max-width: 520px">${We.warn}<span>${ie(a.error)}</span></div>`:""}
        ${j().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${j().map(H=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${ie(H.key)}"><span class="ncc-file-name">${ie(H.name)}</span><span class="ncc-file-sub">${Y(H.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${ie(H.key)}" aria-label="Forget ${ie(H.name)}" title="Forget">${We.close}</button></div>`).join("")}</div>`:""}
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
          ${j().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${a.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${j().map(H=>`<option value="${ie(H.key)}">${ie(H.name)} \xB7 ${Y(H.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${Wt}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${O?Ct():k(a.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Click a shape to choose its cut on its own; shift-click for more. ${pt()}</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${O?`${Fe()}${Ee()}${de()}${Me()}${tn(!0)}`:""}
      </div>`}let pt=()=>["outside","inside","pocket","online","vcarve","off"].map(O=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${Lt[O]}"></span> ${ie(Tc[O])}</span>`).join(" ");function Ct(){let O=a.a,[H,ut]=O.size,ct=Math.max(H,ut)*.03+1,et=Rr(a.groups),ft=O.shapes.map((T,X)=>X).sort((T,X)=>(O.areas[X]||0)-(O.areas[T]||0)),Ht=Math.max(H,ut)/500,ge=ft.map(T=>{let X=O.shapes[T],tt=is(O,a.job,T,et),K=X.pts.map((It,zt)=>`${zt?"L":"M"}${It[0].toFixed(3)} ${(ut-It[1]).toFixed(3)}`).join("")+(O.loops[T]?"Z":""),rt=Lt[tt.cut],wt=a.sel.has(T),Tt=tt.cut==="pocket"&&O.loops[T]?`fill="${rt}" fill-opacity="0.22"`:O.loops[T]?'fill="transparent"':'fill="none"';return`<path d="${K}" data-shape="${T}" stroke="${wt?"var(--color-accent)":rt}" stroke-width="${(wt?3:1.4)*Ht}" ${tt.cut==="off"?`stroke-dasharray="${4*Ht} ${3*Ht}"`:""} ${Tt} vector-effect="non-scaling-stroke" style="cursor: pointer"><title>${ie(Ot(T))} \xB7 ${ie(Tc[tt.cut])}${Qt(tt)}</title></path>`}).join("");return`<svg viewBox="${-ct} ${-ct} ${H+2*ct} ${ut+2*ct}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">${ge}</svg>`}let Qt=O=>O.cut==="off"?"":O.depth===null||O.depth===void 0?" \xB7 through":` \xB7 ${p(O.depth)} deep`;function Ot(O){let H=a.a,ut=H.circles[O];if(!H.loops[O])return"Line";if(ut)return`\xD8${p(2*ut.r)} circle`;let ct=Hc([H.shapes[O]]);return`${g(ct.w)} \xD7 ${p(ct.h)} shape`}function Kt(O){let H=O.idx.length,ut=H>1?`${H} \xD7 `:"";if(O.kind==="outline")return H>1?`Outline (${H} shapes joined)`:"Outline";if(O.kind==="line")return H>1?`${H} lines`:"A line";if(O.kind==="counterbore"){let{sizes:ct,step:et,last:ft}=O.label;return`${ut}\xD8${p(ct[et])} ${ft?"hole through the":et?"inner step of the":"outer step of the"} counterbore${H>1?"s":""} (${ct.map(Ht=>g(Ht)).join(" / ")})`}return O.kind==="circle"?`${ut}\xD8${p(O.label.d)} circle${H>1?"s":""}`:`${ut}${g(O.label.w)} \xD7 ${p(O.label.h)} ${O.kind==="rect"?"rectangle":"shape"}${H>1?"s":""}`}let Oe={outside:"Outer",inside:"Inner",pocket:"Clear",online:"On line",vcarve:"V-carve",off:"Off"},re=O=>O?["outside","inside","pocket","online","vcarve","off"]:["online","vcarve","off"];function fe(O,H,ut){let ct=re(ut).map(Ht=>`<label class="${H.cut===Ht?"sel":""}" title="${ie(Tc[Ht])}"><input type="radio" name="cut-${ie(O)}" value="${Ht}" data-cut="${ie(O)}" ${H.cut===Ht?"checked":""}>${ie(Oe[Ht])}</label>`).join(""),et=H.depth===null||H.depth===void 0,ft=H.cut==="off"?"":`${H.cut==="vcarve"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${ie(O)}" ${et?"checked":""}> Through</label>`}
      ${et&&H.cut!=="vcarve"?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${a.units})" data-depth="${ie(O)}" value="${y(H.depth)}"><span class="ncc-unit">${a.units} deep</span>`}`;return`<div class="ncc-choose"><div class="ncc-cutseg" role="radiogroup" aria-label="Cut">${ct}</div>${ft}</div>`}function Me(){let O=Rr(a.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${a.groups.map(ut=>{let ct=is(a.a,a.job,ut.idx[0],O),et=ut.idx.filter(ft=>a.job.shapes[ft]).length;return`<div class="ncc-decide" data-hover="${ie(ut.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${Lt[ct.cut]}"></span>${ie(Kt(ut))}${et?`<small> \xB7 ${et} set on ${et>1?"their":"its"} own</small> <button type="button" class="ncc-link" data-act="group-reset" data-group="${ie(ut.key)}">Reset</button>`:""}</div>
        ${fe(ut.key,ct,ut.kind!=="line")}
      </div>`}).join("")}</div>`}function de(){if(!a.sel.size)return"";let O=[...a.sel],H=Rr(a.groups),ut=is(a.a,a.job,O[0],H),ct=O.every(ft=>a.a.loops[ft]),et=O.some(ft=>a.job.shapes[ft]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${O.length>1?`${O.length} shapes selected`:ie(Ot(O[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${fe("sel",ut,ct)}
        ${et?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function Ee(){let O=a.job.stock.thickness,H=O?y(O):"";return`<div class="ncc-card ${O?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${O?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${a.units})" data-thick data-blank-ok value="${H}" placeholder="?"><span class="ncc-unit">${a.units}</span>${a.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${y(a.stockT)} ${a.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${y(a.stockT)} ${a.units}">Stock</button>`:""}</div></div>
      </div>`}function Fe(){let O=a.a,H=Hc(a.raw),ut=a.info?.units==null||a.info?.units==="unitless",ct=Math.round(a.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((et,ft)=>`<div class="ncc-field"><label for="ncc-size${ft}">${et} (${a.units})</label><input id="ncc-size${ft}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${ft}" value="${y(O.size[ft])}"></div>`).join("")}</div>
        <div class="ncc-seg" style="padding: 3px; margin-top: 8px" role="group" aria-label="Turn or flip the drawing">
          <button type="button" data-orient="turn" title="Turn the drawing a quarter turn counter-clockwise (swaps X and Y)">${a.orient.turn?`Turned ${a.orient.turn*90}\xB0`:"Turn 90\xB0"}</button>
          <button type="button" class="${a.orient.fx?"sel":""}" data-orient="fx" title="Mirror the drawing left to right (X)">Flip X</button>
          <button type="button" class="${a.orient.fy?"sel":""}" data-orient="fy" title="Mirror the drawing front to back (Y)">Flip Y</button>
        </div>
        <div class="ncc-row-sub">${ct===100?"As drawn":`Scaled to ${ct}%`}${a.info?.units?` \xB7 the file says ${ie(a.info.units)}`:""}.${ct!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${ut&&ct===100&&Math.max(H.w,H.h)<50?`<div class="ncc-hint">${We.info}<span>Only ${g(Math.max(H.w,H.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${a.info?.notes?`<div class="ncc-hint">${We.info}<span>${ie(a.info.notes)}</span></div>`:""}
      </div>`}function tn(){let O=a.slow?`<div class="ncc-hint">${We.info}<span>${ie(a.slow)}</span></div>`:"";return a.plan?O+a.plan.warnings.map(H=>`<div class="ncc-hint ${H.kind==="notool"?"bad":""}">${H.kind==="notool"?We.warn:We.info}<span>${ie(H.text)}</span></div>`).join(""):O}let Pe=null;function Ge(){let O=a.job,H=a.plan?.stock||Cc(a.a,O),ut=Object.entries(us).map(([et,ft])=>`<button class="ncc-pick ncc-mat ${O.material===et?"sel":""}" type="button" data-material="${et}"><span class="ncc-mat-swatch" style="background: ${Lr[et]}"></span>${ie(ft.name)}<small>${ie(ft.note)}</small></button>`).join(""),ct=(et,ft,Ht)=>`<div class="ncc-field"><label for="ncc-${et}">${ft}</label><input id="ncc-${et}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-stock="${et}" value="${y(Ht)}" ${O.stock.fit&&et!=="thickness"?"disabled":""}></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${ut}</div></div>
        <div class="ncc-card">
          ${st("fit","Size the stock to the drawing",`Adds ${p(O.stock.margin)} on every side`,O.stock.fit)}
          <div class="ncc-fields">${ct("width",`Width X (${a.units})`,H.width)}${ct("depth",`Depth Y (${a.units})`,H.depth)}${ct("thickness",`Thickness Z (${a.units})`,H.thickness)}</div>
        </div>
        <div class="ncc-card">
          ${st("tabs","Leave tabs to hold the part",O.tabs.enabled?`${g(Se().height)} \xD7 ${p(Se().length)}, so the part stays put until you cut it free`:"The part comes loose at the end",O.tabs.enabled)}
          ${O.tabs.enabled?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Number of tabs</span><input class="ncc-input ncc-mono" type="text" inputmode="numeric" autocomplete="off" data-tabcount aria-label="Number of tabs" value="${O.tabs.count}"></div>
          ${R("height","Tab thickness","Thinner tabs","Thicker tabs")}
          ${R("length","Tab length","Shorter tabs","Longer tabs")}`:""}
        </div>
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${lt(H)}
          <div style="font-size: 14px">X Y zero: <strong>${ie(je(O.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${O.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${O.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let st=(O,H,ut,ct)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${ie(H)}</div><div class="ncc-row-sub">${ie(ut)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${ct}" aria-label="${ie(H)}" data-toggle="${O}"></button></div>`;function je(O){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[O]}let Se=()=>({...li(a.job.material),...Object.fromEntries(["height","length"].filter(O=>a.job.tabs[O]!=null).map(O=>[O,a.job.tabs[O]]))}),G=()=>a.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function R(O,H,ut,ct){let et=Se()[O];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${H}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${O}" aria-label="${H} (${a.units})" value="${y(et)}"></div>`}function lt(O){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${g(O.width)} \xD7 ${g(O.depth)} \xD7 ${p(O.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let ht=null;function mt(){let O=a.plan?.stock||Cc(a.a,a.job),H=im.map(et=>({key:et,...Du(O,{xy:et,z:"top"})})),ut=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",ct=`${a.part?.positions?.length}|${O.width}|${O.depth}|${O.thickness}`;f.keepCamera=ht===ct,f.showZero({stock:O,part:a.part,points:H,selected:a.job.zero.xy,zFace:a.job.zero.z,color:Lr[a.job.material],accent:ut}),ht=ct,Pe=null,se=null,f.onPick=null,f.onMarker=et=>{et!==a.job.zero.xy&&(a.job.zero.xy=et,Ie())},f.onAxis=null}function At(){let O=a.plan;if(!O)return k("Planning\u2026","position: static; flex: 1");let H=O.ops.map(T=>{let X=Mt(T);return`<div class="ncc-op ${T.enabled?"":"off"} ${a.focusOp===T.id?"focus":""}" data-focus="${T.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${kn[T.kind]} 16%, transparent); color: ${kn[T.kind]}">${We[T.kind]||We.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${ie(T.label)}</div><div class="ncc-op-sub ncc-mono">${ie(T.detail)}</div></div>
        <select class="ncc-select" data-tool="${T.id}" aria-label="Tool for ${ie(T.label)}">${X.map(tt=>`<option value="${tt.id}" ${tt.id===T.tool.id?"selected":""}>T${fs(tt,a.numbering)} \xB7 ${ie(tt.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${T.enabled}" aria-label="${ie(T.label)}" data-op="${T.id}"></button>
      </div>`}).join(""),ut=Pc(O),ct=new Map;for(let T of O.ops)T.enabled&&T.kind!=="face"&&ct.set(T.tool.id,(ct.get(T.tool.id)||0)+1);let et=[...ct].sort((T,X)=>X[1]-T[1])[0]?.[0],ft=O.ops.find(T=>T.enabled&&T.tool.id===et)||O.ops.find(T=>T.enabled),Ht=ft?.feeds,ge=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(Vn).map(([T,X])=>`<button type="button" class="${a.job.finish===T?"sel":""}" data-finish="${T}">${X.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${p(.2,a.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[a.job.finish]}</div>
            ${Ht?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${ie(ft.tool.name)}<br>${ie(us[a.job.material].name)}${Ht.rpm>0?` \xB7 ${Ht.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${a.units==="in"?`${g(Ht.feed,1)} in/min`:`${Ht.feed.toLocaleString()} mm/min`} \xB7 ${p(Ht.stepdown,a.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${ut.map(T=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${fs(T,a.numbering)}</span> ${ie(T.name)}</span><span class="ncc-slot ${d(T)?"":"hand"}">${d(T)?`Slot ${T.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${ut.some(T=>!T.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-ops">${H}</div>${gt()}${tn(!1)}<div class="ncc-plan-pair-in">${ge}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${ge}</div>
      </div>`}function Nt(){let H=(a.plan?.ops||[]).filter(ut=>ut.enabled&&ut.kind!=="face").flatMap(ut=>{let ct=a.focusOp&&a.focusOp!==ut.id;return ut.kind==="chamfer"?ut.show.map(ft=>({loops:ft.loops,z:ft.z+.05,color:kn.chamfer,opacity:ct?.2:1,top:ft.z})):{loops:ut.region||(ut.lines||[]).map(ft=>ft.pts)||[],z:ut.kind==="cutout"?ut.zTop+.05:Math.max(ut.zBottom,0)+.05,color:kn[ut.kind],dashed:ut.kind==="cutout",opacity:ct?.2:1,top:ut.zTop}});f.keepCamera=Pe===a.part?.positions,f.showPart(a.part,H),Pe=a.part?.positions,se=null,ht=null,f.onFrame=null,f.onMarker=null,f.onPick=null}function gt(){let O=a.job.chamfer,H=O?.size>0,ut=H?O.size:Bc.size,ct=O?.edges||"all",et=H?a.plan.ops.some(ft=>ft.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${ie(et)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${H}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${H?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${a.units})" value="${y(ut)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([ft,Ht])=>`<button type="button" class="${ct===ft?"sel":""}" data-chamfer-edges="${ft}">${Ht}</button>`).join("")}</div>`:""}
      </div>`}function Mt(O){let H=O.kind==="drill"?["drill"]:O.kind==="face"?["surfacing","flat"]:O.kind==="finish3d"?["ball","flat"]:O.kind==="chamfer"||O.kind==="vcarve"?["vbit","chamfer"]:O.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(O.kind)?["flat","pen","drag knife"]:["flat"],ut=a.tools.filter(ct=>H.includes(ct.kind)&&(O.angle==null||Math.abs(ct.angle/2-O.angle)<=1.5)).sort((ct,et)=>et.diameter-ct.diameter);return ut.some(ct=>ct.id===O.tool.id)?ut:[O.tool,...ut]}function Dt(){let O=a.result,H=O?.plan,ut=H?Pc(H):[],ct=H?H.ops.filter(et=>et.enabled).reduce((et,ft,Ht,ge)=>et+(Ht>0&&ge[Ht-1].tool.id!==ft.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${Zt()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${H?Math.max(1,Math.round(O.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${ut.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${H?ct:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        ${H?`<div class="ncc-card"><div class="ncc-label">Stock and zero</div>
          <div class="ncc-row-sub" style="margin: 0">Stock <span class="ncc-mono">${p(H.stock.width)} \xD7 ${p(H.stock.depth)} \xD7 ${p(H.stock.thickness)}</span> (X \xD7 Y \xD7 Z)</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">X Y zero: ${ie(je(a.job.zero.xy))} of the stock</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">Z zero: ${a.job.zero.z==="bed"?"on the bed":"on top of the stock"}</div>
        </div>`:""}
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${Ft()}</div>
        ${a.slow?`<div class="ncc-hint">${We.info}<span>${ie(a.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${ie(Gt())}${O?` \xB7 ${(O.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A ncCut2D"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${a.saveToFm?"Load into ncSender also saves it in ncCut2D.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!a.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
        </div>
      </div>`}let Gt=()=>`${(a.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")}.nc`;function Ft(){let O=a.simChecks;return O?O.items.map(H=>`<div class="ncc-check"><span class="ncc-ck ${H.state}">${H.state==="bad"?We.cross:H.state==="info"?"!":We.check}</span><span>${ie(H.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${a.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let $={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function Zt(){if(!a.result)return"";let H=a.result.plan.ops.filter(et=>et.enabled&&et.track),ut=$.total||1,ct=H[Math.max(0,$.opIndexAt?.($.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${$.playing?"Pause":"Play"}">${$.playing?We.pause:We.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(ut)}" aria-valuenow="${Math.round($.t)}">
          ${H.map(et=>`<i style="width: ${(et.seconds||0)/ut*100}%; background: ${kn[et.kind]}"></i>`).join("")}
          <b style="width: ${$.t/ut*100}%"></b><em style="left: ${$.t/ut*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${Li(H,ct)}</span><span class="ncc-mono" data-pb="clock">${kc($.t)} / ${kc(ut)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([et,ft])=>`<button type="button" style="padding: 6px 8px" class="${$.speed===et?"sel":""}" data-speed="${et}">${ft}</button>`).join("")}</div>`}function te(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${f.paths?.visible!==!1&&a.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${a.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let se=null;function it(){if(se===a.result){Rt();return}se=a.result,Pe=null,ht=null,f.onMarker=null,f.onPick=null;let O=a.result.plan,H=O.ops.filter(T=>T.enabled&&T.track),ut=Ii.cellFor(O.stock,U()?380*380:520*520);$.ops=H,$.hm=mm(new Ii(O.stock,ut)),$.colors=O.ops.map(T=>{let X=new le(T.tool.kind==="pen"?"#1d3fae":T.tool.kind==="drag knife"?"#1a1410":kn[T.kind]);return(T.tool.kind==="pen"||T.tool.kind==="drag knife")&&(X.ink=!0),X}),$.stamps=O.ops.map(T=>Ou(T.tool,ut));let ct=0;for(let T of H)ct+=T.track.length/4;$.moves=new Float32Array(ct*4),$.opOf=new Uint16Array(ct),$.cum=new Float64Array(ct);let et=0,ft=0,Ht=null,ge=a.maxRapid||5e3;for(let T of H){let X=O.ops.indexOf(T);for(let tt=0;tt<T.track.length;tt+=4,et++){if($.moves.set(T.track.subarray(tt,tt+4),et*4),$.opOf[et]=X,Ht){let K=Math.hypot(T.track[tt]-Ht[0],T.track[tt+1]-Ht[1],T.track[tt+2]-Ht[2]);ft+=K/(T.track[tt+3]>0?T.track[tt+3]:ge)*60}Ht=[T.track[tt],T.track[tt+1],T.track[tt+2]],$.cum[et]=ft}}$.total=ft,$.opIndexAt=T=>{let X=Math.min(ct-1,_t($.cum,T));return H.indexOf(O.ops[$.opOf[X]])},$.t=0,$.i=1,$.cursor=null,$.toolOp=-1,$.snaps=[],$.goal=null,$.cutT=0,f.showStock($.hm,Lr[O.job.material]||Lr.mdf,a.part);{let T=$.hm,X=[T.x0,T.y0,T.bottom],tt=[T.x0+(T.nx-1)*T.cell,T.y0+(T.ny-1)*T.cell,T.top];for(let K of H){let rt=K.tool.diameter/2;for(let wt=0;wt<K.track.length;wt+=4)K.track[wt+3]!==0&&(X[0]=Math.min(X[0],K.track[wt]-rt),tt[0]=Math.max(tt[0],K.track[wt]+rt),X[1]=Math.min(X[1],K.track[wt+1]-rt),tt[1]=Math.max(tt[1],K.track[wt+1]+rt))}f.frame(X,tt)}f.showPaths(H),a.showPaths=a.showPaths??!1,Rt(),St(0),$.speed=[1,5,25].includes(o.playSpeed)?o.playSpeed:5,$.rate=Math.max(1,$.total/600/5),f.onFrame=En,Ds(O),$.playing=!1,Yn()}function Rt(){f.paths&&(f.paths.visible=!!a.showPaths),f.partGhost&&(f.partGhost.visible=!!a.showPart)}function _t(O,H){let ut=0,ct=O.length;for(;ut<ct;){let et=ut+ct>>1;O[et]<H?ut=et+1:ct=et}return ut}let Pt=O=>({x:$.moves[O*4],y:$.moves[O*4+1],z:$.moves[O*4+2],r:$.moves[O*4+3]===0});function kt(O,H=1/0){let ut=$.hm,ct=$.cum.length,et=1/0,ft=-1,Ht=(T,X,tt)=>{let K=a.result.plan.ops[tt].tool.diameter/2/ut.cell+3,rt=Math.floor((Math.min(T.y,X.y)-ut.y0)/ut.cell-K),wt=Math.ceil((Math.max(T.y,X.y)-ut.y0)/ut.cell+K);et=Math.min(et,Math.max(0,rt)),ft=Math.max(ft,Math.min(ut.ny-1,wt))},ge=0;for(;$.i<ct&&$.cum[$.i]<=O;){if((++ge&31)===0&&performance.now()>H)return $.cutT=$.cum[$.i-1],[et,ft,!1];!$.cursor&&($.opOf[$.i]!==$.opOf[$.i-1]||Math.floor($.cum[$.i]/$.total*10)>Math.floor($.cum[$.i-1]/$.total*10))&&Nr();let T=$.cursor||Pt($.i-1),X=Pt($.i),tt=$.opOf[$.i];X.r||(Fu(ut,a.result.plan.ops[tt].tool,T,X,tt),Ht(T,X,tt)),$.cursor=null,$.i++}if($.i<ct&&O>$.cum[$.i-1]){let T=$.cursor||Pt($.i-1),X=Pt($.i),tt=$.opOf[$.i],K=$.cum[$.i-1],rt=(O-K)/($.cum[$.i]-K||1),wt=Pt($.i-1),Tt={x:wt.x+(X.x-wt.x)*rt,y:wt.y+(X.y-wt.y)*rt,z:wt.z+(X.z-wt.z)*rt};X.r||(Fu(ut,a.result.plan.ops[tt].tool,T,Tt,tt),Ht(T,Tt,tt)),$.cursor=Tt}return $.cutT=O,[et,ft,!0]}function St(O){let H=$.cum.length;if(!H)return;let ut=Math.min(H-1,_t($.cum,O)),ct=$.opOf[ut];if(ct!==$.toolOp){let T=a.result.plan.ops[ct];f.setTool(T.tool,T.zTop-T.zBottom),$.toolOp=ct}let et=Pt(Math.max(0,ut-1)),ft=Pt(ut),Ht=ut>0?$.cum[ut-1]:0,ge=ut>0?Math.max(0,Math.min(1,(O-Ht)/($.cum[ut]-Ht||1))):1;f.moveTool(et.x+(ft.x-et.x)*ge,et.y+(ft.y-et.y)*ge,et.z+(ft.z-et.z)*ge)}let Yt=0,Xt=0,Ce=0,me=[1/0,-1],dn={drag:12,catchUp:250};function En(O){let H=Yt?Math.min(.1,(O-Yt)/1e3):0;if(Yt=O,!$.cum||($.playing&&($.t=Math.min($.total,$.t+H*$.speed*$.rate),$.goal=$.t),$.goal==null))return;let[ut,ct,et]=kt($.goal,performance.now()+($.dragging||$.playing?dn.drag:dn.catchUp));me[0]=Math.min(me[0],ut),me[1]=Math.max(me[1],ct),(et||$.playing||O-Ce>250)&&(f.refreshStock(me[0],me[1],$.colors),me[0]=1/0,me[1]=-1,Ce=O),et&&($.goal=null),$.playing&&(St($.t),$.t>=$.total?($.playing=!1,Yn()):O-Xt>200&&(Xt=O,Yn()))}let Ns=["h","op","sx","sy","wx","wy","gap","deep"];function Nr(){$.snaps.some(O=>O.i===$.i)||$.snaps.push({i:$.i,data:Ns.map(O=>$.hm[O].slice())})}function Ri(O){if(O=Math.max(0,Math.min($.total,O)),O<($.cutT??0)){let H=$.snaps.filter(ut=>$.cum[ut.i-1]<=O).sort((ut,ct)=>ct.i-ut.i)[0];H?(Ns.forEach((ut,ct)=>$.hm[ut].set(H.data[ct])),$.i=H.i):($.hm.h.fill($.hm.top),$.hm.op.fill(0),$.hm.sx.fill(0),$.hm.sy.fill(0),$.hm.wx.fill(0),$.hm.wy.fill(0),$.hm.gap.fill(1/0),$.hm.deep.fill(-1/0),$.i=1),$.cursor=null,$.cutT=$.i>1?$.cum[$.i-1]:0,f.refreshStock(0,$.hm.ny-1,$.colors)}$.goal=O,$.t=O,St(O),Yn()}let Li=(O,H)=>H?`Step ${O.indexOf(H)+1} of ${O.length} \xB7 ${ie(H.label)} \xB7 T${fs(H.tool,a.numbering)}`:"";function Yn(){let O=n.querySelector("[data-playbar]");if(!O)return;if(O._result!==a.result||O._total!==$.total||!O.querySelector("[data-scrub]")){O.innerHTML=Zt(),O._result=a.result,O._total=$.total;return}let H=a.result.plan.ops.filter(X=>X.enabled&&X.track),ut=$.total||1,ct=`${$.t/ut*100}%`,et=H[Math.max(0,$.opIndexAt?.($.t)??0)],ft=O.querySelector("[data-scrub]");ft.querySelector("b").style.width=ct,ft.querySelector("em").style.left=ct,ft.setAttribute("aria-valuenow",String(Math.round($.t)));let Ht=(X,tt)=>{X&&X.innerHTML!==tt&&(X.innerHTML=tt)};Ht(O.querySelector('[data-pb="step"]'),Li(H,et)),Ht(O.querySelector('[data-pb="clock"]'),`${kc($.t)} / ${kc(ut)}`);let ge=O.querySelector('[data-act="play"]'),T=$.playing?"Pause":"Play";ge.getAttribute("aria-label")!==T&&(ge.setAttribute("aria-label",T),ge.innerHTML=$.playing?We.pause:We.play);for(let X of O.querySelectorAll("[data-speed]"))X.classList.toggle("sel",+X.dataset.speed===$.speed)}function Ds(O){setTimeout(()=>{if(a.result?.plan!==O)return;let H=a.result?.collisions||[],ut=[];if(ut.push(H.length?{state:"bad",text:`${H.length} fast move${H.length>1?"s go":" goes"} into the material (${[...new Set(H.map(ft=>O.ops.find(Ht=>Ht.id===ft.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),a.travel){let ft=O.stock.width<=a.travel.x&&O.stock.depth<=a.travel.y;ut.push(ft?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${g(a.travel.x)} \xD7 ${p(a.travel.y)}).`})}let ct=Pc(O);ut.push(ct.every(ft=>ft.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),O.ops.find(ft=>ft.kind==="cutout"&&ft.enabled)&&ut.push({state:"ok",text:`The cut-out goes ${p(O.job.throughDepth,a.units==="in"?3:1)} into the spoilboard${O.job.tabs.enabled?`, with ${O.job.tabs.count} tabs`:""}`}),O.warnings.some(ft=>ft.kind==="undercut")&&ut.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),a.simChecks={ok:!ut.some(ft=>ft.state==="bad"),items:ut},vt()},50)}let Os=O=>{if(!(O<1||O>4||O>a.maxStep+1)){if(O===4&&a.step!==4){$.playing=!1,a.step=4,a.maxStep=4,vt(),w(!0);return}a.step=O,a.maxStep=Math.max(a.maxStep,O),O!==4&&($.playing=!1),vt()}},Ie=()=>{a.maxStep=Math.min(a.maxStep,Math.max(a.step,3)),a.result=null,w(!1)};n.addEventListener("click",O=>{let H=O.target.closest("[data-shape]");if(H||O.target.closest("[data-drawing]")){let ft=H?+H.dataset.shape:null;return ft===null?a.sel=new Set:O.shiftKey||O.metaKey||O.ctrlKey?a.sel.has(ft)?a.sel.delete(ft):a.sel.add(ft):a.sel=a.sel.size===1&&a.sel.has(ft)?new Set:new Set([ft]),vt()}let ut=O.target.closest("[data-focus]");if(ut&&!O.target.closest("button, select")){a.focusOp=a.focusOp===ut.dataset.focus?null:ut.dataset.focus,vt();return}let ct=O.target.closest("button, [data-scrub]");if(!ct||ct.disabled)return;let et=ct.dataset;if(et.go)return Os(+et.go);if(et.stockT!==void 0)return a.stockT>0&&(a.job.stock.thickness=a.stockT),Ie();if(et.material)return a.job.material=et.material,Object.assign(a.job.tabs,li(et.material)),Ie();if(et.zero)return a.job.zero.xy=et.zero,Ie();if(et.z)return a.job.zero.z=et.z,l({zeroZ:et.z}),Ie();if(et.finish)return a.job.finish=et.finish,Ie();if(et.toggle==="fit"){let ft=a.plan?.stock;return a.job.stock.fit=!a.job.stock.fit,!a.job.stock.fit&&ft&&Object.assign(a.job.stock,{width:ft.width,depth:ft.depth,thickness:ft.thickness}),Ie()}if(et.orient){let ft=a.orient;return et.orient==="turn"?ft.turn=(ft.turn+1)%4:ft[et.orient]=!ft[et.orient],C(a.scale)}if(et.scale==="reset")return C(1);if(et.scale==="inch")return C(ds.INCH);if(et.act==="unselect")return a.sel=new Set,vt();if(et.act==="group-reset"){let ft=a.groups.find(Ht=>Ht.key===et.group);if(ft)for(let Ht of ft.idx)delete a.job.shapes[Ht];return Ie()}if(et.act==="sel-reset"){for(let ft of a.sel)delete a.job.shapes[ft];return Ie()}if(et.toggle==="tabs")return a.job.tabs.enabled=!a.job.tabs.enabled,Ie();if(et.toggle==="savefm")return a.saveToFm=!a.saveToFm,vt(),l({saveToFileManager:a.saveToFm}).then(ft=>ft||as("Couldn\u2019t remember Save to File Manager for next time."));if(et.toggle==="chamfer"){let ft=a.job.chamfer||{};return a.job.chamfer=ft.size>0?{...ft,last:ft.size,size:0}:{edges:"all",...ft,size:ft.last||Bc.size},Ie()}if(et.chamferEdges)return a.job.chamfer.edges=et.chamferEdges,Ie();if(et.op)return a.job.disabled[et.op]=!a.job.disabled[et.op],Ie();if(et.speed)return $.speed=+et.speed,l({playSpeed:$.speed}),Yn();if(et.act==="play")return $.t>=$.total&&Ri(0),$.playing=!$.playing,Yt=0,Yn();if(et.act==="paths"){a.showPaths=!a.showPaths,Rt(),ct.classList.toggle("on",a.showPaths);return}if(et.act==="ghost"){a.showPart=!a.showPart,Rt(),ct.classList.toggle("on",a.showPart);return}if(et.act==="close")return ls();if(et.recentOpen)return Q(et.recentOpen);if(et.forget)return Vu(et.forget,a.recent).then(ft=>{a.recent=ft,vt()});if(et.act==="load")return ri(ct)}),n.addEventListener("pointerdown",O=>{if(!O.target.closest("[data-scrub]")||!$.cum)return;let ut=$.playing;$.playing=!1,$.dragging=!0;let ct=ge=>{let T=n.querySelector("[data-scrub]").getBoundingClientRect();T.width>0&&Ri((ge-T.left)/T.width*$.total)};ct(O.clientX);let et=null,ft=ge=>{et===null&&requestAnimationFrame(()=>{let T=et;et=null,ct(T)}),et=ge.clientX},Ht=()=>{$.dragging=!1,window.removeEventListener("pointermove",ft),window.removeEventListener("pointerup",Ht),$.playing=ut&&$.t<$.total,Yt=0,Yn()};window.addEventListener("pointermove",ft),window.addEventListener("pointerup",Ht)}),n.addEventListener("change",O=>{let H=O.target;if(H.matches("input[data-unit]")){if(H.dataset.done===H.value)return;H.dataset.done=H.defaultValue=H.value}if(H.matches("[data-file]"))return S(H.files[0]);if(H.matches("[data-recent]"))return H.value&&Q(H.value);if(H.dataset.tabcount!==void 0){let ct=Math.round(parseFloat(H.value.replace(",",".")));return Number.isFinite(ct)?(a.job.tabs.count=Math.max(1,Math.min(12,ct)),c("count"),Ie()):vt()}if(H.dataset.tabsize){let ct=b(H),et=G();return ct?(a.job.tabs[H.dataset.tabsize]=Math.max(et.min,Math.min(et.max,Math.round(ct/et.grid)*et.grid)),c(H.dataset.tabsize),Ie()):vt()}if(H.dataset.chamfersize!==void 0){let ct=b(H),et=a.job.chamfer;return ct?(et.size=Math.max(Bc.min,Math.min(Bc.max,ct)),et.last=et.size,Ie()):vt()}if(H.dataset.tool)return a.job.toolOverride[H.dataset.tool]=+H.value||H.value,Ie();if(H.dataset.size){let ct=+H.dataset.size,et=b(H);if(!(et&&a.a?.size[ct]>0))return vt();let ft=et/a.a.size[ct];return Math.abs(ft-1)<1e-9?vt():C(a.scale*ft)}if(H.matches("[data-thick]")){let ct=b(H);return ct&&(a.job.stock.thickness=ct),Ie()}let ut=H.dataset.cut??H.dataset.through??H.dataset.depth;if(ut!==void 0){let ct=ut==="sel"?[...a.sel].map(et=>a.job.shapes[et]||={}):[a.job.groups[ut]||={}];if(ut==="sel"){let et=Rr(a.groups);[...a.sel].forEach((ft,Ht)=>{let ge=is(a.a,{...a.job,shapes:{}},ft,et);ct[Ht].cut===void 0&&Object.assign(ct[Ht],{cut:ge.cut,depth:ge.depth})})}else{let et=a.groups.find(Ht=>Ht.key===ut),ft=is(a.a,{...a.job,groups:{},shapes:{}},et.idx[0],null);ct[0].cut===void 0&&Object.assign(ct[0],{cut:ft.cut,depth:ft.depth})}for(let et of ct)if(H.dataset.cut!==void 0)et.cut=H.value,et.depth=H.value==="pocket"||H.value==="online"||H.value==="vcarve"?et.depth??a.job.depths[H.value]:H.value==="off"?et.depth:null;else if(H.dataset.through!==void 0)et.depth=H.checked?null:Math.max(.1,Math.min(a.job.depths[et.cut]||a.job.depths.pocket,(a.job.stock.thickness||6)-.5));else{let ft=b(H);ft&&(et.depth=ft)}return Ie()}if(H.dataset.stock){let ct=b(H);return ct&&(a.job.stock[H.dataset.stock]=ct),Ie()}}),Hm(n,{imperial:x});let Ni=O=>{O?.isConnected&&O.matches("input[data-unit]")&&O.value!==O.defaultValue&&O.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",O=>Ni(O.target)),n.addEventListener("keydown",O=>{O.key==="Enter"&&Ni(O.target)}),n.addEventListener("dragover",O=>{let H=O.target.closest("[data-drop]");H&&(O.preventDefault(),H.classList.add("over"))}),n.addEventListener("dragleave",O=>{let H=O.target.closest("[data-drop]");H&&H.classList.remove("over")}),n.addEventListener("drop",O=>{O.target.closest("[data-drop]")&&(O.preventDefault(),S(O.dataTransfer.files[0]))});function as(O){a.toast=O,vt(),setTimeout(()=>{a.toast===O&&(a.toast="",vt())},2600)}async function ri(O){O.disabled=!0;let H=!!a.saveToFm,ut=H?xi(Gt()).catch(ct=>ct):null;try{let ct=await i.post("/api/gcode-files/load-temp",{filename:Gt(),content:a.result.gcode});if(!ct.ok)throw new Error(`ncSender said ${ct.status}`);if(H)try{let et=await ut;if(et instanceof Error)throw et;let ft=await i.post("/api/gcode-files/file/save",{path:et,content:a.result.gcode});if(!ft.ok)throw new Error(`save failed (${ft.status})`)}catch(et){alert(`The program was loaded, but saving it to File Manager failed: ${et.message}`)}ls()}catch(ct){O.disabled=!1,as(`Couldn\u2019t load the program: ${ct.message}`)}}async function xi(O){let H=O.replace(/\.nc$/,""),ut=new Set,ct=et=>{for(let ft of et||[])ft.type==="folder"?ct(ft.children):ut.add(ft.path)};ct((await i.get("/api/gcode-files"))?.tree);for(let et=1;et<1e3;et++){let ft=`ncCut2D/${et<2?O:`${H} (${et}).nc`}`;if(!ut.has(ft))return ft}throw new Error("too many saved copies")}function ls(){$.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}vt(),window.__nccut2d={S:a,PLAY:$,viewer:f,seek:O=>Ri(O)}}var Bc,YM,ie,kc,Ke,We,Ym=ce(()=>{ra();Ic();Em();Im();Dm();Um();Xm();Bc={size:1,min:.5,max:6,step:.5},YM=["Drawing","Stock & Zero","Operations","Preview & Load"],ie=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ke=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,We={close:Ke('<path d="M6 6l12 12M18 6L6 18"/>'),next:Ke('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:Ke('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:Ke('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:Ke('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:Ke('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:Ke('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:Ke('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:Ke('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:Ke('<path d="M3 9h18M3 15h18"/>'),pocket:Ke('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:Ke('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:Ke('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:Ke('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:Ke('<path d="M3 18h6v-6h6V6h6"/>'),cutout:Ke('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:Ke('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:Ke('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:Ke('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Ic();function Uu(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=Ac(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:o,gcodeOptions:c,timing:l}){if(!n)throw new Error("No drawing open.");let a=am(n,e,i,s),f=Au(a);o&&Qp(a);let d=o?hm(a,l):0,g=o?cm(a,c):"",p=o?gm(a,Ii.cellFor(a.stock,300*300)).collisions.map(x=>({op:x.op,at:x.at})):[];for(let x of a.ops){if(!x.moves)continue;let y=new Float32Array(x.moves.length*4);x.moves.forEach((b,v)=>{y[v*4]=b.x,y[v*4+1]=b.y,y[v*4+2]=b.z,y[v*4+3]=b.r?0:b.f}),x.track=y,delete x.moves}return{plan:a,gcode:g,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var $m="0.1.9-my616qy2";if(typeof document>"u"){let n=Uu();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcCut2D=window.NcCut2D||{};n.build!==$m&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=$m,n.mount=async(i,s)=>{let{mountApp:o}=await Promise.resolve().then(()=>(Ym(),Wm));try{o(i,s,await t(s))}catch(c){i.textContent=`ncCut2D could not start: ${c.message||c}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let c=0,l=new Map;s.onmessage=({data:d})=>{let g=l.get(d.id);g&&(l.delete(d.id),d.ok?g.resolve(d.result):g.reject(new Error(d.error)))};let a=(d,g={},p=[])=>new Promise((x,y)=>{let b=++c;l.set(b,{resolve:x,reject:y}),s.postMessage({...g,id:b,type:d},p)});if(await Promise.race([a("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return a.worker=s,a;s.terminate()}let o=Uu();return await o({type:"init"}),(c,l={})=>o({...l,type:c})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
