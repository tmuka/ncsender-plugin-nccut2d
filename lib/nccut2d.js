(()=>{var Gm=Object.create;var Bc=Object.defineProperty;var Xm=Object.getOwnPropertyDescriptor;var Wm=Object.getOwnPropertyNames;var Ym=Object.getPrototypeOf,$m=Object.prototype.hasOwnProperty;var ae=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Gu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Xu=(n,t)=>{for(var e in t)Bc(n,e,{get:t[e],enumerable:!0})},qm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wm(t))!$m.call(n,s)&&s!==e&&Bc(n,s,{get:()=>t[s],enumerable:!(i=Xm(t,s))||i.enumerable});return n};var Wu=(n,t,e)=>(e=n!=null?Gm(Ym(n)):{},qm(t||!n||!n.__esModule?Bc(e,"default",{value:n,enumerable:!0}):e,n));function ra(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function Os(n,t,e,i,s,o=!0){let c=s-i;o&&c<=0&&(c+=Math.PI*2),!o&&c>=0&&(c-=Math.PI*2);let l=ra(e,c);return Array.from({length:l+1},(a,f)=>{let d=i+c*f/l;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function aa(n,t,e,i,s,o=0,c=Math.PI*2){let l=Math.hypot(e,i),a=Math.atan2(i,e),f=l*s,d=c-o;d<=0&&(d+=Math.PI*2);let g=ra(l,d),p=Math.cos(a),x=Math.sin(a);return Array.from({length:g+1},(v,b)=>{let y=o+d*b/g,_=l*Math.cos(y),T=f*Math.sin(y);return[n+_*p-T*x,t+_*x+T*p]})}function Di(n,t,e,i,s=[n],o=.01,c=0){let l=Yu(t,n,i),a=Yu(e,n,i);if(c>16||Math.max(l,a)<=o)return s.push(i),s;let f=(y,_)=>[(y[0]+_[0])/2,(y[1]+_[1])/2],d=f(n,t),g=f(t,e),p=f(e,i),x=f(d,g),v=f(g,p),b=f(x,v);return Di(n,d,x,b,s,o,c+1),Di(b,v,p,i,s,o,c+1),s}function Yu(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],o=Math.hypot(i,s);return o<1e-12?_i(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/o}function $u(n,t,e,i,s,o,c){if(!t||!e||n[0]===c[0]&&n[1]===c[1])return[n,c];t=Math.abs(t),e=Math.abs(e);let l=i*Math.PI/180,a=Math.cos(l),f=Math.sin(l),d=(n[0]-c[0])/2,g=(n[1]-c[1])/2,p=a*d+f*g,x=-f*d+a*g,v=p*p/(t*t)+x*x/(e*e);v>1&&(t*=Math.sqrt(v),e*=Math.sqrt(v));let b=t*t*e*e-t*t*x*x-e*e*p*p,y=Math.sqrt(Math.max(0,b/(t*t*x*x+e*e*p*p)));!!s==!!o&&(y=-y);let _=y*t*x/e,T=-y*e*p/t,C=a*_-f*T+(n[0]+c[0])/2,S=f*_+a*T+(n[1]+c[1])/2,L=(U,N,k,V)=>Math.atan2(U*V-N*k,U*k+N*V),E=L(1,0,(p-_)/t,(x-T)/e),A=L((p-_)/t,(x-T)/e,(-p-_)/t,(-x-T)/e);!o&&A>0&&(A-=Math.PI*2),o&&A<0&&(A+=Math.PI*2);let w=ra(Math.max(t,e),A),D=[];for(let U=0;U<=w;U++){let N=E+A*U/w,k=t*Math.cos(N),V=e*Math.sin(N);D.push([a*k-f*V+C,f*k+a*V+S])}return D[0]=n,D[w]=c,D}function zc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o.pts)c<t&&(t=c),l<e&&(e=l),c>i&&(i=c),l>s&&(s=l);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function as(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||_i(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&_i(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function Ju(n,t=.05){let e=[],i=[];for(let l of n){if(l.closed||l.pts.length<2){e.push(l);continue}if(_i(l.pts[0],l.pts[l.pts.length-1])<=t&&l.pts.length>2){e.push({...l,closed:!0,pts:as(l.pts.slice(0,-1).concat([l.pts[0]]),!0)});continue}i.push({...l,pts:l.pts.slice()})}let s=0,o=new Map;for(let l of i){let a=l.color+"|"+(l.layer||"");o.has(a)||o.set(a,[]),o.get(a).push(l)}let c=[];for(let l of o.values()){let a=new Array(l.length).fill(!1);for(let f=0;f<l.length;f++){if(a[f])continue;a[f]=!0;let d=l[f],g=!0;for(;g;){g=!1;let p=d.pts[0],x=d.pts[d.pts.length-1];for(let v=0;v<l.length;v++){if(a[v])continue;let b=l[v].pts,y=b[0],_=b[b.length-1];if(_i(x,y)<=t)d.pts.push(...b.slice(1));else if(_i(x,_)<=t)d.pts.push(...b.slice(0,-1).reverse());else if(_i(p,_)<=t)d.pts.unshift(...b.slice(0,-1));else if(_i(p,y)<=t)d.pts.unshift(...b.slice(1).reverse());else continue;a[v]=!0,s++,g=!0;break}}d.pts.length>2&&_i(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),c.push(d)}}return{shapes:e.concat(c),joined:s}}var _i,oa,kc,qu,Oi,Rr,Zu,Lr=ae(()=>{_i=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);oa=(n,t,e)=>{let i=Os(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};kc=(n,t,e,i)=>Di(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);qu=[1,0,0,1,0,0],Oi=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Rr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];Zu=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Rr(t,i))}))});function Vc(n){let t=[];for(let x of String(n||"").matchAll(Zm))t.push(x[1]||+x[2]);let e=[],i=0,s="",o=[0,0],c=[0,0],l=null,a=null,f="",d=()=>{let x=t[i++];if(typeof x!="number")throw new Error("bad path data");return x},g=()=>{let x=t[i];if(typeof x=="number"&&(x===0||x===1))return i++,x;if(typeof x=="number"){let v=String(x);return t.splice(i,1,+v[0],+v.slice(1)),i++,+v[0]}throw new Error("bad arc flag")},p=x=>{l&&l.length>1&&e.push({pts:l,closed:!1}),l=[x],c=x};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let x=s===s.toLowerCase(),v=s.toUpperCase(),b=(y,_)=>x?[o[0]+y,o[1]+_]:[y,_];switch(v){case"M":{let y=b(d(),d());p(y),o=y,s=x?"l":"L",a=null;break}case"L":{let y=b(d(),d());l.push(y),o=y,a=null;break}case"H":{let y=d(),_=[x?o[0]+y:y,o[1]];l.push(_),o=_,a=null;break}case"V":{let y=d(),_=[o[0],x?o[1]+y:y];l.push(_),o=_,a=null;break}case"C":{let y=b(d(),d()),_=b(d(),d()),T=b(d(),d());Di(o,y,_,T,l),a=_,o=T;break}case"S":{let y=a&&"CS".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d()),T=b(d(),d());Di(o,y,_,T,l),a=_,o=T;break}case"Q":{let y=b(d(),d()),_=b(d(),d());kc(o,y,_,l),a=y,o=_;break}case"T":{let y=a&&"QT".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d());kc(o,y,_,l),a=y,o=_;break}case"A":{let y=d(),_=d(),T=d(),C=g(),S=g(),L=b(d(),d());l.push(...$u(o,y,_,T,C,S,L).slice(1)),o=L,a=null;break}case"Z":{l&&l.length>1&&(l.push(c.slice()),e.push({pts:l,closed:!0})),l=[c],o=c,a=null;break}default:throw new Error(`unknown path command ${s}`)}f=v,v==="Z"&&(s="")}return l&&l.length>1&&e.push({pts:l,closed:!1}),e}var Zm,ju=ae(()=>{Lr();Zm=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function Ku(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?Jm(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function Jm(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Nr,Qu=ae(()=>{Nr=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=Ku(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=Ku(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var la,Hc=ae(()=>{la=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function jm(n){return la[n]}function ie(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function Ce(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=jm(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var un=ae(()=>{Hc()});function Km(n,t){var e=[],i=!1,s=!1,o=4;for(let l=0;l<=o;l++){for(var c={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}c.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:c.y=t.value;break;case 30:case 31:case 32:case 33:c.z=t.value;break;default:return e}t=n.next()}e.push(c),i=!1,s=!1}return n.rewind(),e}var Dr,tf=ae(()=>{un();Dr=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=Km(t,e),e=t.lastReadGroup;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Or,ef=ae(()=>{un();Or=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=ie(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Fr,nf=ae(()=>{un();Fr=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=ie(t);break;case 11:i.endPoint=ie(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Ur,sf=ae(()=>{un();Ur=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=ie(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Br,rf=ae(()=>{un();Br=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=ie(t);break;case 11:i.middleOfText=ie(t);break;case 12:i.insertionPoint=ie(t);break;case 13:i.linearOrAngularPoint1=ie(t);break;case 14:i.linearOrAngularPoint2=ie(t);break;case 15:i.diameterOrRadiusPoint=ie(t);break;case 16:i.arcPoint=ie(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var kr,of=ae(()=>{un();kr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=ie(t);break;case 11:i.majorAxisEndPoint=ie(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var zr,af=ae(()=>{un();zr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=ie(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=ie(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Vr,lf=ae(()=>{un();Vr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(ie(t));break;case 11:i.vertices.push(ie(t));break;case 210:i.extrusionDirection=ie(t);break;case 100:break;default:Ce(i,e,t);break}e=t.next()}return i}}});function Qm(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,o=t.lastReadGroup;for(let c=0;c<n;c++){let l={};for(;!t.isEOF()&&!(o.code===0||s);){switch(o.code){case 10:if(i){s=!0;continue}l.x=o.value,i=!0;break;case 20:l.y=o.value;break;case 30:l.z=o.value;break;case 40:l.startWidth=o.value;break;case 41:l.endWidth=o.value;break;case 42:o.value!=0&&(l.bulge=o.value);break;default:return t.rewind(),i&&e.push(l),t.rewind(),e}o=t.next()}e.push(l),i=!1,s=!1}return t.rewind(),e}var Hr,cf=ae(()=>{un();Hr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=Qm(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Gr,hf=ae(()=>{un();Gr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=ie(t);break;case 11:i.directionVector=ie(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Xr,uf=ae(()=>{un();Xr=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=ie(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=ie(t);break;case 100:break;default:Ce(s,e,t);break}e=t.next()}return s}}});var Wr,ff=ae(()=>{un();Wr=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});function t0(n,t){let e=new Wr,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){e0(n,t);break}}return i}function e0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)Ce(e,t,n),t=n.next();return e}var Yr,df=ae(()=>{un();ff();Yr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=ie(t);break;default:Ce(i,e,t);break}e=t.next()}return i.vertices=t0(t,e),i}}});var $r,pf=ae(()=>{un();$r=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=ie(t);break;case 11:i.points[1]=ie(t);break;case 12:i.points[2]=ie(t);break;case 13:i.points[3]=ie(t);break;case 210:i.extrusionDirection=ie(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var qr,mf=ae(()=>{un();qr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(ie(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(ie(t));break;case 12:i.startTangent=ie(t);break;case 13:i.endTangent=ie(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=ie(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Zr,gf=ae(()=>{un();Zr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=ie(t);break;case 11:i.endPoint=ie(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var yf=Gu((xf,ca)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof ca=="object"&&ca.exports?ca.exports=t():n.log=t()})(xf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},o=null;function c(v,b){var y=v[b];if(typeof y.bind=="function")return y.bind(v);try{return Function.prototype.bind.call(y,v)}catch{return function(){return Function.prototype.apply.apply(y,[v,arguments])}}}function l(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function a(v){return v==="debug"&&(v="log"),typeof console===t?!1:v==="trace"&&e?l:console[v]!==void 0?c(console,v):console.log!==void 0?c(console,"log"):n}function f(){for(var v=this.getLevel(),b=0;b<i.length;b++){var y=i[b];this[y]=b<v?n:this.methodFactory(y,v,this.name)}if(this.log=this.debug,typeof console===t&&v<this.levels.SILENT)return"No console available for logging"}function d(v){return function(){typeof console!==t&&(f.call(this),this[v].apply(this,arguments))}}function g(v,b,y){return a(v)||d.apply(this,arguments)}function p(v,b){var y=this,_,T,C,S="loglevel";typeof v=="string"?S+=":"+v:typeof v=="symbol"&&(S=void 0);function L(U){var N=(i[U]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=N;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+N+";"}catch{}}}function E(){var U;if(!(typeof window===t||!S)){try{U=window.localStorage[S]}catch{}if(typeof U===t)try{var N=window.document.cookie,k=encodeURIComponent(S),V=N.indexOf(k+"=");V!==-1&&(U=/^([^;]+)/.exec(N.slice(V+k.length+1))[1])}catch{}return y.levels[U]===void 0&&(U=void 0),U}}function A(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function w(U){var N=U;if(typeof N=="string"&&y.levels[N.toUpperCase()]!==void 0&&(N=y.levels[N.toUpperCase()]),typeof N=="number"&&N>=0&&N<=y.levels.SILENT)return N;throw new TypeError("log.setLevel() called with invalid level: "+U)}y.name=v,y.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},y.methodFactory=b||g,y.getLevel=function(){return C??T??_},y.setLevel=function(U,N){return C=w(U),N!==!1&&L(C),f.call(y)},y.setDefaultLevel=function(U){T=w(U),E()||y.setLevel(U,!1)},y.resetLevel=function(){C=null,A(),f.call(y)},y.enableAll=function(U){y.setLevel(y.levels.TRACE,U)},y.disableAll=function(U){y.setLevel(y.levels.SILENT,U)},y.rebuild=function(){if(o!==y&&(_=w(o.getLevel())),f.call(y),o===y)for(var U in s)s[U].rebuild()},_=w(o?o.getLevel():"WARN");var D=E();D!=null&&(C=w(D)),f.call(y)}o=new p,o.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var y=s[b];return y||(y=s[b]=new p(b,o.methodFactory)),y};var x=typeof window!==t?window.log:void 0;return o.noConflict=function(){return typeof window!==t&&window.log===o&&(window.log=x),o},o.getLoggers=function(){return s},o.default=o,o})});function n0(n){n.registerEntityHandler(Dr),n.registerEntityHandler(Or),n.registerEntityHandler(Fr),n.registerEntityHandler(Ur),n.registerEntityHandler(Br),n.registerEntityHandler(kr),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Yr),n.registerEntityHandler($r),n.registerEntityHandler(qr),n.registerEntityHandler(Zr)}function ci(n,t,e){return n.code===t&&n.value===e}function ls(n){Se.default.debug("unhandled group "+vf(n))}function vf(n){return n.code+":"+n.value}function i0(n){return la[n]}var Se,Fs,Gc=ae(()=>{Qu();Hc();tf();ef();nf();sf();rf();of();af();lf();cf();hf();uf();df();pf();mf();gf();Se=Wu(yf());Se.default.setLevel("error");Fs=class{constructor(){this._entityHandlers={},n0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,o)=>{t.on("data",c=>{e+=c}),t.on("end",()=>{try{s(i._parse(e))}catch(c){o(c)}}),t.on("error",c=>{o(c)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),o=new Nr(s);if(!o.hasNext())throw Error("Empty file");let c=this,l;function a(){for(l=o.next();!o.isEOF();)if(l.code===0&&l.value==="SECTION"){if(l=o.next(),l.code!==2){console.error("Unexpected code %s after 0:SECTION",vf(l)),l=o.next();continue}l.value==="HEADER"?(Se.default.debug("> HEADER"),e.header=f(),Se.default.debug("<")):l.value==="BLOCKS"?(Se.default.debug("> BLOCKS"),e.blocks=d(),Se.default.debug("<")):l.value==="ENTITIES"?(Se.default.debug("> ENTITIES"),e.entities=C(!1),Se.default.debug("<")):l.value==="TABLES"?(Se.default.debug("> TABLES"),e.tables=p(),Se.default.debug("<")):l.value==="EOF"?Se.default.debug("EOF"):Se.default.warn("Skipping section '%s'",l.value)}else l=o.next()}function f(){let E=null,A=null,w={};for(l=o.next();;){if(ci(l,0,"ENDSEC")){E&&(w[E]=A);break}else l.code===9?(E&&(w[E]=A),E=l.value):l.code===10?A={x:l.value}:l.code===20?A.y=l.value:l.code===30?A.z=l.value:A=l.value;l=o.next()}return l=o.next(),w}function d(){let E={};for(l=o.next();l.value!=="EOF"&&!ci(l,0,"ENDSEC");)if(ci(l,0,"BLOCK")){Se.default.debug("block {");let A=g();Se.default.debug("}"),L(A),A.name?E[A.name]=A:Se.default.error('block with handle "'+A.handle+'" is missing a name.')}else ls(l),l=o.next();return E}function g(){let E={};for(l=o.next();l.value!=="EOF";){switch(l.code){case 1:E.xrefPath=l.value,l=o.next();break;case 2:E.name=l.value,l=o.next();break;case 3:E.name2=l.value,l=o.next();break;case 5:E.handle=l.value,l=o.next();break;case 8:E.layer=l.value,l=o.next();break;case 10:E.position=S(l),l=o.next();break;case 67:E.paperSpace=!!(l.value&&l.value==1),l=o.next();break;case 70:l.value!=0&&(E.type=l.value),l=o.next();break;case 100:l=o.next();break;case 330:E.ownerHandle=l.value,l=o.next();break;case 0:if(l.value=="ENDBLK")break;E.entities=C(!0);break;default:ls(l),l=o.next()}if(ci(l,0,"ENDBLK")){l=o.next();break}}return E}function p(){let E={};for(l=o.next();l.value!=="EOF"&&!ci(l,0,"ENDSEC");)ci(l,0,"TABLE")?(l=o.next(),T[l.value]?(Se.default.debug(l.value+" Table {"),E[T[l.value].tableName]=v(l),Se.default.debug("}")):Se.default.debug("Unhandled Table "+l.value)):l=o.next();return l=o.next(),E}let x="ENDTAB";function v(E){let A=T[E.value],w={},D=0;for(l=o.next();!ci(l,0,x);)switch(l.code){case 5:w.handle=l.value,l=o.next();break;case 330:w.ownerHandle=l.value,l=o.next();break;case 100:l.value==="AcDbSymbolTable"||ls(l),l=o.next();break;case 70:D=l.value,l=o.next();break;case 0:l.value===A.dxfSymbolName?w[A.tableRecordsProperty]=A.parseTableRecords():(ls(l),l=o.next());break;default:ls(l),l=o.next()}let U=w[A.tableRecordsProperty];if(U){let N=(()=>{if(U.constructor===Array)return U.length;if(typeof U=="object")return Object.keys(U).length})();D!==N&&Se.default.warn("Parsed "+N+" "+A.dxfSymbolName+"'s but expected "+D)}return l=o.next(),w}function b(){let E=[],A={};for(Se.default.debug("ViewPort {"),l=o.next();!ci(l,0,x);)switch(l.code){case 2:A.name=l.value,l=o.next();break;case 10:A.lowerLeftCorner=S(l),l=o.next();break;case 11:A.upperRightCorner=S(l),l=o.next();break;case 12:A.center=S(l),l=o.next();break;case 13:A.snapBasePoint=S(l),l=o.next();break;case 14:A.snapSpacing=S(l),l=o.next();break;case 15:A.gridSpacing=S(l),l=o.next();break;case 16:A.viewDirectionFromTarget=S(l),l=o.next();break;case 17:A.viewTarget=S(l),l=o.next();break;case 42:A.lensLength=l.value,l=o.next();break;case 43:A.frontClippingPlane=l.value,l=o.next();break;case 44:A.backClippingPlane=l.value,l=o.next();break;case 45:A.viewHeight=l.value,l=o.next();break;case 50:A.snapRotationAngle=l.value,l=o.next();break;case 51:A.viewTwistAngle=l.value,l=o.next();break;case 79:A.orthographicType=l.value,l=o.next();break;case 110:A.ucsOrigin=S(l),l=o.next();break;case 111:A.ucsXAxis=S(l),l=o.next();break;case 112:A.ucsYAxis=S(l),l=o.next();break;case 110:A.ucsOrigin=S(l),l=o.next();break;case 281:A.renderMode=l.value,l=o.next();break;case 281:A.defaultLightingType=l.value,l=o.next();break;case 292:A.defaultLightingOn=l.value,l=o.next();break;case 330:A.ownerHandle=l.value,l=o.next();break;case 63:case 421:case 431:A.ambientColor=l.value,l=o.next();break;case 0:l.value==="VPORT"&&(Se.default.debug("}"),E.push(A),Se.default.debug("ViewPort {"),A={},l=o.next());break;default:ls(l),l=o.next();break}return Se.default.debug("}"),E.push(A),E}function y(){let E={},A={},w=0,D;for(Se.default.debug("LType {"),l=o.next();!ci(l,0,"ENDTAB");)switch(l.code){case 2:A.name=l.value,D=l.value,l=o.next();break;case 3:A.description=l.value,l=o.next();break;case 73:w=l.value,w>0&&(A.pattern=[]),l=o.next();break;case 40:A.patternLength=l.value,l=o.next();break;case 49:A.pattern.push(l.value),l=o.next();break;case 0:Se.default.debug("}"),w>0&&w!==A.pattern.length&&Se.default.warn("lengths do not match on LTYPE pattern"),E[D]=A,A={},Se.default.debug("LType {"),l=o.next();break;default:l=o.next()}return Se.default.debug("}"),E[D]=A,E}function _(){let E={},A={},w;for(Se.default.debug("Layer {"),l=o.next();!ci(l,0,"ENDTAB");)switch(l.code){case 2:A.name=l.value,w=l.value,l=o.next();break;case 62:A.visible=l.value>=0,A.colorIndex=Math.abs(l.value),A.color=i0(A.colorIndex),l=o.next();break;case 70:A.frozen=(l.value&1)!=0||(l.value&2)!=0,l=o.next();break;case 0:l.value==="LAYER"&&(Se.default.debug("}"),E[w]=A,Se.default.debug("Layer {"),A={},w=void 0,l=o.next());break;default:ls(l),l=o.next();break}return Se.default.debug("}"),E[w]=A,E}let T={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:b},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:y},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:_}};function C(E){let A=[],w=E?"ENDBLK":"ENDSEC";for(E||(l=o.next());;)if(l.code===0){if(l.value===w)break;let D=c._entityHandlers[l.value];if(D!=null){Se.default.debug(l.value+" {");let U=D.parseEntity(o,l);l=o.lastReadGroup,Se.default.debug("}"),L(U),A.push(U)}else{Se.default.warn("Unhandled entity "+l.value),l=o.next();continue}}else l=o.next();return w=="ENDSEC"&&(l=o.next()),A}function S(E){let A={},w=E.code;if(A.x=E.value,w+=10,E=o.next(),E.code!=w)throw new Error("Expected code for point value to be "+w+" but got "+E.code+".");return A.y=E.value,w+=10,E=o.next(),E.code!=w?(o.rewind(),A):(A.z=E.value,A)}function L(E){if(!E)throw new TypeError("entity cannot be undefined or null");E.handle||(E.handle=i++)}return a(),e}}});var _f,bf=ae(()=>{Gc();Gc();_f=Fs});function Xc(n){let t;try{t=new _f().parseSync(n)}catch(b){throw new Error(`This DXF could not be read (${b.message||b}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=s0[e]??1,s=t.tables?.layer?.layers||{},o=[],c={},l=b=>{c[b]=(c[b]||0)+1},a=(b,y)=>{let _=b.colorIndex;if(b.color!==void 0&&_!==0&&_!==256)return Mf(b.color);if(_===0&&y)return y;let T=s[b.layer];return T&&T.color!==void 0?Mf(T.color):y||"#000000"},f=(b,y,_,T,C)=>{if(b.length<2)return;let S=as(b.map(L=>Rr(T,L)),y);S.length<2||o.push({pts:S,closed:y&&S.length>2,color:C,layer:_.layer||"0"})},d=b=>(b.extrusionDirectionZ??b.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:qu;function g(b,y,_){let T=Math.hypot(y.x-b.x,y.y-b.y);if(T<1e-12)return[];let C=Math.abs(_),S=T*(1+C*C)/(4*C),L=(b.x+y.x)/2,E=(b.y+y.y)/2,A=Math.sign(_)*(S-C*T/2),w=-(y.y-b.y)/T,D=(y.x-b.x)/T,U=L+w*A,N=E+D*A,k=Math.atan2(b.y-N,b.x-U),V=Math.atan2(y.y-N,y.x-U);return Os(U,N,S,k,V,_>0).slice(1)}function p(b,y,_){let T=(b.vertices||[]).filter(E=>Number.isFinite(E.x)&&Number.isFinite(E.y));if(T.length<2)return;let C=!!b.shape,S=[[T[0].x,T[0].y]],L=C?T.length:T.length-1;for(let E=0;E<L;E++){let A=T[E],w=T[(E+1)%T.length];A.bulge?S.push(...g(A,w,A.bulge)):S.push([w.x,w.y])}f(S,C,b,y,_)}function x(b,y,_){let T=(b.controlPoints||[]).map(E=>[E.x,E.y]),C=b.knotValues||[],S=b.degreeOfSplineCurve||3;if(T.length>S&&C.length===T.length+S+1){let E=C[S],A=C[T.length],w=0;for(let N=1;N<T.length;N++)w+=Math.hypot(T[N][0]-T[N-1][0],T[N][1]-T[N-1][1]);let D=Math.max(T.length*8,Math.min(4e3,Math.ceil(w/.2))),U=[];for(let N=0;N<=D;N++)U.push(o0(S,T,C,E+(A-E)*N/D));return f(U,!!b.closed,b,y,_)}let L=(b.fitPoints||[]).map(E=>[E.x,E.y]);L.length>1&&f(L,!!b.closed,b,y,_)}function v(b,y,_,T){if(!(T>8))for(let C of b||[]){if(C.inPaperSpace||C.visible===!1)continue;let S=s[C.layer];if(S&&(S.visible===!1||S.frozen))continue;let L=a(C,_),E=Oi(y,d(C));switch(C.type){case"LINE":C.vertices?.length>=2&&f(C.vertices.map(A=>[A.x,A.y]),!1,C,y,L);break;case"LWPOLYLINE":case"POLYLINE":if(C.is3dPolygonMesh||C.isPolyfaceMesh){l("mesh");break}p(C,E,L);break;case"CIRCLE":f(oa(C.center.x,C.center.y,C.radius),!0,C,E,L);break;case"ARC":f(Os(C.center.x,C.center.y,C.radius,C.startAngle,C.endAngle,!0),!1,C,E,L);break;case"ELLIPSE":{let A=C.startAngle===void 0||Math.abs((C.endAngle??0)-(C.startAngle??0)-Math.PI*2)<1e-6||C.startAngle===0&&Math.abs(C.endAngle-Math.PI*2)<1e-6,w=aa(C.center.x,C.center.y,C.majorAxisEndPoint.x,C.majorAxisEndPoint.y,C.axisRatio,C.startAngle??0,C.endAngle??Math.PI*2);f(w,A,C,E,L);break}case"SPLINE":x(C,y,L);break;case"SOLID":{let A=(C.points||[]).filter(Boolean);if(A.length>=3){let w=A.length===4?[A[0],A[1],A[3],A[2]]:A;f(w.map(D=>[D.x,D.y]).concat([[w[0].x,w[0].y]]),!0,C,E,L)}break}case"INSERT":{let A=t.blocks?.[C.name];if(!A){l("missing block");break}let w=(C.rotation||0)*Math.PI/180,D=Math.cos(w),U=Math.sin(w),N=C.xScale??1,k=C.yScale??1,V=A.position||{x:0,y:0},B=Math.max(1,C.columnCount||1),X=Math.max(1,C.rowCount||1);for(let q=0;q<X;q++)for(let z=0;z<B;z++){let K=(C.position?.x||0)+z*(C.columnSpacing||0)*D-q*(C.rowSpacing||0)*U,j=(C.position?.y||0)+z*(C.columnSpacing||0)*U+q*(C.rowSpacing||0)*D,lt=Oi(Oi(y,[D*N,U*N,-U*k,D*k,K,j]),[1,0,0,1,-V.x,-V.y]);v(A.entities,lt,L,T+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":l("text");break;case"DIMENSION":l("dimension");break;case"POINT":break;default:l(C.type.toLowerCase())}}}return v(t.entities,[i,0,0,i,0,0],null,0),{shapes:o,units:r0[e]??"mm",skipped:c}}function o0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let o=[];for(let c=0;c<=n;c++)o.push(t[c+s-n].slice());for(let c=1;c<=n;c++)for(let l=n;l>=c;l--){let a=l+s-n,f=e[a+n-c+1]-e[a],d=f===0?0:(i-e[a])/f;o[l]=[(1-d)*o[l-1][0]+d*o[l][0],(1-d)*o[l-1][1]+d*o[l][1]]}return o[n]}var s0,r0,Mf,Sf=ae(()=>{bf();Lr();s0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},r0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},Mf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function Wc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let o=0;o<Math.min(e.length-4,1024)&&i<0;o++)h0(e.subarray(o))&&(i=o);if(i<0)throw new Error(a0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let o=await s.getPage(1),c=await o.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),l=await s.getOptionalContentConfig().catch(()=>null);return{...u0(o,c,t.OPS,l),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function u0(n,{fnArray:t,argsArray:e},i,s){let o=[];for(let B in i)o[i[B]]=B;let c=n.getViewport({scale:1}),l=Oi([Jr,0,0,-Jr,0,c.height*Jr],c.transform),a=c.width*Jr,f=c.height*Jr,d=[],g={},p=B=>{g[B]=(g[B]||0)+1},x={ctm:l,stroke:"#000000",fill:"#000000"},v=[],b=[],y=[],_=null,T=[0,0],C=[0,0],S=!1,L=()=>{for(let B=b.length-1;B>=0;B--)if(b[B]?.layer!==void 0)return b[B].layer;return""},E=()=>b.some(B=>B?.hidden),A=(B,X)=>Rr(x.ctm,[B,X]),w=(B,X)=>{_={pts:[A(B,X)],closed:!1},y.push(_),T=C=[B,X]},D=()=>{_||w(T[0],T[1])},U=()=>{_&&(_.closed=!0,_=null,T=C)};function N(B,X){let q=0;for(let z of B)switch(o[z]){case"moveTo":w(X[q],X[q+1]),q+=2;break;case"lineTo":D(),T=[X[q],X[q+1]],_.pts.push(A(...T)),q+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{D();let K,j,lt;o[z]==="curveTo"?(K=[X[q],X[q+1]],j=[X[q+2],X[q+3]],lt=[X[q+4],X[q+5]],q+=6):o[z]==="curveTo2"?(K=T,j=[X[q],X[q+1]],lt=[X[q+2],X[q+3]],q+=4):(K=[X[q],X[q+1]],lt=[X[q+2],X[q+3]],j=lt,q+=4),Di(_.pts[_.pts.length-1],A(...K),A(...j),A(...lt),_.pts),T=lt;break}case"closePath":U();break;case"rectangle":{let[K,j,lt,J]=X.slice(q,q+4);q+=4,w(K,j),_.pts.push(A(K+lt,j),A(K+lt,j+J),A(K,j+J)),U();break}}}let k=B=>{if(!B.filled||B.stroked||B.color!=="#ffffff"||B.pts.length!==5)return!1;let X=B.pts.map(Mt=>Mt[0]),q=B.pts.map(Mt=>Mt[1]),z=Math.min(...X),K=Math.max(...X),j=Math.min(...q),lt=Math.max(...q),J=.1;return z>J||j>J||K<a-J||lt<f-J?!1:B.pts.every(Mt=>(Math.abs(Mt[0]-z)<J||Math.abs(Mt[0]-K)<J)&&(Math.abs(Mt[1]-j)<J||Math.abs(Mt[1]-lt)<J))};function V([B,X,q]){q&&U();let z=E();for(let K of y){let j=K.closed||X,lt=as(K.pts,j);if(lt.length<2)continue;let J={pts:lt,closed:j&&lt.length>2,color:B?x.stroke:x.fill,layer:L(),filled:X};if(z){p("hidden");continue}if(k({...J,stroked:B})){p("background");continue}d.push(J)}y=[],_=null}for(let B=0;B<t.length;B++){let X=o[t[B]],q=e[B];if(Ef[X]){V(Ef[X]);continue}if(l0.includes(X)){S=!0;continue}if(c0.includes(X)){p("image");continue}switch(X){case"constructPath":N(q[0],q[1]);break;case"endPath":y=[],_=null;break;case"save":v.push({...x});break;case"restore":v.length&&(x=v.pop());break;case"transform":x.ctm=Oi(x.ctm,q);break;case"paintFormXObjectBegin":v.push({...x}),q[0]&&(x.ctm=Oi(x.ctm,q[0]));break;case"paintFormXObjectEnd":v.length&&(x=v.pop());break;case"setStrokeRGBColor":x.stroke=wf(q);break;case"setFillRGBColor":x.fill=wf(q);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":S=!1;break;case"endText":S&&p("text"),S=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let z=q[0]==="OC"?q[1]:null;if(!z){b.push(null);break}let K=z.type==="OCG"?s?.getGroup(z.id):null;b.push({layer:K?.name??"",hidden:s?!s.isVisible(z):!1});break}case"beginMarkedContent":b.push(null);break;case"endMarkedContent":b.pop();break}}return{shapes:d,skipped:g}}var Jr,wf,a0,Ef,l0,c0,h0,Tf=ae(()=>{Lr();Jr=25.4/72,wf=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),a0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',Ef={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},l0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],c0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],h0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Af=ae(()=>{});var Cf=Gu((FS,ha)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof ha<"u"&&ha.exports?(ha.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,c=0xdeadbeefcafe,l=(c&16777215)==15715070;function a(r,h,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof h>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,h,u):h==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,h))}function f(){return new a(null,void 0,void 0)}function d(r,h,u,m,M,P){for(;--P>=0;){var F=h*this[r++]+u[m]+M;M=Math.floor(F/67108864),u[m++]=F&67108863}return M}function g(r,h,u,m,M,P){for(var F=h&32767,$=h>>15;--P>=0;){var Z=this[r]&32767,rt=this[r++]>>15,bt=$*Z+rt*F;Z=F*Z+((bt&32767)<<15)+u[m]+(M&1073741823),M=(Z>>>30)+(bt>>>15)+$*rt+(M>>>30),u[m++]=Z&1073741823}return M}function p(r,h,u,m,M,P){for(var F=h&16383,$=h>>14;--P>=0;){var Z=this[r]&16383,rt=this[r++]>>14,bt=$*Z+rt*F;Z=F*Z+((bt&16383)<<14)+u[m]+M,M=(Z>>28)+(bt>>14)+$*rt,u[m++]=Z&268435455}return M}l&&e=="Microsoft Internet Explorer"?(a.prototype.am=g,o=30):l&&e!="Netscape"?(a.prototype.am=d,o=26):(a.prototype.am=p,o=28),a.prototype.DB=o,a.prototype.DM=(1<<o)-1,a.prototype.DV=1<<o;var x=52;a.prototype.FV=Math.pow(2,x),a.prototype.F1=x-o,a.prototype.F2=2*o-x;var v="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,y,_;for(y=48,_=0;_<=9;++_)b[y++]=_;for(y=97,_=10;_<36;++_)b[y++]=_;for(y=65,_=10;_<36;++_)b[y++]=_;function T(r){return v.charAt(r)}function C(r,h){var u=b[r.charCodeAt(h)];return u??-1}function S(r){for(var h=this.t-1;h>=0;--h)r[h]=this[h];r.t=this.t,r.s=this.s}function L(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function E(r){var h=f();return h.fromInt(r),h}function A(r,h){var u;if(h==16)u=4;else if(h==8)u=3;else if(h==256)u=8;else if(h==2)u=1;else if(h==32)u=5;else if(h==4)u=2;else{this.fromRadix(r,h);return}this.t=0,this.s=0;for(var m=r.length,M=!1,P=0;--m>=0;){var F=u==8?r[m]&255:C(r,m);if(F<0){r.charAt(m)=="-"&&(M=!0);continue}M=!1,P==0?this[this.t++]=F:P+u>this.DB?(this[this.t-1]|=(F&(1<<this.DB-P)-1)<<P,this[this.t++]=F>>this.DB-P):this[this.t-1]|=F<<P,P+=u,P>=this.DB&&(P-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,P>0&&(this[this.t-1]|=(1<<this.DB-P)-1<<P)),this.clamp(),M&&a.ZERO.subTo(this,this)}function w(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function D(r){if(this.s<0)return"-"+this.negate().toString(r);var h;if(r==16)h=4;else if(r==8)h=3;else if(r==2)h=1;else if(r==32)h=5;else if(r==4)h=2;else return this.toRadix(r);var u=(1<<h)-1,m,M=!1,P="",F=this.t,$=this.DB-F*this.DB%h;if(F-- >0)for($<this.DB&&(m=this[F]>>$)>0&&(M=!0,P=T(m));F>=0;)$<h?(m=(this[F]&(1<<$)-1)<<h-$,m|=this[--F]>>($+=this.DB-h)):(m=this[F]>>($-=h)&u,$<=0&&($+=this.DB,--F)),m>0&&(M=!0),M&&(P+=T(m));return M?P:"0"}function U(){var r=f();return a.ZERO.subTo(this,r),r}function N(){return this.s<0?this.negate():this}function k(r){var h=this.s-r.s;if(h!=0)return h;var u=this.t;if(h=u-r.t,h!=0)return this.s<0?-h:h;for(;--u>=0;)if((h=this[u]-r[u])!=0)return h;return 0}function V(r){var h=1,u;return(u=r>>>16)!=0&&(r=u,h+=16),(u=r>>8)!=0&&(r=u,h+=8),(u=r>>4)!=0&&(r=u,h+=4),(u=r>>2)!=0&&(r=u,h+=2),(u=r>>1)!=0&&(r=u,h+=1),h}function B(){return this.t<=0?0:this.DB*(this.t-1)+V(this[this.t-1]^this.s&this.DM)}function X(r,h){var u;for(u=this.t-1;u>=0;--u)h[u+r]=this[u];for(u=r-1;u>=0;--u)h[u]=0;h.t=this.t+r,h.s=this.s}function q(r,h){for(var u=r;u<this.t;++u)h[u-r]=this[u];h.t=Math.max(this.t-r,0),h.s=this.s}function z(r,h){var u=r%this.DB,m=this.DB-u,M=(1<<m)-1,P=Math.floor(r/this.DB),F=this.s<<u&this.DM,$;for($=this.t-1;$>=0;--$)h[$+P+1]=this[$]>>m|F,F=(this[$]&M)<<u;for($=P-1;$>=0;--$)h[$]=0;h[P]=F,h.t=this.t+P+1,h.s=this.s,h.clamp()}function K(r,h){h.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){h.t=0;return}var m=r%this.DB,M=this.DB-m,P=(1<<m)-1;h[0]=this[u]>>m;for(var F=u+1;F<this.t;++F)h[F-u-1]|=(this[F]&P)<<M,h[F-u]=this[F]>>m;m>0&&(h[this.t-u-1]|=(this.s&P)<<M),h.t=this.t-u,h.clamp()}function j(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]-r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m-=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m-=r[u],h[u++]=m&this.DM,m>>=this.DB;m-=r.s}h.s=m<0?-1:0,m<-1?h[u++]=this.DV+m:m>0&&(h[u++]=m),h.t=u,h.clamp()}function lt(r,h){var u=this.abs(),m=r.abs(),M=u.t;for(h.t=M+m.t;--M>=0;)h[M]=0;for(M=0;M<m.t;++M)h[M+u.t]=u.am(0,m[M],h,M,0,u.t);h.s=0,h.clamp(),this.s!=r.s&&a.ZERO.subTo(h,h)}function J(r){for(var h=this.abs(),u=r.t=2*h.t;--u>=0;)r[u]=0;for(u=0;u<h.t-1;++u){var m=h.am(u,h[u],r,2*u,0,1);(r[u+h.t]+=h.am(u+1,2*h[u],r,2*u+1,m,h.t-u-1))>=h.DV&&(r[u+h.t]-=h.DV,r[u+h.t+1]=1)}r.t>0&&(r[r.t-1]+=h.am(u,h[u],r,2*u,0,1)),r.s=0,r.clamp()}function Mt(r,h,u){var m=r.abs();if(!(m.t<=0)){var M=this.abs();if(M.t<m.t){h?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var P=f(),F=this.s,$=r.s,Z=this.DB-V(m[m.t-1]);Z>0?(m.lShiftTo(Z,P),M.lShiftTo(Z,u)):(m.copyTo(P),M.copyTo(u));var rt=P.t,bt=P[rt-1];if(bt!=0){var _t=bt*(1<<this.F1)+(rt>1?P[rt-2]>>this.F2:0),Et=this.FV/_t,Kt=(1<<this.F1)/_t,ue=1<<this.F2,xe=u.t,Be=xe-rt,An=h??f();for(P.dlShiftTo(Be,An),u.compareTo(An)>=0&&(u[u.t++]=1,u.subTo(An,u)),a.ONE.dlShiftTo(rt,An),An.subTo(P,P);P.t<rt;)P[P.t++]=0;for(;--Be>=0;){var li=u[--xe]==bt?this.DM:Math.floor(u[xe]*Et+(u[xe-1]+ue)*Kt);if((u[xe]+=P.am(0,li,u,Be,0,rt))<li)for(P.dlShiftTo(Be,An),u.subTo(An,u);u[xe]<--li;)u.subTo(An,u)}h!=null&&(u.drShiftTo(rt,h),F!=$&&a.ZERO.subTo(h,h)),u.t=rt,u.clamp(),Z>0&&u.rShiftTo(Z,u),F<0&&a.ZERO.subTo(u,u)}}}function pt(r){var h=f();return this.abs().divRemTo(r,null,h),this.s<0&&h.compareTo(a.ZERO)>0&&r.subTo(h,h),h}function zt(r){this.m=r}function Ht(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Qt(r){return r}function ut(r){r.divRemTo(this.m,null,r)}function gt(r,h,u){r.multiplyTo(h,u),this.reduce(u)}function Ut(r,h){r.squareTo(h),this.reduce(h)}zt.prototype.convert=Ht,zt.prototype.revert=Qt,zt.prototype.reduce=ut,zt.prototype.mulTo=gt,zt.prototype.sqrTo=Ut;function te(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var h=r&3;return h=h*(2-(r&15)*h)&15,h=h*(2-(r&255)*h)&255,h=h*(2-((r&65535)*h&65535))&65535,h=h*(2-r*h%this.DV)%this.DV,h>0?this.DV-h:-h}function Ot(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function ce(r){var h=f();return r.abs().dlShiftTo(this.m.t,h),h.divRemTo(this.m,null,h),r.s<0&&h.compareTo(a.ZERO)>0&&this.m.subTo(h,h),h}function ve(r){var h=f();return r.copyTo(h),this.reduce(h),h}function se(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var h=0;h<this.m.t;++h){var u=r[h]&32767,m=u*this.mpl+((u*this.mph+(r[h]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=h+this.m.t,r[u]+=this.m.am(0,m,r,h,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function de(r,h){r.squareTo(h),this.reduce(h)}function be(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Ot.prototype.convert=ce,Ot.prototype.revert=ve,Ot.prototype.reduce=se,Ot.prototype.mulTo=be,Ot.prototype.sqrTo=de;function he(){return(this.t>0?this[0]&1:this.s)==0}function Ie(r,h){if(r>4294967295||r<1)return a.ONE;var u=f(),m=f(),M=h.convert(this),P=V(r)-1;for(M.copyTo(u);--P>=0;)if(h.sqrTo(u,m),(r&1<<P)>0)h.mulTo(m,M,u);else{var F=u;u=m,m=F}return h.revert(u)}function Oe(r,h){var u;return r<256||h.isEven()?u=new zt(h):u=new Ot(h),this.exp(r,u)}a.prototype.copyTo=S,a.prototype.fromInt=L,a.prototype.fromString=A,a.prototype.clamp=w,a.prototype.dlShiftTo=X,a.prototype.drShiftTo=q,a.prototype.lShiftTo=z,a.prototype.rShiftTo=K,a.prototype.subTo=j,a.prototype.multiplyTo=lt,a.prototype.squareTo=J,a.prototype.divRemTo=Mt,a.prototype.invDigit=te,a.prototype.isEven=he,a.prototype.exp=Ie,a.prototype.toString=D,a.prototype.negate=U,a.prototype.abs=N,a.prototype.compareTo=k,a.prototype.bitLength=B,a.prototype.mod=pt,a.prototype.modPowInt=Oe,a.ZERO=E(0),a.ONE=E(1);function Ve(){var r=f();return this.copyTo(r),r}function Fe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function He(){return this.t==0?this.s:this[0]<<24>>24}function nt(){return this.t==0?this.s:this[0]<<16>>16}function Je(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function Ae(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function H(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var h=this.chunkSize(r),u=Math.pow(r,h),m=E(u),M=f(),P=f(),F="";for(this.divRemTo(m,M,P);M.signum()>0;)F=(u+P.intValue()).toString(r).substr(1)+F,M.divRemTo(m,M,P);return P.intValue().toString(r)+F}function I(r,h){this.fromInt(0),h==null&&(h=10);for(var u=this.chunkSize(h),m=Math.pow(h,u),M=!1,P=0,F=0,$=0;$<r.length;++$){var Z=C(r,$);if(Z<0){r.charAt($)=="-"&&this.signum()==0&&(M=!0);continue}F=h*F+Z,++P>=u&&(this.dMultiply(m),this.dAddOffset(F,0),P=0,F=0)}P>0&&(this.dMultiply(Math.pow(h,P)),this.dAddOffset(F,0)),M&&a.ZERO.subTo(this,this)}function at(r,h,u){if(typeof h=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(a.ONE.shiftLeft(r-1),Yt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(h);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(a.ONE.shiftLeft(r-1),this);else{var m=new Array,M=r&7;m.length=(r>>3)+1,h.nextBytes(m),M>0?m[0]&=(1<<M)-1:m[0]=0,this.fromString(m,256)}}function ft(){var r=this.t,h=new Array;h[0]=this.s;var u=this.DB-r*this.DB%8,m,M=0;if(r-- >0)for(u<this.DB&&(m=this[r]>>u)!=(this.s&this.DM)>>u&&(h[M++]=m|this.s<<this.DB-u);r>=0;)u<8?(m=(this[r]&(1<<u)-1)<<8-u,m|=this[--r]>>(u+=this.DB-8)):(m=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(m&128)!=0&&(m|=-256),M==0&&(this.s&128)!=(m&128)&&++M,(M>0||m!=this.s)&&(h[M++]=m);return h}function mt(r){return this.compareTo(r)==0}function At(r){return this.compareTo(r)<0?this:r}function Lt(r){return this.compareTo(r)>0?this:r}function xt(r,h,u){var m,M,P=Math.min(r.t,this.t);for(m=0;m<P;++m)u[m]=h(this[m],r[m]);if(r.t<this.t){for(M=r.s&this.DM,m=P;m<this.t;++m)u[m]=h(this[m],M);u.t=this.t}else{for(M=this.s&this.DM,m=P;m<r.t;++m)u[m]=h(M,r[m]);u.t=r.t}u.s=h(this.s,r.s),u.clamp()}function St(r,h){return r&h}function It(r){var h=f();return this.bitwiseTo(r,St,h),h}function Yt(r,h){return r|h}function Y(r){var h=f();return this.bitwiseTo(r,Yt,h),h}function Rt(r,h){return r^h}function $t(r){var h=f();return this.bitwiseTo(r,Rt,h),h}function jt(r,h){return r&~h}function oe(r){var h=f();return this.bitwiseTo(r,jt,h),h}function et(){for(var r=f(),h=0;h<this.t;++h)r[h]=this.DM&~this[h];return r.t=this.t,r.s=~this.s,r}function Nt(r){var h=f();return r<0?this.rShiftTo(-r,h):this.lShiftTo(r,h),h}function yt(r){var h=f();return r<0?this.lShiftTo(-r,h):this.rShiftTo(r,h),h}function Dt(r){if(r==0)return-1;var h=0;return(r&65535)==0&&(r>>=16,h+=16),(r&255)==0&&(r>>=8,h+=8),(r&15)==0&&(r>>=4,h+=4),(r&3)==0&&(r>>=2,h+=2),(r&1)==0&&++h,h}function Bt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Dt(this[r]);return this.s<0?this.t*this.DB:-1}function wt(r){for(var h=0;r!=0;)r&=r-1,++h;return h}function qt(){for(var r=0,h=this.s&this.DM,u=0;u<this.t;++u)r+=wt(this[u]^h);return r}function Gt(r){var h=Math.floor(r/this.DB);return h>=this.t?this.s!=0:(this[h]&1<<r%this.DB)!=0}function Me(r,h){var u=a.ONE.shiftLeft(r);return this.bitwiseTo(u,h,u),u}function Ee(r){return this.changeBit(r,Yt)}function _n(r){return this.changeBit(r,jt)}function bn(r){return this.changeBit(r,Rt)}function Pr(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]+r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m+=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m+=r[u],h[u++]=m&this.DM,m>>=this.DB;m+=r.s}h.s=m<0?-1:0,m>0?h[u++]=m:m<-1&&(h[u++]=this.DV+m),h.t=u,h.clamp()}function rs(r){var h=f();return this.addTo(r,h),h}function os(r){var h=f();return this.subTo(r,h),h}function Rn(r){var h=f();return this.multiplyTo(r,h),h}function Ir(){var r=f();return this.squareTo(r),r}function Rs(r){var h=f();return this.divRemTo(r,h,null),h}function We(r){var h=f();return this.divRemTo(r,null,h),h}function kn(r){var h=f(),u=f();return this.divRemTo(r,h,u),new Array(h,u)}function Ni(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Ls(r,h){if(r!=0){for(;this.t<=h;)this[this.t++]=0;for(this[h]+=r;this[h]>=this.DV;)this[h]-=this.DV,++h>=this.t&&(this[this.t++]=0),++this[h]}}function oi(){}function ai(r){return r}function O(r,h,u){r.multiplyTo(h,u)}function G(r,h){r.squareTo(h)}oi.prototype.convert=ai,oi.prototype.revert=ai,oi.prototype.mulTo=O,oi.prototype.sqrTo=G;function ht(r){return this.exp(r,new oi)}function ct(r,h,u){var m=Math.min(this.t+r.t,h);for(u.s=0,u.t=m;m>0;)u[--m]=0;var M;for(M=u.t-this.t;m<M;++m)u[m+this.t]=this.am(0,r[m],u,m,0,this.t);for(M=Math.min(r.t,h);m<M;++m)this.am(0,r[m],u,m,0,h-m);u.clamp()}function Q(r,h,u){--h;var m=u.t=this.t+r.t-h;for(u.s=0;--m>=0;)u[m]=0;for(m=Math.max(h-this.t,0);m<r.t;++m)u[this.t+m-h]=this.am(h-m,r[m],u,0,0,this.t+m-h);u.clamp(),u.drShiftTo(1,u)}function dt(r){this.r2=f(),this.q3=f(),a.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function Xt(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var h=f();return r.copyTo(h),this.reduce(h),h}function me(r){return r}function vt(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function R(r,h){r.squareTo(h),this.reduce(h)}function W(r,h,u){r.multiplyTo(h,u),this.reduce(u)}dt.prototype.convert=Xt,dt.prototype.revert=me,dt.prototype.reduce=vt,dt.prototype.mulTo=W,dt.prototype.sqrTo=R;function ot(r,h){var u=r.bitLength(),m,M=E(1),P;if(u<=0)return M;u<18?m=1:u<48?m=3:u<144?m=4:u<768?m=5:m=6,u<8?P=new zt(h):h.isEven()?P=new dt(h):P=new Ot(h);var F=new Array,$=3,Z=m-1,rt=(1<<m)-1;if(F[1]=P.convert(this),m>1){var bt=f();for(P.sqrTo(F[1],bt);$<=rt;)F[$]=f(),P.mulTo(bt,F[$-2],F[$]),$+=2}var _t=r.t-1,Et,Kt=!0,ue=f(),xe;for(u=V(r[_t])-1;_t>=0;){for(u>=Z?Et=r[_t]>>u-Z&rt:(Et=(r[_t]&(1<<u+1)-1)<<Z-u,_t>0&&(Et|=r[_t-1]>>this.DB+u-Z)),$=m;(Et&1)==0;)Et>>=1,--$;if((u-=$)<0&&(u+=this.DB,--_t),Kt)F[Et].copyTo(M),Kt=!1;else{for(;$>1;)P.sqrTo(M,ue),P.sqrTo(ue,M),$-=2;$>0?P.sqrTo(M,ue):(xe=M,M=ue,ue=xe),P.mulTo(ue,F[Et],M)}for(;_t>=0&&(r[_t]&1<<u)==0;)P.sqrTo(M,ue),xe=M,M=ue,ue=xe,--u<0&&(u=this.DB-1,--_t)}return P.revert(M)}function it(r){var h=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(h.compareTo(u)<0){var m=h;h=u,u=m}var M=h.getLowestSetBit(),P=u.getLowestSetBit();if(P<0)return h;for(M<P&&(P=M),P>0&&(h.rShiftTo(P,h),u.rShiftTo(P,u));h.signum()>0;)(M=h.getLowestSetBit())>0&&h.rShiftTo(M,h),(M=u.getLowestSetBit())>0&&u.rShiftTo(M,u),h.compareTo(u)>=0?(h.subTo(u,h),h.rShiftTo(1,h)):(u.subTo(h,u),u.rShiftTo(1,u));return P>0&&u.lShiftTo(P,u),u}function st(r){if(r<=0)return 0;var h=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(h==0)u=this[0]%r;else for(var m=this.t-1;m>=0;--m)u=(h*u+this[m])%r;return u}function Pt(r){var h=r.isEven();if(this.isEven()&&h||r.signum()==0)return a.ZERO;for(var u=r.clone(),m=this.clone(),M=E(1),P=E(0),F=E(0),$=E(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),h?((!M.isEven()||!P.isEven())&&(M.addTo(this,M),P.subTo(r,P)),M.rShiftTo(1,M)):P.isEven()||P.subTo(r,P),P.rShiftTo(1,P);for(;m.isEven();)m.rShiftTo(1,m),h?((!F.isEven()||!$.isEven())&&(F.addTo(this,F),$.subTo(r,$)),F.rShiftTo(1,F)):$.isEven()||$.subTo(r,$),$.rShiftTo(1,$);u.compareTo(m)>=0?(u.subTo(m,u),h&&M.subTo(F,M),P.subTo($,P)):(m.subTo(u,m),h&&F.subTo(M,F),$.subTo(P,$))}if(m.compareTo(a.ONE)!=0)return a.ZERO;if($.compareTo(r)>=0)return $.subtract(r);if($.signum()<0)$.addTo(r,$);else return $;return $.signum()<0?$.add(r):$}var Tt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Ct=(1<<26)/Tt[Tt.length-1];function Vt(r){var h,u=this.abs();if(u.t==1&&u[0]<=Tt[Tt.length-1]){for(h=0;h<Tt.length;++h)if(u[0]==Tt[h])return!0;return!1}if(u.isEven())return!1;for(h=1;h<Tt.length;){for(var m=Tt[h],M=h+1;M<Tt.length&&m<Ct;)m*=Tt[M++];for(m=u.modInt(m);h<M;)if(m%Tt[h++]==0)return!1}return u.millerRabin(r)}function Zt(r){var h=this.subtract(a.ONE),u=h.getLowestSetBit();if(u<=0)return!1;var m=h.shiftRight(u);r=r+1>>1,r>Tt.length&&(r=Tt.length);for(var M=f(),P=0;P<r;++P){M.fromInt(Tt[Math.floor(Math.random()*Tt.length)]);var F=M.modPow(m,this);if(F.compareTo(a.ONE)!=0&&F.compareTo(h)!=0){for(var $=1;$++<u&&F.compareTo(h)!=0;)if(F=F.modPowInt(2,this),F.compareTo(a.ONE)==0)return!1;if(F.compareTo(h)!=0)return!1}}return!0}a.prototype.chunkSize=Je,a.prototype.toRadix=H,a.prototype.fromRadix=I,a.prototype.fromNumber=at,a.prototype.bitwiseTo=xt,a.prototype.changeBit=Me,a.prototype.addTo=Pr,a.prototype.dMultiply=Ni,a.prototype.dAddOffset=Ls,a.prototype.multiplyLowerTo=ct,a.prototype.multiplyUpperTo=Q,a.prototype.modInt=st,a.prototype.millerRabin=Zt,a.prototype.clone=Ve,a.prototype.intValue=Fe,a.prototype.byteValue=He,a.prototype.shortValue=nt,a.prototype.signum=Ae,a.prototype.toByteArray=ft,a.prototype.equals=mt,a.prototype.min=At,a.prototype.max=Lt,a.prototype.and=It,a.prototype.or=Y,a.prototype.xor=$t,a.prototype.andNot=oe,a.prototype.not=et,a.prototype.shiftLeft=Nt,a.prototype.shiftRight=yt,a.prototype.getLowestSetBit=Bt,a.prototype.bitCount=qt,a.prototype.testBit=Gt,a.prototype.setBit=Ee,a.prototype.clearBit=_n,a.prototype.flipBit=bn,a.prototype.add=rs,a.prototype.subtract=os,a.prototype.multiply=Rn,a.prototype.divide=Rs,a.prototype.remainder=We,a.prototype.divideAndRemainder=kn,a.prototype.modPow=ot,a.prototype.modInverse=Pt,a.prototype.pow=ht,a.prototype.gcd=it,a.prototype.isProbablePrime=Vt,a.prototype.square=Ir;var Ft=a;Ft.prototype.IsNegative=function(){return this.compareTo(Ft.ZERO)==-1},Ft.op_Equality=function(r,h){return r.compareTo(h)==0},Ft.op_Inequality=function(r,h){return r.compareTo(h)!=0},Ft.op_GreaterThan=function(r,h){return r.compareTo(h)>0},Ft.op_LessThan=function(r,h){return r.compareTo(h)<0},Ft.op_Addition=function(r,h){return new Ft(r,void 0,void 0).add(new Ft(h,void 0,void 0))},Ft.op_Subtraction=function(r,h){return new Ft(r,void 0,void 0).subtract(new Ft(h,void 0,void 0))},Ft.Int128Mul=function(r,h){return new Ft(r,void 0,void 0).multiply(new Ft(h,void 0,void 0))},Ft.op_Division=function(r,h){return r.divide(h)},Ft.prototype.ToDouble=function(){return parseFloat(this.toString())};var ge=function(r,h){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in h.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=h.prototype[u]);for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}else{for(var m=Object.getOwnPropertyNames(h.prototype),M=0;M<m.length;M++)typeof Object.getOwnPropertyDescriptor(r.prototype,m[M])>"u"&&Object.defineProperty(r.prototype,m[M],Object.getOwnPropertyDescriptor(h.prototype,m[M]));for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,h){this.X=r,this.Y=h},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,h=this.m_Parent;h!==null;)r=!r,h=h.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var h=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=h},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,h=this.m_AllPolys.length;r<h;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},ge(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,h){return Math.max(r,h)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,h=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,h===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(h===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var m=r[0];typeof m.Z>"u"&&(m.Z=0),this.X=m.X,this.Y=m.Y,this.Z=m.Z}else this.X=0,this.Y=0,this.Z=0;else if(h===2)this.X=r[0],this.Y=r[1];else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var m=r[0];this.X=m.X,this.Y=m.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,h){return r.X===h.X&&r.Y===h.Y},n.IntPoint.op_Inequality=function(r,h){return r.X!==h.X||r.Y!==h.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,h,u){this.X=r,this.Y=h,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,h=r.length;if(h===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(h===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,h,u,m){this.left=r,this.top=h,this.right=u,this.bottom=m},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,h){var u=h.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,h){var u=h;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==h);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,h,u,m){return m?r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&Ft.op_Equality(Ft.Int128Mul(r.X-h.X,u.Y-h.Y),Ft.Int128Mul(u.X-h.X,r.Y-h.Y)):r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&(r.X-h.X)*(u.Y-h.Y)===(u.X-h.X)*(r.Y-h.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,h,u){for(var m=h;;){if(this.PointOnLineSegment(r,m.Pt,m.Next.Pt,u))return!0;if(m=m.Next,m===h)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,h=r.length,u,m,M,P,F,$,Z;return h===3?(u=r[0],m=r[1],Z=r[2],Z?Ft.op_Equality(Ft.Int128Mul(u.Delta.Y,m.Delta.X),Ft.Int128Mul(u.Delta.X,m.Delta.Y)):n.Cast_Int64(u.Delta.Y*m.Delta.X)===n.Cast_Int64(u.Delta.X*m.Delta.Y)):h===4?(M=r[0],P=r[1],F=r[2],Z=r[3],Z?Ft.op_Equality(Ft.Int128Mul(M.Y-P.Y,P.X-F.X),Ft.Int128Mul(M.X-P.X,P.Y-F.Y)):n.Cast_Int64((M.Y-P.Y)*(P.X-F.X))-n.Cast_Int64((M.X-P.X)*(P.Y-F.Y))===0):(M=r[0],P=r[1],F=r[2],$=r[3],Z=r[4],Z?Ft.op_Equality(Ft.Int128Mul(M.Y-P.Y,F.X-$.X),Ft.Int128Mul(M.X-P.X,F.Y-$.Y)):n.Cast_Int64((M.Y-P.Y)*(F.X-$.X))-n.Cast_Int64((M.X-P.X)*(F.Y-$.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,h,u){return u?Ft.op_Equality(Ft.Int128Mul(r.Delta.Y,h.Delta.X),Ft.Int128Mul(r.Delta.X,h.Delta.Y)):n.Cast_Int64(r.Delta.Y*h.Delta.X)===n.Cast_Int64(r.Delta.X*h.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,h,u,m){return m?Ft.op_Equality(Ft.Int128Mul(r.Y-h.Y,h.X-u.X),Ft.Int128Mul(r.X-h.X,h.Y-u.Y)):n.Cast_Int64((r.Y-h.Y)*(h.X-u.X))-n.Cast_Int64((r.X-h.X)*(h.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,h,u,m,M){return M?Ft.op_Equality(Ft.Int128Mul(r.Y-h.Y,u.X-m.X),Ft.Int128Mul(r.X-h.X,u.Y-m.Y)):n.Cast_Int64((r.Y-h.Y)*(u.X-m.X))-n.Cast_Int64((r.X-h.X)*(u.Y-m.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,h=this.m_edges.length;r<h;++r){for(var u=0,m=this.m_edges[r].length;u<m;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,h){h.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(h.Value=!0,this.RangeTest(r,h))},n.ClipperBase.prototype.InitEdge=function(r,h,u,m){r.Next=h,r.Prev=u,r.Curr.X=m.X,r.Curr.Y=m.Y,n.use_xyz&&(r.Curr.Z=m.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,h){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=h},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var h;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(h=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){h.Prev.Bot.X<r.Bot.X&&(r=h);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,h){var u,m=r,M;if(m.OutIdx===n.ClipperBase.Skip){if(r=m,h){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===m)h?m=r.Next:m=r.Prev;else{h?r=m.Next:r=m.Prev;var P=new n.LocalMinima;P.Next=null,P.Y=r.Bot.Y,P.LeftBound=null,P.RightBound=r,r.WindDelta=0,m=this.ProcessBound(r,h),this.InsertLocalMinima(P)}return m}if(r.Dx===n.ClipperBase.horizontal&&(h?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,h){for(;m.Top.Y===m.Next.Bot.Y&&m.Next.OutIdx!==n.ClipperBase.Skip;)m=m.Next;if(m.Dx===n.ClipperBase.horizontal&&m.Next.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Prev.Dx===n.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>m.Next.Top.X&&(m=M.Prev)}for(;r!==m;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),m=m.Next}else{for(;m.Top.Y===m.Prev.Bot.Y&&m.Prev.OutIdx!==n.ClipperBase.Skip;)m=m.Prev;if(m.Dx===n.ClipperBase.horizontal&&m.Prev.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Next.Dx===n.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===m.Prev.Top.X||M.Next.Top.X>m.Prev.Top.X)&&(m=M.Next)}for(;r!==m;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),m=m.Prev}return m},n.ClipperBase.prototype.AddPath=function(r,h,u){n.use_lines?!u&&h===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var m=r.length-1;if(u)for(;m>0&&n.IntPoint.op_Equality(r[m],r[0]);)--m;for(;m>0&&n.IntPoint.op_Equality(r[m],r[m-1]);)--m;if(u&&m<2||!u&&m<1)return!1;for(var M=new Array,P=0;P<=m;P++)M.push(new n.TEdge);var F=!0;M[1].Curr.X=r[1].X,M[1].Curr.Y=r[1].Y,n.use_xyz&&(M[1].Curr.Z=r[1].Z);var $={Value:this.m_UseFullRange};this.RangeTest(r[0],$),this.m_UseFullRange=$.Value,$.Value=this.m_UseFullRange,this.RangeTest(r[m],$),this.m_UseFullRange=$.Value,this.InitEdge(M[0],M[1],M[m],r[0]),this.InitEdge(M[m],M[0],M[m-1],r[m]);for(var P=m-1;P>=1;--P)$.Value=this.m_UseFullRange,this.RangeTest(r[P],$),this.m_UseFullRange=$.Value,this.InitEdge(M[P],M[P+1],M[P-1],r[P]);for(var Z=M[0],rt=Z,bt=Z;;){if(rt.Curr===rt.Next.Curr&&(u||rt.Next!==Z)){if(rt===rt.Next)break;rt===Z&&(Z=rt.Next),rt=this.RemoveEdge(rt),bt=rt;continue}if(rt.Prev===rt.Next)break;if(u&&n.ClipperBase.SlopesEqual4(rt.Prev.Curr,rt.Curr,rt.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(rt.Prev.Curr,rt.Curr,rt.Next.Curr))){rt===Z&&(Z=rt.Next),rt=this.RemoveEdge(rt),rt=rt.Prev,bt=rt;continue}if(rt=rt.Next,rt===bt||!u&&rt.Next===Z)break}if(!u&&rt===rt.Next||u&&rt.Prev===rt.Next)return!1;u||(this.m_HasOpenPaths=!0,Z.Prev.OutIdx=n.ClipperBase.Skip),rt=Z;do this.InitEdge2(rt,h),rt=rt.Next,F&&rt.Curr.Y!==Z.Curr.Y&&(F=!1);while(rt!==Z);if(F){if(u)return!1;rt.Prev.OutIdx=n.ClipperBase.Skip;var _t=new n.LocalMinima;for(_t.Next=null,_t.Y=rt.Bot.Y,_t.LeftBound=null,_t.RightBound=rt,_t.RightBound.Side=n.EdgeSide.esRight,_t.RightBound.WindDelta=0;rt.Bot.X!==rt.Prev.Top.X&&this.ReverseHorizontal(rt),rt.Next.OutIdx!==n.ClipperBase.Skip;)rt.NextInLML=rt.Next,rt=rt.Next;return this.InsertLocalMinima(_t),this.m_edges.push(M),!0}this.m_edges.push(M);var Et,Kt=null;for(n.IntPoint.op_Equality(rt.Prev.Bot,rt.Prev.Top)&&(rt=rt.Next);rt=this.FindNextLocMin(rt),rt!==Kt;){Kt===null&&(Kt=rt);var _t=new n.LocalMinima;_t.Next=null,_t.Y=rt.Bot.Y,rt.Dx<rt.Prev.Dx?(_t.LeftBound=rt.Prev,_t.RightBound=rt,Et=!1):(_t.LeftBound=rt,_t.RightBound=rt.Prev,Et=!0),_t.LeftBound.Side=n.EdgeSide.esLeft,_t.RightBound.Side=n.EdgeSide.esRight,u?_t.LeftBound.Next===_t.RightBound?_t.LeftBound.WindDelta=-1:_t.LeftBound.WindDelta=1:_t.LeftBound.WindDelta=0,_t.RightBound.WindDelta=-_t.LeftBound.WindDelta,rt=this.ProcessBound(_t.LeftBound,Et),rt.OutIdx===n.ClipperBase.Skip&&(rt=this.ProcessBound(rt,Et));var ue=this.ProcessBound(_t.RightBound,!Et);ue.OutIdx===n.ClipperBase.Skip&&(ue=this.ProcessBound(ue,!Et)),_t.LeftBound.OutIdx===n.ClipperBase.Skip?_t.LeftBound=null:_t.RightBound.OutIdx===n.ClipperBase.Skip&&(_t.RightBound=null),this.InsertLocalMinima(_t),Et||(rt=ue)}return!0},n.ClipperBase.prototype.AddPaths=function(r,h,u){for(var m=!1,M=0,P=r.length;M<P;++M)this.AddPath(r[M],h,u)&&(m=!0);return m},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,h,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(u,h)?!1:r.X!==u.X?h.X>r.X==h.X<u.X:h.Y>r.Y==h.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var h=r.Next;return r.Prev=null,h},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var h=this.m_MinimaList;h.Next!==null&&r.Y<h.Next.Y;)h=h.Next;r.Next=h.Next,h.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,h){return h.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var h=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=h,n.use_xyz&&(h=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=h)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var h=r.LeftBound;h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),h=r.RightBound,h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var h=new n.Scanbeam;h.Y=r,h.Next=this.m_Scanbeam,this.m_Scanbeam=h}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var m=new n.Scanbeam;m.Y=r,m.Next=u.Next,u.Next=m}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var h=this.m_PolyOuts[r];h.Pts=null,h=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var h=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,h!==null?h.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=h,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,h){if(!(r.NextInAEL===r.PrevInAEL||h.NextInAEL===h.PrevInAEL)){if(r.NextInAEL===h){var u=h.NextInAEL;u!==null&&(u.PrevInAEL=r);var m=r.PrevInAEL;m!==null&&(m.NextInAEL=h),h.PrevInAEL=m,h.NextInAEL=r,r.PrevInAEL=h,r.NextInAEL=u}else if(h.NextInAEL===r){var M=r.NextInAEL;M!==null&&(M.PrevInAEL=h);var P=h.PrevInAEL;P!==null&&(P.NextInAEL=r),r.PrevInAEL=P,r.NextInAEL=h,h.PrevInAEL=r,h.NextInAEL=M}else{var F=r.NextInAEL,$=r.PrevInAEL;r.NextInAEL=h.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=h.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),h.NextInAEL=F,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=h),h.PrevInAEL=$,h.PrevInAEL!==null&&(h.PrevInAEL.NextInAEL=h)}r.PrevInAEL===null?this.m_ActiveEdges=r:h.PrevInAEL===null&&(this.m_ActiveEdges=h)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var h=r.PrevInAEL,u=r.NextInAEL;h===null&&u===null&&r!==this.m_ActiveEdges||(h!==null?h.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=h),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var h=new n.Maxima;if(h.X=r,this.m_Maxima===null)this.m_Maxima=h,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)h.Next=this.m_Maxima,h.Prev=null,this.m_Maxima=h;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;h.Next=u.Next,h.Prev=u,u.Next!==null&&(u.Next.Prev=h),u.Next=h}},n.Clipper.prototype.Execute=function(){var r=arguments,h=r.length,u=r[1]instanceof n.PolyTree;if(h===4&&!u){var m=r[0],M=r[1],P=r[2],F=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(M),this.m_SubjFillType=P,this.m_ClipFillType=F,this.m_ClipType=m,this.m_UsingPolyTree=!1;try{var $=this.ExecuteInternal();$&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return $}else if(h===4&&u){var m=r[0],Z=r[1],P=r[2],F=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=P,this.m_ClipFillType=F,this.m_ClipType=m,this.m_UsingPolyTree=!0;try{var $=this.ExecuteInternal();$&&this.BuildResult2(Z)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return $}else if(h===2&&!u){var m=r[0],M=r[1];return this.Execute(m,M,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(h===2&&u){var m=r[0],Z=r[1];return this.Execute(m,Z,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var h=r.FirstLeft;h!==null&&(h.IsHole===r.IsHole||h.Pts===null);)h=h.FirstLeft;r.FirstLeft=h}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},h={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(h)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(h.v))return!1;this.ProcessEdgesAtTopOfScanbeam(h.v),r.v=h.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,m,M;for(m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,h=this.m_PolyOuts.length;r<h;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,h,u){var m=new n.Join;m.OutPt1=r,m.OutPt2=h,m.OffPt.X=u.X,m.OffPt.Y=u.Y,n.use_xyz&&(m.OffPt.Z=u.Z),this.m_Joins.push(m)},n.Clipper.prototype.AddGhostJoin=function(r,h){var u=new n.Join;u.OutPt1=r,u.OffPt.X=h.X,u.OffPt.Y=h.Y,n.use_xyz&&(u.OffPt.Z=h.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,h,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(h.Bot,h.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var h={},u,m;this.PopLocalMinima(r,h);){u=h.v.LeftBound,m=h.v.RightBound;var M=null;if(u===null?(this.InsertEdgeIntoAEL(m,null),this.SetWindingCount(m),this.IsContributing(m)&&(M=this.AddOutPt(m,m.Bot))):m===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(M=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(m,u),this.SetWindingCount(u),m.WindCnt=u.WindCnt,m.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(M=this.AddLocalMinPoly(u,m,u.Bot)),this.InsertScanbeam(u.Top.Y)),m!==null&&(n.ClipperBase.IsHorizontal(m)?(m.NextInLML!==null&&this.InsertScanbeam(m.NextInLML.Top.Y),this.AddEdgeToSEL(m)):this.InsertScanbeam(m.Top.Y)),!(u===null||m===null)){if(M!==null&&n.ClipperBase.IsHorizontal(m)&&this.m_GhostJoins.length>0&&m.WindDelta!==0)for(var P=0,F=this.m_GhostJoins.length;P<F;P++){var $=this.m_GhostJoins[P];this.HorzSegmentsOverlap($.OutPt1.Pt.X,$.OffPt.X,m.Bot.X,m.Top.X)&&this.AddJoin($.OutPt1,M,$.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(M,Z,u.Top)}if(u.NextInAEL!==m){if(m.OutIdx>=0&&m.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(m.PrevInAEL.Curr,m.PrevInAEL.Top,m.Curr,m.Top,this.m_UseFullRange)&&m.WindDelta!==0&&m.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(m.PrevInAEL,m.Bot);this.AddJoin(M,Z,m.Top)}var rt=u.NextInAEL;if(rt!==null)for(;rt!==m;)this.IntersectEdges(m,rt,u.Curr),rt=rt.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,h){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(h===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(h===null&&(h=this.m_ActiveEdges);h.NextInAEL!==null&&!this.E2InsertsBeforeE1(h.NextInAEL,r);)h=h.NextInAEL;r.NextInAEL=h.NextInAEL,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=r),r.PrevInAEL=h,h.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,h){return h.Curr.X===r.Curr.X?h.Top.Y>r.Top.Y?h.Top.X<n.Clipper.TopX(r,h.Top.Y):r.Top.X>n.Clipper.TopX(h,r.Top.Y):h.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var h,u;switch(r.PolyTyp===n.PolyType.ptSubject?(h=this.m_SubjFillType,u=this.m_ClipFillType):(h=this.m_ClipFillType,u=this.m_SubjFillType),h){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var h=r.PrevInAEL;h!==null&&(h.PolyTyp!==r.PolyTyp||h.WindDelta===0);)h=h.PrevInAEL;if(h===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,h=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var m=!0,M=h.PrevInAEL;M!==null;)M.PolyTyp===h.PolyTyp&&M.WindDelta!==0&&(m=!m),M=M.PrevInAEL;r.WindCnt=m?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=h.WindCnt2,h=h.NextInAEL}else h.WindCnt*h.WindDelta<0?Math.abs(h.WindCnt)>1?h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=h.WindCnt<0?h.WindCnt-1:h.WindCnt+1:h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;h!==r;)h.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),h=h.NextInAEL;else for(;h!==r;)r.WindCnt2+=h.WindDelta,h=h.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var h=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),h.NextInSEL=null,h.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,h){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(h.NextInSEL===null&&h.PrevInSEL===null)){if(r.NextInSEL===h){var u=h.NextInSEL;u!==null&&(u.PrevInSEL=r);var m=r.PrevInSEL;m!==null&&(m.NextInSEL=h),h.PrevInSEL=m,h.NextInSEL=r,r.PrevInSEL=h,r.NextInSEL=u}else if(h.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=h);var m=h.PrevInSEL;m!==null&&(m.NextInSEL=r),r.PrevInSEL=m,r.NextInSEL=h,h.PrevInSEL=r,h.NextInSEL=u}else{var u=r.NextInSEL,m=r.PrevInSEL;r.NextInSEL=h.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=h.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),h.NextInSEL=u,h.NextInSEL!==null&&(h.NextInSEL.PrevInSEL=h),h.PrevInSEL=m,h.PrevInSEL!==null&&(h.PrevInSEL.NextInSEL=h)}r.PrevInSEL===null?this.m_SortedEdges=r:h.PrevInSEL===null&&(this.m_SortedEdges=h)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,h,u){this.AddOutPt(r,u),h.WindDelta===0&&this.AddOutPt(h,u),r.OutIdx===h.OutIdx?(r.OutIdx=-1,h.OutIdx=-1):r.OutIdx<h.OutIdx?this.AppendPolygon(r,h):this.AppendPolygon(h,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,h,u){var m,M,P;if(n.ClipperBase.IsHorizontal(h)||r.Dx>h.Dx?(m=this.AddOutPt(r,u),h.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,h.Side=n.EdgeSide.esRight,M=r,M.PrevInAEL===h?P=h.PrevInAEL:P=M.PrevInAEL):(m=this.AddOutPt(h,u),r.OutIdx=h.OutIdx,r.Side=n.EdgeSide.esRight,h.Side=n.EdgeSide.esLeft,M=h,M.PrevInAEL===r?P=r.PrevInAEL:P=M.PrevInAEL),P!==null&&P.OutIdx>=0&&P.Top.Y<u.Y&&M.Top.Y<u.Y){var F=n.Clipper.TopX(P,u.Y),$=n.Clipper.TopX(M,u.Y);if(F===$&&M.WindDelta!==0&&P.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(F,u.Y),P.Top,new n.IntPoint2($,u.Y),M.Top,this.m_UseFullRange)){var Z=this.AddOutPt(P,u);this.AddJoin(m,Z,M.Top)}}return m},n.Clipper.prototype.AddOutPt=function(r,h){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var m=new n.OutPt;return u.Pts=m,m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=m,m.Prev=m,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,m}else{var u=this.m_PolyOuts[r.OutIdx],M=u.Pts,P=r.Side===n.EdgeSide.esLeft;if(P&&n.IntPoint.op_Equality(h,M.Pt))return M;if(!P&&n.IntPoint.op_Equality(h,M.Prev.Pt))return M.Prev;var m=new n.OutPt;return m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=M,m.Prev=M.Prev,m.Prev.Next=m,M.Prev=m,P&&(u.Pts=m),m}},n.Clipper.prototype.GetLastOutPt=function(r){var h=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?h.Pts:h.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,h){var u=new n.IntPoint1(r.Value);r.Value.X=h.Value.X,r.Value.Y=h.Value.Y,n.use_xyz&&(r.Value.Z=h.Value.Z),h.Value.X=u.X,h.Value.Y=u.Y,n.use_xyz&&(h.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,h,u,m){var M;return r>h&&(M=r,r=h,h=M),u>m&&(M=u,u=m,m=M),r<m&&u<h},n.Clipper.prototype.SetHoleState=function(r,h){for(var u=r.PrevInAEL,m=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(m===null?m=u:m.OutIdx===u.OutIdx&&(m=null)),u=u.PrevInAEL;m===null?(h.FirstLeft=null,h.IsHole=!1):(h.FirstLeft=this.m_PolyOuts[m.OutIdx],h.IsHole=!h.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,h){return r.Y===h.Y?n.ClipperBase.horizontal:(h.X-r.X)/(h.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,h){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var m=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var M=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=h.Prev;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Prev;var P=Math.abs(this.GetDx(h.Pt,u.Pt));for(u=h.Next;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Next;var F=Math.abs(this.GetDx(h.Pt,u.Pt));return Math.max(m,M)===Math.max(P,F)&&Math.min(m,M)===Math.min(P,F)?this.Area(r)>0:m>=P&&m>=F||M>=P&&M>=F},n.Clipper.prototype.GetBottomPt=function(r){for(var h=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,h=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(h=null,r=u):u.Next!==r&&u.Prev!==r&&(h=u)),u=u.Next;if(h!==null)for(;h!==u;)for(this.FirstIsBottomPt(u,h)||(r=h),h=h.Next;n.IntPoint.op_Inequality(h.Pt,r.Pt);)h=h.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,h){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),h.BottomPt===null&&(h.BottomPt=this.GetBottomPt(h.Pts));var u=r.BottomPt,m=h.BottomPt;return u.Pt.Y>m.Pt.Y?r:u.Pt.Y<m.Pt.Y?h:u.Pt.X<m.Pt.X?r:u.Pt.X>m.Pt.X||u.Next===u?h:m.Next===m||this.FirstIsBottomPt(u,m)?r:h},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,h){do if(r=r.FirstLeft,r===h)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var h=this.m_PolyOuts[r];h!==this.m_PolyOuts[h.Idx];)h=this.m_PolyOuts[h.Idx];return h},n.Clipper.prototype.AppendPolygon=function(r,h){var u=this.m_PolyOuts[r.OutIdx],m=this.m_PolyOuts[h.OutIdx],M;this.OutRec1RightOfOutRec2(u,m)?M=m:this.OutRec1RightOfOutRec2(m,u)?M=u:M=this.GetLowermostRec(u,m);var P=u.Pts,F=P.Prev,$=m.Pts,Z=$.Prev;r.Side===n.EdgeSide.esLeft?h.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks($),$.Next=P,P.Prev=$,F.Next=Z,Z.Prev=F,u.Pts=Z):(Z.Next=P,P.Prev=Z,$.Prev=F,F.Next=$,u.Pts=$):h.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks($),F.Next=Z,Z.Prev=F,$.Next=P,P.Prev=$):(F.Next=$,$.Prev=F,P.Prev=Z,Z.Next=P),u.BottomPt=null,M===m&&(m.FirstLeft!==u&&(u.FirstLeft=m.FirstLeft),u.IsHole=m.IsHole),m.Pts=null,m.BottomPt=null,m.FirstLeft=u;var rt=r.OutIdx,bt=h.OutIdx;r.OutIdx=-1,h.OutIdx=-1;for(var _t=this.m_ActiveEdges;_t!==null;){if(_t.OutIdx===bt){_t.OutIdx=rt,_t.Side=r.Side;break}_t=_t.NextInAEL}m.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var h,u;h=r;do u=h.Next,h.Next=h.Prev,h.Prev=u,h=u;while(h!==r)}},n.Clipper.SwapSides=function(r,h){var u=r.Side;r.Side=h.Side,h.Side=u},n.Clipper.SwapPolyIndexes=function(r,h){var u=r.OutIdx;r.OutIdx=h.OutIdx,h.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,h,u){var m=r.OutIdx>=0,M=h.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,h),n.use_lines&&(r.WindDelta===0||h.WindDelta===0)){if(r.WindDelta===0&&h.WindDelta===0)return;r.PolyTyp===h.PolyTyp&&r.WindDelta!==h.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?M&&(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):m&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)):r.PolyTyp!==h.PolyTyp&&(r.WindDelta===0&&Math.abs(h.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||h.WindCnt2===0)?(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):h.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)));return}if(r.PolyTyp===h.PolyTyp)if(this.IsEvenOddFillType(r)){var P=r.WindCnt;r.WindCnt=h.WindCnt,h.WindCnt=P}else r.WindCnt+h.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=h.WindDelta,h.WindCnt-r.WindDelta===0?h.WindCnt=-h.WindCnt:h.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(h)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=h.WindDelta,this.IsEvenOddFillType(r)?h.WindCnt2=h.WindCnt2===0?1:0:h.WindCnt2-=r.WindDelta;var F,$,Z,rt;r.PolyTyp===n.PolyType.ptSubject?(F=this.m_SubjFillType,Z=this.m_ClipFillType):(F=this.m_ClipFillType,Z=this.m_SubjFillType),h.PolyTyp===n.PolyType.ptSubject?($=this.m_SubjFillType,rt=this.m_ClipFillType):($=this.m_ClipFillType,rt=this.m_SubjFillType);var bt,_t;switch(F){case n.PolyFillType.pftPositive:bt=r.WindCnt;break;case n.PolyFillType.pftNegative:bt=-r.WindCnt;break;default:bt=Math.abs(r.WindCnt);break}switch($){case n.PolyFillType.pftPositive:_t=h.WindCnt;break;case n.PolyFillType.pftNegative:_t=-h.WindCnt;break;default:_t=Math.abs(h.WindCnt);break}if(m&&M)bt!==0&&bt!==1||_t!==0&&_t!==1||r.PolyTyp!==h.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,h,u):(this.AddOutPt(r,u),this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(m)(_t===0||_t===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(M)(bt===0||bt===1)&&(this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if((bt===0||bt===1)&&(_t===0||_t===1)){var Et,Kt;switch(Z){case n.PolyFillType.pftPositive:Et=r.WindCnt2;break;case n.PolyFillType.pftNegative:Et=-r.WindCnt2;break;default:Et=Math.abs(r.WindCnt2);break}switch(rt){case n.PolyFillType.pftPositive:Kt=h.WindCnt2;break;case n.PolyFillType.pftNegative:Kt=-h.WindCnt2;break;default:Kt=Math.abs(h.WindCnt2);break}if(r.PolyTyp!==h.PolyTyp)this.AddLocalMinPoly(r,h,u);else if(bt===1&&_t===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Et>0&&Kt>0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctUnion:Et<=0&&Kt<=0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Et>0&&Kt>0||r.PolyTyp===n.PolyType.ptSubject&&Et<=0&&Kt<=0)&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,h,u);break}else n.Clipper.SwapSides(r,h)}},n.Clipper.prototype.DeleteFromSEL=function(r){var h=r.PrevInSEL,u=r.NextInSEL;h===null&&u===null&&r!==this.m_SortedEdges||(h!==null?h.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=h),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,h){r.Bot.X<r.Top.X?(h.Left=r.Bot.X,h.Right=r.Top.X,h.Dir=n.Direction.dLeftToRight):(h.Left=r.Top.X,h.Right=r.Bot.X,h.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var h={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,h);for(var u=h.Dir,m=h.Left,M=h.Right,P=r.WindDelta===0,F=r,$=null;F.NextInLML!==null&&n.ClipperBase.IsHorizontal(F.NextInLML);)F=F.NextInLML;F.NextInLML===null&&($=this.GetMaximaPair(F));var Z=this.m_Maxima;if(Z!==null)if(u===n.Direction.dLeftToRight){for(;Z!==null&&Z.X<=r.Bot.X;)Z=Z.Next;Z!==null&&Z.X>=F.Top.X&&(Z=null)}else{for(;Z.Next!==null&&Z.Next.X<r.Bot.X;)Z=Z.Next;Z.X<=F.Top.X&&(Z=null)}for(var rt=null;;){for(var bt=r===F,_t=this.GetNextInAEL(r,u);_t!==null;){if(Z!==null)if(u===n.Direction.dLeftToRight)for(;Z!==null&&Z.X<_t.Curr.X;)r.OutIdx>=0&&!P&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Next;else for(;Z!==null&&Z.X>_t.Curr.X;)r.OutIdx>=0&&!P&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Prev;if(u===n.Direction.dLeftToRight&&_t.Curr.X>M||u===n.Direction.dRightToLeft&&_t.Curr.X<m||_t.Curr.X===r.Top.X&&r.NextInLML!==null&&_t.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!P){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(_t.Curr,r,_t):this.SetZ(_t.Curr,_t,r)),rt=this.AddOutPt(r,_t.Curr);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var Kt=this.GetLastOutPt(Et);this.AddJoin(Kt,rt,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(rt,r.Bot)}if(_t===$&&bt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,$,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL($);return}if(u===n.Direction.dLeftToRight){var ue=new n.IntPoint2(_t.Curr.X,r.Curr.Y);this.IntersectEdges(r,_t,ue)}else{var ue=new n.IntPoint2(_t.Curr.X,r.Curr.Y);this.IntersectEdges(_t,r,ue)}var xe=this.GetNextInAEL(_t,u);this.SwapPositionsInAEL(r,_t),_t=xe}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),h={Dir:u,Left:m,Right:M},this.GetHorzDirection(r,h),u=h.Dir,m=h.Left,M=h.Right}if(r.OutIdx>=0&&rt===null){rt=this.GetLastOutPt(r);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var Kt=this.GetLastOutPt(Et);this.AddJoin(Kt,rt,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(rt,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(rt=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Be=r.PrevInAEL,xe=r.NextInAEL;if(Be!==null&&Be.Curr.X===r.Bot.X&&Be.Curr.Y===r.Bot.Y&&Be.WindDelta===0&&Be.OutIdx>=0&&Be.Curr.Y>Be.Top.Y&&n.ClipperBase.SlopesEqual3(r,Be,this.m_UseFullRange)){var Kt=this.AddOutPt(Be,r.Bot);this.AddJoin(rt,Kt,r.Top)}else if(xe!==null&&xe.Curr.X===r.Bot.X&&xe.Curr.Y===r.Bot.Y&&xe.WindDelta!==0&&xe.OutIdx>=0&&xe.Curr.Y>xe.Top.Y&&n.ClipperBase.SlopesEqual3(r,xe,this.m_UseFullRange)){var Kt=this.AddOutPt(xe,r.Bot);this.AddJoin(rt,Kt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,h){return h===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,h){return r!==null&&r.Top.Y===h&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,h){return r.Top.Y===h&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var h=this.GetMaximaPair(r);return h===null||h.OutIdx===n.ClipperBase.Skip||h.NextInAEL===h.PrevInAEL&&!n.ClipperBase.IsHorizontal(h)?null:h},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var h=this.m_ActiveEdges;for(this.m_SortedEdges=h;h!==null;)h.PrevInSEL=h.PrevInAEL,h.NextInSEL=h.NextInAEL,h.Curr.X=n.Clipper.TopX(h,r),h=h.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,h=this.m_SortedEdges;h.NextInSEL!==null;){var m=h.NextInSEL,M=new n.IntPoint0;if(h.Curr.X>m.Curr.X){this.IntersectPoint(h,m,M),M.Y<r&&(M=new n.IntPoint2(n.Clipper.TopX(h,r),r));var P=new n.IntersectNode;P.Edge1=h,P.Edge2=m,P.Pt.X=M.X,P.Pt.Y=M.Y,n.use_xyz&&(P.Pt.Z=M.Z),this.m_IntersectList.push(P),this.SwapPositionsInSEL(h,m),u=!0}else h=m}if(h.PrevInSEL!==null)h.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,h){return h.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,h=0;h<r;h++){if(!this.EdgesAdjacent(this.m_IntersectList[h])){for(var u=h+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var m=this.m_IntersectList[h];this.m_IntersectList[h]=this.m_IntersectList[u],this.m_IntersectList[u]=m}this.SwapPositionsInSEL(this.m_IntersectList[h].Edge1,this.m_IntersectList[h].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,h=this.m_IntersectList.length;r<h;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var Wt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Pe=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},je=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Ue=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=Wt:s.chromium?n.Clipper.Round=je:s.safari?n.Clipper.Round=Ue:n.Clipper.Round=Pe,n.Clipper.TopX=function(r,h){return h===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(h-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,h,u){u.X=0,u.Y=0;var m,M;if(r.Dx===h.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(h)?u.Y=h.Bot.Y:(M=h.Bot.Y-h.Bot.X/h.Dx,u.Y=n.Clipper.Round(u.X/h.Dx+M));else if(h.Delta.X===0)u.X=h.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(m=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+m));else{m=r.Bot.X-r.Bot.Y*r.Dx,M=h.Bot.X-h.Bot.Y*h.Dx;var P=(M-m)/(r.Dx-h.Dx);u.Y=n.Clipper.Round(P),Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.Round(r.Dx*P+m):u.X=n.Clipper.Round(h.Dx*P+M)}if(u.Y<r.Top.Y||u.Y<h.Top.Y){if(r.Top.Y>h.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(h,r.Top.Y),u.X<r.Top.X;u.Y=h.Top.Y,Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(h,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(h.Dx)?u.X=n.Clipper.TopX(h,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var h=this.m_ActiveEdges;h!==null;){var u=this.IsMaxima(h,r);if(u){var m=this.GetMaximaPairEx(h);u=m===null||!n.ClipperBase.IsHorizontal(m)}if(u){this.StrictlySimple&&this.InsertMaxima(h.Top.X);var M=h.PrevInAEL;this.DoMaxima(h),M===null?h=this.m_ActiveEdges:h=M.NextInAEL}else{if(this.IsIntermediate(h,r)&&n.ClipperBase.IsHorizontal(h.NextInLML)?(h=this.UpdateEdgeIntoAEL(h),h.OutIdx>=0&&this.AddOutPt(h,h.Bot),this.AddEdgeToSEL(h)):(h.Curr.X=n.Clipper.TopX(h,r),h.Curr.Y=r),n.use_xyz&&(h.Top.Y===r?h.Curr.Z=h.Top.Z:h.Bot.Y===r?h.Curr.Z=h.Bot.Z:h.Curr.Z=0),this.StrictlySimple){var M=h.PrevInAEL;if(h.OutIdx>=0&&h.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===h.Curr.X&&M.WindDelta!==0){var P=new n.IntPoint1(h.Curr);n.use_xyz&&this.SetZ(P,M,h);var F=this.AddOutPt(M,P),$=this.AddOutPt(h,P);this.AddJoin(F,$,P)}}h=h.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,h=this.m_ActiveEdges;h!==null;){if(this.IsIntermediate(h,r)){var F=null;h.OutIdx>=0&&(F=this.AddOutPt(h,h.Top)),h=this.UpdateEdgeIntoAEL(h);var M=h.PrevInAEL,Z=h.NextInAEL;if(M!==null&&M.Curr.X===h.Bot.X&&M.Curr.Y===h.Bot.Y&&F!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,M.Curr,M.Top,this.m_UseFullRange)&&h.WindDelta!==0&&M.WindDelta!==0){var $=this.AddOutPt(ePrev2,h.Bot);this.AddJoin(F,$,h.Top)}else if(Z!==null&&Z.Curr.X===h.Bot.X&&Z.Curr.Y===h.Bot.Y&&F!==null&&Z.OutIdx>=0&&Z.Curr.Y===Z.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,Z.Curr,Z.Top,this.m_UseFullRange)&&h.WindDelta!==0&&Z.WindDelta!==0){var $=this.AddOutPt(Z,h.Bot);this.AddJoin(F,$,h.Top)}}h=h.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var h=this.GetMaximaPairEx(r);if(h===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==h;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&h.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(h)):r.OutIdx>=0&&h.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,h,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(h)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),h.OutIdx>=0&&(this.AddOutPt(h,r.Top),h.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(h)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var h=0,u=r.length;h<u;h++)r[h].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var h=0,u=r;do h++,u=u.Next;while(u!==r);return h},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];if(m.Pts!==null){var M=m.Pts.Prev,P=this.PointCount(M);if(!(P<2)){for(var F=new Array(P),$=0;$<P;$++)F[$]=M.Pt,M=M.Prev;r.push(F)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h],M=this.PointCount(m.Pts);if(!(m.IsOpen&&M<2||!m.IsOpen&&M<3)){this.FixHoleLinkage(m);var P=new n.PolyNode;r.m_AllPolys.push(P),m.PolyNode=P,P.m_polygon.length=M;for(var F=m.Pts.Prev,$=0;$<M;$++)P.m_polygon[$]=F.Pt,F=F.Prev}}for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];m.PolyNode!==null&&(m.IsOpen?(m.PolyNode.IsOpen=!0,r.AddChild(m.PolyNode)):m.FirstLeft!==null&&m.FirstLeft.PolyNode!==null?m.FirstLeft.PolyNode.AddChild(m.PolyNode):r.AddChild(m.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var h=r.Pts,u=h.Prev;h!==u;)if(h=h.Next,n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)){h===u&&(u=h.Prev);var m=h.Prev;m.Next=h.Next,h.Next.Prev=m,h=m}h===h.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var h=null;r.BottomPt=null;for(var u=r.Pts,m=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!m||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))h=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===h)break;h===null&&(h=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,h){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,h?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,h,u,m,M){return r<h?u<m?(M.Left=Math.max(r,u),M.Right=Math.min(h,m)):(M.Left=Math.max(r,m),M.Right=Math.min(h,u)):u<m?(M.Left=Math.max(h,u),M.Right=Math.min(r,m)):(M.Left=Math.max(h,m),M.Right=Math.min(r,u)),M.Left<M.Right},n.Clipper.prototype.JoinHorz=function(r,h,u,m,M,P){var F=r.Pt.X>h.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,$=u.Pt.X>m.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(F===$)return!1;if(F===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=M.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;P&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,!P),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,!P))}else{for(;r.Next.Pt.X>=M.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;!P&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,P),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,P))}if($===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=M.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;P&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,!P),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,!P))}else{for(;u.Next.Pt.X>=M.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;!P&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,P),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,P))}return F===n.Direction.dLeftToRight===P?(r.Prev=u,u.Next=r,h.Next=m,m.Prev=h):(r.Next=u,u.Prev=r,h.Prev=m,m.Next=h),!0},n.Clipper.prototype.JoinPoints=function(r,h,u){var m=r.OutPt1,M=new n.OutPt,P=r.OutPt2,F=new n.OutPt,$=r.OutPt1.Pt.Y===r.OffPt.Y;if($&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(h!==u)return!1;for(M=r.OutPt1.Next;M!==m&&n.IntPoint.op_Equality(M.Pt,r.OffPt);)M=M.Next;var Z=M.Pt.Y>r.OffPt.Y;for(F=r.OutPt2.Next;F!==P&&n.IntPoint.op_Equality(F.Pt,r.OffPt);)F=F.Next;var rt=F.Pt.Y>r.OffPt.Y;return Z===rt?!1:Z?(M=this.DupOutPt(m,!1),F=this.DupOutPt(P,!0),m.Prev=P,P.Next=m,M.Next=F,F.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),F=this.DupOutPt(P,!1),m.Next=P,P.Prev=m,M.Prev=F,F.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}else if($){for(M=m;m.Prev.Pt.Y===m.Pt.Y&&m.Prev!==M&&m.Prev!==P;)m=m.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==m&&M.Next!==P;)M=M.Next;if(M.Next===m||M.Next===P)return!1;for(F=P;P.Prev.Pt.Y===P.Pt.Y&&P.Prev!==F&&P.Prev!==M;)P=P.Prev;for(;F.Next.Pt.Y===F.Pt.Y&&F.Next!==P&&F.Next!==m;)F=F.Next;if(F.Next===P||F.Next===m)return!1;var bt={Left:null,Right:null};if(!this.GetOverlap(m.Pt.X,M.Pt.X,P.Pt.X,F.Pt.X,bt))return!1;var _t=bt.Left,Et=bt.Right,Kt=new n.IntPoint0,ue;return m.Pt.X>=_t&&m.Pt.X<=Et?(Kt.X=m.Pt.X,Kt.Y=m.Pt.Y,n.use_xyz&&(Kt.Z=m.Pt.Z),ue=m.Pt.X>M.Pt.X):P.Pt.X>=_t&&P.Pt.X<=Et?(Kt.X=P.Pt.X,Kt.Y=P.Pt.Y,n.use_xyz&&(Kt.Z=P.Pt.Z),ue=P.Pt.X>F.Pt.X):M.Pt.X>=_t&&M.Pt.X<=Et?(Kt.X=M.Pt.X,Kt.Y=M.Pt.Y,n.use_xyz&&(Kt.Z=M.Pt.Z),ue=M.Pt.X>m.Pt.X):(Kt.X=F.Pt.X,Kt.Y=F.Pt.Y,n.use_xyz&&(Kt.Z=F.Pt.Z),ue=F.Pt.X>P.Pt.X),r.OutPt1=m,r.OutPt2=P,this.JoinHorz(m,M,P,F,Kt,ue)}else{for(M=m.Next;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Next;var xe=M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange);if(xe){for(M=m.Prev;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Prev;if(M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange))return!1}for(F=P.Next;n.IntPoint.op_Equality(F.Pt,P.Pt)&&F!==P;)F=F.Next;var Be=F.Pt.Y>P.Pt.Y||!n.ClipperBase.SlopesEqual4(P.Pt,F.Pt,r.OffPt,this.m_UseFullRange);if(Be){for(F=P.Prev;n.IntPoint.op_Equality(F.Pt,P.Pt)&&F!==P;)F=F.Prev;if(F.Pt.Y>P.Pt.Y||!n.ClipperBase.SlopesEqual4(P.Pt,F.Pt,r.OffPt,this.m_UseFullRange))return!1}return M===m||F===P||M===F||h===u&&xe===Be?!1:xe?(M=this.DupOutPt(m,!1),F=this.DupOutPt(P,!0),m.Prev=P,P.Next=m,M.Next=F,F.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),F=this.DupOutPt(P,!1),m.Next=P,P.Prev=m,M.Prev=F,F.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}},n.Clipper.GetBounds=function(r){for(var h=0,u=r.length;h<u&&r[h].length===0;)h++;if(h===u)return new n.IntRect(0,0,0,0);var m=new n.IntRect;for(m.left=r[h][0].X,m.right=m.left,m.top=r[h][0].Y,m.bottom=m.top;h<u;h++)for(var M=0,P=r[h].length;M<P;M++)r[h][M].X<m.left?m.left=r[h][M].X:r[h][M].X>m.right&&(m.right=r[h][M].X),r[h][M].Y<m.top?m.top=r[h][M].Y:r[h][M].Y>m.bottom&&(m.bottom=r[h][M].Y);return m},n.Clipper.prototype.GetBounds2=function(r){var h=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==h;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,h){var u=0,m=h.length;if(m<3)return 0;for(var M=h[0],P=1;P<=m;++P){var F=P===m?h[0]:h[P];if(F.Y===r.Y&&(F.X===r.X||M.Y===r.Y&&F.X>r.X==M.X<r.X))return-1;if(M.Y<r.Y!=F.Y<r.Y){if(M.X>=r.X)if(F.X>r.X)u=1-u;else{var $=(M.X-r.X)*(F.Y-r.Y)-(F.X-r.X)*(M.Y-r.Y);if($===0)return-1;$>0==F.Y>M.Y&&(u=1-u)}else if(F.X>r.X){var $=(M.X-r.X)*(F.Y-r.Y)-(F.X-r.X)*(M.Y-r.Y);if($===0)return-1;$>0==F.Y>M.Y&&(u=1-u)}}M=F}return u},n.Clipper.prototype.PointInPolygon=function(r,h){var u=0,m=h,M=r.X,P=r.Y,F=h.Pt.X,$=h.Pt.Y;do{h=h.Next;var Z=h.Pt.X,rt=h.Pt.Y;if(rt===P&&(Z===M||$===P&&Z>M==F<M))return-1;if($<P!=rt<P){if(F>=M)if(Z>M)u=1-u;else{var bt=(F-M)*(rt-P)-(Z-M)*($-P);if(bt===0)return-1;bt>0==rt>$&&(u=1-u)}else if(Z>M){var bt=(F-M)*(rt-P)-(Z-M)*($-P);if(bt===0)return-1;bt>0==rt>$&&(u=1-u)}}F=Z,$=rt}while(m!==h);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,h){var u=r;do{var m=this.PointInPolygon(u.Pt,h);if(m>=0)return m>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,h){for(var u,m,M=0,P=this.m_PolyOuts.length;M<P;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&this.Poly2ContainsPoly1(u.Pts,h.Pts)&&(u.FirstLeft=h)},n.Clipper.prototype.FixupFirstLefts2=function(r,h){for(var u=h.FirstLeft,m,M,P=0,F=this.m_PolyOuts.length;P<F;P++)m=this.m_PolyOuts[P],!(m.Pts===null||m===h||m===r)&&(M=n.Clipper.ParseFirstLeft(m.FirstLeft),!(M!==u&&M!==r&&M!==h)&&(this.Poly2ContainsPoly1(m.Pts,r.Pts)?m.FirstLeft=r:this.Poly2ContainsPoly1(m.Pts,h.Pts)?m.FirstLeft=h:(m.FirstLeft===r||m.FirstLeft===h)&&(m.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,h){for(var u,m,M=0,P=this.m_PolyOuts.length;M<P;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&(u.FirstLeft=h)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,h=this.m_Joins.length;r<h;r++){var u=this.m_Joins[r],m=this.GetOutRec(u.OutPt1.Idx),M=this.GetOutRec(u.OutPt2.Idx);if(!(m.Pts===null||M.Pts===null)&&!(m.IsOpen||M.IsOpen)){var P;m===M?P=m:this.OutRec1RightOfOutRec2(m,M)?P=M:this.OutRec1RightOfOutRec2(M,m)?P=m:P=this.GetLowermostRec(m,M),this.JoinPoints(u,m,M)&&(m===M?(m.Pts=u.OutPt1,m.BottomPt=null,M=this.CreateOutRec(),M.Pts=u.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,m.Pts)?(M.IsHole=!m.IsHole,M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,m),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(m.Pts,M.Pts)?(M.IsHole=m.IsHole,m.IsHole=!M.IsHole,M.FirstLeft=m.FirstLeft,m.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,M),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):(M.IsHole=m.IsHole,M.FirstLeft=m.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(m,M))):(M.Pts=null,M.BottomPt=null,M.Idx=m.Idx,m.IsHole=P.IsHole,P===M&&(m.FirstLeft=M.FirstLeft),M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,m)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var h=r.Pts;do h.Idx=r.Idx,h=h.Prev;while(h!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var h=this.m_PolyOuts[r++],u=h.Pts;if(!(u===null||h.IsOpen))do{for(var m=u.Next;m!==h.Pts;){if(n.IntPoint.op_Equality(u.Pt,m.Pt)&&m.Next!==u&&m.Prev!==u){var M=u.Prev,P=m.Prev;u.Prev=P,P.Next=u,m.Prev=M,M.Next=m,h.Pts=u;var F=this.CreateOutRec();F.Pts=m,this.UpdateOutPtIdxs(F),this.Poly2ContainsPoly1(F.Pts,h.Pts)?(F.IsHole=!h.IsHole,F.FirstLeft=h,this.m_UsingPolyTree&&this.FixupFirstLefts2(F,h)):this.Poly2ContainsPoly1(h.Pts,F.Pts)?(F.IsHole=h.IsHole,h.IsHole=!F.IsHole,F.FirstLeft=h.FirstLeft,h.FirstLeft=F,this.m_UsingPolyTree&&this.FixupFirstLefts2(h,F)):(F.IsHole=h.IsHole,F.FirstLeft=h.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(h,F)),m=u}m=m.Next}u=u.Next}while(u!==h.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var h=r.length;if(h<3)return 0;for(var u=0,m=0,M=h-1;m<h;++m)u+=(r[M].X+r[m].X)*(r[M].Y-r[m].Y),M=m;return-u*.5},n.Clipper.prototype.Area=function(r){var h=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==h);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,h){var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPath(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.SimplifyPolygons=function(r,h){typeof h>"u"&&(h=n.PolyFillType.pftEvenOdd);var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPaths(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.DistanceSqrd=function(r,h){var u=r.X-h.X,m=r.Y-h.Y;return u*u+m*m},n.Clipper.DistanceFromLineSqrd=function(r,h,u){var m=h.Y-u.Y,M=u.X-h.X,P=m*h.X+M*h.Y;return P=m*r.X+M*r.Y-P,P*P/(m*m+M*M)},n.Clipper.SlopesNearCollinear=function(r,h,u,m){return Math.abs(r.X-h.X)>Math.abs(r.Y-h.Y)?r.X>h.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.X>r.X==h.X<u.X?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m:r.Y>h.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.Y>r.Y==h.Y<u.Y?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m},n.Clipper.PointsAreClose=function(r,h,u){var m=r.X-h.X,M=r.Y-h.Y;return m*m+M*M<=u},n.Clipper.ExcludeOp=function(r){var h=r.Prev;return h.Next=r.Next,r.Next.Prev=h,h.Idx=0,h},n.Clipper.CleanPolygon=function(r,h){typeof h>"u"&&(h=1.415);var u=r.length;if(u===0)return new Array;for(var m=new Array(u),M=0;M<u;++M)m[M]=new n.OutPt;for(var M=0;M<u;++M)m[M].Pt=r[M],m[M].Next=m[(M+1)%u],m[M].Next.Prev=m[M],m[M].Idx=0;for(var P=h*h,F=m[0];F.Idx===0&&F.Next!==F.Prev;)n.Clipper.PointsAreClose(F.Pt,F.Prev.Pt,P)?(F=n.Clipper.ExcludeOp(F),u--):n.Clipper.PointsAreClose(F.Prev.Pt,F.Next.Pt,P)?(n.Clipper.ExcludeOp(F.Next),F=n.Clipper.ExcludeOp(F),u-=2):n.Clipper.SlopesNearCollinear(F.Prev.Pt,F.Pt,F.Next.Pt,P)?(F=n.Clipper.ExcludeOp(F),u--):(F.Idx=1,F=F.Next);u<3&&(u=0);for(var $=new Array(u),M=0;M<u;++M)$[M]=new n.IntPoint1(F.Pt),F=F.Next;return m=null,$},n.Clipper.CleanPolygons=function(r,h){for(var u=new Array(r.length),m=0,M=r.length;m<M;m++)u[m]=n.Clipper.CleanPolygon(r[m],h);return u},n.Clipper.Minkowski=function(r,h,u,m){var M=m?1:0,P=r.length,F=h.length,$=new Array;if(u)for(var Z=0;Z<F;Z++){for(var rt=new Array(P),bt=0,_t=r.length,Et=r[bt];bt<_t;bt++,Et=r[bt])rt[bt]=new n.IntPoint2(h[Z].X+Et.X,h[Z].Y+Et.Y);$.push(rt)}else for(var Z=0;Z<F;Z++){for(var rt=new Array(P),bt=0,_t=r.length,Et=r[bt];bt<_t;bt++,Et=r[bt])rt[bt]=new n.IntPoint2(h[Z].X-Et.X,h[Z].Y-Et.Y);$.push(rt)}for(var Kt=new Array,Z=0;Z<F-1+M;Z++)for(var bt=0;bt<P;bt++){var ue=new Array;ue.push($[Z%F][bt%P]),ue.push($[(Z+1)%F][bt%P]),ue.push($[(Z+1)%F][(bt+1)%P]),ue.push($[Z%F][(bt+1)%P]),n.Clipper.Orientation(ue)||ue.reverse(),Kt.push(ue)}return Kt},n.Clipper.MinkowskiSum=function(r,h,u){if(h[0]instanceof Array){for(var M=h,F=new n.Paths,P=new n.Clipper,$=0;$<M.length;++$){var Z=n.Clipper.Minkowski(r,M[$],!0,u);if(P.AddPaths(Z,n.PolyType.ptSubject,!0),u){var m=n.Clipper.TranslatePath(M[$],r[0]);P.AddPath(m,n.PolyType.ptClip,!0)}}return P.Execute(n.ClipType.ctUnion,F,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),F}else{var m=h,M=n.Clipper.Minkowski(r,m,!0,u),P=new n.Clipper;return P.AddPaths(M,n.PolyType.ptSubject,!0),P.Execute(n.ClipType.ctUnion,M,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),M}},n.Clipper.TranslatePath=function(r,h){for(var u=new n.Path,m=0;m<r.length;m++)u.push(new n.IntPoint2(r[m].X+h.X,r[m].Y+h.Y));return u},n.Clipper.MinkowskiDiff=function(r,h){var u=n.Clipper.Minkowski(r,h,!1,!0),m=new n.Clipper;return m.AddPaths(u,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var h=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,h),h},n.Clipper.AddPolyNodeToPaths=function(r,h,u){var m=!0;switch(h){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:m=!r.IsOpen;break;default:break}r.m_polygon.length>0&&m&&u.push(r.m_polygon);for(var M=0,P=r.Childs(),F=P.length,$=P[M];M<F;M++,$=P[M])n.Clipper.AddPolyNodeToPaths($,h,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var h=new n.Paths,u=0,m=r.ChildCount();u<m;u++)r.Childs()[u].IsOpen&&h.push(r.Childs()[u].m_polygon);return h},n.Clipper.ClosedPathsFromPolyTree=function(r){var h=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,h),h},ge(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,h){typeof r>"u"&&(r=2),typeof h>"u"&&(h=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=h,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,h,u){var m=r.length-1;if(!(m<0)){var M=new n.PolyNode;if(M.m_jointype=h,M.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;m>0&&n.IntPoint.op_Equality(r[0],r[m]);)m--;M.m_polygon.push(r[0]);for(var P=0,F=0,$=1;$<=m;$++)n.IntPoint.op_Inequality(M.m_polygon[P],r[$])&&(P++,M.m_polygon.push(r[$]),(r[$].Y>M.m_polygon[F].Y||r[$].Y===M.m_polygon[F].Y&&r[$].X<M.m_polygon[F].X)&&(F=P));if(!(u===n.EndType.etClosedPolygon&&P<2)&&(this.m_polyNodes.AddChild(M),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,F);else{var Z=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[F].Y>Z.Y||M.m_polygon[F].Y===Z.Y&&M.m_polygon[F].X<Z.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,F))}}},n.ClipperOffset.prototype.AddPaths=function(r,h,u){for(var m=0,M=r.length;m<M;m++)this.AddPath(r[m],h,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];(h.m_endtype===n.EndType.etClosedPolygon||h.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(h.m_polygon))&&h.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];h.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(h.m_polygon)&&h.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,h){var u=h.X-r.X,m=h.Y-r.Y;if(u===0&&m===0)return new n.DoublePoint2(0,0);var M=1/Math.sqrt(u*u+m*m);return u*=M,m*=M,new n.DoublePoint2(m,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var m;this.ArcTolerance<=0?m=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?m=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:m=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-m/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/M),this.m_cos=Math.cos(n.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];this.m_srcPoly=u.m_polygon;var P=this.m_srcPoly.length;if(!(P===0||r<=0&&(P<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,P===1){if(u.m_jointype===n.JoinType.jtRound)for(var F=1,$=0,Z=1;Z<=M;Z++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+F*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+$*r)));var rt=F;F=F*this.m_cos-this.m_sin*$,$=rt*this.m_sin+$*this.m_cos}else for(var F=-1,$=-1,Z=0;Z<4;++Z)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+F*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+$*r))),F<0?F=1:$<0?$=1:F=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var Z=0;Z<P-1;Z++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[Z],this.m_srcPoly[Z+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[P-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[P-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var bt=P-1,Z=0;Z<P;Z++)bt=this.OffsetPoint(Z,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var bt=P-1,Z=0;Z<P;Z++)bt=this.OffsetPoint(Z,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var _t=this.m_normals[P-1],Z=P-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-_t.X,-_t.Y),bt=0;for(var Z=P-1;Z>=0;Z--)bt=this.OffsetPoint(Z,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var bt=0,Z=1;Z<P-1;++Z)bt=this.OffsetPoint(Z,bt,u.m_jointype);var Et;if(u.m_endtype===n.EndType.etOpenButt){var Z=P-1;Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X+this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y+this.m_normals[Z].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X-this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y-this.m_normals[Z].Y*r)),this.m_destPoly.push(Et)}else{var Z=P-1;bt=P-2,this.m_sinA=0,this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z].X,-this.m_normals[Z].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(Z,bt):this.DoRound(Z,bt)}for(var Z=P-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),bt=P-1;for(var Z=bt-1;Z>0;--Z)bt=this.OffsetPoint(Z,bt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Et)):(bt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,h=r[0]instanceof n.PolyTree;if(h){var u=r[0],m=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var P=n.Clipper.GetBounds(this.m_destPolys),F=new n.Path;if(F.push(new n.IntPoint2(P.left-10,P.bottom+10)),F.push(new n.IntPoint2(P.right+10,P.bottom+10)),F.push(new n.IntPoint2(P.right+10,P.top-10)),F.push(new n.IntPoint2(P.left-10,P.top-10)),M.AddPath(F,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var $=u.Childs()[0];u.Childs()[0]=$.Childs()[0],u.Childs()[0].m_Parent=u;for(var Z=1;Z<$.ChildCount();Z++)u.AddChild($.Childs()[Z])}else u.Clear()}}else{var u=r[0],m=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var P=n.Clipper.GetBounds(this.m_destPolys),F=new n.Path;F.push(new n.IntPoint2(P.left-10,P.bottom+10)),F.push(new n.IntPoint2(P.right+10,P.bottom+10)),F.push(new n.IntPoint2(P.right+10,P.top-10)),F.push(new n.IntPoint2(P.left-10,P.top-10)),M.AddPath(F,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,h,u){if(this.m_sinA=this.m_normals[h].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[h].Y,Math.abs(this.m_sinA*this.m_delta)<1){var m=this.m_normals[h].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[h].Y;if(m>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),h}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var M=1+(this.m_normals[r].X*this.m_normals[h].X+this.m_normals[r].Y*this.m_normals[h].Y);M>=this.m_miterLim?this.DoMiter(r,h,M):this.DoSquare(r,h);break}case n.JoinType.jtSquare:this.DoSquare(r,h);break;case n.JoinType.jtRound:this.DoRound(r,h);break}return h=r,h},n.ClipperOffset.prototype.DoSquare=function(r,h){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[h].X-this.m_normals[h].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[h].Y+this.m_normals[h].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,h,u){var m=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[h].X+this.m_normals[r].X)*m),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[h].Y+this.m_normals[r].Y)*m)))},n.ClipperOffset.prototype.DoRound=function(r,h){for(var u=Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y),m=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),M=this.m_normals[h].X,P=this.m_normals[h].Y,F,$=0;$<m;++$)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+M*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+P*this.m_delta))),F=M,M=M*this.m_cos-this.m_sin*P,P=F*this.m_sin+P*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(h){alert(h.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,h){return h||(h=1),n.Clipper.Area(r)/(h*h)},n.JS.AreaOfPolygons=function(r,h){h||(h=1);for(var u=0,m=0;m<r.length;m++)u+=n.Clipper.Area(r[m]);return u/(h*h)},n.JS.BoundsOfPath=function(r,h){return n.JS.BoundsOfPaths([r],h)},n.JS.BoundsOfPaths=function(r,h){h||(h=1);var u=n.Clipper.GetBounds(r);return u.left/=h,u.bottom/=h,u.right/=h,u.top/=h,u},n.JS.Clean=function(m,h){if(!(m instanceof Array))return[];var u=m[0]instanceof Array,m=n.JS.Clone(m);if(typeof h!="number"||h===null)return n.Error("Delta is not a number in Clean()."),m;if(m.length===0||m.length===1&&m[0].length===0||h<0)return m;u||(m=[m]);for(var M=m.length,P,F,$,Z,rt,bt,_t,Et=[],Kt=0;Kt<M;Kt++)if(F=m[Kt],P=F.length,P!==0){if(P<3){$=F,Et.push($);continue}for($=F,Z=h*h,rt=F[0],bt=1,_t=1;_t<P;_t++)(F[_t].X-rt.X)*(F[_t].X-rt.X)+(F[_t].Y-rt.Y)*(F[_t].Y-rt.Y)<=Z||($[bt]=F[_t],rt=F[_t],bt++);rt=F[bt-1],(F[0].X-rt.X)*(F[0].X-rt.X)+(F[0].Y-rt.Y)*(F[0].Y-rt.Y)<=Z&&bt--,bt<P&&$.splice(bt,P-bt),$.length&&Et.push($)}return!u&&Et.length?Et=Et[0]:!u&&Et.length===0?Et=[]:u&&Et.length===0&&(Et=[[]]),Et},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var h=r[0]instanceof Array;h||(r=[r]);var u=r.length,m,M,P,F,$=new Array(u);for(M=0;M<u;M++){for(m=r[M].length,F=new Array(m),P=0;P<m;P++)F[P]={X:r[M][P].X,Y:r[M][P].Y};$[M]=F}return h||($=$[0]),$},n.JS.Lighten=function(r,h){if(!(r instanceof Array))return[];if(typeof h!="number"||h===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||h<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var m,M,P,F,$,Z,rt,bt,_t,Et,Kt,ue,xe,Be,An,li,Ns,Vm=r.length,Hm=h*h,Ds=[];for(m=0;m<Vm;m++)if(P=r[m],Z=P.length,Z!==0){for(F=0;F<1e6;F++){for($=[],Z=P.length,P[Z-1].X!==P[0].X||P[Z-1].Y!==P[0].Y?(ue=1,P.push({X:P[0].X,Y:P[0].Y}),Z=P.length):ue=0,Kt=[],M=0;M<Z-2;M++)rt=P[M],_t=P[M+1],bt=P[M+2],li=rt.X,Ns=rt.Y,xe=bt.X-li,Be=bt.Y-Ns,(xe!==0||Be!==0)&&(An=((_t.X-li)*xe+(_t.Y-Ns)*Be)/(xe*xe+Be*Be),An>1?(li=bt.X,Ns=bt.Y):An>0&&(li+=xe*An,Ns+=Be*An)),xe=_t.X-li,Be=_t.Y-Ns,Et=xe*xe+Be*Be,Et<=Hm&&(Kt[M+1]=1,M++);for($.push({X:P[0].X,Y:P[0].Y}),M=1;M<Z-1;M++)Kt[M]||$.push({X:P[M].X,Y:P[M].Y});if($.push({X:P[Z-1].X,Y:P[Z-1].Y}),ue&&P.pop(),Kt.length)P=$;else break}Z=$.length,$[Z-1].X===$[0].X&&$[Z-1].Y===$[0].Y&&$.pop(),$.length>2&&Ds.push($)}return u||(Ds=Ds[0]),typeof Ds>"u"&&(Ds=[]),Ds},n.JS.PerimeterOfPath=function(r,h,u){if(typeof r>"u")return 0;var m=Math.sqrt,M=0,P,F,$=0,Z=0,rt=0,bt=0,_t=r.length;if(_t<2)return 0;for(h&&(r[_t]=r[0],_t++);--_t;)P=r[_t],$=P.X,Z=P.Y,F=r[_t-1],rt=F.X,bt=F.Y,M+=m(($-rt)*($-rt)+(Z-bt)*(Z-bt));return h&&r.pop(),M/u},n.JS.PerimeterOfPaths=function(r,h,u){u||(u=1);for(var m=0,M=0;M<r.length;M++)m+=n.JS.PerimeterOfPath(r[M],h,u);return m},n.JS.ScaleDownPath=function(r,h){var u,m;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=m.X/h,m.Y=m.Y/h},n.JS.ScaleDownPaths=function(r,h){var u,m,M;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=M.X/h,M.Y=M.Y/h},n.JS.ScaleUpPath=function(r,h){var u,m,M=Math.round;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=M(m.X*h),m.Y=M(m.Y*h)},n.JS.ScaleUpPaths=function(r,h){var u,m,M,P=Math.round;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=P(M.X*h),M.Y=P(M.Y*h)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,h){var u=new n.ExPolygon;u.outer=r.Contour();var m=r.Childs(),M=m.length;u.holes=new Array(M);var P,F,$,Z,rt,bt;for($=0;$<M;$++)for(P=m[$],u.holes[$]=P.Contour(),Z=0,rt=P.Childs(),bt=rt.length;Z<bt;Z++)F=rt[Z],n.JS.AddOuterPolyNodeToExPolygons(F,h);h.push(u)},n.JS.ExPolygonsToPaths=function(r){var h,u,m,M,P=new n.Paths;for(h=0,m=r.length;h<m;h++)for(P.push(r[h].outer),u=0,M=r[h].holes.length;u<M;u++)P.push(r[h].holes[u]);return P},n.JS.PolyTreeToExPolygons=function(r){var h=new n.ExPolygons,u,m,M,P;for(m=0,M=r.Childs(),P=M.length;m<P;m++)u=M[m],n.JS.AddOuterPolyNodeToExPolygons(u,h);return h}})()});function $c(n,t,e,i=qe.default.PolyFillType.pftNonZero){let s=new qe.default.Clipper;s.AddPaths(jr(t),qe.default.PolyType.ptSubject,!0),e&&s.AddPaths(jr(e),qe.default.PolyType.ptClip,!0);let o=new qe.default.Paths;return s.Execute(n,o,i,i),ua(o)}function ye(n,t,e=If/bi){return n.length?(t<-2*Yc&&(n=Pf(n,-Yc,e),t+=Yc),Pf(n,t,e)):[]}function Pf(n,t,e){if(!n.length)return[];let i=new qe.default.ClipperOffset(2,e*bi);i.AddPaths(jr(n),qe.default.JoinType.jtRound,qe.default.EndType.etClosedPolygon);let s=new qe.default.Paths;return i.Execute(s,t*bi),ua(s)}function Rf(n,t){if(!n.length)return[];let e=new qe.default.ClipperOffset(4,If);e.AddPaths(jr(n),qe.default.JoinType.jtMiter,qe.default.EndType.etClosedPolygon);let i=new qe.default.Paths;return e.Execute(i,t*bi),ua(i)}function Qe(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function Qr(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o)c<t&&(t=c),c>i&&(i=c),l<e&&(e=l),l>s&&(s=l);return{minX:t,minY:e,maxX:i,maxY:s}}function $n(n){if(!n.length)return[];let t=new qe.default.Clipper;t.AddPaths(jr(n),qe.default.PolyType.ptSubject,!0);let e=new qe.default.PolyTree;t.Execute(qe.default.ClipType.ctUnion,e,qe.default.PolyFillType.pftNonZero,qe.default.PolyFillType.pftNonZero);let i=[],s=o=>{for(let c of o.Childs()){if(c.IsHole()){s(c);continue}let l=c.Childs().map(a=>a.Contour());i.push(ua([c.Contour(),...l]));for(let a of c.Childs())s(a)}};return s(e),i}function Mi([n,t],e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){let[c,l]=e[s],[a,f]=e[o];l>t!=f>t&&n<(a-c)*(t-l)/(f-l)+c&&(i=!i)}return i}function en(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(Qe(e))>t)}function f0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let l=1;l<n.length;l++){let a=(n[l][0]-n[0][0])**2+(n[l][1]-n[0][1])**2;a>i&&(i=a,e=l)}let s=l=>{let a=new Uint8Array(l.length);a[0]=a[l.length-1]=1;let f=[[0,l.length-1]];for(;f.length;){let[d,g]=f.pop(),[p,x]=l[d],[v,b]=l[g],y=Math.hypot(v-p,b-x)||1e-12,_=-1,T=t;for(let C=d+1;C<g;C++){let S=Math.abs((v-p)*(x-l[C][1])-(p-l[C][0])*(b-x))/y;S>T&&(T=S,_=C)}_>0&&(a[_]=1,f.push([d,_],[_,g]))}return l.filter((d,g)=>a[g])},o=s(n.slice(0,e+1)),c=s([...n.slice(e),n[0]]);return[...o,...c.slice(1,-1)]}var qe,bi,If,jr,ua,an,fn,fa,Yc,Kr,hi,to=ae(()=>{qe=Wu(Cf(),1),bi=1e3,If=.01*bi,jr=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*bi),Y:Math.round(i*bi)}))),ua=n=>n.map(t=>t.map(e=>[e.X/bi,e.Y/bi]));an=n=>$c(qe.default.ClipType.ctUnion,n,null),fn=(n,t)=>$c(qe.default.ClipType.ctDifference,n,t),fa=(n,t)=>$c(qe.default.ClipType.ctIntersection,n,t);Yc=.005;Kr=n=>n.reduce((t,e)=>t+Qe(e),0);hi=(n,t)=>n.map(e=>f0(e,t)).filter(e=>e.length>=3)});function Lf(n,t,e,i,s,o){var c=pa[e]||pa.mdf,l=i||{},a={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(l.maxRpm||24e3,Math.max(l.minRpm||0,c.rpm))),d=n>0?n:0,g=Math.min(c.maxChip,c.chip*d),p=t>=1?t:2,x=Math.min(l.maxFeed||4e3,4e3),v=Math.min(f,Math.max(l.minRpm||0,12e3)),b=f*p*g>x&&f>v;b&&(f=Math.max(v,Math.round(x/(p*g)/100)*100));var y=f<=v&&f*p*g>x?Math.max(x,l.maxFeed||0):x,_=Math.floor(l.maxRpm||24e3),T=Math.min(150,x),C=!b&&g>0&&f*p*g<T&&f<_;C&&(f=Math.min(_,Math.ceil(T/(p*g)/100)*100));var S=f*p,L=Math.min(y,S*g),E=a.chip<1?L*(c.keepChip?1:a.chip):S*Math.min(c.maxChip,c.chip*d*a.chip),A=o||{},w=Math.max(.05,n*c.stepdown*a.cut),D=0;if(A.compression&&c.wood&&A.depthMm>0&&n>0){var U=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,N=Math.min(A.fluteMm>0?A.fluteMm:1/0,U*n);D=Math.max(1,Math.ceil(A.depthMm/N-1e-9)),w=A.depthMm/D}A.fluteMm>0&&(w=Math.min(w,A.fluteMm));var k=A.stepMm>0?A.stepMm:w,V=n>0?k/n:0,B=Math.min(y,E);if(!c.keepChip&&V>1&&E>0){var X=E*Math.max(.75,1-.125*(V-1)),q=Math.min(E,S*(c.minChip||0)*a.chip);E=Math.max(X,q)}var z=Math.min(y,E),K=Math.round(z),j=B>0?z/B:1;return{rpm:f,chipMm:z/S,feedMm:K,capped:E>y,maxFeedMm:y,rpmLowered:b,rpmRaised:C,deepChip:j,passes:D,plungeMm:Math.round(Math.min(l.maxPlunge||1/0,x*.3,Math.max(K*.3,Math.min(60,K*.5)))),stepMm:w,stepoverPct:Math.round(Math.min(.9,c.stepover*a.cut)*100)}}var pa,Nf=ae(()=>{pa={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function eo(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Df.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":p0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function hs(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function Of(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(a=>a.toolNumber).map(a=>a.toolNumber));for(let a=1;a<=e;a++)s.add(a);i&&s.add(i);let o=new Map,c=t.filter(a=>!a.toolNumber);for(let a of c){let f=a.toolId??a.id;f>e&&!s.has(f)&&(o.set(a.id,f),s.add(f))}let l=e+1;for(let a of c)if(!o.has(a.id)){for(;s.has(l);)l++;o.set(a.id,l),s.add(l)}return{mode:n,manual:o}}function Ff(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${eo(t)}`,kind:eo(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:m0(t),.../^(vbit|chamfer)$/.test(eo(t))?{angle:x0(t)}:{},...eo(t)==="threadmill"?g0(t):{}}))}function m0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function g0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),o=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:o||3*s,reachAssumed:!o,neck:Number(t.neck_diameter)||.7*s}}function x0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function Uf(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,o,c,l="",a="",f=""]=i[1].split("|"),[d,g]=f.split(",").map(Number);t.push({id:Number(s),num:o==="-"||o===""?null:Number(o),type:Number(c),current:l.includes("*"),name:a.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(g)&&g>0?g:void 0})}return t}function Bf(n={},t=[]){let e=t.find(c=>c.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=c=>{let l=parseFloat(n[c]?.value);return Number.isFinite(l)&&l>0?l:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(c=>c.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function qc(n,t,e,i={}){let s=no(t),o=cs[s],c=zn[e]||zn.balanced;if(!io(n)){let g=Math.round(Math.min(i.maxFeed||1/0,y0*c.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,g*.3)));return{rpm:0,feed:g,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let l=n.fluteLength>0?n.fluteLength:0,a=Lf(n.diameter,n.flutes,s,i,"average",{fluteMm:l}),f=Math.round(Math.min(a.maxFeedMm,Math.max(Math.min(150,a.feedMm),a.feedMm*c.feed))),d=Math.max(.05,a.stepMm*c.stepdown);return{rpm:a.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(f*.3,Math.min(60,f*.5)))),stepdown:l?Math.min(d,l):d,stepover:Math.max(.05,n.diameter*Math.min(.9,o.stepover*c.stepover)),rampAngle:o.ramp}}var cs,d0,no,zn,p0,Df,io,kf,y0,ui,so=ae(()=>{Nf();cs=pa,d0={plastic:"acrylic"},no=n=>d0[n]||(cs[n]?n:"mdf"),zn={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},p0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Df=new Set(["pen","drag knife"]),io=n=>!Df.has(n.kind??eo(n));kf=5e3,y0=1905;ui=n=>n==="aluminum"?{height:1,length:1}:{height:3,length:2}});var us={};Xu(us,{INCH:()=>v0,len:()=>Zc,num:()=>zf,toMm:()=>b0,unitsFrom:()=>_0});function zf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var v0,_0,Zc,b0,Jc=ae(()=>{v0=25.4,_0=n=>n==="imperial"?"in":"mm";Zc=(n,t="mm",e)=>`${zf(n,t,e)} ${t}`,b0=(n,t="mm")=>t==="in"?n*25.4:n});function M0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=vo("canvas");return n.style.display="block",n}function _o(...n){let t="THREE."+n.shift();sr?sr("log",t,...n):console.log(t,...n)}function ep(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=ep(n);let t="THREE."+n.shift();if(sr)sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=ep(n);let t="THREE."+n.shift();if(sr)sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gs(...n){let t=n.join(" ");t in Vf||(Vf[t]=!0,ee(...n))}function np(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Ci(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function w0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function E0(n,t,e){return n!==t?(e-n)/(t-n):0}function mo(n,t,e){return(1-e)*n+e*t}function T0(n,t,e,i){return mo(n,t,1-Math.exp(-e*i))}function A0(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function C0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function P0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function I0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function R0(n,t){return n+Math.random()*(t-n)}function L0(n){return n*(.5-Math.random())}function N0(n){n!==void 0&&(Hf=n);let t=Hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D0(n){return n*tr}function O0(n){return n*rr}function F0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function U0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function k0(n,t,e,i,s){let o=Math.cos,c=Math.sin,l=o(e/2),a=c(e/2),f=o((t+i)/2),d=c((t+i)/2),g=o((t-i)/2),p=c((t-i)/2),x=o((i-t)/2),v=c((i-t)/2);switch(s){case"XYX":n.set(l*d,a*g,a*p,l*f);break;case"YZY":n.set(a*p,l*d,a*g,l*f);break;case"ZXZ":n.set(a*g,a*p,l*d,l*f);break;case"XZX":n.set(l*d,a*v,a*x,l*f);break;case"YXY":n.set(a*x,l*d,a*v,l*f);break;case"ZYZ":n.set(a*v,a*x,l*d,l*f);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function z0(){let n={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Re&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Re&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return gs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return gs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xo]:{primaries:t,whitePoint:i,transfer:yo,toXYZ:Xf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Xf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function hh(n,t,e,i,s){for(let o=0,c=n.length-3;o<=c;o+=3){ds.fromArray(n,o);let l=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),a=t.dot(ds),f=e.dot(ds),d=i.dot(ds);if(Math.max(-Math.max(a,f,d),Math.min(a,f,d))>l)return!1}return!0}function wa(n,t,e,i,s,o){Js.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ho.x=o*Js.x-s*Js.y,ho.y=s*Js.x+o*Js.y):ho.copy(Js),n.copy(t),n.x+=ho.x,n.y+=ho.y,n.applyMatrix4(rp)}function ng(n,t,e,i,s,o,c,l){let a;if(t.side===Tn?a=i.intersectTriangle(c,o,s,!0,l):a=i.intersectTriangle(s,o,c,t.side===ji,l),a===null)return null;La.copy(l),La.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(La);return f<e.near||f>e.far?null:{distance:f,point:La.clone(),object:n}}function Na(n,t,e,i,s,o,c,l,a,f){n.getVertexPosition(l,Ca),n.getVertexPosition(a,Pa),n.getVertexPosition(f,Ia);let d=ng(n,t,e,i,Ca,Pa,Ia,sd);if(d){let g=new tt;di.getBarycoord(sd,Ca,Pa,Ia,g),s&&(d.uv=di.getInterpolatedAttribute(s,l,a,f,g,new Jt)),o&&(d.uv1=di.getInterpolatedAttribute(o,l,a,f,g,new Jt)),c&&(d.normal=di.getInterpolatedAttribute(c,l,a,f,g,new tt),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:a,c:f,normal:new tt,materialIndex:0};di.getNormal(Ca,Pa,Ia,p.normal),d.face=p,d.barycoord=g}return d}function Fa(n,t,e,i,s,o,c){let l=n.geometry.attributes.position;if(ll.fromBufferAttribute(l,s),cl.fromBufferAttribute(l,o),e.distanceSqToSegment(ll,cl,xh,od)>i)return;xh.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(xh);if(!(f<t.near||f>t.far))return{distance:f,point:od.clone().applyMatrix4(n.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:n}}function sg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=op(n,0,s,e,!0),c=[];if(!o||o.next===o.prev)return c;let l,a,f;if(i&&(o=cg(n,t,o,e)),n.length>80*e){l=n[0],a=n[1];let d=l,g=a;for(let p=e;p<s;p+=e){let x=n[p],v=n[p+1];x<l&&(l=x),v<a&&(a=v),x>d&&(d=x),v>g&&(g=v)}f=Math.max(d-l,g-a),f=f!==0?32767/f:0}return Io(o,c,e,l,a,f,0),c}function op(n,t,e,i,s){let o;if(s===_g(n,t,e,i)>0)for(let c=t;c<e;c+=i)o=cd(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=cd(c/i|0,n[c],n[c+1],o);return o&&fr(o,o.next)&&(Lo(o),o=o.next),o}function bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,o,c){if(!n)return;!c&&o&&pg(n,i,s,o);let l=n;for(;n.prev!==n.next;){let a=n.prev,f=n.next;if(o?og(n,i,s,o):rg(n)){t.push(a.i,n.i,f.i),Lo(n),n=f.next,l=f.next;continue}if(n=f,n===l){c?c===1?(n=ag(bs(n),t),Io(n,t,e,i,s,o,2)):c===2&&lg(n,t,e,i,s,o):Io(bs(n),t,e,i,s,o,1);break}}}function rg(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,o=e.x,c=i.x,l=t.y,a=e.y,f=i.y,d=Math.min(s,o,c),g=Math.min(l,a,f),p=Math.max(s,o,c),x=Math.max(l,a,f),v=i.next;for(;v!==t;){if(v.x>=d&&v.x<=p&&v.y>=g&&v.y<=x&&po(s,l,o,a,c,f,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function og(n,t,e,i){let s=n.prev,o=n,c=n.next;if(Ze(s,o,c)>=0)return!1;let l=s.x,a=o.x,f=c.x,d=s.y,g=o.y,p=c.y,x=Math.min(l,a,f),v=Math.min(d,g,p),b=Math.max(l,a,f),y=Math.max(d,g,p),_=Th(x,v,t,e,i),T=Th(b,y,t,e,i),C=n.prevZ,S=n.nextZ;for(;C&&C.z>=_&&S&&S.z<=T;){if(C.x>=x&&C.x<=b&&C.y>=v&&C.y<=y&&C!==s&&C!==c&&po(l,d,a,g,f,p,C.x,C.y)&&Ze(C.prev,C,C.next)>=0||(C=C.prevZ,S.x>=x&&S.x<=b&&S.y>=v&&S.y<=y&&S!==s&&S!==c&&po(l,d,a,g,f,p,S.x,S.y)&&Ze(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;C&&C.z>=_;){if(C.x>=x&&C.x<=b&&C.y>=v&&C.y<=y&&C!==s&&C!==c&&po(l,d,a,g,f,p,C.x,C.y)&&Ze(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;S&&S.z<=T;){if(S.x>=x&&S.x<=b&&S.y>=v&&S.y<=y&&S!==s&&S!==c&&po(l,d,a,g,f,p,S.x,S.y)&&Ze(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ag(n,t){let e=n;do{let i=e.prev,s=e.next.next;!fr(i,s)&&lp(i,e,e.next,s)&&Ro(i,s)&&Ro(s,i)&&(t.push(i.i,e.i,s.i),Lo(e),Lo(e.next),e=n=s),e=e.next}while(e!==n);return bs(e)}function lg(n,t,e,i,s,o){let c=n;do{let l=c.next.next;for(;l!==c.prev;){if(c.i!==l.i&&xg(c,l)){let a=cp(c,l);c=bs(c,c.next),a=bs(a,a.next),Io(c,t,e,i,s,o,0),Io(a,t,e,i,s,o,0);return}l=l.next}c=c.next}while(c!==n)}function cg(n,t,e,i){let s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o]*i,a=o<c-1?t[o+1]*i:n.length,f=op(n,l,a,i,!1);f===f.next&&(f.steiner=!0),s.push(gg(f))}s.sort(hg);for(let o=0;o<s.length;o++)e=ug(s[o],e);return e}function hg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ug(n,t){let e=fg(n,t);if(!e)return t;let i=cp(e,n);return bs(i,i.next),bs(e,e.next)}function fg(n,t){let e=t,i=n.x,s=n.y,o=-1/0,c;if(fr(n,e))return e;do{if(fr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,c=e.x<e.next.x?e:e.next,g===i))return c}e=e.next}while(e!==t);if(!c)return null;let l=c,a=c.x,f=c.y,d=1/0;e=c;do{if(i>=e.x&&e.x>=a&&i!==e.x&&ap(s<f?i:o,s,a,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);Ro(e,n)&&(g<d||g===d&&(e.x>c.x||e.x===c.x&&dg(c,e)))&&(c=e,d=g)}e=e.next}while(e!==l);return c}function dg(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function pg(n,t,e,i){let s=n;do s.z===0&&(s.z=Th(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let c=i,l=0;for(let f=0;f<e&&(l++,c=c.nextZ,!!c);f++);let a=e;for(;l>0||a>0&&c;)l!==0&&(a===0||!c||i.z<=c.z)?(s=i,i=i.nextZ,l--):(s=c,c=c.nextZ,a--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=c}o.nextZ=null,e*=2}while(t>1);return n}function Th(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function gg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ap(n,t,e,i,s,o,c,l){return(s-c)*(t-l)>=(n-c)*(o-l)&&(n-c)*(i-l)>=(e-c)*(t-l)&&(e-c)*(o-l)>=(s-c)*(i-l)}function po(n,t,e,i,s,o,c,l){return!(n===c&&t===l)&&ap(n,t,e,i,s,o,c,l)}function xg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!yg(n,t)&&(Ro(n,t)&&Ro(t,n)&&vg(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||fr(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fr(n,t){return n.x===t.x&&n.y===t.y}function lp(n,t,e,i){let s=Va(Ze(n,t,e)),o=Va(Ze(n,t,i)),c=Va(Ze(e,i,n)),l=Va(Ze(e,i,t));return!!(s!==o&&c!==l||s===0&&za(n,e,t)||o===0&&za(n,i,t)||c===0&&za(e,n,i)||l===0&&za(e,t,i))}function za(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Va(n){return n>0?1:n<0?-1:0}function yg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ro(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function vg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cp(n,t){let e=Ah(n.i,n.x,n.y),i=Ah(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function cd(n,t,e,i){let s=Ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _g(n,t,e,i){let s=0;for(let o=t,c=e-i;o<e;o+=i)s+=(n[c]-n[o])*(n[o+1]+n[c+1]),c=o;return s}function hd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ud(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fd(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let o=[];for(let c=0,l=s.length;c<l;c++)o[c]=s[c].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ru(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function js(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function up(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function wg(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Eg(n,t,e,i,s){let o=(n-t)/(s-t);for(let c=0;c<8;c++){let l=up(o,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=wg(o,t,e,i,s);if(Math.abs(a)<1e-10)break;o=Math.max(0,Math.min(1,o-l/a))}return o}function dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function vd(n,t){return n.distance-t.distance}function Rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let c=0,l=o.length;c<l;c++)Rh(o[c],t,e,!0)}}function lu(n,t,e,i){let s=Dg(i);switch(e){case Kh:return n*t;case tu:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case es:return n*t*2/s.components*s.byteLength;case Dl:return n*t*2/s.components*s.byteLength;case Qh:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Ol:return n*t*4/s.components*s.byteLength;case $o:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Vl:case Gl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hl:case jo:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ko:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dg(n){switch(n){case Pn:case qh:return{byteLength:1,components:1};case yr:case Zh:case ri:return{byteLength:2,components:1};case Rl:case Ll:return{byteLength:2,components:4};case ii:case Il:case si:return{byteLength:4,components:1};case Jh:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Zi,Ji,bd,Nh,Md,Xo,Sd,gr,ji,Tn,yn,xi,xr,Dh,Oh,Fh,wd,Ms,Ed,Td,Ad,Cd,Pd,Id,Rd,Ld,Uh,Bh,Nd,Dd,Od,Fd,Ud,Bd,kd,zd,Vd,$a,qa,Za,nr,Ja,ja,Ka,Qa,kh,Hd,Gd,ni,zh,Vh,Hh,Gh,Xh,Wh,Yh,$h,Ki,Ss,Al,Cl,Wo,tl,pi,el,cn,Xd,Yo,dn,Pl,Qi,Pn,qh,Zh,yr,Il,ii,si,ri,Rl,Ll,vr,Jh,jh,Kh,Qh,Gn,mi,ts,tu,Nl,es,Dl,Ol,$o,qo,Zo,Jo,Fl,Ul,Bl,kl,zl,Vl,Hl,Gl,Xl,jo,Wl,Yl,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,Ko,uc,go,nl,Wa,Mh,Sh,wh,Eh,Wd,fc,Yd,Ri,Sn,xo,yo,Re,Ya,$d,qd,Zd,Jd,dc,jd,Kd,pc,Qd,eu,ws,nu,Kn,ir,Vf,sr,ip,Qn,mn,Hf,tr,rr,su,Jt,On,tt,jc,Gf,fe,Kc,Xf,Wf,we,Us,il,V0,or,H0,th,wn,Ye,sl,Cn,bo,rl,Ne,Bs,qn,G0,X0,Fi,ma,Ln,Yf,$f,Ii,ar,W0,qf,ks,Si,ga,ro,Y0,$0,Zf,Jf,jf,Kf,q0,zs,eh,nn,Hn,Z0,lr,sp,Ui,xa,re,gn,Mo,Zn,wi,ih,Ei,Vs,Hs,Qf,sh,rh,oh,ah,lh,ch,di,Vi,Ti,Jn,ya,Gs,Xs,Ws,Bi,ki,fs,oo,va,_a,ds,tn,ba,J0,ke,So,wo,ze,j0,ao,uh,xs,K0,Vn,fh,Ys,Nn,lo,ln,Xe,ol,Mn,Eo,dh,Q0,tg,Dn,eg,gi,cr,$s,co,qs,Zs,Js,ho,rp,Ma,uo,Sa,td,ph,ed,To,Ai,mh,Ea,Ta,Hi,Fn,nd,ps,Aa,id,Ca,Pa,Ia,gh,Ra,sd,La,Te,al,ms,ig,Da,hr,ti,ll,cl,rd,fo,Oa,xh,od,ys,ad,ld,vs,Ao,Co,Gi,hl,Po,Xi,ei,_s,Ua,Ba,yh,ka,ur,Ch,No,Do,Oo,Wi,hp,Mg,Sg,Un,ul,En,fl,dl,Fo,Yi,pl,ml,gl,xl,Bn,$i,yl,vl,_l,Uo,qi,bl,Ml,fp,Sl,Bo,ko,_h,pd,md,wl,Ha,Ga,fi,zo,zi,gd,xd,xn,dr,Ph,pr,Ks,Qs,El,Tl,ou,Tg,au,Ag,Cg,Pg,Ig,Rg,Lg,Ng,Ih,Ge,zS,yd,Vo,mr,Lh,_d,Xa,bh,Ho,Go,cu=ae(()=>{Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bd=0,Nh=1,Md=2,Xo=1,Sd=2,gr=3,ji=0,Tn=1,yn=2,xi=0,xr=1,Dh=2,Oh=3,Fh=4,wd=5,Ms=100,Ed=101,Td=102,Ad=103,Cd=104,Pd=200,Id=201,Rd=202,Ld=203,Uh=204,Bh=205,Nd=206,Dd=207,Od=208,Fd=209,Ud=210,Bd=211,kd=212,zd=213,Vd=214,$a=0,qa=1,Za=2,nr=3,Ja=4,ja=5,Ka=6,Qa=7,kh=0,Hd=1,Gd=2,ni=0,zh=1,Vh=2,Hh=3,Gh=4,Xh=5,Wh=6,Yh=7,$h=300,Ki=301,Ss=302,Al=303,Cl=304,Wo=306,tl=1e3,pi=1001,el=1002,cn=1003,Xd=1004,Yo=1005,dn=1006,Pl=1007,Qi=1008,Pn=1009,qh=1010,Zh=1011,yr=1012,Il=1013,ii=1014,si=1015,ri=1016,Rl=1017,Ll=1018,vr=1020,Jh=35902,jh=35899,Kh=1021,Qh=1022,Gn=1023,mi=1026,ts=1027,tu=1028,Nl=1029,es=1030,Dl=1031,Ol=1033,$o=33776,qo=33777,Zo=33778,Jo=33779,Fl=35840,Ul=35841,Bl=35842,kl=35843,zl=36196,Vl=37492,Hl=37496,Gl=37488,Xl=37489,jo=37490,Wl=37491,Yl=37808,$l=37809,ql=37810,Zl=37811,Jl=37812,jl=37813,Kl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Ko=36285,uc=36286,go=2300,nl=2301,Wa=2302,Mh=2303,Sh=2400,wh=2401,Eh=2402,Wd=3200,fc=0,Yd=1,Ri="",Sn="srgb",xo="srgb-linear",yo="linear",Re="srgb",Ya=7680,$d=519,qd=512,Zd=513,Jd=514,dc=515,jd=516,Kd=517,pc=518,Qd=519,eu=35044,ws=35048,nu="300 es",Kn=2e3,ir=2001;Vf={},sr=null;ip={[$a]:qa,[Za]:Ka,[Ja]:Qa,[nr]:ja,[qa]:$a,[Ka]:Za,[Qa]:Ja,[ja]:nr},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,tr=Math.PI/180,rr=180/Math.PI;su={DEG2RAD:tr,RAD2DEG:rr,generateUUID:Ci,clamp:_e,euclideanModulo:iu,mapLinear:w0,inverseLerp:E0,lerp:mo,damp:T0,pingpong:A0,smoothstep:C0,smootherstep:P0,randInt:I0,randFloat:R0,randFloatSpread:L0,seededRandom:N0,degToRad:D0,radToDeg:O0,isPowerOfTwo:F0,ceilPowerOfTwo:U0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:k0,normalize:Le,denormalize:jn},Jt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*i-c*s+t.x,this.y=o*s+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,c,l){let a=i[s+0],f=i[s+1],d=i[s+2],g=i[s+3],p=o[c+0],x=o[c+1],v=o[c+2],b=o[c+3];if(g!==b||a!==p||f!==x||d!==v){let y=a*p+f*x+d*v+g*b;y<0&&(p=-p,x=-x,v=-v,b=-b,y=-y);let _=1-l;if(y<.9995){let T=Math.acos(y),C=Math.sin(T);_=Math.sin(_*T)/C,l=Math.sin(l*T)/C,a=a*_+p*l,f=f*_+x*l,d=d*_+v*l,g=g*_+b*l}else{a=a*_+p*l,f=f*_+x*l,d=d*_+v*l,g=g*_+b*l;let T=1/Math.sqrt(a*a+f*f+d*d+g*g);a*=T,f*=T,d*=T,g*=T}}t[e]=a,t[e+1]=f,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,c){let l=i[s],a=i[s+1],f=i[s+2],d=i[s+3],g=o[c],p=o[c+1],x=o[c+2],v=o[c+3];return t[e]=l*v+d*g+a*x-f*p,t[e+1]=a*v+d*p+f*g-l*x,t[e+2]=f*v+d*x+l*p-a*g,t[e+3]=d*v-l*g-a*p-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,c=t._order,l=Math.cos,a=Math.sin,f=l(i/2),d=l(s/2),g=l(o/2),p=a(i/2),x=a(s/2),v=a(o/2);switch(c){case"XYZ":this._x=p*d*g+f*x*v,this._y=f*x*g-p*d*v,this._z=f*d*v+p*x*g,this._w=f*d*g-p*x*v;break;case"YXZ":this._x=p*d*g+f*x*v,this._y=f*x*g-p*d*v,this._z=f*d*v-p*x*g,this._w=f*d*g+p*x*v;break;case"ZXY":this._x=p*d*g-f*x*v,this._y=f*x*g+p*d*v,this._z=f*d*v+p*x*g,this._w=f*d*g-p*x*v;break;case"ZYX":this._x=p*d*g-f*x*v,this._y=f*x*g+p*d*v,this._z=f*d*v-p*x*g,this._w=f*d*g+p*x*v;break;case"YZX":this._x=p*d*g+f*x*v,this._y=f*x*g+p*d*v,this._z=f*d*v-p*x*g,this._w=f*d*g-p*x*v;break;case"XZY":this._x=p*d*g-f*x*v,this._y=f*x*g-p*d*v,this._z=f*d*v+p*x*g,this._w=f*d*g+p*x*v;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],c=e[1],l=e[5],a=e[9],f=e[2],d=e[6],g=e[10],p=i+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-a)*x,this._y=(o-f)*x,this._z=(c-s)*x}else if(i>l&&i>g){let x=2*Math.sqrt(1+i-l-g);this._w=(d-a)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(o+f)/x}else if(l>g){let x=2*Math.sqrt(1+l-i-g);this._w=(o-f)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(a+d)/x}else{let x=2*Math.sqrt(1+g-i-l);this._w=(c-s)/x,this._x=(o+f)/x,this._y=(a+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=e._x,a=e._y,f=e._z,d=e._w;return this._x=i*d+c*l+s*f-o*a,this._y=s*d+c*a+o*l-i*f,this._z=o*d+c*f+i*a-s*l,this._w=c*d-i*l-s*a-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,o=-o,c=-c,l=-l);let a=1-e;if(l<.9995){let f=Math.acos(l),d=Math.sin(f);a=Math.sin(a*f)/d,e=Math.sin(e*f)/d,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,c=t.y,l=t.z,a=t.w,f=2*(c*s-l*i),d=2*(l*e-o*s),g=2*(o*i-c*e);return this.x=e+a*f+c*g-l*d,this.y=i+a*d+l*f-o*g,this.z=s+a*g+o*d-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,c=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*c-i*a,this.z=i*l-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jc.copy(this).projectOnVector(t),this.sub(jc)}reflect(t){return this.sub(jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new tt,Gf=new On,fe=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,o,c,l,a,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f)}set(t,e,i,s,o,c,l,a,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=a,d[6]=i,d[7]=c,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[3],a=i[6],f=i[1],d=i[4],g=i[7],p=i[2],x=i[5],v=i[8],b=s[0],y=s[3],_=s[6],T=s[1],C=s[4],S=s[7],L=s[2],E=s[5],A=s[8];return o[0]=c*b+l*T+a*L,o[3]=c*y+l*C+a*E,o[6]=c*_+l*S+a*A,o[1]=f*b+d*T+g*L,o[4]=f*y+d*C+g*E,o[7]=f*_+d*S+g*A,o[2]=p*b+x*T+v*L,o[5]=p*y+x*C+v*E,o[8]=p*_+x*S+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8];return e*c*d-e*l*f-i*o*d+i*l*a+s*o*f-s*c*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=d*c-l*f,p=l*a-d*o,x=f*o-c*a,v=e*g+i*p+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return t[0]=g*b,t[1]=(s*f-d*i)*b,t[2]=(l*i-s*c)*b,t[3]=p*b,t[4]=(d*e-s*a)*b,t[5]=(s*o-l*e)*b,t[6]=x*b,t[7]=(i*a-f*e)*b,t[8]=(c*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,c,l){let a=Math.cos(o),f=Math.sin(o);return this.set(i*a,i*f,-i*(a*c+f*l)+c+t,-s*f,s*a,-s*(-f*c+a*l)+l+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new fe,Xf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we=z0();il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=vo("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Pi(o[c]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,l=s.length;c<l;c++)s[c].isDataTexture?o.push(Qc(s[c].image)):o.push(Qc(s[c]))}else o=Qc(s);i.url=o}return e||(t.images[this.uuid]=i),i}};H0=0,th=new tt,wn=class n extends Qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,o=dn,c=Qi,l=Gn,a=Pn,f=n.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ci(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tl:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tl:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=$h;wn.DEFAULT_ANISOTROPY=1;Ye=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*i+c[11]*s+c[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,a=t.elements,f=a[0],d=a[4],g=a[8],p=a[1],x=a[5],v=a[9],b=a[2],y=a[6],_=a[10];if(Math.abs(d-p)<.01&&Math.abs(g-b)<.01&&Math.abs(v-y)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+b)<.1&&Math.abs(v+y)<.1&&Math.abs(f+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(f+1)/2,S=(x+1)/2,L=(_+1)/2,E=(d+p)/4,A=(g+b)/4,w=(v+y)/4;return C>S&&C>L?C<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(C),s=E/i,o=A/i):S>L?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=E/s,o=w/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=A/o,s=w/o),this.set(i,s,o,e),this}let T=Math.sqrt((y-v)*(y-v)+(g-b)*(g-b)+(p-d)*(p-d));return Math.abs(T)<.001&&(T=1),this.x=(y-v)/T,this.y=(g-b)/T,this.z=(p-d)/T,this.w=Math.acos((f+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends Qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},o=new wn(s),c=i.count;for(let l=0;l<c;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bo=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},rl=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ne=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,o,c,l,a,f,d,g,p,x,v,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f,d,g,p,x,v,b,y)}set(t,e,i,s,o,c,l,a,f,d,g,p,x,v,b,y){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=o,_[5]=c,_[9]=l,_[13]=a,_[2]=f,_[6]=d,_[10]=g,_[14]=p,_[3]=x,_[7]=v,_[11]=b,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),o=1/Bs.setFromMatrixColumn(t,1).length(),c=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,c=Math.cos(i),l=Math.sin(i),a=Math.cos(s),f=Math.sin(s),d=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let p=c*d,x=c*g,v=l*d,b=l*g;e[0]=a*d,e[4]=-a*g,e[8]=f,e[1]=x+v*f,e[5]=p-b*f,e[9]=-l*a,e[2]=b-p*f,e[6]=v+x*f,e[10]=c*a}else if(t.order==="YXZ"){let p=a*d,x=a*g,v=f*d,b=f*g;e[0]=p+b*l,e[4]=v*l-x,e[8]=c*f,e[1]=c*g,e[5]=c*d,e[9]=-l,e[2]=x*l-v,e[6]=b+p*l,e[10]=c*a}else if(t.order==="ZXY"){let p=a*d,x=a*g,v=f*d,b=f*g;e[0]=p-b*l,e[4]=-c*g,e[8]=v+x*l,e[1]=x+v*l,e[5]=c*d,e[9]=b-p*l,e[2]=-c*f,e[6]=l,e[10]=c*a}else if(t.order==="ZYX"){let p=c*d,x=c*g,v=l*d,b=l*g;e[0]=a*d,e[4]=v*f-x,e[8]=p*f+b,e[1]=a*g,e[5]=b*f+p,e[9]=x*f-v,e[2]=-f,e[6]=l*a,e[10]=c*a}else if(t.order==="YZX"){let p=c*a,x=c*f,v=l*a,b=l*f;e[0]=a*d,e[4]=b-p*g,e[8]=v*g+x,e[1]=g,e[5]=c*d,e[9]=-l*d,e[2]=-f*d,e[6]=x*g+v,e[10]=p-b*g}else if(t.order==="XZY"){let p=c*a,x=c*f,v=l*a,b=l*f;e[0]=a*d,e[4]=-g,e[8]=f*d,e[1]=p*g+b,e[5]=c*d,e[9]=x*g-v,e[2]=v*g-x,e[6]=l*d,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,X0)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(i,Ln),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(i,Ln)),Fi.normalize(),ma.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=ma.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=ma.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=ma.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[4],a=i[8],f=i[12],d=i[1],g=i[5],p=i[9],x=i[13],v=i[2],b=i[6],y=i[10],_=i[14],T=i[3],C=i[7],S=i[11],L=i[15],E=s[0],A=s[4],w=s[8],D=s[12],U=s[1],N=s[5],k=s[9],V=s[13],B=s[2],X=s[6],q=s[10],z=s[14],K=s[3],j=s[7],lt=s[11],J=s[15];return o[0]=c*E+l*U+a*B+f*K,o[4]=c*A+l*N+a*X+f*j,o[8]=c*w+l*k+a*q+f*lt,o[12]=c*D+l*V+a*z+f*J,o[1]=d*E+g*U+p*B+x*K,o[5]=d*A+g*N+p*X+x*j,o[9]=d*w+g*k+p*q+x*lt,o[13]=d*D+g*V+p*z+x*J,o[2]=v*E+b*U+y*B+_*K,o[6]=v*A+b*N+y*X+_*j,o[10]=v*w+b*k+y*q+_*lt,o[14]=v*D+b*V+y*z+_*J,o[3]=T*E+C*U+S*B+L*K,o[7]=T*A+C*N+S*X+L*j,o[11]=T*w+C*k+S*q+L*lt,o[15]=T*D+C*V+S*z+L*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],c=t[1],l=t[5],a=t[9],f=t[13],d=t[2],g=t[6],p=t[10],x=t[14],v=t[3],b=t[7],y=t[11],_=t[15],T=a*x-f*p,C=l*x-f*g,S=l*p-a*g,L=c*x-f*d,E=c*p-a*d,A=c*g-l*d;return e*(b*T-y*C+_*S)-i*(v*T-y*L+_*E)+s*(v*C-b*L+_*A)-o*(v*S-b*E+y*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],a=t[2],f=t[6],d=t[10];return e*(c*d-l*f)-i*(o*d-l*a)+s*(o*f-c*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=t[9],p=t[10],x=t[11],v=t[12],b=t[13],y=t[14],_=t[15],T=e*l-i*c,C=e*a-s*c,S=e*f-o*c,L=i*a-s*l,E=i*f-o*l,A=s*f-o*a,w=d*b-g*v,D=d*y-p*v,U=d*_-x*v,N=g*y-p*b,k=g*_-x*b,V=p*_-x*y,B=T*V-C*k+S*N+L*U-E*D+A*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/B;return t[0]=(l*V-a*k+f*N)*X,t[1]=(s*k-i*V-o*N)*X,t[2]=(b*A-y*E+_*L)*X,t[3]=(p*E-g*A-x*L)*X,t[4]=(a*U-c*V-f*D)*X,t[5]=(e*V-s*U+o*D)*X,t[6]=(y*S-v*A-_*C)*X,t[7]=(d*A-p*S+x*C)*X,t[8]=(c*k-l*U+f*w)*X,t[9]=(i*U-e*k-o*w)*X,t[10]=(v*E-b*S+_*T)*X,t[11]=(g*S-d*E-x*T)*X,t[12]=(l*D-c*N-a*w)*X,t[13]=(e*N-i*D+s*w)*X,t[14]=(b*C-v*L-y*T)*X,t[15]=(d*L-g*C+p*T)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,c=t.x,l=t.y,a=t.z,f=o*c,d=o*l;return this.set(f*c+i,f*l-s*a,f*a+s*l,0,f*l+s*a,d*l+i,d*a-s*c,0,f*a-s*l,d*a+s*c,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,c){return this.set(1,i,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,c=e._y,l=e._z,a=e._w,f=o+o,d=c+c,g=l+l,p=o*f,x=o*d,v=o*g,b=c*d,y=c*g,_=l*g,T=a*f,C=a*d,S=a*g,L=i.x,E=i.y,A=i.z;return s[0]=(1-(b+_))*L,s[1]=(x+S)*L,s[2]=(v-C)*L,s[3]=0,s[4]=(x-S)*E,s[5]=(1-(p+_))*E,s[6]=(y+T)*E,s[7]=0,s[8]=(v+C)*A,s[9]=(y-T)*A,s[10]=(1-(p+b))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let c=Bs.set(s[0],s[1],s[2]).length(),l=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();o<0&&(c=-c),qn.copy(this);let f=1/c,d=1/l,g=1/a;return qn.elements[0]*=f,qn.elements[1]*=f,qn.elements[2]*=f,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=g,qn.elements[9]*=g,qn.elements[10]*=g,e.setFromRotationMatrix(qn),i.x=c,i.y=l,i.z=a,this}makePerspective(t,e,i,s,o,c,l=Kn,a=!1){let f=this.elements,d=2*o/(e-t),g=2*o/(i-s),p=(e+t)/(e-t),x=(i+s)/(i-s),v,b;if(a)v=o/(c-o),b=c*o/(c-o);else if(l===Kn)v=-(c+o)/(c-o),b=-2*c*o/(c-o);else if(l===ir)v=-c/(c-o),b=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=v,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,c,l=Kn,a=!1){let f=this.elements,d=2/(e-t),g=2/(i-s),p=-(e+t)/(e-t),x=-(i+s)/(i-s),v,b;if(a)v=1/(c-o),b=c/(c-o);else if(l===Kn)v=-2/(c-o),b=-(c+o)/(c-o);else if(l===ir)v=-1/(c-o),b=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=v,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new tt,qn=new Ne,G0=new tt(0,0,0),X0=new tt(1,1,1),Fi=new tt,ma=new tt,Ln=new tt,Yf=new Ne,$f=new On,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],c=s[4],l=s[8],a=s[1],f=s[5],d=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-_e(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W0=0,qf=new tt,ks=new On,Si=new Ne,ga=new tt,ro=new tt,Y0=new tt,$0=new On,Zf=new tt(1,0,0),Jf=new tt(0,1,0),jf=new tt(0,0,1),Kf={type:"added"},q0={type:"removed"},zs={type:"childadded",child:null},eh={type:"childremoved",child:null},nn=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new Ii,i=new On,s=new tt(1,1,1);function o(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new fe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Zf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ga.copy(t):ga.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ro,ga,this.up):Si.lookAt(ga,ro,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Si),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),zs.child=t,this.dispatchEvent(zs),zs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let c=0,l=o.length;c<l;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let f=0,d=a.length;f<d;f++){let g=a[f];o(t.shapes,g)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,f=this.material.length;a<f;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){let l=c(t.geometries),a=c(t.materials),f=c(t.textures),d=c(t.images),g=c(t.shapes),p=c(t.skeletons),x=c(t.animations),v=c(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=s,i;function c(l){let a=[];for(let f in l){let d=l[f];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new tt(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Hn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,c=null,l=this._targetRay,a=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,i),_=this._getHandJoint(f,b);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let d=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],p=d.position.distanceTo(g.position),x=.02,v=.005;f.inputState.pinching&&p>x+v?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=x-v&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},xa={h:0,s:0,l:0};re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=iu(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,c=2*i-o;this.r=nh(c,o,t+1/3),this.g=nh(c,o,t),this.b=nh(c,o,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(o){o!==void 0&&parseFloat(o)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],l=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=sp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return we.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,o=gn.b,c=Math.max(i,s,o),l=Math.min(i,s,o),a,f,d=(l+c)/2;if(l===c)a=0,f=0;else{let g=c-l;switch(f=d<=.5?g/(c+l):g/(2-c-l),c){case i:a=(s-o)/g+(s<o?6:0);break;case s:a=(o-i)/g+2;break;case o:a=(i-s)/g+4;break}a/=6}return t.h=a,t.s=f,t.l=d,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Sn){we.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(xa);let i=mo(Ui.h,xa.h,e),s=mo(Ui.s,xa.s,e),o=mo(Ui.l,xa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new re;re.NAMES=sp;Mo=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new tt,wi=new tt,ih=new tt,Ei=new tt,Vs=new tt,Hs=new tt,Qf=new tt,sh=new tt,rh=new tt,oh=new tt,ah=new Ye,lh=new Ye,ch=new Ye,di=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Zn.subVectors(s,e),wi.subVectors(i,e),ih.subVectors(t,e);let c=Zn.dot(Zn),l=Zn.dot(wi),a=Zn.dot(ih),f=wi.dot(wi),d=wi.dot(ih),g=c*f-l*l;if(g===0)return o.set(0,0,0),null;let p=1/g,x=(f*a-l*d)*p,v=(c*d-l*a)*p;return o.set(1-x-v,v,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,o,c,l,a){return this.getBarycoord(t,e,i,s,Ei)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,Ei.x),a.addScaledVector(c,Ei.y),a.addScaledVector(l,Ei.z),a)}static getInterpolatedAttribute(t,e,i,s,o,c){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(ah,o.x),c.addScaledVector(lh,o.y),c.addScaledVector(ch,o.z),c}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),wi.subVectors(t,e),Zn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,c,l;Vs.subVectors(s,i),Hs.subVectors(o,i),sh.subVectors(t,i);let a=Vs.dot(sh),f=Hs.dot(sh);if(a<=0&&f<=0)return e.copy(i);rh.subVectors(t,s);let d=Vs.dot(rh),g=Hs.dot(rh);if(d>=0&&g<=d)return e.copy(s);let p=a*g-d*f;if(p<=0&&a>=0&&d<=0)return c=a/(a-d),e.copy(i).addScaledVector(Vs,c);oh.subVectors(t,o);let x=Vs.dot(oh),v=Hs.dot(oh);if(v>=0&&x<=v)return e.copy(o);let b=x*f-a*v;if(b<=0&&f>=0&&v<=0)return l=f/(f-v),e.copy(i).addScaledVector(Hs,l);let y=d*v-x*g;if(y<=0&&g-d>=0&&x-v>=0)return Qf.subVectors(o,s),l=(g-d)/(g-d+(x-v)),e.copy(s).addScaledVector(Qf,l);let _=1/(y+b+p);return c=b*_,l=p*_,e.copy(i).addScaledVector(Vs,c).addScaledVector(Hs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,l=o.count;c<l;c++)t.isMesh===!0?t.getVertexPosition(c,Jn):Jn.fromBufferAttribute(o,c),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ya.copy(i.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),va.subVectors(this.max,oo),Gs.subVectors(t.a,oo),Xs.subVectors(t.b,oo),Ws.subVectors(t.c,oo),Bi.subVectors(Xs,Gs),ki.subVectors(Ws,Xs),fs.subVectors(Gs,Ws);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-fs.z,fs.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,fs.z,0,-fs.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-fs.y,fs.x,0];return!hh(e,Gs,Xs,Ws,va)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,Gs,Xs,Ws,va))?!1:(_a.crossVectors(Bi,ki),e=[_a.x,_a.y,_a.z],hh(e,Gs,Xs,Ws,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Jn=new tt,ya=new Vi,Gs=new tt,Xs=new tt,Ws=new tt,Bi=new tt,ki=new tt,fs=new tt,oo=new tt,va=new tt,_a=new tt,ds=new tt;tn=new tt,ba=new Jt,J0=0,ke=class extends Qn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},So=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}},wo=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ze=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},j0=new Vi,ao=new tt,uh=new tt,xs=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):j0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(uh)),this.expandByPoint(ao.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K0=0,Vn=new Ne,fh=new nn,Ys=new tt,Nn=new Vi,lo=new Vi,ln=new tt,Xe=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?wo:So)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new fe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let c=t[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let o=0,c=e.length;o<c;o++){let l=e[o];lo.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Nn.min,lo.min),Nn.expandByPoint(ln),ln.addVectors(Nn.max,lo.max),Nn.expandByPoint(ln)):(Nn.expandByPoint(lo.min),Nn.expandByPoint(lo.max))}Nn.getCenter(i);let s=0;for(let o=0,c=t.count;o<c;o++)ln.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let o=0,c=e.length;o<c;o++){let l=e[o],a=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)ln.fromBufferAttribute(l,f),a&&(Ys.fromBufferAttribute(t,f),ln.add(Ys)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));let l=[],a=[];for(let w=0;w<i.count;w++)l[w]=new tt,a[w]=new tt;let f=new tt,d=new tt,g=new tt,p=new Jt,x=new Jt,v=new Jt,b=new tt,y=new tt;function _(w,D,U){f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),g.fromBufferAttribute(i,U),p.fromBufferAttribute(o,w),x.fromBufferAttribute(o,D),v.fromBufferAttribute(o,U),d.sub(f),g.sub(f),x.sub(p),v.sub(p);let N=1/(x.x*v.y-v.x*x.y);isFinite(N)&&(b.copy(d).multiplyScalar(v.y).addScaledVector(g,-x.y).multiplyScalar(N),y.copy(g).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(N),l[w].add(b),l[D].add(b),l[U].add(b),a[w].add(y),a[D].add(y),a[U].add(y))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let w=0,D=T.length;w<D;++w){let U=T[w],N=U.start,k=U.count;for(let V=N,B=N+k;V<B;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let C=new tt,S=new tt,L=new tt,E=new tt;function A(w){L.fromBufferAttribute(s,w),E.copy(L);let D=l[w];C.copy(D),C.sub(L.multiplyScalar(L.dot(D))).normalize(),S.crossVectors(E,D);let N=S.dot(a[w])<0?-1:1;c.setXYZW(w,C.x,C.y,C.z,N)}for(let w=0,D=T.length;w<D;++w){let U=T[w],N=U.start,k=U.count;for(let V=N,B=N+k;V<B;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new tt,o=new tt,c=new tt,l=new tt,a=new tt,f=new tt,d=new tt,g=new tt;if(t)for(let p=0,x=t.count;p<x;p+=3){let v=t.getX(p+0),b=t.getX(p+1),y=t.getX(p+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,b),c.fromBufferAttribute(e,y),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),l.fromBufferAttribute(i,v),a.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),l.add(d),a.add(d),f.add(d),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(b,a.x,a.y,a.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(l,a){let f=l.array,d=l.itemSize,g=l.normalized,p=new f.constructor(a.length*d),x=0,v=0;for(let b=0,y=a.length;b<y;b++){l.isInterleavedBufferAttribute?x=a[b]*l.data.stride+l.offset:x=a[b]*d;for(let _=0;_<d;_++)p[v++]=f[x++]}return new ke(p,d,g)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],f=t(a,i);e.setAttribute(l,f)}let o=this.morphAttributes;for(let l in o){let a=[],f=o[l];for(let d=0,g=f.length;d<g;d++){let p=f[d],x=t(p,i);a.push(x)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,a=c.length;l<a;l++){let f=c[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let f in a)a[f]!==void 0&&(t[f]=a[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let f=i[a];t.data.attributes[a]=f.toJSON(t.data)}let s={},o=!1;for(let a in this.morphAttributes){let f=this.morphAttributes[a],d=[];for(let g=0,p=f.length;g<p;g++){let x=f[g];d.push(x.toJSON(t.data))}d.length>0&&(s[a]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],g=o[f];for(let p=0,x=g.length;p<x;p++)d.push(g[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,d=c.length;f<d;f++){let g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Mn=new tt,Eo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){_o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dh=new tt,Q0=new tt,tg=new fe,Dn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dh.subVectors(i,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(s,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tg.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eg=0,gi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=xr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Bh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let c=[];for(let l in o){let a=o[l];delete a.metadata,c.push(a)}return c}if(e){let o=s(t.textures),c=s(t.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},co=new tt,qs=new tt,Zs=new tt,Js=new Jt,ho=new Jt,rp=new Ne,Ma=new tt,uo=new tt,Sa=new tt,td=new Jt,ph=new Jt,ed=new Jt,To=class extends nn{constructor(t=new cr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new Eo(i,3,0,!1)),$s.setAttribute("uv",new Eo(i,2,3,!1))}this.geometry=$s,this.material=t,this.center=new Jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),rp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Zs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let c=this.center;wa(Ma.set(-.5,-.5,0),Zs,c,qs,s,o),wa(uo.set(.5,-.5,0),Zs,c,qs,s,o),wa(Sa.set(.5,.5,0),Zs,c,qs,s,o),td.set(0,0),ph.set(1,0),ed.set(1,1);let l=t.ray.intersectTriangle(Ma,uo,Sa,!1,co);if(l===null&&(wa(uo.set(-.5,.5,0),Zs,c,qs,s,o),ph.set(0,1),l=t.ray.intersectTriangle(Ma,Sa,uo,!1,co),l===null))return;let a=t.ray.origin.distanceTo(co);a<t.near||a>t.far||e.push({distance:a,point:co.clone(),uv:di.getInterpolation(co,Ma,uo,Sa,td,ph,ed,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ai=new tt,mh=new tt,Ea=new tt,Ta=new tt,Hi=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mh.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(mh);let o=t.distanceTo(e)*.5,c=-this.direction.dot(Ea),l=Ta.dot(this.direction),a=-Ta.dot(Ea),f=Ta.lengthSq(),d=Math.abs(1-c*c),g,p,x,v;if(d>0)if(g=c*a-l,p=c*l-a,v=o*d,g>=0)if(p>=-v)if(p<=v){let b=1/d;g*=b,p*=b,x=g*(g+c*p+2*l)+p*(c*g+p+2*a)+f}else p=o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p=-o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p<=-v?(g=Math.max(0,-(-c*o+l)),p=g>0?-o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f):p<=v?(g=0,p=Math.min(Math.max(-o,-a),o),x=p*(p+2*a)+f):(g=Math.max(0,-(c*o+l)),p=g>0?o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f);else p=c>0?-o:o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(mh).addScaledVector(Ea,p),x}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,o=t.radius*t.radius;if(s>o)return null;let c=Math.sqrt(o-s),l=i-c,a=i+c;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,c,l,a,f=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(o=(t.min.y-p.y)*d,c=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,c=(t.min.y-p.y)*d),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),g>=0?(l=(t.min.z-p.z)*g,a=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,a=(t.min.z-p.z)*g),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,o){let c=this.origin,l=this.direction,a=l.x,f=l.y,d=l.z,g=t.x-c.x,p=t.y-c.y,x=t.z-c.z,v=e.x-c.x,b=e.y-c.y,y=e.z-c.z,_=i.x-c.x,T=i.y-c.y,C=i.z-c.z,S=Math.abs(a),L=Math.abs(f),E=Math.abs(d),A,w,D,U,N,k,V,B,X,q,z,K;if(S>=L&&S>=E?(D=a,k=g,X=v,K=_,a>=0?(A=f,w=d,U=p,N=x,V=b,B=y,q=T,z=C):(A=d,w=f,U=x,N=p,V=y,B=b,q=C,z=T)):L>=E?(D=f,k=p,X=b,K=T,f>=0?(A=d,w=a,U=x,N=g,V=y,B=v,q=C,z=_):(A=a,w=d,U=g,N=x,V=v,B=y,q=_,z=C)):(D=d,k=x,X=y,K=C,d>=0?(A=a,w=f,U=g,N=p,V=v,B=b,q=_,z=T):(A=f,w=a,U=p,N=g,V=b,B=v,q=T,z=_)),D===0)return null;let j=A/D,lt=w/D,J=1/D,Mt=U-j*k,pt=N-lt*k,zt=V-j*X,Ht=B-lt*X,Qt=q-j*K,ut=z-lt*K,gt=Qt*Ht-ut*zt,Ut=Mt*ut-pt*Qt,te=zt*pt-Ht*Mt;if(s){if(gt<0||Ut<0||te<0)return null}else if((gt<0||Ut<0||te<0)&&(gt>0||Ut>0||te>0))return null;let Ot=gt+Ut+te;if(Ot===0)return null;let ce=J*(gt*k+Ut*X+te*K);return(Ot>0?ce<0:ce>0)?null:this.at(ce/Ot,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new Ne,ps=new Hi,Aa=new xs,id=new tt,Ca=new tt,Pa=new tt,Ia=new tt,gh=new tt,Ra=new tt,sd=new tt,La=new tt,Te=class extends nn{constructor(t=new Xe,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ra.set(0,0,0);for(let a=0,f=o.length;a<f;a++){let d=l[a],g=o[a];d!==0&&(gh.fromBufferAttribute(g,t),c?Ra.addScaledVector(gh,d):Ra.addScaledVector(gh.sub(e),d))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(o),ps.copy(t.ray).recast(t.near),!(Aa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Aa,id)===null||ps.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(o).invert(),ps.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,i){let s,o=this.geometry,c=this.material,l=o.index,a=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,g=o.attributes.normal,p=o.groups,x=o.drawRange;if(l!==null)if(Array.isArray(c))for(let v=0,b=p.length;v<b;v++){let y=p[v],_=c[y.materialIndex],T=Math.max(y.start,x.start),C=Math.min(l.count,Math.min(y.start+y.count,x.start+x.count));for(let S=T,L=C;S<L;S+=3){let E=l.getX(S),A=l.getX(S+1),w=l.getX(S+2);s=Na(this,_,t,i,f,d,g,E,A,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),b=Math.min(l.count,x.start+x.count);for(let y=v,_=b;y<_;y+=3){let T=l.getX(y),C=l.getX(y+1),S=l.getX(y+2);s=Na(this,c,t,i,f,d,g,T,C,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(c))for(let v=0,b=p.length;v<b;v++){let y=p[v],_=c[y.materialIndex],T=Math.max(y.start,x.start),C=Math.min(a.count,Math.min(y.start+y.count,x.start+x.count));for(let S=T,L=C;S<L;S+=3){let E=S,A=S+1,w=S+2;s=Na(this,_,t,i,f,d,g,E,A,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),b=Math.min(a.count,x.start+x.count);for(let y=v,_=b;y<_;y+=3){let T=y,C=y+1,S=y+2;s=Na(this,c,t,i,f,d,g,T,C,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};al=class extends wn{constructor(t=null,e=1,i=1,s,o,c,l,a,f=cn,d=cn,g,p){super(null,c,l,a,f,d,s,o,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ms=new xs,ig=new Jt(.5,.5),Da=new tt,hr=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,o=new Dn,c=new Dn){this.planes=[t,e,i,s,o,c]}set(t,e,i,s,o,c){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(c),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,o=t.elements,c=o[0],l=o[1],a=o[2],f=o[3],d=o[4],g=o[5],p=o[6],x=o[7],v=o[8],b=o[9],y=o[10],_=o[11],T=o[12],C=o[13],S=o[14],L=o[15];if(s[0].setComponents(f-c,x-d,_-v,L-T).normalize(),s[1].setComponents(f+c,x+d,_+v,L+T).normalize(),s[2].setComponents(f+l,x+g,_+b,L+C).normalize(),s[3].setComponents(f-l,x-g,_-b,L-C).normalize(),i)s[4].setComponents(a,p,y,S).normalize(),s[5].setComponents(f-a,x-p,_-y,L-S).normalize();else if(s[4].setComponents(f-a,x-p,_-y,L-S).normalize(),e===Kn)s[5].setComponents(f+a,x+p,_+y,L+S).normalize();else if(e===ir)s[5].setComponents(a,p,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=ig.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ti=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new tt,cl=new tt,rd=new Ne,fo=new Hi,Oa=new xs,xh=new tt,od=new tt,ys=class extends nn{constructor(t=new Xe,e=new ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ll.fromBufferAttribute(e,s-1),cl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new ze(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=o,t.ray.intersectsSphere(Oa)===!1)return;rd.copy(s).invert(),fo.copy(t.ray).applyMatrix4(rd);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,c.start),v=Math.min(d.count,c.start+c.count);for(let b=x,y=v-1;b<y;b+=f){let _=d.getX(b),T=d.getX(b+1),C=Fa(this,t,fo,a,_,T,b);C&&e.push(C)}if(this.isLineLoop){let b=d.getX(v-1),y=d.getX(x),_=Fa(this,t,fo,a,b,y,v-1);_&&e.push(_)}}else{let x=Math.max(0,c.start),v=Math.min(p.count,c.start+c.count);for(let b=x,y=v-1;b<y;b+=f){let _=Fa(this,t,fo,a,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=Fa(this,t,fo,a,v-1,x,v-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};ad=new tt,ld=new tt,vs=class extends ys{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ad.fromBufferAttribute(e,s),ld.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ad.distanceTo(ld);t.setAttribute("lineDistance",new ze(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends wn{constructor(t=[],e=Ki,i,s,o,c,l,a,f,d){super(t,e,i,s,o,c,l,a,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Co=class extends wn{constructor(t,e,i,s,o,c,l,a,f){super(t,e,i,s,o,c,l,a,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends wn{constructor(t,e,i=ii,s,o,c,l=cn,a=cn,f,d=mi,g=1){if(d!==mi&&d!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,o,c,l,a,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hl=class extends Gi{constructor(t,e=ii,i=Ki,s,o,c=cn,l=cn,a,f=mi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,o,c,l,a,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class n extends Xe{constructor(t=1,e=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};let l=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let a=[],f=[],d=[],g=[],p=0,x=0;v("z","y","x",-1,-1,i,e,t,c,o,0),v("z","y","x",1,-1,i,e,-t,c,o,1),v("x","z","y",1,1,t,i,e,s,c,2),v("x","z","y",1,-1,t,i,-e,s,c,3),v("x","y","z",1,-1,t,e,i,s,o,4),v("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(g,2));function v(b,y,_,T,C,S,L,E,A,w,D){let U=S/A,N=L/w,k=S/2,V=L/2,B=E/2,X=A+1,q=w+1,z=0,K=0,j=new tt;for(let lt=0;lt<q;lt++){let J=lt*N-V;for(let Mt=0;Mt<X;Mt++){let pt=Mt*U-k;j[b]=pt*T,j[y]=J*C,j[_]=B,f.push(j.x,j.y,j.z),j[b]=0,j[y]=0,j[_]=E>0?1:-1,d.push(j.x,j.y,j.z),g.push(Mt/A),g.push(1-lt/w),z+=1}}for(let lt=0;lt<w;lt++)for(let J=0;J<A;J++){let Mt=p+J+X*lt,pt=p+J+X*(lt+1),zt=p+(J+1)+X*(lt+1),Ht=p+(J+1)+X*lt;a.push(Mt,pt,Ht),a.push(pt,zt,Ht),K+=6}l.addGroup(x,K,D),x+=K,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ei=class n extends Xe{constructor(t=1,e=1,i=1,s=32,o=1,c=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:l,thetaLength:a};let f=this;s=Math.floor(s),o=Math.floor(o);let d=[],g=[],p=[],x=[],v=0,b=[],y=i/2,_=0;T(),c===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(x,2));function T(){let S=new tt,L=new tt,E=0,A=(e-t)/i;for(let w=0;w<=o;w++){let D=[],U=w/o,N=U*(e-t)+t;for(let k=0;k<=s;k++){let V=k/s,B=V*a+l,X=Math.sin(B),q=Math.cos(B);L.x=N*X,L.y=-U*i+y,L.z=N*q,g.push(L.x,L.y,L.z),S.set(X,A,q).normalize(),p.push(S.x,S.y,S.z),x.push(V,1-U),D.push(v++)}b.push(D)}for(let w=0;w<s;w++)for(let D=0;D<o;D++){let U=b[D][w],N=b[D+1][w],k=b[D+1][w+1],V=b[D][w+1];(t>0||D!==0)&&(d.push(U,N,V),E+=3),(e>0||D!==o-1)&&(d.push(N,k,V),E+=3)}f.addGroup(_,E,0),_+=E}function C(S){let L=v,E=new Jt,A=new tt,w=0,D=S===!0?t:e,U=S===!0?1:-1;for(let k=1;k<=s;k++)g.push(0,y*U,0),p.push(0,U,0),x.push(.5,.5),v++;let N=v;for(let k=0;k<=s;k++){let B=k/s*a+l,X=Math.cos(B),q=Math.sin(B);A.x=D*q,A.y=y*U,A.z=D*X,g.push(A.x,A.y,A.z),p.push(0,U,0),E.x=X*.5+.5,E.y=q*.5*U+.5,x.push(E.x,E.y),v++}for(let k=0;k<s;k++){let V=L+k,B=N+k;S===!0?d.push(B,B+1,V):d.push(B+1,B,V),w+=3}f.addGroup(_,w,S===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_s=class n extends ei{constructor(t=1,e=1,i=32,s=1,o=!1,c=0,l=Math.PI*2){super(0,t,e,i,s,o,c,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ua=new tt,Ba=new tt,yh=new tt,ka=new di,ur=class extends Xe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),o=Math.cos(tr*e),c=t.getIndex(),l=t.getAttribute("position"),a=c?c.count:l.count,f=[0,0,0],d=["a","b","c"],g=new Array(3),p={},x=[];for(let v=0;v<a;v+=3){c?(f[0]=c.getX(v),f[1]=c.getX(v+1),f[2]=c.getX(v+2)):(f[0]=v,f[1]=v+1,f[2]=v+2);let{a:b,b:y,c:_}=ka;if(b.fromBufferAttribute(l,f[0]),y.fromBufferAttribute(l,f[1]),_.fromBufferAttribute(l,f[2]),ka.getNormal(yh),g[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,g[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,g[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let T=0;T<3;T++){let C=(T+1)%3,S=g[T],L=g[C],E=ka[d[T]],A=ka[d[C]],w=`${S}_${L}`,D=`${L}_${S}`;D in p&&p[D]?(yh.dot(p[D].normal)<=o&&(x.push(E.x,E.y,E.z),x.push(A.x,A.y,A.z)),p[D]=null):w in p||(p[w]={index0:f[T],index1:f[C],normal:yh.clone()})}}for(let v in p)if(p[v]){let{index0:b,index1:y}=p[v];Ua.fromBufferAttribute(l,b),Ba.fromBufferAttribute(l,y),x.push(Ua.x,Ua.y,Ua.z),x.push(Ba.x,Ba.y,Ba.z)}this.setAttribute("position",new ze(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Ch=class{static triangulate(t,e,i=2){return sg(t,e,i)}},No=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];hd(t),ud(i,t);let c=t.length;e.forEach(hd);for(let a=0;a<e.length;a++)s.push(c),c+=e[a].length,ud(i,e[a]);let l=Ch.triangulate(i,s);for(let a=0;a<l.length;a+=3)o.push(l.slice(a,a+3));return o}};Do=class n extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,c=e/2,l=Math.floor(i),a=Math.floor(s),f=l+1,d=a+1,g=t/l,p=e/a,x=[],v=[],b=[],y=[];for(let _=0;_<d;_++){let T=_*p-c;for(let C=0;C<f;C++){let S=C*g-o;v.push(S,-T,0),b.push(0,0,1),y.push(C/l),y.push(1-_/a)}}for(let _=0;_<a;_++)for(let T=0;T<l;T++){let C=T+f*_,S=T+f*(_+1),L=T+1+f*(_+1),E=T+1+f*_;x.push(C,S,E),x.push(S,L,E)}this.setIndex(x),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Oo=class n extends Xe{constructor(t=.5,e=1,i=32,s=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],f=[],d=[],g=t,p=(e-t)/s,x=new tt,v=new Jt;for(let b=0;b<=s;b++){for(let y=0;y<=i;y++){let _=o+y/i*c;x.x=g*Math.cos(_),x.y=g*Math.sin(_),a.push(x.x,x.y,x.z),f.push(0,0,1),v.x=(x.x/e+1)/2,v.y=(x.y/e+1)/2,d.push(v.x,v.y)}g+=p}for(let b=0;b<s;b++){let y=b*(i+1);for(let _=0;_<i;_++){let T=_+y,C=T,S=T+i+1,L=T+i+2,E=T+1;l.push(C,S,E),l.push(S,L,E)}}this.setIndex(l),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wi=class n extends Xe{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,c=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(c+l,Math.PI),f=0,d=[],g=new tt,p=new tt,x=[],v=[],b=[],y=[];for(let _=0;_<=i;_++){let T=[],C=_/i,S=c+C*l,L=t*Math.cos(S),E=Math.sqrt(t*t-L*L),A=0;_===0&&c===0?A=.5/e:_===i&&a===Math.PI&&(A=-.5/e);for(let w=0;w<=e;w++){let D=w/e,U=s+D*o;g.x=-E*Math.cos(U),g.y=L,g.z=E*Math.sin(U),v.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),y.push(D+A,1-C),T.push(f++)}d.push(T)}for(let _=0;_<i;_++)for(let T=0;T<e;T++){let C=d[_][T+1],S=d[_][T],L=d[_+1][T],E=d[_+1][T+1];(_!==0||c>0)&&x.push(C,S,E),(_!==i-1||a<Math.PI)&&x.push(S,L,E)}this.setIndex(x),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};hp={clone:Es,merge:vn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Fo=class extends ti{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Yi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let c;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=s,s=e[++i],t<s)break t}c=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(i=2,o=l);for(let a=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=o,o=e[--i-1],t>=o)break t}c=i,i=0;break e}break n}for(;i<c;){let l=i+c>>>1;t<e[l]?c=l:i=l+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=i[o+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,c=t+1,l=s[o],a=s[c];if(l===void 0)switch(this.getSettings_().endingStart){case wh:o=t,l=2*e-i;break;case Eh:o=s.length-2,l=e+s[o]-s[o+1];break;default:o=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case wh:c=t,a=2*i-e;break;case Eh:c=1,a=i+s[1]-s[0];break;default:c=t-1,a=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(a-i),this._offsetPrev=o*d,this._offsetNext=c*d}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,v=(i-e)/(s-e),b=v*v,y=b*v,_=-p*y+2*p*b-p*v,T=(1+p)*y+(-1.5-2*p)*b+(-.5+p)*v+1,C=(-1-x)*y+(1.5+x)*b+.5*v,S=x*y-x*b;for(let L=0;L!==l;++L)o[L]=_*c[d+L]+T*c[f+L]+C*c[a+L]+S*c[g+L];return o}},ml=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=(i-e)/(s-e),g=1-d;for(let p=0;p!==l;++p)o[p]=c[f+p]*g+c[a+p]*d;return o}},gl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends Yi{interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this.inTangents,g=this.outTangents;if(!d||!g){let v=(i-e)/(s-e),b=1-v;for(let y=0;y!==l;++y)o[y]=c[f+y]*b+c[a+y]*v;return o}let p=l*2,x=t-1;for(let v=0;v!==l;++v){let b=c[f+v],y=c[a+v],_=x*p+v*2,T=g[_],C=g[_+1],S=t*p+v*2,L=d[S],E=d[S+1],A=Eg(i,e,T,L,s);o[v]=up(A,b,C,E,y)}return o}};Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),vh(t.settings)&&(i.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;vh(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,c=s-1;for(;o!==s&&i[o]<t;)++o;for(;c!==-1&&i[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let l=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*l,c*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let l=0;l!==o;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){ne("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(c!==null&&c>a){ne("KeyframeTrack: Out of order keys.",this,l,a,c),t=!1;break}c=a}if(s!==void 0&&S0(s))for(let l=0,a=s.length;l!==a;++l){let f=s[l];if(isNaN(f)){ne("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,o=t.length-1,c=1;for(let l=1;l<o;++l){let a=!1,f=t[l],d=t[l+1];if(f!==d&&(l!==1||f!==t[0]))if(s)a=!0;else{let g=l*i,p=g-i,x=g+i;for(let v=0;v!==i;++v){let b=e[g+v];if(b!==e[p+v]||b!==e[x+v]){a=!0;break}}}if(a){if(l!==c){t[c]=t[l];let g=l*i,p=c*i;for(let x=0;x!==i;++x)e[p+x]=e[g+x]}++c}}if(o>0){t[c]=t[o];for(let l=o*i,a=c*i,f=0;f!==i;++f)e[a+f]=e[l+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,vh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=nl;$i=class extends Bn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=go;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;yl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="color";vl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="number";_l=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),f=t*l;for(let d=f+l;f!==d;f+=4)On.slerpFlat(o,0,c,f-l,c,f,a);return o}},Uo=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Bn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=go;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;bl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="vector";Ml=class{constructor(t,e,i){let s=this,o=!1,c=0,l=0,a,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,o===!1&&s.onStart!==void 0&&s.onStart(d,c,l),o=!0},this.itemEnd=function(d){c++,s.onProgress!==void 0&&s.onProgress(d,c,l),c===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,g){return f.push(d,g),this},this.removeHandler=function(d){let g=f.indexOf(d);return g!==-1&&f.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=f.length;g<p;g+=2){let x=f[g],v=f[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new Ml,Sl=class{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";Bo=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ko=class extends Bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_h=new Ne,pd=new tt,md=new tt,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_h,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,c=s?s.z/o.x:1,l=s?s.w/o.y:1,a=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(_h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new tt,Ga=new On,fi=new tt,zo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Ga,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ha,Ga,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new tt,gd=new Jt,xd=new Jt,xn=class extends zo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,i,s,o,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let a=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/a,e-=c.offsetY*i/f,s*=c.width/a,i*=c.height/f}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=class extends zo{constructor(t=-1,e=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,c=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,c,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ph=class extends wl{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ks=-90,Qs=1,El=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let o=new xn(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let c=new xn(Ks,Qs,t,e);c.layers=this.layers,this.add(c);let l=new xn(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let a=new xn(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let f=new xn(Ks,Qs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,c,l,a]=e;for(let f of e)this.remove(f);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,c,l,a,f,d]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,p,x),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Tl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ou="\\[\\]\\.:\\/",Tg=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Ag="[^"+ou.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",au),Pg=/(WCOD+)?/.source.replace("WCOD",Ag),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Lg=new RegExp("^"+Cg+Pg+Ig+Rg+"$"),Ng=["material","materials","bones","map"],Ih=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Lg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Ng.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let c=0;c<o.length;c++){let l=o[c];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[s];if(c===void 0){let f=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Ih;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];zS=new Float32Array(1),yd=new Ne,Vo=class{constructor(t,e,i=0,s=1/0){this.ray=new Hi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,i=[]){return Rh(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Rh(t[s],this,i,e);return i.sort(vd),i}};mr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Lh=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}},_d=new tt,Ho=class extends nn{constructor(t=new tt(0,0,1),e=new tt(0,0,0),i=1,s=16776960,o=i*.2,c=o*.2){super(),this.type="ArrowHelper",Xa===void 0&&(Xa=new Xe,Xa.setAttribute("position",new ze([0,0,0,0,1,0],3)),bh=new _s(.5,1,5,1),bh.translate(0,-.5,0)),this.position.copy(e),this.line=new ys(Xa,new ti({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Te(bh,new Fn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,o,c)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{_d.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(_d,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Go=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Dp(){let n=null,t=!1,e=null,i=null;function s(o,c){i=n.requestAnimationFrame(s),e(o,c)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Fg(n){let t=new WeakMap;function e(l,a){let f=l.array,d=l.usage,g=f.byteLength,p=n.createBuffer();n.bindBuffer(a,p),n.bufferData(a,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function i(l,a,f){let d=a.array,g=a.updateRanges;if(n.bindBuffer(f,l),g.length===0)n.bufferSubData(f,0,d);else{g.sort((x,v)=>x.start-v.start);let p=0;for(let x=1;x<g.length;x++){let v=g[p],b=g[x];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++p,g[p]=b)}g.length=p+1;for(let x=0,v=g.length;x<v;x++){let b=g[x];n.bufferSubData(f,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function c(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,a));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,a),f.version=l.version}}return{get:s,remove:o,update:c}}function yv(n,t,e,i,s,o){let c=new re(0),l=s===!0?0:1,a,f,d=null,g=0,p=null;function x(T){let C=T.isScene===!0?T.background:null;if(C&&C.isTexture){let S=T.backgroundBlurriness>0;C=t.get(C,S)}return C}function v(T){let C=!1,S=x(T);S===null?y(c,l):S&&S.isColor&&(y(S,1),C=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(T,C){let S=x(C);S&&(S.isCubeTexture||S.mapping===Wo)?(f===void 0&&(f=new Te(new Xi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Es(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Op),f.material.toneMapped=we.getTransfer(S.colorSpace)!==Re,(d!==S||g!==S.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(a===void 0&&(a=new Te(new Do(2,2),new Un({name:"BackgroundMaterial",uniforms:Es(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=S,a.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,a.material.toneMapped=we.getTransfer(S.colorSpace)!==Re,S.matrixAutoUpdate===!0&&S.updateMatrix(),a.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function y(T,C){T.getRGB(mc,ru(n)),e.buffers.color.setClear(mc.r,mc.g,mc.b,C,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(T,C=1){c.set(T),l=C,y(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,y(c,l)},render:v,addToRenderList:b,dispose:_}}function vv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,c=!1;function l(N,k,V,B,X){let q=!1,z=g(N,B,V,k);o!==z&&(o=z,f(o.object)),q=x(N,B,V,X),q&&v(N,B,V,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(q||c)&&(c=!1,S(N,k,V,B),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function a(){return n.createVertexArray()}function f(N){return n.bindVertexArray(N)}function d(N){return n.deleteVertexArray(N)}function g(N,k,V,B){let X=B.wireframe===!0,q=i[k.id];q===void 0&&(q={},i[k.id]=q);let z=N.isInstancedMesh===!0?N.id:0,K=q[z];K===void 0&&(K={},q[z]=K);let j=K[V.id];j===void 0&&(j={},K[V.id]=j);let lt=j[X];return lt===void 0&&(lt=p(a()),j[X]=lt),lt}function p(N){let k=[],V=[],B=[];for(let X=0;X<e;X++)k[X]=0,V[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:B,object:N,attributes:{},index:null}}function x(N,k,V,B){let X=o.attributes,q=k.attributes,z=0,K=V.getAttributes();for(let j in K)if(K[j].location>=0){let J=X[j],Mt=q[j];if(Mt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor)),J===void 0||J.attribute!==Mt||Mt&&J.data!==Mt.data)return!0;z++}return o.attributesNum!==z||o.index!==B}function v(N,k,V,B){let X={},q=k.attributes,z=0,K=V.getAttributes();for(let j in K)if(K[j].location>=0){let J=q[j];J===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));let Mt={};Mt.attribute=J,J&&J.data&&(Mt.data=J.data),X[j]=Mt,z++}o.attributes=X,o.attributesNum=z,o.index=B}function b(){let N=o.newAttributes;for(let k=0,V=N.length;k<V;k++)N[k]=0}function y(N){_(N,0)}function _(N,k){let V=o.newAttributes,B=o.enabledAttributes,X=o.attributeDivisors;V[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),X[N]!==k&&(n.vertexAttribDivisor(N,k),X[N]=k)}function T(){let N=o.newAttributes,k=o.enabledAttributes;for(let V=0,B=k.length;V<B;V++)k[V]!==N[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function C(N,k,V,B,X,q,z){z===!0?n.vertexAttribIPointer(N,k,V,X,q):n.vertexAttribPointer(N,k,V,B,X,q)}function S(N,k,V,B){b();let X=B.attributes,q=V.getAttributes(),z=k.defaultAttributeValues;for(let K in q){let j=q[K];if(j.location>=0){let lt=X[K];if(lt===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),lt!==void 0){let J=lt.normalized,Mt=lt.itemSize,pt=t.get(lt);if(pt===void 0)continue;let zt=pt.buffer,Ht=pt.type,Qt=pt.bytesPerElement,ut=Ht===n.INT||Ht===n.UNSIGNED_INT||lt.gpuType===Il;if(lt.isInterleavedBufferAttribute){let gt=lt.data,Ut=gt.stride,te=lt.offset;if(gt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<j.locationSize;Ot++)_(j.location+Ot,gt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ot=0;Ot<j.locationSize;Ot++)y(j.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let Ot=0;Ot<j.locationSize;Ot++)C(j.location+Ot,Mt/j.locationSize,Ht,J,Ut*Qt,(te+Mt/j.locationSize*Ot)*Qt,ut)}else{if(lt.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)_(j.location+gt,lt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let gt=0;gt<j.locationSize;gt++)y(j.location+gt);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let gt=0;gt<j.locationSize;gt++)C(j.location+gt,Mt/j.locationSize,Ht,J,Mt*Qt,Mt/j.locationSize*gt*Qt,ut)}}else if(z!==void 0){let J=z[K];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(j.location,J);break;case 3:n.vertexAttrib3fv(j.location,J);break;case 4:n.vertexAttrib4fv(j.location,J);break;default:n.vertexAttrib1fv(j.location,J)}}}}T()}function L(){D();for(let N in i){let k=i[N];for(let V in k){let B=k[V];for(let X in B){let q=B[X];for(let z in q)d(q[z].object),delete q[z];delete B[X]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let V in k){let B=k[V];for(let X in B){let q=B[X];for(let z in q)d(q[z].object),delete q[z];delete B[X]}}delete i[N.id]}function A(N){for(let k in i){let V=i[k];for(let B in V){let X=V[B];if(X[N.id]===void 0)continue;let q=X[N.id];for(let z in q)d(q[z].object),delete q[z];delete X[N.id]}}}function w(N){for(let k in i){let V=i[k],B=N.isInstancedMesh===!0?N.id:0,X=V[B];if(X!==void 0){for(let q in X){let z=X[q];for(let K in z)d(z[K].object),delete z[K];delete X[q]}delete V[B],Object.keys(V).length===0&&delete i[k]}}}function D(){U(),c=!0,o!==s&&(o=s,f(o.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:y,disableUnusedAttributes:T}}function _v(n,t,e){let i;function s(a){i=a}function o(a,f){n.drawArrays(i,a,f),e.update(f,i,1)}function c(a,f,d){d!==0&&(n.drawArraysInstanced(i,a,f,d),e.update(f,i,d))}function l(a,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function bv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(A){return!(A!==Gn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let w=A===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pn&&A!==si&&!w&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=a(f);d!==f&&(ee("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let g=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:c,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:S,maxSamples:L,samples:E}}function Mv(n){let t=this,e=null,i=0,s=!1,o=!1,c=new Dn,l=new fe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,p){e=d(g,p,0)},this.setState=function(g,p,x){let v=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,_=n.get(g);if(!s||v===null||v.length===0||o&&!y)o?d(null):f();else{let T=o?0:i,C=T*4,S=_.clippingState||null;a.value=S,S=d(v,p,C,x);for(let L=0;L!==C;++L)S[L]=e[L];_.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function f(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,p,x,v){let b=g!==null?g.length:0,y=null;if(b!==0){if(y=a.value,v!==!0||y===null){let _=x+b*4,T=p.matrixWorldInverse;l.getNormalMatrix(T),(y===null||y.length<_)&&(y=new Float32Array(_));for(let C=0,S=x;C!==b;++C,S+=4)c.copy(g[C]).applyMatrix4(T,l),c.normal.toArray(y,S),y[S+3]=c.constant}a.value=y,a.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}function Av(n){let t=[],e=[],i=n,s=n-br+1+Sv;for(let o=0;o<s;o++){let c=Math.pow(2,i);t.push(c);let l=1/(c-2),a=-l,f=1+l,d=[a,a,f,a,f,f,a,a,f,f,a,f],g=6,p=6,x=3,v=new Float32Array(x*p*g),b=new Float32Array(x*p*g);for(let _=0;_<g;_++){let T=_%3*2/3-1,C=_>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(S,x*p*_);for(let L=0;L<p;L++){let E=d[L*2]*2-1,A=d[L*2+1]*2-1;_===0?Ts.set(1,A,E):_===1?Ts.set(-E,1,-A):_===2?Ts.set(-E,A,1):_===3?Ts.set(-1,A,-E):_===4?Ts.set(-E,-1,A):Ts.set(E,A,-1),Ts.toArray(b,(_*p+L)*x)}}let y=new Xe;y.setAttribute("position",new ke(v,x)),y.setAttribute("outputDirection",new ke(b,x)),e.push(new Te(y,null)),i>br&&i--}return{lodMeshes:e,sizeLods:t}}function pp(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _r(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Cv(n,t,e){return new Un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ev,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_c(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Pv(n,t,e){return new Un({name:"SphericalGaussianBlur",defines:{SAMPLES:wv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_c(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function mp(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function gp(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function _c(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Iv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?c(p):o(p)}function o(p){if(p&&p.isTexture){let x=p.mapping;if(x===Al||x===Cl)if(t.has(p)){let v=t.get(p).texture;return l(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let b=new yc(v.height);return b.fromEquirectangularTexture(n,p),t.set(p,b),p.addEventListener("dispose",f),l(b.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){let x=p.mapping,v=x===Al||x===Cl,b=x===Ki||x===Ss;if(v||b){let y=e.get(p),_=y!==void 0?y.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return i===null&&(i=new xc(n)),y=v?i.fromEquirectangular(p,y):i.fromCubemap(p,y),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),y.texture;if(y!==void 0)return y.texture;{let T=p.image;return v&&T&&T.height>0||b&&T&&a(T)?(i===null&&(i=new xc(n)),y=v?i.fromEquirectangular(p):i.fromCubemap(p),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),p.addEventListener("dispose",d),y.texture):null}}}return p}function l(p,x){return x===Al?p.mapping=Ki:x===Cl&&(p.mapping=Ss),p}function a(p){let x=0,v=6;for(let b=0;b<v;b++)p[b]!==void 0&&x++;return x===v}function f(p){let x=p.target;x.removeEventListener("dispose",f);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function d(p){let x=p.target;x.removeEventListener("dispose",d);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function Rv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function Lv(n,t,e,i){let s={},o=new WeakMap;function c(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",c),delete s[p.id];let x=o.get(p);x&&(t.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(g,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function a(g){let p=g.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(g){let p=[],x=g.index,v=g.attributes.position,b=0;if(v===void 0)return;if(x!==null){let T=x.array;b=x.version;for(let C=0,S=T.length;C<S;C+=3){let L=T[C+0],E=T[C+1],A=T[C+2];p.push(L,E,E,A,A,L)}}else{let T=v.array;b=v.version;for(let C=0,S=T.length/3-1;C<S;C+=3){let L=C+0,E=C+1,A=C+2;p.push(L,E,E,A,A,L)}}let y=new(v.count>=65535?wo:So)(p,1);y.version=b;let _=o.get(g);_&&t.remove(_),o.set(g,y)}function d(g){let p=o.get(g);if(p){let x=g.index;x!==null&&p.version<x.version&&f(g)}else f(g);return o.get(g)}return{get:l,update:a,getWireframeAttribute:d}}function Nv(n,t,e){let i;function s(g){i=g}let o,c;function l(g){o=g.type,c=g.bytesPerElement}function a(g,p){n.drawElements(i,p,o,g*c),e.update(p,i,1)}function f(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,o,g*c,x),e.update(p,i,x))}function d(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,g,0,x);let b=0;for(let y=0;y<x;y++)b+=p[y];e.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=f,this.renderMultiDraw=d}function Dv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,l){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:ne("WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ov(n,t,e){let i=new WeakMap,s=new Ye;function o(c,l,a){let f=c.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,p=i.get(l);if(p===void 0||p.count!==g){let D=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],C=0;x===!0&&(C=1),v===!0&&(C=2),b===!0&&(C=3);let S=l.attributes.position.count*C,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*L*4*g),A=new bo(E,S,L,g);A.type=si,A.needsUpdate=!0;let w=C*4;for(let U=0;U<g;U++){let N=y[U],k=_[U],V=T[U],B=S*L*4*U;for(let X=0;X<N.count;X++){let q=X*w;x===!0&&(s.fromBufferAttribute(N,X),E[B+q+0]=s.x,E[B+q+1]=s.y,E[B+q+2]=s.z,E[B+q+3]=0),v===!0&&(s.fromBufferAttribute(k,X),E[B+q+4]=s.x,E[B+q+5]=s.y,E[B+q+6]=s.z,E[B+q+7]=0),b===!0&&(s.fromBufferAttribute(V,X),E[B+q+8]=s.x,E[B+q+9]=s.y,E[B+q+10]=s.z,E[B+q+11]=V.itemSize===4?s.w:1)}}p={count:g,texture:A,size:new Jt(S,L)},i.set(l,p),l.addEventListener("dispose",D)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let v=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",v),a.getUniforms().setValue(n,"morphTargetInfluences",f)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function Fv(n,t,e,i,s){let o=new WeakMap;function c(f){let d=s.render.frame,g=f.geometry,p=t.get(f,g);if(o.get(p)!==d&&(t.update(p),o.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return p}function l(){o=new WeakMap}function a(f){let d=f.target;d.removeEventListener("dispose",a),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:c,dispose:l}}function Bv(n,t,e,i,s,o){let c=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,f=new Xe;f.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Te(f,d),p=new dr(-1,1,1,-1,0,1),x=null,v=null,b=!1,y,_=null,T=[],C=!1;this.setSize=function(S,L){c.setSize(S,L),l!==null&&l.setSize(S,L),a!==null&&a.setSize(S,L);for(let E=0;E<T.length;E++){let A=T[E];A.setSize&&A.setSize(S,L)}},this.setEffects=function(S){T=S,C=T.length>0&&T[0].isRenderPass===!0;let L=c.width,E=c.height;T.length>0&&l===null&&(l=new Cn(L,E,{type:ri,depthBuffer:!1,stencilBuffer:!1}),a=new Cn(L,E,{type:ri,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<T.length;A++){let w=T[A];w.setSize&&w.setSize(L,E)}},this.begin=function(S,L){if(b||S.toneMapping===ni&&T.length===0)return!1;if(_=L,L!==null){let E=L.width,A=L.height;(c.width!==E||c.height!==A)&&this.setSize(E,A)}return C===!1&&S.setRenderTarget(c),y=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return C},this.end=function(S,L){S.toneMapping=y,b=!0;let E=c,A=l;for(let w=0;w<T.length;w++){let D=T[w];D.enabled!==!1&&(D.render(S,A,E,L),D.needsSwap!==!1&&(E=A,A=A===l?a:l))}if(x!==S.outputColorSpace||v!==S.toneMapping){x=S.outputColorSpace,v=S.toneMapping,d.defines={},we.getTransfer(x)===Re&&(d.defines.SRGB_TRANSFER="");let w=Uv[v];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(_),S.render(g,p),_=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),f.dispose(),d.dispose()}}function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=xp[s];if(o===void 0&&(o=new Float32Array(s),xp[s]=o),t!==0){i.toArray(o,0);for(let c=1,l=0;c!==t;++c)l+=e,n[c].toArray(o,l)}return o}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bc(n,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function Gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),rn(e,i)}}function Xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;_p.set(i),n.uniformMatrix3fv(this.addr,!1,_p),rn(e,i)}}function Wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;vp.set(i),n.uniformMatrix4fv(this.addr,!1,vp),rn(e,i)}}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function Jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(gu.compareFunction=e.isReversedDepthBuffer()?pc:dc,o=gu):o=Fp,e.setTexture2D(t||o,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bp,s)}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||kp,s)}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Up,s)}function s_(n){switch(n){case 5126:return kv;case 35664:return zv;case 35665:return Vv;case 35666:return Hv;case 35674:return Gv;case 35675:return Xv;case 35676:return Wv;case 5124:case 35670:return Yv;case 35667:case 35671:return $v;case 35668:case 35672:return qv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return jv;case 36295:return Kv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(n,t){n.uniform1fv(this.addr,t)}function o_(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function a_(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function l_(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function c_(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h_(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u_(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f_(n,t){n.uniform1iv(this.addr,t)}function d_(n,t){n.uniform2iv(this.addr,t)}function p_(n,t){n.uniform3iv(this.addr,t)}function m_(n,t){n.uniform4iv(this.addr,t)}function g_(n,t){n.uniform1uiv(this.addr,t)}function x_(n,t){n.uniform2uiv(this.addr,t)}function y_(n,t){n.uniform3uiv(this.addr,t)}function v_(n,t){n.uniform4uiv(this.addr,t)}function __(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));let c;this.type===n.SAMPLER_2D_SHADOW?c=gu:c=Fp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||c,o[l])}function b_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Bp,o[c])}function M_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||kp,o[c])}function S_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Up,o[c])}function w_(n){switch(n){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return y_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}function Mp(n,t){n.seq.push(t),n.map[t.id]=t}function E_(n,t,e){let i=n.name,s=i.length;for(pu.lastIndex=0;;){let o=pu.exec(i),c=pu.lastIndex,l=o[1],a=o[2]==="]",f=o[3];if(a&&(l=l|0),f===void 0||f==="["&&c+2===s){Mp(e,f===void 0?new xu(l,n,t):new yu(l,n,t));break}else{let g=e.map[l];g===void 0&&(g=new vu(l),Mp(e,g)),e=g}}}function Sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function C_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let c=s;c<o;c++){let l=c+1;i.push(`${l===t?">":" "} ${l}: ${e[c]}`)}return i.join(`
`)}function P_(n){we._getMatrix(wp,we.workingColorSpace,n);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case yo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let l=parseInt(c[1]);return e.toUpperCase()+`

`+o+`

`+C_(n.getShaderSource(t),l)}else return o}function I_(n,t){let e=P_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L_(n,t){let e=R_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function N_(){we.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function O_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function F_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),c=o.name,l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[c]={type:o.type,location:n.getAttribLocation(t,c),locationSize:l}}return e}function ea(n){return n!==""}function Tp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function _u(n){return n.replace(U_,k_)}function k_(n,t){let e=pe[t];if(e===void 0){let i=B_.get(t);if(i!==void 0)e=pe[i],ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return _u(e)}function Cp(n){return n.replace(z_,V_)}function V_(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Pp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function G_(n){return H_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function W_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":X_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function $_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Z_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q_[n.combine]||"ENVMAP_BLENDING_NONE"}function J_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function j_(n,t,e,i){let s=n.getContext(),o=e.defines,c=e.vertexShader,l=e.fragmentShader,a=G_(e),f=W_(e),d=$_(e),g=Z_(e),p=J_(e),x=D_(e),v=O_(o),b=s.createProgram(),y,_,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ea).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ea).join(`
`),_.length>0&&(_+=`
`)):(y=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),_=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?pe.tonemapping_pars_fragment:"",e.toneMapping!==ni?L_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),c=_u(c),c=Tp(c,e),c=Ap(c,e),l=_u(l),l=Tp(l,e),l=Ap(l,e),c=Cp(c),l=Cp(l),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let C=T+y+c,S=T+_+l,L=Sp(s,s.VERTEX_SHADER,C),E=Sp(s,s.FRAGMENT_SHADER,S);s.attachShader(b,L),s.attachShader(b,E),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(N){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(b)||"",V=s.getShaderInfoLog(L)||"",B=s.getShaderInfoLog(E)||"",X=k.trim(),q=V.trim(),z=B.trim(),K=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,E);else{let lt=Ep(s,L,"vertex"),J=Ep(s,E,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+lt+`
`+J)}else X!==""?ee("WebGLProgram: Program Info Log:",X):(q===""||z==="")&&(j=!1);j&&(N.diagnostics={runnable:K,programLog:X,vertexShader:{log:q,prefix:y},fragmentShader:{log:z,prefix:_}})}s.deleteShader(L),s.deleteShader(E),w=new Mr(s,b),D=F_(s,b)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let D;this.getAttributes=function(){return D===void 0&&A(this),D};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(b,T_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=E,this}function Q_(n){return n===es||n===jo||n===Ko}function tb(n,t,e,i,s,o){let c=new ar,l=new bu,a=new Set,f=[],d=new Map,g=i.logarithmicDepthBuffer,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return a.add(w),w===0?"uv":`uv${w}`}function b(w,D,U,N,k,V){let B=N.fog,X=k.geometry,q=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,z=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,K=t.get(w.envMap||q,z),j=K&&K.mapping===Wo?K.image.height:null,lt=x[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&ee("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Mt=J!==void 0?J.length:0,pt=0;X.morphAttributes.position!==void 0&&(pt=1),X.morphAttributes.normal!==void 0&&(pt=2),X.morphAttributes.color!==void 0&&(pt=3);let zt,Ht,Qt,ut;if(lt){let Me=vi[lt];zt=Me.vertexShader,Ht=Me.fragmentShader}else{zt=w.vertexShader,Ht=w.fragmentShader;let Me=l.getVertexShaderStage(w),Ee=l.getFragmentShaderStage(w);l.update(w,Me,Ee),Qt=Me.id,ut=Ee.id}let gt=n.getRenderTarget(),Ut=n.state.buffers.depth.getReversed(),te=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,ce=!!w.map,ve=!!w.matcap,se=!!K,de=!!w.aoMap,be=!!w.lightMap,he=!!w.bumpMap&&w.wireframe===!1,Ie=!!w.normalMap,Oe=!!w.displacementMap,Ve=!!w.emissiveMap,Fe=!!w.metalnessMap,He=!!w.roughnessMap,nt=w.anisotropy>0,Je=w.clearcoat>0,Ae=w.dispersion>0,H=w.retroreflectivity>0,I=w.iridescence>0,at=w.sheen>0,ft=w.transmission>0,mt=nt&&!!w.anisotropyMap,At=Je&&!!w.clearcoatMap,Lt=Je&&!!w.clearcoatNormalMap,xt=Je&&!!w.clearcoatRoughnessMap,St=I&&!!w.iridescenceMap,It=I&&!!w.iridescenceThicknessMap,Yt=at&&!!w.sheenColorMap,Y=at&&!!w.sheenRoughnessMap,Rt=!!w.specularMap,$t=!!w.specularColorMap,jt=!!w.specularIntensityMap,oe=ft&&!!w.transmissionMap,et=ft&&!!w.thicknessMap,Nt=!!w.gradientMap,yt=!!w.alphaMap,Dt=w.alphaTest>0,Bt=!!w.alphaHash,wt=!!w.extensions,qt=ni;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let Gt={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:zt,fragmentShader:Ht,defines:w.defines,customVertexShaderID:Qt,customFragmentShaderID:ut,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:te,instancingColor:te&&k.instanceColor!==null,instancingMorph:te&&k.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:ce,matcap:ve,envMap:se,envMapMode:se&&K.mapping,envMapCubeUVHeight:j,aoMap:de,lightMap:be,bumpMap:he,normalMap:Ie,displacementMap:Oe,emissiveMap:Ve,normalMapObjectSpace:Ie&&w.normalMapType===Yd,normalMapTangentSpace:Ie&&w.normalMapType===fc,packedNormalMap:Ie&&w.normalMapType===fc&&Q_(w.normalMap.format),metalnessMap:Fe,roughnessMap:He,anisotropy:nt,anisotropyMap:mt,clearcoat:Je,clearcoatMap:At,clearcoatNormalMap:Lt,clearcoatRoughnessMap:xt,dispersion:Ae,retroreflection:H,iridescence:I,iridescenceMap:St,iridescenceThicknessMap:It,sheen:at,sheenColorMap:Yt,sheenRoughnessMap:Y,specularMap:Rt,specularColorMap:$t,specularIntensityMap:jt,transmission:ft,transmissionMap:oe,thicknessMap:et,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===xr&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:Dt,alphaHash:Bt,combine:w.combine,mapUv:ce&&v(w.map.channel),aoMapUv:de&&v(w.aoMap.channel),lightMapUv:be&&v(w.lightMap.channel),bumpMapUv:he&&v(w.bumpMap.channel),normalMapUv:Ie&&v(w.normalMap.channel),displacementMapUv:Oe&&v(w.displacementMap.channel),emissiveMapUv:Ve&&v(w.emissiveMap.channel),metalnessMapUv:Fe&&v(w.metalnessMap.channel),roughnessMapUv:He&&v(w.roughnessMap.channel),anisotropyMapUv:mt&&v(w.anisotropyMap.channel),clearcoatMapUv:At&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Y&&v(w.sheenRoughnessMap.channel),specularMapUv:Rt&&v(w.specularMap.channel),specularColorMapUv:$t&&v(w.specularColorMap.channel),specularIntensityMapUv:jt&&v(w.specularIntensityMap.channel),transmissionMapUv:oe&&v(w.transmissionMap.channel),thicknessMapUv:et&&v(w.thicknessMap.channel),alphaMapUv:yt&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ie||nt),vertexNormals:!!X.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(ce||yt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||X.attributes.normal===void 0&&Ie===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ut,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:pt,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:ce&&w.map.isVideoTexture===!0&&we.getTransfer(w.map.colorSpace)===Re,decodeVideoTextureEmissive:Ve&&w.emissiveMap.isVideoTexture===!0&&we.getTransfer(w.emissiveMap.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yn,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:wt&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&w.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=a.has(1),Gt.vertexUv2s=a.has(2),Gt.vertexUv3s=a.has(3),a.clear(),Gt}function y(w){let D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)D.push(U),D.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(_(D,w),T(D,w),D.push(n.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function _(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numSunLights),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numSunLightShadows),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function T(w,D){c.disableAll(),D.instancing&&c.enable(0),D.instancingColor&&c.enable(1),D.instancingMorph&&c.enable(2),D.matcap&&c.enable(3),D.envMap&&c.enable(4),D.normalMapObjectSpace&&c.enable(5),D.normalMapTangentSpace&&c.enable(6),D.clearcoat&&c.enable(7),D.iridescence&&c.enable(8),D.alphaTest&&c.enable(9),D.vertexColors&&c.enable(10),D.vertexAlphas&&c.enable(11),D.vertexUv1s&&c.enable(12),D.vertexUv2s&&c.enable(13),D.vertexUv3s&&c.enable(14),D.vertexTangents&&c.enable(15),D.anisotropy&&c.enable(16),D.alphaHash&&c.enable(17),D.batching&&c.enable(18),D.dispersion&&c.enable(19),D.retroreflection&&c.enable(24),D.batchingColor&&c.enable(20),D.gradientMap&&c.enable(21),D.packedNormalMap&&c.enable(22),D.vertexNormals&&c.enable(23),w.push(c.mask),c.disableAll(),D.fog&&c.enable(0),D.useFog&&c.enable(1),D.flatShading&&c.enable(2),D.logarithmicDepthBuffer&&c.enable(3),D.reversedDepthBuffer&&c.enable(4),D.skinning&&c.enable(5),D.morphTargets&&c.enable(6),D.morphNormals&&c.enable(7),D.morphColors&&c.enable(8),D.premultipliedAlpha&&c.enable(9),D.shadowMapEnabled&&c.enable(10),D.doubleSided&&c.enable(11),D.flipSided&&c.enable(12),D.useDepthPacking&&c.enable(13),D.dithering&&c.enable(14),D.transmission&&c.enable(15),D.sheen&&c.enable(16),D.opaque&&c.enable(17),D.pointsUvs&&c.enable(18),D.decodeVideoTexture&&c.enable(19),D.decodeVideoTextureEmissive&&c.enable(20),D.alphaToCoverage&&c.enable(21),D.numLightProbeGrids>0&&c.enable(22),D.hasPositionAttribute&&c.enable(23),w.push(c.mask)}function C(w){let D=x[w.type],U;if(D){let N=vi[D];U=hp.clone(N.uniforms)}else U=w.uniforms;return U}function S(w,D){let U=d.get(D);return U!==void 0?++U.usedTimes:(U=new j_(n,D,w,s),f.push(U),d.set(D,U)),U}function L(w){if(--w.usedTimes===0){let D=f.indexOf(w);f[D]=f[f.length-1],f.pop(),d.delete(w.cacheKey),w.destroy()}}function E(w){l.remove(w)}function A(){l.dispose()}return{getParameters:b,getProgramCacheKey:y,getUniforms:C,acquireProgram:S,releaseProgram:L,releaseShaderCache:E,programs:f,dispose:A}}function eb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let l=n.get(c);return l===void 0&&(l={},n.set(c,l)),l}function i(c){n.delete(c)}function s(c,l,a){n.get(c)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function nb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ip(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rp(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function c(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,v,b,y,_){let T=n[t];return T===void 0?(T={id:p.id,object:p,geometry:x,material:v,materialVariant:c(p),groupOrder:b,renderOrder:p.renderOrder,z:y,group:_},n[t]=T):(T.id=p.id,T.object=p,T.geometry=x,T.material=v,T.materialVariant=c(p),T.groupOrder=b,T.renderOrder=p.renderOrder,T.z=y,T.group=_),t++,T}function a(p,x,v,b,y,_,T){T.reversedDepth===!0&&(y=-y);let C=l(p,x,v,b,y,_);v.transmission>0?i.push(C):v.transparent===!0?s.push(C):e.push(C)}function f(p,x,v,b,y,_){let T=l(p,x,v,b,y,_);v.transmission>0?i.unshift(T):v.transparent===!0?s.unshift(T):e.unshift(T)}function d(p,x){e.length>1&&e.sort(p||nb),i.length>1&&i.sort(x||Ip),s.length>1&&s.sort(x||Ip)}function g(){for(let p=t,x=n.length;p<x;p++){let v=n[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:f,finish:g,sort:d}}function ib(){let n=new WeakMap;function t(i,s){let o=n.get(i),c;return o===void 0?(c=new Rp,n.set(i,[c])):s>=o.length?(c=new Rp,o.push(c)):c=o[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function sb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new re};break;case"SpotLight":e={position:new tt,direction:new tt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function rb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function ab(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lb(n){let t=new sb,e=rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new tt);let s=new tt,o=new Ne,c=new Ne;function l(f){let d=0,g=0,p=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let x=0,v=0,b=0,y=0,_=0,T=0,C=0,S=0,L=0,E=0,A=0,w=0,D=0,U=0;f.sort(ab);for(let k=0,V=f.length;k<V;k++){let B=f[k],X=B.color,q=B.intensity,z=B.distance,K=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===es?K=B.shadow.map.texture:K=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=X.r*q,g+=X.g*q,p+=X.b*q;else if(B.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(B.sh.coefficients[j],q);U++}else if(B.isSunLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let lt=B.shadow,J=e.get(B);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[v]=J,i.sunShadowMap[v]=K;let Mt=lt.getViewportCount();for(let pt=0;pt<Mt;pt++)i.sunShadowMatrix[b+pt]=lt.getMatrix(pt),i.sunShadowCascade[b+pt]=lt._cascadeData[pt];b+=Mt,v++}i.sun[x]=j,x++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let lt=B.shadow,J=e.get(B);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,i.directionalShadow[y]=J,i.directionalShadowMap[y]=K,i.directionalShadowMatrix[y]=B.shadow.matrix,L++}i.directional[y]=j,y++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(X).multiplyScalar(q),j.distance=z,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,i.spot[T]=j;let lt=B.shadow;if(B.map&&(i.spotLightMap[w]=B.map,w++,lt.updateMatrices(B),B.castShadow&&D++),i.spotLightMatrix[T]=lt.matrix,B.castShadow){let J=e.get(B);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,i.spotShadow[T]=J,i.spotShadowMap[T]=K,A++}T++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy(X).multiplyScalar(q),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),i.rectArea[C]=j,C++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let lt=B.shadow,J=e.get(B);J.shadowIntensity=lt.intensity,J.shadowBias=lt.bias,J.shadowNormalBias=lt.normalBias,J.shadowRadius=lt.radius,J.shadowMapSize=lt.mapSize,J.shadowCameraNear=lt.camera.near,J.shadowCameraFar=lt.camera.far,i.pointShadow[_]=J,i.pointShadowMap[_]=K,i.pointShadowMatrix[_]=B.shadow.matrix,E++}i.point[_]=j,_++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(q),j.groundColor.copy(B.groundColor).multiplyScalar(q),i.hemi[S]=j,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;let N=i.hash;(N.sunLength!==x||N.directionalLength!==y||N.pointLength!==_||N.spotLength!==T||N.rectAreaLength!==C||N.hemiLength!==S||N.numSunShadows!==v||N.numDirectionalShadows!==L||N.numPointShadows!==E||N.numSpotShadows!==A||N.numSpotMaps!==w||N.numLightProbes!==U)&&(i.sun.length=x,i.directional.length=y,i.spot.length=T,i.rectArea.length=C,i.point.length=_,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=U,N.sunLength=x,N.directionalLength=y,N.pointLength=_,N.spotLength=T,N.rectAreaLength=C,N.hemiLength=S,N.numSunShadows=v,N.numDirectionalShadows=L,N.numPointShadows=E,N.numSpotShadows=A,N.numSpotMaps=w,N.numLightProbes=U,i.version=ob++)}function a(f,d){let g=0,p=0,x=0,v=0,b=0,y=0,_=d.matrixWorldInverse;for(let T=0,C=f.length;T<C;T++){let S=f[T];if(S.isSunLight){let L=i.sun[g];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),g++}else if(S.isDirectionalLight){let L=i.directional[p];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),p++}else if(S.isSpotLight){let L=i.spot[v];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),v++}else if(S.isRectAreaLight){let L=i.rectArea[b];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),c.identity(),o.copy(S.matrixWorld),o.premultiply(_),c.extractRotation(o),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),b++}else if(S.isPointLight){let L=i.point[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),x++}else if(S.isHemisphereLight){let L=i.hemi[y];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),y++}}}return{setup:l,setupView:a,state:i}}function Lp(n){let t=new lb(n),e=[],i=[],s=[];function o(p){g.camera=p,e.length=0,i.length=0,s.length=0}function c(p){e.push(p)}function l(p){i.push(p)}function a(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:l,pushLightProbeGrid:a}}function cb(n){let t=new WeakMap;function e(s,o=0){let c=t.get(s),l;return c===void 0?(l=new Lp(n),t.set(s,[l])):o>=c.length?(l=new Lp(n),c.push(l)):l=c[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function pb(n,t,e){let i=new hr,s=new Jt,o=new Jt,c=new Ye,l=new fl,a=new dl,f={},d=e.maxTextureSize,g={[ji]:Tn,[Tn]:ji,[yn]:yn},p=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new Xe;v.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Te(v,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let _=this.type;this.render=function(E,A,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||E.length===0)return;this.type===Sd&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);let D=n.getRenderTarget(),U=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(xi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=_!==this.type;V&&A.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(X=>X.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,X=E.length;B<X;B++){let q=E[B],z=q.shadow;if(z===void 0){ee("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();s.multiply(K),o.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/K.x),s.x=o.x*K.x,z.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/K.y),s.y=o.y*K.y,z.mapSize.y=o.y));let j=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===gr){if(q.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Cn(s.x,s.y,{format:es,type:ri,minFilter:dn,magFilter:dn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Gi(s.x,s.y,si),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=mi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn}else q.isPointLight?(z.map=new yc(s.x),z.map.depthTexture=new hl(s.x,ii)):(z.map=new Cn(s.x,s.y),z.map.depthTexture=new Gi(s.x,s.y,ii)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=mi,this.type===Xo?(z.map.depthTexture.compareFunction=j?pc:dc,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let lt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,w);for(let J=0;J<lt;J++){let Mt=z.getCamera(J);if(q.isPointLight){let pt=z.camera,zt=z.matrix,Ht=q.distance||pt.far;Ht!==pt.far&&(pt.far=Ht,pt.updateProjectionMatrix()),ta.setFromMatrixPosition(q.matrixWorld),pt.position.copy(ta),mu.copy(pt.position),mu.add(fb[J]),pt.up.copy(db[J]),pt.lookAt(mu),pt.updateMatrixWorld(),zt.makeTranslation(-ta.x,-ta.y,-ta.z),Np.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Np,pt.coordinateSystem,pt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,J),n.clear();else{J===0&&(n.setRenderTarget(z.map),n.clear());let pt=z.getViewport(J);c.set(o.x*pt.x,o.y*pt.y,o.x*pt.z,o.y*pt.w),k.viewport(c)}i=z.getFrustum(J),S(A,w,Mt,q,this.type)}z.isPointLightShadow!==!0&&this.type===gr&&T(z,w),z.needsUpdate=!1}_=this.type,y.needsUpdate=!1,n.setRenderTarget(D,U,N)};function T(E,A){let w=t.update(b);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(s.x,s.y,{format:es,type:ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,w,p,b,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,w,x,b,null)}function C(E,A,w,D){let U=null,N=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)U=N;else if(U=w.isPointLight===!0?a:l,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let k=U.uuid,V=A.uuid,B=f[k];B===void 0&&(B={},f[k]=B);let X=B[V];X===void 0&&(X=U.clone(),B[V]=X,A.addEventListener("dispose",L)),U=X}if(U.visible=A.visible,U.wireframe=A.wireframe,D===gr?U.side=A.shadowSide!==null?A.shadowSide:A.side:U.side=A.shadowSide!==null?A.shadowSide:g[A.side],U.alphaMap=A.alphaMap,U.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,U.map=A.map,U.clipShadows=A.clipShadows,U.clippingPlanes=A.clippingPlanes,U.clipIntersection=A.clipIntersection,U.displacementMap=A.displacementMap,U.displacementScale=A.displacementScale,U.displacementBias=A.displacementBias,U.wireframeLinewidth=A.wireframeLinewidth,U.linewidth=A.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let k=n.properties.get(U);k.light=w}return U}function S(E,A,w,D,U){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===gr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let V=t.update(E),B=E.material;if(Array.isArray(B)){let X=V.groups;for(let q=0,z=X.length;q<z;q++){let K=X[q],j=B[K.materialIndex];if(j&&j.visible){let lt=C(E,j,D,U);E.onBeforeShadow(n,E,A,w,V,lt,K),n.renderBufferDirect(w,null,V,lt,E,K),E.onAfterShadow(n,E,A,w,V,lt,K)}}}else if(B.visible){let X=C(E,B,D,U);E.onBeforeShadow(n,E,A,w,V,X,null),n.renderBufferDirect(w,null,V,X,E,null),E.onAfterShadow(n,E,A,w,V,X,null)}}let k=E.children;for(let V=0,B=k.length;V<B;V++)S(k[V],A,w,D,U)}function L(E){E.target.removeEventListener("dispose",L);for(let w in f){let D=f[w],U=E.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}}function mb(n,t){function e(){let et=!1,Nt=new Ye,yt=null,Dt=new Ye(0,0,0,0);return{setMask:function(Bt){yt!==Bt&&!et&&(n.colorMask(Bt,Bt,Bt,Bt),yt=Bt)},setLocked:function(Bt){et=Bt},setClear:function(Bt,wt,qt,Gt,Me){Me===!0&&(Bt*=Gt,wt*=Gt,qt*=Gt),Nt.set(Bt,wt,qt,Gt),Dt.equals(Nt)===!1&&(n.clearColor(Bt,wt,qt,Gt),Dt.copy(Nt))},reset:function(){et=!1,yt=null,Dt.set(-1,0,0,0)}}}function i(){let et=!1,Nt=!1,yt=null,Dt=null,Bt=null;return{setReversed:function(wt){if(Nt!==wt){let qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Nt=wt;let Gt=Bt;Bt=null,this.setClear(Gt)}},getReversed:function(){return Nt},setTest:function(wt){wt?gt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(wt){yt!==wt&&!et&&(n.depthMask(wt),yt=wt)},setFunc:function(wt){if(Nt&&(wt=ip[wt]),Dt!==wt){switch(wt){case $a:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=wt}},setLocked:function(wt){et=wt},setClear:function(wt){Bt!==wt&&(Bt=wt,Nt&&(wt=1-wt),n.clearDepth(wt))},reset:function(){et=!1,yt=null,Dt=null,Bt=null,Nt=!1}}}function s(){let et=!1,Nt=null,yt=null,Dt=null,Bt=null,wt=null,qt=null,Gt=null,Me=null;return{setTest:function(Ee){et||(Ee?gt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(Ee){Nt!==Ee&&!et&&(n.stencilMask(Ee),Nt=Ee)},setFunc:function(Ee,_n,bn){(yt!==Ee||Dt!==_n||Bt!==bn)&&(n.stencilFunc(Ee,_n,bn),yt=Ee,Dt=_n,Bt=bn)},setOp:function(Ee,_n,bn){(wt!==Ee||qt!==_n||Gt!==bn)&&(n.stencilOp(Ee,_n,bn),wt=Ee,qt=_n,Gt=bn)},setLocked:function(Ee){et=Ee},setClear:function(Ee){Me!==Ee&&(n.clearStencil(Ee),Me=Ee)},reset:function(){et=!1,Nt=null,yt=null,Dt=null,Bt=null,wt=null,qt=null,Gt=null,Me=null}}}let o=new e,c=new i,l=new s,a=new WeakMap,f=new WeakMap,d={},g={},p={},x=new WeakMap,v=[],b=null,y=!1,_=null,T=null,C=null,S=null,L=null,E=null,A=null,w=new re(0,0,0),D=0,U=!1,N=null,k=null,V=null,B=null,X=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=K>=2);let lt=null,J={},Mt=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),zt=new Ye().fromArray(Mt),Ht=new Ye().fromArray(pt);function Qt(et,Nt,yt,Dt){let Bt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(et,wt),n.texParameteri(et,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(et,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<yt;qt++)et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,Bt):n.texImage2D(Nt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Bt);return wt}let ut={};ut[n.TEXTURE_2D]=Qt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=Qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=Qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=Qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),gt(n.DEPTH_TEST),c.setFunc(nr),he(!1),Ie(Nh),gt(n.CULL_FACE),de(xi);function gt(et){d[et]!==!0&&(n.enable(et),d[et]=!0)}function Ut(et){d[et]!==!1&&(n.disable(et),d[et]=!1)}function te(et,Nt){return p[et]!==Nt?(n.bindFramebuffer(et,Nt),p[et]=Nt,et===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Nt),et===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Ot(et,Nt){let yt=v,Dt=!1;if(et){yt=x.get(Nt),yt===void 0&&(yt=[],x.set(Nt,yt));let Bt=et.textures;if(yt.length!==Bt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,qt=Bt.length;wt<qt;wt++)yt[wt]=n.COLOR_ATTACHMENT0+wt;yt.length=Bt.length,Dt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(yt)}function ce(et){return b!==et?(n.useProgram(et),b=et,!0):!1}let ve={[Ms]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};ve[Ad]=n.MIN,ve[Cd]=n.MAX;let se={[Pd]:n.ZERO,[Id]:n.ONE,[Rd]:n.SRC_COLOR,[Uh]:n.SRC_ALPHA,[Ud]:n.SRC_ALPHA_SATURATE,[Od]:n.DST_COLOR,[Nd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Dd]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[zd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function de(et,Nt,yt,Dt,Bt,wt,qt,Gt,Me,Ee){if(et===xi){y===!0&&(Ut(n.BLEND),y=!1);return}if(y===!1&&(gt(n.BLEND),y=!0),et!==wd){if(et!==_||Ee!==U){if((T!==Ms||L!==Ms)&&(n.blendEquation(n.FUNC_ADD),T=Ms,L=Ms),Ee)switch(et){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",et);break}else switch(et){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",et);break}C=null,S=null,E=null,A=null,w.set(0,0,0),D=0,_=et,U=Ee}return}Bt=Bt||Nt,wt=wt||yt,qt=qt||Dt,(Nt!==T||Bt!==L)&&(n.blendEquationSeparate(ve[Nt],ve[Bt]),T=Nt,L=Bt),(yt!==C||Dt!==S||wt!==E||qt!==A)&&(n.blendFuncSeparate(se[yt],se[Dt],se[wt],se[qt]),C=yt,S=Dt,E=wt,A=qt),(Gt.equals(w)===!1||Me!==D)&&(n.blendColor(Gt.r,Gt.g,Gt.b,Me),w.copy(Gt),D=Me),_=et,U=!1}function be(et,Nt){et.side===yn?Ut(n.CULL_FACE):gt(n.CULL_FACE);let yt=et.side===Tn;Nt&&(yt=!yt),he(yt),et.blending===xr&&et.transparent===!1?de(xi):de(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),c.setFunc(et.depthFunc),c.setTest(et.depthTest),c.setMask(et.depthWrite),o.setMask(et.colorWrite);let Dt=et.stencilWrite;l.setTest(Dt),Dt&&(l.setMask(et.stencilWriteMask),l.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),l.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Ve(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(et){N!==et&&(et?n.frontFace(n.CW):n.frontFace(n.CCW),N=et)}function Ie(et){et!==bd?(gt(n.CULL_FACE),et!==k&&(et===Nh?n.cullFace(n.BACK):et===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),k=et}function Oe(et){et!==V&&(z&&n.lineWidth(et),V=et)}function Ve(et,Nt,yt){et?(gt(n.POLYGON_OFFSET_FILL),(B!==Nt||X!==yt)&&(B=Nt,X=yt,c.getReversed()&&(Nt=-Nt),n.polygonOffset(Nt,yt))):Ut(n.POLYGON_OFFSET_FILL)}function Fe(et){et?gt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function He(et){et===void 0&&(et=n.TEXTURE0+q-1),lt!==et&&(n.activeTexture(et),lt=et)}function nt(et,Nt,yt){yt===void 0&&(lt===null?yt=n.TEXTURE0+q-1:yt=lt);let Dt=J[yt];Dt===void 0&&(Dt={type:void 0,texture:void 0},J[yt]=Dt),(Dt.type!==et||Dt.texture!==Nt)&&(lt!==yt&&(n.activeTexture(yt),lt=yt),n.bindTexture(et,Nt||ut[et]),Dt.type=et,Dt.texture=Nt)}function Je(){let et=J[lt];et!==void 0&&et.type!==void 0&&(n.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Ae(){try{n.compressedTexImage2D(...arguments)}catch(et){ne("WebGLState:",et)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(et){ne("WebGLState:",et)}}function I(){try{n.texSubImage2D(...arguments)}catch(et){ne("WebGLState:",et)}}function at(){try{n.texSubImage3D(...arguments)}catch(et){ne("WebGLState:",et)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(et){ne("WebGLState:",et)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(et){ne("WebGLState:",et)}}function At(){try{n.texStorage2D(...arguments)}catch(et){ne("WebGLState:",et)}}function Lt(){try{n.texStorage3D(...arguments)}catch(et){ne("WebGLState:",et)}}function xt(){try{n.texImage2D(...arguments)}catch(et){ne("WebGLState:",et)}}function St(){try{n.texImage3D(...arguments)}catch(et){ne("WebGLState:",et)}}function It(et){return g[et]!==void 0?g[et]:n.getParameter(et)}function Yt(et,Nt){g[et]!==Nt&&(n.pixelStorei(et,Nt),g[et]=Nt)}function Y(et){zt.equals(et)===!1&&(n.scissor(et.x,et.y,et.z,et.w),zt.copy(et))}function Rt(et){Ht.equals(et)===!1&&(n.viewport(et.x,et.y,et.z,et.w),Ht.copy(et))}function $t(et,Nt){let yt=f.get(Nt);yt===void 0&&(yt=new WeakMap,f.set(Nt,yt));let Dt=yt.get(et);Dt===void 0&&(Dt=n.getUniformBlockIndex(Nt,et.name),yt.set(et,Dt))}function jt(et,Nt){let Dt=f.get(Nt).get(et);a.get(Nt)!==Dt&&(n.uniformBlockBinding(Nt,Dt,et.__bindingPointIndex),a.set(Nt,Dt))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},lt=null,J={},p={},x=new WeakMap,v=[],b=null,y=!1,_=null,T=null,C=null,S=null,L=null,E=null,A=null,w=new re(0,0,0),D=0,U=!1,N=null,k=null,V=null,B=null,X=null,zt.set(0,0,n.canvas.width,n.canvas.height),Ht.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:gt,disable:Ut,bindFramebuffer:te,drawBuffers:Ot,useProgram:ce,setBlending:de,setMaterial:be,setFlipSided:he,setCullFace:Ie,setLineWidth:Oe,setPolygonOffset:Ve,setScissorTest:Fe,activeTexture:He,bindTexture:nt,unbindTexture:Je,compressedTexImage2D:Ae,compressedTexImage3D:H,texImage2D:xt,texImage3D:St,pixelStorei:Yt,getParameter:It,updateUBOMapping:$t,uniformBlockBinding:jt,texStorage2D:At,texStorage3D:Lt,texSubImage2D:I,texSubImage3D:at,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:Y,viewport:Rt,reset:oe}}function gb(n,t,e,i,s,o,c){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Jt,d=new WeakMap,g=new Set,p,x=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(H,I){return v?new OffscreenCanvas(H,I):vo("canvas")}function y(H,I,at){let ft=1,mt=Ae(H);if((mt.width>at||mt.height>at)&&(ft=at/Math.max(mt.width,mt.height)),ft<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let At=Math.floor(ft*mt.width),Lt=Math.floor(ft*mt.height);p===void 0&&(p=b(At,Lt));let xt=I?b(At,Lt):p;return xt.width=At,xt.height=Lt,xt.getContext("2d").drawImage(H,0,0,At,Lt),ee("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+At+"x"+Lt+")."),xt}else return"data"in H&&ee("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),H;return H}function _(H){return H.generateMipmaps}function T(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(H,I,at,ft,mt,At=!1){if(H!==null){if(n[H]!==void 0)return n[H];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Lt;ft&&(Lt=t.get("EXT_texture_norm16"),Lt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=I;if(I===n.RED&&(at===n.FLOAT&&(xt=n.R32F),at===n.HALF_FLOAT&&(xt=n.R16F),at===n.UNSIGNED_BYTE&&(xt=n.R8),at===n.UNSIGNED_SHORT&&Lt&&(xt=Lt.R16_EXT),at===n.SHORT&&Lt&&(xt=Lt.R16_SNORM_EXT)),I===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(xt=n.R8UI),at===n.UNSIGNED_SHORT&&(xt=n.R16UI),at===n.UNSIGNED_INT&&(xt=n.R32UI),at===n.BYTE&&(xt=n.R8I),at===n.SHORT&&(xt=n.R16I),at===n.INT&&(xt=n.R32I)),I===n.RG&&(at===n.FLOAT&&(xt=n.RG32F),at===n.HALF_FLOAT&&(xt=n.RG16F),at===n.UNSIGNED_BYTE&&(xt=n.RG8),at===n.UNSIGNED_SHORT&&Lt&&(xt=Lt.RG16_EXT),at===n.SHORT&&Lt&&(xt=Lt.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(xt=n.RG8UI),at===n.UNSIGNED_SHORT&&(xt=n.RG16UI),at===n.UNSIGNED_INT&&(xt=n.RG32UI),at===n.BYTE&&(xt=n.RG8I),at===n.SHORT&&(xt=n.RG16I),at===n.INT&&(xt=n.RG32I)),I===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),at===n.UNSIGNED_INT&&(xt=n.RGB32UI),at===n.BYTE&&(xt=n.RGB8I),at===n.SHORT&&(xt=n.RGB16I),at===n.INT&&(xt=n.RGB32I)),I===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),at===n.UNSIGNED_INT&&(xt=n.RGBA32UI),at===n.BYTE&&(xt=n.RGBA8I),at===n.SHORT&&(xt=n.RGBA16I),at===n.INT&&(xt=n.RGBA32I)),I===n.RGB&&(at===n.UNSIGNED_SHORT&&Lt&&(xt=Lt.RGB16_EXT),at===n.SHORT&&Lt&&(xt=Lt.RGB16_SNORM_EXT),at===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),at===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),I===n.RGBA){let St=At?yo:we.getTransfer(mt);at===n.FLOAT&&(xt=n.RGBA32F),at===n.HALF_FLOAT&&(xt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(xt=St===Re?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT&&Lt&&(xt=Lt.RGBA16_EXT),at===n.SHORT&&Lt&&(xt=Lt.RGBA16_SNORM_EXT),at===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function L(H,I){let at;return H?I===null||I===ii||I===vr?at=n.DEPTH24_STENCIL8:I===si?at=n.DEPTH32F_STENCIL8:I===yr&&(at=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ii||I===vr?at=n.DEPTH_COMPONENT24:I===si?at=n.DEPTH_COMPONENT32F:I===yr&&(at=n.DEPTH_COMPONENT16),at}function E(H,I){return _(H)===!0||H.isFramebufferTexture&&H.minFilter!==cn&&H.minFilter!==dn?Math.log2(Math.max(I.width,I.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?I.mipmaps.length:1}function A(H){let I=H.target;I.removeEventListener("dispose",A),D(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&g.delete(I)}function w(H){let I=H.target;I.removeEventListener("dispose",w),N(I)}function D(H){let I=i.get(H);if(I.__webglInit===void 0)return;let at=H.source,ft=x.get(at);if(ft){let mt=ft[I.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&U(H),Object.keys(ft).length===0&&x.delete(at)}i.remove(H)}function U(H){let I=i.get(H);n.deleteTexture(I.__webglTexture);let at=H.source,ft=x.get(at);delete ft[I.__cacheKey],c.memory.textures--}function N(H){let I=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(I.__webglFramebuffer[ft]))for(let mt=0;mt<I.__webglFramebuffer[ft].length;mt++)n.deleteFramebuffer(I.__webglFramebuffer[ft][mt]);else n.deleteFramebuffer(I.__webglFramebuffer[ft]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ft])}else{if(Array.isArray(I.__webglFramebuffer))for(let ft=0;ft<I.__webglFramebuffer.length;ft++)n.deleteFramebuffer(I.__webglFramebuffer[ft]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ft=0;ft<I.__webglColorRenderbuffer.length;ft++)I.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ft]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let at=H.textures;for(let ft=0,mt=at.length;ft<mt;ft++){let At=i.get(at[ft]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),c.memory.textures--),i.remove(at[ft])}i.remove(H)}let k=0;function V(){k=0}function B(){return k}function X(H){k=H}function q(){let H=k;return H>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,H}function z(H){let I=[];return I.push(H.wrapS),I.push(H.wrapT),I.push(H.wrapR||0),I.push(H.magFilter),I.push(H.minFilter),I.push(H.anisotropy),I.push(H.internalFormat),I.push(H.format),I.push(H.type),I.push(H.generateMipmaps),I.push(H.premultiplyAlpha),I.push(H.flipY),I.push(H.unpackAlignment),I.push(H.colorSpace),I.join()}function K(H,I){let at=i.get(H);if(H.isVideoTexture&&nt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&at.__version!==H.version){let ft=H.image;if(ft===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(at,H,I);return}}else H.isExternalTexture&&(at.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+I)}function j(H,I){let at=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&at.__version!==H.version){Ut(at,H,I);return}else H.isExternalTexture&&(at.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+I)}function lt(H,I){let at=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&at.__version!==H.version){Ut(at,H,I);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+I)}function J(H,I){let at=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&at.__version!==H.version){te(at,H,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+I)}let Mt={[tl]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},pt={[cn]:n.NEAREST,[Xd]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},zt={[qd]:n.NEVER,[Qd]:n.ALWAYS,[Zd]:n.LESS,[dc]:n.LEQUAL,[Jd]:n.EQUAL,[pc]:n.GEQUAL,[jd]:n.GREATER,[Kd]:n.NOTEQUAL};function Ht(H,I){if(I.type===si&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===dn||I.magFilter===Pl||I.magFilter===Yo||I.magFilter===Qi||I.minFilter===dn||I.minFilter===Pl||I.minFilter===Yo||I.minFilter===Qi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,Mt[I.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,Mt[I.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,Mt[I.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,pt[I.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,pt[I.minFilter]),I.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,zt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===cn||I.minFilter!==Yo&&I.minFilter!==Qi||I.type===si&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Qt(H,I){let at=!1;H.__webglInit===void 0&&(H.__webglInit=!0,I.addEventListener("dispose",A));let ft=I.source,mt=x.get(ft);mt===void 0&&(mt={},x.set(ft,mt));let At=z(I);if(At!==H.__cacheKey){mt[At]===void 0&&(mt[At]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,at=!0),mt[At].usedTimes++;let Lt=mt[H.__cacheKey];Lt!==void 0&&(mt[H.__cacheKey].usedTimes--,Lt.usedTimes===0&&U(I)),H.__cacheKey=At,H.__webglTexture=mt[At].texture}return at}function ut(H,I,at){return Math.floor(Math.floor(H/at)/I)}function gt(H,I,at,ft){let At=H.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,at,ft,I.data);else{At.sort((Yt,Y)=>Yt.start-Y.start);let Lt=0;for(let Yt=1;Yt<At.length;Yt++){let Y=At[Lt],Rt=At[Yt],$t=Y.start+Y.count,jt=ut(Rt.start,I.width,4),oe=ut(Y.start,I.width,4);Rt.start<=$t+1&&jt===oe&&ut(Rt.start+Rt.count-1,I.width,4)===jt?Y.count=Math.max(Y.count,Rt.start+Rt.count-Y.start):(++Lt,At[Lt]=Rt)}At.length=Lt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),St=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Yt=0,Y=At.length;Yt<Y;Yt++){let Rt=At[Yt],$t=Math.floor(Rt.start/4),jt=Math.ceil(Rt.count/4),oe=$t%I.width,et=Math.floor($t/I.width),Nt=jt,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(n.UNPACK_SKIP_ROWS,et),e.texSubImage2D(n.TEXTURE_2D,0,oe,et,Nt,yt,at,ft,I.data)}H.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function Ut(H,I,at){let ft=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ft=n.TEXTURE_3D);let mt=Qt(H,I),At=I.source;e.bindTexture(ft,H.__webglTexture,n.TEXTURE0+at);let Lt=i.get(At);if(At.version!==Lt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+at),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let yt=we.getPrimaries(we.workingColorSpace),Dt=I.colorSpace===Ri?null:we.getPrimaries(I.colorSpace),Bt=I.colorSpace===Ri||yt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let St=y(I.image,!1,s.maxTextureSize);St=Je(I,St);let It=o.convert(I.format,I.colorSpace),Yt=o.convert(I.type),Y=S(I.internalFormat,It,Yt,I.normalized,I.colorSpace,I.isVideoTexture);Ht(ft,I);let Rt,$t=I.mipmaps,jt=I.isVideoTexture!==!0,oe=Lt.__version===void 0||mt===!0,et=At.dataReady,Nt=E(I,St);if(I.isDepthTexture)Y=L(I.format===ts,I.type),oe&&(jt?e.texStorage2D(n.TEXTURE_2D,1,Y,St.width,St.height):e.texImage2D(n.TEXTURE_2D,0,Y,St.width,St.height,0,It,Yt,null));else if(I.isDataTexture)if($t.length>0){jt&&oe&&e.texStorage2D(n.TEXTURE_2D,Nt,Y,$t[0].width,$t[0].height);for(let yt=0,Dt=$t.length;yt<Dt;yt++)Rt=$t[yt],jt?et&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,It,Yt,Rt.data):e.texImage2D(n.TEXTURE_2D,yt,Y,Rt.width,Rt.height,0,It,Yt,Rt.data);I.generateMipmaps=!1}else jt?(oe&&e.texStorage2D(n.TEXTURE_2D,Nt,Y,St.width,St.height),et&&gt(I,St,It,Yt)):e.texImage2D(n.TEXTURE_2D,0,Y,St.width,St.height,0,It,Yt,St.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){jt&&oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Y,$t[0].width,$t[0].height,St.depth);for(let yt=0,Dt=$t.length;yt<Dt;yt++)if(Rt=$t[yt],I.format!==Gn)if(It!==null)if(jt){if(et)if(I.layerUpdates.size>0){let Bt=lu(Rt.width,Rt.height,I.format,I.type);for(let wt of I.layerUpdates){let qt=Rt.data.subarray(wt*Bt/Rt.data.BYTES_PER_ELEMENT,(wt+1)*Bt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,wt,Rt.width,Rt.height,1,It,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Rt.width,Rt.height,St.depth,It,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Y,Rt.width,Rt.height,St.depth,0,Rt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Rt.width,Rt.height,St.depth,It,Yt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Y,Rt.width,Rt.height,St.depth,0,It,Yt,Rt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{jt&&oe&&e.texStorage2D(n.TEXTURE_2D,Nt,Y,$t[0].width,$t[0].height);for(let yt=0,Dt=$t.length;yt<Dt;yt++)Rt=$t[yt],I.format!==Gn?It!==null?jt?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,It,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Y,Rt.width,Rt.height,0,Rt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?et&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,It,Yt,Rt.data):e.texImage2D(n.TEXTURE_2D,yt,Y,Rt.width,Rt.height,0,It,Yt,Rt.data)}else if(I.isDataArrayTexture)if(jt){if(oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Y,St.width,St.height,St.depth),et)if(I.layerUpdates.size>0){let yt=lu(St.width,St.height,I.format,I.type);for(let Dt of I.layerUpdates){let Bt=St.data.subarray(Dt*yt/St.data.BYTES_PER_ELEMENT,(Dt+1)*yt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Dt,St.width,St.height,1,It,Yt,Bt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,It,Yt,St.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,St.width,St.height,St.depth,0,It,Yt,St.data);else if(I.isData3DTexture)jt?(oe&&e.texStorage3D(n.TEXTURE_3D,Nt,Y,St.width,St.height,St.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,It,Yt,St.data)):e.texImage3D(n.TEXTURE_3D,0,Y,St.width,St.height,St.depth,0,It,Yt,St.data);else if(I.isFramebufferTexture){if(oe)if(jt)e.texStorage2D(n.TEXTURE_2D,Nt,Y,St.width,St.height);else{let yt=St.width,Dt=St.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Y,yt,Dt,0,It,Yt,null),yt>>=1,Dt>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let yt=n.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),St.parentNode!==yt){yt.appendChild(St),g.add(I),yt.onpaint=Dt=>{let Bt=Dt.changedElements;for(let wt of g)Bt.includes(wt.image)&&(wt.needsUpdate=!0)},yt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,St);else{let Bt=n.RGBA,wt=n.RGBA,qt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Bt,wt,qt,St)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if($t.length>0){if(jt&&oe){let yt=Ae($t[0]);e.texStorage2D(n.TEXTURE_2D,Nt,Y,yt.width,yt.height)}for(let yt=0,Dt=$t.length;yt<Dt;yt++)Rt=$t[yt],jt?et&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,It,Yt,Rt):e.texImage2D(n.TEXTURE_2D,yt,Y,It,Yt,Rt);I.generateMipmaps=!1}else if(jt){if(oe){let yt=Ae(St);e.texStorage2D(n.TEXTURE_2D,Nt,Y,yt.width,yt.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Yt,St)}else e.texImage2D(n.TEXTURE_2D,0,Y,It,Yt,St);_(I)&&T(ft),Lt.__version=At.version,I.onUpdate&&I.onUpdate(I)}H.__version=I.version}function te(H,I,at){if(I.image.length!==6)return;let ft=Qt(H,I),mt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+at);let At=i.get(mt);if(mt.version!==At.__version||ft===!0){e.activeTexture(n.TEXTURE0+at);let Lt=we.getPrimaries(we.workingColorSpace),xt=I.colorSpace===Ri?null:we.getPrimaries(I.colorSpace),St=I.colorSpace===Ri||Lt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let It=I.isCompressedTexture||I.image[0].isCompressedTexture,Yt=I.image[0]&&I.image[0].isDataTexture,Y=[];for(let wt=0;wt<6;wt++)!It&&!Yt?Y[wt]=y(I.image[wt],!0,s.maxCubemapSize):Y[wt]=Yt?I.image[wt].image:I.image[wt],Y[wt]=Je(I,Y[wt]);let Rt=Y[0],$t=o.convert(I.format,I.colorSpace),jt=o.convert(I.type),oe=S(I.internalFormat,$t,jt,I.normalized,I.colorSpace),et=I.isVideoTexture!==!0,Nt=At.__version===void 0||ft===!0,yt=mt.dataReady,Dt=E(I,Rt);Ht(n.TEXTURE_CUBE_MAP,I);let Bt;if(It){et&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,oe,Rt.width,Rt.height);for(let wt=0;wt<6;wt++){Bt=Y[wt].mipmaps;for(let qt=0;qt<Bt.length;qt++){let Gt=Bt[qt];I.format!==Gn?$t!==null?et?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,0,0,Gt.width,Gt.height,$t,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,oe,Gt.width,Gt.height,0,Gt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,0,0,Gt.width,Gt.height,$t,jt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt,oe,Gt.width,Gt.height,0,$t,jt,Gt.data)}}}else{if(Bt=I.mipmaps,et&&Nt){Bt.length>0&&Dt++;let wt=Ae(Y[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,oe,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Yt){et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Y[wt].width,Y[wt].height,$t,jt,Y[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,oe,Y[wt].width,Y[wt].height,0,$t,jt,Y[wt].data);for(let qt=0;qt<Bt.length;qt++){let Me=Bt[qt].image[wt].image;et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,0,0,Me.width,Me.height,$t,jt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,oe,Me.width,Me.height,0,$t,jt,Me.data)}}else{et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,$t,jt,Y[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,oe,$t,jt,Y[wt]);for(let qt=0;qt<Bt.length;qt++){let Gt=Bt[qt];et?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,0,0,$t,jt,Gt.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,qt+1,oe,$t,jt,Gt.image[wt])}}}_(I)&&T(n.TEXTURE_CUBE_MAP),At.__version=mt.version,I.onUpdate&&I.onUpdate(I)}H.__version=I.version}function Ot(H,I,at,ft,mt,At){let Lt=o.convert(at.format,at.colorSpace),xt=o.convert(at.type),St=S(at.internalFormat,Lt,xt,at.normalized,at.colorSpace),It=i.get(I),Yt=i.get(at);if(Yt.__renderTarget=I,!It.__hasExternalTextures){let Y=Math.max(1,I.width>>At),Rt=Math.max(1,I.height>>At);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,At,St,Y,Rt,I.depth,0,Lt,xt,null):e.texImage2D(mt,At,St,Y,Rt,0,Lt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),He(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,mt,Yt.__webglTexture,0,Fe(I)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,mt,Yt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(H,I,at){if(n.bindRenderbuffer(n.RENDERBUFFER,H),I.depthBuffer){let ft=I.depthTexture,mt=ft&&ft.isDepthTexture?ft.type:null,At=L(I.stencilBuffer,mt),Lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;He(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(I),At,I.width,I.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(I),At,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,At,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,H)}else{let ft=I.textures;for(let mt=0;mt<ft.length;mt++){let At=ft[mt],Lt=o.convert(At.format,At.colorSpace),xt=o.convert(At.type),St=S(At.internalFormat,Lt,xt,At.normalized,At.colorSpace);He(I)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(I),St,I.width,I.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(I),St,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,St,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(H,I,at){let ft=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(I.depthTexture);if(mt.__renderTarget=I,(!mt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),ft){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,I.depthTexture.addEventListener("dispose",A)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,I.depthTexture);let It=o.convert(I.depthTexture.format),Yt=o.convert(I.depthTexture.type),Y;I.depthTexture.format===mi?Y=n.DEPTH_COMPONENT24:I.depthTexture.format===ts&&(Y=n.DEPTH24_STENCIL8);for(let Rt=0;Rt<6;Rt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Y,I.width,I.height,0,It,Yt,null)}}else K(I.depthTexture,0);let At=mt.__webglTexture,Lt=Fe(I),xt=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+at:n.TEXTURE_2D,St=I.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===mi)He(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,xt,At,0,Lt):n.framebufferTexture2D(n.FRAMEBUFFER,St,xt,At,0);else if(I.depthTexture.format===ts)He(I)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,xt,At,0,Lt):n.framebufferTexture2D(n.FRAMEBUFFER,St,xt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(H){let I=i.get(H),at=H.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==H.depthTexture){let ft=H.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ft){let mt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ft.removeEventListener("dispose",mt)};ft.addEventListener("dispose",mt),I.__depthDisposeCallback=mt}I.__boundDepthTexture=ft}if(H.depthTexture&&!I.__autoAllocateDepthBuffer)if(at)for(let ft=0;ft<6;ft++)ve(I.__webglFramebuffer[ft],H,ft);else{let ft=H.texture.mipmaps;ft&&ft.length>0?ve(I.__webglFramebuffer[0],H,0):ve(I.__webglFramebuffer,H,0)}else if(at){I.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ft]),I.__webglDepthbuffer[ft]===void 0)I.__webglDepthbuffer[ft]=n.createRenderbuffer(),ce(I.__webglDepthbuffer[ft],H,!1);else{let mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=I.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}else{let ft=H.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ce(I.__webglDepthbuffer,H,!1);else{let mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(H,I,at){let ft=i.get(H);I!==void 0&&Ot(ft.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&se(H)}function be(H){let I=H.texture,at=i.get(H),ft=i.get(I);H.addEventListener("dispose",w);let mt=H.textures,At=H.isWebGLCubeRenderTarget===!0,Lt=mt.length>1;if(Lt||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=I.version,c.memory.textures++),At){at.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(I.mipmaps&&I.mipmaps.length>0){at.__webglFramebuffer[xt]=[];for(let St=0;St<I.mipmaps.length;St++)at.__webglFramebuffer[xt][St]=n.createFramebuffer()}else at.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){at.__webglFramebuffer=[];for(let xt=0;xt<I.mipmaps.length;xt++)at.__webglFramebuffer[xt]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let xt=0,St=mt.length;xt<St;xt++){let It=i.get(mt[xt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),c.memory.textures++)}if(H.samples>0&&He(H)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let xt=0;xt<mt.length;xt++){let St=mt[xt];at.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[xt]);let It=o.convert(St.format,St.colorSpace),Yt=o.convert(St.type),Y=S(St.internalFormat,It,Yt,St.normalized,St.colorSpace,H.isXRRenderTarget===!0),Rt=Fe(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Y,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,at.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(at.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,I);for(let xt=0;xt<6;xt++)if(I.mipmaps&&I.mipmaps.length>0)for(let St=0;St<I.mipmaps.length;St++)Ot(at.__webglFramebuffer[xt][St],H,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,St);else Ot(at.__webglFramebuffer[xt],H,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);_(I)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let xt=0,St=mt.length;xt<St;xt++){let It=mt[xt],Yt=i.get(It),Y=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Y=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,Yt.__webglTexture),Ht(Y,It),Ot(at.__webglFramebuffer,H,It,n.COLOR_ATTACHMENT0+xt,Y,0),_(It)&&T(Y)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(xt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ft.__webglTexture),Ht(xt,I),I.mipmaps&&I.mipmaps.length>0)for(let St=0;St<I.mipmaps.length;St++)Ot(at.__webglFramebuffer[St],H,I,n.COLOR_ATTACHMENT0,xt,St);else Ot(at.__webglFramebuffer,H,I,n.COLOR_ATTACHMENT0,xt,0);_(I)&&T(xt),e.unbindTexture()}H.depthBuffer&&se(H)}function he(H){let I=H.textures;for(let at=0,ft=I.length;at<ft;at++){let mt=I[at];if(_(mt)){let At=C(H),Lt=i.get(mt).__webglTexture;e.bindTexture(At,Lt),T(At),e.unbindTexture()}}}let Ie=[],Oe=[];function Ve(H){if(H.samples>0){if(He(H)===!1){let I=H.textures,at=H.width,ft=H.height,mt=n.COLOR_BUFFER_BIT,At=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(H),xt=I.length>1;if(xt)for(let It=0;It<I.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let St=H.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let It=0;It<I.length;It++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let Yt=i.get(I[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,at,ft,0,0,at,ft,mt,n.NEAREST),a===!0&&(Ie.length=0,Oe.length=0,Ie.push(n.COLOR_ATTACHMENT0+It),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(Ie.push(At),Oe.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let It=0;It<I.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let Yt=i.get(I[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&a){let I=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Fe(H){return Math.min(s.maxSamples,H.samples)}function He(H){let I=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function nt(H){let I=c.render.frame;d.get(H)!==I&&(d.set(H,I),H.update())}function Je(H,I){let at=H.colorSpace,ft=H.format,mt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||at!==xo&&at!==Ri&&(we.getTransfer(at)===Re?(ft!==Gn||mt!==Pn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",at)),I}function Ae(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(f.width=H.naturalWidth||H.width,f.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(f.width=H.displayWidth,f.height=H.displayHeight):(f.width=H.width,f.height=H.height),f}this.allocateTextureUnit=q,this.resetTextureUnits=V,this.getTextureUnits=B,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=lt,this.setTextureCube=J,this.rebindTextures=de,this.setupRenderTarget=be,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function xb(n,t){function e(i,s=Ri){let o,c=we.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Gn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===es)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===$o||i===qo||i===Zo||i===Jo)if(c===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===$o)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===$o)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ul||i===Bl||i===kl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Fl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Vl||i===Hl||i===Gl||i===Xl||i===jo||i===Wl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===zl||i===Vl)return c===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gl)return o.COMPRESSED_R11_EAC;if(i===Xl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===jo)return o.COMPRESSED_RG11_EAC;if(i===Wl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yl||i===$l||i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Yl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return c===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===ac||i===lc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===oc)return c===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===hc||i===Ko||i===uc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===cc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function bb(n,t){function e(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function i(y,_){_.color.getRGB(y.fogColor.value,ru(n)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,T,C,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(y,_):_.isMeshLambertMaterial?(o(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(y,_),g(y,_)):_.isMeshPhongMaterial?(o(y,_),d(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(y,_),p(y,_),_.isMeshPhysicalMaterial&&x(y,_,S)):_.isMeshMatcapMaterial?(o(y,_),v(y,_)):_.isMeshDepthMaterial?o(y,_):_.isMeshDistanceMaterial?(o(y,_),b(y,_)):_.isMeshNormalMaterial?o(y,_):_.isLineBasicMaterial?(c(y,_),_.isLineDashedMaterial&&l(y,_)):_.isPointsMaterial?a(y,_,T,C):_.isSpriteMaterial?f(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,e(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Tn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,e(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Tn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,e(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,e(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let T=t.get(_),C=T.envMap,S=T.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(zp),y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,y.aoMapTransform))}function c(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform))}function l(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function a(y,_,T,C){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*T,y.scale.value=C*.5,_.map&&(y.map.value=_.map,e(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function f(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,e(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,e(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function d(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function g(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function p(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function x(y,_,T){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Tn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.retroreflectivity>0&&(y.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=T.texture,y.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,y.specularIntensityMapTransform))}function v(y,_){_.matcap&&(y.matcap.value=_.matcap)}function b(y,_){let T=t.get(_).light;y.referencePosition.value.setFromMatrixPosition(T.matrixWorld),y.nearDistance.value=T.shadow.camera.near,y.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mb(n,t,e,i){let s={},o={},c=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,L){let E=L.program;i.uniformBlockBinding(S,E)}function f(S,L){let E=s[S.id];E===void 0&&(y(S),E=d(S),s[S.id]=E,S.addEventListener("dispose",T));let A=L.program;i.updateUBOMapping(S,A);let w=t.render.frame;o[S.id]!==w&&(p(S),o[S.id]=w)}function d(S){let L=g();S.__bindingPointIndex=L;let E=n.createBuffer(),A=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,E),E}function g(){for(let S=0;S<l;S++)if(c.indexOf(S)===-1)return c.push(S),S;return ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let L=s[S.id],E=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let w=0,D=E.length;w<D;w++){let U=E[w];if(Array.isArray(U))for(let N=0,k=U.length;N<k;N++)x(U[N],w,N,A);else x(U,w,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,L,E,A){if(b(S,L,E,A)===!0){let w=S.__offset,D=S.value;if(Array.isArray(D)){let U=0;for(let N=0;N<D.length;N++){let k=D[N],V=_(k);v(k,S.__data,U),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(D,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function v(S,L,E){typeof S=="number"||typeof S=="boolean"?L[0]=S:S.isMatrix3?(L[0]=S.elements[0],L[1]=S.elements[1],L[2]=S.elements[2],L[3]=0,L[4]=S.elements[3],L[5]=S.elements[4],L[6]=S.elements[5],L[7]=0,L[8]=S.elements[6],L[9]=S.elements[7],L[10]=S.elements[8],L[11]=0):ArrayBuffer.isView(S)?L.set(new S.constructor(S.buffer,S.byteOffset,L.length)):S.toArray(L,E)}function b(S,L,E,A){let w=S.value,D=L+"_"+E;if(A[D]===void 0)return typeof w=="number"||typeof w=="boolean"?A[D]=w:ArrayBuffer.isView(w)?A[D]=w.slice():A[D]=w.clone(),!0;{let U=A[D];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return A[D]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(U.equals(w)===!1)return U.copy(w),!0}}return!1}function y(S){let L=S.uniforms,E=0,A=16;for(let D=0,U=L.length;D<U;D++){let N=Array.isArray(L[D])?L[D]:[L[D]];for(let k=0,V=N.length;k<V;k++){let B=N[k],X=Array.isArray(B.value)?B.value:[B.value];for(let q=0,z=X.length;q<z;q++){let K=X[q],j=_(K),lt=E%A,J=lt%j.boundary,Mt=lt+J;E+=J,Mt!==0&&A-Mt<j.storage&&(E+=A-Mt),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=j.storage}}}let w=E%A;return w>0&&(E+=A-w),S.__size=E,S.__cache={},this}function _(S){let L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=48,L.storage=48):S.isMatrix4?(L.boundary=64,L.storage=64):S.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",S),L}function T(S){let L=S.target;L.removeEventListener("dispose",T);let E=c.indexOf(L.__bindingPointIndex);c.splice(E,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete o[L.id]}function C(){for(let S in s)n.deleteBuffer(s[S]);c=[],s={},o={}}return{bind:a,update:f,dispose:C}}function wb(){return yi===null&&(yi=new al(Sb,16,16,es,ri),yi.name="DFG_LUT",yi.minFilter=dn,yi.magFilter=dn,yi.wrapS=pi,yi.wrapT=pi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ug,Bg,kg,zg,Vg,Hg,Gg,Xg,Wg,Yg,$g,qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,Bx,kx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,_y,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,By,ky,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,pe,kt,vi,mc,xv,Op,br,Sv,wv,Ev,Qo,dp,hu,uu,fu,du,Tv,Ts,xc,yc,Uv,Fp,gu,Up,Bp,kp,xp,yp,vp,_p,bp,xu,yu,vu,pu,Mr,T_,A_,wp,R_,gc,U_,B_,z_,H_,X_,Y_,q_,K_,bu,Mu,ob,hb,ub,fb,db,Np,ta,mu,yb,vb,Su,wu,_b,zp,Sb,yi,vc,na=ae(()=>{cu();cu();Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Ox=`uniform sampler2D dfgLUT;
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
}`,Fx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,My=`float getShadowMask() {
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
}`,Sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Xy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,nv=`#define MATCAP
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
}`,iv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,cv=`#define TOON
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
}`,hv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 color;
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
}`,mv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Ug,alphahash_pars_fragment:Bg,alphamap_fragment:kg,alphamap_pars_fragment:zg,alphatest_fragment:Vg,alphatest_pars_fragment:Hg,aomap_fragment:Gg,aomap_pars_fragment:Xg,batching_pars_vertex:Wg,batching_vertex:Yg,begin_vertex:$g,beginnormal_vertex:qg,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:tx,clipping_planes_vertex:ex,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ox,cube_uv_reflection_fragment:ax,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:fx,colorspace_fragment:dx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Px,envmap_vertex:vx,fog_vertex:_x,fog_pars_vertex:bx,fog_fragment:Mx,fog_pars_fragment:Sx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Ex,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Cx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Rx,lights_phong_fragment:Lx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Ox,lights_fragment_begin:Fx,lights_fragment_maps:Ux,lights_fragment_end:Bx,lightprobes_pars_fragment:kx,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Gx,map_fragment:Xx,map_pars_fragment:Wx,map_particle_fragment:Yx,map_particle_pars_fragment:$x,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:Jx,morphcolor_vertex:jx,morphnormal_vertex:Kx,morphtarget_pars_vertex:Qx,morphtarget_vertex:ty,normal_fragment_begin:ey,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:cy,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:fy,premultiplied_alpha_fragment:dy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:_y,shadowmap_vertex:by,shadowmask_pars_fragment:My,skinbase_vertex:Sy,skinning_pars_vertex:wy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Cy,tonemapping_fragment:Py,tonemapping_pars_fragment:Iy,transmission_fragment:Ry,transmission_pars_fragment:Ly,uv_pars_fragment:Ny,uv_pars_vertex:Dy,uv_vertex:Oy,worldpos_vertex:Fy,background_vert:Uy,background_frag:By,backgroundCube_vert:ky,backgroundCube_frag:zy,cube_vert:Vy,cube_frag:Hy,depth_vert:Gy,depth_frag:Xy,distance_vert:Wy,distance_frag:Yy,equirect_vert:$y,equirect_frag:qy,linedashed_vert:Zy,linedashed_frag:Jy,meshbasic_vert:jy,meshbasic_frag:Ky,meshlambert_vert:Qy,meshlambert_frag:tv,meshmatcap_vert:ev,meshmatcap_frag:nv,meshnormal_vert:iv,meshnormal_frag:sv,meshphong_vert:rv,meshphong_frag:ov,meshphysical_vert:av,meshphysical_frag:lv,meshtoon_vert:cv,meshtoon_frag:hv,points_vert:uv,points_frag:fv,shadow_vert:dv,shadow_frag:pv,sprite_vert:mv,sprite_frag:gv},kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new tt},probesMax:{value:new tt},probesResolution:{value:new tt}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},vi={basic:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:vn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:vn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:vn([kt.points,kt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:vn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:vn([kt.common,kt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:vn([kt.sprite,kt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:vn([kt.common,kt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:vn([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};vi.physical={uniforms:vn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};mc={r:0,b:0,g:0},xv=new Ne,Op=new fe;Op.set(-1,0,0,0,1,0,0,0,1);br=4,Sv=6,wv=20,Ev=256,Qo=new dr,dp=new re,hu=null,uu=0,fu=0,du=!1,Tv=new tt,Ts=new tt,xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:c=256,position:l=Tv}=o;hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=du,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ri,format:Gn,colorSpace:xo,depthBuffer:!1},s=pp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(t,e,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Av(o)),this._blurMaterial=Pv(o,t,e),this._ggxMaterial=Cv(o,t,e)}return s}_compileMaterial(t){let e=new Te(new Xe,t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,i,s,o){let a=new xn(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,x=g.toneMapping;g.getClearColor(dp),g.toneMapping=ni,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Te(new Xi,new Fn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,y=b.material,_=!1,T=t.background;T?T.isColor&&(y.color.copy(T),t.background=null,_=!0):(y.color.copy(dp),_=!0);for(let C=0;C<6;C++){let S=C%3;S===0?(a.up.set(0,f[C],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+d[C],o.y,o.z)):S===1?(a.up.set(0,0,f[C]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+d[C],o.z)):(a.up.set(0,f[C],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+d[C]));let L=this._cubeSize;_r(s,S*L,C>2?L:0,L,L),g.setRenderTarget(s),_&&g.render(b,a),g.render(t,a)}g.toneMapping=x,g.autoClear=p,t.background=T}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ki||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let l=o.uniforms;l.envMap.value=t;let a=this._cubeSize;_r(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(c,Qo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,l=this._lodMeshes[i];l.material=c;let a=c.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(f*f-d*d),p=f*1.25,x=g*p,{_lodMax:v}=this,b=this._sizeLods[i],y=3*b*(i>v-br?i-v+br:0),_=4*(this._cubeSize-b);a.envMap.value=t.texture,a.roughness.value=x,a.mipInt.value=v-e,_r(o,y,_,3*b,2*b),s.setRenderTarget(o),s.render(l,Qo),a.envMap.value=o.texture,a.roughness.value=0,a.mipInt.value=v-i,_r(t,y,_,3*b,2*b),s.setRenderTarget(t),s.render(l,Qo)}_blur(t,e,i,s){let o=this._pingPongRenderTarget,c=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,c),this._blurPass(o,t,i,i,c)}_blurPass(t,e,i,s,o){let c=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let f=l.uniforms;f.envMap.value=t.texture,f.sigma.value=o,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],g=3*d*(s>this._lodMax-br?s-this._lodMax+br:0),p=4*(this._cubeSize-d);_r(e,g,p,3*d,2*d),c.setRenderTarget(e),c.render(a,Qo)}};yc=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),o=new Un({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:xi});o.uniforms.tEquirect.value=e;let c=new Te(s,o),l=e.minFilter;return e.minFilter===Qi&&(e.minFilter=dn),new El(1,10,this).update(t,c),e.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,s);t.setRenderTarget(o)}};Uv={[zh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};Fp=new wn,gu=new Gi(1,1),Up=new bo,Bp=new rl,kp=new Ao,xp=[],yp=[],vp=new Float32Array(16),_p=new Float32Array(9),bp=new Float32Array(4);xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w_(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let l=s[o];l.setValue(t,e[l.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;Mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){let l=t.getActiveUniform(e,c),a=t.getUniformLocation(e,l.name);E_(l,a,this)}let s=[],o=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,c=e.length;o!==c;++o){let l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let c=t[s];c.id in e&&i.push(c)}return i}};T_=37297,A_=0;wp=new fe;R_={[zh]:"Linear",[Vh]:"Reinhard",[Hh]:"Cineon",[Gh]:"ACESFilmic",[Wh]:"AgX",[Yh]:"Neutral",[Xh]:"Custom"};gc=new tt;U_=/^[ \t]*#include +<([\w\d./]+)>/gm;B_=new Map;z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;H_={[Xo]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};X_={[Ki]:"ENVMAP_TYPE_CUBE",[Ss]:"ENVMAP_TYPE_CUBE",[Wo]:"ENVMAP_TYPE_CUBE_UV"};Y_={[Ss]:"ENVMAP_MODE_REFRACTION"};q_={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};K_=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mu(t),e.set(t,i)),i}},Mu=class{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}};ob=0;hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`,fb=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],db=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Np=new Ne,ta=new tt,mu=new tt;yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:yb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends Qn{constructor(t,e){super();let i=this,s=null,o=1,c=null,l="local-floor",a=1,f=null,d=null,g=null,p=null,x=null,v=null,b=typeof XRWebGLBinding<"u",y=new Su,_={},T=e.getContextAttributes(),C=null,S=null,L=[],E=[],A=new Jt,w=null,D=null,U=new xn;U.viewport=new Ye;let N=new xn;N.viewport=new Ye;let k=[U,N],V=new Tl,B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let gt=L[ut];return gt===void 0&&(gt=new lr,L[ut]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ut){let gt=L[ut];return gt===void 0&&(gt=new lr,L[ut]=gt),gt.getGripSpace()},this.getHand=function(ut){let gt=L[ut];return gt===void 0&&(gt=new lr,L[ut]=gt),gt.getHandSpace()};function q(ut){let gt=E.indexOf(ut.inputSource);if(gt===-1)return;let Ut=L[gt];Ut!==void 0&&(Ut.update(ut.inputSource,ut.frame,f||c),Ut.dispatchEvent({type:ut.type,data:ut.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let ut=0;ut<L.length;ut++){let gt=E[ut];gt!==null&&(E[ut]=null,L[ut].disconnect(gt))}B=null,X=null,y.reset();for(let ut in _)delete _[ut];if(t.setRenderTarget(C),x=null,p=null,g=null,s=null,S=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),D!==null){let ut=D.camera;ut.fov=D.fov,ut.zoom=D.zoom,ut.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){o=ut,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){l=ut,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(ut){f=ut},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,te=null,Ot=null;T.depth&&(Ot=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=T.stencil?ts:mi,te=T.stencil?vr:ii);let ce={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:o};g=this.getBinding(),p=g.createProjectionLayer(ce),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Cn(p.textureWidth,p.textureHeight,{format:Gn,type:Pn,depthTexture:new Gi(p.textureWidth,p.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ut={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Cn(x.framebufferWidth,x.framebufferHeight,{format:Gn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),f=null,c=await s.requestReferenceSpace(l),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(ut){for(let gt=0;gt<ut.removed.length;gt++){let Ut=ut.removed[gt],te=E.indexOf(Ut);te>=0&&(E[te]=null,L[te].disconnect(Ut))}for(let gt=0;gt<ut.added.length;gt++){let Ut=ut.added[gt],te=E.indexOf(Ut);if(te===-1){for(let ce=0;ce<L.length;ce++)if(ce>=E.length){E.push(Ut),te=ce;break}else if(E[ce]===null){E[ce]=Ut,te=ce;break}if(te===-1)break}let Ot=L[te];Ot&&Ot.connect(Ut)}}let j=new tt,lt=new tt;function J(ut,gt,Ut){j.setFromMatrixPosition(gt.matrixWorld),lt.setFromMatrixPosition(Ut.matrixWorld);let te=j.distanceTo(lt),Ot=gt.projectionMatrix.elements,ce=Ut.projectionMatrix.elements,ve=Ot[14]/(Ot[10]-1),se=Ot[14]/(Ot[10]+1),de=(Ot[9]+1)/Ot[5],be=(Ot[9]-1)/Ot[5],he=(Ot[8]-1)/Ot[0],Ie=(ce[8]+1)/ce[0],Oe=ve*he,Ve=ve*Ie,Fe=te/(-he+Ie),He=Fe*-he;if(gt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(He),ut.translateZ(Fe),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Ot[10]===-1)ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let nt=ve+Fe,Je=se+Fe,Ae=Oe-He,H=Ve+(te-He),I=de*se/Je*nt,at=be*se/Je*nt;ut.projectionMatrix.makePerspective(Ae,H,I,at,nt,Je),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function Mt(ut,gt){gt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(gt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let gt=ut.near,Ut=ut.far;y.texture!==null&&(y.depthNear>0&&(gt=y.depthNear),y.depthFar>0&&(Ut=y.depthFar)),V.near=N.near=U.near=gt,V.far=N.far=U.far=Ut,(B!==V.near||X!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),B=V.near,X=V.far),V.layers.mask=ut.layers.mask|6,U.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let te=ut.parent,Ot=V.cameras;Mt(V,te);for(let ce=0;ce<Ot.length;ce++)Mt(Ot[ce],te);Ot.length===2?J(V,U,N):V.projectionMatrix.copy(U.projectionMatrix),D===null&&ut.isPerspectiveCamera&&(D={camera:ut,fov:ut.fov,zoom:ut.zoom}),pt(ut,V,te)};function pt(ut,gt,Ut){Ut===null?ut.matrix.copy(gt.matrixWorld):(ut.matrix.copy(Ut.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(gt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=rr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(ut){a=ut,p!==null&&(p.fixedFoveation=ut),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ut)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(V)},this.getCameraTexture=function(ut){return _[ut]};let zt=null;function Ht(ut,gt){if(d=gt.getViewerPose(f||c),v=gt,d!==null){let Ut=d.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let te=!1;Ut.length!==V.cameras.length&&(V.cameras.length=0,te=!0);for(let se=0;se<Ut.length;se++){let de=Ut[se],be=null;if(x!==null)be=x.getViewport(de);else{let Ie=g.getViewSubImage(p,de);be=Ie.viewport,se===0&&(t.setRenderTargetTextures(S,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(S))}let he=k[se];he===void 0&&(he=new xn,he.layers.enable(se),he.viewport=new Ye,k[se]=he),he.matrix.fromArray(de.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(de.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(be.x,be.y,be.width,be.height),se===0&&(V.matrix.copy(he.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),te===!0&&V.cameras.push(he)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let se=g.getDepthInformation(Ut[0]);se&&se.isValid&&se.texture&&y.init(se,s.renderState)}if(Ot&&Ot.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let se=0;se<Ut.length;se++){let de=Ut[se].camera;if(de){let be=_[de];be||(be=new Po,_[de]=be);let he=g.getCameraImage(de);be.sourceTexture=he}}}}for(let Ut=0;Ut<L.length;Ut++){let te=E[Ut],Ot=L[Ut];te!==null&&Ot!==void 0&&Ot.update(te,gt,f||c)}zt&&zt(ut,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),v=null}let Qt=new Dp;Qt.setAnimationLoop(Ht),this.setAnimationLoop=function(ut){zt=ut},this.dispose=function(){}}},_b=new Ne,zp=new fe;zp.set(-1,0,0,0,1,0,0,0,1);Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;vc=class{constructor(t={}){let{canvas:e=tp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Pn}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=c;let b=x,y=new Set([Ol,Dl,Nl]),_=new Set([Pn,ii,yr,vr,Rl,Ll]),T=new Uint32Array(4),C=new Int32Array(4),S=new tt,L=null,E=null,A=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,N=!1,k=null,V=null,B=null,X=null;this._outputColorSpace=Sn;let q=0,z=0,K=null,j=-1,lt=null,J=new Ye,Mt=new Ye,pt=null,zt=new re(0),Ht=0,Qt=e.width,ut=e.height,gt=1,Ut=null,te=null,Ot=new Ye(0,0,Qt,ut),ce=new Ye(0,0,Qt,ut),ve=!1,se=new hr,de=!1,be=!1,he=new Ne,Ie=new tt,Oe=new Ye,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function He(){return K===null?gt:1}let nt=i;function Je(R,W){return e.getContext(R,W)}let Ae,H,I,at,ft,mt,At,Lt,xt,St,It,Yt,Y,Rt,$t,jt,oe,et,Nt,yt,Dt,Bt,wt;try{let R={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",Ee,!1),e.addEventListener("webglcontextcreationerror",_n,!1),nt===null){let W="webgl2";if(nt=Je(W,R),nt===null)throw Je(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(R){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",_n,!1),ne("WebGLRenderer: "+R.message),R}function qt(){Ae=new Rv(nt),Ae.init(),Dt=new xb(nt,Ae),H=new bv(nt,Ae,t,Dt),I=new mb(nt,Ae),H.reversedDepthBuffer&&p&&I.buffers.depth.setReversed(!0),V=nt.createFramebuffer(),B=nt.createFramebuffer(),X=nt.createFramebuffer(),at=new Dv(nt),ft=new eb,mt=new gb(nt,Ae,I,ft,H,Dt,at),At=new Iv(U),Lt=new Fg(nt),Bt=new vv(nt,Lt),xt=new Lv(nt,Lt,at,Bt),St=new Fv(nt,xt,Lt,Bt,at),et=new Ov(nt,H,mt),$t=new Mv(ft),It=new tb(U,At,Ae,H,Bt,$t),Yt=new bb(U,ft),Y=new ib,Rt=new cb(Ae),oe=new yv(U,At,I,St,v,a),jt=new pb(U,St,H),wt=new Mb(nt,at,H,I),Nt=new _v(nt,Ae,at),yt=new Nv(nt,Ae,at),at.programs=It.programs,U.capabilities=H,U.extensions=Ae,U.properties=ft,U.renderLists=Y,U.shadowMap=jt,U.state=I,U.info=at}b!==Pn&&(D=new Bv(b,e.width,e.height,l,s,o));let Gt=new wu(U,nt);this.xr=Gt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let R=Ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(R){R!==void 0&&(gt=R,this.setSize(Qt,ut,!1))},this.getSize=function(R){return R.set(Qt,ut)},this.setSize=function(R,W,ot=!0){if(Gt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=R,ut=W,e.width=Math.floor(R*gt),e.height=Math.floor(W*gt),ot===!0&&(e.style.width=R+"px",e.style.height=W+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Qt*gt,ut*gt).floor()},this.setDrawingBufferSize=function(R,W,ot){Qt=R,ut=W,gt=ot,e.width=Math.floor(R*ot),e.height=Math.floor(W*ot),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(b===Pn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(Ot)},this.setViewport=function(R,W,ot,it){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,W,ot,it),I.viewport(J.copy(Ot).multiplyScalar(gt).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,W,ot,it){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,W,ot,it),I.scissor(Mt.copy(ce).multiplyScalar(gt).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(R){I.setScissorTest(ve=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ot=!0){let it=0;if(R){let st=!1;if(K!==null){let Pt=K.texture.format;st=y.has(Pt)}if(st){let Pt=K.texture.type,Tt=_.has(Pt),Ct=oe.getClearColor(),Vt=oe.getClearAlpha(),Zt=Ct.r,Ft=Ct.g,ge=Ct.b;Tt?(T[0]=Zt,T[1]=Ft,T[2]=ge,T[3]=Vt,nt.clearBufferuiv(nt.COLOR,0,T)):(C[0]=Zt,C[1]=Ft,C[2]=ge,C[3]=Vt,nt.clearBufferiv(nt.COLOR,0,C))}else it|=nt.COLOR_BUFFER_BIT}W&&(it|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&nt.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",_n,!1),oe.dispose(),Y.dispose(),Rt.dispose(),ft.dispose(),At.dispose(),St.dispose(),Bt.dispose(),wt.dispose(),It.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Rs),Gt.removeEventListener("sessionend",We),kn.stop()};function Me(R){R.preventDefault(),_o("WebGLRenderer: Context Lost."),N=!0}function Ee(){_o("WebGLRenderer: Context Restored."),N=!1;let R=at.autoReset,W=jt.enabled,ot=jt.autoUpdate,it=jt.needsUpdate,st=jt.type;qt(),at.autoReset=R,jt.enabled=W,jt.autoUpdate=ot,jt.needsUpdate=it,jt.type=st}function _n(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bn(R){let W=R.target;W.removeEventListener("dispose",bn),Pr(W)}function Pr(R){rs(R),ft.remove(R)}function rs(R){let W=ft.get(R).programs;W!==void 0&&(W.forEach(function(ot){It.releaseProgram(ot)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ot,it,st,Pt){W===null&&(W=Ve);let Tt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ct=dt(R,W,ot,it,st);I.setMaterial(it,Tt);let Vt=ot.index,Zt=1;if(it.wireframe===!0){if(Vt=xt.getWireframeAttribute(ot),Vt===void 0)return;Zt=2}let Ft=ot.drawRange,ge=ot.attributes.position,Wt=Ft.start*Zt,Pe=(Ft.start+Ft.count)*Zt;Pt!==null&&(Wt=Math.max(Wt,Pt.start*Zt),Pe=Math.min(Pe,(Pt.start+Pt.count)*Zt)),Vt!==null?(Wt=Math.max(Wt,0),Pe=Math.min(Pe,Vt.count)):ge!=null&&(Wt=Math.max(Wt,0),Pe=Math.min(Pe,ge.count));let je=Pe-Wt;if(je<0||je===1/0)return;Bt.setup(st,it,Ct,ot,Vt);let Ue,r=Nt;if(Vt!==null&&(Ue=Lt.get(Vt),r=yt,r.setIndex(Ue)),st.isMesh)it.wireframe===!0?(I.setLineWidth(it.wireframeLinewidth*He()),r.setMode(nt.LINES)):r.setMode(nt.TRIANGLES);else if(st.isLine){let h=it.linewidth;h===void 0&&(h=1),I.setLineWidth(h*He()),st.isLineSegments?r.setMode(nt.LINES):st.isLineLoop?r.setMode(nt.LINE_LOOP):r.setMode(nt.LINE_STRIP)}else st.isPoints?r.setMode(nt.POINTS):st.isSprite&&r.setMode(nt.TRIANGLES);if(st.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))r.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let h=st._multiDrawStarts,u=st._multiDrawCounts,m=st._multiDrawCount,M=Vt?Lt.get(Vt).bytesPerElement:1,P=ft.get(it).currentProgram.getUniforms();for(let F=0;F<m;F++)P.setValue(nt,"_gl_DrawID",F),r.render(h[F]/M,u[F])}else if(st.isInstancedMesh)r.renderInstances(Wt,je,st.count);else if(ot.isInstancedBufferGeometry){let h=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,u=Math.min(ot.instanceCount,h);r.renderInstances(Wt,je,u)}else r.render(Wt,je)};function os(R,W,ot,it){k!==null&&R.isNodeMaterial&&k.setObject(it,R),de===!0&&$t.setState(R,ot,!1),R.transparent===!0&&R.side===yn&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,G(R,W,it),R.side=ji,R.needsUpdate=!0,G(R,W,it),R.side=yn):G(R,W,it)}this.compile=function(R,W,ot=null){ot===null&&(ot=R),k!==null&&k.renderStart(R,W,ot),E=Rt.get(ot),E.init(W),w.push(E),ot.traverseVisible(function(st){st.isLight&&st.layers.test(W.layers)&&(E.pushLight(st),st.castShadow&&E.pushShadow(st))}),R!==ot&&R.traverseVisible(function(st){st.isLight&&st.layers.test(W.layers)&&(E.pushLight(st),st.castShadow&&E.pushShadow(st))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),be=this.localClippingEnabled,de=$t.init(this.clippingPlanes,be),de===!0&&$t.setGlobalState(this.clippingPlanes,W),k!==null&&jt.render(E.state.shadowsArray,ot,W);let it=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Pt=st.material;if(Pt)if(Array.isArray(Pt))for(let Tt=0;Tt<Pt.length;Tt++){let Ct=Pt[Tt];os(Ct,ot,W,st),it.add(Ct)}else os(Pt,ot,W,st),it.add(Pt)}),E=w.pop(),k!==null&&k.renderEnd(),it},this.compileAsync=function(R,W,ot=null){let it=this.compile(R,W,ot);return new Promise(st=>{function Pt(){if(it.forEach(function(Tt){let Vt=ft.get(Tt).currentProgram;(Vt===void 0||Vt.isReady())&&it.delete(Tt)}),it.size===0){st(R);return}setTimeout(Pt,10)}Ae.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Rn=null;function Ir(R){Rn&&Rn(R)}function Rs(){kn.stop()}function We(){kn.start()}let kn=new Dp;kn.setAnimationLoop(Ir),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(R){Rn=R,Gt.setAnimationLoop(R),R===null?kn.stop():kn.start()},Gt.addEventListener("sessionstart",Rs),Gt.addEventListener("sessionend",We),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(R,W);let ot=Gt.enabled===!0&&Gt.isPresenting===!0,it=D!==null&&(K===null||ot)&&D.begin(U,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(W),W=Gt.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,W,K),E=Rt.get(R,w.length),E.init(W),E.state.textureUnits=mt.getTextureUnits(),w.push(E),he.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),se.setFromProjectionMatrix(he,Kn,W.reversedDepth),be=this.localClippingEnabled,de=$t.init(this.clippingPlanes,be),L=Y.get(R,A.length),L.init(),A.push(L),Gt.enabled===!0&&Gt.isPresenting===!0){let Tt=U.xr.getDepthSensingMesh();Tt!==null&&Ni(Tt,W,-1/0,U.sortObjects)}Ni(R,W,0,U.sortObjects),L.finish(),k!==null&&k.updateLights(E.state.lightsArray),U.sortObjects===!0&&L.sort(Ut,te),Fe=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,Fe&&oe.addToRenderList(L,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&$t.beginShadows();let st=E.state.shadowsArray;if(jt.render(st,R,W),de===!0&&$t.endShadows(),(it&&D.hasRenderPass())===!1){let Tt=L.opaque,Ct=L.transmissive;if(E.setupLights(),W.isArrayCamera){let Vt=W.cameras;if(Ct.length>0)for(let Zt=0,Ft=Vt.length;Zt<Ft;Zt++){let ge=Vt[Zt];oi(Tt,Ct,R,ge)}Fe&&oe.render(R);for(let Zt=0,Ft=Vt.length;Zt<Ft;Zt++){let ge=Vt[Zt];Ls(L,R,ge,ge.viewport)}}else Ct.length>0&&oi(Tt,Ct,R,W),Fe&&oe.render(R),Ls(L,R,W)}K!==null&&z===0&&(mt.updateMultisampleRenderTarget(K),mt.updateRenderTargetMipmap(K)),it&&D.end(U),R.isScene===!0&&R.onAfterRender(U,R,W),Bt.resetDefaultState(),j=-1,lt=null,w.pop(),w.length>0?(E=w[w.length-1],mt.setTextureUnits(E.state.textureUnits),de===!0&&$t.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?L=A[A.length-1]:L=null,k!==null&&k.renderEnd()};function Ni(R,W,ot,it){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLightProbeGrid)E.pushLightProbeGrid(R);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(se)){it&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(he);let Tt=St.update(R),Ct=R.material;Ct.visible&&L.push(R,Tt,Ct,ot,Oe.z,null,W)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(se))){let Tt=St.update(R),Ct=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Oe.copy(Tt.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(he)),Array.isArray(Ct)){let Vt=Tt.groups;for(let Zt=0,Ft=Vt.length;Zt<Ft;Zt++){let ge=Vt[Zt],Wt=Ct[ge.materialIndex];Wt&&Wt.visible&&L.push(R,Tt,Wt,ot,Oe.z,ge,W)}}else Ct.visible&&L.push(R,Tt,Ct,ot,Oe.z,null,W)}}let Pt=R.children;for(let Tt=0,Ct=Pt.length;Tt<Ct;Tt++)Ni(Pt[Tt],W,ot,it)}function Ls(R,W,ot,it){let{opaque:st,transmissive:Pt,transparent:Tt}=R;E.setupLightsView(ot),de===!0&&$t.setGlobalState(U.clippingPlanes,ot),it&&I.viewport(J.copy(it)),st.length>0&&ai(st,W,ot),Pt.length>0&&ai(Pt,W,ot),Tt.length>0&&ai(Tt,W,ot),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function oi(R,W,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[it.id]===void 0){let Wt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[it.id]=new Cn(1,1,{generateMipmaps:!0,type:Wt?ri:Pn,minFilter:Qi,samples:Math.max(4,H.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[it.id],Tt=it.viewport||J;Pt.setSize(Tt.z*U.transmissionResolutionScale,Tt.w*U.transmissionResolutionScale);let Ct=U.getRenderTarget(),Vt=U.getActiveCubeFace(),Zt=U.getActiveMipmapLevel();U.setRenderTarget(Pt),U.getClearColor(zt),Ht=U.getClearAlpha(),Ht<1&&U.setClearColor(16777215,.5),U.clear(),Fe&&oe.render(ot);let Ft=U.toneMapping;U.toneMapping=ni;let ge=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),E.setupLightsView(it),de===!0&&$t.setGlobalState(U.clippingPlanes,it),ai(R,ot,it),mt.updateMultisampleRenderTarget(Pt),mt.updateRenderTargetMipmap(Pt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Pe=0,je=W.length;Pe<je;Pe++){let Ue=W[Pe],{object:r,geometry:h,material:u,group:m}=Ue;if(u.side===yn&&r.layers.test(it.layers)){let M=u.side;u.side=Tn,u.needsUpdate=!0,O(r,ot,it,h,u,m),u.side=M,u.needsUpdate=!0,Wt=!0}}Wt===!0&&(mt.updateMultisampleRenderTarget(Pt),mt.updateRenderTargetMipmap(Pt))}U.setRenderTarget(Ct,Vt,Zt),U.setClearColor(zt,Ht),ge!==void 0&&(it.viewport=ge),U.toneMapping=Ft}function ai(R,W,ot){let it=W.isScene===!0?W.overrideMaterial:null;for(let st=0,Pt=R.length;st<Pt;st++){let Tt=R[st],{object:Ct,geometry:Vt,group:Zt}=Tt,Ft=Tt.material;Ft.allowOverride===!0&&it!==null&&(Ft=it),Ct.layers.test(ot.layers)&&O(Ct,W,ot,Vt,Ft,Zt)}}function O(R,W,ot,it,st,Pt){k!==null&&st.isNodeMaterial&&k.setObject(R,st),R.onBeforeRender(U,W,ot,it,st,Pt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(U,W,ot,it,R,Pt),st.transparent===!0&&st.side===yn&&st.forceSinglePass===!1?(st.side=Tn,st.needsUpdate=!0,U.renderBufferDirect(ot,W,it,st,R,Pt),st.side=ji,st.needsUpdate=!0,U.renderBufferDirect(ot,W,it,st,R,Pt),st.side=yn):U.renderBufferDirect(ot,W,it,st,R,Pt),R.onAfterRender(U,W,ot,it,st,Pt)}function G(R,W,ot){W.isScene!==!0&&(W=Ve);let it=ft.get(R),st=E.state.lights,Pt=E.state.shadowsArray,Tt=st.state.version,Ct=It.getParameters(R,st.state,Pt,W,ot,E.state.lightProbeGridArray),Vt=It.getProgramCacheKey(Ct),Zt=it.programs;it.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,it.fog=W.fog;let Ft=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;it.envMap=At.get(R.envMap||it.environment,Ft),it.envMapRotation=it.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",bn),Zt=new Map,it.programs=Zt);let ge=Zt.get(Vt);if(ge!==void 0){if(it.currentProgram===ge&&it.lightsStateVersion===Tt)return ct(R,Ct),ge}else Ct.uniforms=It.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,ot,Ct),R.onBeforeCompile(Ct,U),ge=It.acquireProgram(Ct,Vt),Zt.set(Vt,ge),it.uniforms=Ct.uniforms;let Wt=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=$t.uniform),ct(R,Ct),it.needsLights=me(R),it.lightsStateVersion=Tt,it.needsLights&&(Wt.ambientLightColor.value=st.state.ambient,Wt.lightProbe.value=st.state.probe,Wt.sunLights.value=st.state.sun,Wt.sunLightShadows.value=st.state.sunShadow,Wt.directionalLights.value=st.state.directional,Wt.directionalLightShadows.value=st.state.directionalShadow,Wt.spotLights.value=st.state.spot,Wt.spotLightShadows.value=st.state.spotShadow,Wt.rectAreaLights.value=st.state.rectArea,Wt.ltc_1.value=st.state.rectAreaLTC1,Wt.ltc_2.value=st.state.rectAreaLTC2,Wt.pointLights.value=st.state.point,Wt.pointLightShadows.value=st.state.pointShadow,Wt.hemisphereLights.value=st.state.hemi,Wt.sunShadowMatrix.value=st.state.sunShadowMatrix,Wt.sunShadowCascade.value=st.state.sunShadowCascade,Wt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Wt.spotLightMatrix.value=st.state.spotLightMatrix,Wt.spotLightMap.value=st.state.spotLightMap,Wt.pointShadowMatrix.value=st.state.pointShadowMatrix),it.lightProbeGrid=E.state.lightProbeGridArray.length>0,it.currentProgram=ge,it.uniformsList=null,ge}function ht(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Mr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function ct(R,W){let ot=ft.get(R);ot.outputColorSpace=W.outputColorSpace,ot.batching=W.batching,ot.batchingColor=W.batchingColor,ot.instancing=W.instancing,ot.instancingColor=W.instancingColor,ot.instancingMorph=W.instancingMorph,ot.skinning=W.skinning,ot.morphTargets=W.morphTargets,ot.morphNormals=W.morphNormals,ot.morphColors=W.morphColors,ot.morphTargetsCount=W.morphTargetsCount,ot.numClippingPlanes=W.numClippingPlanes,ot.numIntersection=W.numClipIntersection,ot.vertexAlphas=W.vertexAlphas,ot.vertexTangents=W.vertexTangents,ot.toneMapping=W.toneMapping}function Q(R,W){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;S.setFromMatrixPosition(W.matrixWorld);for(let ot=0,it=R.length;ot<it;ot++){let st=R[ot];if(st.texture!==null&&st.boundingBox.containsPoint(S))return st}return null}function dt(R,W,ot,it,st){W.isScene!==!0&&(W=Ve),mt.resetTextureUnits();let Pt=W.fog,Tt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?W.environment:null,Ct=K===null?U.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:we.workingColorSpace,Vt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Zt=At.get(it.envMap||Tt,Vt),Ft=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ge=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Wt=!!ot.morphAttributes.position,Pe=!!ot.morphAttributes.normal,je=!!ot.morphAttributes.color,Ue=ni;it.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ue=U.toneMapping);let r=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,h=r!==void 0?r.length:0,u=ft.get(it),m=E.state.lights;if(de===!0&&(be===!0||R!==lt)){let Et=R===lt&&it.id===j;$t.setState(it,R,Et)}let M=!1;it.version===u.__version?(u.needsLights&&u.lightsStateVersion!==m.state.version||u.outputColorSpace!==Ct||st.isBatchedMesh&&u.batching===!1||!st.isBatchedMesh&&u.batching===!0||st.isBatchedMesh&&u.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&u.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&u.instancing===!1||!st.isInstancedMesh&&u.instancing===!0||st.isSkinnedMesh&&u.skinning===!1||!st.isSkinnedMesh&&u.skinning===!0||st.isInstancedMesh&&u.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&u.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&u.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&u.instancingMorph===!1&&st.morphTexture!==null||u.envMap!==Zt||it.fog===!0&&u.fog!==Pt||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==$t.numPlanes||u.numIntersection!==$t.numIntersection)||u.vertexAlphas!==Ft||u.vertexTangents!==ge||u.morphTargets!==Wt||u.morphNormals!==Pe||u.morphColors!==je||u.toneMapping!==Ue||u.morphTargetsCount!==h||!!u.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(M=!0):(M=!0,u.__version=it.version);let P=u.currentProgram;M===!0&&(P=G(it,W,st),k&&it.isNodeMaterial&&k.onUpdateProgram(it,P,u));let F=!1,$=!1,Z=!1,rt=P.getUniforms(),bt=u.uniforms;if(I.useProgram(P.program)&&(F=!0,$=!0,Z=!0),it.id!==j&&(j=it.id,$=!0),u.needsLights){let Et=Q(E.state.lightProbeGridArray,st);u.lightProbeGrid!==Et&&(u.lightProbeGrid=Et,$=!0)}if(F||lt!==R){I.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),rt.setValue(nt,"projectionMatrix",R.projectionMatrix),rt.setValue(nt,"viewMatrix",R.matrixWorldInverse);let Kt=rt.map.cameraPosition;Kt!==void 0&&Kt.setValue(nt,Ie.setFromMatrixPosition(R.matrixWorld)),H.logarithmicDepthBuffer&&rt.setValue(nt,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&rt.setValue(nt,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,$=!0,Z=!0)}if(u.needsLights&&(m.state.sunShadowMap.length>0&&rt.setValue(nt,"sunShadowMap",m.state.sunShadowMap,mt),m.state.directionalShadowMap.length>0&&rt.setValue(nt,"directionalShadowMap",m.state.directionalShadowMap,mt),m.state.spotShadowMap.length>0&&rt.setValue(nt,"spotShadowMap",m.state.spotShadowMap,mt),m.state.pointShadowMap.length>0&&rt.setValue(nt,"pointShadowMap",m.state.pointShadowMap,mt)),st.isSkinnedMesh){rt.setOptional(nt,st,"bindMatrix"),rt.setOptional(nt,st,"bindMatrixInverse");let Et=st.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),rt.setValue(nt,"boneTexture",Et.boneTexture,mt))}st.isBatchedMesh&&(rt.setOptional(nt,st,"batchingTexture"),rt.setValue(nt,"batchingTexture",st._matricesTexture,mt),rt.setOptional(nt,st,"batchingIdTexture"),rt.setValue(nt,"batchingIdTexture",st._indirectTexture,mt),rt.setOptional(nt,st,"batchingColorTexture"),st._colorsTexture!==null&&rt.setValue(nt,"batchingColorTexture",st._colorsTexture,mt));let _t=ot.morphAttributes;if((_t.position!==void 0||_t.normal!==void 0||_t.color!==void 0)&&et.update(st,ot,P),($||u.receiveShadow!==st.receiveShadow)&&(u.receiveShadow=st.receiveShadow,rt.setValue(nt,"receiveShadow",st.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&W.environment!==null&&(bt.envMapIntensity.value=W.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=wb()),$){if(rt.setValue(nt,"toneMappingExposure",U.toneMappingExposure),u.needsLights&&Xt(bt,Z),Pt&&it.fog===!0&&Yt.refreshFogUniforms(bt,Pt),Yt.refreshMaterialUniforms(bt,it,gt,ut,E.state.transmissionRenderTarget[R.id]),u.needsLights&&u.lightProbeGrid){let Et=u.lightProbeGrid;bt.probesSH.value=Et.texture,bt.probesMin.value.copy(Et.boundingBox.min),bt.probesMax.value.copy(Et.boundingBox.max),bt.probesResolution.value.copy(Et.resolution)}Mr.upload(nt,ht(u),bt,mt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Mr.upload(nt,ht(u),bt,mt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&rt.setValue(nt,"center",st.center),rt.setValue(nt,"modelViewMatrix",st.modelViewMatrix),rt.setValue(nt,"normalMatrix",st.normalMatrix),rt.setValue(nt,"modelMatrix",st.matrixWorld),it.uniformsGroups!==void 0){let Et=it.uniformsGroups;for(let Kt=0,ue=Et.length;Kt<ue;Kt++){let xe=Et[Kt];wt.update(xe,P),wt.bind(xe,P)}}return P}function Xt(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function me(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,W,ot){let it=ft.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),ft.get(R.texture).__webglTexture=W,ft.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let ot=ft.get(R);ot.__webglFramebuffer=W,ot.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ot=0){K=R,q=W,z=ot;let it=null,st=!1,Pt=!1;if(R){let Ct=ft.get(R);if(Ct.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(nt.FRAMEBUFFER,Ct.__webglFramebuffer),J.copy(R.viewport),Mt.copy(R.scissor),pt=R.scissorTest,I.viewport(J),I.scissor(Mt),I.setScissorTest(pt),j=-1;return}else if(Ct.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Ct.__hasExternalTextures)mt.rebindTextures(R,ft.get(R.texture).__webglTexture,ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ft=R.depthTexture;if(Ct.__boundDepthTexture!==Ft){if(Ft!==null&&ft.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let Vt=R.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Pt=!0);let Zt=ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?it=Zt[W][ot]:it=Zt[W],st=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?it=ft.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?it=Zt[ot]:it=Zt,J.copy(R.viewport),Mt.copy(R.scissor),pt=R.scissorTest}else J.copy(Ot).multiplyScalar(gt).floor(),Mt.copy(ce).multiplyScalar(gt).floor(),pt=ve;if(ot!==0&&(it=V),I.bindFramebuffer(nt.FRAMEBUFFER,it)&&I.drawBuffers(R,it),I.viewport(J),I.scissor(Mt),I.setScissorTest(pt),st){let Ct=ft.get(R.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ct.__webglTexture,ot)}else if(Pt){let Ct=W;for(let Vt=0;Vt<R.textures.length;Vt++){let Zt=ft.get(R.textures[Vt]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+Vt,Zt.__webglTexture,ot,Ct)}}else if(R!==null&&ot!==0){let Ct=ft.get(R.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Ct.__webglTexture,ot)}j=-1};function vt(R){let W=ft.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=H.textureFormatReadable(R.format),W.__typeReadable=H.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,ot,it,st,Pt,Tt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Vt=Vt[Tt]),Vt){I.bindFramebuffer(nt.FRAMEBUFFER,Vt);try{let Zt=R.textures[Ct],Ft=Zt.format,ge=Zt.type;R.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Ct);let Wt=vt(Zt);if(Wt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-it&&ot>=0&&ot<=R.height-st&&nt.readPixels(W,ot,it,st,Dt.convert(Ft),Dt.convert(ge),Pt)}finally{let Zt=K!==null?ft.get(K).__webglFramebuffer:null;I.bindFramebuffer(nt.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(R,W,ot,it,st,Pt,Tt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Vt=Vt[Tt]),Vt)if(W>=0&&W<=R.width-it&&ot>=0&&ot<=R.height-st){I.bindFramebuffer(nt.FRAMEBUFFER,Vt);let Zt=R.textures[Ct],Ft=Zt.format,ge=Zt.type;R.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Ct);let Wt=vt(Zt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,Pe),nt.bufferData(nt.PIXEL_PACK_BUFFER,Pt.byteLength,nt.STREAM_READ),nt.readPixels(W,ot,it,st,Dt.convert(Ft),Dt.convert(ge),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);let je=K!==null?ft.get(K).__webglFramebuffer:null;I.bindFramebuffer(nt.FRAMEBUFFER,je);let Ue=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await np(nt,Ue,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,Pe),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,Pt),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(Pe),nt.deleteSync(Ue),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ot=0){let it=Math.pow(2,-ot),st=Math.floor(R.image.width*it),Pt=Math.floor(R.image.height*it),Tt=W!==null?W.x:0,Ct=W!==null?W.y:0;mt.setTexture2D(R,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,ot,0,0,Tt,Ct,st,Pt),I.unbindTexture()},this.copyTextureToTexture=function(R,W,ot=null,it=null,st=0,Pt=0){let Tt,Ct,Vt,Zt,Ft,ge,Wt,Pe,je,Ue=R.isCompressedTexture?R.mipmaps[Pt]:R.image;if(ot!==null)Tt=ot.max.x-ot.min.x,Ct=ot.max.y-ot.min.y,Vt=ot.isBox3?ot.max.z-ot.min.z:1,Zt=ot.min.x,Ft=ot.min.y,ge=ot.isBox3?ot.min.z:0;else{let bt=Math.pow(2,-st);Tt=Math.floor(Ue.width*bt),Ct=Math.floor(Ue.height*bt),R.isDataArrayTexture?Vt=Ue.depth:R.isData3DTexture?Vt=Math.floor(Ue.depth*bt):Vt=1,Zt=0,Ft=0,ge=0}it!==null?(Wt=it.x,Pe=it.y,je=it.z):(Wt=0,Pe=0,je=0);let r=Dt.convert(W.format),h=Dt.convert(W.type),u;W.isData3DTexture?(mt.setTexture3D(W,0),u=nt.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(mt.setTexture2DArray(W,0),u=nt.TEXTURE_2D_ARRAY):(mt.setTexture2D(W,0),u=nt.TEXTURE_2D),I.activeTexture(nt.TEXTURE0),I.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,W.flipY),I.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),I.pixelStorei(nt.UNPACK_ALIGNMENT,W.unpackAlignment);let m=I.getParameter(nt.UNPACK_ROW_LENGTH),M=I.getParameter(nt.UNPACK_IMAGE_HEIGHT),P=I.getParameter(nt.UNPACK_SKIP_PIXELS),F=I.getParameter(nt.UNPACK_SKIP_ROWS),$=I.getParameter(nt.UNPACK_SKIP_IMAGES);I.pixelStorei(nt.UNPACK_ROW_LENGTH,Ue.width),I.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Ue.height),I.pixelStorei(nt.UNPACK_SKIP_PIXELS,Zt),I.pixelStorei(nt.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(nt.UNPACK_SKIP_IMAGES,ge);let Z=R.isDataArrayTexture||R.isData3DTexture,rt=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let bt=ft.get(R),_t=ft.get(W),Et=ft.get(bt.__renderTarget),Kt=ft.get(_t.__renderTarget);I.bindFramebuffer(nt.READ_FRAMEBUFFER,Et.__webglFramebuffer),I.bindFramebuffer(nt.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ue=0;ue<Vt;ue++)Z&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ft.get(R).__webglTexture,st,ge+ue),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ft.get(W).__webglTexture,Pt,je+ue)),nt.blitFramebuffer(Zt,Ft,Tt,Ct,Wt,Pe,Tt,Ct,nt.DEPTH_BUFFER_BIT,nt.NEAREST);I.bindFramebuffer(nt.READ_FRAMEBUFFER,null),I.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||ft.has(R)){let bt=ft.get(R),_t=ft.get(W);I.bindFramebuffer(nt.READ_FRAMEBUFFER,B),I.bindFramebuffer(nt.DRAW_FRAMEBUFFER,X);for(let Et=0;Et<Vt;Et++)Z?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,bt.__webglTexture,st,ge+Et):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,bt.__webglTexture,st),rt?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,_t.__webglTexture,Pt,je+Et):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,_t.__webglTexture,Pt),st!==0?nt.blitFramebuffer(Zt,Ft,Tt,Ct,Wt,Pe,Tt,Ct,nt.COLOR_BUFFER_BIT,nt.NEAREST):rt?nt.copyTexSubImage3D(u,Pt,Wt,Pe,je+Et,Zt,Ft,Tt,Ct):nt.copyTexSubImage2D(u,Pt,Wt,Pe,Zt,Ft,Tt,Ct);I.bindFramebuffer(nt.READ_FRAMEBUFFER,null),I.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else rt?R.isDataTexture||R.isData3DTexture?nt.texSubImage3D(u,Pt,Wt,Pe,je,Tt,Ct,Vt,r,h,Ue.data):W.isCompressedArrayTexture?nt.compressedTexSubImage3D(u,Pt,Wt,Pe,je,Tt,Ct,Vt,r,Ue.data):nt.texSubImage3D(u,Pt,Wt,Pe,je,Tt,Ct,Vt,r,h,Ue):R.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,Pt,Wt,Pe,Tt,Ct,r,h,Ue.data):R.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,Pt,Wt,Pe,Ue.width,Ue.height,r,Ue.data):nt.texSubImage2D(nt.TEXTURE_2D,Pt,Wt,Pe,Tt,Ct,r,h,Ue);I.pixelStorei(nt.UNPACK_ROW_LENGTH,m),I.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,M),I.pixelStorei(nt.UNPACK_SKIP_PIXELS,P),I.pixelStorei(nt.UNPACK_SKIP_ROWS,F),I.pixelStorei(nt.UNPACK_SKIP_IMAGES,$),Pt===0&&W.generateMipmaps&&nt.generateMipmap(u),I.unbindTexture()},this.initRenderTarget=function(R){ft.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),I.unbindTexture()},this.resetState=function(){q=0,z=0,K=null,I.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}});function As(n,t){let e=0;for(let i of t)Mi(n,i)&&(e+=Qe(i)>0?1:-1);return e>0}function Eu(n){let t=Tu(n);return Tb(t)}function Tu(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?an(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],o=new Map;for(let p of t){let x=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?fn(p.loops,ye(p.loops,-p.tool.diameter)):p.loops:null;if(!x?.length)continue;let v=Math.max(0,p.zBottom);o.set(v,[...o.get(v)||[],...x])}let c=[...o.keys()].sort((p,x)=>p-x),l=[],a=[];for(let p of c){let x=an(o.get(p)),v=en(fa(fn(x,a),s),.01);p>0&&v.length&&l.push({z:p,region:v}),a=an([...a,...x])}let f=an(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?an([...o.values()].flat().filter(p=>As(p[0],f))):[],g=en(an([...fn(s,a),...fn(f,d)]),.01);return l.push({z:e,region:g}),l}function Vp(n){let t=[];for(let e of n.ops){if(e.enabled===!1)continue;let i=e.tool.diameter;e.kind==="cutout"?t.push(...fn(ye(e.region,i),e.region)):e.kind==="inside"?t.push(...fn(e.loops,ye(e.loops,-i))):e.kind==="pocket"&&t.push(...e.region)}return an(t)}function Tb(n){let t=o=>{for(let c of n)if(As(o,c.region))return c.z;return 0},e=[],i=[],s=(o,c,l)=>(e.push(o,c,l),e.length/3-1);for(let o of n)for(let[c,...l]of $n(o.region)){let a=v=>v.map(([b,y])=>new Jt(b,y)),f=a(c),d=l.map(a),g=No.triangulateShape(f,d),p=[...f,...d.flat()],x=e.length/3;for(let v of p)e.push(v.x,v.y,o.z);for(let v of g)i.push(x+v[0],x+v[1],x+v[2]);for(let v of[c,...l])for(let b=0;b<v.length;b++){let y=v[b],_=v[(b+1)%v.length],T=_[0]-y[0],C=_[1]-y[1],S=Math.hypot(T,C);if(S<1e-9)continue;let L=(y[0]+_[0])/2,E=(y[1]+_[1])/2,A=C/S*.05,w=-T/S*.05,D=As([L+A,E+w],o.region)?[L-A,E-w]:[L+A,E+w],U=t(D);if(U>=o.z-1e-6)continue;let N=s(y[0],y[1],o.z),k=s(_[0],_[1],o.z),V=s(_[0],_[1],U),B=s(y[0],y[1],U);i.push(N,k,V,N,V,B)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var Au=ae(()=>{na();to()});function Xn(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,o)=>n-(o+1)*(n-t)/i)}function Cs(n,t,e,i,s,o,c){let l=[...t.breaks(e,i),i];if(c)for(let f of c.edges(e,i))l.push(f);l.sort((f,d)=>f-d);let a=e;for(let f of l){if(f-a<1e-9)continue;let d=(a+f)/2,g=c&&c.inside(d)?c.top:-1/0,[p,x]=t.at(a),v=Math.max(s(a),g),b=n.at;b&&(Math.abs(b.z-v)>1e-6||Math.abs(b.x-p)>1e-6||Math.abs(b.y-x)>1e-6)&&n.feed(p,x,v,o);let[y,_]=t.at(f);n.feed(y,_,Math.max(s(f),g),o),a=f}}function Ib(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,o=n.p;for(let c=0;c<o.length;c++){let[l,a]=o[c],[f,d]=o[(c+1)%o.length],g=l*d-f*a;e+=g,i+=(l+f)*g,s+=(a+d)*g}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[c,l]of o)if(Math.hypot(c-i,l-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Rb(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Ib(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function Sc(n,t,e,i,s,o,c){let l=Math.tan(o.rampAngle*Math.PI/180),a=t.length<1?l:Rb(t,o),f=a>l*1.001,d=Math.max(0,(i-s)/a);if(t.length<1||d<1e-6||a>1){let[x,v]=t.at(e),b=f?Xn(i,s,o.stepdown):[s];for(let y of b)n.feed(x,v,c&&c.inside(e)?Math.max(y,c.top):y,f?Math.min(o.plunge,o.feed):o.plunge),Cs(n,t,e,e+t.length,()=>y,o.feed,c);return e}let g=f?Math.max(1,Math.min(o.feed,Math.round(o.plunge*Math.sqrt(1+a*a)/a))):Math.min(o.feed,o.plunge*2),p=e+d;return Cs(n,t,e,p,x=>i-(x-e)/d*(i-s),g,c),Cs(n,t,p,p+t.length,()=>s,o.feed,c),p}function Lb(n,t,e,i){let s=[];for(let o=t,c=0;c<500;o+=e,c++){let l=hi(en(ye(n,-o,i),.001),.005);if(!l.length)break;s.push(l)}return s}function Nb(n){let t=n.map((s,o)=>s.map(c=>({loop:c,depth:o,kids:[]})));for(let s=1;s<t.length;s++)for(let o of t[s])(t[s-1].find(l=>Mi(o.loop[0],l.loop)&&Math.sign(Qe(l.loop))===Math.sign(Qe(o.loop)))||t[s-1].find(l=>Mi(o.loop[0],l.loop))||t[0][0]).kids.push(o);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let o of s.kids)i(o);e[e.length-1].push(s.loop)};for(let s of t[0]||[])Qe(s.loop)>0&&i(s);for(let s of t[0]||[])Qe(s.loop)<=0&&!t[0].some(o=>o.kids.includes(s))&&i(s);return e}function Er(n,t){let e=0;for(let i of t)Mi(n,i)&&(e+=Qe(i)>0?1:-1);return e>0}function Db(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let o=s/i;if(!Er([n[0]+(t[0]-n[0])*o,n[1]+(t[1]-n[1])*o],e))return!1}return!0}function Mc(n,t,e,i,s,o,c,l=null,a=null){let f=Math.min(i.stepover,e*.95),d=Lb(t,e+c,f,c>=.2?.05:void 0);if(!d.length)return;let g=ye(t,-(e+c)+.01),p=Nb(d),x=s;for(let v of Xn(s,o,i.stepdown)){for(let b of p){let y=new Wn(b[0]),[_,T]=y.at(0);n.goTo(_,T,Math.max(x,a?a(_,T):x)),n.feed(_,T,x,i.plunge);let C=Sc(n,y,0,x,v,i);for(let S=1;S<b.length;S++){let L=y.at(C),E=new Wn(b[S]),A=E.nearest(L);if(!Db(L,E.at(A),g)){[_,T]=E.at(A);let w=n.travel?Math.max(x+1,Math.min(l??1/0,n.travel({x:L[0],y:L[1]},{x:_,y:T}))):l??x+1;n.rapid(L[0],L[1],w),n.rapid(_,T,w);let D=Math.max(x,a?a(_,T):x)+1;w>D&&n.rapid(_,T,D),n.feed(_,T,v,i.plunge)}Cs(n,E,A,A+E.length,()=>v,i.feed),y=E,C=A}}x=v}n.retract()}function Gp(n,t,e,i,s,o,c){let l=hi(en(ye(t,-e),.001),.005);for(let a of l){let f=new Wn(a),[d,g]=f.at(0);n.goTo(d,g,s);for(let p of Xn(s,o,c))n.feed(d,g,p,i.plunge),Cs(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function Ob(n,t,e,i,s,o,c,l){let a=e?ye(e,-(i-.05)):null,f=e?ye(e,-(i+.05)):null,d=g=>!e||Er(g,a)&&!Er(g,f);for(let g of hi(en(ye(t,-(i+.02)),.001),.005)){let p=new Wn(g),x=Math.max(8,Math.ceil(p.length/.5)),v=Array.from({length:x},(_,T)=>d(p.at(T/x*p.length)));if(!v.some(Boolean))continue;let b=v.every(Boolean),y=b?0:v.indexOf(!1);for(let _=0;_<x;_++){let T=(y+_)%x;if(!v[T]||!b&&v[(T-1+x)%x])continue;let C=T;for(;C-T<x-1&&v[(C+1)%x];)C++;let S=T/x*p.length,L=b?S+p.length:(C+1)/x*p.length,[E,A]=p.at(S);if(n.goTo(E,A,Math.max(o,l(E,A))),n.feed(E,A,c,s.plunge),Cs(n,p,S,L,()=>c,s.feed*.9),n.retract(),b)break}}}function Fb(n,t,e){for(let i of t)for(let s of wr(i.loops.map(o=>[o]),n.at).map(o=>o[0])){let o=new Wn(s.slice().reverse()),c=Math.max(8,Math.ceil(o.length/.25)),l=Array.from({length:c},(d,g)=>{let p=o.at(g/c*o.length);return!Er(p,i.bad)&&(!i.keep||Er(p,i.keep))});if(!l.some(Boolean))continue;let a=l.every(Boolean),f=a?0:l.indexOf(!1);for(let d=0;d<c;d++){let g=(f+d)%c;if(!l[g]||!a&&l[(g-1+c)%c])continue;let p=g;for(;p-g<c-1&&l[(p+1)%c];)p++;let x=g/c*o.length,v=a?x+o.length:p/c*o.length;if(!a&&v-x<.5)continue;let[b,y]=o.at(x);for(let _ of Xn(i.z,i.z-i.depth,e.stepdown))a?(!n.at||Math.hypot(n.at.x-b,n.at.y-y)>1e-6)&&n.goTo(b,y,i.z):n.goTo(b,y,i.z),n.feed(b,y,_,e.plunge),Cs(n,o,x,v,()=>_,e.feed),a||n.retract();if(n.retract(),a)break}}}function Ub(n,t,e,i,s,o,c){let l=en(fn(t,ye(ye(t,-i),i)),.01);if(!l.length)return;let a=ye(l,e+.5);for(let f of hi(en(ye(t,-e),.001),.005)){let d=new Wn(f),g=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:g},(v,b)=>a.some(y=>Mi(d.at(b/g*d.length),y)));if(p.every(Boolean)){Gp(n,t,e,s,o,c,s.stepdown);return}let x=p.indexOf(!1);for(let v=0;v<g;v++){let b=(x+v)%g;if(!p[b]||p[(b-1+g)%g])continue;let y=b;for(;p[(y+1)%g]&&y-b<g;)y++;let _=b/g*d.length,T=(y+1)/g*d.length,[C,S]=d.at(_);n.goTo(C,S,o);let L=!0;for(let E of Xn(o,c,s.stepdown)){let A=[...d.breaks(_,T),T],w=L?A:[...A.slice(0,-1).reverse(),_],[D,U]=d.at(L?_:T);n.feed(D,U,E,s.plunge);for(let N of w){let[k,V]=d.at(N);n.feed(k,V,E,s.feed)}L=!L}n.retract()}}}function Bb(n,t,e,i,s,o){let c=Math.min(i.stepover,e*1.6),l=t.minX-e-2,a=t.maxX+e+2;for(let f of Xn(s,o,i.stepdown)){let d=t.minY+e*.6;n.goTo(l,d,s),n.feed(l,d,f,i.plunge);let g=1;for(;n.feed(g>0?a:l,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+c,t.maxY-e*.6),n.feed(g>0?a:l,d,f,i.feed),g=-g}n.retract()}function kb(n,t,e,i){let s=t.thread,o=t.tool.cut??t.tool.diameter,c=Math.max(0,(s.major-o)/2),l=s.pitch,a=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let g=n.at||d[0],p=0;d.forEach((v,b)=>{Math.hypot(v.x-g.x,v.y-g.y)<Math.hypot(d[p].x-g.x,d[p].y-g.y)&&(p=b)});let[x]=d.splice(p,1);n.goTo(x.x,x.y,t.zTop);for(let v of Hp[i]||Hp.balanced){let b=c*v;n.feed(x.x,x.y,t.zTop,e.plunge),n.feed(x.x,x.y,s.zLow,e.plunge);let y=s.zLow;for(let A=1;A<=f/2;A++){let w=Math.PI+Math.PI*A/(f/2);y=s.zLow+l/4*(A/(f/2)),n.feed(x.x+b/2+b/2*Math.cos(w),x.y+a*(b/2)*Math.sin(w),y,e.feed)}let _=(s.zHigh-y)/l,T=Math.max(1,Math.ceil(_*f)),C=0;for(let A=1;A<=T;A++)C=2*Math.PI*_*A/T,n.feed(x.x+b*Math.cos(C),x.y+a*b*Math.sin(C),y+l*C/(2*Math.PI),e.feed);let S=y+l*_,L=x.x+b/2*Math.cos(C),E=x.y+a*(b/2)*Math.sin(C);for(let A=1;A<=f/2;A++){let w=C+Math.PI*A/(f/2);n.feed(L+b/2*Math.cos(w),E+a*(b/2)*Math.sin(w),Math.min(t.zTop,S+l/4*(A/(f/2))),e.feed)}}n.feed(x.x,x.y,t.zTop,e.feed),n.retract()}}function zb(n,t,e,i,s,o){let c=t.slice();for(;c.length;){let l=n.at||c[0],a=0;c.forEach((x,v)=>{Math.hypot(x.x-l.x,x.y-l.y)<Math.hypot(c[a].x-l.x,c[a].y-l.y)&&(a=v)});let[f]=c.splice(a,1),d=Math.max(0,f.d/2-e),g=Math.max(1,Math.ceil((s-o)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let x=1;x<=(g+1)*p;x++){let v=2*Math.PI*x/p,b=Math.max(o,s-(s-o)*x/(g*p));n.feed(f.x+d*Math.cos(v),f.y+d*Math.sin(v),b,i.feed)}n.feed(f.x,f.y,o,i.feed),n.retract()}}function Vb(n,t,e,i,s,o){let c=Math.max(.5,o*1.5);for(let l of t){n.goTo(l.x,l.y,i);let a=i;for(;a>s+1e-6;){let f=Math.max(s,a-c);a<i&&n.rapid(l.x,l.y,a+.5),n.feed(l.x,l.y,f,e.plunge),n.rapid(l.x,l.y,i+1),a=f}n.retract()}}function Xp(n,t,e,i){let s=Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!s)return null;let o=t.tabs.length??ui(t.material).length,c=2*e+o,l=Array.from({length:s},(f,d)=>{let g=(d+.5)/s*n;return[g-c/2,g+c/2]}),a=n;return{top:i+(t.tabs.height??ui(t.material).height),inside:f=>{let d=(f%a+a)%a;return l.some(([g,p])=>d>g&&d<p)},edges:(f,d)=>{let g=[];for(let p=Math.floor(f/a);p*a<=d;p++)for(let[x,v]of l)for(let b of[x,v]){let y=p*a+b;y>f&&y<d&&g.push(y)}return g}}}function Wp(n,t,e){if(!e.tabs.enabled)return[];let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of $n(n).map(c=>c[0]))for(let c of hi(en(ye([o],t),.001),.005).filter(l=>Qe(l)>0)){let l=new Wn(c.slice().reverse());for(let a=0;a<i;a++)s.push(l.at((a+.5)/i*l.length))}return s}function Hb(n,t,e,i,s,o,c,l){let a=[{off:e+l,fd:i}];l>0&&a.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});for(let f of a)for(let d of $n(t).map(g=>g[0])){let g=hi(en(ye([d],f.off),.001),.005).filter(p=>Qe(p)>0);for(let p of g){let x=new Wn(p.slice().reverse()),v=Xp(x.length,c,e,0),[b,y]=x.at(0);n.goTo(b,y,s),n.feed(b,y,s,i.plunge);let _=0,T=s,C=f.finish?Xn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Xn(s,o,i.stepdown);for(let S of C)_=Sc(n,x,_,T,S,f.fd,v),T=S;n.retract()}}}function Gb(n,t,e,i,s,o,c,l,a){let f={...c,tabs:{...c.tabs,enabled:!!a}},d=[{off:e+l,fd:i}];l>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let g=new Set;for(let p of d)for(let x of wr(t.map(v=>[Qe(v)<0?v.slice().reverse():v]),n.at).map(v=>v[0])){let v=hi(en(ye([x],-p.off),.001),.005).filter(b=>Qe(b)>0);!p.finish&&v.length&&g.add(x);for(let b of v){let y=new Wn(b),_=Xp(y.length,f,e,0),[T,C]=y.at(0);n.goTo(T,C,s),n.feed(T,C,s,i.plunge);let S=0,L=s,E=p.finish&&g.has(x)?Xn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Xn(s,o,i.stepdown);for(let A of E)S=Sc(n,y,S,L,A,p.fd,_),L=A;n.retract()}}}function Xb(n,t,e,i,s){let o=t.slice();for(;o.length;){let c=n.at||{x:o[0].pts[0][0],y:o[0].pts[0][1]},l=0,a=!1,f=1/0;o.forEach((p,x)=>{let v=p.pts[0],b=p.pts[p.pts.length-1],y=Math.hypot(v[0]-c.x,v[1]-c.y),_=p.closed?1/0:Math.hypot(b[0]-c.x,b[1]-c.y);Math.min(y,_)<f&&(f=Math.min(y,_),l=x,a=_<y)});let[d]=o.splice(l,1),g=a?d.pts.slice().reverse():d.pts;if(d.closed){let p=new Wn(g[0][0]===g.at(-1)[0]&&g[0][1]===g.at(-1)[1]?g.slice(0,-1):g),[x,v]=p.at(0);n.goTo(x,v,i),n.feed(x,v,i,e.plunge);let b=0,y=i;for(let _ of Xn(i,s,e.stepdown))b=Sc(n,p,b,y,_,e),y=_}else{let p=g;n.goTo(p[0][0],p[0][1],i);for(let x of Xn(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],x,e.plunge);for(let[v,b]of p.slice(1))n.feed(v,b,x,e.feed);p=p.slice().reverse()}}n.retract()}}function Wb(n,t,e){let i=t.diameter/2,s=n.cell,o=t.kind==="ball",c=s*Math.SQRT1_2,l=Math.ceil((i+c)/s),a=S=>o?i-Math.sqrt(Math.max(0,i*i-S*S)):0,f=[];for(let S=-l;S<=l;S++)for(let L=-l;L<=l;L++){let E=Math.max(0,Math.hypot(L,S)*s-c);E<=i+1e-9&&f.push(L,S,a(E))}let{nx:d,ny:g,h:p,x0:x,y0:v}=n,b={r:i,c:s,n:l,zFloor:e,x:S=>x+S*s,y:S=>v+S*s};b.drop=(S,L)=>{let E=-1/0;for(let A=0;A<f.length;A+=3){let w=S+f[A],D=L+f[A+1];if(w<0||D<0||w>=d||D>=g)continue;let U=p[D*d+w]-f[A+2];U>E&&(E=U)}return E===-1/0?null:Math.max(E,e)},b.dropAt=(S,L)=>{let E=(S-x)/s,A=(L-v)/s,w=(i+c)/s,D=-1/0;for(let U=Math.max(0,Math.ceil(A-w));U<=Math.min(g-1,Math.floor(A+w));U++)for(let N=Math.max(0,Math.ceil(E-w));N<=Math.min(d-1,Math.floor(E+w));N++){let k=Math.max(0,Math.hypot(N-E,U-A)*s-c);if(k>i)continue;let V=p[U*d+N]-a(k);V>D&&(D=V)}return D===-1/0?null:Math.max(D,e)},b.underAt=(S,L)=>{let E=(S-x)/s,A=(L-v)/s,w=(i+c)/s,D=e;for(let U=Math.max(0,Math.ceil(A-w));U<=Math.min(g-1,Math.floor(A+w));U++)for(let N=Math.max(0,Math.ceil(E-w));N<=Math.min(d-1,Math.floor(E+w));N++)p[U*d+N]>D&&(D=p[U*d+N]);return D};let y=1/0,_=-1,T=1/0,C=-1;for(let S=0;S<g;S++)for(let L=0;L<d;L++)p[S*d+L]!==-1/0&&(L<y&&(y=L),L>_&&(_=L),S<T&&(T=S),S>C&&(C=S));return b.box=_<0?null:{i0:Math.max(0,y-l),i1:Math.min(d-1,_+l),j0:Math.max(0,T-l),j1:Math.min(g-1,C+l)},b}function Yp(n,t,e,i,s,o){let c=e[0],l=n.at;if(l&&!l.r&&Math.hypot(c.x-l.x,c.y-l.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(c.x-l.x,c.y-l.y)/(t.c/2))),d=Math.max(l.z,c.z),g=!1;for(let p=1;p<f;p++){let x=p/f,v=t.dropAt(l.x+(c.x-l.x)*x,l.y+(c.y-l.y)*x)??t.zFloor;v>l.z+(c.z-l.z)*x+.001&&(g=!0,d=Math.max(d,v))}g&&(n.feed(l.x,l.y,d+.5,i.feed),n.feed(c.x,c.y,d+.5,i.feed)),n.feed(c.x,c.y,c.z,i.plunge)}else n.goTo(c.x,c.y,t.underAt(c.x,c.y)+o),n.feed(c.x,c.y,c.z,i.plunge);let a=c;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,a.z-f.z>Yb*Math.hypot(f.x-a.x,f.y-a.y)?i.plunge:i.feed),a=f}function qb(n,t,e,i,s,o,c,l=!0){let a=Wb(t,e,o);if(!a.box)return;let{r:f,c:d}=a,{i0:g,i1:p,j0:x,j1:v}=a.box,b=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,y=Math.max(1,Math.floor(Math.min(b,f)/d+1e-9)),_=3*y*d+1e-6,T=[];for(let C=x;C<=v;C+=y)T.push(C);T[T.length-1]!==v&&T.push(v),T.forEach((C,S)=>{let L=[],E=[];for(let A=g;A<=p;A++){let w=a.drop(A,C);if(w===null){E.length&&L.push(E),E=[];continue}E.push({x:a.x(A),y:a.y(C),z:w})}E.length&&L.push(E),S%2&&(L.reverse(),L.forEach(A=>A.reverse()));for(let A of L)Yp(n,a,$p(A,.005),i,_,c)}),l&&Zb(n,a,i,Math.min(b,f),_,c),n.retract()}function Zb(n,t,e,i,s,o){let{i0:l,i1:a,j0:f,j1:d}=t.box,g=Math.floor((a-l)/2)+1,p=Math.floor((d-f)/2)+1,x=new Float32Array(g*p),v=-1/0;for(let S=0;S<p;S++)for(let L=0;L<g;L++){let E=t.drop(l+L*2,f+S*2);x[S*g+L]=E===null?NaN:E,E!==null&&E>v&&(v=E)}let b=2*t.c,y=$b*b,_=S=>t.x(l+S*2),T=S=>t.y(f+S*2),C=new Uint8Array(g*p);for(let S=0;S+1<p;S++)for(let L=0;L+1<g;L++){let E=x[S*g+L],A=x[S*g+L+1],w=x[(S+1)*g+L],D=x[(S+1)*g+L+1];[E,A,w,D].some(Number.isNaN)||(Math.abs(E-A)>y||Math.abs(w-D)>y||Math.abs(E-w)>y||Math.abs(A-D)>y)&&(C[S*g+L]=1)}for(let S=v-i/2;S>t.zFloor+.05;S-=i){let L=new Map,E=[],A=(N,k,V)=>{let B=V?`h${N},${k}`:`v${N},${k}`;if(!L.has(B)){let X=x[k*g+N],q=V?x[k*g+N+1]:x[(k+1)*g+N],z=(S-X)/(q-X);L.set(B,{key:B,x:V?_(N)+z*b:_(N),y:V?T(k):T(k)+z*b,segs:[]})}return L.get(B)};for(let N=0;N+1<p;N++)for(let k=0;k+1<g;k++){if(!C[N*g+k])continue;let V=x[N*g+k]>S,B=x[N*g+k+1]>S,X=x[(N+1)*g+k]>S,q=x[(N+1)*g+k+1]>S,z=[];V!==B&&z.push(A(k,N,!0)),B!==q&&z.push(A(k+1,N,!1)),X!==q&&z.push(A(k,N+1,!0)),V!==X&&z.push(A(k,N,!1));for(let K=0;K+1<z.length;K+=2){let j=[z[K],z[K+1]];E.push(j),j[0].segs.push(j),j[1].segs.push(j)}}let w=new Set,D=[];for(let N of E){if(w.has(N))continue;w.add(N);let k=[N[0],N[1]];for(let V of[!1,!0])for(;;){let B=V?k[0]:k[k.length-1],X=B.segs.find(z=>!w.has(z));if(!X)break;w.add(X);let q=X[0]===B?X[1]:X[0];V?k.unshift(q):k.push(q)}k.length>=3&&D.push(k)}let U=n.at;for(;D.length;){let N=0,k=1/0,V=!1;D.forEach((q,z)=>{for(let[K,j]of[[q[0],!1],[q[q.length-1],!0]]){let lt=U?Math.hypot(K.x-U.x,K.y-U.y):0;lt<k&&(k=lt,N=z,V=j)}});let[B]=D.splice(N,1);V&&B.reverse();let X=B.map(q=>({x:q.x,y:q.y,z:Math.max(S,t.dropAt(q.x,q.y)??S)}));Yp(n,t,$p(X,.005),e,s,o),U=n.at}}}function $p(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,o]=i.pop(),c=n[s],l=n[o],a=l.x-c.x,f=l.y-c.y,d=l.z-c.z,g=a*a+f*f+d*d,p=-1,x=t;for(let v=s+1;v<o;v++){let b=n[v],y=g>0?((b.x-c.x)*a+(b.y-c.y)*f+(b.z-c.z)*d)/g:0,_=Math.hypot(c.x+a*y-b.x,c.y+f*y-b.y,c.z+d*y-b.z);_>x&&(x=_,p=v)}p>=0&&(e[p]=1,i.push([s,p],[p,o]))}return n.filter((s,o)=>e[o])}function Jb(n){let t=[],e=[];n.forEach((i,s)=>{let o=[];for(let c of $n(i.region)){let l=Qr([c[0]]),a=[...new Set(t.filter(d=>d.b.minX<l.maxX&&l.minX<d.b.maxX&&d.b.minY<l.maxY&&l.minY<d.b.maxY&&Kr(fa(d.last,c))>0).map(d=>d.spot))],f=a[0]||{parts:[]};a.length||e.push(f);for(let d of a.slice(1)){f.parts.push(...d.parts),e=e.filter(g=>g!==d);for(let g of[...t,...o])g.spot===d&&(g.spot=f)}f.parts.push({k:s,area:c}),o.push({k:s,b:l,last:c,spot:f})}t.length=0,t.push(...o)});for(let i of e)i.parts.sort((s,o)=>s.k-o.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function wr(n,t){let e=c=>{let l=Qr([c[0]]);return[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]},i=n.map(c=>({a:c,m:e(c)})),s=[],o=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let c=0;for(let a=1;a<i.length;a++)Math.hypot(i[a].m[0]-o[0],i[a].m[1]-o[1])<Math.hypot(i[c].m[0]-o[0],i[c].m[1]-o[1])&&(c=a);let[l]=i.splice(c,1);s.push(l.a),o=l.m}return s}function jb(n,t,e,i,s,o){let c=[...new Set(n.map(a=>a.z))].sort((a,f)=>f-a),l=o;for(let a of c){if(a<t-1e-6||!Er([i,s],Kb(n,a,e)))break;l=a}return Math.max(l,t)}function Kb(n,t,e){let i=n.filter(l=>Math.abs(l.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,o=n.inner.get(s);if(o&&o.n===i.length)return o.loops;let c=ye(an(i.flatMap(l=>l.area)),-e-Pb);return n.inner.set(s,{n:i.length,loops:c}),c}function qp(n){let t=n.stock.top+Ab,e=[],i=null,s=(zn[n.job.finish]||zn.balanced).allowance,c=n.ops.some(l=>l.kind==="face"&&l.enabled)?n.analysis.top:n.stock.top;for(let l of n.ops){let a=new Cu(t),f=l.kind!=="face"&&l.zTop>=n.analysis.top-1e-6?Math.max(l.zTop,c):l.zTop,d=l.tool.diameter/2,g={...l.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!l.tool.cut},p=Math.min(l.tool.fluteLength||1/0,3*l.tool.diameter);switch(l.kind){case"face":Bb(a,n.stock,d,g,f,l.zBottom);break;case"hole":if(l.bore){zb(a,l.centers,d,g,f,l.zBottom);break}case"pocket":case"step":for(let x of wr($n(l.region),a.at))Mc(a,x,d,g,f,l.zBottom,s),s>0&&Gp(a,x,d,g,f,l.zBottom,p);break;case"corners":{let x=n.ops.find(v=>v.id===l.after);Ub(a,l.region,d,x?x.tool.diameter/2:d*2,g,f,l.zBottom);break}case"rough3d":case"rest3d":{let x=l.kind==="rough3d"?l.allowance:0,v=b=>(y,_)=>jb(e,l.layers[b].zFrom,d,y,_,f);if(i||=new Pu(n.stock,c),a.travel=(b,y)=>i.over(b,y,d),l.kind==="rest3d"){for(let b of wr(Jb(l.layers),a.at))for(let{k:y,area:_}of b.parts){let T=l.layers[y],C=T.zFrom>=n.analysis.top-1e-6?f:T.zFrom;Mc(a,_,d,g,C,T.z,0,f+1,v(y));let S=ye(ye(_,-d),d);S.length&&l.enabled&&(e.push({zFrom:C,z:T.z,area:S}),i.layer(S,C,T.z))}a.travel=null,a.retract();break}l.layers.forEach((b,y)=>{let _=b.zFrom>=n.analysis.top-1e-6?f:b.zFrom;for(let C of wr($n(b.region),a.at))Mc(a,C,d,g,_,b.z,x,f+1,v(y));for(let C of wr($n(b.fresh||[]),a.at))Mc(a,C,d,g,f,b.z,x,f+1);x>0&&y&&Ob(a,b.exact||b.region,l.layers[y-1].exact||l.layers[y-1].region,d,g,_,b.z,v(y));let T=ye(ye([...b.region,...b.fresh||[]],-(d+x)),d);T.length&&l.enabled&&(e.push({zFrom:_,z:b.z,area:T}),i.layer(T,_,b.z))}),a.travel=null,a.retract();break}case"finish3d":qb(a,l.surface,l.tool,g,l.ridge,0,l.left??Cb,l.steep!==!1);break;case"drill":Vb(a,l.centers,g,f,l.zBottom,l.tool.diameter);break;case"thread":kb(a,l,g,n.job.finish);break;case"cutout":Hb(a,l.region,d,g,f,l.zBottom,l.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":Gb(a,l.loops,d,g,f,l.zBottom,n.job,s,l.tabs);break;case"online":Xb(a,l.lines,g,f,l.zBottom);break;case"chamfer":Fb(a,l.levels.map(x=>x.z>=n.analysis.top-1e-6?{...x,z:x.z+c-n.analysis.top}:x),g);break}l.moves=a.moves}return n}var Ab,Cb,Pb,Cu,Wn,Hp,Yb,$b,Pu,Iu=ae(()=>{to();so();Ab=3,Cb=3.5,Pb=.02;Cu=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,o=this.clearZ;s&&this.travel&&(o=Math.min(o,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,o),this.rapid(t,e,o),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},Wn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let o=this.p[s-1],c=this.p[s%this.p.length],l=this.s[s]-this.s[s-1]||1,a=(i-this.s[s-1])/l;return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}breaks(t,e){let i=[],s=this.length;for(let o=Math.floor(t/s);o*s<=e;o++)for(let c=0;c<this.p.length;c++){let l=o*s+this.s[c];l>t+1e-9&&l<e-1e-9&&i.push(l)}return i}nearest([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=(this.p[o][0]-t)**2+(this.p[o][1]-e)**2;c<s&&(s=c,i=this.s[o])}return i}};Hp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};Yb=Math.tan(70*Math.PI/180);$b=Math.tan(50*Math.PI/180);Pu=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=ye(t,-(s*Math.SQRT1_2+.02));for(let g=0;g<a;g++){let p=c+g*s,x=[];for(let v of d)for(let b=0;b<v.length;b++){let[y,_]=v[b],[T,C]=v[(b+1)%v.length];_<=p!=C<=p&&x.push(y+(p-_)/(C-_)*(T-y))}x.sort((v,b)=>v-b);for(let v=0;v+1<x.length;v+=2)for(let b=Math.max(0,Math.ceil((x[v]-o)/s));b<=Math.min(l-1,Math.floor((x[v+1]-o)/s));b++){let y=g*l+b;f[y]<=e+1e-6&&i<f[y]&&(f[y]=i)}}}over(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=(i+1.5*s)/s,g=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let x=0;x<=g;x++){let v=(t.x+(e.x-t.x)*x/g-o)/s,b=(t.y+(e.y-t.y)*x/g-c)/s;for(let y=Math.max(0,Math.ceil(b-d));y<=Math.min(a-1,Math.floor(b+d));y++)for(let _=Math.max(0,Math.ceil(v-d));_<=Math.min(l-1,Math.floor(v+d));_++)(_-v)**2+(y-b)**2<=d*d&&f[y*l+_]>p&&(p=f[y*l+_])}return p+1}}});function Tc(n){let t=n.flatMap(v=>v.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(v=>v[0])),i=Math.min(...t.map(v=>v[1])),s=Math.max(...t.map(v=>v[0])),o=Math.max(...t.map(v=>v[1])),c=n.map(v=>({...v,pts:v.pts.map(([b,y])=>[b-e,y-i])})),l=c.map(v=>v.closed&&v.pts.length>2&&Math.abs(Qe(Jp(v.pts)))>Ps?Qp(Jp(v.pts)):null),a=l.map(v=>v?Qe(v):0),f=c.map((v,b)=>{let y=v.pts[0],_=-1,T=0;return l.forEach((C,S)=>{!C||S===b||a[S]<=a[b]||!Mi(y,C)||(T++,(_<0||a[S]<a[_])&&(_=S))}),{parent:_,depth:T}}),d=l.map(v=>v?Qb(v):null),g=v=>c[v].layer??c[v].color,p=(v,b)=>d[v]&&d[b]&&g(v)===g(b)&&Math.hypot(d[v].x-d[b].x,d[v].y-d[b].y)<.05;f.forEach((v,b)=>{if(v.step=null,!d[b])return;let y=0,_=b;for(let C=v.parent;C>=0&&p(b,C);C=f[C].parent)y++,_=C;let T=f.some((C,S)=>C.parent===b&&p(b,S));(y||T)&&f[_].depth>0&&(v.step=y,v.last=!T,v.top=_)});let x=new Map;return f.forEach(v=>{v.top!==void 0&&v.step!==null&&x.set(v.top,(x.get(v.top)||0)+1)}),f.forEach(v=>{v.top!==void 0&&v.step!==null&&(v.of=x.get(v.top))}),{shapes:c,loops:l,areas:a,nest:f,circles:d,size:[s-e,o-i]}}function Qb(n){if(n.length<12)return null;let t=n.reduce((o,c)=>o+c[0],0)/n.length,e=n.reduce((o,c)=>o+c[1],0)/n.length,i=n.map(o=>Math.hypot(o[0]-t,o[1]-e)),s=i.reduce((o,c)=>o+c,0)/i.length;return s>0&&i.every(o=>Math.abs(o-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(Qe(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function tm(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function em(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...ui("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1},disabled:{},toolOverride:{}}}function Ru(n){let t=new Map,e=o=>Math.round(o*100)/100,i=new Set(n.shapes.map(o=>o.layer??o.color)).size>1;n.shapes.forEach((o,c)=>{let l=tm(n,c),a=n.nest[c],f=n.circles[c],d=i?`${o.layer??o.color}:`:"",g,p,x;if(!n.loops[c])g=`line:${d}`,p="line",x="line";else if(l==="outside"&&a.depth===0)g=`outline:${d}`,p="outline",x="outline";else if(f&&a.step!==null&&a.step!==void 0){let v=c;for(;n.nest[v].step>0;)v=n.nest[v].parent;let b=[];for(let y=v;y>=0;)b.push(e(2*n.circles[y].r)),y=n.nest.findIndex((T,C)=>T.parent===y&&n.nest[C].step===n.nest[y].step+1);g=`cb:${d}${b.join("/")}:${a.step}`,p="counterbore",x={d:2*f.r,sizes:b,step:a.step,last:a.last}}else if(f)g=`circle:${d}${e(2*f.r)}:${l}`,p="circle",x={d:2*f.r};else{let v=Qr([n.loops[c]]),b=v.maxX-v.minX,y=v.maxY-v.minY,_=Math.abs(n.areas[c]-b*y)<.01*b*y;g=`shape:${d}${e(b)}x${e(y)}:${Math.round(n.areas[c])}:${l}`,p=_?"rect":"shape",x={w:b,h:y}}t.has(g)||t.set(g,{key:g,kind:p,label:x,layer:i?o.layer??o.color:null,idx:[],cut:l}),t.get(g).idx.push(c)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((o,c)=>s[o.kind]-s[c.kind]||(c.label?.d||0)-(o.label?.d||0)||o.key.localeCompare(c.key))}function Ar(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function is(n,t,e,i=null){let s=n.shapes[e],o=t.shapes?.[e]||i&&t.groups?.[i.get(e)],c=t.layers?.[s.layer??s.color],l=o?.cut||c?.cut||tm(n,e),a=n.nest[e],f=l==="pocket"&&a.step!==null&&a.step!==void 0,d=t.stock?.thickness,g=()=>{let x=t.depths.pocket*(a.step+1);return d>0?Math.min(x,d*(a.step+1)/(a.of||2)):x},p=o?.depth!==void 0?o.depth:c?.depth!==void 0?c.depth:f?g():l==="pocket"||l==="online"?t.depths[l]:null;return{cut:l==="online"||l==="off"||n.loops[e]?l:"online",depth:p}}function Ac(n,t){let[e,i]=n.size,s=t.stock,o=s.fit?e+2*s.margin:Math.max(e,s.width),c=s.fit?i+2*s.margin:Math.max(i,s.depth),l=s.thickness;return{minX:(e-o)/2,minY:(i-c)/2,maxX:(e+o)/2,maxY:(i+c)/2,bottom:0,top:l,width:o,depth:c,thickness:l}}function Lu(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function nm(n,t,e,i={}){e={...e,material:no(e.material)};let s=z=>Zc(z,e.units),o=Ac(n,e),c=o.top,l=[],a=[],f=t.filter(z=>z.kind==="flat").sort((z,K)=>K.diameter-z.diameter),d=e.material==="aluminum"?8:12.8,g=new Set,p=z=>(g.add(z.id),z),x=z=>z==null||z>=c-1e-6?-e.throughDepth:Math.max(c-z,0),v=z=>c-z,b=z=>z==null||z>=c-1e-6?"through":`${s(z)} deep`,y=new Map,_=Ar(Ru(n));n.shapes.forEach((z,K)=>{let j=is(n,e,K,_);if(j.cut==="off")return;let lt=x(j.depth);if(lt>=c-1e-6)return;let J=`${j.cut}@${lt}`;y.has(J)||y.set(J,{cut:j.cut,z:lt,depth:j.depth,idx:[]}),y.get(J).idx.push(K)});let T=[...y.values()],C=n.shapes.map((z,K)=>is(n,e,K,_).cut),S=z=>{for(let K=n.nest[z].parent;K>=0;K=n.nest[K].parent)if(C[K]==="pocket")return!0;return!1},L=z=>T.filter(K=>K.cut===z).sort((K,j)=>j.z-K.z),E=(z,K)=>Kr(ye(ye(z,-K),K))/Math.max(Kr(z),Ps);for(let z of L("pocket")){let K=n.loops.map((pt,zt)=>pt&&C[zt]==="outside"&&z.idx.some(Ht=>jp(n,zt,Ht))?pt:null).filter(Boolean),j=en(fn(Zp(z.idx.map(pt=>n.loops[pt])),an(K)),Ps);if(!j.length)continue;let lt=f.filter(pt=>pt.diameter<=d&&wc(pt,v(z.z))&&ye(j,-pt.diameter/2).length);if(!lt.length){l.push({kind:"notool",text:`No end mill fits the pockets ${b(z.depth)}.`});continue}let J=lt.map(pt=>({t:pt,c:E(j,pt.diameter/2)})),Mt=J.find(pt=>pt.c>=.95)||J.reduce((pt,zt)=>zt.c>pt.c?zt:pt);Mt.c<.995&&l.push({kind:"corners",text:`${Mt.t.name} leaves the pockets' tightest corners rounded.`}),a.push({id:`pocket@${z.z}`,kind:"pocket",label:z.idx.length>1?`Clear ${z.idx.length} pockets`:"Clear the pocket",tool:p(Mt.t),zTop:c,zBottom:z.z,region:j,detail:b(z.depth)})}let A=z=>z.slice().sort((K,j)=>Math.abs(K.diameter-6.35)-Math.abs(j.diameter-6.35))[0]||null,w=(z,K)=>{let j=f.filter(lt=>lt.diameter<=d&&wc(lt,z)&&K(lt));return j.find(lt=>g.has(lt.id))||A(j)},D=z=>C[z]==="outside"&&n.loops[z]&&!S(z),U=z=>n.nest[z].depth>0,N=(zn[e.finish]||zn.balanced).allowance,k=(z,K)=>ye([K],-(z.diameter/2+N+.1)).length>0;function V(z,K,j){let lt=f.filter(zt=>zt.diameter<=d&&wc(zt,v(z.z))),J=A(lt),Mt=new Map,pt=0;for(let zt of K){let Ht=n.loops[zt],Qt=lt.filter(gt=>k(gt,Ht)),ut=Qt.find(gt=>g.has(gt.id))||A(Qt);if(!ut){pt++;continue}Mt.has(ut)||Mt.set(ut,[]),Mt.get(ut).push(Ht)}pt&&l.push({kind:"notool",text:`No end mill fits inside ${pt>1?`${pt} shapes`:"a shape"} cut ${b(z.depth)} with room to move: left uncut.`});for(let zt=!0;zt&&Mt.size>1;){zt=!1;for(let[Ht,Qt]of[...Mt].filter(([ut])=>!g.has(ut.id)&&ut!==J).sort((ut,gt)=>ut[1].length-gt[1].length)){let ut=[...Mt.keys()].filter(gt=>gt!==Ht).sort((gt,Ut)=>Ut.diameter-gt.diameter);if(Qt.every(gt=>ut.some(Ut=>k(Ut,gt)))){for(let gt of Qt)Mt.get(ut.find(Ut=>k(Ut,gt))).push(gt);Mt.delete(Ht),zt=!0;break}}}for(let[zt,Ht]of[...Mt].sort((Qt,ut)=>ut[0].diameter-Qt[0].diameter))a.push({id:`inside@${z.z}#${zt.id}${j?":tabs":""}`,kind:"inside",label:`${j?"Cut round the windows":Ht.length>1?`Cut ${Ht.length} shapes inside`:"Cut inside the shape"}`,tool:p(zt),zTop:c,zBottom:z.z,loops:Ht,region:Ht,tabs:j&&z.z<0&&e.tabs.enabled,detail:`${b(z.depth)}${j&&z.z<0&&e.tabs.enabled?" \xB7 tabs hold the parts in them":""}`})}for(let z of L("inside")){let K=j=>n.shapes.some((lt,J)=>D(J)&&jp(n,J,j));V(z,z.idx.filter(j=>!K(j)),!1),V(z,z.idx.filter(K),!0)}for(let z of L("outside"))for(let K of[!0,!1]){let j=z.idx.filter(pt=>D(pt)&&U(pt)===K);if(!j.length)continue;let lt=Zp(j.map(pt=>n.loops[pt])),J=w(v(z.z),()=>!0);if(!J){l.push({kind:"notool",text:`No end mill is long enough to cut out ${b(z.depth)} (${s(v(z.z))}).`});continue}let Mt=z.z<0;a.push({id:`cutout${K?"-in":""}@${z.z}`,kind:"cutout",inner:K,label:K?"Cut out the parts in the windows":"Cut out the parts",tool:p(J),zTop:c,zBottom:z.z,region:lt,tabs:Mt,detail:`${b(z.depth)}${Mt?` \xB7 ${e.tabs.enabled?`${e.tabs.count} tabs each`:"no tabs"}`:""}`})}for(let z of L("online")){let K=f.filter(J=>wc(J,v(z.z))),j=K.filter(J=>g.has(J.id)).sort((J,Mt)=>J.diameter-Mt.diameter)[0]||K.sort((J,Mt)=>J.diameter-Mt.diameter)[0];if(!j){l.push({kind:"notool",text:`No end mill reaches ${b(z.depth)} for the lines.`});continue}let lt=z.idx.map(J=>({pts:n.shapes[J].pts,closed:!!n.loops[J]}));a.push({id:`online@${z.z}`,kind:"online",label:"Cut on the lines",tool:p(j),zTop:c,zBottom:z.z,lines:lt,count:z.idx.length,detail:`${z.idx.length} line${z.idx.length>1?"s":""} \xB7 ${b(z.depth)} \xB7 a groove ${s(j.diameter)} wide`})}let B=z=>z.kind==="online"?0:z.kind==="pocket"?1:z.kind==="cutout"&&z.inner?2:z.kind==="inside"?3:4;a.sort((z,K)=>B(z)-B(K)||K.zBottom-z.zBottom);for(let z of a){let K=e.toolOverride?.[z.id];if(K){let j=t.find(lt=>lt.id===K);j&&(z.tool=j)}z.enabled=!e.disabled?.[z.id],z.feeds=qc(z.tool,e.material,e.finish,i)}if(e.chamfer?.size>0){let z=tM({a:n,job:e,tools:t,stock:o,ops:a,warnings:l,L:s});z&&(z.enabled=!e.disabled?.[z.id],z.feeds=qc({...z.tool,diameter:Math.min(z.tool.diameter,2*(z.size+Tr))},e.material,e.finish,i),a.push(z))}let X=e.tabs.enabled?e:{...e,tabs:{...e.tabs,enabled:!1}},q={top:c,size:[n.size[0],n.size[1],c]};return i.maxRpm>0&&i.maxRpm<kf&&l.push({kind:"spindle",text:`Spindle max is ${Math.round(i.maxRpm)} RPM (${i.source||"$30"}), so every bit is planned at ${Math.round(i.maxRpm)} RPM and its feed slowed to match. If the spindle goes faster, ${String(i.source||"$").startsWith("$")?"set its maximum in Firmware settings":"check its settings in the drive and in Firmware settings"}.`}),{analysis:q,stock:o,zero:Lu(o,e.zero),ops:a,warnings:l,job:X,limits:i}}function tM({job:n,tools:t,stock:e,ops:i,warnings:s,L:o}){let c=n.chamfer.size,l=n.chamfer.edges||"all",a=e.top,f=t.filter(J=>(J.kind==="vbit"||J.kind==="chamfer")&&J.angle>0&&J.angle<180),d=J=>J.angle*Math.PI/360,g=J=>J.diameter/2>=c+Tr+.1&&(!J.fluteLength||J.fluteLength>=(c+Tr)/Math.tan(d(J))-1e-6),p=t.find(J=>J.id===n.toolOverride?.chamfer&&f.includes(J)),x=p&&g(p)?p:null;p&&!x&&s.push({kind:"chamfer",text:`${p.name} is too small for a ${o(c)} chamfer, so another V-bit is used.`});let v=x||f.filter(g).sort((J,Mt)=>Math.abs(J.angle-90)-Math.abs(Mt.angle-90)||J.diameter-Mt.diameter)[0];if(!v)return s.push({kind:"chamfer",text:f.length?`No V-bit in your Tool Library is wide enough for a ${o(c)} chamfer.`:"Adding a chamfer to top surfaces needs a V-bit in your Tool Library."}),null;let b=(c+Tr)/Math.tan(d(v)),y={stock:e,ops:i},_=Tu(y),T=Vp(y);if(!T.length)return s.push({kind:"chamfer",text:"No cut makes an edge to chamfer."}),null;let C=[[e.minX,e.minY],[e.maxX,e.minY],[e.maxX,e.maxY],[e.minX,e.maxY]],S=an(_.flatMap(J=>J.region)),L=en(fn(fn([C],T),S),Ps),E=J=>J.kind==="cutout"?fn(ye(J.region,J.tool.diameter),J.region):J.kind==="inside"?fn(J.loops,ye(J.loops,-J.tool.diameter)):J.region,A=i.filter(J=>J.enabled!==!1&&J.kind!=="online"&&J.kind!=="chamfer"),w=A.filter(J=>J.zBottom>0).map(J=>{let Mt=A.filter(pt=>pt.zBottom<J.zBottom).flatMap(E);return{z:J.zBottom,area:Mt.length?fn(E(J),Mt):E(J)}}),D=J=>an([..._.filter(Mt=>Mt.z>J).flatMap(Mt=>Mt.region),...a>J?L:[],...w.filter(Mt=>Mt.z>J).flatMap(Mt=>Mt.area)]),U=n.tabs.height??ui(n.material).height,N=n.tabs.length??ui(n.material).length,k=J=>{if(!n.tabs.enabled)return[];let Mt=[];for(let pt of i){if(pt.enabled===!1||!pt.tabs||pt.zBottom>0)continue;let zt=pt.tool.diameter/2,Ht=pt.kind==="cutout"?Wp(pt.region,zt,n):pt.kind==="inside"?eM(pt.loops,zt,n):[];for(let Qt of Ht)Mt.push({q:Qt,rad:N/2+zt+J+.5})}return Mt.map(({q:[pt,zt],rad:Ht})=>Array.from({length:24},(Qt,ut)=>[pt+Ht*Math.cos(ut*Math.PI/12),zt+Ht*Math.sin(ut*Math.PI/12)]))},V=ye(T,.05),B=v.diameter/2,X=c+Tr,q=!1,z=!1,K=0,j=[],lt=[...new Set(_.map(J=>J.z))].filter(J=>J>ns).sort((J,Mt)=>Mt-J);for(let J of lt){let Mt=J-b;if(Mt<-n.throughDepth+.1){q=!0;continue}let pt=en(an(_.filter(ve=>ve.z>=J-ns).flatMap(ve=>ve.region)),Ps);if(!pt.length)continue;let zt=J<a-ns?D(J+ns):[],Ht=en(fn(D(Math.max(Mt,ns)+ns),ye(pt,.01)),Ps),Qt=n.tabs.enabled&&Mt<=Math.max(ns,U+.2),ut=Qt?k(B):[],gt=Math.min(B,(a-Mt)*Math.tan(d(v))),Ut=an([...J<a-ns?ye(zt,B+.1):[],...ye(L,gt+.1),...ye(Ht,X+.1),...ut]),te=[];for(let[ve,...se]of $n(Rf(pt,Tr)))l!=="inside"&&te.push(ve),l!=="outside"&&te.push(...se);let Ot=ve=>!As(ve,V)||As(ve,Ut),ce=te.filter(ve=>{if(!ve.some(de=>As(de,V)))return!1;let se=0;for(let de=0;de<ve.length;de++){let be=ve[de],he=ve[(de+1)%ve.length],Ie=Math.hypot(he[0]-be[0],he[1]-be[1]),Oe=Math.max(1,Math.ceil(Ie/.25));for(let Ve=0;Ve<Oe;Ve++)if(Ot([be[0]+(he[0]-be[0])*Ve/Oe,be[1]+(he[1]-be[1])*Ve/Oe]))se=0;else if((se+=Ie/Oe)>=.5)return!0}return K++,!1});ce.length&&(j.push({z:J,depth:b,loops:ce,bad:Ut,keep:V}),Qt&&ut.length&&l!=="inside"&&(z=!0))}return q&&s.push({kind:"chamfer",text:`Some edges are too low to chamfer ${o(c)} without cutting the spoilboard.`}),j.length?(z&&s.push({kind:"chamfer",text:"The chamfer lifts over the tabs: sand those spots after breaking the part free."}),K&&s.push({kind:"chamfer",text:`${K} edge${K>1?"s are":" is"} left square: a step below or other material is too close for a ${o(c)} chamfer.`}),{id:"chamfer",kind:"chamfer",label:"Add Chamfer to top surfaces",tool:v,zTop:a,zBottom:Math.min(...j.map(J=>J.z-J.depth)),region:an(_.flatMap(J=>J.region)),levels:j,show:j.map(J=>({z:J.z,loops:J.loops})),size:c,angle:v.angle/2,detail:`${o(c)} wide \xB7 ${Math.round(v.angle)}\xB0 bit \xB7 ${{all:"all edges",outside:"outside edges",inside:"pockets and holes"}[l]}`}):(s.push({kind:"chamfer",text:`No edge can take a ${o(c)} chamfer with ${v.name}.`}),null)}function eM(n,t,e){let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of n)for(let c of hi(en(ye([Qp(o)],-t),.001),.005).filter(l=>Qe(l)>0)){let l=c.map((f,d)=>Math.hypot(c[(d+1)%c.length][0]-f[0],c[(d+1)%c.length][1]-f[1])),a=l.reduce((f,d)=>f+d,0);for(let f=0;f<i;f++){let d=(f+.5)/i*a,g=0;for(;g<c.length-1&&d>l[g];)d-=l[g++];let p=c[g],x=c[(g+1)%c.length],v=l[g]?d/l[g]:0;s.push([p[0]+(x[0]-p[0])*v,p[1]+(x[1]-p[1])*v])}}return s}function jp(n,t,e){if(!n.loops[e]||n.areas[t]>=n.areas[e])return!1;for(let i=n.nest[t].parent;i>=0;i=n.nest[i].parent)if(i===e)return!0;return!1}function Cc(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Ec,Ps,ns,Tr,Zp,Kp,wc,Jp,Qp,im=ae(()=>{to();so();Jc();Au();Iu();Ec={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",off:"Off"},Ps=.01,ns=1e-4,Tr=.25,Zp=n=>en(ye(ye(an(n),.01),-.01),Ps),Kp=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],wc=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t,Jp=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,Qp=n=>Qe(n)<0?n.slice().reverse():n});function sm(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:o=!1,spindleDelay:c=3}=t,l=o?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${ss(s)}`:"G53 G0 Z0",a=n.zero,f=n.stock,d=[Is(`ncCAM: ${e}`),Is(`Stock ${ss(f.width)} x ${ss(f.depth)} x ${ss(f.thickness)} mm, ${(cs[n.job.material]||{}).name||n.job.material}, ${(zn[n.job.finish]||{}).name||n.job.finish}`),Is(`Zero: X Y at the ${iM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],g=n.ops.filter(T=>T.enabled&&T.moves&&T.moves.length);for(let T of[...new Map(g.map(C=>[C.tool.id,C.tool])).values()])d.push(Is(`T${hs(T,i)}: ${T.name}, ${ss(T.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,x=null,v={},b=null,y=null,_=-1/0;for(let T of g){(!x||T.tool.id!==x.id)&&(x&&d.push("M5"),d.push(l,`M6 T${hs(T.tool,i)}`,Is(T.tool.name)),x=T.tool,_=!io(T.tool)&&T.tool.fluteLength>0?p-T.tool.fluteLength:-1/0,io(T.tool)?(d.push(`M3 S${T.feeds.rpm}`),c>0&&d.push(`G4 P${c}`)):d.push(Is("No spindle: this tool does not spin")),v={},b=null,y=null),d.push(Is(`${T.label}${T.detail?": "+T.detail:""}`));for(let C of T.moves){let S=ss(C.x-a.x),L=ss(C.y-a.y),E=ss(Math.max(C.z,_)-a.z);if(C.r&&(S!==v.x||L!==v.y)&&E!==v.z){let U=v.z===void 0||+E<+v.z?[`X${S} Y${L}`,`Z${E}`]:[`Z${E}`,`X${S} Y${L}`];for(let N of U)d.push(`${y==="G0"?"":"G0 "}${N}`),y="G0";v={x:S,y:L,z:E};continue}if(S===v.x&&L===v.y&&E===v.z)continue;let A=C.r?"G0":"G1",w=A===y?"":A;S!==v.x&&(w+=` X${S}`),L!==v.y&&(w+=` Y${L}`),E!==v.z&&(w+=` Z${E}`),!C.r&&C.f!==b&&(w+=` F${Math.round(C.f)}`,b=C.f),w=w.trim(),!(!w||w===A)&&(d.push(w),y=A,v={x:S,y:L,z:E})}}return d.push("M5",l,"M30",""),d.join(`
`)}function rm(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,o=null,c=null;for(let l of n.ops){if(!l.enabled||!l.moves)continue;(!c||l.tool.id!==c.id)&&(s+=(io(l.tool)?e:0)+(c?i:0),c=l.tool);let a=0;for(let f of l.moves){if(o){let d=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);a+=d/(f.r?t:f.f)*60}o=f}l.seconds=a,s+=a}return s}var ss,nM,Is,iM,om=ae(()=>{so();ss=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},nM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Is=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>nM[t]??"")})`,iM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function sM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let o=0;o<3;o++){let c=Number(i[o+1])-s[o];if(c)return c>0}return!i[4]}function am(n="",t=5e3){let e=async o=>{let c=await fetch(n+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([o,c])=>sM(o?.edition,c?.currentVersion)).catch(()=>!1),s=new Promise(o=>setTimeout(()=>o(!1),t));return Promise.race([i,s])}function lm({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let o=e||(c=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}));return new Promise(c=>{let l=[],a=null,f=()=>{t.removeEventListener("message",d),clearTimeout(a),clearTimeout(g),c(l)},d=p=>{let x=p?.data;x?.type!=="cnc-data"||typeof x.data!="string"||!x.data.trim().startsWith("[SPINDLE:")||(l.push(x.data.trim()),clearTimeout(a),a=setTimeout(f,s))},g=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>o({command:"$SPINDLESH",meta:{sourceId:"ncCut2D",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var cm=ae(()=>{});function Nu(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++){let a=Math.hypot(l,c)*t;if(a>e+1e-6)continue;let f=Math.min(a,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let g=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(g)}s.push(l,c,d,a)}let o=Float32Array.from(s);return o.inner=Math.max(0,e-t*Math.SQRT1_2),o}function rM(n,t,e,i,s,o){let c=Math.hypot(i.x-e.x,i.y-e.y),l=Math.max(1,Math.ceil(c/(n.cell*.5))),a=!1;for(let f=s?0:1;f<=l;f++){let d=f/l,g=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,x=e.z+(i.z-e.z)*d;if(x>=n.top)continue;let v=Math.round(g),b=Math.round(p);for(let y=0;y<t.length;y+=4){let _=v+t[y],T=b+t[y+1];if(_<0||T<0||_>=n.nx||T>=n.ny)continue;let C=T*n.nx+_,S=x+t[y+2];if(n.h[C]>S+1e-4){if(s){n.h[C]>S+.05&&t[y+3]<=t.inner&&(a=!0);continue}n.h[C]=S,n.op[C]=o+1}}}return a}function hm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Du(n,t,e,i,s){let o=(t.kind==="threadmill"?t.neck:t.diameter)/2,c=n.cell,l=o/c,a=t.kind==="ball"?V=>o-Math.sqrt(Math.max(0,o*o-V*V)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(V=>B=>B/V)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:g,sy:p,wx:x,wy:v,gap:b,deep:y,nx:_,ny:T}=n,C=1.5*c,S=l+1.5,L=(V,B,X,q)=>{let z=Math.hypot(B,X);if(z>S)return;let K=z*c;if(K<=o){let j=q+a(K);if(d[V]>j+1e-4)d[V]=j,n.op[V]=s+1,b[V]=1/0,y[V]=-1/0;else if(d[V]<j-1e-4)return;o-K>y[V]&&(y[V]=o-K,f&&o-K<C&&z>1e-6?(g[V]=B/z*(o-K),p[V]=X/z*(o-K),x[V]=-B/z,v[V]=-X/z):(g[V]=0,p[V]=0,x[V]=0,v[V]=0))}else f&&d[V]>q+1e-4&&K-o<b[V]&&(b[V]=K-o,g[V]=B/z*(o-K),p[V]=X/z*(o-K),x[V]=-B/z,v[V]=-X/z)},E=(e.x-n.x0)/c,A=(e.y-n.y0)/c,w=(i.x-n.x0)/c,D=(i.y-n.y0)/c;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let V=w-E,B=D-A,X=V*V+B*B,q=Math.max(0,Math.floor(Math.min(E,w)-S)),z=Math.min(_-1,Math.ceil(Math.max(E,w)+S)),K=Math.max(0,Math.floor(Math.min(A,D)-S)),j=Math.min(T-1,Math.ceil(Math.max(A,D)+S));for(let lt=K;lt<=j;lt++)for(let J=q;J<=z;J++){let Mt=X>0?Math.max(0,Math.min(1,((J-E)*V+(lt-A)*B)/X)):0;L(lt*_+J,J-(E+V*Mt),lt-(A+B*Mt),e.z)}return}let U=Math.hypot(i.x-e.x,i.y-e.y),N=Math.max(1,Math.ceil(U/(c*.5))),k=Math.ceil(S);for(let V=1;V<=N;V++){let B=V/N,X=E+(w-E)*B,q=A+(D-A)*B,z=e.z+(i.z-e.z)*B;if(z>=n.top)continue;let K=Math.max(0,Math.floor(X-k)),j=Math.min(_-1,Math.ceil(X+k)),lt=Math.max(0,Math.floor(q-k)),J=Math.min(T-1,Math.ceil(q+k));for(let Mt=lt;Mt<=J;Mt++)for(let pt=K;pt<=j;pt++)L(Mt*_+pt,pt-X,Mt-q,z)}}function um(n,t){let e=new Li(n.stock,t||Li.cellFor(n.stock)),i=[];return n.ops.forEach((s,o)=>{if(!s.enabled||!s.moves)return;let c=Nu(s.tool,e.cell),l=null;for(let a of s.moves)l&&rM(e,c,l,a,!!a.r,o)&&i.push({op:s.id,at:a}),l=a}),{hm:e,collisions:i}}var Li,fm=ae(()=>{Li=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Pc=ae(()=>{Lr();ju();Sf();Tf();Af();im();Au();Iu();om();cm();fm();so();Jc();to()});function aM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function lM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function cM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gm),this.state=De.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=De.DOLLY;break;case Zi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=De.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=De.ROTATE}break;case Zi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=De.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=De.PAN}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(Uu)}function uM(n){switch(this.state){case De.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case De.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case De.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function fM(n){this.enabled===!1||this.enableZoom===!1||this.state!==De.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gm))}function dM(n){this.enabled!==!1&&this._handleKeyDown(n)}function pM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=De.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=De.TOUCH_PAN;break;default:this.state=De.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=De.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=De.TOUCH_DOLLY_ROTATE;break;default:this.state=De.NONE}break;default:this.state=De.NONE}this.state!==De.NONE&&this.dispatchEvent(Uu)}function mM(n){switch(this._trackPointer(n),this.state){case De.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case De.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case De.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case De.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=De.NONE}}function gM(n){this.enabled!==!1&&n.preventDefault()}function xM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var pm,Uu,gm,Ic,mm,oM,on,In,De,Fu,Rc,xm=ae(()=>{na();pm={type:"change"},Uu={type:"start"},gm={type:"end"},Ic=new Hi,mm=new Dn,oM=Math.cos(70*su.DEG2RAD),on=new tt,In=2*Math.PI,De={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fu=1e-6,Rc=class extends Go{constructor(t,e=null){super(t,e),this.state=De.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new On,this._lastTargetPosition=new tt,this._quat=new On().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new tt,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new tt,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lM.bind(this),this._onPointerDown=aM.bind(this),this._onPointerUp=cM.bind(this),this._onContextMenu=gM.bind(this),this._onMouseWheel=fM.bind(this),this._onKeyDown=dM.bind(this),this._onTouchStart=pM.bind(this),this._onTouchMove=mM.bind(this),this._onMouseDown=hM.bind(this),this._onMouseMove=uM.bind(this),this._interceptControlDown=xM.bind(this),this._interceptControlUp=yM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=De.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pm),this.update(),this.state=De.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;on.copy(e).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===De.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),e.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let l=on.length();c=this._clampDistance(l*this._scale);let a=l-c;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let l=new tt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let f=new tt(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(l),this.object.updateMatrixWorld(),c=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Ic.origin.copy(this.object.position),Ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ic.direction))<oM?this.object.lookAt(this.target):(mm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ic.intersectPlane(mm,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fu||this._lastTargetPosition.distanceToSquared(this.target)>Fu?(this.dispatchEvent(pm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){on.setFromMatrixColumn(e,0),on.multiplyScalar(-t),this._panOffset.add(on)}_panUp(t,e){this.screenSpacePanning===!0?on.setFromMatrixColumn(e,1):(on.setFromMatrixColumn(e,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(t),this._panOffset.add(on)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let o=on.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,c=i.width,l=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(c,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function ym(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new re(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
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
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function vm(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new re(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let o=new Co(i);o.colorSpace=Sn;let c=new To(new cr({map:o,depthTest:!1,transparent:!0}));return c.scale.set(e*2,e,1),c.renderOrder=6,c}var Yn,Cr,vM,Lc,_m=ae(()=>{na();xm();Yn={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524"},Cr={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};vM=(n,t)=>n.some(e=>e.key===t);Lc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new vc({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new Mo,this.camera=new xn(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Rc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new ko(16777215,4478310,1.6));let t=new pr(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new pr(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Hn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new tt((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),o=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),c=new tt(-.45,-.8,.75).normalize(),l=[];for(let g of[t[0],e[0]])for(let p of[t[1],e[1]])for(let x of[t[2],e[2]])l.push(new tt(g,p,x));let a=s.clone(),f=o*2,d=()=>{this.camera.position.copy(a).addScaledVector(c,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(a),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let g=0;g<8;g++){d();let p=1/0,x=-1/0,v=1/0,b=-1/0;for(let L of l){let E=L.clone().project(this.camera);p=Math.min(p,E.x),x=Math.max(x,E.x),v=Math.min(v,E.y),b=Math.max(b,E.y)}let y=Math.max((x-p)/2,(b-v)/2);if(!(y>0))break;let _=f*Math.tan(this.camera.fov*Math.PI/360),T=_*this.camera.aspect,C=new tt().setFromMatrixColumn(this.camera.matrixWorld,0),S=new tt().setFromMatrixColumn(this.camera.matrixWorld,1);a.addScaledVector(C,(p+x)/2*T).addScaledVector(S,(v+b)/2*_),f*=y/(1-i)}d(),this.controls.target.copy(a),this.controls.update()}showPart(t,e=[]){this.clear();let i=new Xe;i.setAttribute("position",new ke(t.positions,3)),i.setIndex(new ke(t.indices,1)),i.computeVertexNormals();let s=new Te(i,new En({color:9348283,metalness:.15,roughness:.55,side:yn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let o=new vs(new ur(i,25),new ti({color:2832972,transparent:!0,opacity:.55}));this.content.add(o);for(let l of e)this.addLoops(l.loops,l.z,l.color,l.dashed,l.opacity);i.computeBoundingBox();let c=i.boundingBox;this.keepCamera||this.frame(c.min.toArray(),c.max.toArray())}addLoops(t,e,i,s,o=.95){for(let c of t){let l=c.map(([g,p])=>new tt(g,p,e)),a=new Xe().setFromPoints([...l,l[0]]),f=s?new Fo({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:o,depthTest:!1}):new ti({color:i,transparent:!0,opacity:o,depthTest:!1}),d=new ys(a,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),o=new Vo;if(o.setFromCamera(new Jt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let a=o.intersectObjects(this.markers)[0];if(a?.object.userData.axis){this.onAxis?.(a.object.userData.axis);return}if(a){this.onMarker(a.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let c=o.intersectObject(this.pickMesh)[0];if(!c||!c.face)return;let l=c.face.normal.clone();l.dot(o.ray.direction)>0&&l.negate(),this.onPick([l.x,l.y,l.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:o,color:c,accent:l="#4c6ef5"}){this.clear();let a=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,g=Math.max(a,f,d),p=new Xi(a,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let x=new Te(p,new En({color:c,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(x.renderOrder=2,this.content.add(x),this.content.add(new vs(new ur(p),new ti({color:new re(c).multiplyScalar(.6)}))),e){let _=new Xe;_.setAttribute("position",new ke(e.positions,3)),_.setIndex(new ke(e.indices,1)),_.computeVertexNormals(),this.partMesh=new Te(_,new En({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let v=o==="bed"?t.bottom:t.top,b=g*.014;this.markers=[];for(let _ of i){let T=_.key===s,C=new Te(new Wi(T?b*1.3:b,24,16),new Fn({color:T?l:16777215}));if(C.position.set(_.x,_.y,v),C.userData.key=_.key,C.renderOrder=4,C.material.depthTest=!1,!T){let L=new Te(new Wi(b*1.25,24,16),new Fn({color:6187893,depthTest:!1}));L.renderOrder=3,C.add(L)}let S=new Te(new Wi(b*3.5,12,8),new Fn({visible:!1}));if(S.userData.key=_.key,C.add(S),this.markers.push(S),this.content.add(C),T){let L=new Te(new Oo(b*1.6,b*2,40),new Fn({color:l,transparent:!0,depthTest:!1,side:yn}));L.position.copy(C.position),L.renderOrder=4,this.content.add(L),this.pulse=L;let E=g*.24;for(let[A,w,D]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let U=new Ho(new tt(...A),C.position,E,w,E*.15,E*.065);U.line.visible=!1;let N=new Te(new ei(g*.0028,g*.0028,E*.86,12),new Fn({color:w,depthTest:!1}));N.position.y=E*.43,N.renderOrder=5,U.add(N),U.cone.material.depthTest=!1,U.renderOrder=5,U.cone.renderOrder=5,this.content.add(U);let k=vm(D,w,g*.05);k.position.copy(C.position).add(new tt(...A).multiplyScalar(E*1.18)),this.content.add(k);let V=new Te(new ei(E*.1,E*.1,E*1.3,10),new Fn({visible:!1}));V.quaternion.setFromUnitVectors(new tt(0,1,0),new tt(...A)),V.position.copy(C.position).add(new tt(...A).multiplyScalar(E*.65)),V.userData.axis=D.toLowerCase(),this.content.add(V),this.markers.unshift(V)}}}let y=vm("Front",9675444,g*.04);y.position.set((t.minX+t.maxX)/2,t.minY-g*.08,t.bottom),this.content.add(y),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),vM(i,s)||(this.pulse=null),this.onFrame=_=>{if(!this.pulse)return;let T=_%1600/1600;this.pulse.scale.setScalar(1+T*1.6),this.pulse.material.opacity=.8*(1-T),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new tt),o=t==="x"?new tt(1,0,0):new tt(0,0,1);i.matrixAutoUpdate=!1;let c=performance.now();return new Promise(l=>{let a=f=>{let d=Math.min(1,(f-c)/e),g=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Ne().makeRotationAxis(o,Math.PI*g)).multiply(new Ne().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(a):l()};requestAnimationFrame(a)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,o=t.ny,c=s*o,l=new Float32Array(c*3),a=new Float32Array(c*3),f=new re(e);for(let T=0;T<o;T++)for(let C=0;C<s;C++){let S=T*s+C;l[S*3]=t.x0+C*t.cell,l[S*3+1]=t.y0+T*t.cell,l[S*3+2]=t.h[S],a[S*3]=f.r,a[S*3+1]=f.g,a[S*3+2]=f.b}let d=new Uint32Array((s-1)*(o-1)*6),g=0;for(let T=0;T<o-1;T++)for(let C=0;C<s-1;C++){let S=T*s+C,L=S+1,E=S+s,A=E+1;d[g++]=S,d[g++]=L,d[g++]=A,d[g++]=S,d[g++]=A,d[g++]=E}let p=new Xe;p.setAttribute("position",new ke(l,3).setUsage(ws)),p.setAttribute("color",new ke(a,3).setUsage(ws));let x=new Float32Array(c*3);for(let T=0;T<c;T++)x[T*3+2]=1;p.setAttribute("normal",new ke(x,3).setUsage(ws));let v=new Float32Array(c*4);for(let T=0;T<c;T++)v[T*4+2]=t.h[T],v[T*4+3]=t.h[T];p.setAttribute("wall",new ke(v,4).setUsage(ws)),p.setIndex(new ke(d,1));let b=new En({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Cr.aluminum?.5:.05,side:yn});ym(b,t.bottom,!1,f);let y=new Te(p,b);this.content.add(y),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let _=new En({color:f.clone().multiplyScalar(.7),roughness:.9,side:yn});if(ym(_,t.bottom,!0),this.content.add(new Te(p,_)),i){let T=new Xe;T.setAttribute("position",new ke(i.positions,3)),T.setIndex(new ke(i.indices,1)),T.computeVertexNormals(),this.partGhost=new Te(T,new En({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Hn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(o-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let g=0;g<t.nx;g++)i.push(g);for(let g=1;g<t.ny;g++)i.push(g*t.nx+t.nx-1);for(let g=t.nx-2;g>=0;g--)i.push((t.ny-1)*t.nx+g);for(let g=t.ny-2;g>=0;g--)i.push(g*t.nx);let s=new Float32Array(i.length*6),o=new Float32Array(i.length*6),c=[],l=[[0,-1],[1,0],[0,1],[-1,0]],a=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let g=0;g<i.length;g++){let p=i[g],x=t.x0+p%t.nx*t.cell,v=t.y0+Math.floor(p/t.nx)*t.cell;s.set([x,v,t.h[p],x,v,t.bottom],g*6);let[b,y]=l[g<a[0]?0:g<a[1]?1:g<a[2]?2:3];if(o.set([b,y,0,b,y,0],g*6),g<i.length-1){let _=g*2;c.push(_,_+1,_+3,_,_+3,_+2)}}let f=new Xe;f.setAttribute("position",new ke(s,3).setUsage(ws)),f.setAttribute("normal",new ke(o,3)),f.setIndex(c);let d=new Te(f,new En({color:e.clone().multiplyScalar(.85),roughness:.85,side:yn}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:o,geo:c,base:l}=s,a=o.nx,f=o.ny,d=o.h,g=c.attributes.position,p=c.attributes.color,x=c.attributes.normal,v=c.attributes.wall,b=new re,y=Math.max(0,t),_=Math.min(f-1,e),T=o.cell*1.5,C=(w,D,U)=>{let N=d[D*a+w],k=0;for(let V=-1;V<=1;V++)for(let B=-1;B<=1;B++){let X=w+B,q=D+V;(B||V)&&X>=0&&q>=0&&X<a&&q<f&&(k=Math.max(k,U*(d[q*a+X]-N)))}return k};for(let w=y;w<=_;w++)for(let D=0;D<a;D++){let U=w*a+D;g.array[U*3]=o.x0+D*o.cell+(o.sx?o.sx[U]:0),g.array[U*3+1]=o.y0+w*o.cell+(o.sy?o.sy[U]:0),g.array[U*3+2]=d[U];let N=o.op[U];if(N){let k=i[N-1];k.ink?b.copy(l).lerp(k,.9):(b.copy(l).lerp(k,.28),b.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[U]-o.bottom)/Math.max(1,o.top-o.bottom)))))}else b.copy(l);p.array[U*3]=b.r,p.array[U*3+1]=b.g,p.array[U*3+2]=b.b}let S=g.array,L=Math.max(0,y-1),E=Math.min(f-1,_+1);for(let w=L;w<=E;w++)for(let D=0;D<a;D++){let U=w*a+D,N=v.array,k=C(D,w,1),V=C(D,w,-1);if(N[U*4]=0,N[U*4+1]=0,N[U*4+2]=d[U],N[U*4+3]=d[U],o.wx&&(o.wx[U]||o.wy[U])&&(k>T||V>T)){N[U*4]=o.wx[U],N[U*4+1]=o.wy[U],N[U*4+2]=d[U]-V,N[U*4+3]=d[U]+k,x.array[U*3]=0,x.array[U*3+1]=0,x.array[U*3+2]=1;continue}let B=(w*a+Math.max(0,D-1))*3,X=(w*a+Math.min(a-1,D+1))*3,q=(Math.max(0,w-1)*a+D)*3,z=(Math.min(f-1,w+1)*a+D)*3,K=S[X]-S[B],j=S[X+1]-S[B+1],lt=S[X+2]-S[B+2],J=S[z]-S[q],Mt=S[z+1]-S[q+1],pt=S[z+2]-S[q+2],zt=j*pt-lt*Mt,Ht=lt*J-K*pt,Qt=K*Mt-j*J,ut=Math.hypot(zt,Ht,Qt)||1;Qt<0&&(zt=-zt,Ht=-Ht,Qt=-Qt),x.array[U*3]=zt/ut,x.array[U*3+1]=Ht/ut,x.array[U*3+2]=Qt/ut}g.addUpdateRange(y*a*3,(_-y+1)*a*3),p.addUpdateRange(y*a*3,(_-y+1)*a*3),x.addUpdateRange(L*a*3,(E-L+1)*a*3),v.addUpdateRange(L*a*4,(E-L+1)*a*4),g.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=!0,v.needsUpdate=!0;let A=s.sides.g.attributes.position;s.sides.edge.forEach((w,D)=>{A.array[D*6+2]=d[w]}),A.needsUpdate=!0}setTool(t,e){for(let g of[...this.tool.children])this.tool.remove(g),g.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let g=new En({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new En({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),x=6,v=26,b=3.5,y=new Te(new _s(b*.55,x,32),p);y.rotation.x=-Math.PI/2,y.position.z=x/2;let _=new Te(new ei(b,b,v,32),g);_.rotation.x=Math.PI/2,_.position.z=x+v/2,this.tool.add(y,_);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,o=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),c=new En({color:14015457,metalness:.85,roughness:.3}),l;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let g=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);l=new Te(new _s(i,g,48),c),l.rotation.x=-Math.PI/2,l.position.z=g/2}else if(t.kind==="ball"){l=new Hn;let g=new Te(new ei(i,i,o-i,64),c);g.rotation.x=Math.PI/2,g.position.z=i+(o-i)/2;let p=new Te(new Wi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),c);p.rotation.x=Math.PI/2,p.position.z=i,l.add(g,p)}else l=new Te(new ei(i,i,o,64),c),l.rotation.x=Math.PI/2,l.position.z=o/2;let a=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new Te(new ei(a,a,f,32),new En({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=o+f/2,this.tool.add(l,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Hn;for(let e of t){let i=e.track;if(!i)continue;let s=[],o=[];for(let l=4;l<i.length;l+=4)(i[l+3]>0?s:o).push(i[l-4],i[l-3],i[l-2]+.02,i[l],i[l+1],i[l+2]+.02);let c=(l,a,f)=>{if(!l.length)return;let d=new Xe;d.setAttribute("position",new ze(l,3));let g=new vs(d,new ti({color:a,transparent:!0,opacity:f}));g.renderOrder=3,this.paths.add(g)};c(s,Yn[e.kind]||"#1abc9c",.75),c(o,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function bM(){return new Promise((n,t)=>{let e=indexedDB.open(_M,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function ku(n,t){let e=await bM();return new Promise((i,s)=>{let o=e.transaction("kv",n),c=t(o.objectStore("kv"));o.oncomplete=()=>{e.close(),i(c?.result)},o.onerror=o.onabort=()=>{e.close(),s(o.error)}})}function MM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function bm(){let n=await ia("recent");if(Array.isArray(n))return n;let t=await ia("last");if(!t?.bytes)return[];let e=Dc(t.name,t.bytes);await sa(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await sa("recent",i),await Nc("last"),i}async function Mm(n,t,e=Dc(n.name,n.bytes)){await sa(`part:${e}`,n);let i=SM(n.name,n.bytes);t.some(o=>o.key===i)&&await Nc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(o=>o.key!==e&&o.key!==i)];for(let o of s.slice(Bu))await Nc(`part:${o.key}`);return await sa("recent",s.slice(0,Bu)),s.slice(0,Bu)}async function zu(n,t){await Nc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await sa("recent",e),e}var _M,ia,sa,Nc,Bu,Dc,SM,Sm=ae(()=>{_M="nccam";ia=n=>ku("readonly",t=>t.get(n)).catch(()=>null),sa=(n,t)=>ku("readwrite",e=>e.put(t,n)).catch(()=>{}),Nc=n=>ku("readwrite",t=>t.delete(n)).catch(()=>{}),Bu=10,Dc=(n,t)=>`${n}|${t.byteLength}|${MM(t)}`;SM=(n,t)=>`${n}|${t.byteLength}`});function wm(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=EM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Em(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Tm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,o=wm(e.getAttribute("width")),c=wm(e.getAttribute("height")),l=s?i[2]:o?.user??0,a=s?i[3]:c?.user??0,f=o&&s?o.mm/i[2]:c&&s?c.mm/i[3]:o?o.mm/o.user:25.4/96,d=o&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",g=document.createElement("div");g.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(l&&p.setAttribute("width",String(l)),a&&p.setAttribute("height",String(a))),g.appendChild(p),document.body.appendChild(g);let x=[],v={},b=y=>{v[y]=(v[y]||0)+1};try{CM(p);let y=s?i[3]:a||p.getBBox().height,_=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let T of _){if(T.closest(TM))continue;let C=getComputedStyle(T);if(C.display==="none"||C.visibility==="hidden")continue;let S=T.nodeName.toLowerCase();if(S==="text"){b("text");continue}if(S==="image"){b("image");continue}let L=C.stroke!=="none"&&parseFloat(C.strokeOpacity)!==0?Em(C.stroke):null,E=C.fill!=="none"&&parseFloat(C.fillOpacity)!==0?Em(C.fill):null;if(!L&&!E)continue;let A=T.getCTM();if(!A)continue;let w=AM(T);for(let D of PM(T,S)){let U=D.pts.map(([k,V])=>[(A.a*k+A.c*V+A.e)*f,(y-(A.b*k+A.d*V+A.f))*f]),N=as(U,D.closed);N.length<2||x.push({pts:N,closed:D.closed&&N.length>2,color:L||E,layer:w,filled:!!E})}}}finally{g.remove()}return{shapes:x,units:d,skipped:v}}function AM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function CM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",o=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,c=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||c.setAttribute(f.name,f.value);let l=parseFloat(i.getAttribute("x"))||0,a=parseFloat(i.getAttribute("y"))||0;if(c.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${l} ${a})`),o&&!o.contains(i)){let f=o.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:o.innerHTML}):o.cloneNode(!0);f.removeAttribute("id"),c.appendChild(f)}i.replaceWith(c)}}}function PM(n,t){switch(t){case"path":try{return Vc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[hn(n,"x1"),hn(n,"y1")],[hn(n,"x2"),hn(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=hn(n,"r");return e>0?[{pts:oa(hn(n,"cx"),hn(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=hn(n,"rx"),i=hn(n,"ry");if(!(e>0&&i>0))return[];let s=aa(hn(n,"cx"),hn(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=hn(n,"x"),i=hn(n,"y"),s=hn(n,"width"),o=hn(n,"height");if(!(s>0&&o>0))return[];let c=n.hasAttribute("rx")?hn(n,"rx"):hn(n,"ry"),l=n.hasAttribute("ry")?hn(n,"ry"):c;if(c=Math.min(c,s/2),l=Math.min(l,o/2),!(c>0))return[{pts:[[e,i],[e+s,i],[e+s,i+o],[e,i+o],[e,i]],closed:!0}];let a=Math.max(c,l),f=(g,p,x)=>Os(0,0,a,x,x+Math.PI/2,!0).map(([v,b])=>[g+v/a*c,p+b/a*l]),d=[...f(e+s-c,i+o-l,0),...f(e+c,i+o-l,Math.PI/2),...f(e+c,i+l,Math.PI),...f(e+s-c,i+l,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var EM,TM,hn,Am=ae(()=>{Pc();EM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},TM="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";hn=(n,t)=>parseFloat(n.getAttribute(t))||0});function Pm(n){return Cm||=(async()=>{let t=async o=>{let c=await fetch(n.file(`lib/${o}`));if(!c.ok)throw new Error(`lib/${o}: ${c.status}`);return URL.createObjectURL(new Blob([await c.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw Cm=null,t})}var Cm,Im=ae(()=>{Cm=null});function Oc(n,t,e){if(n=String(n??""),IM.test(n))return null;n=n.replace(/,/g,".");var i=LM(n,t,e);return i!==null?i:RM(n,t,e)}function Rm(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function RM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Rm(e),o=t?25.4:1,c=0,l=function(){for(;i[c]===" ";)c++},a=function(){var x=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(c));if(!x||+x[2]==0)return null;c+=x[0].length;var v=x[1]!=null?x[1]/x[2]:parseFloat(x[3]);return x[4]?Object.prototype.hasOwnProperty.call(s,x[4])?{v:v*s[x[4]],d:1}:null:{v,d:0}},f,d=function(x){if(l(),!x&&(i[c]==="-"||i[c]==="+")){var v=i[c++]==="-",b=d(!0);return b&&{v:v?-b.v:b.v,d:b.d}}if(i[c]!=="(")return a();c++;var y=f();return l(),!y||i[c]!==")"?null:(c++,y)},g=function(){for(var x=d();;){l();var v=i[c];if(v!=="*"&&v!=="/")return x;c++;var b=d();if(!x||!b)return null;if(v==="*"){if(x.d+b.d>1)return null;x={v:x.v*b.v,d:x.d+b.d}}else{if(b.d||b.v===0)return null;x={v:x.v/b.v,d:x.d}}}};f=function(){for(var x=g();;){l();var v=i[c];if(v!=="+"&&v!=="-")return x;c++;var b=g();if(!x||!b)return null;x.d!==b.d&&(x.d?b={v:b.v*o,d:1}:x={v:x.v*o,d:1}),x={v:v==="+"?x.v+b.v:x.v-b.v,d:x.d}}};var p=f();return l(),!p||c<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/o:p.v).toFixed(t?4:3))}function LM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var o=parseFloat(s[2]),c;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;c=o+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;c=o/+s[5]}else c=o;s[1]==="-"&&(c=-c);var l=Rm(e),a=s[6];if(!a)return c;if(!Object.prototype.hasOwnProperty.call(l,a))return null;var f=c*l[a],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function Hu(n,t){return parseFloat(n.toFixed(t?4:3))}function NM(n,t){return t?n/Vu:n}function DM(n,t){if(!t)return n;for(var e=n*Vu,i=Hu(n,!0),s=0;s<=4;s++){var o=parseFloat(e.toFixed(s));if(Hu(o/Vu,!0)===i)return o}return e}function Lm(n,t){return String(Hu(NM(n,t),t))}function Nm(n,t,e){var i=Oc(n,t,e);return i==null?null:DM(i,t)}function Dm(n,t){return n==="length"?t?{step:.0625,fine:.005}:{step:1,fine:.1}:n==="feed"?t?{step:5,fine:.5}:{step:100,fine:10}:{step:1,fine:.1}}function Om(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(l){return l&&l.getAttribute&&l.tagName==="INPUT"&&l.getAttribute("data-unit")?l:null}function s(l){var a=Oc(l.value,e(),l.getAttribute("data-unit"));a==null||String(a)===l.value.trim()||(l.value=a,l.dispatchEvent(new Event("input",{bubbles:!0})))}function o(l){var a=i(l.target);a&&s(a)}function c(l){var a=i(l.target);if(!(!a||a.disabled||a.readOnly)){if(l.key==="Enter"){s(a);return}if(!(t.arrows===!1||l.key!=="ArrowUp"&&l.key!=="ArrowDown")&&!(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("nc-step"))){var f=e(),d=Oc(a.value,f,a.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var g=Dm(a.getAttribute("data-unit"),f),p=parseFloat(a.getAttribute("data-step")),x=p>0?p:g.step,v=l.ctrlKey||l.metaKey?.001:l.shiftKey?x*10:l.altKey?g.fine:x;a.hasAttribute("data-integer")&&(v=Math.max(1,v));var b=d+(l.key==="ArrowUp"?v:-v),y=parseFloat(a.getAttribute("data-min")!=null?a.getAttribute("data-min"):a.getAttribute("min"));if(isFinite(y)&&b<y){if(!Number.isInteger(y)){l.preventDefault();return}b=y}b=parseFloat(b.toFixed(f?4:3)),l.preventDefault(),String(b)!==a.value&&(a.value=b,a.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(a))}}}return n.addEventListener("blur",o,!0),n.addEventListener("keydown",c,!0),function(){n.removeEventListener("blur",o,!0),n.removeEventListener("keydown",c,!0)}}function Fm(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(N,k,V){var B=N.getAttribute(k)!=null?N.getAttribute(k):N.getAttribute(V),X=B==null||B===""?NaN:parseFloat(B);return isFinite(X)?X:null}function o(N){var k=i(),V=t.stepOf&&t.stepOf(N,k)||{step:s(N,"data-step","step"),min:s(N,"data-min","min"),max:s(N,"data-max","max")};return{step:V.step>0?V.step:Dm(N.getAttribute("data-unit"),k).step,min:V.min==null?-1/0:V.min,max:V.max==null?1/0:V.max,blankOk:!!V.blankOk||N.hasAttribute("data-blank-ok")}}function c(N){var k=N.value.trim();if(!k)return null;var V=N.getAttribute("data-unit")?Oc(k,i(),N.getAttribute("data-unit")):Number(k.replace(",","."));return V==null||!isFinite(V)?null:V}function l(N){var k=String(N);return k.indexOf(".")<0?0:k.length-k.indexOf(".")-1}function a(N,k){N.dispatchEvent(new Event(k,{bubbles:!0}))}function f(N,k,V){if(N.disabled||N.readOnly)return!1;var B=o(N),X=B.step*(V||1),q=c(N);if(q==null&&k<0&&B.blankOk)return!1;q==null&&(q=0);var z=(k>0?Math.floor(q/X+1e-6)+1:Math.ceil(q/X-1e-6)-1)*X;if(!isFinite(z))return!1;z=Math.min(B.max,Math.max(B.min,z));var K=String(Number(z.toFixed(l(B.step)+2)));return K===N.value.trim()?!1:(N.value=K,a(N,"input"),!0)}function d(N,k){if(N===k||/^(SELECT|BUTTON|TEXTAREA|INPUT)$/.test(N.tagName))return"";if(N.nodeType===3)return N.nodeValue;for(var V="",B=N.firstChild;B;B=B.nextSibling)V+=d(B,k);return V}function g(N){var k=N.input,V="",B=k.labels&&k.labels.length?k.labels[0]:N.el.closest&&N.el.closest("label");B&&(V=d(B,N.el));var X=!V.trim()&&k.getAttribute("aria-labelledby");return X&&(V=X.split(/\s+/).map(function(q){var z=q&&e.getElementById(q);return z?d(z,N.el):""}).join(" ")),V.trim()||(V=k.getAttribute("aria-label")||""),V.replace(/\s+/g," ").trim()||"value"}function p(N,k){N.getAttribute("aria-label")!==k&&N.setAttribute("aria-label",k)}function x(N){var k=N.input,V=o(k),B=c(k),X=k.disabled||k.readOnly,q=t.nameOf&&t.nameOf(k)||g(N);N.minus.disabled=X||(B!=null?B<=V.min+1e-9:V.blankOk),N.plus.disabled=X||B!=null&&B>=V.max-1e-9,N.el.classList.toggle("is-disabled",!!k.disabled),N.el.classList.toggle("is-readonly",!!k.readOnly),p(N.minus,"Decrease "+q),p(N.plus,"Increase "+q)}var v=null,b=null,y=null,_=!1;function T(N){a(N,"change"),t.onCommit&&t.onCommit(N)}function C(){if(v&&(clearTimeout(v),v=null),b){var N=b;b=null,N.value!==y&&T(N)}}function S(){if(b&&!_){var N=b;v&&(clearTimeout(v),v=null),b=null,N.value!==y&&(N.value=y,a(N,"input"));return}C()}function L(N,k,V){var B=e.createElement("button");return B.type="button",B.className="nc-step-btn",B.textContent=N,B.tabIndex=-1,B.addEventListener("pointerdown",function(X){if(!(X.button!==0||B.disabled)){X.preventDefault(),C(),b=V,y=V.value,_=!1,f(V,k);var q=400,z=function(){if(_=!0,!f(V,k))return C();q=Math.max(50,q*.8),v=setTimeout(z,q)};v=setTimeout(z,q)}}),B.addEventListener("pointerup",C),B.addEventListener("pointerleave",C),B.addEventListener("pointercancel",S),B.addEventListener("contextmenu",function(X){X.preventDefault()}),B.addEventListener("click",function(X){X.detail===0&&!B.disabled&&f(V,k)&&T(V)}),B}function E(N){N.key!=="ArrowUp"&&N.key!=="ArrowDown"||(N.preventDefault(),f(N.target,N.key==="ArrowUp"?1:-1,N.shiftKey?10:1)&&T(N.target))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var A=e.createElement("style");A.id="nc-step-css",A.textContent=OM,e.head.appendChild(A)}var w=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(N){if(!(N.parentNode&&N.parentNode.classList&&N.parentNode.classList.contains("nc-step"))){var k={el:e.createElement("div"),input:N,minus:L("\u2212",-1,N),plus:L("+",1,N)};k.el.className="nc-step",N.parentNode.insertBefore(k.el,N),k.el.appendChild(k.minus),k.el.appendChild(N),k.el.appendChild(k.plus),N.addEventListener("keydown",E),w.push(k)}});function D(){w.forEach(x)}function U(N){for(var k=N&&N.target,V=0;V<w.length;V++)if(w[V].input===k){x(w[V]);return}D()}return n.addEventListener("input",U),n.addEventListener("change",D),D(),{refresh:D,unwire:function(){C(),n.removeEventListener("input",U),n.removeEventListener("change",D),w.forEach(function(N){N.input.removeEventListener("keydown",E),N.el.parentNode.insertBefore(N.input,N.el),N.el.parentNode.removeChild(N.el)}),w=[]}}}var Vu,IM,OM,Um=ae(()=>{Vu=25.4;IM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;OM='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step.is-readonly .nc-step-btn{visibility:hidden}.nc-step>input{flex:1 1 0;min-width:0;width:0;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}'});var Bm={};Xu(Bm,{mountApp:()=>UM});function UM(n,t,e){let i={get:async O=>{let G=await fetch(t.base+O);if(!G.ok)throw new Error(`${O}: ${G.status}`);return G.json()},post:(O,G)=>fetch(t.base+O,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)}),put:(O,G)=>fetch(t.base+O,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)})},s="/api/plugins/com.tmuka.nccut2d/settings",o={},c=O=>l({tabs:{...o.tabs,[O]:a.job.tabs[O]}}),l=async O=>{let G={...o,...O};try{let ht=await i.put(s,G);if(!ht.ok)throw new Error(`ncSender said ${ht.status}`);return o=G,!0}catch(ht){return console.warn("[ncCut2D] settings save failed:",ht),!1}},a={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},f=new Lc,d=O=>!!O.toolNumber&&(!a.slots||O.toolNumber<=a.slots),g=(O,G)=>us.num(O,a.units,G),p=(O,G)=>us.len(O,a.units,G),x=()=>a.units==="in",v=O=>Lm(O,x()),b=O=>{let G=Nm(O.value,x());return G!=null&&Number.isFinite(G)&&G>0?G:null},y=0,_=am(t.base).then(O=>{a.safeZCommand=O});(async()=>{let[O,G,ht,ct,Q,dt]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);o=Q&&typeof Q=="object"?Q:{};try{let Tt=(Array.isArray(dt)?dt:dt?.plugins||[]).find(Ct=>Ct.id==="com.tmuka.spoilboard-toolbox");if(Tt&&Tt.enabled!==!1){let Ct=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),Vt=parseFloat(Ct?.stockT);a.stockT=Vt>0?Vt*(Ct.units==="imperial"?25.4:1):0}}catch{a.stockT=0}a.saveToFm=!!o.saveToFileManager,a.units=us.unitsFrom(O?.unitsPreference),a.numbering=O?.tool?.numbering==="toolId"?"toolId":"slot",a.slots=Math.max(0,Number(O?.tool?.count)||0);let Xt=O?.tool?.probe?Number(O?.tool?.probeToolNumber)||99:null,me=Number(O?.safeZHeight);a.safeZ=Number.isFinite(me)?me:null,a.tools=Ff(Array.isArray(G)?G:G?.tools),a.numbering=Of(a.numbering,a.tools,a.slots,Xt);let vt=ht?.settings||{},R=Tt=>{let Ct=parseFloat(vt[Tt]?.value);return Number.isFinite(Ct)&&Ct>0?Ct:null},W=ct?.machineState,ot=!!vt[395]||/grblhal/i.test(ct?.greetingMessage||""),it=W?.connected&&W?.status==="Idle"&&(!ct?.senderStatus||ct.senderStatus==="idle"),st=ot&&it?Uf(await lm({base:t.base})):[];a.limits={...Bf(vt,st),maxFeed:Math.min(R("110")||1/0,R("111")||1/0,1/0),maxPlunge:R("112")||void 0},Number.isFinite(a.limits.maxFeed)||delete a.limits.maxFeed;let Pt=Math.min(R("120")||1/0,R("121")||1/0);Number.isFinite(Pt)&&(a.limits.accel=Pt),a.maxRapid=Math.min(R("110")||5e3,R("111")||5e3),R("130")&&R("131")&&(a.travel={x:R("130"),y:R("131"),z:R("132")}),a.connected=!!ct?.machineState?.connected,pt(),a.recent=await bm(),a.recent.length&&!a.a&&!a.loading&&z(a.recent[0].key)})();let T=0,C=/\.(dxf|svg|pdf|ai)$/i;async function S(O,G=null){if(!O&&!G)return;let ht=++T,ct=()=>ht!==T,Q=G?G.name:O.name;if(!C.test(Q)){a.error=/\.(step|stp|stl|3mf)$/i.test(Q)?"That\u2019s a 3D part: open it in ncCAM. ncCut2D reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",pt();return}a.fileName=Q,a.loading=`Reading ${Q}\u2026`,a.error="",a.plan=null,a.result=null,a.a=null,a.part=null,a.sel=new Set,a.step=1,a.maxStep=1,pt();try{let dt=G?G.bytes:await O.arrayBuffer();if(ct())return;let Xt=Dc(Q,dt);if(!G&&a.recent.some(ot=>ot.key===Xt)){let ot=await ia(`part:${Xt}`);if(ct())return;ot?.bytes&&K(ot.bytes,dt)&&(G={...ot,bytes:dt})}let me=Q.split(".").pop().toLowerCase(),vt;if(me==="dxf"?vt=Xc(new TextDecoder().decode(dt)):me==="svg"?vt=Tm(new TextDecoder().decode(dt)):vt=await Wc(new Uint8Array(dt.slice(0)),await Pm(t)),ct())return;let R=Ju(vt.shapes);if(!R.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let W=Object.entries(vt.skipped||{}).filter(([,ot])=>ot>0).map(([ot,it])=>`${it} ${ot}`);if(a.info={units:vt.units,notes:W.length?`Not drawn: ${W.join(", ")} (convert text and hatches to curves to cut them).`:""},a.raw=R.shapes,a.bytes=dt.slice(0),a.partKey=Xt,a.scale=G?.scale||1,await L(G?.job),ct())return;q()}catch(dt){if(ct())return;a.error=dt.message||String(dt),a.fileName="",a.a=null}a.loading="",pt()}async function L(O){let G=a.scale===1?a.raw:Zu(a.raw,[a.scale,0,0,a.scale,0,0]),ht=a.groups;if(a.a=Tc(G),a.groups=Ru(a.a),O?.groups&&ht?.length){let Q={};for(let dt of a.groups){let Xt=ht.find(me=>me.idx.includes(dt.idx[0]));Xt&&O.groups[Xt.key]&&(Q[dt.key]=O.groups[Xt.key])}O={...O,groups:Q}}await e("load",{shapes:G});let ct=em(a.a,null);if(o.tabs)for(let Q of["count","height","length"])o.tabs[Q]>0&&(ct.tabs[Q]=o.tabs[Q]);(o.zeroZ==="top"||o.zeroZ==="bed")&&(ct.zero.z=o.zeroZ),O?.material&&(O={...O,material:no(O.material)}),a.job=O?{...ct,...O,stock:{...ct.stock,...O.stock,...O.stock?.fit!==!1?{width:ct.stock.width,depth:ct.stock.depth}:{}},groups:O.groups||{},shapes:O.shapes||{}}:ct;for(let Q of Object.keys(a.job.shapes))+Q>=a.a.shapes.length&&delete a.job.shapes[Q];a.sel=new Set([...a.sel].filter(Q=>Q<a.a.shapes.length)),await w()}let E=Promise.resolve();function A(O){return E=E.then(async()=>{a.loading="Resizing the drawing\u2026",pt();try{a.scale=O,a.result=null,a.maxStep=Math.min(a.maxStep,3),await L(a.job),q()}catch(G){a.error=G.message||String(G)}a.loading="",pt()}),E}async function w(O=!1){if(!a.a||!(a.job?.stock.thickness>0)){a.plan=null,a.part=null,pt();return}let G=++y;a.planning=!0,O&&(a.result=null),pt(),O&&await _;let ht=performance.now();try{let ct=await e("plan",{tools:a.tools,job:{...a.job,units:a.units},limits:a.limits,paths:O,gcodeOptions:{name:a.fileName,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}});if(G!==y)return;a.slow=N(performance.now()-ht,O)??(O?null:a.slow),a.plan=ct.plan,a.part=ct.part,q(),O&&(a.result=ct,a.simChecks=null)}catch(ct){G===y&&(a.error=ct.message||String(ct))}G===y&&(a.planning=!1,pt())}let D={plan:6e3,paths:15e3,tip:5e3},U=()=>{let O=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,G=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return O&&G};function N(O,G){return!U()||O<(G?D.paths:D.plan)?null:`${G?"Making the toolpaths":"Planning"} took ${Math.round(O/1e3)} s on this small computer. ncCut2D runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function k(O,G=""){return`<div class="ncc-busy" ${G?`style="${G}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${le(O)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): ncCut2D works there, usually several times faster.</div></div></div>`}let V=null,B=setInterval(()=>{if(!n.isConnected){clearInterval(B);return}if(!(a.loading||a.planning||a.result&&!a.simChecks&&a.step===4)){V=null;return}V??=performance.now();let G=performance.now()-V,ht=Math.floor(G/1e3);n.querySelectorAll("[data-elapsed]").forEach(ct=>{ct.textContent=ht>=2?` ${ht} s`:""}),G>=D.tip&&U()&&n.querySelectorAll("[data-slowtip]").forEach(ct=>{ct.hidden=!1})},500),X=null;function q(){if(!a.bytes||!a.job)return;clearTimeout(X);let O={name:a.fileName,bytes:a.bytes,job:a.job,scale:a.scale,savedAt:Date.now()},G=a.partKey,ht=a.recent[0]?.key!==G;X=setTimeout(async()=>{a.recent=await Mm(O,a.recent,G),ht&&pt()},400)}async function z(O){let G=await ia(`part:${O}`);if(G?.bytes)return S(null,G);a.recent=await zu(O,a.recent),a.error="That drawing is no longer kept in this browser.",pt()}function K(O,G){if(O.byteLength!==G.byteLength)return!1;let ht=new Uint8Array(O),ct=new Uint8Array(G);for(let Q=0;Q<ht.length;Q++)if(ht[Q]!==ct[Q])return!1;return!0}function j(){let O=a.bytes?a.partKey:null;return a.recent.filter(G=>G.key!==O)}function lt(O){let G=(Date.now()-O)/864e5;return G<1?"today":G<2?"yesterday":G<30?`${Math.floor(G)} days ago`:new Date(O).toLocaleDateString()}let J=null,Mt=(O,G)=>O.dataset.tabcount!==void 0?{step:1,min:1,max:12}:O.dataset.tabsize?G?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:O.dataset.chamfersize!==void 0?G?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:G?.0625:1,min:0};function pt(){if(!n.isConnected)return;let O=n.querySelector("[data-keep-scroll]"),G=O?O.scrollTop:0,ht=n.querySelector(".ncc-body"),ct=ht&&n.dataset.step===String(a.step)?ht.scrollTop:0;n.dataset.step=a.step;let Q=a.step,dt=[a.a?"Give the stock\u2019s thickness, then choose how each kind of shape is cut and how deep.":"Drop a drawing. ncCut2D groups alike shapes so you choose each kind once.","Pick the material. ncCAM sets the speeds, feeds and depth of each pass.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][Q-1],Xt=[a.a?"What to cut":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",a.simChecks&&!a.simChecks.ok?"Check the warnings":"Ready to cut"][Q-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">ncCut2D<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">DXF, SVG, PDF or AI to G-code</div></div>
        <div class="ncc-steps">${FM.map((W,ot)=>{let it=ot+1,st=it===Q?"on":it<a.maxStep||it<Q?"done":"";return`<button class="ncc-step ${st}" type="button" data-go="${it}" ${it<=a.maxStep?"":"disabled"}><span class="ncc-num">${st==="done"?"\u2713":it}</span>${le(W)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${$e.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${le(Xt)}</h1><p class="ncc-lede">${le(dt)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${a.connected?"ok":""}"></span>${a.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${Q===3?"fixed":""}">${[ut,Fe,mt,St][Q-1]()}</div>
        <div class="ncc-foot">${zt()}</div>
      </section>
      ${a.toast?`<div class="ncc-toast" role="status">${le(a.toast)}</div>`:""}`;let me=n.querySelector("[data-keep-scroll]");me&&(me.scrollTop=G),J&&J.unwire(),J=Fm(n,{selector:"input[data-unit], input[data-tabcount]",imperial:x,stepOf:Mt});let vt=n.querySelector("[data-viewer]");if(vt){vt.replaceWith(f.el);let W=a.loading||Q===4&&!a.result?k(a.loading||"Making toolpaths\u2026"):"";f.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach(ot=>ot.remove()),f.el.insertAdjacentHTML("beforeend",(Q===4?$t():"")+W),f.fit(),Q===2&&ft(),Q===3&&At(),Q===4&&a.result&&oe()}let R=n.querySelector(".ncc-body");R&&ct&&(R.scrollTop=ct)}function zt(){let O=`<button class="ncc-back" type="button" data-go="${a.step-1}" ${a.step>1?"":"disabled"}>Back</button>`;if(a.step===1){let ht=a.a?a.job?.stock.thickness>0?a.plan&&!a.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${O}${ht?`<span class="ncc-foot-note">${ht}</span>`:""}<button class="ncc-next" type="button" data-go="2" ${a.plan&&a.plan.ops.length&&!a.loading&&!a.planning?"":"disabled"}>Next: Stock ${$e.next}</button>`}if(a.step===2)return`${O}<button class="ncc-next" type="button" data-go="3">Next: Operations ${$e.next}</button>`;if(a.step===3){let ht=a.plan&&a.plan.ops.some(ct=>ct.enabled);return`${O}<button class="ncc-next" type="button" data-go="4" ${ht&&!a.planning?"":"disabled"}>Make toolpaths ${$e.next}</button>`}let G=a.simChecks&&!a.simChecks.ok;return`${O}${G?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next" type="button" data-act="load" ${a.result&&a.simChecks&&!G?"":"disabled"}>${$e.load}Load into ncSender</button>`}let Ht={outside:Yn.cutout,inside:Yn.inside,pocket:Yn.pocket,online:Yn.online,off:"#8a94a3"},Qt=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function ut(){if(!a.a&&!a.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${$e.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${Qt}" data-file hidden></label>
        ${a.error?`<div class="ncc-hint bad" style="max-width: 520px">${$e.warn}<span>${le(a.error)}</span></div>`:""}
        ${j().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${j().map(G=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${le(G.key)}"><span class="ncc-file-name">${le(G.name)}</span><span class="ncc-file-sub">${lt(G.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${le(G.key)}" aria-label="Forget ${le(G.name)}" title="Forget">${$e.close}</button></div>`).join("")}</div>`:""}
        ${a.tools.length?"":`<div class="ncc-hint" style="max-width: 520px">${$e.info}<span>Your Tool Library is empty. Add your end mills in Settings \u2192 Tool Library so ncCut2D can pick them.</span></div>`}
      </div>`;let O=a.a;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${$e.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${le(a.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${O?`${g(O.size[0])} \xD7 ${p(O.size[1])} \xB7 ${O.shapes.length} shape${O.shapes.length===1?"":"s"}`:"&nbsp;"}</div></div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${j().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${a.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${j().map(G=>`<option value="${le(G.key)}">${le(G.name)} \xB7 ${lt(G.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${Qt}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${O?Ut():k(a.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Click a shape to choose its cut on its own; shift-click for more. ${gt()}</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${O?`${Ie()}${he()}${be()}${de()}${Oe(!0)}`:""}
      </div>`}let gt=()=>["outside","inside","pocket","online","off"].map(O=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${Ht[O]}"></span> ${le(Ec[O])}</span>`).join(" ");function Ut(){let O=a.a,[G,ht]=O.size,ct=Math.max(G,ht)*.03+1,Q=Ar(a.groups),dt=O.shapes.map((vt,R)=>R).sort((vt,R)=>(O.areas[R]||0)-(O.areas[vt]||0)),Xt=Math.max(G,ht)/500,me=dt.map(vt=>{let R=O.shapes[vt],W=is(O,a.job,vt,Q),ot=R.pts.map((Tt,Ct)=>`${Ct?"L":"M"}${Tt[0].toFixed(3)} ${(ht-Tt[1]).toFixed(3)}`).join("")+(O.loops[vt]?"Z":""),it=Ht[W.cut],st=a.sel.has(vt),Pt=W.cut==="pocket"&&O.loops[vt]?`fill="${it}" fill-opacity="0.22"`:O.loops[vt]?'fill="transparent"':'fill="none"';return`<path d="${ot}" data-shape="${vt}" stroke="${st?"var(--color-accent)":it}" stroke-width="${(st?3:1.4)*Xt}" ${W.cut==="off"?`stroke-dasharray="${4*Xt} ${3*Xt}"`:""} ${Pt} vector-effect="non-scaling-stroke" style="cursor: pointer"><title>${le(Ot(vt))} \xB7 ${le(Ec[W.cut])}${te(W)}</title></path>`}).join("");return`<svg viewBox="${-ct} ${-ct} ${G+2*ct} ${ht+2*ct}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">${me}</svg>`}let te=O=>O.cut==="off"?"":O.depth===null||O.depth===void 0?" \xB7 through":` \xB7 ${p(O.depth)} deep`;function Ot(O){let G=a.a,ht=G.circles[O];if(!G.loops[O])return"Line";if(ht)return`\xD8${p(2*ht.r)} circle`;let ct=zc([G.shapes[O]]);return`${g(ct.w)} \xD7 ${p(ct.h)} shape`}function ce(O){let G=O.idx.length,ht=G>1?`${G} \xD7 `:"";if(O.kind==="outline")return G>1?`Outline (${G} shapes joined)`:"Outline";if(O.kind==="line")return G>1?`${G} lines`:"A line";if(O.kind==="counterbore"){let{sizes:ct,step:Q,last:dt}=O.label;return`${ht}\xD8${p(ct[Q])} ${dt?"hole through the":Q?"inner step of the":"outer step of the"} counterbore${G>1?"s":""} (${ct.map(Xt=>g(Xt)).join(" / ")})`}return O.kind==="circle"?`${ht}\xD8${p(O.label.d)} circle${G>1?"s":""}`:`${ht}${g(O.label.w)} \xD7 ${p(O.label.h)} ${O.kind==="rect"?"rectangle":"shape"}${G>1?"s":""}`}let ve=O=>O?["outside","inside","pocket","online","off"]:["online","off"];function se(O,G,ht){let ct=ve(ht).map(Xt=>`<option value="${Xt}" ${G.cut===Xt?"selected":""}>${le(Ec[Xt])}</option>`).join(""),Q=G.depth===null||G.depth===void 0,dt=G.cut==="off"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${le(O)}" ${Q?"checked":""}> Through</label>
      ${Q?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${a.units})" data-depth="${le(O)}" value="${v(G.depth)}"><span class="ncc-unit">${a.units} deep</span>`}`;return`<div class="ncc-choose"><select class="ncc-select" data-cut="${le(O)}" aria-label="Cut">${ct}</select>${dt}</div>`}function de(){let O=Ar(a.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${a.groups.map(ht=>{let ct=is(a.a,a.job,ht.idx[0],O),Q=ht.idx.filter(dt=>a.job.shapes[dt]).length;return`<div class="ncc-decide" data-hover="${le(ht.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${Ht[ct.cut]}"></span>${le(ce(ht))}${Q?`<small> \xB7 ${Q} set on ${Q>1?"their":"its"} own</small>`:""}</div>
        ${se(ht.key,ct,ht.kind!=="line")}
      </div>`}).join("")}</div>`}function be(){if(!a.sel.size)return"";let O=[...a.sel],G=Ar(a.groups),ht=is(a.a,a.job,O[0],G),ct=O.every(dt=>a.a.loops[dt]),Q=O.some(dt=>a.job.shapes[dt]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${O.length>1?`${O.length} shapes selected`:le(Ot(O[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${se("sel",ht,ct)}
        ${Q?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function he(){let O=a.job.stock.thickness,G=O?v(O):"";return`<div class="ncc-card ${O?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${O?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${a.units})" data-thick data-blank-ok value="${G}" placeholder="?"><span class="ncc-unit">${a.units}</span>${a.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${v(a.stockT)} ${a.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${v(a.stockT)} ${a.units}">Stock</button>`:""}</div></div>
      </div>`}function Ie(){let O=a.a,G=zc(a.raw),ht=a.info?.units==null||a.info?.units==="unitless",ct=Math.round(a.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((Q,dt)=>`<div class="ncc-field"><label for="ncc-size${dt}">${Q} (${a.units})</label><input id="ncc-size${dt}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${dt}" value="${v(O.size[dt])}"></div>`).join("")}</div>
        <div class="ncc-row-sub">${ct===100?"As drawn":`Scaled to ${ct}%`}${a.info?.units?` \xB7 the file says ${le(a.info.units)}`:""}.${ct!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${ht&&ct===100&&Math.max(G.w,G.h)<50?`<div class="ncc-hint">${$e.info}<span>Only ${g(Math.max(G.w,G.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${a.info?.notes?`<div class="ncc-hint">${$e.info}<span>${le(a.info.notes)}</span></div>`:""}
      </div>`}function Oe(){let O=a.slow?`<div class="ncc-hint">${$e.info}<span>${le(a.slow)}</span></div>`:"";return a.plan?O+a.plan.warnings.map(G=>`<div class="ncc-hint ${G.kind==="notool"?"bad":""}">${G.kind==="notool"?$e.warn:$e.info}<span>${le(G.text)}</span></div>`).join(""):O}let Ve=null;function Fe(){let O=a.job,G=a.plan?.stock||Ac(a.a,O),ht=Object.entries(cs).map(([Q,dt])=>`<button class="ncc-pick ncc-mat ${O.material===Q?"sel":""}" type="button" data-material="${Q}"><span class="ncc-mat-swatch" style="background: ${Cr[Q]}"></span>${le(dt.name)}<small>${le(dt.note)}</small></button>`).join(""),ct=(Q,dt,Xt)=>`<div class="ncc-field"><label for="ncc-${Q}">${dt}</label><input id="ncc-${Q}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-stock="${Q}" value="${v(Xt)}" ${O.stock.fit&&Q!=="thickness"?"disabled":""}></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${ht}</div></div>
        <div class="ncc-card">
          ${He("fit","Size the stock to the drawing",`Adds ${p(O.stock.margin)} on every side`,O.stock.fit)}
          <div class="ncc-fields">${ct("width",`Width X (${a.units})`,G.width)}${ct("depth",`Depth Y (${a.units})`,G.depth)}${ct("thickness",`Thickness Z (${a.units})`,G.thickness)}</div>
        </div>
        <div class="ncc-card">
          ${He("tabs","Leave tabs to hold the part",O.tabs.enabled?`${g(Je().height)} \xD7 ${p(Je().length)}, so the part stays put until you cut it free`:"The part comes loose at the end",O.tabs.enabled)}
          ${O.tabs.enabled?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Number of tabs</span><input class="ncc-input ncc-mono" type="text" inputmode="numeric" autocomplete="off" data-tabcount aria-label="Number of tabs" value="${O.tabs.count}"></div>
          ${H("height","Tab thickness","Thinner tabs","Thicker tabs")}
          ${H("length","Tab length","Shorter tabs","Longer tabs")}`:""}
        </div>
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${I(G)}
          <div style="font-size: 14px">X Y zero: <strong>${le(nt(O.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${O.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${O.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let He=(O,G,ht,ct)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${le(G)}</div><div class="ncc-row-sub">${le(ht)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${ct}" aria-label="${le(G)}" data-toggle="${O}"></button></div>`;function nt(O){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[O]}let Je=()=>({...ui(a.job.material),...Object.fromEntries(["height","length"].filter(O=>a.job.tabs[O]!=null).map(O=>[O,a.job.tabs[O]]))}),Ae=()=>a.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function H(O,G,ht,ct){let Q=Je()[O];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${G}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${O}" aria-label="${G} (${a.units})" value="${v(Q)}"></div>`}function I(O){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${g(O.width)} \xD7 ${g(O.depth)} \xD7 ${p(O.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let at=null;function ft(){let O=a.plan?.stock||Ac(a.a,a.job),G=Kp.map(Q=>({key:Q,...Lu(O,{xy:Q,z:"top"})})),ht=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",ct=`${a.part?.positions?.length}|${O.width}|${O.depth}|${O.thickness}`;f.keepCamera=at===ct,f.showZero({stock:O,part:a.part,points:G,selected:a.job.zero.xy,zFace:a.job.zero.z,color:Cr[a.job.material],accent:ht}),at=ct,Ve=null,jt=null,f.onPick=null,f.onMarker=Q=>{Q!==a.job.zero.xy&&(a.job.zero.xy=Q,We())},f.onAxis=null}function mt(){let O=a.plan;if(!O)return k("Planning\u2026","position: static; flex: 1");let G=O.ops.map(vt=>{let R=xt(vt);return`<div class="ncc-op ${vt.enabled?"":"off"} ${a.focusOp===vt.id?"focus":""}" data-focus="${vt.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${Yn[vt.kind]} 16%, transparent); color: ${Yn[vt.kind]}">${$e[vt.kind]||$e.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${le(vt.label)}</div><div class="ncc-op-sub ncc-mono">${le(vt.detail)}</div></div>
        <select class="ncc-select" data-tool="${vt.id}" aria-label="Tool for ${le(vt.label)}">${R.map(W=>`<option value="${W.id}" ${W.id===vt.tool.id?"selected":""}>T${hs(W,a.numbering)} \xB7 ${le(W.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${vt.enabled}" aria-label="${le(vt.label)}" data-op="${vt.id}"></button>
      </div>`}).join(""),ht=Cc(O),ct=new Map;for(let vt of O.ops)vt.enabled&&vt.kind!=="face"&&ct.set(vt.tool.id,(ct.get(vt.tool.id)||0)+1);let Q=[...ct].sort((vt,R)=>R[1]-vt[1])[0]?.[0],dt=O.ops.find(vt=>vt.enabled&&vt.tool.id===Q)||O.ops.find(vt=>vt.enabled),Xt=dt?.feeds,me=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(zn).map(([vt,R])=>`<button type="button" class="${a.job.finish===vt?"sel":""}" data-finish="${vt}">${R.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${p(.2,a.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[a.job.finish]}</div>
            ${Xt?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${le(dt.tool.name)}<br>${le(cs[a.job.material].name)}${Xt.rpm>0?` \xB7 ${Xt.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${a.units==="in"?`${g(Xt.feed,1)} in/min`:`${Xt.feed.toLocaleString()} mm/min`} \xB7 ${p(Xt.stepdown,a.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${ht.map(vt=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${hs(vt,a.numbering)}</span> ${le(vt.name)}</span><span class="ncc-slot ${d(vt)?"":"hand"}">${d(vt)?`Slot ${vt.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${ht.some(vt=>!vt.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-ops">${G}</div>${Lt()}${Oe(!1)}<div class="ncc-plan-pair-in">${me}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${me}</div>
      </div>`}function At(){let G=(a.plan?.ops||[]).filter(ht=>ht.enabled&&ht.kind!=="face").flatMap(ht=>{let ct=a.focusOp&&a.focusOp!==ht.id;return ht.kind==="chamfer"?ht.show.map(dt=>({loops:dt.loops,z:dt.z+.05,color:Yn.chamfer,opacity:ct?.2:1,top:dt.z})):{loops:ht.region||(ht.lines||[]).map(dt=>dt.pts)||[],z:ht.kind==="cutout"?ht.zTop+.05:Math.max(ht.zBottom,0)+.05,color:Yn[ht.kind],dashed:ht.kind==="cutout",opacity:ct?.2:1,top:ht.zTop}});f.keepCamera=Ve===a.part?.positions,f.showPart(a.part,G),Ve=a.part?.positions,jt=null,at=null,f.onFrame=null,f.onMarker=null,f.onPick=null}function Lt(){let O=a.job.chamfer,G=O?.size>0,ht=G?O.size:Fc.size,ct=O?.edges||"all",Q=G?a.plan.ops.some(dt=>dt.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${le(Q)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${G}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${G?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${a.units})" value="${v(ht)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([dt,Xt])=>`<button type="button" class="${ct===dt?"sel":""}" data-chamfer-edges="${dt}">${Xt}</button>`).join("")}</div>`:""}
      </div>`}function xt(O){let G=O.kind==="drill"?["drill"]:O.kind==="face"?["surfacing","flat"]:O.kind==="finish3d"?["ball","flat"]:O.kind==="chamfer"?["vbit","chamfer"]:O.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(O.kind)?["flat","pen","drag knife"]:["flat"],ht=a.tools.filter(ct=>G.includes(ct.kind)&&(O.angle==null||Math.abs(ct.angle/2-O.angle)<=1.5)).sort((ct,Q)=>Q.diameter-ct.diameter);return ht.some(ct=>ct.id===O.tool.id)?ht:[O.tool,...ht]}function St(){let O=a.result,G=O?.plan,ht=G?Cc(G):[],ct=G?G.ops.filter(Q=>Q.enabled).reduce((Q,dt,Xt,me)=>Q+(Xt>0&&me[Xt-1].tool.id!==dt.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${Rt()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${G?Math.max(1,Math.round(O.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${ht.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${G?ct:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${Yt()}</div>
        ${a.slow?`<div class="ncc-hint">${$e.info}<span>${le(a.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${le(It())}${O?` \xB7 ${(O.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A ncCut2D"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${a.saveToFm?"Load into ncSender also saves it in ncCut2D.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!a.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
        </div>
      </div>`}let It=()=>`${(a.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")}.nc`;function Yt(){let O=a.simChecks;return O?O.items.map(G=>`<div class="ncc-check"><span class="ncc-ck ${G.state}">${G.state==="bad"?$e.cross:G.state==="info"?"!":$e.check}</span><span>${le(G.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${a.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let Y={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function Rt(){if(!a.result)return"";let G=a.result.plan.ops.filter(Q=>Q.enabled&&Q.track),ht=Y.total||1,ct=G[Math.max(0,Y.opIndexAt?.(Y.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${Y.playing?"Pause":"Play"}">${Y.playing?$e.pause:$e.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(ht)}" aria-valuenow="${Math.round(Y.t)}">
          ${G.map(Q=>`<i style="width: ${(Q.seconds||0)/ht*100}%; background: ${Yn[Q.kind]}"></i>`).join("")}
          <b style="width: ${Y.t/ht*100}%"></b><em style="left: ${Y.t/ht*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${os(G,ct)}</span><span class="ncc-mono" data-pb="clock">${Uc(Y.t)} / ${Uc(ht)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([Q,dt])=>`<button type="button" style="padding: 6px 8px" class="${Y.speed===Q?"sel":""}" data-speed="${Q}">${dt}</button>`).join("")}</div>`}function $t(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${f.paths?.visible!==!1&&a.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${a.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let jt=null;function oe(){if(jt===a.result){et();return}jt=a.result,Ve=null,at=null,f.onMarker=null,f.onPick=null;let O=a.result.plan,G=O.ops.filter(vt=>vt.enabled&&vt.track),ht=Li.cellFor(O.stock,U()?380*380:520*520);Y.ops=G,Y.hm=hm(new Li(O.stock,ht)),Y.colors=O.ops.map(vt=>{let R=new re(vt.tool.kind==="pen"?"#1d3fae":vt.tool.kind==="drag knife"?"#1a1410":Yn[vt.kind]);return(vt.tool.kind==="pen"||vt.tool.kind==="drag knife")&&(R.ink=!0),R}),Y.stamps=O.ops.map(vt=>Nu(vt.tool,ht));let ct=0;for(let vt of G)ct+=vt.track.length/4;Y.moves=new Float32Array(ct*4),Y.opOf=new Uint16Array(ct),Y.cum=new Float64Array(ct);let Q=0,dt=0,Xt=null,me=a.maxRapid||5e3;for(let vt of G){let R=O.ops.indexOf(vt);for(let W=0;W<vt.track.length;W+=4,Q++){if(Y.moves.set(vt.track.subarray(W,W+4),Q*4),Y.opOf[Q]=R,Xt){let ot=Math.hypot(vt.track[W]-Xt[0],vt.track[W+1]-Xt[1],vt.track[W+2]-Xt[2]);dt+=ot/(vt.track[W+3]>0?vt.track[W+3]:me)*60}Xt=[vt.track[W],vt.track[W+1],vt.track[W+2]],Y.cum[Q]=dt}}Y.total=dt,Y.opIndexAt=vt=>{let R=Math.min(ct-1,Nt(Y.cum,vt));return G.indexOf(O.ops[Y.opOf[R]])},Y.t=0,Y.i=1,Y.cursor=null,Y.toolOp=-1,Y.snaps=[],Y.goal=null,Y.cutT=0,f.showStock(Y.hm,Cr[O.job.material]||Cr.mdf,a.part);{let vt=Y.hm,R=[vt.x0,vt.y0,vt.bottom],W=[vt.x0+(vt.nx-1)*vt.cell,vt.y0+(vt.ny-1)*vt.cell,vt.top];for(let ot of G){let it=ot.tool.diameter/2;for(let st=0;st<ot.track.length;st+=4)ot.track[st+3]!==0&&(R[0]=Math.min(R[0],ot.track[st]-it),W[0]=Math.max(W[0],ot.track[st]+it),R[1]=Math.min(R[1],ot.track[st+1]-it),W[1]=Math.max(W[1],ot.track[st+1]+it))}f.frame(R,W)}f.showPaths(G),a.showPaths=a.showPaths??!1,et(),Bt(0),Y.speed=[1,5,25].includes(o.playSpeed)?o.playSpeed:5,Y.rate=Math.max(1,Y.total/600/5),f.onFrame=_n,Ir(O),Y.playing=!1,Rn()}function et(){f.paths&&(f.paths.visible=!!a.showPaths),f.partGhost&&(f.partGhost.visible=!!a.showPart)}function Nt(O,G){let ht=0,ct=O.length;for(;ht<ct;){let Q=ht+ct>>1;O[Q]<G?ht=Q+1:ct=Q}return ht}let yt=O=>({x:Y.moves[O*4],y:Y.moves[O*4+1],z:Y.moves[O*4+2],r:Y.moves[O*4+3]===0});function Dt(O,G=1/0){let ht=Y.hm,ct=Y.cum.length,Q=1/0,dt=-1,Xt=(vt,R,W)=>{let ot=a.result.plan.ops[W].tool.diameter/2/ht.cell+3,it=Math.floor((Math.min(vt.y,R.y)-ht.y0)/ht.cell-ot),st=Math.ceil((Math.max(vt.y,R.y)-ht.y0)/ht.cell+ot);Q=Math.min(Q,Math.max(0,it)),dt=Math.max(dt,Math.min(ht.ny-1,st))},me=0;for(;Y.i<ct&&Y.cum[Y.i]<=O;){if((++me&31)===0&&performance.now()>G)return Y.cutT=Y.cum[Y.i-1],[Q,dt,!1];!Y.cursor&&(Y.opOf[Y.i]!==Y.opOf[Y.i-1]||Math.floor(Y.cum[Y.i]/Y.total*10)>Math.floor(Y.cum[Y.i-1]/Y.total*10))&&Pr();let vt=Y.cursor||yt(Y.i-1),R=yt(Y.i),W=Y.opOf[Y.i];R.r||(Du(ht,a.result.plan.ops[W].tool,vt,R,W),Xt(vt,R,W)),Y.cursor=null,Y.i++}if(Y.i<ct&&O>Y.cum[Y.i-1]){let vt=Y.cursor||yt(Y.i-1),R=yt(Y.i),W=Y.opOf[Y.i],ot=Y.cum[Y.i-1],it=(O-ot)/(Y.cum[Y.i]-ot||1),st=yt(Y.i-1),Pt={x:st.x+(R.x-st.x)*it,y:st.y+(R.y-st.y)*it,z:st.z+(R.z-st.z)*it};R.r||(Du(ht,a.result.plan.ops[W].tool,vt,Pt,W),Xt(vt,Pt,W)),Y.cursor=Pt}return Y.cutT=O,[Q,dt,!0]}function Bt(O){let G=Y.cum.length;if(!G)return;let ht=Math.min(G-1,Nt(Y.cum,O)),ct=Y.opOf[ht];if(ct!==Y.toolOp){let vt=a.result.plan.ops[ct];f.setTool(vt.tool,vt.zTop-vt.zBottom),Y.toolOp=ct}let Q=yt(Math.max(0,ht-1)),dt=yt(ht),Xt=ht>0?Y.cum[ht-1]:0,me=ht>0?Math.max(0,Math.min(1,(O-Xt)/(Y.cum[ht]-Xt||1))):1;f.moveTool(Q.x+(dt.x-Q.x)*me,Q.y+(dt.y-Q.y)*me,Q.z+(dt.z-Q.z)*me)}let wt=0,qt=0,Gt=0,Me=[1/0,-1],Ee={drag:12,catchUp:250};function _n(O){let G=wt?Math.min(.1,(O-wt)/1e3):0;if(wt=O,!Y.cum||(Y.playing&&(Y.t=Math.min(Y.total,Y.t+G*Y.speed*Y.rate),Y.goal=Y.t),Y.goal==null))return;let[ht,ct,Q]=Dt(Y.goal,performance.now()+(Y.dragging||Y.playing?Ee.drag:Ee.catchUp));Me[0]=Math.min(Me[0],ht),Me[1]=Math.max(Me[1],ct),(Q||Y.playing||O-Gt>250)&&(f.refreshStock(Me[0],Me[1],Y.colors),Me[0]=1/0,Me[1]=-1,Gt=O),Q&&(Y.goal=null),Y.playing&&(Bt(Y.t),Y.t>=Y.total?(Y.playing=!1,Rn()):O-qt>200&&(qt=O,Rn()))}let bn=["h","op","sx","sy","wx","wy","gap","deep"];function Pr(){Y.snaps.some(O=>O.i===Y.i)||Y.snaps.push({i:Y.i,data:bn.map(O=>Y.hm[O].slice())})}function rs(O){if(O=Math.max(0,Math.min(Y.total,O)),O<(Y.cutT??0)){let G=Y.snaps.filter(ht=>Y.cum[ht.i-1]<=O).sort((ht,ct)=>ct.i-ht.i)[0];G?(bn.forEach((ht,ct)=>Y.hm[ht].set(G.data[ct])),Y.i=G.i):(Y.hm.h.fill(Y.hm.top),Y.hm.op.fill(0),Y.hm.sx.fill(0),Y.hm.sy.fill(0),Y.hm.wx.fill(0),Y.hm.wy.fill(0),Y.hm.gap.fill(1/0),Y.hm.deep.fill(-1/0),Y.i=1),Y.cursor=null,Y.cutT=Y.i>1?Y.cum[Y.i-1]:0,f.refreshStock(0,Y.hm.ny-1,Y.colors)}Y.goal=O,Y.t=O,Bt(O),Rn()}let os=(O,G)=>G?`Step ${O.indexOf(G)+1} of ${O.length} \xB7 ${le(G.label)} \xB7 T${hs(G.tool,a.numbering)}`:"";function Rn(){let O=n.querySelector("[data-playbar]");if(!O)return;if(O._result!==a.result||O._total!==Y.total||!O.querySelector("[data-scrub]")){O.innerHTML=Rt(),O._result=a.result,O._total=Y.total;return}let G=a.result.plan.ops.filter(R=>R.enabled&&R.track),ht=Y.total||1,ct=`${Y.t/ht*100}%`,Q=G[Math.max(0,Y.opIndexAt?.(Y.t)??0)],dt=O.querySelector("[data-scrub]");dt.querySelector("b").style.width=ct,dt.querySelector("em").style.left=ct,dt.setAttribute("aria-valuenow",String(Math.round(Y.t)));let Xt=(R,W)=>{R&&R.innerHTML!==W&&(R.innerHTML=W)};Xt(O.querySelector('[data-pb="step"]'),os(G,Q)),Xt(O.querySelector('[data-pb="clock"]'),`${Uc(Y.t)} / ${Uc(ht)}`);let me=O.querySelector('[data-act="play"]'),vt=Y.playing?"Pause":"Play";me.getAttribute("aria-label")!==vt&&(me.setAttribute("aria-label",vt),me.innerHTML=Y.playing?$e.pause:$e.play);for(let R of O.querySelectorAll("[data-speed]"))R.classList.toggle("sel",+R.dataset.speed===Y.speed)}function Ir(O){setTimeout(()=>{if(a.result?.plan!==O)return;let G=a.result?.collisions||[],ht=[];if(ht.push(G.length?{state:"bad",text:`${G.length} fast move${G.length>1?"s go":" goes"} into the material (${[...new Set(G.map(dt=>O.ops.find(Xt=>Xt.id===dt.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),a.travel){let dt=O.stock.width<=a.travel.x&&O.stock.depth<=a.travel.y;ht.push(dt?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${g(a.travel.x)} \xD7 ${p(a.travel.y)}).`})}let ct=Cc(O);ht.push(ct.every(dt=>dt.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),O.ops.find(dt=>dt.kind==="cutout"&&dt.enabled)&&ht.push({state:"ok",text:`The cut-out goes ${p(O.job.throughDepth,a.units==="in"?3:1)} into the spoilboard${O.job.tabs.enabled?`, with ${O.job.tabs.count} tabs`:""}`}),O.warnings.some(dt=>dt.kind==="undercut")&&ht.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),a.simChecks={ok:!ht.some(dt=>dt.state==="bad"),items:ht},pt()},50)}let Rs=O=>{if(!(O<1||O>4||O>a.maxStep+1)){if(O===4&&a.step!==4){Y.playing=!1,a.step=4,a.maxStep=4,pt(),w(!0);return}a.step=O,a.maxStep=Math.max(a.maxStep,O),O!==4&&(Y.playing=!1),pt()}},We=()=>{a.maxStep=Math.min(a.maxStep,Math.max(a.step,3)),a.result=null,w(!1)};n.addEventListener("click",O=>{let G=O.target.closest("[data-shape]");if(G||O.target.closest("[data-drawing]")){let dt=G?+G.dataset.shape:null;return dt===null?a.sel=new Set:O.shiftKey||O.metaKey||O.ctrlKey?a.sel.has(dt)?a.sel.delete(dt):a.sel.add(dt):a.sel=a.sel.size===1&&a.sel.has(dt)?new Set:new Set([dt]),pt()}let ht=O.target.closest("[data-focus]");if(ht&&!O.target.closest("button, select")){a.focusOp=a.focusOp===ht.dataset.focus?null:ht.dataset.focus,pt();return}let ct=O.target.closest("button, [data-scrub]");if(!ct||ct.disabled)return;let Q=ct.dataset;if(Q.go)return Rs(+Q.go);if(Q.stockT!==void 0)return a.stockT>0&&(a.job.stock.thickness=a.stockT),We();if(Q.material)return a.job.material=Q.material,Object.assign(a.job.tabs,ui(Q.material)),We();if(Q.zero)return a.job.zero.xy=Q.zero,We();if(Q.z)return a.job.zero.z=Q.z,l({zeroZ:Q.z}),We();if(Q.finish)return a.job.finish=Q.finish,We();if(Q.toggle==="fit"){let dt=a.plan?.stock;return a.job.stock.fit=!a.job.stock.fit,!a.job.stock.fit&&dt&&Object.assign(a.job.stock,{width:dt.width,depth:dt.depth,thickness:dt.thickness}),We()}if(Q.scale==="reset")return A(1);if(Q.scale==="inch")return A(us.INCH);if(Q.act==="unselect")return a.sel=new Set,pt();if(Q.act==="sel-reset"){for(let dt of a.sel)delete a.job.shapes[dt];return We()}if(Q.toggle==="tabs")return a.job.tabs.enabled=!a.job.tabs.enabled,We();if(Q.toggle==="savefm")return a.saveToFm=!a.saveToFm,pt(),l({saveToFileManager:a.saveToFm}).then(dt=>dt||Ni("Couldn\u2019t remember Save to File Manager for next time."));if(Q.toggle==="chamfer"){let dt=a.job.chamfer||{};return a.job.chamfer=dt.size>0?{...dt,last:dt.size,size:0}:{edges:"all",...dt,size:dt.last||Fc.size},We()}if(Q.chamferEdges)return a.job.chamfer.edges=Q.chamferEdges,We();if(Q.op)return a.job.disabled[Q.op]=!a.job.disabled[Q.op],We();if(Q.speed)return Y.speed=+Q.speed,l({playSpeed:Y.speed}),Rn();if(Q.act==="play")return Y.t>=Y.total&&rs(0),Y.playing=!Y.playing,wt=0,Rn();if(Q.act==="paths"){a.showPaths=!a.showPaths,et(),ct.classList.toggle("on",a.showPaths);return}if(Q.act==="ghost"){a.showPart=!a.showPart,et(),ct.classList.toggle("on",a.showPart);return}if(Q.act==="close")return ai();if(Q.recentOpen)return z(Q.recentOpen);if(Q.forget)return zu(Q.forget,a.recent).then(dt=>{a.recent=dt,pt()});if(Q.act==="load")return Ls(ct)}),n.addEventListener("pointerdown",O=>{if(!O.target.closest("[data-scrub]")||!Y.cum)return;let ht=Y.playing;Y.playing=!1,Y.dragging=!0;let ct=me=>{let vt=n.querySelector("[data-scrub]").getBoundingClientRect();vt.width>0&&rs((me-vt.left)/vt.width*Y.total)};ct(O.clientX);let Q=null,dt=me=>{Q===null&&requestAnimationFrame(()=>{let vt=Q;Q=null,ct(vt)}),Q=me.clientX},Xt=()=>{Y.dragging=!1,window.removeEventListener("pointermove",dt),window.removeEventListener("pointerup",Xt),Y.playing=ht&&Y.t<Y.total,wt=0,Rn()};window.addEventListener("pointermove",dt),window.addEventListener("pointerup",Xt)}),n.addEventListener("change",O=>{let G=O.target;if(G.matches("input[data-unit]")){if(G.dataset.done===G.value)return;G.dataset.done=G.defaultValue=G.value}if(G.matches("[data-file]"))return S(G.files[0]);if(G.matches("[data-recent]"))return G.value&&z(G.value);if(G.dataset.tabcount!==void 0){let ct=Math.round(parseFloat(G.value.replace(",",".")));return Number.isFinite(ct)?(a.job.tabs.count=Math.max(1,Math.min(12,ct)),c("count"),We()):pt()}if(G.dataset.tabsize){let ct=b(G),Q=Ae();return ct?(a.job.tabs[G.dataset.tabsize]=Math.max(Q.min,Math.min(Q.max,Math.round(ct/Q.grid)*Q.grid)),c(G.dataset.tabsize),We()):pt()}if(G.dataset.chamfersize!==void 0){let ct=b(G),Q=a.job.chamfer;return ct?(Q.size=Math.max(Fc.min,Math.min(Fc.max,ct)),Q.last=Q.size,We()):pt()}if(G.dataset.tool)return a.job.toolOverride[G.dataset.tool]=+G.value||G.value,We();if(G.dataset.size){let ct=+G.dataset.size,Q=b(G);if(!(Q&&a.a?.size[ct]>0))return pt();let dt=Q/a.a.size[ct];return Math.abs(dt-1)<1e-9?pt():A(a.scale*dt)}if(G.matches("[data-thick]")){let ct=b(G);return ct&&(a.job.stock.thickness=ct),We()}let ht=G.dataset.cut??G.dataset.through??G.dataset.depth;if(ht!==void 0){let ct=ht==="sel"?[...a.sel].map(Q=>a.job.shapes[Q]||={}):[a.job.groups[ht]||={}];if(ht==="sel"){let Q=Ar(a.groups);[...a.sel].forEach((dt,Xt)=>{let me=is(a.a,{...a.job,shapes:{}},dt,Q);ct[Xt].cut===void 0&&Object.assign(ct[Xt],{cut:me.cut,depth:me.depth})})}else{let Q=a.groups.find(Xt=>Xt.key===ht),dt=is(a.a,{...a.job,groups:{},shapes:{}},Q.idx[0],null);ct[0].cut===void 0&&Object.assign(ct[0],{cut:dt.cut,depth:dt.depth})}for(let Q of ct)if(G.dataset.cut!==void 0)Q.cut=G.value,Q.depth=G.value==="pocket"||G.value==="online"?Q.depth??a.job.depths[G.value]:G.value==="off"?Q.depth:null;else if(G.dataset.through!==void 0)Q.depth=G.checked?null:Math.max(.1,Math.min(a.job.depths[Q.cut]||a.job.depths.pocket,(a.job.stock.thickness||6)-.5));else{let dt=b(G);dt&&(Q.depth=dt)}return We()}if(G.dataset.stock){let ct=b(G);return ct&&(a.job.stock[G.dataset.stock]=ct),We()}}),Om(n,{imperial:x});let kn=O=>{O?.isConnected&&O.matches("input[data-unit]")&&O.value!==O.defaultValue&&O.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",O=>kn(O.target)),n.addEventListener("keydown",O=>{O.key==="Enter"&&kn(O.target)}),n.addEventListener("dragover",O=>{let G=O.target.closest("[data-drop]");G&&(O.preventDefault(),G.classList.add("over"))}),n.addEventListener("dragleave",O=>{let G=O.target.closest("[data-drop]");G&&G.classList.remove("over")}),n.addEventListener("drop",O=>{O.target.closest("[data-drop]")&&(O.preventDefault(),S(O.dataTransfer.files[0]))});function Ni(O){a.toast=O,pt(),setTimeout(()=>{a.toast===O&&(a.toast="",pt())},2600)}async function Ls(O){O.disabled=!0;let G=!!a.saveToFm,ht=G?oi(It()).catch(ct=>ct):null;try{let ct=await i.post("/api/gcode-files/load-temp",{filename:It(),content:a.result.gcode});if(!ct.ok)throw new Error(`ncSender said ${ct.status}`);if(G)try{let Q=await ht;if(Q instanceof Error)throw Q;let dt=await i.post("/api/gcode-files/file/save",{path:Q,content:a.result.gcode});if(!dt.ok)throw new Error(`save failed (${dt.status})`)}catch(Q){alert(`The program was loaded, but saving it to File Manager failed: ${Q.message}`)}ai()}catch(ct){O.disabled=!1,Ni(`Couldn\u2019t load the program: ${ct.message}`)}}async function oi(O){let G=O.replace(/\.nc$/,""),ht=new Set,ct=Q=>{for(let dt of Q||[])dt.type==="folder"?ct(dt.children):ht.add(dt.path)};ct((await i.get("/api/gcode-files"))?.tree);for(let Q=1;Q<1e3;Q++){let dt=`ncCut2D/${Q<2?O:`${G} (${Q}).nc`}`;if(!ht.has(dt))return dt}throw new Error("too many saved copies")}function ai(){Y.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}pt(),window.__nccut2d={S:a,PLAY:Y,viewer:f,seek:O=>rs(O)}}var Fc,FM,le,Uc,Ke,$e,km=ae(()=>{na();Pc();_m();Sm();Am();Im();Um();Fc={size:1,min:.5,max:6,step:.5},FM=["Drawing","Stock & Zero","Operations","Preview & Load"],le=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Uc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ke=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,$e={close:Ke('<path d="M6 6l12 12M18 6L6 18"/>'),next:Ke('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:Ke('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:Ke('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:Ke('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:Ke('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:Ke('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:Ke('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:Ke('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:Ke('<path d="M3 9h18M3 15h18"/>'),pocket:Ke('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:Ke('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:Ke('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:Ke('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:Ke('<path d="M3 18h6v-6h6V6h6"/>'),cutout:Ke('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:Ke('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:Ke('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:Ke('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Pc();function Ou(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=Tc(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:o,gcodeOptions:c,timing:l}){if(!n)throw new Error("No drawing open.");let a=nm(n,e,i,s),f=Eu(a);o&&qp(a);let d=o?rm(a,l):0,g=o?sm(a,c):"",p=o?um(a,Li.cellFor(a.stock,300*300)).collisions.map(x=>({op:x.op,at:x.at})):[];for(let x of a.ops){if(!x.moves)continue;let v=new Float32Array(x.moves.length*4);x.moves.forEach((b,y)=>{v[y*4]=b.x,v[y*4+1]=b.y,v[y*4+2]=b.z,v[y*4+3]=b.r?0:b.f}),x.track=v,delete x.moves}return{plan:a,gcode:g,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var zm="0.1.6-mxclvc2q";if(typeof document>"u"){let n=Ou();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcCut2D=window.NcCut2D||{};n.build!==zm&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=zm,n.mount=async(i,s)=>{let{mountApp:o}=await Promise.resolve().then(()=>(km(),Bm));try{o(i,s,await t(s))}catch(c){i.textContent=`ncCut2D could not start: ${c.message||c}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let c=0,l=new Map;s.onmessage=({data:d})=>{let g=l.get(d.id);g&&(l.delete(d.id),d.ok?g.resolve(d.result):g.reject(new Error(d.error)))};let a=(d,g={},p=[])=>new Promise((x,v)=>{let b=++c;l.set(b,{resolve:x,reject:v}),s.postMessage({...g,id:b,type:d},p)});if(await Promise.race([a("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return a.worker=s,a;s.terminate()}let o=Ou();return await o({type:"init"}),(c,l={})=>o({...l,type:c})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
