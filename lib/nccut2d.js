(()=>{var $m=Object.create;var zc=Object.defineProperty;var qm=Object.getOwnPropertyDescriptor;var Zm=Object.getOwnPropertyNames;var Jm=Object.getPrototypeOf,jm=Object.prototype.hasOwnProperty;var ce=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Xu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Wu=(n,t)=>{for(var e in t)zc(n,e,{get:t[e],enumerable:!0})},Km=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Zm(t))!jm.call(n,s)&&s!==e&&zc(n,s,{get:()=>t[s],enumerable:!(i=qm(t,s))||i.enumerable});return n};var Yu=(n,t,e)=>(e=n!=null?$m(Jm(n)):{},Km(t||!n||!n.__esModule?zc(e,"default",{value:n,enumerable:!0}):e,n));function oa(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function Us(n,t,e,i,s,o=!0){let c=s-i;o&&c<=0&&(c+=Math.PI*2),!o&&c>=0&&(c-=Math.PI*2);let l=oa(e,c);return Array.from({length:l+1},(a,f)=>{let d=i+c*f/l;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function la(n,t,e,i,s,o=0,c=Math.PI*2){let l=Math.hypot(e,i),a=Math.atan2(i,e),f=l*s,d=c-o;d<=0&&(d+=Math.PI*2);let g=oa(l,d),p=Math.cos(a),x=Math.sin(a);return Array.from({length:g+1},(_,b)=>{let y=o+d*b/g,v=l*Math.cos(y),A=f*Math.sin(y);return[n+v*p-A*x,t+v*x+A*p]})}function Di(n,t,e,i,s=[n],o=.01,c=0){let l=$u(t,n,i),a=$u(e,n,i);if(c>16||Math.max(l,a)<=o)return s.push(i),s;let f=(y,v)=>[(y[0]+v[0])/2,(y[1]+v[1])/2],d=f(n,t),g=f(t,e),p=f(e,i),x=f(d,g),_=f(g,p),b=f(x,_);return Di(n,d,x,b,s,o,c+1),Di(b,_,p,i,s,o,c+1),s}function $u(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],o=Math.hypot(i,s);return o<1e-12?_i(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/o}function qu(n,t,e,i,s,o,c){if(!t||!e||n[0]===c[0]&&n[1]===c[1])return[n,c];t=Math.abs(t),e=Math.abs(e);let l=i*Math.PI/180,a=Math.cos(l),f=Math.sin(l),d=(n[0]-c[0])/2,g=(n[1]-c[1])/2,p=a*d+f*g,x=-f*d+a*g,_=p*p/(t*t)+x*x/(e*e);_>1&&(t*=Math.sqrt(_),e*=Math.sqrt(_));let b=t*t*e*e-t*t*x*x-e*e*p*p,y=Math.sqrt(Math.max(0,b/(t*t*x*x+e*e*p*p)));!!s==!!o&&(y=-y);let v=y*t*x/e,A=-y*e*p/t,E=a*v-f*A+(n[0]+c[0])/2,S=f*v+a*A+(n[1]+c[1])/2,I=(F,U,G,H)=>Math.atan2(F*H-U*G,F*G+U*H),T=I(1,0,(p-v)/t,(x-A)/e),C=I((p-v)/t,(x-A)/e,(-p-v)/t,(-x-A)/e);!o&&C>0&&(C-=Math.PI*2),o&&C<0&&(C+=Math.PI*2);let w=oa(Math.max(t,e),C),N=[];for(let F=0;F<=w;F++){let U=T+C*F/w,G=t*Math.cos(U),H=e*Math.sin(U);N.push([a*G-f*H+E,f*G+a*H+S])}return N[0]=n,N[w]=c,N}function Hc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o.pts)c<t&&(t=c),l<e&&(e=l),c>i&&(i=c),l>s&&(s=l);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function cs(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||_i(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&_i(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function ju(n,t=.05){let e=[],i=[];for(let l of n){if(l.closed||l.pts.length<2){e.push(l);continue}if(_i(l.pts[0],l.pts[l.pts.length-1])<=t&&l.pts.length>2){e.push({...l,closed:!0,pts:cs(l.pts.slice(0,-1).concat([l.pts[0]]),!0)});continue}i.push({...l,pts:l.pts.slice()})}let s=0,o=new Map;for(let l of i){let a=l.color+"|"+(l.layer||"");o.has(a)||o.set(a,[]),o.get(a).push(l)}let c=[];for(let l of o.values()){let a=new Array(l.length).fill(!1);for(let f=0;f<l.length;f++){if(a[f])continue;a[f]=!0;let d=l[f],g=!0;for(;g;){g=!1;let p=d.pts[0],x=d.pts[d.pts.length-1];for(let _=0;_<l.length;_++){if(a[_])continue;let b=l[_].pts,y=b[0],v=b[b.length-1];if(_i(x,y)<=t)d.pts.push(...b.slice(1));else if(_i(x,v)<=t)d.pts.push(...b.slice(0,-1).reverse());else if(_i(p,v)<=t)d.pts.unshift(...b.slice(0,-1));else if(_i(p,y)<=t)d.pts.unshift(...b.slice(1).reverse());else continue;a[_]=!0,s++,g=!0;break}}d.pts.length>2&&_i(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),c.push(d)}}return{shapes:e.concat(c),joined:s}}var _i,aa,Vc,Zu,Oi,Nr,Ju,Dr=ce(()=>{_i=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);aa=(n,t,e)=>{let i=Us(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};Vc=(n,t,e,i)=>Di(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);Zu=[1,0,0,1,0,0],Oi=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Nr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];Ju=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Nr(t,i))}))});function Gc(n){let t=[];for(let x of String(n||"").matchAll(Qm))t.push(x[1]||+x[2]);let e=[],i=0,s="",o=[0,0],c=[0,0],l=null,a=null,f="",d=()=>{let x=t[i++];if(typeof x!="number")throw new Error("bad path data");return x},g=()=>{let x=t[i];if(typeof x=="number"&&(x===0||x===1))return i++,x;if(typeof x=="number"){let _=String(x);return t.splice(i,1,+_[0],+_.slice(1)),i++,+_[0]}throw new Error("bad arc flag")},p=x=>{l&&l.length>1&&e.push({pts:l,closed:!1}),l=[x],c=x};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let x=s===s.toLowerCase(),_=s.toUpperCase(),b=(y,v)=>x?[o[0]+y,o[1]+v]:[y,v];switch(_){case"M":{let y=b(d(),d());p(y),o=y,s=x?"l":"L",a=null;break}case"L":{let y=b(d(),d());l.push(y),o=y,a=null;break}case"H":{let y=d(),v=[x?o[0]+y:y,o[1]];l.push(v),o=v,a=null;break}case"V":{let y=d(),v=[o[0],x?o[1]+y:y];l.push(v),o=v,a=null;break}case"C":{let y=b(d(),d()),v=b(d(),d()),A=b(d(),d());Di(o,y,v,A,l),a=v,o=A;break}case"S":{let y=a&&"CS".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,v=b(d(),d()),A=b(d(),d());Di(o,y,v,A,l),a=v,o=A;break}case"Q":{let y=b(d(),d()),v=b(d(),d());Vc(o,y,v,l),a=y,o=v;break}case"T":{let y=a&&"QT".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,v=b(d(),d());Vc(o,y,v,l),a=y,o=v;break}case"A":{let y=d(),v=d(),A=d(),E=g(),S=g(),I=b(d(),d());l.push(...qu(o,y,v,A,E,S,I).slice(1)),o=I,a=null;break}case"Z":{l&&l.length>1&&(l.push(c.slice()),e.push({pts:l,closed:!0})),l=[c],o=c,a=null;break}default:throw new Error(`unknown path command ${s}`)}f=_,_==="Z"&&(s="")}return l&&l.length>1&&e.push({pts:l,closed:!1}),e}var Qm,Ku=ce(()=>{Dr();Qm=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function Qu(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?t0(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function t0(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Or,tf=ce(()=>{Or=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=Qu(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=Qu(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var ca,Xc=ce(()=>{ca=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function e0(n){return ca[n]}function re(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function Ce(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=e0(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var un=ce(()=>{Xc()});function n0(n,t){var e=[],i=!1,s=!1,o=4;for(let l=0;l<=o;l++){for(var c={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}c.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:c.y=t.value;break;case 30:case 31:case 32:case 33:c.z=t.value;break;default:return e}t=n.next()}e.push(c),i=!1,s=!1}return n.rewind(),e}var Fr,ef=ce(()=>{un();Fr=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=n0(t,e),e=t.lastReadGroup;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Ur,nf=ce(()=>{un();Ur=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=re(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Br,sf=ce(()=>{un();Br=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=re(t);break;case 11:i.endPoint=re(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var kr,rf=ce(()=>{un();kr=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=re(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var zr,of=ce(()=>{un();zr=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=re(t);break;case 11:i.middleOfText=re(t);break;case 12:i.insertionPoint=re(t);break;case 13:i.linearOrAngularPoint1=re(t);break;case 14:i.linearOrAngularPoint2=re(t);break;case 15:i.diameterOrRadiusPoint=re(t);break;case 16:i.arcPoint=re(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Vr,af=ce(()=>{un();Vr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=re(t);break;case 11:i.majorAxisEndPoint=re(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Hr,lf=ce(()=>{un();Hr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=re(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Gr,cf=ce(()=>{un();Gr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(re(t));break;case 11:i.vertices.push(re(t));break;case 210:i.extrusionDirection=re(t);break;case 100:break;default:Ce(i,e,t);break}e=t.next()}return i}}});function i0(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,o=t.lastReadGroup;for(let c=0;c<n;c++){let l={};for(;!t.isEOF()&&!(o.code===0||s);){switch(o.code){case 10:if(i){s=!0;continue}l.x=o.value,i=!0;break;case 20:l.y=o.value;break;case 30:l.z=o.value;break;case 40:l.startWidth=o.value;break;case 41:l.endWidth=o.value;break;case 42:o.value!=0&&(l.bulge=o.value);break;default:return t.rewind(),i&&e.push(l),t.rewind(),e}o=t.next()}e.push(l),i=!1,s=!1}return t.rewind(),e}var Xr,hf=ce(()=>{un();Xr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=i0(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Wr,uf=ce(()=>{un();Wr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=re(t);break;case 11:i.directionVector=re(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Yr,ff=ce(()=>{un();Yr=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=re(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=re(t);break;case 100:break;default:Ce(s,e,t);break}e=t.next()}return s}}});var $r,df=ce(()=>{un();$r=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});function s0(n,t){let e=new $r,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){r0(n,t);break}}return i}function r0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)Ce(e,t,n),t=n.next();return e}var qr,pf=ce(()=>{un();df();qr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i.vertices=s0(t,e),i}}});var Zr,mf=ce(()=>{un();Zr=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=re(t);break;case 11:i.points[1]=re(t);break;case 12:i.points[2]=re(t);break;case 13:i.points[3]=re(t);break;case 210:i.extrusionDirection=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Jr,gf=ce(()=>{un();Jr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(re(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(re(t));break;case 12:i.startTangent=re(t);break;case 13:i.endTangent=re(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var jr,xf=ce(()=>{un();jr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=re(t);break;case 11:i.endPoint=re(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var vf=Xu((yf,ha)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof ha=="object"&&ha.exports?ha.exports=t():n.log=t()})(yf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},o=null;function c(_,b){var y=_[b];if(typeof y.bind=="function")return y.bind(_);try{return Function.prototype.bind.call(y,_)}catch{return function(){return Function.prototype.apply.apply(y,[_,arguments])}}}function l(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function a(_){return _==="debug"&&(_="log"),typeof console===t?!1:_==="trace"&&e?l:console[_]!==void 0?c(console,_):console.log!==void 0?c(console,"log"):n}function f(){for(var _=this.getLevel(),b=0;b<i.length;b++){var y=i[b];this[y]=b<_?n:this.methodFactory(y,_,this.name)}if(this.log=this.debug,typeof console===t&&_<this.levels.SILENT)return"No console available for logging"}function d(_){return function(){typeof console!==t&&(f.call(this),this[_].apply(this,arguments))}}function g(_,b,y){return a(_)||d.apply(this,arguments)}function p(_,b){var y=this,v,A,E,S="loglevel";typeof _=="string"?S+=":"+_:typeof _=="symbol"&&(S=void 0);function I(F){var U=(i[F]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=U;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+U+";"}catch{}}}function T(){var F;if(!(typeof window===t||!S)){try{F=window.localStorage[S]}catch{}if(typeof F===t)try{var U=window.document.cookie,G=encodeURIComponent(S),H=U.indexOf(G+"=");H!==-1&&(F=/^([^;]+)/.exec(U.slice(H+G.length+1))[1])}catch{}return y.levels[F]===void 0&&(F=void 0),F}}function C(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function w(F){var U=F;if(typeof U=="string"&&y.levels[U.toUpperCase()]!==void 0&&(U=y.levels[U.toUpperCase()]),typeof U=="number"&&U>=0&&U<=y.levels.SILENT)return U;throw new TypeError("log.setLevel() called with invalid level: "+F)}y.name=_,y.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},y.methodFactory=b||g,y.getLevel=function(){return E??A??v},y.setLevel=function(F,U){return E=w(F),U!==!1&&I(E),f.call(y)},y.setDefaultLevel=function(F){A=w(F),T()||y.setLevel(F,!1)},y.resetLevel=function(){E=null,C(),f.call(y)},y.enableAll=function(F){y.setLevel(y.levels.TRACE,F)},y.disableAll=function(F){y.setLevel(y.levels.SILENT,F)},y.rebuild=function(){if(o!==y&&(v=w(o.getLevel())),f.call(y),o===y)for(var F in s)s[F].rebuild()},v=w(o?o.getLevel():"WARN");var N=T();N!=null&&(E=w(N)),f.call(y)}o=new p,o.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var y=s[b];return y||(y=s[b]=new p(b,o.methodFactory)),y};var x=typeof window!==t?window.log:void 0;return o.noConflict=function(){return typeof window!==t&&window.log===o&&(window.log=x),o},o.getLoggers=function(){return s},o.default=o,o})});function o0(n){n.registerEntityHandler(Fr),n.registerEntityHandler(Ur),n.registerEntityHandler(Br),n.registerEntityHandler(kr),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Wr),n.registerEntityHandler(Yr),n.registerEntityHandler(qr),n.registerEntityHandler(Zr),n.registerEntityHandler(Jr),n.registerEntityHandler(jr)}function hi(n,t,e){return n.code===t&&n.value===e}function hs(n){be.default.debug("unhandled group "+_f(n))}function _f(n){return n.code+":"+n.value}function a0(n){return ca[n]}var be,Bs,Wc=ce(()=>{tf();Xc();ef();nf();sf();rf();of();af();lf();cf();hf();uf();ff();pf();mf();gf();xf();be=Yu(vf());be.default.setLevel("error");Bs=class{constructor(){this._entityHandlers={},o0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,o)=>{t.on("data",c=>{e+=c}),t.on("end",()=>{try{s(i._parse(e))}catch(c){o(c)}}),t.on("error",c=>{o(c)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),o=new Or(s);if(!o.hasNext())throw Error("Empty file");let c=this,l;function a(){for(l=o.next();!o.isEOF();)if(l.code===0&&l.value==="SECTION"){if(l=o.next(),l.code!==2){console.error("Unexpected code %s after 0:SECTION",_f(l)),l=o.next();continue}l.value==="HEADER"?(be.default.debug("> HEADER"),e.header=f(),be.default.debug("<")):l.value==="BLOCKS"?(be.default.debug("> BLOCKS"),e.blocks=d(),be.default.debug("<")):l.value==="ENTITIES"?(be.default.debug("> ENTITIES"),e.entities=E(!1),be.default.debug("<")):l.value==="TABLES"?(be.default.debug("> TABLES"),e.tables=p(),be.default.debug("<")):l.value==="EOF"?be.default.debug("EOF"):be.default.warn("Skipping section '%s'",l.value)}else l=o.next()}function f(){let T=null,C=null,w={};for(l=o.next();;){if(hi(l,0,"ENDSEC")){T&&(w[T]=C);break}else l.code===9?(T&&(w[T]=C),T=l.value):l.code===10?C={x:l.value}:l.code===20?C.y=l.value:l.code===30?C.z=l.value:C=l.value;l=o.next()}return l=o.next(),w}function d(){let T={};for(l=o.next();l.value!=="EOF"&&!hi(l,0,"ENDSEC");)if(hi(l,0,"BLOCK")){be.default.debug("block {");let C=g();be.default.debug("}"),I(C),C.name?T[C.name]=C:be.default.error('block with handle "'+C.handle+'" is missing a name.')}else hs(l),l=o.next();return T}function g(){let T={};for(l=o.next();l.value!=="EOF";){switch(l.code){case 1:T.xrefPath=l.value,l=o.next();break;case 2:T.name=l.value,l=o.next();break;case 3:T.name2=l.value,l=o.next();break;case 5:T.handle=l.value,l=o.next();break;case 8:T.layer=l.value,l=o.next();break;case 10:T.position=S(l),l=o.next();break;case 67:T.paperSpace=!!(l.value&&l.value==1),l=o.next();break;case 70:l.value!=0&&(T.type=l.value),l=o.next();break;case 100:l=o.next();break;case 330:T.ownerHandle=l.value,l=o.next();break;case 0:if(l.value=="ENDBLK")break;T.entities=E(!0);break;default:hs(l),l=o.next()}if(hi(l,0,"ENDBLK")){l=o.next();break}}return T}function p(){let T={};for(l=o.next();l.value!=="EOF"&&!hi(l,0,"ENDSEC");)hi(l,0,"TABLE")?(l=o.next(),A[l.value]?(be.default.debug(l.value+" Table {"),T[A[l.value].tableName]=_(l),be.default.debug("}")):be.default.debug("Unhandled Table "+l.value)):l=o.next();return l=o.next(),T}let x="ENDTAB";function _(T){let C=A[T.value],w={},N=0;for(l=o.next();!hi(l,0,x);)switch(l.code){case 5:w.handle=l.value,l=o.next();break;case 330:w.ownerHandle=l.value,l=o.next();break;case 100:l.value==="AcDbSymbolTable"||hs(l),l=o.next();break;case 70:N=l.value,l=o.next();break;case 0:l.value===C.dxfSymbolName?w[C.tableRecordsProperty]=C.parseTableRecords():(hs(l),l=o.next());break;default:hs(l),l=o.next()}let F=w[C.tableRecordsProperty];if(F){let U=(()=>{if(F.constructor===Array)return F.length;if(typeof F=="object")return Object.keys(F).length})();N!==U&&be.default.warn("Parsed "+U+" "+C.dxfSymbolName+"'s but expected "+N)}return l=o.next(),w}function b(){let T=[],C={};for(be.default.debug("ViewPort {"),l=o.next();!hi(l,0,x);)switch(l.code){case 2:C.name=l.value,l=o.next();break;case 10:C.lowerLeftCorner=S(l),l=o.next();break;case 11:C.upperRightCorner=S(l),l=o.next();break;case 12:C.center=S(l),l=o.next();break;case 13:C.snapBasePoint=S(l),l=o.next();break;case 14:C.snapSpacing=S(l),l=o.next();break;case 15:C.gridSpacing=S(l),l=o.next();break;case 16:C.viewDirectionFromTarget=S(l),l=o.next();break;case 17:C.viewTarget=S(l),l=o.next();break;case 42:C.lensLength=l.value,l=o.next();break;case 43:C.frontClippingPlane=l.value,l=o.next();break;case 44:C.backClippingPlane=l.value,l=o.next();break;case 45:C.viewHeight=l.value,l=o.next();break;case 50:C.snapRotationAngle=l.value,l=o.next();break;case 51:C.viewTwistAngle=l.value,l=o.next();break;case 79:C.orthographicType=l.value,l=o.next();break;case 110:C.ucsOrigin=S(l),l=o.next();break;case 111:C.ucsXAxis=S(l),l=o.next();break;case 112:C.ucsYAxis=S(l),l=o.next();break;case 110:C.ucsOrigin=S(l),l=o.next();break;case 281:C.renderMode=l.value,l=o.next();break;case 281:C.defaultLightingType=l.value,l=o.next();break;case 292:C.defaultLightingOn=l.value,l=o.next();break;case 330:C.ownerHandle=l.value,l=o.next();break;case 63:case 421:case 431:C.ambientColor=l.value,l=o.next();break;case 0:l.value==="VPORT"&&(be.default.debug("}"),T.push(C),be.default.debug("ViewPort {"),C={},l=o.next());break;default:hs(l),l=o.next();break}return be.default.debug("}"),T.push(C),T}function y(){let T={},C={},w=0,N;for(be.default.debug("LType {"),l=o.next();!hi(l,0,"ENDTAB");)switch(l.code){case 2:C.name=l.value,N=l.value,l=o.next();break;case 3:C.description=l.value,l=o.next();break;case 73:w=l.value,w>0&&(C.pattern=[]),l=o.next();break;case 40:C.patternLength=l.value,l=o.next();break;case 49:C.pattern.push(l.value),l=o.next();break;case 0:be.default.debug("}"),w>0&&w!==C.pattern.length&&be.default.warn("lengths do not match on LTYPE pattern"),T[N]=C,C={},be.default.debug("LType {"),l=o.next();break;default:l=o.next()}return be.default.debug("}"),T[N]=C,T}function v(){let T={},C={},w;for(be.default.debug("Layer {"),l=o.next();!hi(l,0,"ENDTAB");)switch(l.code){case 2:C.name=l.value,w=l.value,l=o.next();break;case 62:C.visible=l.value>=0,C.colorIndex=Math.abs(l.value),C.color=a0(C.colorIndex),l=o.next();break;case 70:C.frozen=(l.value&1)!=0||(l.value&2)!=0,l=o.next();break;case 0:l.value==="LAYER"&&(be.default.debug("}"),T[w]=C,be.default.debug("Layer {"),C={},w=void 0,l=o.next());break;default:hs(l),l=o.next();break}return be.default.debug("}"),T[w]=C,T}let A={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:b},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:y},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:v}};function E(T){let C=[],w=T?"ENDBLK":"ENDSEC";for(T||(l=o.next());;)if(l.code===0){if(l.value===w)break;let N=c._entityHandlers[l.value];if(N!=null){be.default.debug(l.value+" {");let F=N.parseEntity(o,l);l=o.lastReadGroup,be.default.debug("}"),I(F),C.push(F)}else{be.default.warn("Unhandled entity "+l.value),l=o.next();continue}}else l=o.next();return w=="ENDSEC"&&(l=o.next()),C}function S(T){let C={},w=T.code;if(C.x=T.value,w+=10,T=o.next(),T.code!=w)throw new Error("Expected code for point value to be "+w+" but got "+T.code+".");return C.y=T.value,w+=10,T=o.next(),T.code!=w?(o.rewind(),C):(C.z=T.value,C)}function I(T){if(!T)throw new TypeError("entity cannot be undefined or null");T.handle||(T.handle=i++)}return a(),e}}});var bf,Mf=ce(()=>{Wc();Wc();bf=Bs});function Yc(n){let t;try{t=new bf().parseSync(n)}catch(b){throw new Error(`This DXF could not be read (${b.message||b}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=l0[e]??1,s=t.tables?.layer?.layers||{},o=[],c={},l=b=>{c[b]=(c[b]||0)+1},a=(b,y)=>{let v=b.colorIndex;if(b.color!==void 0&&v!==0&&v!==256)return Sf(b.color);if(v===0&&y)return y;let A=s[b.layer];return A&&A.color!==void 0?Sf(A.color):y||"#000000"},f=(b,y,v,A,E)=>{if(b.length<2)return;let S=cs(b.map(I=>Nr(A,I)),y);S.length<2||o.push({pts:S,closed:y&&S.length>2,color:E,layer:v.layer||"0"})},d=b=>(b.extrusionDirectionZ??b.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:Zu;function g(b,y,v){let A=Math.hypot(y.x-b.x,y.y-b.y);if(A<1e-12)return[];let E=Math.abs(v),S=A*(1+E*E)/(4*E),I=(b.x+y.x)/2,T=(b.y+y.y)/2,C=Math.sign(v)*(S-E*A/2),w=-(y.y-b.y)/A,N=(y.x-b.x)/A,F=I+w*C,U=T+N*C,G=Math.atan2(b.y-U,b.x-F),H=Math.atan2(y.y-U,y.x-F);return Us(F,U,S,G,H,v>0).slice(1)}function p(b,y,v){let A=(b.vertices||[]).filter(T=>Number.isFinite(T.x)&&Number.isFinite(T.y));if(A.length<2)return;let E=!!b.shape,S=[[A[0].x,A[0].y]],I=E?A.length:A.length-1;for(let T=0;T<I;T++){let C=A[T],w=A[(T+1)%A.length];C.bulge?S.push(...g(C,w,C.bulge)):S.push([w.x,w.y])}f(S,E,b,y,v)}function x(b,y,v){let A=(b.controlPoints||[]).map(T=>[T.x,T.y]),E=b.knotValues||[],S=b.degreeOfSplineCurve||3;if(A.length>S&&E.length===A.length+S+1){let T=E[S],C=E[A.length],w=0;for(let U=1;U<A.length;U++)w+=Math.hypot(A[U][0]-A[U-1][0],A[U][1]-A[U-1][1]);let N=Math.max(A.length*8,Math.min(4e3,Math.ceil(w/.2))),F=[];for(let U=0;U<=N;U++)F.push(h0(S,A,E,T+(C-T)*U/N));return f(F,!!b.closed,b,y,v)}let I=(b.fitPoints||[]).map(T=>[T.x,T.y]);I.length>1&&f(I,!!b.closed,b,y,v)}function _(b,y,v,A){if(!(A>8))for(let E of b||[]){if(E.inPaperSpace||E.visible===!1)continue;let S=s[E.layer];if(S&&(S.visible===!1||S.frozen))continue;let I=a(E,v),T=Oi(y,d(E));switch(E.type){case"LINE":E.vertices?.length>=2&&f(E.vertices.map(C=>[C.x,C.y]),!1,E,y,I);break;case"LWPOLYLINE":case"POLYLINE":if(E.is3dPolygonMesh||E.isPolyfaceMesh){l("mesh");break}p(E,T,I);break;case"CIRCLE":f(aa(E.center.x,E.center.y,E.radius),!0,E,T,I);break;case"ARC":f(Us(E.center.x,E.center.y,E.radius,E.startAngle,E.endAngle,!0),!1,E,T,I);break;case"ELLIPSE":{let C=E.startAngle===void 0||Math.abs((E.endAngle??0)-(E.startAngle??0)-Math.PI*2)<1e-6||E.startAngle===0&&Math.abs(E.endAngle-Math.PI*2)<1e-6,w=la(E.center.x,E.center.y,E.majorAxisEndPoint.x,E.majorAxisEndPoint.y,E.axisRatio,E.startAngle??0,E.endAngle??Math.PI*2);f(w,C,E,T,I);break}case"SPLINE":x(E,y,I);break;case"SOLID":{let C=(E.points||[]).filter(Boolean);if(C.length>=3){let w=C.length===4?[C[0],C[1],C[3],C[2]]:C;f(w.map(N=>[N.x,N.y]).concat([[w[0].x,w[0].y]]),!0,E,T,I)}break}case"INSERT":{let C=t.blocks?.[E.name];if(!C){l("missing block");break}let w=(E.rotation||0)*Math.PI/180,N=Math.cos(w),F=Math.sin(w),U=E.xScale??1,G=E.yScale??1,H=C.position||{x:0,y:0},B=Math.max(1,E.columnCount||1),q=Math.max(1,E.rowCount||1);for(let j=0;j<q;j++)for(let st=0;st<B;st++){let k=(E.position?.x||0)+st*(E.columnSpacing||0)*N-j*(E.rowSpacing||0)*F,J=(E.position?.y||0)+st*(E.columnSpacing||0)*F+j*(E.rowSpacing||0)*N,W=Oi(Oi(y,[N*U,F*U,-F*G,N*G,k,J]),[1,0,0,1,-H.x,-H.y]);_(C.entities,W,I,A+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":l("text");break;case"DIMENSION":l("dimension");break;case"POINT":break;default:l(E.type.toLowerCase())}}}return _(t.entities,[i,0,0,i,0,0],null,0),{shapes:o,units:c0[e]??"mm",skipped:c}}function h0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let o=[];for(let c=0;c<=n;c++)o.push(t[c+s-n].slice());for(let c=1;c<=n;c++)for(let l=n;l>=c;l--){let a=l+s-n,f=e[a+n-c+1]-e[a],d=f===0?0:(i-e[a])/f;o[l]=[(1-d)*o[l-1][0]+d*o[l][0],(1-d)*o[l-1][1]+d*o[l][1]]}return o[n]}var l0,c0,Sf,wf=ce(()=>{Mf();Dr();l0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},c0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},Sf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function $c(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let o=0;o<Math.min(e.length-4,1024)&&i<0;o++)p0(e.subarray(o))&&(i=o);if(i<0)throw new Error(u0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let o=await s.getPage(1),c=await o.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),l=await s.getOptionalContentConfig().catch(()=>null);return{...m0(o,c,t.OPS,l),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function m0(n,{fnArray:t,argsArray:e},i,s){let o=[];for(let B in i)o[i[B]]=B;let c=n.getViewport({scale:1}),l=Oi([Kr,0,0,-Kr,0,c.height*Kr],c.transform),a=c.width*Kr,f=c.height*Kr,d=[],g={},p=B=>{g[B]=(g[B]||0)+1},x={ctm:l,stroke:"#000000",fill:"#000000"},_=[],b=[],y=[],v=null,A=[0,0],E=[0,0],S=!1,I=()=>{for(let B=b.length-1;B>=0;B--)if(b[B]?.layer!==void 0)return b[B].layer;return""},T=()=>b.some(B=>B?.hidden),C=(B,q)=>Nr(x.ctm,[B,q]),w=(B,q)=>{v={pts:[C(B,q)],closed:!1},y.push(v),A=E=[B,q]},N=()=>{v||w(A[0],A[1])},F=()=>{v&&(v.closed=!0,v=null,A=E)};function U(B,q){let j=0;for(let st of B)switch(o[st]){case"moveTo":w(q[j],q[j+1]),j+=2;break;case"lineTo":N(),A=[q[j],q[j+1]],v.pts.push(C(...A)),j+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{N();let k,J,W;o[st]==="curveTo"?(k=[q[j],q[j+1]],J=[q[j+2],q[j+3]],W=[q[j+4],q[j+5]],j+=6):o[st]==="curveTo2"?(k=A,J=[q[j],q[j+1]],W=[q[j+2],q[j+3]],j+=4):(k=[q[j],q[j+1]],W=[q[j+2],q[j+3]],J=W,j+=4),Di(v.pts[v.pts.length-1],C(...k),C(...J),C(...W),v.pts),A=W;break}case"closePath":F();break;case"rectangle":{let[k,J,W,ot]=q.slice(j,j+4);j+=4,w(k,J),v.pts.push(C(k+W,J),C(k+W,J+ot),C(k,J+ot)),F();break}}}let G=B=>{if(!B.filled||B.stroked||B.color!=="#ffffff"||B.pts.length!==5)return!1;let q=B.pts.map(_t=>_t[0]),j=B.pts.map(_t=>_t[1]),st=Math.min(...q),k=Math.max(...q),J=Math.min(...j),W=Math.max(...j),ot=.1;return st>ot||J>ot||k<a-ot||W<f-ot?!1:B.pts.every(_t=>(Math.abs(_t[0]-st)<ot||Math.abs(_t[0]-k)<ot)&&(Math.abs(_t[1]-J)<ot||Math.abs(_t[1]-W)<ot))};function H([B,q,j]){j&&F();let st=T();for(let k of y){let J=k.closed||q,W=cs(k.pts,J);if(W.length<2)continue;let ot={pts:W,closed:J&&W.length>2,color:B?x.stroke:x.fill,layer:I(),filled:q};if(st){p("hidden");continue}if(G({...ot,stroked:B})){p("background");continue}d.push(ot)}y=[],v=null}for(let B=0;B<t.length;B++){let q=o[t[B]],j=e[B];if(Tf[q]){H(Tf[q]);continue}if(f0.includes(q)){S=!0;continue}if(d0.includes(q)){p("image");continue}switch(q){case"constructPath":U(j[0],j[1]);break;case"endPath":y=[],v=null;break;case"save":_.push({...x});break;case"restore":_.length&&(x=_.pop());break;case"transform":x.ctm=Oi(x.ctm,j);break;case"paintFormXObjectBegin":_.push({...x}),j[0]&&(x.ctm=Oi(x.ctm,j[0]));break;case"paintFormXObjectEnd":_.length&&(x=_.pop());break;case"setStrokeRGBColor":x.stroke=Ef(j);break;case"setFillRGBColor":x.fill=Ef(j);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":S=!1;break;case"endText":S&&p("text"),S=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let st=j[0]==="OC"?j[1]:null;if(!st){b.push(null);break}let k=st.type==="OCG"?s?.getGroup(st.id):null;b.push({layer:k?.name??"",hidden:s?!s.isVisible(st):!1});break}case"beginMarkedContent":b.push(null);break;case"endMarkedContent":b.pop();break}}return{shapes:d,skipped:g}}var Kr,Ef,u0,Tf,f0,d0,p0,Af=ce(()=>{Dr();Kr=25.4/72,Ef=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),u0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',Tf={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},f0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],d0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],p0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Cf=ce(()=>{});var Pf=Xu((HS,ua)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof ua<"u"&&ua.exports?(ua.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,c=0xdeadbeefcafe,l=(c&16777215)==15715070;function a(r,h,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof h>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,h,u):h==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,h))}function f(){return new a(null,void 0,void 0)}function d(r,h,u,m,M,P){for(;--P>=0;){var O=h*this[r++]+u[m]+M;M=Math.floor(O/67108864),u[m++]=O&67108863}return M}function g(r,h,u,m,M,P){for(var O=h&32767,$=h>>15;--P>=0;){var Z=this[r]&32767,at=this[r++]>>15,Mt=$*Z+at*O;Z=O*Z+((Mt&32767)<<15)+u[m]+(M&1073741823),M=(Z>>>30)+(Mt>>>15)+$*at+(M>>>30),u[m++]=Z&1073741823}return M}function p(r,h,u,m,M,P){for(var O=h&16383,$=h>>14;--P>=0;){var Z=this[r]&16383,at=this[r++]>>14,Mt=$*Z+at*O;Z=O*Z+((Mt&16383)<<14)+u[m]+M,M=(Z>>28)+(Mt>>14)+$*at,u[m++]=Z&268435455}return M}l&&e=="Microsoft Internet Explorer"?(a.prototype.am=g,o=30):l&&e!="Netscape"?(a.prototype.am=d,o=26):(a.prototype.am=p,o=28),a.prototype.DB=o,a.prototype.DM=(1<<o)-1,a.prototype.DV=1<<o;var x=52;a.prototype.FV=Math.pow(2,x),a.prototype.F1=x-o,a.prototype.F2=2*o-x;var _="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,y,v;for(y=48,v=0;v<=9;++v)b[y++]=v;for(y=97,v=10;v<36;++v)b[y++]=v;for(y=65,v=10;v<36;++v)b[y++]=v;function A(r){return _.charAt(r)}function E(r,h){var u=b[r.charCodeAt(h)];return u??-1}function S(r){for(var h=this.t-1;h>=0;--h)r[h]=this[h];r.t=this.t,r.s=this.s}function I(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function T(r){var h=f();return h.fromInt(r),h}function C(r,h){var u;if(h==16)u=4;else if(h==8)u=3;else if(h==256)u=8;else if(h==2)u=1;else if(h==32)u=5;else if(h==4)u=2;else{this.fromRadix(r,h);return}this.t=0,this.s=0;for(var m=r.length,M=!1,P=0;--m>=0;){var O=u==8?r[m]&255:E(r,m);if(O<0){r.charAt(m)=="-"&&(M=!0);continue}M=!1,P==0?this[this.t++]=O:P+u>this.DB?(this[this.t-1]|=(O&(1<<this.DB-P)-1)<<P,this[this.t++]=O>>this.DB-P):this[this.t-1]|=O<<P,P+=u,P>=this.DB&&(P-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,P>0&&(this[this.t-1]|=(1<<this.DB-P)-1<<P)),this.clamp(),M&&a.ZERO.subTo(this,this)}function w(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function N(r){if(this.s<0)return"-"+this.negate().toString(r);var h;if(r==16)h=4;else if(r==8)h=3;else if(r==2)h=1;else if(r==32)h=5;else if(r==4)h=2;else return this.toRadix(r);var u=(1<<h)-1,m,M=!1,P="",O=this.t,$=this.DB-O*this.DB%h;if(O-- >0)for($<this.DB&&(m=this[O]>>$)>0&&(M=!0,P=A(m));O>=0;)$<h?(m=(this[O]&(1<<$)-1)<<h-$,m|=this[--O]>>($+=this.DB-h)):(m=this[O]>>($-=h)&u,$<=0&&($+=this.DB,--O)),m>0&&(M=!0),M&&(P+=A(m));return M?P:"0"}function F(){var r=f();return a.ZERO.subTo(this,r),r}function U(){return this.s<0?this.negate():this}function G(r){var h=this.s-r.s;if(h!=0)return h;var u=this.t;if(h=u-r.t,h!=0)return this.s<0?-h:h;for(;--u>=0;)if((h=this[u]-r[u])!=0)return h;return 0}function H(r){var h=1,u;return(u=r>>>16)!=0&&(r=u,h+=16),(u=r>>8)!=0&&(r=u,h+=8),(u=r>>4)!=0&&(r=u,h+=4),(u=r>>2)!=0&&(r=u,h+=2),(u=r>>1)!=0&&(r=u,h+=1),h}function B(){return this.t<=0?0:this.DB*(this.t-1)+H(this[this.t-1]^this.s&this.DM)}function q(r,h){var u;for(u=this.t-1;u>=0;--u)h[u+r]=this[u];for(u=r-1;u>=0;--u)h[u]=0;h.t=this.t+r,h.s=this.s}function j(r,h){for(var u=r;u<this.t;++u)h[u-r]=this[u];h.t=Math.max(this.t-r,0),h.s=this.s}function st(r,h){var u=r%this.DB,m=this.DB-u,M=(1<<m)-1,P=Math.floor(r/this.DB),O=this.s<<u&this.DM,$;for($=this.t-1;$>=0;--$)h[$+P+1]=this[$]>>m|O,O=(this[$]&M)<<u;for($=P-1;$>=0;--$)h[$]=0;h[P]=O,h.t=this.t+P+1,h.s=this.s,h.clamp()}function k(r,h){h.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){h.t=0;return}var m=r%this.DB,M=this.DB-m,P=(1<<m)-1;h[0]=this[u]>>m;for(var O=u+1;O<this.t;++O)h[O-u-1]|=(this[O]&P)<<M,h[O-u]=this[O]>>m;m>0&&(h[this.t-u-1]|=(this.s&P)<<M),h.t=this.t-u,h.clamp()}function J(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]-r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m-=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m-=r[u],h[u++]=m&this.DM,m>>=this.DB;m-=r.s}h.s=m<0?-1:0,m<-1?h[u++]=this.DV+m:m>0&&(h[u++]=m),h.t=u,h.clamp()}function W(r,h){var u=this.abs(),m=r.abs(),M=u.t;for(h.t=M+m.t;--M>=0;)h[M]=0;for(M=0;M<m.t;++M)h[M+u.t]=u.am(0,m[M],h,M,0,u.t);h.s=0,h.clamp(),this.s!=r.s&&a.ZERO.subTo(h,h)}function ot(r){for(var h=this.abs(),u=r.t=2*h.t;--u>=0;)r[u]=0;for(u=0;u<h.t-1;++u){var m=h.am(u,h[u],r,2*u,0,1);(r[u+h.t]+=h.am(u+1,2*h[u],r,2*u+1,m,h.t-u-1))>=h.DV&&(r[u+h.t]-=h.DV,r[u+h.t+1]=1)}r.t>0&&(r[r.t-1]+=h.am(u,h[u],r,2*u,0,1)),r.s=0,r.clamp()}function _t(r,h,u){var m=r.abs();if(!(m.t<=0)){var M=this.abs();if(M.t<m.t){h?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var P=f(),O=this.s,$=r.s,Z=this.DB-H(m[m.t-1]);Z>0?(m.lShiftTo(Z,P),M.lShiftTo(Z,u)):(m.copyTo(P),M.copyTo(u));var at=P.t,Mt=P[at-1];if(Mt!=0){var vt=Mt*(1<<this.F1)+(at>1?P[at-2]>>this.F2:0),Et=this.FV/vt,Qt=(1<<this.F1)/vt,he=1<<this.F2,ye=u.t,Be=ye-at,An=h??f();for(P.dlShiftTo(Be,An),u.compareTo(An)>=0&&(u[u.t++]=1,u.subTo(An,u)),a.ONE.dlShiftTo(at,An),An.subTo(P,P);P.t<at;)P[P.t++]=0;for(;--Be>=0;){var ci=u[--ye]==Mt?this.DM:Math.floor(u[ye]*Et+(u[ye-1]+he)*Qt);if((u[ye]+=P.am(0,ci,u,Be,0,at))<ci)for(P.dlShiftTo(Be,An),u.subTo(An,u);u[ye]<--ci;)u.subTo(An,u)}h!=null&&(u.drShiftTo(at,h),O!=$&&a.ZERO.subTo(h,h)),u.t=at,u.clamp(),Z>0&&u.rShiftTo(Z,u),O<0&&a.ZERO.subTo(u,u)}}}function bt(r){var h=f();return this.abs().divRemTo(r,null,h),this.s<0&&h.compareTo(a.ZERO)>0&&r.subTo(h,h),h}function kt(r){this.m=r}function Nt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Xt(r){return r}function dt(r){r.divRemTo(this.m,null,r)}function pt(r,h,u){r.multiplyTo(h,u),this.reduce(u)}function Pt(r,h){r.squareTo(h),this.reduce(h)}kt.prototype.convert=Nt,kt.prototype.revert=Xt,kt.prototype.reduce=dt,kt.prototype.mulTo=pt,kt.prototype.sqrTo=Pt;function ee(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var h=r&3;return h=h*(2-(r&15)*h)&15,h=h*(2-(r&255)*h)&255,h=h*(2-((r&65535)*h&65535))&65535,h=h*(2-r*h%this.DV)%this.DV,h>0?this.DV-h:-h}function Ut(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function te(r){var h=f();return r.abs().dlShiftTo(this.m.t,h),h.divRemTo(this.m,null,h),r.s<0&&h.compareTo(a.ZERO)>0&&this.m.subTo(h,h),h}function De(r){var h=f();return r.copyTo(h),this.reduce(h),h}function se(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var h=0;h<this.m.t;++h){var u=r[h]&32767,m=u*this.mpl+((u*this.mph+(r[h]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=h+this.m.t,r[u]+=this.m.am(0,m,r,h,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function fe(r,h){r.squareTo(h),this.reduce(h)}function Se(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Ut.prototype.convert=te,Ut.prototype.revert=De,Ut.prototype.reduce=se,Ut.prototype.mulTo=Se,Ut.prototype.sqrTo=fe;function de(){return(this.t>0?this[0]&1:this.s)==0}function Te(r,h){if(r>4294967295||r<1)return a.ONE;var u=f(),m=f(),M=h.convert(this),P=H(r)-1;for(M.copyTo(u);--P>=0;)if(h.sqrTo(u,m),(r&1<<P)>0)h.mulTo(m,M,u);else{var O=u;u=m,m=O}return h.revert(u)}function Oe(r,h){var u;return r<256||h.isEven()?u=new kt(h):u=new Ut(h),this.exp(r,u)}a.prototype.copyTo=S,a.prototype.fromInt=I,a.prototype.fromString=C,a.prototype.clamp=w,a.prototype.dlShiftTo=q,a.prototype.drShiftTo=j,a.prototype.lShiftTo=st,a.prototype.rShiftTo=k,a.prototype.subTo=J,a.prototype.multiplyTo=W,a.prototype.squareTo=ot,a.prototype.divRemTo=_t,a.prototype.invDigit=ee,a.prototype.isEven=de,a.prototype.exp=Te,a.prototype.toString=N,a.prototype.negate=F,a.prototype.abs=U,a.prototype.compareTo=G,a.prototype.bitLength=B,a.prototype.mod=bt,a.prototype.modPowInt=Oe,a.ZERO=T(0),a.ONE=T(1);function Ke(){var r=f();return this.copyTo(r),r}function Fe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Ve(){return this.t==0?this.s:this[0]<<24>>24}function nt(){return this.t==0?this.s:this[0]<<16>>16}function Ze(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function Ae(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function V(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var h=this.chunkSize(r),u=Math.pow(r,h),m=T(u),M=f(),P=f(),O="";for(this.divRemTo(m,M,P);M.signum()>0;)O=(u+P.intValue()).toString(r).substr(1)+O,M.divRemTo(m,M,P);return P.intValue().toString(r)+O}function R(r,h){this.fromInt(0),h==null&&(h=10);for(var u=this.chunkSize(h),m=Math.pow(h,u),M=!1,P=0,O=0,$=0;$<r.length;++$){var Z=E(r,$);if(Z<0){r.charAt($)=="-"&&this.signum()==0&&(M=!0);continue}O=h*O+Z,++P>=u&&(this.dMultiply(m),this.dAddOffset(O,0),P=0,O=0)}P>0&&(this.dMultiply(Math.pow(h,P)),this.dAddOffset(O,0)),M&&a.ZERO.subTo(this,this)}function lt(r,h,u){if(typeof h=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(a.ONE.shiftLeft(r-1),Yt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(h);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(a.ONE.shiftLeft(r-1),this);else{var m=new Array,M=r&7;m.length=(r>>3)+1,h.nextBytes(m),M>0?m[0]&=(1<<M)-1:m[0]=0,this.fromString(m,256)}}function ut(){var r=this.t,h=new Array;h[0]=this.s;var u=this.DB-r*this.DB%8,m,M=0;if(r-- >0)for(u<this.DB&&(m=this[r]>>u)!=(this.s&this.DM)>>u&&(h[M++]=m|this.s<<this.DB-u);r>=0;)u<8?(m=(this[r]&(1<<u)-1)<<8-u,m|=this[--r]>>(u+=this.DB-8)):(m=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(m&128)!=0&&(m|=-256),M==0&&(this.s&128)!=(m&128)&&++M,(M>0||m!=this.s)&&(h[M++]=m);return h}function mt(r){return this.compareTo(r)==0}function Ct(r){return this.compareTo(r)<0?this:r}function Dt(r){return this.compareTo(r)>0?this:r}function xt(r,h,u){var m,M,P=Math.min(r.t,this.t);for(m=0;m<P;++m)u[m]=h(this[m],r[m]);if(r.t<this.t){for(M=r.s&this.DM,m=P;m<this.t;++m)u[m]=h(this[m],M);u.t=this.t}else{for(M=this.s&this.DM,m=P;m<r.t;++m)u[m]=h(M,r[m]);u.t=r.t}u.s=h(this.s,r.s),u.clamp()}function St(r,h){return r&h}function Rt(r){var h=f();return this.bitwiseTo(r,St,h),h}function Yt(r,h){return r|h}function Y(r){var h=f();return this.bitwiseTo(r,Yt,h),h}function Lt(r,h){return r^h}function qt(r){var h=f();return this.bitwiseTo(r,Lt,h),h}function Kt(r,h){return r&~h}function le(r){var h=f();return this.bitwiseTo(r,Kt,h),h}function Q(){for(var r=f(),h=0;h<this.t;++h)r[h]=this.DM&~this[h];return r.t=this.t,r.s=~this.s,r}function Ot(r){var h=f();return r<0?this.rShiftTo(-r,h):this.lShiftTo(r,h),h}function yt(r){var h=f();return r<0?this.lShiftTo(-r,h):this.rShiftTo(r,h),h}function Ft(r){if(r==0)return-1;var h=0;return(r&65535)==0&&(r>>=16,h+=16),(r&255)==0&&(r>>=8,h+=8),(r&15)==0&&(r>>=4,h+=4),(r&3)==0&&(r>>=2,h+=2),(r&1)==0&&++h,h}function zt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Ft(this[r]);return this.s<0?this.t*this.DB:-1}function wt(r){for(var h=0;r!=0;)r&=r-1,++h;return h}function Zt(){for(var r=0,h=this.s&this.DM,u=0;u<this.t;++u)r+=wt(this[u]^h);return r}function Gt(r){var h=Math.floor(r/this.DB);return h>=this.t?this.s!=0:(this[h]&1<<r%this.DB)!=0}function _e(r,h){var u=a.ONE.shiftLeft(r);return this.bitwiseTo(u,h,u),u}function we(r){return this.changeBit(r,Yt)}function _n(r){return this.changeBit(r,Kt)}function bn(r){return this.changeBit(r,Lt)}function Rr(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]+r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m+=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m+=r[u],h[u++]=m&this.DM,m>>=this.DB;m+=r.s}h.s=m<0?-1:0,m>0?h[u++]=m:m<-1&&(h[u++]=this.DV+m),h.t=u,h.clamp()}function as(r){var h=f();return this.addTo(r,h),h}function ls(r){var h=f();return this.subTo(r,h),h}function Rn(r){var h=f();return this.multiplyTo(r,h),h}function Lr(){var r=f();return this.squareTo(r),r}function Ns(r){var h=f();return this.divRemTo(r,h,null),h}function Xe(r){var h=f();return this.divRemTo(r,null,h),h}function Vn(r){var h=f(),u=f();return this.divRemTo(r,h,u),new Array(h,u)}function Ni(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Ds(r,h){if(r!=0){for(;this.t<=h;)this[this.t++]=0;for(this[h]+=r;this[h]>=this.DV;)this[h]-=this.DV,++h>=this.t&&(this[this.t++]=0),++this[h]}}function ai(){}function li(r){return r}function D(r,h,u){r.multiplyTo(h,u)}function z(r,h){r.squareTo(h)}ai.prototype.convert=li,ai.prototype.revert=li,ai.prototype.mulTo=D,ai.prototype.sqrTo=z;function ht(r){return this.exp(r,new ai)}function ct(r,h,u){var m=Math.min(this.t+r.t,h);for(u.s=0,u.t=m;m>0;)u[--m]=0;var M;for(M=u.t-this.t;m<M;++m)u[m+this.t]=this.am(0,r[m],u,m,0,this.t);for(M=Math.min(r.t,h);m<M;++m)this.am(0,r[m],u,m,0,h-m);u.clamp()}function tt(r,h,u){--h;var m=u.t=this.t+r.t-h;for(u.s=0;--m>=0;)u[m]=0;for(m=Math.max(h-this.t,0);m<r.t;++m)u[this.t+m-h]=this.am(h-m,r[m],u,0,0,this.t+m-h);u.clamp(),u.drShiftTo(1,u)}function ft(r){this.r2=f(),this.q3=f(),a.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function $t(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var h=f();return r.copyTo(h),this.reduce(h),h}function ge(r){return r}function gt(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function L(r,h){r.squareTo(h),this.reduce(h)}function X(r,h,u){r.multiplyTo(h,u),this.reduce(u)}ft.prototype.convert=$t,ft.prototype.revert=ge,ft.prototype.reduce=gt,ft.prototype.mulTo=X,ft.prototype.sqrTo=L;function et(r,h){var u=r.bitLength(),m,M=T(1),P;if(u<=0)return M;u<18?m=1:u<48?m=3:u<144?m=4:u<768?m=5:m=6,u<8?P=new kt(h):h.isEven()?P=new ft(h):P=new Ut(h);var O=new Array,$=3,Z=m-1,at=(1<<m)-1;if(O[1]=P.convert(this),m>1){var Mt=f();for(P.sqrTo(O[1],Mt);$<=at;)O[$]=f(),P.mulTo(Mt,O[$-2],O[$]),$+=2}var vt=r.t-1,Et,Qt=!0,he=f(),ye;for(u=H(r[vt])-1;vt>=0;){for(u>=Z?Et=r[vt]>>u-Z&at:(Et=(r[vt]&(1<<u+1)-1)<<Z-u,vt>0&&(Et|=r[vt-1]>>this.DB+u-Z)),$=m;(Et&1)==0;)Et>>=1,--$;if((u-=$)<0&&(u+=this.DB,--vt),Qt)O[Et].copyTo(M),Qt=!1;else{for(;$>1;)P.sqrTo(M,he),P.sqrTo(he,M),$-=2;$>0?P.sqrTo(M,he):(ye=M,M=he,he=ye),P.mulTo(he,O[Et],M)}for(;vt>=0&&(r[vt]&1<<u)==0;)P.sqrTo(M,he),ye=M,M=he,he=ye,--u<0&&(u=this.DB-1,--vt)}return P.revert(M)}function rt(r){var h=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(h.compareTo(u)<0){var m=h;h=u,u=m}var M=h.getLowestSetBit(),P=u.getLowestSetBit();if(P<0)return h;for(M<P&&(P=M),P>0&&(h.rShiftTo(P,h),u.rShiftTo(P,u));h.signum()>0;)(M=h.getLowestSetBit())>0&&h.rShiftTo(M,h),(M=u.getLowestSetBit())>0&&u.rShiftTo(M,u),h.compareTo(u)>=0?(h.subTo(u,h),h.rShiftTo(1,h)):(u.subTo(h,u),u.rShiftTo(1,u));return P>0&&u.lShiftTo(P,u),u}function it(r){if(r<=0)return 0;var h=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(h==0)u=this[0]%r;else for(var m=this.t-1;m>=0;--m)u=(h*u+this[m])%r;return u}function At(r){var h=r.isEven();if(this.isEven()&&h||r.signum()==0)return a.ZERO;for(var u=r.clone(),m=this.clone(),M=T(1),P=T(0),O=T(0),$=T(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),h?((!M.isEven()||!P.isEven())&&(M.addTo(this,M),P.subTo(r,P)),M.rShiftTo(1,M)):P.isEven()||P.subTo(r,P),P.rShiftTo(1,P);for(;m.isEven();)m.rShiftTo(1,m),h?((!O.isEven()||!$.isEven())&&(O.addTo(this,O),$.subTo(r,$)),O.rShiftTo(1,O)):$.isEven()||$.subTo(r,$),$.rShiftTo(1,$);u.compareTo(m)>=0?(u.subTo(m,u),h&&M.subTo(O,M),P.subTo($,P)):(m.subTo(u,m),h&&O.subTo(M,O),$.subTo(P,$))}if(m.compareTo(a.ONE)!=0)return a.ZERO;if($.compareTo(r)>=0)return $.subtract(r);if($.signum()<0)$.addTo(r,$);else return $;return $.signum()<0?$.add(r):$}var Tt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],It=(1<<26)/Tt[Tt.length-1];function Ht(r){var h,u=this.abs();if(u.t==1&&u[0]<=Tt[Tt.length-1]){for(h=0;h<Tt.length;++h)if(u[0]==Tt[h])return!0;return!1}if(u.isEven())return!1;for(h=1;h<Tt.length;){for(var m=Tt[h],M=h+1;M<Tt.length&&m<It;)m*=Tt[M++];for(m=u.modInt(m);h<M;)if(m%Tt[h++]==0)return!1}return u.millerRabin(r)}function Jt(r){var h=this.subtract(a.ONE),u=h.getLowestSetBit();if(u<=0)return!1;var m=h.shiftRight(u);r=r+1>>1,r>Tt.length&&(r=Tt.length);for(var M=f(),P=0;P<r;++P){M.fromInt(Tt[Math.floor(Math.random()*Tt.length)]);var O=M.modPow(m,this);if(O.compareTo(a.ONE)!=0&&O.compareTo(h)!=0){for(var $=1;$++<u&&O.compareTo(h)!=0;)if(O=O.modPowInt(2,this),O.compareTo(a.ONE)==0)return!1;if(O.compareTo(h)!=0)return!1}}return!0}a.prototype.chunkSize=Ze,a.prototype.toRadix=V,a.prototype.fromRadix=R,a.prototype.fromNumber=lt,a.prototype.bitwiseTo=xt,a.prototype.changeBit=_e,a.prototype.addTo=Rr,a.prototype.dMultiply=Ni,a.prototype.dAddOffset=Ds,a.prototype.multiplyLowerTo=ct,a.prototype.multiplyUpperTo=tt,a.prototype.modInt=it,a.prototype.millerRabin=Jt,a.prototype.clone=Ke,a.prototype.intValue=Fe,a.prototype.byteValue=Ve,a.prototype.shortValue=nt,a.prototype.signum=Ae,a.prototype.toByteArray=ut,a.prototype.equals=mt,a.prototype.min=Ct,a.prototype.max=Dt,a.prototype.and=Rt,a.prototype.or=Y,a.prototype.xor=qt,a.prototype.andNot=le,a.prototype.not=Q,a.prototype.shiftLeft=Ot,a.prototype.shiftRight=yt,a.prototype.getLowestSetBit=zt,a.prototype.bitCount=Zt,a.prototype.testBit=Gt,a.prototype.setBit=we,a.prototype.clearBit=_n,a.prototype.flipBit=bn,a.prototype.add=as,a.prototype.subtract=ls,a.prototype.multiply=Rn,a.prototype.divide=Ns,a.prototype.remainder=Xe,a.prototype.divideAndRemainder=Vn,a.prototype.modPow=et,a.prototype.modInverse=At,a.prototype.pow=ht,a.prototype.gcd=rt,a.prototype.isProbablePrime=Ht,a.prototype.square=Lr;var Bt=a;Bt.prototype.IsNegative=function(){return this.compareTo(Bt.ZERO)==-1},Bt.op_Equality=function(r,h){return r.compareTo(h)==0},Bt.op_Inequality=function(r,h){return r.compareTo(h)!=0},Bt.op_GreaterThan=function(r,h){return r.compareTo(h)>0},Bt.op_LessThan=function(r,h){return r.compareTo(h)<0},Bt.op_Addition=function(r,h){return new Bt(r,void 0,void 0).add(new Bt(h,void 0,void 0))},Bt.op_Subtraction=function(r,h){return new Bt(r,void 0,void 0).subtract(new Bt(h,void 0,void 0))},Bt.Int128Mul=function(r,h){return new Bt(r,void 0,void 0).multiply(new Bt(h,void 0,void 0))},Bt.op_Division=function(r,h){return r.divide(h)},Bt.prototype.ToDouble=function(){return parseFloat(this.toString())};var xe=function(r,h){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in h.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=h.prototype[u]);for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}else{for(var m=Object.getOwnPropertyNames(h.prototype),M=0;M<m.length;M++)typeof Object.getOwnPropertyDescriptor(r.prototype,m[M])>"u"&&Object.defineProperty(r.prototype,m[M],Object.getOwnPropertyDescriptor(h.prototype,m[M]));for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,h){this.X=r,this.Y=h},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,h=this.m_Parent;h!==null;)r=!r,h=h.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var h=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=h},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,h=this.m_AllPolys.length;r<h;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},xe(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,h){return Math.max(r,h)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,h=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,h===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(h===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var m=r[0];typeof m.Z>"u"&&(m.Z=0),this.X=m.X,this.Y=m.Y,this.Z=m.Z}else this.X=0,this.Y=0,this.Z=0;else if(h===2)this.X=r[0],this.Y=r[1];else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var m=r[0];this.X=m.X,this.Y=m.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,h){return r.X===h.X&&r.Y===h.Y},n.IntPoint.op_Inequality=function(r,h){return r.X!==h.X||r.Y!==h.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,h,u){this.X=r,this.Y=h,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,h=r.length;if(h===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(h===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,h,u,m){this.left=r,this.top=h,this.right=u,this.bottom=m},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,h){var u=h.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,h){var u=h;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==h);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,h,u,m){return m?r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&Bt.op_Equality(Bt.Int128Mul(r.X-h.X,u.Y-h.Y),Bt.Int128Mul(u.X-h.X,r.Y-h.Y)):r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&(r.X-h.X)*(u.Y-h.Y)===(u.X-h.X)*(r.Y-h.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,h,u){for(var m=h;;){if(this.PointOnLineSegment(r,m.Pt,m.Next.Pt,u))return!0;if(m=m.Next,m===h)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,h=r.length,u,m,M,P,O,$,Z;return h===3?(u=r[0],m=r[1],Z=r[2],Z?Bt.op_Equality(Bt.Int128Mul(u.Delta.Y,m.Delta.X),Bt.Int128Mul(u.Delta.X,m.Delta.Y)):n.Cast_Int64(u.Delta.Y*m.Delta.X)===n.Cast_Int64(u.Delta.X*m.Delta.Y)):h===4?(M=r[0],P=r[1],O=r[2],Z=r[3],Z?Bt.op_Equality(Bt.Int128Mul(M.Y-P.Y,P.X-O.X),Bt.Int128Mul(M.X-P.X,P.Y-O.Y)):n.Cast_Int64((M.Y-P.Y)*(P.X-O.X))-n.Cast_Int64((M.X-P.X)*(P.Y-O.Y))===0):(M=r[0],P=r[1],O=r[2],$=r[3],Z=r[4],Z?Bt.op_Equality(Bt.Int128Mul(M.Y-P.Y,O.X-$.X),Bt.Int128Mul(M.X-P.X,O.Y-$.Y)):n.Cast_Int64((M.Y-P.Y)*(O.X-$.X))-n.Cast_Int64((M.X-P.X)*(O.Y-$.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,h,u){return u?Bt.op_Equality(Bt.Int128Mul(r.Delta.Y,h.Delta.X),Bt.Int128Mul(r.Delta.X,h.Delta.Y)):n.Cast_Int64(r.Delta.Y*h.Delta.X)===n.Cast_Int64(r.Delta.X*h.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,h,u,m){return m?Bt.op_Equality(Bt.Int128Mul(r.Y-h.Y,h.X-u.X),Bt.Int128Mul(r.X-h.X,h.Y-u.Y)):n.Cast_Int64((r.Y-h.Y)*(h.X-u.X))-n.Cast_Int64((r.X-h.X)*(h.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,h,u,m,M){return M?Bt.op_Equality(Bt.Int128Mul(r.Y-h.Y,u.X-m.X),Bt.Int128Mul(r.X-h.X,u.Y-m.Y)):n.Cast_Int64((r.Y-h.Y)*(u.X-m.X))-n.Cast_Int64((r.X-h.X)*(u.Y-m.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,h=this.m_edges.length;r<h;++r){for(var u=0,m=this.m_edges[r].length;u<m;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,h){h.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(h.Value=!0,this.RangeTest(r,h))},n.ClipperBase.prototype.InitEdge=function(r,h,u,m){r.Next=h,r.Prev=u,r.Curr.X=m.X,r.Curr.Y=m.Y,n.use_xyz&&(r.Curr.Z=m.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,h){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=h},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var h;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(h=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){h.Prev.Bot.X<r.Bot.X&&(r=h);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,h){var u,m=r,M;if(m.OutIdx===n.ClipperBase.Skip){if(r=m,h){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===m)h?m=r.Next:m=r.Prev;else{h?r=m.Next:r=m.Prev;var P=new n.LocalMinima;P.Next=null,P.Y=r.Bot.Y,P.LeftBound=null,P.RightBound=r,r.WindDelta=0,m=this.ProcessBound(r,h),this.InsertLocalMinima(P)}return m}if(r.Dx===n.ClipperBase.horizontal&&(h?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,h){for(;m.Top.Y===m.Next.Bot.Y&&m.Next.OutIdx!==n.ClipperBase.Skip;)m=m.Next;if(m.Dx===n.ClipperBase.horizontal&&m.Next.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Prev.Dx===n.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>m.Next.Top.X&&(m=M.Prev)}for(;r!==m;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),m=m.Next}else{for(;m.Top.Y===m.Prev.Bot.Y&&m.Prev.OutIdx!==n.ClipperBase.Skip;)m=m.Prev;if(m.Dx===n.ClipperBase.horizontal&&m.Prev.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Next.Dx===n.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===m.Prev.Top.X||M.Next.Top.X>m.Prev.Top.X)&&(m=M.Next)}for(;r!==m;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),m=m.Prev}return m},n.ClipperBase.prototype.AddPath=function(r,h,u){n.use_lines?!u&&h===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var m=r.length-1;if(u)for(;m>0&&n.IntPoint.op_Equality(r[m],r[0]);)--m;for(;m>0&&n.IntPoint.op_Equality(r[m],r[m-1]);)--m;if(u&&m<2||!u&&m<1)return!1;for(var M=new Array,P=0;P<=m;P++)M.push(new n.TEdge);var O=!0;M[1].Curr.X=r[1].X,M[1].Curr.Y=r[1].Y,n.use_xyz&&(M[1].Curr.Z=r[1].Z);var $={Value:this.m_UseFullRange};this.RangeTest(r[0],$),this.m_UseFullRange=$.Value,$.Value=this.m_UseFullRange,this.RangeTest(r[m],$),this.m_UseFullRange=$.Value,this.InitEdge(M[0],M[1],M[m],r[0]),this.InitEdge(M[m],M[0],M[m-1],r[m]);for(var P=m-1;P>=1;--P)$.Value=this.m_UseFullRange,this.RangeTest(r[P],$),this.m_UseFullRange=$.Value,this.InitEdge(M[P],M[P+1],M[P-1],r[P]);for(var Z=M[0],at=Z,Mt=Z;;){if(at.Curr===at.Next.Curr&&(u||at.Next!==Z)){if(at===at.Next)break;at===Z&&(Z=at.Next),at=this.RemoveEdge(at),Mt=at;continue}if(at.Prev===at.Next)break;if(u&&n.ClipperBase.SlopesEqual4(at.Prev.Curr,at.Curr,at.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(at.Prev.Curr,at.Curr,at.Next.Curr))){at===Z&&(Z=at.Next),at=this.RemoveEdge(at),at=at.Prev,Mt=at;continue}if(at=at.Next,at===Mt||!u&&at.Next===Z)break}if(!u&&at===at.Next||u&&at.Prev===at.Next)return!1;u||(this.m_HasOpenPaths=!0,Z.Prev.OutIdx=n.ClipperBase.Skip),at=Z;do this.InitEdge2(at,h),at=at.Next,O&&at.Curr.Y!==Z.Curr.Y&&(O=!1);while(at!==Z);if(O){if(u)return!1;at.Prev.OutIdx=n.ClipperBase.Skip;var vt=new n.LocalMinima;for(vt.Next=null,vt.Y=at.Bot.Y,vt.LeftBound=null,vt.RightBound=at,vt.RightBound.Side=n.EdgeSide.esRight,vt.RightBound.WindDelta=0;at.Bot.X!==at.Prev.Top.X&&this.ReverseHorizontal(at),at.Next.OutIdx!==n.ClipperBase.Skip;)at.NextInLML=at.Next,at=at.Next;return this.InsertLocalMinima(vt),this.m_edges.push(M),!0}this.m_edges.push(M);var Et,Qt=null;for(n.IntPoint.op_Equality(at.Prev.Bot,at.Prev.Top)&&(at=at.Next);at=this.FindNextLocMin(at),at!==Qt;){Qt===null&&(Qt=at);var vt=new n.LocalMinima;vt.Next=null,vt.Y=at.Bot.Y,at.Dx<at.Prev.Dx?(vt.LeftBound=at.Prev,vt.RightBound=at,Et=!1):(vt.LeftBound=at,vt.RightBound=at.Prev,Et=!0),vt.LeftBound.Side=n.EdgeSide.esLeft,vt.RightBound.Side=n.EdgeSide.esRight,u?vt.LeftBound.Next===vt.RightBound?vt.LeftBound.WindDelta=-1:vt.LeftBound.WindDelta=1:vt.LeftBound.WindDelta=0,vt.RightBound.WindDelta=-vt.LeftBound.WindDelta,at=this.ProcessBound(vt.LeftBound,Et),at.OutIdx===n.ClipperBase.Skip&&(at=this.ProcessBound(at,Et));var he=this.ProcessBound(vt.RightBound,!Et);he.OutIdx===n.ClipperBase.Skip&&(he=this.ProcessBound(he,!Et)),vt.LeftBound.OutIdx===n.ClipperBase.Skip?vt.LeftBound=null:vt.RightBound.OutIdx===n.ClipperBase.Skip&&(vt.RightBound=null),this.InsertLocalMinima(vt),Et||(at=he)}return!0},n.ClipperBase.prototype.AddPaths=function(r,h,u){for(var m=!1,M=0,P=r.length;M<P;++M)this.AddPath(r[M],h,u)&&(m=!0);return m},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,h,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(u,h)?!1:r.X!==u.X?h.X>r.X==h.X<u.X:h.Y>r.Y==h.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var h=r.Next;return r.Prev=null,h},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var h=this.m_MinimaList;h.Next!==null&&r.Y<h.Next.Y;)h=h.Next;r.Next=h.Next,h.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,h){return h.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var h=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=h,n.use_xyz&&(h=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=h)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var h=r.LeftBound;h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),h=r.RightBound,h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var h=new n.Scanbeam;h.Y=r,h.Next=this.m_Scanbeam,this.m_Scanbeam=h}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var m=new n.Scanbeam;m.Y=r,m.Next=u.Next,u.Next=m}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var h=this.m_PolyOuts[r];h.Pts=null,h=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var h=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,h!==null?h.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=h,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,h){if(!(r.NextInAEL===r.PrevInAEL||h.NextInAEL===h.PrevInAEL)){if(r.NextInAEL===h){var u=h.NextInAEL;u!==null&&(u.PrevInAEL=r);var m=r.PrevInAEL;m!==null&&(m.NextInAEL=h),h.PrevInAEL=m,h.NextInAEL=r,r.PrevInAEL=h,r.NextInAEL=u}else if(h.NextInAEL===r){var M=r.NextInAEL;M!==null&&(M.PrevInAEL=h);var P=h.PrevInAEL;P!==null&&(P.NextInAEL=r),r.PrevInAEL=P,r.NextInAEL=h,h.PrevInAEL=r,h.NextInAEL=M}else{var O=r.NextInAEL,$=r.PrevInAEL;r.NextInAEL=h.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=h.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),h.NextInAEL=O,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=h),h.PrevInAEL=$,h.PrevInAEL!==null&&(h.PrevInAEL.NextInAEL=h)}r.PrevInAEL===null?this.m_ActiveEdges=r:h.PrevInAEL===null&&(this.m_ActiveEdges=h)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var h=r.PrevInAEL,u=r.NextInAEL;h===null&&u===null&&r!==this.m_ActiveEdges||(h!==null?h.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=h),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var h=new n.Maxima;if(h.X=r,this.m_Maxima===null)this.m_Maxima=h,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)h.Next=this.m_Maxima,h.Prev=null,this.m_Maxima=h;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;h.Next=u.Next,h.Prev=u,u.Next!==null&&(u.Next.Prev=h),u.Next=h}},n.Clipper.prototype.Execute=function(){var r=arguments,h=r.length,u=r[1]instanceof n.PolyTree;if(h===4&&!u){var m=r[0],M=r[1],P=r[2],O=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(M),this.m_SubjFillType=P,this.m_ClipFillType=O,this.m_ClipType=m,this.m_UsingPolyTree=!1;try{var $=this.ExecuteInternal();$&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return $}else if(h===4&&u){var m=r[0],Z=r[1],P=r[2],O=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=P,this.m_ClipFillType=O,this.m_ClipType=m,this.m_UsingPolyTree=!0;try{var $=this.ExecuteInternal();$&&this.BuildResult2(Z)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return $}else if(h===2&&!u){var m=r[0],M=r[1];return this.Execute(m,M,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(h===2&&u){var m=r[0],Z=r[1];return this.Execute(m,Z,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var h=r.FirstLeft;h!==null&&(h.IsHole===r.IsHole||h.Pts===null);)h=h.FirstLeft;r.FirstLeft=h}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},h={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(h)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(h.v))return!1;this.ProcessEdgesAtTopOfScanbeam(h.v),r.v=h.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,m,M;for(m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,h=this.m_PolyOuts.length;r<h;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,h,u){var m=new n.Join;m.OutPt1=r,m.OutPt2=h,m.OffPt.X=u.X,m.OffPt.Y=u.Y,n.use_xyz&&(m.OffPt.Z=u.Z),this.m_Joins.push(m)},n.Clipper.prototype.AddGhostJoin=function(r,h){var u=new n.Join;u.OutPt1=r,u.OffPt.X=h.X,u.OffPt.Y=h.Y,n.use_xyz&&(u.OffPt.Z=h.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,h,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(h.Bot,h.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var h={},u,m;this.PopLocalMinima(r,h);){u=h.v.LeftBound,m=h.v.RightBound;var M=null;if(u===null?(this.InsertEdgeIntoAEL(m,null),this.SetWindingCount(m),this.IsContributing(m)&&(M=this.AddOutPt(m,m.Bot))):m===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(M=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(m,u),this.SetWindingCount(u),m.WindCnt=u.WindCnt,m.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(M=this.AddLocalMinPoly(u,m,u.Bot)),this.InsertScanbeam(u.Top.Y)),m!==null&&(n.ClipperBase.IsHorizontal(m)?(m.NextInLML!==null&&this.InsertScanbeam(m.NextInLML.Top.Y),this.AddEdgeToSEL(m)):this.InsertScanbeam(m.Top.Y)),!(u===null||m===null)){if(M!==null&&n.ClipperBase.IsHorizontal(m)&&this.m_GhostJoins.length>0&&m.WindDelta!==0)for(var P=0,O=this.m_GhostJoins.length;P<O;P++){var $=this.m_GhostJoins[P];this.HorzSegmentsOverlap($.OutPt1.Pt.X,$.OffPt.X,m.Bot.X,m.Top.X)&&this.AddJoin($.OutPt1,M,$.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(M,Z,u.Top)}if(u.NextInAEL!==m){if(m.OutIdx>=0&&m.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(m.PrevInAEL.Curr,m.PrevInAEL.Top,m.Curr,m.Top,this.m_UseFullRange)&&m.WindDelta!==0&&m.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(m.PrevInAEL,m.Bot);this.AddJoin(M,Z,m.Top)}var at=u.NextInAEL;if(at!==null)for(;at!==m;)this.IntersectEdges(m,at,u.Curr),at=at.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,h){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(h===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(h===null&&(h=this.m_ActiveEdges);h.NextInAEL!==null&&!this.E2InsertsBeforeE1(h.NextInAEL,r);)h=h.NextInAEL;r.NextInAEL=h.NextInAEL,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=r),r.PrevInAEL=h,h.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,h){return h.Curr.X===r.Curr.X?h.Top.Y>r.Top.Y?h.Top.X<n.Clipper.TopX(r,h.Top.Y):r.Top.X>n.Clipper.TopX(h,r.Top.Y):h.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var h,u;switch(r.PolyTyp===n.PolyType.ptSubject?(h=this.m_SubjFillType,u=this.m_ClipFillType):(h=this.m_ClipFillType,u=this.m_SubjFillType),h){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var h=r.PrevInAEL;h!==null&&(h.PolyTyp!==r.PolyTyp||h.WindDelta===0);)h=h.PrevInAEL;if(h===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,h=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var m=!0,M=h.PrevInAEL;M!==null;)M.PolyTyp===h.PolyTyp&&M.WindDelta!==0&&(m=!m),M=M.PrevInAEL;r.WindCnt=m?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=h.WindCnt2,h=h.NextInAEL}else h.WindCnt*h.WindDelta<0?Math.abs(h.WindCnt)>1?h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=h.WindCnt<0?h.WindCnt-1:h.WindCnt+1:h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;h!==r;)h.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),h=h.NextInAEL;else for(;h!==r;)r.WindCnt2+=h.WindDelta,h=h.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var h=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),h.NextInSEL=null,h.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,h){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(h.NextInSEL===null&&h.PrevInSEL===null)){if(r.NextInSEL===h){var u=h.NextInSEL;u!==null&&(u.PrevInSEL=r);var m=r.PrevInSEL;m!==null&&(m.NextInSEL=h),h.PrevInSEL=m,h.NextInSEL=r,r.PrevInSEL=h,r.NextInSEL=u}else if(h.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=h);var m=h.PrevInSEL;m!==null&&(m.NextInSEL=r),r.PrevInSEL=m,r.NextInSEL=h,h.PrevInSEL=r,h.NextInSEL=u}else{var u=r.NextInSEL,m=r.PrevInSEL;r.NextInSEL=h.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=h.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),h.NextInSEL=u,h.NextInSEL!==null&&(h.NextInSEL.PrevInSEL=h),h.PrevInSEL=m,h.PrevInSEL!==null&&(h.PrevInSEL.NextInSEL=h)}r.PrevInSEL===null?this.m_SortedEdges=r:h.PrevInSEL===null&&(this.m_SortedEdges=h)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,h,u){this.AddOutPt(r,u),h.WindDelta===0&&this.AddOutPt(h,u),r.OutIdx===h.OutIdx?(r.OutIdx=-1,h.OutIdx=-1):r.OutIdx<h.OutIdx?this.AppendPolygon(r,h):this.AppendPolygon(h,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,h,u){var m,M,P;if(n.ClipperBase.IsHorizontal(h)||r.Dx>h.Dx?(m=this.AddOutPt(r,u),h.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,h.Side=n.EdgeSide.esRight,M=r,M.PrevInAEL===h?P=h.PrevInAEL:P=M.PrevInAEL):(m=this.AddOutPt(h,u),r.OutIdx=h.OutIdx,r.Side=n.EdgeSide.esRight,h.Side=n.EdgeSide.esLeft,M=h,M.PrevInAEL===r?P=r.PrevInAEL:P=M.PrevInAEL),P!==null&&P.OutIdx>=0&&P.Top.Y<u.Y&&M.Top.Y<u.Y){var O=n.Clipper.TopX(P,u.Y),$=n.Clipper.TopX(M,u.Y);if(O===$&&M.WindDelta!==0&&P.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(O,u.Y),P.Top,new n.IntPoint2($,u.Y),M.Top,this.m_UseFullRange)){var Z=this.AddOutPt(P,u);this.AddJoin(m,Z,M.Top)}}return m},n.Clipper.prototype.AddOutPt=function(r,h){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var m=new n.OutPt;return u.Pts=m,m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=m,m.Prev=m,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,m}else{var u=this.m_PolyOuts[r.OutIdx],M=u.Pts,P=r.Side===n.EdgeSide.esLeft;if(P&&n.IntPoint.op_Equality(h,M.Pt))return M;if(!P&&n.IntPoint.op_Equality(h,M.Prev.Pt))return M.Prev;var m=new n.OutPt;return m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=M,m.Prev=M.Prev,m.Prev.Next=m,M.Prev=m,P&&(u.Pts=m),m}},n.Clipper.prototype.GetLastOutPt=function(r){var h=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?h.Pts:h.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,h){var u=new n.IntPoint1(r.Value);r.Value.X=h.Value.X,r.Value.Y=h.Value.Y,n.use_xyz&&(r.Value.Z=h.Value.Z),h.Value.X=u.X,h.Value.Y=u.Y,n.use_xyz&&(h.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,h,u,m){var M;return r>h&&(M=r,r=h,h=M),u>m&&(M=u,u=m,m=M),r<m&&u<h},n.Clipper.prototype.SetHoleState=function(r,h){for(var u=r.PrevInAEL,m=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(m===null?m=u:m.OutIdx===u.OutIdx&&(m=null)),u=u.PrevInAEL;m===null?(h.FirstLeft=null,h.IsHole=!1):(h.FirstLeft=this.m_PolyOuts[m.OutIdx],h.IsHole=!h.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,h){return r.Y===h.Y?n.ClipperBase.horizontal:(h.X-r.X)/(h.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,h){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var m=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var M=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=h.Prev;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Prev;var P=Math.abs(this.GetDx(h.Pt,u.Pt));for(u=h.Next;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Next;var O=Math.abs(this.GetDx(h.Pt,u.Pt));return Math.max(m,M)===Math.max(P,O)&&Math.min(m,M)===Math.min(P,O)?this.Area(r)>0:m>=P&&m>=O||M>=P&&M>=O},n.Clipper.prototype.GetBottomPt=function(r){for(var h=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,h=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(h=null,r=u):u.Next!==r&&u.Prev!==r&&(h=u)),u=u.Next;if(h!==null)for(;h!==u;)for(this.FirstIsBottomPt(u,h)||(r=h),h=h.Next;n.IntPoint.op_Inequality(h.Pt,r.Pt);)h=h.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,h){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),h.BottomPt===null&&(h.BottomPt=this.GetBottomPt(h.Pts));var u=r.BottomPt,m=h.BottomPt;return u.Pt.Y>m.Pt.Y?r:u.Pt.Y<m.Pt.Y?h:u.Pt.X<m.Pt.X?r:u.Pt.X>m.Pt.X||u.Next===u?h:m.Next===m||this.FirstIsBottomPt(u,m)?r:h},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,h){do if(r=r.FirstLeft,r===h)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var h=this.m_PolyOuts[r];h!==this.m_PolyOuts[h.Idx];)h=this.m_PolyOuts[h.Idx];return h},n.Clipper.prototype.AppendPolygon=function(r,h){var u=this.m_PolyOuts[r.OutIdx],m=this.m_PolyOuts[h.OutIdx],M;this.OutRec1RightOfOutRec2(u,m)?M=m:this.OutRec1RightOfOutRec2(m,u)?M=u:M=this.GetLowermostRec(u,m);var P=u.Pts,O=P.Prev,$=m.Pts,Z=$.Prev;r.Side===n.EdgeSide.esLeft?h.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks($),$.Next=P,P.Prev=$,O.Next=Z,Z.Prev=O,u.Pts=Z):(Z.Next=P,P.Prev=Z,$.Prev=O,O.Next=$,u.Pts=$):h.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks($),O.Next=Z,Z.Prev=O,$.Next=P,P.Prev=$):(O.Next=$,$.Prev=O,P.Prev=Z,Z.Next=P),u.BottomPt=null,M===m&&(m.FirstLeft!==u&&(u.FirstLeft=m.FirstLeft),u.IsHole=m.IsHole),m.Pts=null,m.BottomPt=null,m.FirstLeft=u;var at=r.OutIdx,Mt=h.OutIdx;r.OutIdx=-1,h.OutIdx=-1;for(var vt=this.m_ActiveEdges;vt!==null;){if(vt.OutIdx===Mt){vt.OutIdx=at,vt.Side=r.Side;break}vt=vt.NextInAEL}m.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var h,u;h=r;do u=h.Next,h.Next=h.Prev,h.Prev=u,h=u;while(h!==r)}},n.Clipper.SwapSides=function(r,h){var u=r.Side;r.Side=h.Side,h.Side=u},n.Clipper.SwapPolyIndexes=function(r,h){var u=r.OutIdx;r.OutIdx=h.OutIdx,h.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,h,u){var m=r.OutIdx>=0,M=h.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,h),n.use_lines&&(r.WindDelta===0||h.WindDelta===0)){if(r.WindDelta===0&&h.WindDelta===0)return;r.PolyTyp===h.PolyTyp&&r.WindDelta!==h.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?M&&(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):m&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)):r.PolyTyp!==h.PolyTyp&&(r.WindDelta===0&&Math.abs(h.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||h.WindCnt2===0)?(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):h.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)));return}if(r.PolyTyp===h.PolyTyp)if(this.IsEvenOddFillType(r)){var P=r.WindCnt;r.WindCnt=h.WindCnt,h.WindCnt=P}else r.WindCnt+h.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=h.WindDelta,h.WindCnt-r.WindDelta===0?h.WindCnt=-h.WindCnt:h.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(h)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=h.WindDelta,this.IsEvenOddFillType(r)?h.WindCnt2=h.WindCnt2===0?1:0:h.WindCnt2-=r.WindDelta;var O,$,Z,at;r.PolyTyp===n.PolyType.ptSubject?(O=this.m_SubjFillType,Z=this.m_ClipFillType):(O=this.m_ClipFillType,Z=this.m_SubjFillType),h.PolyTyp===n.PolyType.ptSubject?($=this.m_SubjFillType,at=this.m_ClipFillType):($=this.m_ClipFillType,at=this.m_SubjFillType);var Mt,vt;switch(O){case n.PolyFillType.pftPositive:Mt=r.WindCnt;break;case n.PolyFillType.pftNegative:Mt=-r.WindCnt;break;default:Mt=Math.abs(r.WindCnt);break}switch($){case n.PolyFillType.pftPositive:vt=h.WindCnt;break;case n.PolyFillType.pftNegative:vt=-h.WindCnt;break;default:vt=Math.abs(h.WindCnt);break}if(m&&M)Mt!==0&&Mt!==1||vt!==0&&vt!==1||r.PolyTyp!==h.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,h,u):(this.AddOutPt(r,u),this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(m)(vt===0||vt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(M)(Mt===0||Mt===1)&&(this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if((Mt===0||Mt===1)&&(vt===0||vt===1)){var Et,Qt;switch(Z){case n.PolyFillType.pftPositive:Et=r.WindCnt2;break;case n.PolyFillType.pftNegative:Et=-r.WindCnt2;break;default:Et=Math.abs(r.WindCnt2);break}switch(at){case n.PolyFillType.pftPositive:Qt=h.WindCnt2;break;case n.PolyFillType.pftNegative:Qt=-h.WindCnt2;break;default:Qt=Math.abs(h.WindCnt2);break}if(r.PolyTyp!==h.PolyTyp)this.AddLocalMinPoly(r,h,u);else if(Mt===1&&vt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Et>0&&Qt>0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctUnion:Et<=0&&Qt<=0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Et>0&&Qt>0||r.PolyTyp===n.PolyType.ptSubject&&Et<=0&&Qt<=0)&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,h,u);break}else n.Clipper.SwapSides(r,h)}},n.Clipper.prototype.DeleteFromSEL=function(r){var h=r.PrevInSEL,u=r.NextInSEL;h===null&&u===null&&r!==this.m_SortedEdges||(h!==null?h.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=h),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,h){r.Bot.X<r.Top.X?(h.Left=r.Bot.X,h.Right=r.Top.X,h.Dir=n.Direction.dLeftToRight):(h.Left=r.Top.X,h.Right=r.Bot.X,h.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var h={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,h);for(var u=h.Dir,m=h.Left,M=h.Right,P=r.WindDelta===0,O=r,$=null;O.NextInLML!==null&&n.ClipperBase.IsHorizontal(O.NextInLML);)O=O.NextInLML;O.NextInLML===null&&($=this.GetMaximaPair(O));var Z=this.m_Maxima;if(Z!==null)if(u===n.Direction.dLeftToRight){for(;Z!==null&&Z.X<=r.Bot.X;)Z=Z.Next;Z!==null&&Z.X>=O.Top.X&&(Z=null)}else{for(;Z.Next!==null&&Z.Next.X<r.Bot.X;)Z=Z.Next;Z.X<=O.Top.X&&(Z=null)}for(var at=null;;){for(var Mt=r===O,vt=this.GetNextInAEL(r,u);vt!==null;){if(Z!==null)if(u===n.Direction.dLeftToRight)for(;Z!==null&&Z.X<vt.Curr.X;)r.OutIdx>=0&&!P&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Next;else for(;Z!==null&&Z.X>vt.Curr.X;)r.OutIdx>=0&&!P&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Prev;if(u===n.Direction.dLeftToRight&&vt.Curr.X>M||u===n.Direction.dRightToLeft&&vt.Curr.X<m||vt.Curr.X===r.Top.X&&r.NextInLML!==null&&vt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!P){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(vt.Curr,r,vt):this.SetZ(vt.Curr,vt,r)),at=this.AddOutPt(r,vt.Curr);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var Qt=this.GetLastOutPt(Et);this.AddJoin(Qt,at,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(at,r.Bot)}if(vt===$&&Mt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,$,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL($);return}if(u===n.Direction.dLeftToRight){var he=new n.IntPoint2(vt.Curr.X,r.Curr.Y);this.IntersectEdges(r,vt,he)}else{var he=new n.IntPoint2(vt.Curr.X,r.Curr.Y);this.IntersectEdges(vt,r,he)}var ye=this.GetNextInAEL(vt,u);this.SwapPositionsInAEL(r,vt),vt=ye}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),h={Dir:u,Left:m,Right:M},this.GetHorzDirection(r,h),u=h.Dir,m=h.Left,M=h.Right}if(r.OutIdx>=0&&at===null){at=this.GetLastOutPt(r);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var Qt=this.GetLastOutPt(Et);this.AddJoin(Qt,at,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(at,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(at=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Be=r.PrevInAEL,ye=r.NextInAEL;if(Be!==null&&Be.Curr.X===r.Bot.X&&Be.Curr.Y===r.Bot.Y&&Be.WindDelta===0&&Be.OutIdx>=0&&Be.Curr.Y>Be.Top.Y&&n.ClipperBase.SlopesEqual3(r,Be,this.m_UseFullRange)){var Qt=this.AddOutPt(Be,r.Bot);this.AddJoin(at,Qt,r.Top)}else if(ye!==null&&ye.Curr.X===r.Bot.X&&ye.Curr.Y===r.Bot.Y&&ye.WindDelta!==0&&ye.OutIdx>=0&&ye.Curr.Y>ye.Top.Y&&n.ClipperBase.SlopesEqual3(r,ye,this.m_UseFullRange)){var Qt=this.AddOutPt(ye,r.Bot);this.AddJoin(at,Qt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,h){return h===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,h){return r!==null&&r.Top.Y===h&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,h){return r.Top.Y===h&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var h=this.GetMaximaPair(r);return h===null||h.OutIdx===n.ClipperBase.Skip||h.NextInAEL===h.PrevInAEL&&!n.ClipperBase.IsHorizontal(h)?null:h},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var h=this.m_ActiveEdges;for(this.m_SortedEdges=h;h!==null;)h.PrevInSEL=h.PrevInAEL,h.NextInSEL=h.NextInAEL,h.Curr.X=n.Clipper.TopX(h,r),h=h.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,h=this.m_SortedEdges;h.NextInSEL!==null;){var m=h.NextInSEL,M=new n.IntPoint0;if(h.Curr.X>m.Curr.X){this.IntersectPoint(h,m,M),M.Y<r&&(M=new n.IntPoint2(n.Clipper.TopX(h,r),r));var P=new n.IntersectNode;P.Edge1=h,P.Edge2=m,P.Pt.X=M.X,P.Pt.Y=M.Y,n.use_xyz&&(P.Pt.Z=M.Z),this.m_IntersectList.push(P),this.SwapPositionsInSEL(h,m),u=!0}else h=m}if(h.PrevInSEL!==null)h.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,h){return h.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,h=0;h<r;h++){if(!this.EdgesAdjacent(this.m_IntersectList[h])){for(var u=h+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var m=this.m_IntersectList[h];this.m_IntersectList[h]=this.m_IntersectList[u],this.m_IntersectList[u]=m}this.SwapPositionsInSEL(this.m_IntersectList[h].Edge1,this.m_IntersectList[h].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,h=this.m_IntersectList.length;r<h;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var Wt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Pe=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},Je=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Ue=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=Wt:s.chromium?n.Clipper.Round=Je:s.safari?n.Clipper.Round=Ue:n.Clipper.Round=Pe,n.Clipper.TopX=function(r,h){return h===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(h-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,h,u){u.X=0,u.Y=0;var m,M;if(r.Dx===h.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(h)?u.Y=h.Bot.Y:(M=h.Bot.Y-h.Bot.X/h.Dx,u.Y=n.Clipper.Round(u.X/h.Dx+M));else if(h.Delta.X===0)u.X=h.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(m=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+m));else{m=r.Bot.X-r.Bot.Y*r.Dx,M=h.Bot.X-h.Bot.Y*h.Dx;var P=(M-m)/(r.Dx-h.Dx);u.Y=n.Clipper.Round(P),Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.Round(r.Dx*P+m):u.X=n.Clipper.Round(h.Dx*P+M)}if(u.Y<r.Top.Y||u.Y<h.Top.Y){if(r.Top.Y>h.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(h,r.Top.Y),u.X<r.Top.X;u.Y=h.Top.Y,Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(h,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(h.Dx)?u.X=n.Clipper.TopX(h,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var h=this.m_ActiveEdges;h!==null;){var u=this.IsMaxima(h,r);if(u){var m=this.GetMaximaPairEx(h);u=m===null||!n.ClipperBase.IsHorizontal(m)}if(u){this.StrictlySimple&&this.InsertMaxima(h.Top.X);var M=h.PrevInAEL;this.DoMaxima(h),M===null?h=this.m_ActiveEdges:h=M.NextInAEL}else{if(this.IsIntermediate(h,r)&&n.ClipperBase.IsHorizontal(h.NextInLML)?(h=this.UpdateEdgeIntoAEL(h),h.OutIdx>=0&&this.AddOutPt(h,h.Bot),this.AddEdgeToSEL(h)):(h.Curr.X=n.Clipper.TopX(h,r),h.Curr.Y=r),n.use_xyz&&(h.Top.Y===r?h.Curr.Z=h.Top.Z:h.Bot.Y===r?h.Curr.Z=h.Bot.Z:h.Curr.Z=0),this.StrictlySimple){var M=h.PrevInAEL;if(h.OutIdx>=0&&h.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===h.Curr.X&&M.WindDelta!==0){var P=new n.IntPoint1(h.Curr);n.use_xyz&&this.SetZ(P,M,h);var O=this.AddOutPt(M,P),$=this.AddOutPt(h,P);this.AddJoin(O,$,P)}}h=h.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,h=this.m_ActiveEdges;h!==null;){if(this.IsIntermediate(h,r)){var O=null;h.OutIdx>=0&&(O=this.AddOutPt(h,h.Top)),h=this.UpdateEdgeIntoAEL(h);var M=h.PrevInAEL,Z=h.NextInAEL;if(M!==null&&M.Curr.X===h.Bot.X&&M.Curr.Y===h.Bot.Y&&O!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,M.Curr,M.Top,this.m_UseFullRange)&&h.WindDelta!==0&&M.WindDelta!==0){var $=this.AddOutPt(ePrev2,h.Bot);this.AddJoin(O,$,h.Top)}else if(Z!==null&&Z.Curr.X===h.Bot.X&&Z.Curr.Y===h.Bot.Y&&O!==null&&Z.OutIdx>=0&&Z.Curr.Y===Z.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,Z.Curr,Z.Top,this.m_UseFullRange)&&h.WindDelta!==0&&Z.WindDelta!==0){var $=this.AddOutPt(Z,h.Bot);this.AddJoin(O,$,h.Top)}}h=h.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var h=this.GetMaximaPairEx(r);if(h===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==h;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&h.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(h)):r.OutIdx>=0&&h.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,h,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(h)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),h.OutIdx>=0&&(this.AddOutPt(h,r.Top),h.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(h)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var h=0,u=r.length;h<u;h++)r[h].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var h=0,u=r;do h++,u=u.Next;while(u!==r);return h},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];if(m.Pts!==null){var M=m.Pts.Prev,P=this.PointCount(M);if(!(P<2)){for(var O=new Array(P),$=0;$<P;$++)O[$]=M.Pt,M=M.Prev;r.push(O)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h],M=this.PointCount(m.Pts);if(!(m.IsOpen&&M<2||!m.IsOpen&&M<3)){this.FixHoleLinkage(m);var P=new n.PolyNode;r.m_AllPolys.push(P),m.PolyNode=P,P.m_polygon.length=M;for(var O=m.Pts.Prev,$=0;$<M;$++)P.m_polygon[$]=O.Pt,O=O.Prev}}for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];m.PolyNode!==null&&(m.IsOpen?(m.PolyNode.IsOpen=!0,r.AddChild(m.PolyNode)):m.FirstLeft!==null&&m.FirstLeft.PolyNode!==null?m.FirstLeft.PolyNode.AddChild(m.PolyNode):r.AddChild(m.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var h=r.Pts,u=h.Prev;h!==u;)if(h=h.Next,n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)){h===u&&(u=h.Prev);var m=h.Prev;m.Next=h.Next,h.Next.Prev=m,h=m}h===h.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var h=null;r.BottomPt=null;for(var u=r.Pts,m=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!m||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))h=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===h)break;h===null&&(h=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,h){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,h?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,h,u,m,M){return r<h?u<m?(M.Left=Math.max(r,u),M.Right=Math.min(h,m)):(M.Left=Math.max(r,m),M.Right=Math.min(h,u)):u<m?(M.Left=Math.max(h,u),M.Right=Math.min(r,m)):(M.Left=Math.max(h,m),M.Right=Math.min(r,u)),M.Left<M.Right},n.Clipper.prototype.JoinHorz=function(r,h,u,m,M,P){var O=r.Pt.X>h.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,$=u.Pt.X>m.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(O===$)return!1;if(O===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=M.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;P&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,!P),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,!P))}else{for(;r.Next.Pt.X>=M.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;!P&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,P),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,P))}if($===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=M.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;P&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,!P),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,!P))}else{for(;u.Next.Pt.X>=M.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;!P&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,P),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,P))}return O===n.Direction.dLeftToRight===P?(r.Prev=u,u.Next=r,h.Next=m,m.Prev=h):(r.Next=u,u.Prev=r,h.Prev=m,m.Next=h),!0},n.Clipper.prototype.JoinPoints=function(r,h,u){var m=r.OutPt1,M=new n.OutPt,P=r.OutPt2,O=new n.OutPt,$=r.OutPt1.Pt.Y===r.OffPt.Y;if($&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(h!==u)return!1;for(M=r.OutPt1.Next;M!==m&&n.IntPoint.op_Equality(M.Pt,r.OffPt);)M=M.Next;var Z=M.Pt.Y>r.OffPt.Y;for(O=r.OutPt2.Next;O!==P&&n.IntPoint.op_Equality(O.Pt,r.OffPt);)O=O.Next;var at=O.Pt.Y>r.OffPt.Y;return Z===at?!1:Z?(M=this.DupOutPt(m,!1),O=this.DupOutPt(P,!0),m.Prev=P,P.Next=m,M.Next=O,O.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),O=this.DupOutPt(P,!1),m.Next=P,P.Prev=m,M.Prev=O,O.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}else if($){for(M=m;m.Prev.Pt.Y===m.Pt.Y&&m.Prev!==M&&m.Prev!==P;)m=m.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==m&&M.Next!==P;)M=M.Next;if(M.Next===m||M.Next===P)return!1;for(O=P;P.Prev.Pt.Y===P.Pt.Y&&P.Prev!==O&&P.Prev!==M;)P=P.Prev;for(;O.Next.Pt.Y===O.Pt.Y&&O.Next!==P&&O.Next!==m;)O=O.Next;if(O.Next===P||O.Next===m)return!1;var Mt={Left:null,Right:null};if(!this.GetOverlap(m.Pt.X,M.Pt.X,P.Pt.X,O.Pt.X,Mt))return!1;var vt=Mt.Left,Et=Mt.Right,Qt=new n.IntPoint0,he;return m.Pt.X>=vt&&m.Pt.X<=Et?(Qt.X=m.Pt.X,Qt.Y=m.Pt.Y,n.use_xyz&&(Qt.Z=m.Pt.Z),he=m.Pt.X>M.Pt.X):P.Pt.X>=vt&&P.Pt.X<=Et?(Qt.X=P.Pt.X,Qt.Y=P.Pt.Y,n.use_xyz&&(Qt.Z=P.Pt.Z),he=P.Pt.X>O.Pt.X):M.Pt.X>=vt&&M.Pt.X<=Et?(Qt.X=M.Pt.X,Qt.Y=M.Pt.Y,n.use_xyz&&(Qt.Z=M.Pt.Z),he=M.Pt.X>m.Pt.X):(Qt.X=O.Pt.X,Qt.Y=O.Pt.Y,n.use_xyz&&(Qt.Z=O.Pt.Z),he=O.Pt.X>P.Pt.X),r.OutPt1=m,r.OutPt2=P,this.JoinHorz(m,M,P,O,Qt,he)}else{for(M=m.Next;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Next;var ye=M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange);if(ye){for(M=m.Prev;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Prev;if(M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange))return!1}for(O=P.Next;n.IntPoint.op_Equality(O.Pt,P.Pt)&&O!==P;)O=O.Next;var Be=O.Pt.Y>P.Pt.Y||!n.ClipperBase.SlopesEqual4(P.Pt,O.Pt,r.OffPt,this.m_UseFullRange);if(Be){for(O=P.Prev;n.IntPoint.op_Equality(O.Pt,P.Pt)&&O!==P;)O=O.Prev;if(O.Pt.Y>P.Pt.Y||!n.ClipperBase.SlopesEqual4(P.Pt,O.Pt,r.OffPt,this.m_UseFullRange))return!1}return M===m||O===P||M===O||h===u&&ye===Be?!1:ye?(M=this.DupOutPt(m,!1),O=this.DupOutPt(P,!0),m.Prev=P,P.Next=m,M.Next=O,O.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),O=this.DupOutPt(P,!1),m.Next=P,P.Prev=m,M.Prev=O,O.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}},n.Clipper.GetBounds=function(r){for(var h=0,u=r.length;h<u&&r[h].length===0;)h++;if(h===u)return new n.IntRect(0,0,0,0);var m=new n.IntRect;for(m.left=r[h][0].X,m.right=m.left,m.top=r[h][0].Y,m.bottom=m.top;h<u;h++)for(var M=0,P=r[h].length;M<P;M++)r[h][M].X<m.left?m.left=r[h][M].X:r[h][M].X>m.right&&(m.right=r[h][M].X),r[h][M].Y<m.top?m.top=r[h][M].Y:r[h][M].Y>m.bottom&&(m.bottom=r[h][M].Y);return m},n.Clipper.prototype.GetBounds2=function(r){var h=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==h;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,h){var u=0,m=h.length;if(m<3)return 0;for(var M=h[0],P=1;P<=m;++P){var O=P===m?h[0]:h[P];if(O.Y===r.Y&&(O.X===r.X||M.Y===r.Y&&O.X>r.X==M.X<r.X))return-1;if(M.Y<r.Y!=O.Y<r.Y){if(M.X>=r.X)if(O.X>r.X)u=1-u;else{var $=(M.X-r.X)*(O.Y-r.Y)-(O.X-r.X)*(M.Y-r.Y);if($===0)return-1;$>0==O.Y>M.Y&&(u=1-u)}else if(O.X>r.X){var $=(M.X-r.X)*(O.Y-r.Y)-(O.X-r.X)*(M.Y-r.Y);if($===0)return-1;$>0==O.Y>M.Y&&(u=1-u)}}M=O}return u},n.Clipper.prototype.PointInPolygon=function(r,h){var u=0,m=h,M=r.X,P=r.Y,O=h.Pt.X,$=h.Pt.Y;do{h=h.Next;var Z=h.Pt.X,at=h.Pt.Y;if(at===P&&(Z===M||$===P&&Z>M==O<M))return-1;if($<P!=at<P){if(O>=M)if(Z>M)u=1-u;else{var Mt=(O-M)*(at-P)-(Z-M)*($-P);if(Mt===0)return-1;Mt>0==at>$&&(u=1-u)}else if(Z>M){var Mt=(O-M)*(at-P)-(Z-M)*($-P);if(Mt===0)return-1;Mt>0==at>$&&(u=1-u)}}O=Z,$=at}while(m!==h);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,h){var u=r;do{var m=this.PointInPolygon(u.Pt,h);if(m>=0)return m>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,h){for(var u,m,M=0,P=this.m_PolyOuts.length;M<P;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&this.Poly2ContainsPoly1(u.Pts,h.Pts)&&(u.FirstLeft=h)},n.Clipper.prototype.FixupFirstLefts2=function(r,h){for(var u=h.FirstLeft,m,M,P=0,O=this.m_PolyOuts.length;P<O;P++)m=this.m_PolyOuts[P],!(m.Pts===null||m===h||m===r)&&(M=n.Clipper.ParseFirstLeft(m.FirstLeft),!(M!==u&&M!==r&&M!==h)&&(this.Poly2ContainsPoly1(m.Pts,r.Pts)?m.FirstLeft=r:this.Poly2ContainsPoly1(m.Pts,h.Pts)?m.FirstLeft=h:(m.FirstLeft===r||m.FirstLeft===h)&&(m.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,h){for(var u,m,M=0,P=this.m_PolyOuts.length;M<P;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&(u.FirstLeft=h)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,h=this.m_Joins.length;r<h;r++){var u=this.m_Joins[r],m=this.GetOutRec(u.OutPt1.Idx),M=this.GetOutRec(u.OutPt2.Idx);if(!(m.Pts===null||M.Pts===null)&&!(m.IsOpen||M.IsOpen)){var P;m===M?P=m:this.OutRec1RightOfOutRec2(m,M)?P=M:this.OutRec1RightOfOutRec2(M,m)?P=m:P=this.GetLowermostRec(m,M),this.JoinPoints(u,m,M)&&(m===M?(m.Pts=u.OutPt1,m.BottomPt=null,M=this.CreateOutRec(),M.Pts=u.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,m.Pts)?(M.IsHole=!m.IsHole,M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,m),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(m.Pts,M.Pts)?(M.IsHole=m.IsHole,m.IsHole=!M.IsHole,M.FirstLeft=m.FirstLeft,m.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,M),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):(M.IsHole=m.IsHole,M.FirstLeft=m.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(m,M))):(M.Pts=null,M.BottomPt=null,M.Idx=m.Idx,m.IsHole=P.IsHole,P===M&&(m.FirstLeft=M.FirstLeft),M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,m)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var h=r.Pts;do h.Idx=r.Idx,h=h.Prev;while(h!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var h=this.m_PolyOuts[r++],u=h.Pts;if(!(u===null||h.IsOpen))do{for(var m=u.Next;m!==h.Pts;){if(n.IntPoint.op_Equality(u.Pt,m.Pt)&&m.Next!==u&&m.Prev!==u){var M=u.Prev,P=m.Prev;u.Prev=P,P.Next=u,m.Prev=M,M.Next=m,h.Pts=u;var O=this.CreateOutRec();O.Pts=m,this.UpdateOutPtIdxs(O),this.Poly2ContainsPoly1(O.Pts,h.Pts)?(O.IsHole=!h.IsHole,O.FirstLeft=h,this.m_UsingPolyTree&&this.FixupFirstLefts2(O,h)):this.Poly2ContainsPoly1(h.Pts,O.Pts)?(O.IsHole=h.IsHole,h.IsHole=!O.IsHole,O.FirstLeft=h.FirstLeft,h.FirstLeft=O,this.m_UsingPolyTree&&this.FixupFirstLefts2(h,O)):(O.IsHole=h.IsHole,O.FirstLeft=h.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(h,O)),m=u}m=m.Next}u=u.Next}while(u!==h.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var h=r.length;if(h<3)return 0;for(var u=0,m=0,M=h-1;m<h;++m)u+=(r[M].X+r[m].X)*(r[M].Y-r[m].Y),M=m;return-u*.5},n.Clipper.prototype.Area=function(r){var h=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==h);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,h){var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPath(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.SimplifyPolygons=function(r,h){typeof h>"u"&&(h=n.PolyFillType.pftEvenOdd);var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPaths(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.DistanceSqrd=function(r,h){var u=r.X-h.X,m=r.Y-h.Y;return u*u+m*m},n.Clipper.DistanceFromLineSqrd=function(r,h,u){var m=h.Y-u.Y,M=u.X-h.X,P=m*h.X+M*h.Y;return P=m*r.X+M*r.Y-P,P*P/(m*m+M*M)},n.Clipper.SlopesNearCollinear=function(r,h,u,m){return Math.abs(r.X-h.X)>Math.abs(r.Y-h.Y)?r.X>h.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.X>r.X==h.X<u.X?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m:r.Y>h.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.Y>r.Y==h.Y<u.Y?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m},n.Clipper.PointsAreClose=function(r,h,u){var m=r.X-h.X,M=r.Y-h.Y;return m*m+M*M<=u},n.Clipper.ExcludeOp=function(r){var h=r.Prev;return h.Next=r.Next,r.Next.Prev=h,h.Idx=0,h},n.Clipper.CleanPolygon=function(r,h){typeof h>"u"&&(h=1.415);var u=r.length;if(u===0)return new Array;for(var m=new Array(u),M=0;M<u;++M)m[M]=new n.OutPt;for(var M=0;M<u;++M)m[M].Pt=r[M],m[M].Next=m[(M+1)%u],m[M].Next.Prev=m[M],m[M].Idx=0;for(var P=h*h,O=m[0];O.Idx===0&&O.Next!==O.Prev;)n.Clipper.PointsAreClose(O.Pt,O.Prev.Pt,P)?(O=n.Clipper.ExcludeOp(O),u--):n.Clipper.PointsAreClose(O.Prev.Pt,O.Next.Pt,P)?(n.Clipper.ExcludeOp(O.Next),O=n.Clipper.ExcludeOp(O),u-=2):n.Clipper.SlopesNearCollinear(O.Prev.Pt,O.Pt,O.Next.Pt,P)?(O=n.Clipper.ExcludeOp(O),u--):(O.Idx=1,O=O.Next);u<3&&(u=0);for(var $=new Array(u),M=0;M<u;++M)$[M]=new n.IntPoint1(O.Pt),O=O.Next;return m=null,$},n.Clipper.CleanPolygons=function(r,h){for(var u=new Array(r.length),m=0,M=r.length;m<M;m++)u[m]=n.Clipper.CleanPolygon(r[m],h);return u},n.Clipper.Minkowski=function(r,h,u,m){var M=m?1:0,P=r.length,O=h.length,$=new Array;if(u)for(var Z=0;Z<O;Z++){for(var at=new Array(P),Mt=0,vt=r.length,Et=r[Mt];Mt<vt;Mt++,Et=r[Mt])at[Mt]=new n.IntPoint2(h[Z].X+Et.X,h[Z].Y+Et.Y);$.push(at)}else for(var Z=0;Z<O;Z++){for(var at=new Array(P),Mt=0,vt=r.length,Et=r[Mt];Mt<vt;Mt++,Et=r[Mt])at[Mt]=new n.IntPoint2(h[Z].X-Et.X,h[Z].Y-Et.Y);$.push(at)}for(var Qt=new Array,Z=0;Z<O-1+M;Z++)for(var Mt=0;Mt<P;Mt++){var he=new Array;he.push($[Z%O][Mt%P]),he.push($[(Z+1)%O][Mt%P]),he.push($[(Z+1)%O][(Mt+1)%P]),he.push($[Z%O][(Mt+1)%P]),n.Clipper.Orientation(he)||he.reverse(),Qt.push(he)}return Qt},n.Clipper.MinkowskiSum=function(r,h,u){if(h[0]instanceof Array){for(var M=h,O=new n.Paths,P=new n.Clipper,$=0;$<M.length;++$){var Z=n.Clipper.Minkowski(r,M[$],!0,u);if(P.AddPaths(Z,n.PolyType.ptSubject,!0),u){var m=n.Clipper.TranslatePath(M[$],r[0]);P.AddPath(m,n.PolyType.ptClip,!0)}}return P.Execute(n.ClipType.ctUnion,O,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),O}else{var m=h,M=n.Clipper.Minkowski(r,m,!0,u),P=new n.Clipper;return P.AddPaths(M,n.PolyType.ptSubject,!0),P.Execute(n.ClipType.ctUnion,M,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),M}},n.Clipper.TranslatePath=function(r,h){for(var u=new n.Path,m=0;m<r.length;m++)u.push(new n.IntPoint2(r[m].X+h.X,r[m].Y+h.Y));return u},n.Clipper.MinkowskiDiff=function(r,h){var u=n.Clipper.Minkowski(r,h,!1,!0),m=new n.Clipper;return m.AddPaths(u,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var h=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,h),h},n.Clipper.AddPolyNodeToPaths=function(r,h,u){var m=!0;switch(h){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:m=!r.IsOpen;break;default:break}r.m_polygon.length>0&&m&&u.push(r.m_polygon);for(var M=0,P=r.Childs(),O=P.length,$=P[M];M<O;M++,$=P[M])n.Clipper.AddPolyNodeToPaths($,h,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var h=new n.Paths,u=0,m=r.ChildCount();u<m;u++)r.Childs()[u].IsOpen&&h.push(r.Childs()[u].m_polygon);return h},n.Clipper.ClosedPathsFromPolyTree=function(r){var h=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,h),h},xe(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,h){typeof r>"u"&&(r=2),typeof h>"u"&&(h=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=h,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,h,u){var m=r.length-1;if(!(m<0)){var M=new n.PolyNode;if(M.m_jointype=h,M.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;m>0&&n.IntPoint.op_Equality(r[0],r[m]);)m--;M.m_polygon.push(r[0]);for(var P=0,O=0,$=1;$<=m;$++)n.IntPoint.op_Inequality(M.m_polygon[P],r[$])&&(P++,M.m_polygon.push(r[$]),(r[$].Y>M.m_polygon[O].Y||r[$].Y===M.m_polygon[O].Y&&r[$].X<M.m_polygon[O].X)&&(O=P));if(!(u===n.EndType.etClosedPolygon&&P<2)&&(this.m_polyNodes.AddChild(M),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,O);else{var Z=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[O].Y>Z.Y||M.m_polygon[O].Y===Z.Y&&M.m_polygon[O].X<Z.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,O))}}},n.ClipperOffset.prototype.AddPaths=function(r,h,u){for(var m=0,M=r.length;m<M;m++)this.AddPath(r[m],h,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];(h.m_endtype===n.EndType.etClosedPolygon||h.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(h.m_polygon))&&h.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];h.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(h.m_polygon)&&h.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,h){var u=h.X-r.X,m=h.Y-r.Y;if(u===0&&m===0)return new n.DoublePoint2(0,0);var M=1/Math.sqrt(u*u+m*m);return u*=M,m*=M,new n.DoublePoint2(m,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var m;this.ArcTolerance<=0?m=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?m=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:m=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-m/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/M),this.m_cos=Math.cos(n.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];this.m_srcPoly=u.m_polygon;var P=this.m_srcPoly.length;if(!(P===0||r<=0&&(P<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,P===1){if(u.m_jointype===n.JoinType.jtRound)for(var O=1,$=0,Z=1;Z<=M;Z++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+O*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+$*r)));var at=O;O=O*this.m_cos-this.m_sin*$,$=at*this.m_sin+$*this.m_cos}else for(var O=-1,$=-1,Z=0;Z<4;++Z)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+O*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+$*r))),O<0?O=1:$<0?$=1:O=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var Z=0;Z<P-1;Z++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[Z],this.m_srcPoly[Z+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[P-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[P-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var Mt=P-1,Z=0;Z<P;Z++)Mt=this.OffsetPoint(Z,Mt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var Mt=P-1,Z=0;Z<P;Z++)Mt=this.OffsetPoint(Z,Mt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var vt=this.m_normals[P-1],Z=P-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-vt.X,-vt.Y),Mt=0;for(var Z=P-1;Z>=0;Z--)Mt=this.OffsetPoint(Z,Mt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Mt=0,Z=1;Z<P-1;++Z)Mt=this.OffsetPoint(Z,Mt,u.m_jointype);var Et;if(u.m_endtype===n.EndType.etOpenButt){var Z=P-1;Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X+this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y+this.m_normals[Z].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X-this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y-this.m_normals[Z].Y*r)),this.m_destPoly.push(Et)}else{var Z=P-1;Mt=P-2,this.m_sinA=0,this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z].X,-this.m_normals[Z].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(Z,Mt):this.DoRound(Z,Mt)}for(var Z=P-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Mt=P-1;for(var Z=Mt-1;Z>0;--Z)Mt=this.OffsetPoint(Z,Mt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Et)):(Mt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,h=r[0]instanceof n.PolyTree;if(h){var u=r[0],m=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var P=n.Clipper.GetBounds(this.m_destPolys),O=new n.Path;if(O.push(new n.IntPoint2(P.left-10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.top-10)),O.push(new n.IntPoint2(P.left-10,P.top-10)),M.AddPath(O,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var $=u.Childs()[0];u.Childs()[0]=$.Childs()[0],u.Childs()[0].m_Parent=u;for(var Z=1;Z<$.ChildCount();Z++)u.AddChild($.Childs()[Z])}else u.Clear()}}else{var u=r[0],m=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var P=n.Clipper.GetBounds(this.m_destPolys),O=new n.Path;O.push(new n.IntPoint2(P.left-10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.top-10)),O.push(new n.IntPoint2(P.left-10,P.top-10)),M.AddPath(O,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,h,u){if(this.m_sinA=this.m_normals[h].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[h].Y,Math.abs(this.m_sinA*this.m_delta)<1){var m=this.m_normals[h].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[h].Y;if(m>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),h}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var M=1+(this.m_normals[r].X*this.m_normals[h].X+this.m_normals[r].Y*this.m_normals[h].Y);M>=this.m_miterLim?this.DoMiter(r,h,M):this.DoSquare(r,h);break}case n.JoinType.jtSquare:this.DoSquare(r,h);break;case n.JoinType.jtRound:this.DoRound(r,h);break}return h=r,h},n.ClipperOffset.prototype.DoSquare=function(r,h){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[h].X-this.m_normals[h].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[h].Y+this.m_normals[h].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,h,u){var m=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[h].X+this.m_normals[r].X)*m),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[h].Y+this.m_normals[r].Y)*m)))},n.ClipperOffset.prototype.DoRound=function(r,h){for(var u=Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y),m=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),M=this.m_normals[h].X,P=this.m_normals[h].Y,O,$=0;$<m;++$)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+M*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+P*this.m_delta))),O=M,M=M*this.m_cos-this.m_sin*P,P=O*this.m_sin+P*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(h){alert(h.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,h){return h||(h=1),n.Clipper.Area(r)/(h*h)},n.JS.AreaOfPolygons=function(r,h){h||(h=1);for(var u=0,m=0;m<r.length;m++)u+=n.Clipper.Area(r[m]);return u/(h*h)},n.JS.BoundsOfPath=function(r,h){return n.JS.BoundsOfPaths([r],h)},n.JS.BoundsOfPaths=function(r,h){h||(h=1);var u=n.Clipper.GetBounds(r);return u.left/=h,u.bottom/=h,u.right/=h,u.top/=h,u},n.JS.Clean=function(m,h){if(!(m instanceof Array))return[];var u=m[0]instanceof Array,m=n.JS.Clone(m);if(typeof h!="number"||h===null)return n.Error("Delta is not a number in Clean()."),m;if(m.length===0||m.length===1&&m[0].length===0||h<0)return m;u||(m=[m]);for(var M=m.length,P,O,$,Z,at,Mt,vt,Et=[],Qt=0;Qt<M;Qt++)if(O=m[Qt],P=O.length,P!==0){if(P<3){$=O,Et.push($);continue}for($=O,Z=h*h,at=O[0],Mt=1,vt=1;vt<P;vt++)(O[vt].X-at.X)*(O[vt].X-at.X)+(O[vt].Y-at.Y)*(O[vt].Y-at.Y)<=Z||($[Mt]=O[vt],at=O[vt],Mt++);at=O[Mt-1],(O[0].X-at.X)*(O[0].X-at.X)+(O[0].Y-at.Y)*(O[0].Y-at.Y)<=Z&&Mt--,Mt<P&&$.splice(Mt,P-Mt),$.length&&Et.push($)}return!u&&Et.length?Et=Et[0]:!u&&Et.length===0?Et=[]:u&&Et.length===0&&(Et=[[]]),Et},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var h=r[0]instanceof Array;h||(r=[r]);var u=r.length,m,M,P,O,$=new Array(u);for(M=0;M<u;M++){for(m=r[M].length,O=new Array(m),P=0;P<m;P++)O[P]={X:r[M][P].X,Y:r[M][P].Y};$[M]=O}return h||($=$[0]),$},n.JS.Lighten=function(r,h){if(!(r instanceof Array))return[];if(typeof h!="number"||h===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||h<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var m,M,P,O,$,Z,at,Mt,vt,Et,Qt,he,ye,Be,An,ci,Os,Wm=r.length,Ym=h*h,Fs=[];for(m=0;m<Wm;m++)if(P=r[m],Z=P.length,Z!==0){for(O=0;O<1e6;O++){for($=[],Z=P.length,P[Z-1].X!==P[0].X||P[Z-1].Y!==P[0].Y?(he=1,P.push({X:P[0].X,Y:P[0].Y}),Z=P.length):he=0,Qt=[],M=0;M<Z-2;M++)at=P[M],vt=P[M+1],Mt=P[M+2],ci=at.X,Os=at.Y,ye=Mt.X-ci,Be=Mt.Y-Os,(ye!==0||Be!==0)&&(An=((vt.X-ci)*ye+(vt.Y-Os)*Be)/(ye*ye+Be*Be),An>1?(ci=Mt.X,Os=Mt.Y):An>0&&(ci+=ye*An,Os+=Be*An)),ye=vt.X-ci,Be=vt.Y-Os,Et=ye*ye+Be*Be,Et<=Ym&&(Qt[M+1]=1,M++);for($.push({X:P[0].X,Y:P[0].Y}),M=1;M<Z-1;M++)Qt[M]||$.push({X:P[M].X,Y:P[M].Y});if($.push({X:P[Z-1].X,Y:P[Z-1].Y}),he&&P.pop(),Qt.length)P=$;else break}Z=$.length,$[Z-1].X===$[0].X&&$[Z-1].Y===$[0].Y&&$.pop(),$.length>2&&Fs.push($)}return u||(Fs=Fs[0]),typeof Fs>"u"&&(Fs=[]),Fs},n.JS.PerimeterOfPath=function(r,h,u){if(typeof r>"u")return 0;var m=Math.sqrt,M=0,P,O,$=0,Z=0,at=0,Mt=0,vt=r.length;if(vt<2)return 0;for(h&&(r[vt]=r[0],vt++);--vt;)P=r[vt],$=P.X,Z=P.Y,O=r[vt-1],at=O.X,Mt=O.Y,M+=m(($-at)*($-at)+(Z-Mt)*(Z-Mt));return h&&r.pop(),M/u},n.JS.PerimeterOfPaths=function(r,h,u){u||(u=1);for(var m=0,M=0;M<r.length;M++)m+=n.JS.PerimeterOfPath(r[M],h,u);return m},n.JS.ScaleDownPath=function(r,h){var u,m;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=m.X/h,m.Y=m.Y/h},n.JS.ScaleDownPaths=function(r,h){var u,m,M;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=M.X/h,M.Y=M.Y/h},n.JS.ScaleUpPath=function(r,h){var u,m,M=Math.round;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=M(m.X*h),m.Y=M(m.Y*h)},n.JS.ScaleUpPaths=function(r,h){var u,m,M,P=Math.round;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=P(M.X*h),M.Y=P(M.Y*h)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,h){var u=new n.ExPolygon;u.outer=r.Contour();var m=r.Childs(),M=m.length;u.holes=new Array(M);var P,O,$,Z,at,Mt;for($=0;$<M;$++)for(P=m[$],u.holes[$]=P.Contour(),Z=0,at=P.Childs(),Mt=at.length;Z<Mt;Z++)O=at[Z],n.JS.AddOuterPolyNodeToExPolygons(O,h);h.push(u)},n.JS.ExPolygonsToPaths=function(r){var h,u,m,M,P=new n.Paths;for(h=0,m=r.length;h<m;h++)for(P.push(r[h].outer),u=0,M=r[h].holes.length;u<M;u++)P.push(r[h].holes[u]);return P},n.JS.PolyTreeToExPolygons=function(r){var h=new n.ExPolygons,u,m,M,P;for(m=0,M=r.Childs(),P=M.length;m<P;m++)u=M[m],n.JS.AddOuterPolyNodeToExPolygons(u,h);return h}})()});function Zc(n,t,e,i=$e.default.PolyFillType.pftNonZero){let s=new $e.default.Clipper;s.AddPaths(Qr(t),$e.default.PolyType.ptSubject,!0),e&&s.AddPaths(Qr(e),$e.default.PolyType.ptClip,!0);let o=new $e.default.Paths;return s.Execute(n,o,i,i),fa(o)}function me(n,t,e=Rf/bi){return n.length?(t<-2*qc&&(n=If(n,-qc,e),t+=qc),If(n,t,e)):[]}function If(n,t,e){if(!n.length)return[];let i=new $e.default.ClipperOffset(2,e*bi);i.AddPaths(Qr(n),$e.default.JoinType.jtRound,$e.default.EndType.etClosedPolygon);let s=new $e.default.Paths;return i.Execute(s,t*bi),fa(s)}function Lf(n,t){if(!n.length)return[];let e=new $e.default.ClipperOffset(4,Rf);e.AddPaths(Qr(n),$e.default.JoinType.jtMiter,$e.default.EndType.etClosedPolygon);let i=new $e.default.Paths;return e.Execute(i,t*bi),fa(i)}function je(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function eo(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o)c<t&&(t=c),c>i&&(i=c),l<e&&(e=l),l>s&&(s=l);return{minX:t,minY:e,maxX:i,maxY:s}}function qn(n){if(!n.length)return[];let t=new $e.default.Clipper;t.AddPaths(Qr(n),$e.default.PolyType.ptSubject,!0);let e=new $e.default.PolyTree;t.Execute($e.default.ClipType.ctUnion,e,$e.default.PolyFillType.pftNonZero,$e.default.PolyFillType.pftNonZero);let i=[],s=o=>{for(let c of o.Childs()){if(c.IsHole()){s(c);continue}let l=c.Childs().map(a=>a.Contour());i.push(fa([c.Contour(),...l]));for(let a of c.Childs())s(a)}};return s(e),i}function Mi([n,t],e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){let[c,l]=e[s],[a,f]=e[o];l>t!=f>t&&n<(a-c)*(t-l)/(f-l)+c&&(i=!i)}return i}function Qe(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(je(e))>t)}function g0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let l=1;l<n.length;l++){let a=(n[l][0]-n[0][0])**2+(n[l][1]-n[0][1])**2;a>i&&(i=a,e=l)}let s=l=>{let a=new Uint8Array(l.length);a[0]=a[l.length-1]=1;let f=[[0,l.length-1]];for(;f.length;){let[d,g]=f.pop(),[p,x]=l[d],[_,b]=l[g],y=Math.hypot(_-p,b-x)||1e-12,v=-1,A=t;for(let E=d+1;E<g;E++){let S=Math.abs((_-p)*(x-l[E][1])-(p-l[E][0])*(b-x))/y;S>A&&(A=S,v=E)}v>0&&(a[v]=1,f.push([d,v],[v,g]))}return l.filter((d,g)=>a[g])},o=s(n.slice(0,e+1)),c=s([...n.slice(e),n[0]]);return[...o,...c.slice(1,-1)]}var $e,bi,Rf,Qr,fa,an,fn,da,qc,to,Hn,no=ce(()=>{$e=Yu(Pf(),1),bi=1e3,Rf=.01*bi,Qr=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*bi),Y:Math.round(i*bi)}))),fa=n=>n.map(t=>t.map(e=>[e.X/bi,e.Y/bi]));an=n=>Zc($e.default.ClipType.ctUnion,n,null),fn=(n,t)=>Zc($e.default.ClipType.ctDifference,n,t),da=(n,t)=>Zc($e.default.ClipType.ctIntersection,n,t);qc=.005;to=n=>n.reduce((t,e)=>t+je(e),0);Hn=(n,t)=>n.map(e=>g0(e,t)).filter(e=>e.length>=3)});function Nf(n,t,e,i,s,o){var c=ma[e]||ma.mdf,l=i||{},a={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(l.maxRpm||24e3,Math.max(l.minRpm||0,c.rpm))),d=Math.min(c.maxChip,c.chip*n),g=t||2,p=Math.min(l.maxFeed||4e3,4e3),x=Math.min(f,Math.max(l.minRpm||0,12e3)),_=f*g*d>p&&f>x;_&&(f=Math.max(x,Math.round(p/(g*d)/100)*100));var b=f<=x&&f*g*d>p?Math.max(p,l.maxFeed||0):p,y=f*g,v=Math.min(b,y*d),A=a.chip<1?v*(c.keepChip?1:a.chip):y*Math.min(c.maxChip,c.chip*n*a.chip),E=o||{},S=Math.max(.05,n*c.stepdown*a.cut),I=0;if(E.compression&&c.wood&&E.depthMm>0&&n>0){var T=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,C=Math.min(E.fluteMm>0?E.fluteMm:1/0,T*n);I=Math.max(1,Math.ceil(E.depthMm/C-1e-9)),S=E.depthMm/I}E.fluteMm>0&&(S=Math.min(S,E.fluteMm));var w=E.stepMm>0?E.stepMm:S,N=n>0?w/n:0,F=Math.min(b,Math.max(150,A));if(!c.keepChip&&N>1&&A>0){var U=A*Math.max(.75,1-.125*(N-1)),G=Math.min(A,y*(c.minChip||0)*a.chip);A=Math.max(U,G)}var H=Math.min(b,Math.max(150,A)),B=Math.round(H),q=H/F;return{rpm:f,chipMm:H/y,feedMm:B,capped:A>b,maxFeedMm:b,rpmLowered:_,deepChip:q,passes:I,plungeMm:Math.round(Math.min(l.maxPlunge||1/0,p*.3,Math.max(60,B*.3))),stepMm:S,stepoverPct:Math.round(Math.min(.9,c.stepover*a.cut)*100)}}var ma,Df=ce(()=>{ma={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function io(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Of.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":y0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function fs(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function Ff(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(a=>a.toolNumber).map(a=>a.toolNumber));for(let a=1;a<=e;a++)s.add(a);i&&s.add(i);let o=new Map,c=t.filter(a=>!a.toolNumber);for(let a of c){let f=a.toolId??a.id;f>e&&!s.has(f)&&(o.set(a.id,f),s.add(f))}let l=e+1;for(let a of c)if(!o.has(a.id)){for(;s.has(l);)l++;o.set(a.id,l),s.add(l)}return{mode:n,manual:o}}function Uf(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${io(t)}`,kind:io(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:v0(t),.../^(vbit|chamfer)$/.test(io(t))?{angle:b0(t)}:{},...io(t)==="threadmill"?_0(t):{}}))}function v0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function _0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),o=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:o||3*s,reachAssumed:!o,neck:Number(t.neck_diameter)||.7*s}}function b0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function Bf(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,o,c,l="",a="",f=""]=i[1].split("|"),[d,g]=f.split(",").map(Number);t.push({id:Number(s),num:o==="-"||o===""?null:Number(o),type:Number(c),current:l.includes("*"),name:a.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(g)&&g>0?g:void 0})}return t}function kf(n={},t=[]){let e=t.find(c=>c.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=c=>{let l=parseFloat(n[c]?.value);return Number.isFinite(l)&&l>0?l:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(c=>c.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function Jc(n,t,e,i={}){let s=so(t),o=us[s],c=Gn[e]||Gn.balanced;if(!ro(n)){let g=Math.round(Math.min(i.maxFeed||1/0,M0*c.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,g*.3)));return{rpm:0,feed:g,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let l=n.fluteLength>0?n.fluteLength:0,a=Nf(n.diameter,n.flutes,s,i,"average",{fluteMm:l}),f=Math.round(Math.min(a.maxFeedMm,Math.max(150,a.feedMm*c.feed))),d=Math.max(.05,a.stepMm*c.stepdown);return{rpm:a.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(60,f*.3))),stepdown:l?Math.min(d,l):d,stepover:Math.max(.05,n.diameter*Math.min(.9,o.stepover*c.stepover)),rampAngle:o.ramp}}var us,x0,so,Gn,y0,Of,ro,zf,M0,ui,oo=ce(()=>{Df();us=ma,x0={plastic:"acrylic"},so=n=>x0[n]||(us[n]?n:"mdf"),Gn={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},y0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Of=new Set(["pen","drag knife"]),ro=n=>!Of.has(n.kind??io(n));zf=5e3,M0=1905;ui=n=>n==="aluminum"?{height:1,length:1}:{height:3,length:2}});var ds={};Wu(ds,{INCH:()=>S0,len:()=>jc,num:()=>Vf,toMm:()=>E0,unitsFrom:()=>w0});function Vf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var S0,w0,jc,E0,Kc=ce(()=>{S0=25.4,w0=n=>n==="imperial"?"in":"mm";jc=(n,t="mm",e)=>`${Vf(n,t,e)} ${t}`,E0=(n,t="mm")=>t==="in"?n*25.4:n});function T0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function A0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){let n=bo("canvas");return n.style.display="block",n}function Mo(...n){let t="THREE."+n.shift();or?or("log",t,...n):console.log(t,...n)}function np(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=np(n);let t="THREE."+n.shift();if(or)or("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ie(...n){n=np(n);let t="THREE."+n.shift();if(or)or("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ys(...n){let t=n.join(" ");t in Hf||(Hf[t]=!0,ne(...n))}function ip(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Ci(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function ru(n,t){return(n%t+t)%t}function C0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function P0(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function I0(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function R0(n,t=1){return t-Math.abs(ru(n,t*2)-t)}function L0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function N0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function D0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function O0(n,t){return n+Math.random()*(t-n)}function F0(n){return n*(.5-Math.random())}function U0(n){n!==void 0&&(Gf=n);let t=Gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function B0(n){return n*nr}function k0(n){return n*ar}function z0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function V0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function H0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function G0(n,t,e,i,s){let o=Math.cos,c=Math.sin,l=o(e/2),a=c(e/2),f=o((t+i)/2),d=c((t+i)/2),g=o((t-i)/2),p=c((t-i)/2),x=o((i-t)/2),_=c((i-t)/2);switch(s){case"XYX":n.set(l*d,a*g,a*p,l*f);break;case"YZY":n.set(a*p,l*d,a*g,l*f);break;case"ZXZ":n.set(a*g,a*p,l*d,l*f);break;case"XZX":n.set(l*d,a*_,a*x,l*f);break;case"YXY":n.set(a*x,l*d,a*_,l*f);break;case"ZYZ":n.set(a*_,a*x,l*d,l*f);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function X0(){let n={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Ie&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ie&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vo]:{primaries:t,whitePoint:i,transfer:_o,toXYZ:Wf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Wf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}function sh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function fh(n,t,e,i,s){for(let o=0,c=n.length-3;o<=c;o+=3){ms.fromArray(n,o);let l=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),a=t.dot(ms),f=e.dot(ms),d=i.dot(ms);if(Math.max(-Math.max(a,f,d),Math.min(a,f,d))>l)return!1}return!0}function Ea(n,t,e,i,s,o){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(fo.x=o*Ks.x-s*Ks.y,fo.y=s*Ks.x+o*Ks.y):fo.copy(Ks),n.copy(t),n.x+=fo.x,n.y+=fo.y,n.applyMatrix4(op)}function og(n,t,e,i,s,o,c,l){let a;if(t.side===Tn?a=i.intersectTriangle(c,o,s,!0,l):a=i.intersectTriangle(s,o,c,t.side===ji,l),a===null)return null;Na.copy(l),Na.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Na);return f<e.near||f>e.far?null:{distance:f,point:Na.clone(),object:n}}function Da(n,t,e,i,s,o,c,l,a,f){n.getVertexPosition(l,Pa),n.getVertexPosition(a,Ia),n.getVertexPosition(f,Ra);let d=og(n,t,e,i,Pa,Ia,Ra,rd);if(d){let g=new K;di.getBarycoord(rd,Pa,Ia,Ra,g),s&&(d.uv=di.getInterpolatedAttribute(s,l,a,f,g,new jt)),o&&(d.uv1=di.getInterpolatedAttribute(o,l,a,f,g,new jt)),c&&(d.normal=di.getInterpolatedAttribute(c,l,a,f,g,new K),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:a,c:f,normal:new K,materialIndex:0};di.getNormal(Pa,Ia,Ra,p.normal),d.face=p,d.barycoord=g}return d}function Ua(n,t,e,i,s,o,c){let l=n.geometry.attributes.position;if(cl.fromBufferAttribute(l,s),hl.fromBufferAttribute(l,o),e.distanceSqToSegment(cl,hl,vh,ad)>i)return;vh.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(vh);if(!(f<t.near||f>t.far))return{distance:f,point:ad.clone().applyMatrix4(n.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:n}}function lg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=ap(n,0,s,e,!0),c=[];if(!o||o.next===o.prev)return c;let l,a,f;if(i&&(o=dg(n,t,o,e)),n.length>80*e){l=n[0],a=n[1];let d=l,g=a;for(let p=e;p<s;p+=e){let x=n[p],_=n[p+1];x<l&&(l=x),_<a&&(a=_),x>d&&(d=x),_>g&&(g=_)}f=Math.max(d-l,g-a),f=f!==0?32767/f:0}return Lo(o,c,e,l,a,f,0),c}function ap(n,t,e,i,s){let o;if(s===wg(n,t,e,i)>0)for(let c=t;c<e;c+=i)o=hd(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=hd(c/i|0,n[c],n[c+1],o);return o&&pr(o,o.next)&&(Do(o),o=o.next),o}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pr(e,e.next)||qe(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Lo(n,t,e,i,s,o,c){if(!n)return;!c&&o&&yg(n,i,s,o);let l=n;for(;n.prev!==n.next;){let a=n.prev,f=n.next;if(o?hg(n,i,s,o):cg(n)){t.push(a.i,n.i,f.i),Do(n),n=f.next,l=f.next;continue}if(n=f,n===l){c?c===1?(n=ug(Ss(n),t),Lo(n,t,e,i,s,o,2)):c===2&&fg(n,t,e,i,s,o):Lo(Ss(n),t,e,i,s,o,1);break}}}function cg(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,o=e.x,c=i.x,l=t.y,a=e.y,f=i.y,d=Math.min(s,o,c),g=Math.min(l,a,f),p=Math.max(s,o,c),x=Math.max(l,a,f),_=i.next;for(;_!==t;){if(_.x>=d&&_.x<=p&&_.y>=g&&_.y<=x&&go(s,l,o,a,c,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function hg(n,t,e,i){let s=n.prev,o=n,c=n.next;if(qe(s,o,c)>=0)return!1;let l=s.x,a=o.x,f=c.x,d=s.y,g=o.y,p=c.y,x=Math.min(l,a,f),_=Math.min(d,g,p),b=Math.max(l,a,f),y=Math.max(d,g,p),v=Ch(x,_,t,e,i),A=Ch(b,y,t,e,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=v&&S&&S.z<=A;){if(E.x>=x&&E.x<=b&&E.y>=_&&E.y<=y&&E!==s&&E!==c&&go(l,d,a,g,f,p,E.x,E.y)&&qe(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=x&&S.x<=b&&S.y>=_&&S.y<=y&&S!==s&&S!==c&&go(l,d,a,g,f,p,S.x,S.y)&&qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=v;){if(E.x>=x&&E.x<=b&&E.y>=_&&E.y<=y&&E!==s&&E!==c&&go(l,d,a,g,f,p,E.x,E.y)&&qe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=A;){if(S.x>=x&&S.x<=b&&S.y>=_&&S.y<=y&&S!==s&&S!==c&&go(l,d,a,g,f,p,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ug(n,t){let e=n;do{let i=e.prev,s=e.next.next;!pr(i,s)&&cp(i,e,e.next,s)&&No(i,s)&&No(s,i)&&(t.push(i.i,e.i,s.i),Do(e),Do(e.next),e=n=s),e=e.next}while(e!==n);return Ss(e)}function fg(n,t,e,i,s,o){let c=n;do{let l=c.next.next;for(;l!==c.prev;){if(c.i!==l.i&&bg(c,l)){let a=hp(c,l);c=Ss(c,c.next),a=Ss(a,a.next),Lo(c,t,e,i,s,o,0),Lo(a,t,e,i,s,o,0);return}l=l.next}c=c.next}while(c!==n)}function dg(n,t,e,i){let s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o]*i,a=o<c-1?t[o+1]*i:n.length,f=ap(n,l,a,i,!1);f===f.next&&(f.steiner=!0),s.push(_g(f))}s.sort(pg);for(let o=0;o<s.length;o++)e=mg(s[o],e);return e}function pg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function mg(n,t){let e=gg(n,t);if(!e)return t;let i=hp(e,n);return Ss(i,i.next),Ss(e,e.next)}function gg(n,t){let e=t,i=n.x,s=n.y,o=-1/0,c;if(pr(n,e))return e;do{if(pr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,c=e.x<e.next.x?e:e.next,g===i))return c}e=e.next}while(e!==t);if(!c)return null;let l=c,a=c.x,f=c.y,d=1/0;e=c;do{if(i>=e.x&&e.x>=a&&i!==e.x&&lp(s<f?i:o,s,a,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);No(e,n)&&(g<d||g===d&&(e.x>c.x||e.x===c.x&&xg(c,e)))&&(c=e,d=g)}e=e.next}while(e!==l);return c}function xg(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function yg(n,t,e,i){let s=n;do s.z===0&&(s.z=Ch(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let c=i,l=0;for(let f=0;f<e&&(l++,c=c.nextZ,!!c);f++);let a=e;for(;l>0||a>0&&c;)l!==0&&(a===0||!c||i.z<=c.z)?(s=i,i=i.nextZ,l--):(s=c,c=c.nextZ,a--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=c}o.nextZ=null,e*=2}while(t>1);return n}function Ch(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _g(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lp(n,t,e,i,s,o,c,l){return(s-c)*(t-l)>=(n-c)*(o-l)&&(n-c)*(i-l)>=(e-c)*(t-l)&&(e-c)*(o-l)>=(s-c)*(i-l)}function go(n,t,e,i,s,o,c,l){return!(n===c&&t===l)&&lp(n,t,e,i,s,o,c,l)}function bg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Mg(n,t)&&(No(n,t)&&No(t,n)&&Sg(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||pr(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pr(n,t){return n.x===t.x&&n.y===t.y}function cp(n,t,e,i){let s=Ha(qe(n,t,e)),o=Ha(qe(n,t,i)),c=Ha(qe(e,i,n)),l=Ha(qe(e,i,t));return!!(s!==o&&c!==l||s===0&&Va(n,e,t)||o===0&&Va(n,i,t)||c===0&&Va(e,n,i)||l===0&&Va(e,t,i))}function Va(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ha(n){return n>0?1:n<0?-1:0}function Mg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function No(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function Sg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function hp(n,t){let e=Ph(n.i,n.x,n.y),i=Ph(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function hd(n,t,e,i){let s=Ph(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ph(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wg(n,t,e,i){let s=0;for(let o=t,c=e-i;o<e;o+=i)s+=(n[c]-n[o])*(n[o+1]+n[c+1]),c=o;return s}function ud(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function fd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(dd(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let o=[];for(let c=0,l=s.length;c<l;c++)o[c]=s[c].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Eg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function au(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}function Qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function bh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function fp(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function Cg(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Pg(n,t,e,i,s){let o=(n-t)/(s-t);for(let c=0;c<8;c++){let l=fp(o,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Cg(o,t,e,i,s);if(Math.abs(a)<1e-10)break;o=Math.max(0,Math.min(1,o-l/a))}return o}function pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function _d(n,t){return n.distance-t.distance}function Nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let c=0,l=o.length;c<l;c++)Nh(o[c],t,e,!0)}}function hu(n,t,e,i){let s=Bg(i);switch(e){case tu:return n*t;case nu:return n*t/s.components*s.byteLength;case Dl:return n*t/s.components*s.byteLength;case es:return n*t*2/s.components*s.byteLength;case Ol:return n*t*2/s.components*s.byteLength;case eu:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:case zl:return Math.max(n,16)*Math.max(t,8)/4;case Ul:case kl:return Math.max(n,8)*Math.max(t,8)/2;case Vl:case Hl:case Xl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Qo:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ta:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(n){switch(n){case Pn:case Jh:return{byteLength:1,components:1};case _r:case jh:case oi:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case si:case Rl:case ri:return{byteLength:4,components:1};case Kh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Zi,Ji,Md,Oh,Sd,Yo,wd,yr,ji,Tn,yn,xi,vr,Fh,Uh,Bh,Ed,ws,Td,Ad,Cd,Pd,Id,Rd,Ld,Nd,kh,zh,Dd,Od,Fd,Ud,Bd,kd,zd,Vd,Hd,qa,Za,Ja,sr,ja,Ka,Qa,tl,Vh,Gd,Xd,ii,Hh,Gh,Xh,Wh,Yh,$h,qh,Zh,Ki,Es,Cl,Pl,$o,el,pi,nl,cn,Wd,qo,dn,Il,Qi,Pn,Jh,jh,_r,Rl,si,ri,oi,Ll,Nl,br,Kh,Qh,tu,eu,Yn,mi,ts,nu,Dl,es,Ol,Fl,Zo,Jo,jo,Ko,Ul,Bl,kl,zl,Vl,Hl,Gl,Xl,Wl,Qo,Yl,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,ta,fc,yo,il,Ya,wh,Eh,Th,Ah,Yd,dc,$d,Ri,Sn,vo,_o,Ie,$a,qd,Zd,Jd,jd,pc,Kd,Qd,mc,tp,iu,Ts,su,Qn,rr,Hf,or,sp,ti,mn,Gf,nr,ar,ou,jt,On,K,Qc,Xf,ue,th,Wf,Yf,Me,ks,sl,W0,lr,Y0,nh,wn,We,rl,Cn,So,ol,Le,zs,Zn,$0,q0,Fi,ga,Ln,$f,qf,Ii,cr,Z0,Zf,Vs,Si,xa,ao,J0,j0,Jf,jf,Kf,Qf,K0,Hs,ih,nn,Wn,Q0,hr,rp,Ui,ya,oe,gn,wo,Jn,wi,rh,Ei,Gs,Xs,td,oh,ah,lh,ch,hh,uh,di,Vi,Ti,jn,va,Ws,Ys,$s,Bi,ki,ps,lo,_a,ba,ms,en,Ma,tg,ke,Eo,To,ze,eg,co,dh,vs,ng,Xn,ph,qs,Nn,ho,ln,Ge,al,Mn,Ao,mh,ig,sg,Dn,rg,gi,ur,Zs,uo,Js,js,Ks,fo,op,Sa,po,wa,ed,gh,nd,Co,Ai,xh,Ta,Aa,Hi,Fn,id,gs,Ca,sd,Pa,Ia,Ra,yh,La,rd,Na,Ee,ll,xs,ag,Oa,fr,ei,cl,hl,od,mo,Fa,vh,ad,_s,ld,cd,bs,Po,Io,Gi,ul,Ro,Xi,ni,Ms,Ba,ka,_h,za,dr,Ih,Oo,Fo,Uo,Wi,up,Tg,Ag,Un,fl,En,dl,pl,Bo,Yi,ml,gl,xl,yl,Bn,$i,vl,_l,bl,ko,qi,Ml,Sl,dp,wl,zo,Vo,Mh,md,gd,El,Ga,Xa,fi,Ho,zi,xd,yd,xn,mr,Rh,gr,tr,er,Tl,Al,lu,Ig,cu,Rg,Lg,Ng,Dg,Og,Fg,Ug,Lh,He,YS,vd,Go,xr,Dh,bd,Wa,Sh,Xo,Wo,uu=ce(()=>{Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,Oh=1,Sd=2,Yo=1,wd=2,yr=3,ji=0,Tn=1,yn=2,xi=0,vr=1,Fh=2,Uh=3,Bh=4,Ed=5,ws=100,Td=101,Ad=102,Cd=103,Pd=104,Id=200,Rd=201,Ld=202,Nd=203,kh=204,zh=205,Dd=206,Od=207,Fd=208,Ud=209,Bd=210,kd=211,zd=212,Vd=213,Hd=214,qa=0,Za=1,Ja=2,sr=3,ja=4,Ka=5,Qa=6,tl=7,Vh=0,Gd=1,Xd=2,ii=0,Hh=1,Gh=2,Xh=3,Wh=4,Yh=5,$h=6,qh=7,Zh=300,Ki=301,Es=302,Cl=303,Pl=304,$o=306,el=1e3,pi=1001,nl=1002,cn=1003,Wd=1004,qo=1005,dn=1006,Il=1007,Qi=1008,Pn=1009,Jh=1010,jh=1011,_r=1012,Rl=1013,si=1014,ri=1015,oi=1016,Ll=1017,Nl=1018,br=1020,Kh=35902,Qh=35899,tu=1021,eu=1022,Yn=1023,mi=1026,ts=1027,nu=1028,Dl=1029,es=1030,Ol=1031,Fl=1033,Zo=33776,Jo=33777,jo=33778,Ko=33779,Ul=35840,Bl=35841,kl=35842,zl=35843,Vl=36196,Hl=37492,Gl=37496,Xl=37488,Wl=37489,Qo=37490,Yl=37491,$l=37808,ql=37809,Zl=37810,Jl=37811,jl=37812,Kl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,ta=36285,fc=36286,yo=2300,il=2301,Ya=2302,wh=2303,Eh=2400,Th=2401,Ah=2402,Yd=3200,dc=0,$d=1,Ri="",Sn="srgb",vo="srgb-linear",_o="linear",Ie="srgb",$a=7680,qd=519,Zd=512,Jd=513,jd=514,pc=515,Kd=516,Qd=517,mc=518,tp=519,iu=35044,Ts=35048,su="300 es",Qn=2e3,rr=2001;Hf={},or=null;sp={[qa]:Za,[Ja]:Qa,[ja]:tl,[sr]:Ka,[Za]:qa,[Qa]:Ja,[tl]:ja,[Ka]:sr},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,nr=Math.PI/180,ar=180/Math.PI;ou={DEG2RAD:nr,RAD2DEG:ar,generateUUID:Ci,clamp:ve,euclideanModulo:ru,mapLinear:C0,inverseLerp:P0,lerp:xo,damp:I0,pingpong:R0,smoothstep:L0,smootherstep:N0,randInt:D0,randFloat:O0,randFloatSpread:F0,seededRandom:U0,degToRad:B0,radToDeg:k0,isPowerOfTwo:z0,ceilPowerOfTwo:V0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:G0,normalize:Re,denormalize:Kn},jt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*i-c*s+t.x,this.y=o*s+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,c,l){let a=i[s+0],f=i[s+1],d=i[s+2],g=i[s+3],p=o[c+0],x=o[c+1],_=o[c+2],b=o[c+3];if(g!==b||a!==p||f!==x||d!==_){let y=a*p+f*x+d*_+g*b;y<0&&(p=-p,x=-x,_=-_,b=-b,y=-y);let v=1-l;if(y<.9995){let A=Math.acos(y),E=Math.sin(A);v=Math.sin(v*A)/E,l=Math.sin(l*A)/E,a=a*v+p*l,f=f*v+x*l,d=d*v+_*l,g=g*v+b*l}else{a=a*v+p*l,f=f*v+x*l,d=d*v+_*l,g=g*v+b*l;let A=1/Math.sqrt(a*a+f*f+d*d+g*g);a*=A,f*=A,d*=A,g*=A}}t[e]=a,t[e+1]=f,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,c){let l=i[s],a=i[s+1],f=i[s+2],d=i[s+3],g=o[c],p=o[c+1],x=o[c+2],_=o[c+3];return t[e]=l*_+d*g+a*x-f*p,t[e+1]=a*_+d*p+f*g-l*x,t[e+2]=f*_+d*x+l*p-a*g,t[e+3]=d*_-l*g-a*p-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,c=t._order,l=Math.cos,a=Math.sin,f=l(i/2),d=l(s/2),g=l(o/2),p=a(i/2),x=a(s/2),_=a(o/2);switch(c){case"XYZ":this._x=p*d*g+f*x*_,this._y=f*x*g-p*d*_,this._z=f*d*_+p*x*g,this._w=f*d*g-p*x*_;break;case"YXZ":this._x=p*d*g+f*x*_,this._y=f*x*g-p*d*_,this._z=f*d*_-p*x*g,this._w=f*d*g+p*x*_;break;case"ZXY":this._x=p*d*g-f*x*_,this._y=f*x*g+p*d*_,this._z=f*d*_+p*x*g,this._w=f*d*g-p*x*_;break;case"ZYX":this._x=p*d*g-f*x*_,this._y=f*x*g+p*d*_,this._z=f*d*_-p*x*g,this._w=f*d*g+p*x*_;break;case"YZX":this._x=p*d*g+f*x*_,this._y=f*x*g+p*d*_,this._z=f*d*_-p*x*g,this._w=f*d*g-p*x*_;break;case"XZY":this._x=p*d*g-f*x*_,this._y=f*x*g-p*d*_,this._z=f*d*_+p*x*g,this._w=f*d*g+p*x*_;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],c=e[1],l=e[5],a=e[9],f=e[2],d=e[6],g=e[10],p=i+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-a)*x,this._y=(o-f)*x,this._z=(c-s)*x}else if(i>l&&i>g){let x=2*Math.sqrt(1+i-l-g);this._w=(d-a)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(o+f)/x}else if(l>g){let x=2*Math.sqrt(1+l-i-g);this._w=(o-f)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(a+d)/x}else{let x=2*Math.sqrt(1+g-i-l);this._w=(c-s)/x,this._x=(o+f)/x,this._y=(a+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=e._x,a=e._y,f=e._z,d=e._w;return this._x=i*d+c*l+s*f-o*a,this._y=s*d+c*a+o*l-i*f,this._z=o*d+c*f+i*a-s*l,this._w=c*d-i*l-s*a-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,o=-o,c=-c,l=-l);let a=1-e;if(l<.9995){let f=Math.acos(l),d=Math.sin(f);a=Math.sin(a*f)/d,e=Math.sin(e*f)/d,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,c=t.y,l=t.z,a=t.w,f=2*(c*s-l*i),d=2*(l*e-o*s),g=2*(o*i-c*e);return this.x=e+a*f+c*g-l*d,this.y=i+a*d+l*f-o*g,this.z=s+a*g+o*d-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,c=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*c-i*a,this.z=i*l-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new K,Xf=new On,ue=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,o,c,l,a,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f)}set(t,e,i,s,o,c,l,a,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=a,d[6]=i,d[7]=c,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[3],a=i[6],f=i[1],d=i[4],g=i[7],p=i[2],x=i[5],_=i[8],b=s[0],y=s[3],v=s[6],A=s[1],E=s[4],S=s[7],I=s[2],T=s[5],C=s[8];return o[0]=c*b+l*A+a*I,o[3]=c*y+l*E+a*T,o[6]=c*v+l*S+a*C,o[1]=f*b+d*A+g*I,o[4]=f*y+d*E+g*T,o[7]=f*v+d*S+g*C,o[2]=p*b+x*A+_*I,o[5]=p*y+x*E+_*T,o[8]=p*v+x*S+_*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8];return e*c*d-e*l*f-i*o*d+i*l*a+s*o*f-s*c*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=d*c-l*f,p=l*a-d*o,x=f*o-c*a,_=e*g+i*p+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=g*b,t[1]=(s*f-d*i)*b,t[2]=(l*i-s*c)*b,t[3]=p*b,t[4]=(d*e-s*a)*b,t[5]=(s*o-l*e)*b,t[6]=x*b,t[7]=(i*a-f*e)*b,t[8]=(c*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,c,l){let a=Math.cos(o),f=Math.sin(o);return this.set(i*a,i*f,-i*(a*c+f*l)+c+t,-s*f,s*a,-s*(-f*c+a*l)+l+e,0,0,1),this}scale(t,e){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(t,e)),this}rotate(t){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-t)),this}translate(t,e){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new ue,Wf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me=X0();sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=bo("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Pi(o[c]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W0=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,l=s.length;c<l;c++)s[c].isDataTexture?o.push(eh(s[c].image)):o.push(eh(s[c]))}else o=eh(s);i.url=o}return e||(t.images[this.uuid]=i),i}};Y0=0,nh=new K,wn=class n extends ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,o=dn,c=Qi,l=Yn,a=Pn,f=n.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ci(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=a,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case el:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case el:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Zh;wn.DEFAULT_ANISOTROPY=1;We=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*i+c[11]*s+c[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,a=t.elements,f=a[0],d=a[4],g=a[8],p=a[1],x=a[5],_=a[9],b=a[2],y=a[6],v=a[10];if(Math.abs(d-p)<.01&&Math.abs(g-b)<.01&&Math.abs(_-y)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+b)<.1&&Math.abs(_+y)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(f+1)/2,S=(x+1)/2,I=(v+1)/2,T=(d+p)/4,C=(g+b)/4,w=(_+y)/4;return E>S&&E>I?E<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(E),s=T/i,o=C/i):S>I?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=T/s,o=w/s):I<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),i=C/o,s=w/o),this.set(i,s,o,e),this}let A=Math.sqrt((y-_)*(y-_)+(g-b)*(g-b)+(p-d)*(p-d));return Math.abs(A)<.001&&(A=1),this.x=(y-_)/A,this.y=(g-b)/A,this.z=(p-d)/A,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},o=new wn(s),c=i.count;for(let l=0;l<c;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},So=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ol=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Le=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,o,c,l,a,f,d,g,p,x,_,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f,d,g,p,x,_,b,y)}set(t,e,i,s,o,c,l,a,f,d,g,p,x,_,b,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=o,v[5]=c,v[9]=l,v[13]=a,v[2]=f,v[6]=d,v[10]=g,v[14]=p,v[3]=x,v[7]=_,v[11]=b,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),o=1/zs.setFromMatrixColumn(t,1).length(),c=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,c=Math.cos(i),l=Math.sin(i),a=Math.cos(s),f=Math.sin(s),d=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let p=c*d,x=c*g,_=l*d,b=l*g;e[0]=a*d,e[4]=-a*g,e[8]=f,e[1]=x+_*f,e[5]=p-b*f,e[9]=-l*a,e[2]=b-p*f,e[6]=_+x*f,e[10]=c*a}else if(t.order==="YXZ"){let p=a*d,x=a*g,_=f*d,b=f*g;e[0]=p+b*l,e[4]=_*l-x,e[8]=c*f,e[1]=c*g,e[5]=c*d,e[9]=-l,e[2]=x*l-_,e[6]=b+p*l,e[10]=c*a}else if(t.order==="ZXY"){let p=a*d,x=a*g,_=f*d,b=f*g;e[0]=p-b*l,e[4]=-c*g,e[8]=_+x*l,e[1]=x+_*l,e[5]=c*d,e[9]=b-p*l,e[2]=-c*f,e[6]=l,e[10]=c*a}else if(t.order==="ZYX"){let p=c*d,x=c*g,_=l*d,b=l*g;e[0]=a*d,e[4]=_*f-x,e[8]=p*f+b,e[1]=a*g,e[5]=b*f+p,e[9]=x*f-_,e[2]=-f,e[6]=l*a,e[10]=c*a}else if(t.order==="YZX"){let p=c*a,x=c*f,_=l*a,b=l*f;e[0]=a*d,e[4]=b-p*g,e[8]=_*g+x,e[1]=g,e[5]=c*d,e[9]=-l*d,e[2]=-f*d,e[6]=x*g+_,e[10]=p-b*g}else if(t.order==="XZY"){let p=c*a,x=c*f,_=l*a,b=l*f;e[0]=a*d,e[4]=-g,e[8]=f*d,e[1]=p*g+b,e[5]=c*d,e[9]=x*g-_,e[2]=_*g-x,e[6]=l*d,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($0,t,q0)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(i,Ln),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(i,Ln)),Fi.normalize(),ga.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=ga.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=ga.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=ga.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[4],a=i[8],f=i[12],d=i[1],g=i[5],p=i[9],x=i[13],_=i[2],b=i[6],y=i[10],v=i[14],A=i[3],E=i[7],S=i[11],I=i[15],T=s[0],C=s[4],w=s[8],N=s[12],F=s[1],U=s[5],G=s[9],H=s[13],B=s[2],q=s[6],j=s[10],st=s[14],k=s[3],J=s[7],W=s[11],ot=s[15];return o[0]=c*T+l*F+a*B+f*k,o[4]=c*C+l*U+a*q+f*J,o[8]=c*w+l*G+a*j+f*W,o[12]=c*N+l*H+a*st+f*ot,o[1]=d*T+g*F+p*B+x*k,o[5]=d*C+g*U+p*q+x*J,o[9]=d*w+g*G+p*j+x*W,o[13]=d*N+g*H+p*st+x*ot,o[2]=_*T+b*F+y*B+v*k,o[6]=_*C+b*U+y*q+v*J,o[10]=_*w+b*G+y*j+v*W,o[14]=_*N+b*H+y*st+v*ot,o[3]=A*T+E*F+S*B+I*k,o[7]=A*C+E*U+S*q+I*J,o[11]=A*w+E*G+S*j+I*W,o[15]=A*N+E*H+S*st+I*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],c=t[1],l=t[5],a=t[9],f=t[13],d=t[2],g=t[6],p=t[10],x=t[14],_=t[3],b=t[7],y=t[11],v=t[15],A=a*x-f*p,E=l*x-f*g,S=l*p-a*g,I=c*x-f*d,T=c*p-a*d,C=c*g-l*d;return e*(b*A-y*E+v*S)-i*(_*A-y*I+v*T)+s*(_*E-b*I+v*C)-o*(_*S-b*T+y*C)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],a=t[2],f=t[6],d=t[10];return e*(c*d-l*f)-i*(o*d-l*a)+s*(o*f-c*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=t[9],p=t[10],x=t[11],_=t[12],b=t[13],y=t[14],v=t[15],A=e*l-i*c,E=e*a-s*c,S=e*f-o*c,I=i*a-s*l,T=i*f-o*l,C=s*f-o*a,w=d*b-g*_,N=d*y-p*_,F=d*v-x*_,U=g*y-p*b,G=g*v-x*b,H=p*v-x*y,B=A*H-E*G+S*U+I*F-T*N+C*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/B;return t[0]=(l*H-a*G+f*U)*q,t[1]=(s*G-i*H-o*U)*q,t[2]=(b*C-y*T+v*I)*q,t[3]=(p*T-g*C-x*I)*q,t[4]=(a*F-c*H-f*N)*q,t[5]=(e*H-s*F+o*N)*q,t[6]=(y*S-_*C-v*E)*q,t[7]=(d*C-p*S+x*E)*q,t[8]=(c*G-l*F+f*w)*q,t[9]=(i*F-e*G-o*w)*q,t[10]=(_*T-b*S+v*A)*q,t[11]=(g*S-d*T-x*A)*q,t[12]=(l*N-c*U-a*w)*q,t[13]=(e*U-i*N+s*w)*q,t[14]=(b*E-_*I-y*A)*q,t[15]=(d*I-g*E+p*A)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,c=t.x,l=t.y,a=t.z,f=o*c,d=o*l;return this.set(f*c+i,f*l-s*a,f*a+s*l,0,f*l+s*a,d*l+i,d*a-s*c,0,f*a-s*l,d*a+s*c,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,c){return this.set(1,i,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,c=e._y,l=e._z,a=e._w,f=o+o,d=c+c,g=l+l,p=o*f,x=o*d,_=o*g,b=c*d,y=c*g,v=l*g,A=a*f,E=a*d,S=a*g,I=i.x,T=i.y,C=i.z;return s[0]=(1-(b+v))*I,s[1]=(x+S)*I,s[2]=(_-E)*I,s[3]=0,s[4]=(x-S)*T,s[5]=(1-(p+v))*T,s[6]=(y+A)*T,s[7]=0,s[8]=(_+E)*C,s[9]=(y-A)*C,s[10]=(1-(p+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let c=zs.set(s[0],s[1],s[2]).length(),l=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();o<0&&(c=-c),Zn.copy(this);let f=1/c,d=1/l,g=1/a;return Zn.elements[0]*=f,Zn.elements[1]*=f,Zn.elements[2]*=f,Zn.elements[4]*=d,Zn.elements[5]*=d,Zn.elements[6]*=d,Zn.elements[8]*=g,Zn.elements[9]*=g,Zn.elements[10]*=g,e.setFromRotationMatrix(Zn),i.x=c,i.y=l,i.z=a,this}makePerspective(t,e,i,s,o,c,l=Qn,a=!1){let f=this.elements,d=2*o/(e-t),g=2*o/(i-s),p=(e+t)/(e-t),x=(i+s)/(i-s),_,b;if(a)_=o/(c-o),b=c*o/(c-o);else if(l===Qn)_=-(c+o)/(c-o),b=-2*c*o/(c-o);else if(l===rr)_=-c/(c-o),b=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=_,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,c,l=Qn,a=!1){let f=this.elements,d=2/(e-t),g=2/(i-s),p=-(e+t)/(e-t),x=-(i+s)/(i-s),_,b;if(a)_=1/(c-o),b=c/(c-o);else if(l===Qn)_=-2/(c-o),b=-(c+o)/(c-o);else if(l===rr)_=-1/(c-o),b=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=_,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new K,Zn=new Le,$0=new K(0,0,0),q0=new K(1,1,1),Fi=new K,ga=new K,Ln=new K,$f=new Le,qf=new On,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],c=s[4],l=s[8],a=s[1],f=s[5],d=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Z0=0,Zf=new K,Vs=new On,Si=new Le,xa=new K,ao=new K,J0=new K,j0=new On,Jf=new K(1,0,0),jf=new K(0,1,0),Kf=new K(0,0,1),Qf={type:"added"},K0={type:"removed"},Hs={type:"childadded",child:null},ih={type:"childremoved",child:null},nn=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Ii,i=new On,s=new K(1,1,1);function o(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ue}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xa.copy(t):xa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ao,xa,this.up):Si.lookAt(xa,ao,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Si),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,J0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let c=0,l=o.length;c<l;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let f=0,d=a.length;f<d;f++){let g=a[f];o(t.shapes,g)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,f=this.material.length;a<f;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){let l=c(t.geometries),a=c(t.materials),f=c(t.textures),d=c(t.images),g=c(t.shapes),p=c(t.skeletons),x=c(t.animations),_=c(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function c(l){let a=[];for(let f in l){let d=l[f];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new K(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Wn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,c=null,l=this._targetRay,a=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,i),v=this._getHandJoint(f,b);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let d=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],p=d.position.distanceTo(g.position),x=.02,_=.005;f.inputState.pinching&&p>x+_?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=x-_&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ya={h:0,s:0,l:0};oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=ru(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,c=2*i-o;this.r=sh(c,o,t+1/3),this.g=sh(c,o,t),this.b=sh(c,o,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(o){o!==void 0&&parseFloat(o)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],l=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=rp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Me.workingToColorSpace(gn.copy(this),t),Math.round(ve(gn.r*255,0,255))*65536+Math.round(ve(gn.g*255,0,255))*256+Math.round(ve(gn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,o=gn.b,c=Math.max(i,s,o),l=Math.min(i,s,o),a,f,d=(l+c)/2;if(l===c)a=0,f=0;else{let g=c-l;switch(f=d<=.5?g/(c+l):g/(2-c-l),c){case i:a=(s-o)/g+(s<o?6:0);break;case s:a=(o-i)/g+2;break;case o:a=(i-s)/g+4;break}a/=6}return t.h=a,t.s=f,t.l=d,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Sn){Me.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ya);let i=xo(Ui.h,ya.h,e),s=xo(Ui.s,ya.s,e),o=xo(Ui.l,ya.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new oe;oe.NAMES=rp;wo=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new K,wi=new K,rh=new K,Ei=new K,Gs=new K,Xs=new K,td=new K,oh=new K,ah=new K,lh=new K,ch=new We,hh=new We,uh=new We,di=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Jn.subVectors(s,e),wi.subVectors(i,e),rh.subVectors(t,e);let c=Jn.dot(Jn),l=Jn.dot(wi),a=Jn.dot(rh),f=wi.dot(wi),d=wi.dot(rh),g=c*f-l*l;if(g===0)return o.set(0,0,0),null;let p=1/g,x=(f*a-l*d)*p,_=(c*d-l*a)*p;return o.set(1-x-_,_,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,o,c,l,a){return this.getBarycoord(t,e,i,s,Ei)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,Ei.x),a.addScaledVector(c,Ei.y),a.addScaledVector(l,Ei.z),a)}static getInterpolatedAttribute(t,e,i,s,o,c){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(ch,o.x),c.addScaledVector(hh,o.y),c.addScaledVector(uh,o.z),c}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),wi.subVectors(t,e),Jn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,c,l;Gs.subVectors(s,i),Xs.subVectors(o,i),oh.subVectors(t,i);let a=Gs.dot(oh),f=Xs.dot(oh);if(a<=0&&f<=0)return e.copy(i);ah.subVectors(t,s);let d=Gs.dot(ah),g=Xs.dot(ah);if(d>=0&&g<=d)return e.copy(s);let p=a*g-d*f;if(p<=0&&a>=0&&d<=0)return c=a/(a-d),e.copy(i).addScaledVector(Gs,c);lh.subVectors(t,o);let x=Gs.dot(lh),_=Xs.dot(lh);if(_>=0&&x<=_)return e.copy(o);let b=x*f-a*_;if(b<=0&&f>=0&&_<=0)return l=f/(f-_),e.copy(i).addScaledVector(Xs,l);let y=d*_-x*g;if(y<=0&&g-d>=0&&x-_>=0)return td.subVectors(o,s),l=(g-d)/(g-d+(x-_)),e.copy(s).addScaledVector(td,l);let v=1/(y+b+p);return c=b*v,l=p*v,e.copy(i).addScaledVector(Gs,c).addScaledVector(Xs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,l=o.count;c<l;c++)t.isMesh===!0?t.getVertexPosition(c,jn):jn.fromBufferAttribute(o,c),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),_a.subVectors(this.max,lo),Ws.subVectors(t.a,lo),Ys.subVectors(t.b,lo),$s.subVectors(t.c,lo),Bi.subVectors(Ys,Ws),ki.subVectors($s,Ys),ps.subVectors(Ws,$s);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ps.z,ps.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ps.z,0,-ps.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ps.y,ps.x,0];return!fh(e,Ws,Ys,$s,_a)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,Ws,Ys,$s,_a))?!1:(ba.crossVectors(Bi,ki),e=[ba.x,ba.y,ba.z],fh(e,Ws,Ys,$s,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new K,new K,new K,new K,new K,new K,new K,new K],jn=new K,va=new Vi,Ws=new K,Ys=new K,$s=new K,Bi=new K,ki=new K,ps=new K,lo=new K,_a=new K,ba=new K,ms=new K;en=new K,Ma=new jt,tg=0,ke=class extends ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),o=Re(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},Eo=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}},To=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ze=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},eg=new Vi,co=new K,dh=new K,vs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):eg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(dh)),this.expandByPoint(co.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ng=0,Xn=new Le,ph=new nn,qs=new K,Nn=new Vi,ho=new Vi,ln=new K,Ge=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?To:Eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ue().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let c=t[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let o=0,c=e.length;o<c;o++){let l=e[o];ho.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Nn.min,ho.min),Nn.expandByPoint(ln),ln.addVectors(Nn.max,ho.max),Nn.expandByPoint(ln)):(Nn.expandByPoint(ho.min),Nn.expandByPoint(ho.max))}Nn.getCenter(i);let s=0;for(let o=0,c=t.count;o<c;o++)ln.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let o=0,c=e.length;o<c;o++){let l=e[o],a=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)ln.fromBufferAttribute(l,f),a&&(qs.fromBufferAttribute(t,f),ln.add(qs)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));let l=[],a=[];for(let w=0;w<i.count;w++)l[w]=new K,a[w]=new K;let f=new K,d=new K,g=new K,p=new jt,x=new jt,_=new jt,b=new K,y=new K;function v(w,N,F){f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,N),g.fromBufferAttribute(i,F),p.fromBufferAttribute(o,w),x.fromBufferAttribute(o,N),_.fromBufferAttribute(o,F),d.sub(f),g.sub(f),x.sub(p),_.sub(p);let U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(b.copy(d).multiplyScalar(_.y).addScaledVector(g,-x.y).multiplyScalar(U),y.copy(g).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(U),l[w].add(b),l[N].add(b),l[F].add(b),a[w].add(y),a[N].add(y),a[F].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let w=0,N=A.length;w<N;++w){let F=A[w],U=F.start,G=F.count;for(let H=U,B=U+G;H<B;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let E=new K,S=new K,I=new K,T=new K;function C(w){I.fromBufferAttribute(s,w),T.copy(I);let N=l[w];E.copy(N),E.sub(I.multiplyScalar(I.dot(N))).normalize(),S.crossVectors(T,N);let U=S.dot(a[w])<0?-1:1;c.setXYZW(w,E.x,E.y,E.z,U)}for(let w=0,N=A.length;w<N;++w){let F=A[w],U=F.start,G=F.count;for(let H=U,B=U+G;H<B;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new K,o=new K,c=new K,l=new K,a=new K,f=new K,d=new K,g=new K;if(t)for(let p=0,x=t.count;p<x;p+=3){let _=t.getX(p+0),b=t.getX(p+1),y=t.getX(p+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,b),c.fromBufferAttribute(e,y),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),l.fromBufferAttribute(i,_),a.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),l.add(d),a.add(d),f.add(d),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(b,a.x,a.y,a.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(l,a){let f=l.array,d=l.itemSize,g=l.normalized,p=new f.constructor(a.length*d),x=0,_=0;for(let b=0,y=a.length;b<y;b++){l.isInterleavedBufferAttribute?x=a[b]*l.data.stride+l.offset:x=a[b]*d;for(let v=0;v<d;v++)p[_++]=f[x++]}return new ke(p,d,g)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],f=t(a,i);e.setAttribute(l,f)}let o=this.morphAttributes;for(let l in o){let a=[],f=o[l];for(let d=0,g=f.length;d<g;d++){let p=f[d],x=t(p,i);a.push(x)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,a=c.length;l<a;l++){let f=c[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let f in a)a[f]!==void 0&&(t[f]=a[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let f=i[a];t.data.attributes[a]=f.toJSON(t.data)}let s={},o=!1;for(let a in this.morphAttributes){let f=this.morphAttributes[a],d=[];for(let g=0,p=f.length;g<p;g++){let x=f[g];d.push(x.toJSON(t.data))}d.length>0&&(s[a]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],g=o[f];for(let p=0,x=g.length;p<x;p++)d.push(g[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,d=c.length;f<d;f++){let g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Mn=new K,Ao=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),o=Re(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mh=new K,ig=new K,sg=new ue,Dn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mh.subVectors(i,e).cross(ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(s,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sg.getNormalMatrix(t),s=this.coplanarPoint(mh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rg=0,gi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=vr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=zh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let c=[];for(let l in o){let a=o[l];delete a.metadata,c.push(a)}return c}if(e){let o=s(t.textures),c=s(t.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uo=new K,Js=new K,js=new K,Ks=new jt,fo=new jt,op=new Le,Sa=new K,po=new K,wa=new K,ed=new jt,gh=new jt,nd=new jt,Co=class extends nn{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new al(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Ao(i,3,0,!1)),Zs.setAttribute("uv",new Ao(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-js.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let c=this.center;Ea(Sa.set(-.5,-.5,0),js,c,Js,s,o),Ea(po.set(.5,-.5,0),js,c,Js,s,o),Ea(wa.set(.5,.5,0),js,c,Js,s,o),ed.set(0,0),gh.set(1,0),nd.set(1,1);let l=t.ray.intersectTriangle(Sa,po,wa,!1,uo);if(l===null&&(Ea(po.set(-.5,.5,0),js,c,Js,s,o),gh.set(0,1),l=t.ray.intersectTriangle(Sa,wa,po,!1,uo),l===null))return;let a=t.ray.origin.distanceTo(uo);a<t.near||a>t.far||e.push({distance:a,point:uo.clone(),uv:di.getInterpolation(uo,Sa,po,wa,ed,gh,nd,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ai=new K,xh=new K,Ta=new K,Aa=new K,Hi=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xh.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),Aa.copy(this.origin).sub(xh);let o=t.distanceTo(e)*.5,c=-this.direction.dot(Ta),l=Aa.dot(this.direction),a=-Aa.dot(Ta),f=Aa.lengthSq(),d=Math.abs(1-c*c),g,p,x,_;if(d>0)if(g=c*a-l,p=c*l-a,_=o*d,g>=0)if(p>=-_)if(p<=_){let b=1/d;g*=b,p*=b,x=g*(g+c*p+2*l)+p*(c*g+p+2*a)+f}else p=o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p=-o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p<=-_?(g=Math.max(0,-(-c*o+l)),p=g>0?-o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f):p<=_?(g=0,p=Math.min(Math.max(-o,-a),o),x=p*(p+2*a)+f):(g=Math.max(0,-(c*o+l)),p=g>0?o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f);else p=c>0?-o:o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(xh).addScaledVector(Ta,p),x}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,o=t.radius*t.radius;if(s>o)return null;let c=Math.sqrt(o-s),l=i-c,a=i+c;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,c,l,a,f=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(o=(t.min.y-p.y)*d,c=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,c=(t.min.y-p.y)*d),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),g>=0?(l=(t.min.z-p.z)*g,a=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,a=(t.min.z-p.z)*g),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,o){let c=this.origin,l=this.direction,a=l.x,f=l.y,d=l.z,g=t.x-c.x,p=t.y-c.y,x=t.z-c.z,_=e.x-c.x,b=e.y-c.y,y=e.z-c.z,v=i.x-c.x,A=i.y-c.y,E=i.z-c.z,S=Math.abs(a),I=Math.abs(f),T=Math.abs(d),C,w,N,F,U,G,H,B,q,j,st,k;if(S>=I&&S>=T?(N=a,G=g,q=_,k=v,a>=0?(C=f,w=d,F=p,U=x,H=b,B=y,j=A,st=E):(C=d,w=f,F=x,U=p,H=y,B=b,j=E,st=A)):I>=T?(N=f,G=p,q=b,k=A,f>=0?(C=d,w=a,F=x,U=g,H=y,B=_,j=E,st=v):(C=a,w=d,F=g,U=x,H=_,B=y,j=v,st=E)):(N=d,G=x,q=y,k=E,d>=0?(C=a,w=f,F=g,U=p,H=_,B=b,j=v,st=A):(C=f,w=a,F=p,U=g,H=b,B=_,j=A,st=v)),N===0)return null;let J=C/N,W=w/N,ot=1/N,_t=F-J*G,bt=U-W*G,kt=H-J*q,Nt=B-W*q,Xt=j-J*k,dt=st-W*k,pt=Xt*Nt-dt*kt,Pt=_t*dt-bt*Xt,ee=kt*bt-Nt*_t;if(s){if(pt<0||Pt<0||ee<0)return null}else if((pt<0||Pt<0||ee<0)&&(pt>0||Pt>0||ee>0))return null;let Ut=pt+Pt+ee;if(Ut===0)return null;let te=ot*(pt*G+Pt*q+ee*k);return(Ut>0?te<0:te>0)?null:this.at(te/Ut,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new Le,gs=new Hi,Ca=new vs,sd=new K,Pa=new K,Ia=new K,Ra=new K,yh=new K,La=new K,rd=new K,Na=new K,Ee=class extends nn{constructor(t=new Ge,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){La.set(0,0,0);for(let a=0,f=o.length;a<f;a++){let d=l[a],g=o[a];d!==0&&(yh.fromBufferAttribute(g,t),c?La.addScaledVector(yh,d):La.addScaledVector(yh.sub(e),d))}e.add(La)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(o),gs.copy(t.ray).recast(t.near),!(Ca.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ca,sd)===null||gs.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(o).invert(),gs.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,o=this.geometry,c=this.material,l=o.index,a=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,g=o.attributes.normal,p=o.groups,x=o.drawRange;if(l!==null)if(Array.isArray(c))for(let _=0,b=p.length;_<b;_++){let y=p[_],v=c[y.materialIndex],A=Math.max(y.start,x.start),E=Math.min(l.count,Math.min(y.start+y.count,x.start+x.count));for(let S=A,I=E;S<I;S+=3){let T=l.getX(S),C=l.getX(S+1),w=l.getX(S+2);s=Da(this,v,t,i,f,d,g,T,C,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),b=Math.min(l.count,x.start+x.count);for(let y=_,v=b;y<v;y+=3){let A=l.getX(y),E=l.getX(y+1),S=l.getX(y+2);s=Da(this,c,t,i,f,d,g,A,E,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(c))for(let _=0,b=p.length;_<b;_++){let y=p[_],v=c[y.materialIndex],A=Math.max(y.start,x.start),E=Math.min(a.count,Math.min(y.start+y.count,x.start+x.count));for(let S=A,I=E;S<I;S+=3){let T=S,C=S+1,w=S+2;s=Da(this,v,t,i,f,d,g,T,C,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),b=Math.min(a.count,x.start+x.count);for(let y=_,v=b;y<v;y+=3){let A=y,E=y+1,S=y+2;s=Da(this,c,t,i,f,d,g,A,E,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};ll=class extends wn{constructor(t=null,e=1,i=1,s,o,c,l,a,f=cn,d=cn,g,p){super(null,c,l,a,f,d,s,o,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=new vs,ag=new jt(.5,.5),Oa=new K,fr=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,o=new Dn,c=new Dn){this.planes=[t,e,i,s,o,c]}set(t,e,i,s,o,c){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(c),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){let s=this.planes,o=t.elements,c=o[0],l=o[1],a=o[2],f=o[3],d=o[4],g=o[5],p=o[6],x=o[7],_=o[8],b=o[9],y=o[10],v=o[11],A=o[12],E=o[13],S=o[14],I=o[15];if(s[0].setComponents(f-c,x-d,v-_,I-A).normalize(),s[1].setComponents(f+c,x+d,v+_,I+A).normalize(),s[2].setComponents(f+l,x+g,v+b,I+E).normalize(),s[3].setComponents(f-l,x-g,v-b,I-E).normalize(),i)s[4].setComponents(a,p,y,S).normalize(),s[5].setComponents(f-a,x-p,v-y,I-S).normalize();else if(s[4].setComponents(f-a,x-p,v-y,I-S).normalize(),e===Qn)s[5].setComponents(f+a,x+p,v+y,I+S).normalize();else if(e===rr)s[5].setComponents(a,p,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=ag.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ei=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new K,hl=new K,od=new Le,mo=new Hi,Fa=new vs,vh=new K,ad=new K,_s=class extends nn{constructor(t=new Ge,e=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)cl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new ze(i,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=o,t.ray.intersectsSphere(Fa)===!1)return;od.copy(s).invert(),mo.copy(t.ray).applyMatrix4(od);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,c.start),_=Math.min(d.count,c.start+c.count);for(let b=x,y=_-1;b<y;b+=f){let v=d.getX(b),A=d.getX(b+1),E=Ua(this,t,mo,a,v,A,b);E&&e.push(E)}if(this.isLineLoop){let b=d.getX(_-1),y=d.getX(x),v=Ua(this,t,mo,a,b,y,_-1);v&&e.push(v)}}else{let x=Math.max(0,c.start),_=Math.min(p.count,c.start+c.count);for(let b=x,y=_-1;b<y;b+=f){let v=Ua(this,t,mo,a,b,b+1,b);v&&e.push(v)}if(this.isLineLoop){let b=Ua(this,t,mo,a,_-1,x,_-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};ld=new K,cd=new K,bs=class extends _s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new ze(i,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends wn{constructor(t=[],e=Ki,i,s,o,c,l,a,f,d){super(t,e,i,s,o,c,l,a,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Io=class extends wn{constructor(t,e,i,s,o,c,l,a,f){super(t,e,i,s,o,c,l,a,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends wn{constructor(t,e,i=si,s,o,c,l=cn,a=cn,f,d=mi,g=1){if(d!==mi&&d!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,o,c,l,a,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ul=class extends Gi{constructor(t,e=si,i=Ki,s,o,c=cn,l=cn,a,f=mi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,o,c,l,a,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class n extends Ge{constructor(t=1,e=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};let l=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let a=[],f=[],d=[],g=[],p=0,x=0;_("z","y","x",-1,-1,i,e,t,c,o,0),_("z","y","x",1,-1,i,e,-t,c,o,1),_("x","z","y",1,1,t,i,e,s,c,2),_("x","z","y",1,-1,t,i,-e,s,c,3),_("x","y","z",1,-1,t,e,i,s,o,4),_("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(g,2));function _(b,y,v,A,E,S,I,T,C,w,N){let F=S/C,U=I/w,G=S/2,H=I/2,B=T/2,q=C+1,j=w+1,st=0,k=0,J=new K;for(let W=0;W<j;W++){let ot=W*U-H;for(let _t=0;_t<q;_t++){let bt=_t*F-G;J[b]=bt*A,J[y]=ot*E,J[v]=B,f.push(J.x,J.y,J.z),J[b]=0,J[y]=0,J[v]=T>0?1:-1,d.push(J.x,J.y,J.z),g.push(_t/C),g.push(1-W/w),st+=1}}for(let W=0;W<w;W++)for(let ot=0;ot<C;ot++){let _t=p+ot+q*W,bt=p+ot+q*(W+1),kt=p+(ot+1)+q*(W+1),Nt=p+(ot+1)+q*W;a.push(_t,bt,Nt),a.push(bt,kt,Nt),k+=6}l.addGroup(x,k,N),x+=k,p+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ni=class n extends Ge{constructor(t=1,e=1,i=1,s=32,o=1,c=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:l,thetaLength:a};let f=this;s=Math.floor(s),o=Math.floor(o);let d=[],g=[],p=[],x=[],_=0,b=[],y=i/2,v=0;A(),c===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(x,2));function A(){let S=new K,I=new K,T=0,C=(e-t)/i;for(let w=0;w<=o;w++){let N=[],F=w/o,U=F*(e-t)+t;for(let G=0;G<=s;G++){let H=G/s,B=H*a+l,q=Math.sin(B),j=Math.cos(B);I.x=U*q,I.y=-F*i+y,I.z=U*j,g.push(I.x,I.y,I.z),S.set(q,C,j).normalize(),p.push(S.x,S.y,S.z),x.push(H,1-F),N.push(_++)}b.push(N)}for(let w=0;w<s;w++)for(let N=0;N<o;N++){let F=b[N][w],U=b[N+1][w],G=b[N+1][w+1],H=b[N][w+1];(t>0||N!==0)&&(d.push(F,U,H),T+=3),(e>0||N!==o-1)&&(d.push(U,G,H),T+=3)}f.addGroup(v,T,0),v+=T}function E(S){let I=_,T=new jt,C=new K,w=0,N=S===!0?t:e,F=S===!0?1:-1;for(let G=1;G<=s;G++)g.push(0,y*F,0),p.push(0,F,0),x.push(.5,.5),_++;let U=_;for(let G=0;G<=s;G++){let B=G/s*a+l,q=Math.cos(B),j=Math.sin(B);C.x=N*j,C.y=y*F,C.z=N*q,g.push(C.x,C.y,C.z),p.push(0,F,0),T.x=q*.5+.5,T.y=j*.5*F+.5,x.push(T.x,T.y),_++}for(let G=0;G<s;G++){let H=I+G,B=U+G;S===!0?d.push(B,B+1,H):d.push(B+1,B,H),w+=3}f.addGroup(v,w,S===!0?1:2),v+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class n extends ni{constructor(t=1,e=1,i=32,s=1,o=!1,c=0,l=Math.PI*2){super(0,t,e,i,s,o,c,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=new K,ka=new K,_h=new K,za=new di,dr=class extends Ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),o=Math.cos(nr*e),c=t.getIndex(),l=t.getAttribute("position"),a=c?c.count:l.count,f=[0,0,0],d=["a","b","c"],g=new Array(3),p={},x=[];for(let _=0;_<a;_+=3){c?(f[0]=c.getX(_),f[1]=c.getX(_+1),f[2]=c.getX(_+2)):(f[0]=_,f[1]=_+1,f[2]=_+2);let{a:b,b:y,c:v}=za;if(b.fromBufferAttribute(l,f[0]),y.fromBufferAttribute(l,f[1]),v.fromBufferAttribute(l,f[2]),za.getNormal(_h),g[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,g[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,g[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let A=0;A<3;A++){let E=(A+1)%3,S=g[A],I=g[E],T=za[d[A]],C=za[d[E]],w=`${S}_${I}`,N=`${I}_${S}`;N in p&&p[N]?(_h.dot(p[N].normal)<=o&&(x.push(T.x,T.y,T.z),x.push(C.x,C.y,C.z)),p[N]=null):w in p||(p[w]={index0:f[A],index1:f[E],normal:_h.clone()})}}for(let _ in p)if(p[_]){let{index0:b,index1:y}=p[_];Ba.fromBufferAttribute(l,b),ka.fromBufferAttribute(l,y),x.push(Ba.x,Ba.y,Ba.z),x.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new ze(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Ih=class{static triangulate(t,e,i=2){return lg(t,e,i)}},Oo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];ud(t),fd(i,t);let c=t.length;e.forEach(ud);for(let a=0;a<e.length;a++)s.push(c),c+=e[a].length,fd(i,e[a]);let l=Ih.triangulate(i,s);for(let a=0;a<l.length;a+=3)o.push(l.slice(a,a+3));return o}};Fo=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,c=e/2,l=Math.floor(i),a=Math.floor(s),f=l+1,d=a+1,g=t/l,p=e/a,x=[],_=[],b=[],y=[];for(let v=0;v<d;v++){let A=v*p-c;for(let E=0;E<f;E++){let S=E*g-o;_.push(S,-A,0),b.push(0,0,1),y.push(E/l),y.push(1-v/a)}}for(let v=0;v<a;v++)for(let A=0;A<l;A++){let E=A+f*v,S=A+f*(v+1),I=A+1+f*(v+1),T=A+1+f*v;x.push(E,S,T),x.push(S,I,T)}this.setIndex(x),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Uo=class n extends Ge{constructor(t=.5,e=1,i=32,s=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],f=[],d=[],g=t,p=(e-t)/s,x=new K,_=new jt;for(let b=0;b<=s;b++){for(let y=0;y<=i;y++){let v=o+y/i*c;x.x=g*Math.cos(v),x.y=g*Math.sin(v),a.push(x.x,x.y,x.z),f.push(0,0,1),_.x=(x.x/e+1)/2,_.y=(x.y/e+1)/2,d.push(_.x,_.y)}g+=p}for(let b=0;b<s;b++){let y=b*(i+1);for(let v=0;v<i;v++){let A=v+y,E=A,S=A+i+1,I=A+i+2,T=A+1;l.push(E,S,T),l.push(S,I,T)}}this.setIndex(l),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wi=class n extends Ge{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,c=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(c+l,Math.PI),f=0,d=[],g=new K,p=new K,x=[],_=[],b=[],y=[];for(let v=0;v<=i;v++){let A=[],E=v/i,S=c+E*l,I=t*Math.cos(S),T=Math.sqrt(t*t-I*I),C=0;v===0&&c===0?C=.5/e:v===i&&a===Math.PI&&(C=-.5/e);for(let w=0;w<=e;w++){let N=w/e,F=s+N*o;g.x=-T*Math.cos(F),g.y=I,g.z=T*Math.sin(F),_.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),y.push(N+C,1-E),A.push(f++)}d.push(A)}for(let v=0;v<i;v++)for(let A=0;A<e;A++){let E=d[v][A+1],S=d[v][A],I=d[v+1][A],T=d[v+1][A+1];(v!==0||c>0)&&x.push(E,S,T),(v!==i-1||a<Math.PI)&&x.push(S,I,T)}this.setIndex(x),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};up={clone:As,merge:vn},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fl=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dl=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bo=class extends ei{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Yi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let c;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=s,s=e[++i],t<s)break t}c=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(i=2,o=l);for(let a=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=o,o=e[--i-1],t>=o)break t}c=i,i=0;break e}break n}for(;i<c;){let l=i+c>>>1;t<e[l]?c=l:i=l+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=i[o+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends Yi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,c=t+1,l=s[o],a=s[c];if(l===void 0)switch(this.getSettings_().endingStart){case Th:o=t,l=2*e-i;break;case Ah:o=s.length-2,l=e+s[o]-s[o+1];break;default:o=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Th:c=t,a=2*i-e;break;case Ah:c=1,a=i+s[1]-s[0];break;default:c=t-1,a=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(a-i),this._offsetPrev=o*d,this._offsetNext=c*d}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,_=(i-e)/(s-e),b=_*_,y=b*_,v=-p*y+2*p*b-p*_,A=(1+p)*y+(-1.5-2*p)*b+(-.5+p)*_+1,E=(-1-x)*y+(1.5+x)*b+.5*_,S=x*y-x*b;for(let I=0;I!==l;++I)o[I]=v*c[d+I]+A*c[f+I]+E*c[a+I]+S*c[g+I];return o}},gl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=(i-e)/(s-e),g=1-d;for(let p=0;p!==l;++p)o[p]=c[f+p]*g+c[a+p]*d;return o}},xl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends Yi{interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this.inTangents,g=this.outTangents;if(!d||!g){let _=(i-e)/(s-e),b=1-_;for(let y=0;y!==l;++y)o[y]=c[f+y]*b+c[a+y]*_;return o}let p=l*2,x=t-1;for(let _=0;_!==l;++_){let b=c[f+_],y=c[a+_],v=x*p+_*2,A=g[v],E=g[v+1],S=t*p+_*2,I=d[S],T=d[S+1],C=Pg(i,e,A,I,s);o[_]=fp(C,b,E,T,y)}return o}};Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),bh(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;bh(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,c=s-1;for(;o!==s&&i[o]<t;)++o;for(;c!==-1&&i[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let l=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*l,c*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let l=0;l!==o;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){ie("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(c!==null&&c>a){ie("KeyframeTrack: Out of order keys.",this,l,a,c),t=!1;break}c=a}if(s!==void 0&&A0(s))for(let l=0,a=s.length;l!==a;++l){let f=s[l];if(isNaN(f)){ie("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ya,o=t.length-1,c=1;for(let l=1;l<o;++l){let a=!1,f=t[l],d=t[l+1];if(f!==d&&(l!==1||f!==t[0]))if(s)a=!0;else{let g=l*i,p=g-i,x=g+i;for(let _=0;_!==i;++_){let b=e[g+_];if(b!==e[p+_]||b!==e[x+_]){a=!0;break}}}if(a){if(l!==c){t[c]=t[l];let g=l*i,p=c*i;for(let x=0;x!==i;++x)e[p+x]=e[g+x]}++c}}if(o>0){t[c]=t[o];for(let l=o*i,a=c*i,f=0;f!==i;++f)e[a+f]=e[l+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,bh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=il;$i=class extends Bn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=yo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;vl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="color";_l=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="number";bl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),f=t*l;for(let d=f+l;f!==d;f+=4)On.slerpFlat(o,0,c,f-l,c,f,a);return o}},ko=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Bn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=yo;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Ml=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="vector";Sl=class{constructor(t,e,i){let s=this,o=!1,c=0,l=0,a,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,o===!1&&s.onStart!==void 0&&s.onStart(d,c,l),o=!0},this.itemEnd=function(d){c++,s.onProgress!==void 0&&s.onProgress(d,c,l),c===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,g){return f.push(d,g),this},this.removeHandler=function(d){let g=f.indexOf(d);return g!==-1&&f.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=f.length;g<p;g+=2){let x=f[g],_=f[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";zo=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vo=class extends zo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new Le,md=new K,gd=new K,El=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,c=s?s.z/o.x:1,l=s?s.w/o.y:1,a=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ga=new K,Xa=new On,fi=new K,Ho=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Xa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Xa,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ga,Xa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Xa,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new K,xd=new jt,yd=new jt,xn=class extends Ho{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,xd,yd),e.subVectors(yd,xd)}setViewOffset(t,e,i,s,o,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let a=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/a,e-=c.offsetY*i/f,s*=c.width/a,i*=c.height/f}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=class extends Ho{constructor(t=-1,e=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,c=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,c,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends El{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},tr=-90,er=1,Tl=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(tr,er,t,e);s.layers=this.layers,this.add(s);let o=new xn(tr,er,t,e);o.layers=this.layers,this.add(o);let c=new xn(tr,er,t,e);c.layers=this.layers,this.add(c);let l=new xn(tr,er,t,e);l.layers=this.layers,this.add(l);let a=new xn(tr,er,t,e);a.layers=this.layers,this.add(a);let f=new xn(tr,er,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,c,l,a]=e;for(let f of e)this.remove(f);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,c,l,a,f,d]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,p,x),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Al=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},lu="\\[\\]\\.:\\/",Ig=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",Rg="[^"+lu.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",cu),Ng=/(WCOD+)?/.source.replace("WCOD",Rg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Fg=new RegExp("^"+Lg+Ng+Dg+Og+"$"),Ug=["material","materials","bones","map"],Lh=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Ug.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let c=0;c<o.length;c++){let l=o[c];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[s];if(c===void 0){let f=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Lh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];YS=new Float32Array(1),vd=new Le,Go=class{constructor(t,e,i=0,s=1/0){this.ray=new Hi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return Nh(t,this,i,e),i.sort(_d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Nh(t[s],this,i,e);return i.sort(_d),i}};xr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Dh=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}},bd=new K,Xo=class extends nn{constructor(t=new K(0,0,1),e=new K(0,0,0),i=1,s=16776960,o=i*.2,c=o*.2){super(),this.type="ArrowHelper",Wa===void 0&&(Wa=new Ge,Wa.setAttribute("position",new ze([0,0,0,0,1,0],3)),Sh=new Ms(.5,1,5,1),Sh.translate(0,-.5,0)),this.position.copy(e),this.line=new _s(Wa,new ei({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ee(Sh,new Fn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,o,c)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{bd.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(bd,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Wo=class extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Op(){let n=null,t=!1,e=null,i=null;function s(o,c){i=n.requestAnimationFrame(s),e(o,c)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function zg(n){let t=new WeakMap;function e(l,a){let f=l.array,d=l.usage,g=f.byteLength,p=n.createBuffer();n.bindBuffer(a,p),n.bufferData(a,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function i(l,a,f){let d=a.array,g=a.updateRanges;if(n.bindBuffer(f,l),g.length===0)n.bufferSubData(f,0,d);else{g.sort((x,_)=>x.start-_.start);let p=0;for(let x=1;x<g.length;x++){let _=g[p],b=g[x];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++p,g[p]=b)}g.length=p+1;for(let x=0,_=g.length;x<_;x++){let b=g[x];n.bufferSubData(f,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function c(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,a));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,a),f.version=l.version}}return{get:s,remove:o,update:c}}function Mv(n,t,e,i,s,o){let c=new oe(0),l=s===!0?0:1,a,f,d=null,g=0,p=null;function x(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let S=A.backgroundBlurriness>0;E=t.get(E,S)}return E}function _(A){let E=!1,S=x(A);S===null?y(c,l):S&&S.isColor&&(y(S,1),E=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(A,E){let S=x(E);S&&(S.isCubeTexture||S.mapping===$o)?(f===void 0&&(f=new Ee(new Xi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:As(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Fp),f.material.toneMapped=Me.getTransfer(S.colorSpace)!==Ie,(d!==S||g!==S.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(a===void 0&&(a=new Ee(new Fo(2,2),new Un({name:"BackgroundMaterial",uniforms:As(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=S,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=Me.getTransfer(S.colorSpace)!==Ie,S.matrixAutoUpdate===!0&&S.updateMatrix(),a.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function y(A,E){A.getRGB(gc,au(n)),e.buffers.color.setClear(gc.r,gc.g,gc.b,E,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,E=1){c.set(A),l=E,y(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,y(c,l)},render:_,addToRenderList:b,dispose:v}}function Sv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,c=!1;function l(U,G,H,B,q){let j=!1,st=g(U,B,H,G);o!==st&&(o=st,f(o.object)),j=x(U,B,H,q),j&&_(U,B,H,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(j||c)&&(c=!1,S(U,G,H,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function a(){return n.createVertexArray()}function f(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function g(U,G,H,B){let q=B.wireframe===!0,j=i[G.id];j===void 0&&(j={},i[G.id]=j);let st=U.isInstancedMesh===!0?U.id:0,k=j[st];k===void 0&&(k={},j[st]=k);let J=k[H.id];J===void 0&&(J={},k[H.id]=J);let W=J[q];return W===void 0&&(W=p(a()),J[q]=W),W}function p(U){let G=[],H=[],B=[];for(let q=0;q<e;q++)G[q]=0,H[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:H,attributeDivisors:B,object:U,attributes:{},index:null}}function x(U,G,H,B){let q=o.attributes,j=G.attributes,st=0,k=H.getAttributes();for(let J in k)if(k[J].location>=0){let ot=q[J],_t=j[J];if(_t===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;st++}return o.attributesNum!==st||o.index!==B}function _(U,G,H,B){let q={},j=G.attributes,st=0,k=H.getAttributes();for(let J in k)if(k[J].location>=0){let ot=j[J];ot===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),q[J]=_t,st++}o.attributes=q,o.attributesNum=st,o.index=B}function b(){let U=o.newAttributes;for(let G=0,H=U.length;G<H;G++)U[G]=0}function y(U){v(U,0)}function v(U,G){let H=o.newAttributes,B=o.enabledAttributes,q=o.attributeDivisors;H[U]=1,B[U]===0&&(n.enableVertexAttribArray(U),B[U]=1),q[U]!==G&&(n.vertexAttribDivisor(U,G),q[U]=G)}function A(){let U=o.newAttributes,G=o.enabledAttributes;for(let H=0,B=G.length;H<B;H++)G[H]!==U[H]&&(n.disableVertexAttribArray(H),G[H]=0)}function E(U,G,H,B,q,j,st){st===!0?n.vertexAttribIPointer(U,G,H,q,j):n.vertexAttribPointer(U,G,H,B,q,j)}function S(U,G,H,B){b();let q=B.attributes,j=H.getAttributes(),st=G.defaultAttributeValues;for(let k in j){let J=j[k];if(J.location>=0){let W=q[k];if(W===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){let ot=W.normalized,_t=W.itemSize,bt=t.get(W);if(bt===void 0)continue;let kt=bt.buffer,Nt=bt.type,Xt=bt.bytesPerElement,dt=Nt===n.INT||Nt===n.UNSIGNED_INT||W.gpuType===Rl;if(W.isInterleavedBufferAttribute){let pt=W.data,Pt=pt.stride,ee=W.offset;if(pt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<J.locationSize;Ut++)v(J.location+Ut,pt.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<J.locationSize;Ut++)y(J.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let Ut=0;Ut<J.locationSize;Ut++)E(J.location+Ut,_t/J.locationSize,Nt,ot,Pt*Xt,(ee+_t/J.locationSize*Ut)*Xt,dt)}else{if(W.isInstancedBufferAttribute){for(let pt=0;pt<J.locationSize;pt++)v(J.location+pt,W.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pt=0;pt<J.locationSize;pt++)y(J.location+pt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let pt=0;pt<J.locationSize;pt++)E(J.location+pt,_t/J.locationSize,Nt,ot,_t*Xt,_t/J.locationSize*pt*Xt,dt)}}else if(st!==void 0){let ot=st[k];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(J.location,ot);break;case 3:n.vertexAttrib3fv(J.location,ot);break;case 4:n.vertexAttrib4fv(J.location,ot);break;default:n.vertexAttrib1fv(J.location,ot)}}}}A()}function I(){N();for(let U in i){let G=i[U];for(let H in G){let B=G[H];for(let q in B){let j=B[q];for(let st in j)d(j[st].object),delete j[st];delete B[q]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let H in G){let B=G[H];for(let q in B){let j=B[q];for(let st in j)d(j[st].object),delete j[st];delete B[q]}}delete i[U.id]}function C(U){for(let G in i){let H=i[G];for(let B in H){let q=H[B];if(q[U.id]===void 0)continue;let j=q[U.id];for(let st in j)d(j[st].object),delete j[st];delete q[U.id]}}}function w(U){for(let G in i){let H=i[G],B=U.isInstancedMesh===!0?U.id:0,q=H[B];if(q!==void 0){for(let j in q){let st=q[j];for(let k in st)d(st[k].object),delete st[k];delete q[j]}delete H[B],Object.keys(H).length===0&&delete i[G]}}}function N(){F(),c=!0,o!==s&&(o=s,f(o.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:y,disableUnusedAttributes:A}}function wv(n,t,e){let i;function s(a){i=a}function o(a,f){n.drawArrays(i,a,f),e.update(f,i,1)}function c(a,f,d){d!==0&&(n.drawArraysInstanced(i,a,f,d),e.update(f,i,d))}function l(a,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Ev(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(C){return!(C!==Yn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let w=C===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Pn&&C!==ri&&!w&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=a(f);d!==f&&(ne("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let g=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:c,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:S,maxSamples:I,samples:T}}function Tv(n){let t=this,e=null,i=0,s=!1,o=!1,c=new Dn,l=new ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,p){e=d(g,p,0)},this.setState=function(g,p,x){let _=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,v=n.get(g);if(!s||_===null||_.length===0||o&&!y)o?d(null):f();else{let A=o?0:i,E=A*4,S=v.clippingState||null;a.value=S,S=d(_,p,E,x);for(let I=0;I!==E;++I)S[I]=e[I];v.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function f(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,p,x,_){let b=g!==null?g.length:0,y=null;if(b!==0){if(y=a.value,_!==!0||y===null){let v=x+b*4,A=p.matrixWorldInverse;l.getNormalMatrix(A),(y===null||y.length<v)&&(y=new Float32Array(v));for(let E=0,S=x;E!==b;++E,S+=4)c.copy(g[E]).applyMatrix4(A,l),c.normal.toArray(y,S),y[S+3]=c.constant}a.value=y,a.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}function Rv(n){let t=[],e=[],i=n,s=n-Sr+1+Av;for(let o=0;o<s;o++){let c=Math.pow(2,i);t.push(c);let l=1/(c-2),a=-l,f=1+l,d=[a,a,f,a,f,f,a,a,f,f,a,f],g=6,p=6,x=3,_=new Float32Array(x*p*g),b=new Float32Array(x*p*g);for(let v=0;v<g;v++){let A=v%3*2/3-1,E=v>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];_.set(S,x*p*v);for(let I=0;I<p;I++){let T=d[I*2]*2-1,C=d[I*2+1]*2-1;v===0?Cs.set(1,C,T):v===1?Cs.set(-T,1,-C):v===2?Cs.set(-T,C,1):v===3?Cs.set(-1,C,-T):v===4?Cs.set(-T,-1,C):Cs.set(T,C,-1),Cs.toArray(b,(v*p+I)*x)}}let y=new Ge;y.setAttribute("position",new ke(_,x)),y.setAttribute("outputDirection",new ke(b,x)),e.push(new Ee(y,null)),i>Sr&&i--}return{lodMeshes:e,sizeLods:t}}function mp(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lv(n,t,e){return new Un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Pv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Nv(n,t,e){return new Un({name:"SphericalGaussianBlur",defines:{SAMPLES:Cv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function gp(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function xp(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function bc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?c(p):o(p)}function o(p){if(p&&p.isTexture){let x=p.mapping;if(x===Cl||x===Pl)if(t.has(p)){let _=t.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let b=new vc(_.height);return b.fromEquirectangularTexture(n,p),t.set(p,b),p.addEventListener("dispose",f),l(b.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){let x=p.mapping,_=x===Cl||x===Pl,b=x===Ki||x===Es;if(_||b){let y=e.get(p),v=y!==void 0?y.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==v)return i===null&&(i=new yc(n)),y=_?i.fromEquirectangular(p,y):i.fromCubemap(p,y),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),y.texture;if(y!==void 0)return y.texture;{let A=p.image;return _&&A&&A.height>0||b&&A&&a(A)?(i===null&&(i=new yc(n)),y=_?i.fromEquirectangular(p):i.fromCubemap(p),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),p.addEventListener("dispose",d),y.texture):null}}}return p}function l(p,x){return x===Cl?p.mapping=Ki:x===Pl&&(p.mapping=Es),p}function a(p){let x=0,_=6;for(let b=0;b<_;b++)p[b]!==void 0&&x++;return x===_}function f(p){let x=p.target;x.removeEventListener("dispose",f);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function d(p){let x=p.target;x.removeEventListener("dispose",d);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function Ov(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ys("WebGLRenderer: "+i+" extension not supported."),s}}}function Fv(n,t,e,i){let s={},o=new WeakMap;function c(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",c),delete s[p.id];let x=o.get(p);x&&(t.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(g,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function a(g){let p=g.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(g){let p=[],x=g.index,_=g.attributes.position,b=0;if(_===void 0)return;if(x!==null){let A=x.array;b=x.version;for(let E=0,S=A.length;E<S;E+=3){let I=A[E+0],T=A[E+1],C=A[E+2];p.push(I,T,T,C,C,I)}}else{let A=_.array;b=_.version;for(let E=0,S=A.length/3-1;E<S;E+=3){let I=E+0,T=E+1,C=E+2;p.push(I,T,T,C,C,I)}}let y=new(_.count>=65535?To:Eo)(p,1);y.version=b;let v=o.get(g);v&&t.remove(v),o.set(g,y)}function d(g){let p=o.get(g);if(p){let x=g.index;x!==null&&p.version<x.version&&f(g)}else f(g);return o.get(g)}return{get:l,update:a,getWireframeAttribute:d}}function Uv(n,t,e){let i;function s(g){i=g}let o,c;function l(g){o=g.type,c=g.bytesPerElement}function a(g,p){n.drawElements(i,p,o,g*c),e.update(p,i,1)}function f(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,o,g*c,x),e.update(p,i,x))}function d(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,g,0,x);let b=0;for(let y=0;y<x;y++)b+=p[y];e.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=f,this.renderMultiDraw=d}function Bv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,l){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:ie("WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,t,e){let i=new WeakMap,s=new We;function o(c,l,a){let f=c.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,p=i.get(l);if(p===void 0||p.count!==g){let N=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],E=0;x===!0&&(E=1),_===!0&&(E=2),b===!0&&(E=3);let S=l.attributes.position.count*E,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*I*4*g),C=new So(T,S,I,g);C.type=ri,C.needsUpdate=!0;let w=E*4;for(let F=0;F<g;F++){let U=y[F],G=v[F],H=A[F],B=S*I*4*F;for(let q=0;q<U.count;q++){let j=q*w;x===!0&&(s.fromBufferAttribute(U,q),T[B+j+0]=s.x,T[B+j+1]=s.y,T[B+j+2]=s.z,T[B+j+3]=0),_===!0&&(s.fromBufferAttribute(G,q),T[B+j+4]=s.x,T[B+j+5]=s.y,T[B+j+6]=s.z,T[B+j+7]=0),b===!0&&(s.fromBufferAttribute(H,q),T[B+j+8]=s.x,T[B+j+9]=s.y,T[B+j+10]=s.z,T[B+j+11]=H.itemSize===4?s.w:1)}}p={count:g,texture:C,size:new jt(S,I)},i.set(l,p),l.addEventListener("dispose",N)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let _=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",f)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function zv(n,t,e,i,s){let o=new WeakMap;function c(f){let d=s.render.frame,g=f.geometry,p=t.get(f,g);if(o.get(p)!==d&&(t.update(p),o.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return p}function l(){o=new WeakMap}function a(f){let d=f.target;d.removeEventListener("dispose",a),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:c,dispose:l}}function Hv(n,t,e,i,s,o){let c=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,f=new Ge;f.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ee(f,d),p=new mr(-1,1,1,-1,0,1),x=null,_=null,b=!1,y,v=null,A=[],E=!1;this.setSize=function(S,I){c.setSize(S,I),l!==null&&l.setSize(S,I),a!==null&&a.setSize(S,I);for(let T=0;T<A.length;T++){let C=A[T];C.setSize&&C.setSize(S,I)}},this.setEffects=function(S){A=S,E=A.length>0&&A[0].isRenderPass===!0;let I=c.width,T=c.height;A.length>0&&l===null&&(l=new Cn(I,T,{type:oi,depthBuffer:!1,stencilBuffer:!1}),a=new Cn(I,T,{type:oi,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<A.length;C++){let w=A[C];w.setSize&&w.setSize(I,T)}},this.begin=function(S,I){if(b||S.toneMapping===ii&&A.length===0)return!1;if(v=I,I!==null){let T=I.width,C=I.height;(c.width!==T||c.height!==C)&&this.setSize(T,C)}return E===!1&&S.setRenderTarget(c),y=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return E},this.end=function(S,I){S.toneMapping=y,b=!0;let T=c,C=l;for(let w=0;w<A.length;w++){let N=A[w];N.enabled!==!1&&(N.render(S,C,T,I),N.needsSwap!==!1&&(T=C,C=C===l?a:l))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,d.defines={},Me.getTransfer(x)===Ie&&(d.defines.SRGB_TRANSFER="");let w=Vv[_];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(v),S.render(g,p),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),f.dispose(),d.dispose()}}function Er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=yp[s];if(o===void 0&&(o=new Float32Array(s),yp[s]=o),t!==0){i.toArray(o,0);for(let c=1,l=0;c!==t;++c)l+=e,n[c].toArray(o,l)}return o}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mc(n,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function $v(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),rn(e,i)}}function qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),rn(e,i)}}function Zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;_p.set(i),n.uniformMatrix4fv(this.addr,!1,_p),rn(e,i)}}function Jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function t_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(yu.compareFunction=e.isReversedDepthBuffer()?mc:pc,o=yu):o=Up,e.setTexture2D(t||o,s)}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kp,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||zp,s)}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bp,s)}function l_(n){switch(n){case 5126:return Gv;case 35664:return Xv;case 35665:return Wv;case 35666:return Yv;case 35674:return $v;case 35675:return qv;case 35676:return Zv;case 5124:case 35670:return Jv;case 35667:case 35671:return jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Qv;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function c_(n,t){n.uniform1fv(this.addr,t)}function h_(n,t){let e=Er(t,this.size,2);n.uniform2fv(this.addr,e)}function u_(n,t){let e=Er(t,this.size,3);n.uniform3fv(this.addr,e)}function f_(n,t){let e=Er(t,this.size,4);n.uniform4fv(this.addr,e)}function d_(n,t){let e=Er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function p_(n,t){let e=Er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function m_(n,t){let e=Er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function g_(n,t){n.uniform1iv(this.addr,t)}function x_(n,t){n.uniform2iv(this.addr,t)}function y_(n,t){n.uniform3iv(this.addr,t)}function v_(n,t){n.uniform4iv(this.addr,t)}function __(n,t){n.uniform1uiv(this.addr,t)}function b_(n,t){n.uniform2uiv(this.addr,t)}function M_(n,t){n.uniform3uiv(this.addr,t)}function S_(n,t){n.uniform4uiv(this.addr,t)}function w_(n,t,e){let i=this.cache,s=t.length,o=Mc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));let c;this.type===n.SAMPLER_2D_SHADOW?c=yu:c=Up;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||c,o[l])}function E_(n,t,e){let i=this.cache,s=t.length,o=Mc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||kp,o[c])}function T_(n,t,e){let i=this.cache,s=t.length,o=Mc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||zp,o[c])}function A_(n,t,e){let i=this.cache,s=t.length,o=Mc(e,s);sn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Bp,o[c])}function C_(n){switch(n){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return b_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function Sp(n,t){n.seq.push(t),n.map[t.id]=t}function P_(n,t,e){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let o=gu.exec(i),c=gu.lastIndex,l=o[1],a=o[2]==="]",f=o[3];if(a&&(l=l|0),f===void 0||f==="["&&c+2===s){Sp(e,f===void 0?new vu(l,n,t):new _u(l,n,t));break}else{let g=e.map[l];g===void 0&&(g=new bu(l),Sp(e,g)),e=g}}}function wp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function L_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let c=s;c<o;c++){let l=c+1;i.push(`${l===t?">":" "} ${l}: ${e[c]}`)}return i.join(`
`)}function N_(n){Me._getMatrix(Ep,Me.workingColorSpace,n);let t=`mat3( ${Ep.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case _o:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let l=parseInt(c[1]);return e.toUpperCase()+`

`+o+`

`+L_(n.getShaderSource(t),l)}else return o}function D_(n,t){let e=N_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F_(n,t){let e=O_[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function U_(){Me.getLuminanceCoefficients(xc);let n=xc.x.toFixed(4),t=xc.y.toFixed(4),e=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function k_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function z_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),c=o.name,l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[c]={type:o.type,location:n.getAttribLocation(t,c),locationSize:l}}return e}function ia(n){return n!==""}function Ap(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Mu(n){return n.replace(V_,G_)}function G_(n,t){let e=pe[t];if(e===void 0){let i=H_.get(t);if(i!==void 0)e=pe[i],ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Mu(e)}function Pp(n){return n.replace(X_,W_)}function W_(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ip(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $_(n){return Y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Z_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":q_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function j_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Q_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K_[n.combine]||"ENVMAP_BLENDING_NONE"}function tb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function eb(n,t,e,i){let s=n.getContext(),o=e.defines,c=e.vertexShader,l=e.fragmentShader,a=$_(e),f=Z_(e),d=j_(e),g=Q_(e),p=tb(e),x=B_(e),_=k_(o),b=s.createProgram(),y,v,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ia).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ia).join(`
`),v.length>0&&(v+=`
`)):(y=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),v=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?pe.tonemapping_pars_fragment:"",e.toneMapping!==ii?F_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),c=Mu(c),c=Ap(c,e),c=Cp(c,e),l=Mu(l),l=Ap(l,e),l=Cp(l,e),c=Pp(c),l=Pp(l),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=A+y+c,S=A+v+l,I=wp(s,s.VERTEX_SHADER,E),T=wp(s,s.FRAGMENT_SHADER,S);s.attachShader(b,I),s.attachShader(b,T),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(U){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(b)||"",H=s.getShaderInfoLog(I)||"",B=s.getShaderInfoLog(T)||"",q=G.trim(),j=H.trim(),st=B.trim(),k=!0,J=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,I,T);else{let W=Tp(s,I,"vertex"),ot=Tp(s,T,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+q+`
`+W+`
`+ot)}else q!==""?ne("WebGLProgram: Program Info Log:",q):(j===""||st==="")&&(J=!1);J&&(U.diagnostics={runnable:k,programLog:q,vertexShader:{log:j,prefix:y},fragmentShader:{log:st,prefix:v}})}s.deleteShader(I),s.deleteShader(T),w=new wr(s,b),N=z_(s,b)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let N;this.getAttributes=function(){return N===void 0&&C(this),N};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(b,I_)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=I,this.fragmentShader=T,this}function ib(n){return n===es||n===Qo||n===ta}function sb(n,t,e,i,s,o){let c=new cr,l=new Su,a=new Set,f=[],d=new Map,g=i.logarithmicDepthBuffer,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return a.add(w),w===0?"uv":`uv${w}`}function b(w,N,F,U,G,H){let B=U.fog,q=G.geometry,j=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,st=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,k=t.get(w.envMap||j,st),J=k&&k.mapping===$o?k.image.height:null,W=x[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&ne("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=ot!==void 0?ot.length:0,bt=0;q.morphAttributes.position!==void 0&&(bt=1),q.morphAttributes.normal!==void 0&&(bt=2),q.morphAttributes.color!==void 0&&(bt=3);let kt,Nt,Xt,dt;if(W){let _e=vi[W];kt=_e.vertexShader,Nt=_e.fragmentShader}else{kt=w.vertexShader,Nt=w.fragmentShader;let _e=l.getVertexShaderStage(w),we=l.getFragmentShaderStage(w);l.update(w,_e,we),Xt=_e.id,dt=we.id}let pt=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),ee=G.isInstancedMesh===!0,Ut=G.isBatchedMesh===!0,te=!!w.map,De=!!w.matcap,se=!!k,fe=!!w.aoMap,Se=!!w.lightMap,de=!!w.bumpMap&&w.wireframe===!1,Te=!!w.normalMap,Oe=!!w.displacementMap,Ke=!!w.emissiveMap,Fe=!!w.metalnessMap,Ve=!!w.roughnessMap,nt=w.anisotropy>0,Ze=w.clearcoat>0,Ae=w.dispersion>0,V=w.retroreflectivity>0,R=w.iridescence>0,lt=w.sheen>0,ut=w.transmission>0,mt=nt&&!!w.anisotropyMap,Ct=Ze&&!!w.clearcoatMap,Dt=Ze&&!!w.clearcoatNormalMap,xt=Ze&&!!w.clearcoatRoughnessMap,St=R&&!!w.iridescenceMap,Rt=R&&!!w.iridescenceThicknessMap,Yt=lt&&!!w.sheenColorMap,Y=lt&&!!w.sheenRoughnessMap,Lt=!!w.specularMap,qt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,le=ut&&!!w.transmissionMap,Q=ut&&!!w.thicknessMap,Ot=!!w.gradientMap,yt=!!w.alphaMap,Ft=w.alphaTest>0,zt=!!w.alphaHash,wt=!!w.extensions,Zt=ii;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let Gt={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:kt,fragmentShader:Nt,defines:w.defines,customVertexShaderID:Xt,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&G._colorsTexture!==null,instancing:ee,instancingColor:ee&&G.instanceColor!==null,instancingMorph:ee&&G.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:De,envMap:se,envMapMode:se&&k.mapping,envMapCubeUVHeight:J,aoMap:fe,lightMap:Se,bumpMap:de,normalMap:Te,displacementMap:Oe,emissiveMap:Ke,normalMapObjectSpace:Te&&w.normalMapType===$d,normalMapTangentSpace:Te&&w.normalMapType===dc,packedNormalMap:Te&&w.normalMapType===dc&&ib(w.normalMap.format),metalnessMap:Fe,roughnessMap:Ve,anisotropy:nt,anisotropyMap:mt,clearcoat:Ze,clearcoatMap:Ct,clearcoatNormalMap:Dt,clearcoatRoughnessMap:xt,dispersion:Ae,retroreflection:V,iridescence:R,iridescenceMap:St,iridescenceThicknessMap:Rt,sheen:lt,sheenColorMap:Yt,sheenRoughnessMap:Y,specularMap:Lt,specularColorMap:qt,specularIntensityMap:Kt,transmission:ut,transmissionMap:le,thicknessMap:Q,gradientMap:Ot,opaque:w.transparent===!1&&w.blending===vr&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ft,alphaHash:zt,combine:w.combine,mapUv:te&&_(w.map.channel),aoMapUv:fe&&_(w.aoMap.channel),lightMapUv:Se&&_(w.lightMap.channel),bumpMapUv:de&&_(w.bumpMap.channel),normalMapUv:Te&&_(w.normalMap.channel),displacementMapUv:Oe&&_(w.displacementMap.channel),emissiveMapUv:Ke&&_(w.emissiveMap.channel),metalnessMapUv:Fe&&_(w.metalnessMap.channel),roughnessMapUv:Ve&&_(w.roughnessMap.channel),anisotropyMapUv:mt&&_(w.anisotropyMap.channel),clearcoatMapUv:Ct&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(w.sheenRoughnessMap.channel),specularMapUv:Lt&&_(w.specularMap.channel),specularColorMapUv:qt&&_(w.specularColorMap.channel),specularIntensityMapUv:Kt&&_(w.specularIntensityMap.channel),transmissionMapUv:le&&_(w.transmissionMap.channel),thicknessMapUv:Q&&_(w.thicknessMap.channel),alphaMapUv:yt&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Te||nt),vertexNormals:!!q.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(te||yt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||q.attributes.normal===void 0&&Te===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Pt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:bt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&Me.getTransfer(w.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ke&&w.emissiveMap.isVideoTexture===!0&&Me.getTransfer(w.emissiveMap.colorSpace)===Ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yn,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:wt&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&w.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=a.has(1),Gt.vertexUv2s=a.has(2),Gt.vertexUv3s=a.has(3),a.clear(),Gt}function y(w){let N=[];if(w.shaderID?N.push(w.shaderID):(N.push(w.customVertexShaderID),N.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)N.push(F),N.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(v(N,w),A(N,w),N.push(n.outputColorSpace)),N.push(w.customProgramCacheKey),N.join()}function v(w,N){w.push(N.precision),w.push(N.outputColorSpace),w.push(N.envMapMode),w.push(N.envMapCubeUVHeight),w.push(N.mapUv),w.push(N.alphaMapUv),w.push(N.lightMapUv),w.push(N.aoMapUv),w.push(N.bumpMapUv),w.push(N.normalMapUv),w.push(N.displacementMapUv),w.push(N.emissiveMapUv),w.push(N.metalnessMapUv),w.push(N.roughnessMapUv),w.push(N.anisotropyMapUv),w.push(N.clearcoatMapUv),w.push(N.clearcoatNormalMapUv),w.push(N.clearcoatRoughnessMapUv),w.push(N.iridescenceMapUv),w.push(N.iridescenceThicknessMapUv),w.push(N.sheenColorMapUv),w.push(N.sheenRoughnessMapUv),w.push(N.specularMapUv),w.push(N.specularColorMapUv),w.push(N.specularIntensityMapUv),w.push(N.transmissionMapUv),w.push(N.thicknessMapUv),w.push(N.combine),w.push(N.fogExp2),w.push(N.sizeAttenuation),w.push(N.morphTargetsCount),w.push(N.morphAttributeCount),w.push(N.numSunLights),w.push(N.numDirLights),w.push(N.numPointLights),w.push(N.numSpotLights),w.push(N.numSpotLightMaps),w.push(N.numHemiLights),w.push(N.numRectAreaLights),w.push(N.numSunLightShadows),w.push(N.numDirLightShadows),w.push(N.numPointLightShadows),w.push(N.numSpotLightShadows),w.push(N.numSpotLightShadowsWithMaps),w.push(N.numLightProbes),w.push(N.shadowMapType),w.push(N.toneMapping),w.push(N.numClippingPlanes),w.push(N.numClipIntersection),w.push(N.depthPacking)}function A(w,N){c.disableAll(),N.instancing&&c.enable(0),N.instancingColor&&c.enable(1),N.instancingMorph&&c.enable(2),N.matcap&&c.enable(3),N.envMap&&c.enable(4),N.normalMapObjectSpace&&c.enable(5),N.normalMapTangentSpace&&c.enable(6),N.clearcoat&&c.enable(7),N.iridescence&&c.enable(8),N.alphaTest&&c.enable(9),N.vertexColors&&c.enable(10),N.vertexAlphas&&c.enable(11),N.vertexUv1s&&c.enable(12),N.vertexUv2s&&c.enable(13),N.vertexUv3s&&c.enable(14),N.vertexTangents&&c.enable(15),N.anisotropy&&c.enable(16),N.alphaHash&&c.enable(17),N.batching&&c.enable(18),N.dispersion&&c.enable(19),N.retroreflection&&c.enable(24),N.batchingColor&&c.enable(20),N.gradientMap&&c.enable(21),N.packedNormalMap&&c.enable(22),N.vertexNormals&&c.enable(23),w.push(c.mask),c.disableAll(),N.fog&&c.enable(0),N.useFog&&c.enable(1),N.flatShading&&c.enable(2),N.logarithmicDepthBuffer&&c.enable(3),N.reversedDepthBuffer&&c.enable(4),N.skinning&&c.enable(5),N.morphTargets&&c.enable(6),N.morphNormals&&c.enable(7),N.morphColors&&c.enable(8),N.premultipliedAlpha&&c.enable(9),N.shadowMapEnabled&&c.enable(10),N.doubleSided&&c.enable(11),N.flipSided&&c.enable(12),N.useDepthPacking&&c.enable(13),N.dithering&&c.enable(14),N.transmission&&c.enable(15),N.sheen&&c.enable(16),N.opaque&&c.enable(17),N.pointsUvs&&c.enable(18),N.decodeVideoTexture&&c.enable(19),N.decodeVideoTextureEmissive&&c.enable(20),N.alphaToCoverage&&c.enable(21),N.numLightProbeGrids>0&&c.enable(22),N.hasPositionAttribute&&c.enable(23),w.push(c.mask)}function E(w){let N=x[w.type],F;if(N){let U=vi[N];F=up.clone(U.uniforms)}else F=w.uniforms;return F}function S(w,N){let F=d.get(N);return F!==void 0?++F.usedTimes:(F=new eb(n,N,w,s),f.push(F),d.set(N,F)),F}function I(w){if(--w.usedTimes===0){let N=f.indexOf(w);f[N]=f[f.length-1],f.pop(),d.delete(w.cacheKey),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:b,getProgramCacheKey:y,getUniforms:E,acquireProgram:S,releaseProgram:I,releaseShaderCache:T,programs:f,dispose:C}}function rb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let l=n.get(c);return l===void 0&&(l={},n.set(c,l)),l}function i(c){n.delete(c)}function s(c,l,a){n.get(c)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function ob(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Rp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lp(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function c(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,_,b,y,v){let A=n[t];return A===void 0?(A={id:p.id,object:p,geometry:x,material:_,materialVariant:c(p),groupOrder:b,renderOrder:p.renderOrder,z:y,group:v},n[t]=A):(A.id=p.id,A.object=p,A.geometry=x,A.material=_,A.materialVariant=c(p),A.groupOrder=b,A.renderOrder=p.renderOrder,A.z=y,A.group=v),t++,A}function a(p,x,_,b,y,v,A){A.reversedDepth===!0&&(y=-y);let E=l(p,x,_,b,y,v);_.transmission>0?i.push(E):_.transparent===!0?s.push(E):e.push(E)}function f(p,x,_,b,y,v){let A=l(p,x,_,b,y,v);_.transmission>0?i.unshift(A):_.transparent===!0?s.unshift(A):e.unshift(A)}function d(p,x){e.length>1&&e.sort(p||ob),i.length>1&&i.sort(x||Rp),s.length>1&&s.sort(x||Rp)}function g(){for(let p=t,x=n.length;p<x;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:f,finish:g,sort:d}}function ab(){let n=new WeakMap;function t(i,s){let o=n.get(i),c;return o===void 0?(c=new Lp,n.set(i,[c])):s>=o.length?(c=new Lp,o.push(c)):c=o[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function lb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new oe};break;case"SpotLight":e={position:new K,direction:new K,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fb(n){let t=new lb,e=cb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new K);let s=new K,o=new Le,c=new Le;function l(f){let d=0,g=0,p=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let x=0,_=0,b=0,y=0,v=0,A=0,E=0,S=0,I=0,T=0,C=0,w=0,N=0,F=0;f.sort(ub);for(let G=0,H=f.length;G<H;G++){let B=f[G],q=B.color,j=B.intensity,st=B.distance,k=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===es?k=B.shadow.map.texture:k=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=q.r*j,g+=q.g*j,p+=q.b*j;else if(B.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(B.sh.coefficients[J],j);F++}else if(B.isSunLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let W=B.shadow,ot=e.get(B);ot.shadowIntensity=W.intensity,ot.shadowBias=W.bias,ot.shadowNormalBias=W.normalBias,ot.shadowRadius=W.radius,ot.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=ot,i.sunShadowMap[_]=k;let _t=W.getViewportCount();for(let bt=0;bt<_t;bt++)i.sunShadowMatrix[b+bt]=W.getMatrix(bt),i.sunShadowCascade[b+bt]=W._cascadeData[bt];b+=_t,_++}i.sun[x]=J,x++}else if(B.isDirectionalLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let W=B.shadow,ot=e.get(B);ot.shadowIntensity=W.intensity,ot.shadowBias=W.bias,ot.shadowNormalBias=W.normalBias,ot.shadowRadius=W.radius,ot.shadowMapSize=W.mapSize,i.directionalShadow[y]=ot,i.directionalShadowMap[y]=k,i.directionalShadowMatrix[y]=B.shadow.matrix,I++}i.directional[y]=J,y++}else if(B.isSpotLight){let J=t.get(B);J.position.setFromMatrixPosition(B.matrixWorld),J.color.copy(q).multiplyScalar(j),J.distance=st,J.coneCos=Math.cos(B.angle),J.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),J.decay=B.decay,i.spot[A]=J;let W=B.shadow;if(B.map&&(i.spotLightMap[w]=B.map,w++,W.updateMatrices(B),B.castShadow&&N++),i.spotLightMatrix[A]=W.matrix,B.castShadow){let ot=e.get(B);ot.shadowIntensity=W.intensity,ot.shadowBias=W.bias,ot.shadowNormalBias=W.normalBias,ot.shadowRadius=W.radius,ot.shadowMapSize=W.mapSize,i.spotShadow[A]=ot,i.spotShadowMap[A]=k,C++}A++}else if(B.isRectAreaLight){let J=t.get(B);J.color.copy(q).multiplyScalar(j),J.halfWidth.set(B.width*.5,0,0),J.halfHeight.set(0,B.height*.5,0),i.rectArea[E]=J,E++}else if(B.isPointLight){let J=t.get(B);if(J.color.copy(B.color).multiplyScalar(B.intensity),J.distance=B.distance,J.decay=B.decay,B.castShadow){let W=B.shadow,ot=e.get(B);ot.shadowIntensity=W.intensity,ot.shadowBias=W.bias,ot.shadowNormalBias=W.normalBias,ot.shadowRadius=W.radius,ot.shadowMapSize=W.mapSize,ot.shadowCameraNear=W.camera.near,ot.shadowCameraFar=W.camera.far,i.pointShadow[v]=ot,i.pointShadowMap[v]=k,i.pointShadowMatrix[v]=B.shadow.matrix,T++}i.point[v]=J,v++}else if(B.isHemisphereLight){let J=t.get(B);J.skyColor.copy(B.color).multiplyScalar(j),J.groundColor.copy(B.groundColor).multiplyScalar(j),i.hemi[S]=J,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;let U=i.hash;(U.sunLength!==x||U.directionalLength!==y||U.pointLength!==v||U.spotLength!==A||U.rectAreaLength!==E||U.hemiLength!==S||U.numSunShadows!==_||U.numDirectionalShadows!==I||U.numPointShadows!==T||U.numSpotShadows!==C||U.numSpotMaps!==w||U.numLightProbes!==F)&&(i.sun.length=x,i.directional.length=y,i.spot.length=A,i.rectArea.length=E,i.point.length=v,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=F,U.sunLength=x,U.directionalLength=y,U.pointLength=v,U.spotLength=A,U.rectAreaLength=E,U.hemiLength=S,U.numSunShadows=_,U.numDirectionalShadows=I,U.numPointShadows=T,U.numSpotShadows=C,U.numSpotMaps=w,U.numLightProbes=F,i.version=hb++)}function a(f,d){let g=0,p=0,x=0,_=0,b=0,y=0,v=d.matrixWorldInverse;for(let A=0,E=f.length;A<E;A++){let S=f[A];if(S.isSunLight){let I=i.sun[g];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(v),g++}else if(S.isDirectionalLight){let I=i.directional[p];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),p++}else if(S.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(v),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),_++}else if(S.isRectAreaLight){let I=i.rectArea[b];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(v),c.identity(),o.copy(S.matrixWorld),o.premultiply(v),c.extractRotation(o),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(c),I.halfHeight.applyMatrix4(c),b++}else if(S.isPointLight){let I=i.point[x];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(v),x++}else if(S.isHemisphereLight){let I=i.hemi[y];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(v),y++}}}return{setup:l,setupView:a,state:i}}function Np(n){let t=new fb(n),e=[],i=[],s=[];function o(p){g.camera=p,e.length=0,i.length=0,s.length=0}function c(p){e.push(p)}function l(p){i.push(p)}function a(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:l,pushLightProbeGrid:a}}function db(n){let t=new WeakMap;function e(s,o=0){let c=t.get(s),l;return c===void 0?(l=new Np(n),t.set(s,[l])):o>=c.length?(l=new Np(n),c.push(l)):l=c[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function yb(n,t,e){let i=new fr,s=new jt,o=new jt,c=new We,l=new dl,a=new pl,f={},d=e.maxTextureSize,g={[ji]:Tn,[Tn]:ji,[yn]:yn},p=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let _=new Ge;_.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ee(_,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let v=this.type;this.render=function(T,C,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===wd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let N=n.getRenderTarget(),F=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(xi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=v!==this.type;H&&C.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(q=>q.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,q=T.length;B<q;B++){let j=T[B],st=j.shadow;if(st===void 0){ne("WebGLShadowMap:",j,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let k=st.getFrameExtents();s.multiply(k),o.copy(st.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/k.x),s.x=o.x*k.x,st.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/k.y),s.y=o.y*k.y,st.mapSize.y=o.y));let J=n.state.buffers.depth.getReversed();if(st.camera._reversedDepth=J,st.map===null||H===!0){if(st.map!==null&&(st.map.depthTexture!==null&&(st.map.depthTexture.dispose(),st.map.depthTexture=null),st.map.dispose()),this.type===yr){if(j.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}st.map=new Cn(s.x,s.y,{format:es,type:oi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),st.map.texture.name=j.name+".shadowMap",st.map.depthTexture=new Gi(s.x,s.y,ri),st.map.depthTexture.name=j.name+".shadowMapDepth",st.map.depthTexture.format=mi,st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=cn,st.map.depthTexture.magFilter=cn}else j.isPointLight?(st.map=new vc(s.x),st.map.depthTexture=new ul(s.x,si)):(st.map=new Cn(s.x,s.y),st.map.depthTexture=new Gi(s.x,s.y,si)),st.map.depthTexture.name=j.name+".shadowMap",st.map.depthTexture.format=mi,this.type===Yo?(st.map.depthTexture.compareFunction=J?mc:pc,st.map.depthTexture.minFilter=dn,st.map.depthTexture.magFilter=dn):(st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=cn,st.map.depthTexture.magFilter=cn);st.camera.updateProjectionMatrix()}st.map.isWebGLCubeRenderTarget!==!0&&(st.map.width!==s.x||st.map.height!==s.y)&&st.map.setSize(s.x,s.y);let W=st.map.isWebGLCubeRenderTarget?6:st.getViewportCount();j.isPointLight!==!0&&st.updateMatrices(j,w);for(let ot=0;ot<W;ot++){let _t=st.getCamera(ot);if(j.isPointLight){let bt=st.camera,kt=st.matrix,Nt=j.distance||bt.far;Nt!==bt.far&&(bt.far=Nt,bt.updateProjectionMatrix()),na.setFromMatrixPosition(j.matrixWorld),bt.position.copy(na),xu.copy(bt.position),xu.add(gb[ot]),bt.up.copy(xb[ot]),bt.lookAt(xu),bt.updateMatrixWorld(),kt.makeTranslation(-na.x,-na.y,-na.z),Dp.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),st._frustum.setFromProjectionMatrix(Dp,bt.coordinateSystem,bt.reversedDepth)}if(st.map.isWebGLCubeRenderTarget)n.setRenderTarget(st.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(st.map),n.clear());let bt=st.getViewport(ot);c.set(o.x*bt.x,o.y*bt.y,o.x*bt.z,o.y*bt.w),G.viewport(c)}i=st.getFrustum(ot),S(C,w,_t,j,this.type)}st.isPointLightShadow!==!0&&this.type===yr&&A(st,w),st.needsUpdate=!1}v=this.type,y.needsUpdate=!1,n.setRenderTarget(N,F,U)};function A(T,C){let w=t.update(b);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new Cn(s.x,s.y,{format:es,type:oi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,w,p,b,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,w,x,b,null)}function E(T,C,w,N){let F=null,U=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)F=U;else if(F=w.isPointLight===!0?a:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=F.uuid,H=C.uuid,B=f[G];B===void 0&&(B={},f[G]=B);let q=B[H];q===void 0&&(q=F.clone(),B[H]=q,C.addEventListener("dispose",I)),F=q}if(F.visible=C.visible,F.wireframe=C.wireframe,N===yr?F.side=C.shadowSide!==null?C.shadowSide:C.side:F.side=C.shadowSide!==null?C.shadowSide:g[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let G=n.properties.get(F);G.light=w}return F}function S(T,C,w,N,F){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===yr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let H=t.update(T),B=T.material;if(Array.isArray(B)){let q=H.groups;for(let j=0,st=q.length;j<st;j++){let k=q[j],J=B[k.materialIndex];if(J&&J.visible){let W=E(T,J,N,F);T.onBeforeShadow(n,T,C,w,H,W,k),n.renderBufferDirect(w,null,H,W,T,k),T.onAfterShadow(n,T,C,w,H,W,k)}}}else if(B.visible){let q=E(T,B,N,F);T.onBeforeShadow(n,T,C,w,H,q,null),n.renderBufferDirect(w,null,H,q,T,null),T.onAfterShadow(n,T,C,w,H,q,null)}}let G=T.children;for(let H=0,B=G.length;H<B;H++)S(G[H],C,w,N,F)}function I(T){T.target.removeEventListener("dispose",I);for(let w in f){let N=f[w],F=T.target.uuid;F in N&&(N[F].dispose(),delete N[F])}}}function vb(n,t){function e(){let Q=!1,Ot=new We,yt=null,Ft=new We(0,0,0,0);return{setMask:function(zt){yt!==zt&&!Q&&(n.colorMask(zt,zt,zt,zt),yt=zt)},setLocked:function(zt){Q=zt},setClear:function(zt,wt,Zt,Gt,_e){_e===!0&&(zt*=Gt,wt*=Gt,Zt*=Gt),Ot.set(zt,wt,Zt,Gt),Ft.equals(Ot)===!1&&(n.clearColor(zt,wt,Zt,Gt),Ft.copy(Ot))},reset:function(){Q=!1,yt=null,Ft.set(-1,0,0,0)}}}function i(){let Q=!1,Ot=!1,yt=null,Ft=null,zt=null;return{setReversed:function(wt){if(Ot!==wt){let Zt=t.get("EXT_clip_control");wt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Ot=wt;let Gt=zt;zt=null,this.setClear(Gt)}},getReversed:function(){return Ot},setTest:function(wt){wt?pt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(wt){yt!==wt&&!Q&&(n.depthMask(wt),yt=wt)},setFunc:function(wt){if(Ot&&(wt=sp[wt]),Ft!==wt){switch(wt){case qa:n.depthFunc(n.NEVER);break;case Za:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case ja:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=wt}},setLocked:function(wt){Q=wt},setClear:function(wt){zt!==wt&&(zt=wt,Ot&&(wt=1-wt),n.clearDepth(wt))},reset:function(){Q=!1,yt=null,Ft=null,zt=null,Ot=!1}}}function s(){let Q=!1,Ot=null,yt=null,Ft=null,zt=null,wt=null,Zt=null,Gt=null,_e=null;return{setTest:function(we){Q||(we?pt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(we){Ot!==we&&!Q&&(n.stencilMask(we),Ot=we)},setFunc:function(we,_n,bn){(yt!==we||Ft!==_n||zt!==bn)&&(n.stencilFunc(we,_n,bn),yt=we,Ft=_n,zt=bn)},setOp:function(we,_n,bn){(wt!==we||Zt!==_n||Gt!==bn)&&(n.stencilOp(we,_n,bn),wt=we,Zt=_n,Gt=bn)},setLocked:function(we){Q=we},setClear:function(we){_e!==we&&(n.clearStencil(we),_e=we)},reset:function(){Q=!1,Ot=null,yt=null,Ft=null,zt=null,wt=null,Zt=null,Gt=null,_e=null}}}let o=new e,c=new i,l=new s,a=new WeakMap,f=new WeakMap,d={},g={},p={},x=new WeakMap,_=[],b=null,y=!1,v=null,A=null,E=null,S=null,I=null,T=null,C=null,w=new oe(0,0,0),N=0,F=!1,U=null,G=null,H=null,B=null,q=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,k=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),st=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),st=k>=2);let W=null,ot={},_t=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),kt=new We().fromArray(_t),Nt=new We().fromArray(bt);function Xt(Q,Ot,yt,Ft){let zt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(Q,wt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<yt;Zt++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(Ot+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return wt}let dt={};dt[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pt(n.DEPTH_TEST),c.setFunc(sr),de(!1),Te(Oh),pt(n.CULL_FACE),fe(xi);function pt(Q){d[Q]!==!0&&(n.enable(Q),d[Q]=!0)}function Pt(Q){d[Q]!==!1&&(n.disable(Q),d[Q]=!1)}function ee(Q,Ot){return p[Q]!==Ot?(n.bindFramebuffer(Q,Ot),p[Q]=Ot,Q===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ot),Q===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Ut(Q,Ot){let yt=_,Ft=!1;if(Q){yt=x.get(Ot),yt===void 0&&(yt=[],x.set(Ot,yt));let zt=Q.textures;if(yt.length!==zt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Zt=zt.length;wt<Zt;wt++)yt[wt]=n.COLOR_ATTACHMENT0+wt;yt.length=zt.length,Ft=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(yt)}function te(Q){return b!==Q?(n.useProgram(Q),b=Q,!0):!1}let De={[ws]:n.FUNC_ADD,[Td]:n.FUNC_SUBTRACT,[Ad]:n.FUNC_REVERSE_SUBTRACT};De[Cd]=n.MIN,De[Pd]=n.MAX;let se={[Id]:n.ZERO,[Rd]:n.ONE,[Ld]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[Bd]:n.SRC_ALPHA_SATURATE,[Fd]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[zh]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[kd]:n.CONSTANT_COLOR,[zd]:n.ONE_MINUS_CONSTANT_COLOR,[Vd]:n.CONSTANT_ALPHA,[Hd]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(Q,Ot,yt,Ft,zt,wt,Zt,Gt,_e,we){if(Q===xi){y===!0&&(Pt(n.BLEND),y=!1);return}if(y===!1&&(pt(n.BLEND),y=!0),Q!==Ed){if(Q!==v||we!==F){if((A!==ws||I!==ws)&&(n.blendEquation(n.FUNC_ADD),A=ws,I=ws),we)switch(Q){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",Q);break}else switch(Q){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",Q);break}E=null,S=null,T=null,C=null,w.set(0,0,0),N=0,v=Q,F=we}return}zt=zt||Ot,wt=wt||yt,Zt=Zt||Ft,(Ot!==A||zt!==I)&&(n.blendEquationSeparate(De[Ot],De[zt]),A=Ot,I=zt),(yt!==E||Ft!==S||wt!==T||Zt!==C)&&(n.blendFuncSeparate(se[yt],se[Ft],se[wt],se[Zt]),E=yt,S=Ft,T=wt,C=Zt),(Gt.equals(w)===!1||_e!==N)&&(n.blendColor(Gt.r,Gt.g,Gt.b,_e),w.copy(Gt),N=_e),v=Q,F=!1}function Se(Q,Ot){Q.side===yn?Pt(n.CULL_FACE):pt(n.CULL_FACE);let yt=Q.side===Tn;Ot&&(yt=!yt),de(yt),Q.blending===vr&&Q.transparent===!1?fe(xi):fe(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),c.setFunc(Q.depthFunc),c.setTest(Q.depthTest),c.setMask(Q.depthWrite),o.setMask(Q.colorWrite);let Ft=Q.stencilWrite;l.setTest(Ft),Ft&&(l.setMask(Q.stencilWriteMask),l.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),l.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Ke(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(Q){U!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),U=Q)}function Te(Q){Q!==Md?(pt(n.CULL_FACE),Q!==G&&(Q===Oh?n.cullFace(n.BACK):Q===Sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),G=Q}function Oe(Q){Q!==H&&(st&&n.lineWidth(Q),H=Q)}function Ke(Q,Ot,yt){Q?(pt(n.POLYGON_OFFSET_FILL),(B!==Ot||q!==yt)&&(B=Ot,q=yt,c.getReversed()&&(Ot=-Ot),n.polygonOffset(Ot,yt))):Pt(n.POLYGON_OFFSET_FILL)}function Fe(Q){Q?pt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function Ve(Q){Q===void 0&&(Q=n.TEXTURE0+j-1),W!==Q&&(n.activeTexture(Q),W=Q)}function nt(Q,Ot,yt){yt===void 0&&(W===null?yt=n.TEXTURE0+j-1:yt=W);let Ft=ot[yt];Ft===void 0&&(Ft={type:void 0,texture:void 0},ot[yt]=Ft),(Ft.type!==Q||Ft.texture!==Ot)&&(W!==yt&&(n.activeTexture(yt),W=yt),n.bindTexture(Q,Ot||dt[Q]),Ft.type=Q,Ft.texture=Ot)}function Ze(){let Q=ot[W];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Ae(){try{n.compressedTexImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function R(){try{n.texSubImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function lt(){try{n.texSubImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function Ct(){try{n.texStorage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function Dt(){try{n.texStorage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function xt(){try{n.texImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function St(){try{n.texImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function Rt(Q){return g[Q]!==void 0?g[Q]:n.getParameter(Q)}function Yt(Q,Ot){g[Q]!==Ot&&(n.pixelStorei(Q,Ot),g[Q]=Ot)}function Y(Q){kt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),kt.copy(Q))}function Lt(Q){Nt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),Nt.copy(Q))}function qt(Q,Ot){let yt=f.get(Ot);yt===void 0&&(yt=new WeakMap,f.set(Ot,yt));let Ft=yt.get(Q);Ft===void 0&&(Ft=n.getUniformBlockIndex(Ot,Q.name),yt.set(Q,Ft))}function Kt(Q,Ot){let Ft=f.get(Ot).get(Q);a.get(Ot)!==Ft&&(n.uniformBlockBinding(Ot,Ft,Q.__bindingPointIndex),a.set(Ot,Ft))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},W=null,ot={},p={},x=new WeakMap,_=[],b=null,y=!1,v=null,A=null,E=null,S=null,I=null,T=null,C=null,w=new oe(0,0,0),N=0,F=!1,U=null,G=null,H=null,B=null,q=null,kt.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:pt,disable:Pt,bindFramebuffer:ee,drawBuffers:Ut,useProgram:te,setBlending:fe,setMaterial:Se,setFlipSided:de,setCullFace:Te,setLineWidth:Oe,setPolygonOffset:Ke,setScissorTest:Fe,activeTexture:Ve,bindTexture:nt,unbindTexture:Ze,compressedTexImage2D:Ae,compressedTexImage3D:V,texImage2D:xt,texImage3D:St,pixelStorei:Yt,getParameter:Rt,updateUBOMapping:qt,uniformBlockBinding:Kt,texStorage2D:Ct,texStorage3D:Dt,texSubImage2D:R,texSubImage3D:lt,compressedTexSubImage2D:ut,compressedTexSubImage3D:mt,scissor:Y,viewport:Lt,reset:le}}function _b(n,t,e,i,s,o,c){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new jt,d=new WeakMap,g=new Set,p,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(V,R){return _?new OffscreenCanvas(V,R):bo("canvas")}function y(V,R,lt){let ut=1,mt=Ae(V);if((mt.width>lt||mt.height>lt)&&(ut=lt/Math.max(mt.width,mt.height)),ut<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Ct=Math.floor(ut*mt.width),Dt=Math.floor(ut*mt.height);p===void 0&&(p=b(Ct,Dt));let xt=R?b(Ct,Dt):p;return xt.width=Ct,xt.height=Dt,xt.getContext("2d").drawImage(V,0,0,Ct,Dt),ne("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Ct+"x"+Dt+")."),xt}else return"data"in V&&ne("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),V;return V}function v(V){return V.generateMipmaps}function A(V){n.generateMipmap(V)}function E(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(V,R,lt,ut,mt,Ct=!1){if(V!==null){if(n[V]!==void 0)return n[V];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Dt;ut&&(Dt=t.get("EXT_texture_norm16"),Dt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=R;if(R===n.RED&&(lt===n.FLOAT&&(xt=n.R32F),lt===n.HALF_FLOAT&&(xt=n.R16F),lt===n.UNSIGNED_BYTE&&(xt=n.R8),lt===n.UNSIGNED_SHORT&&Dt&&(xt=Dt.R16_EXT),lt===n.SHORT&&Dt&&(xt=Dt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.R8UI),lt===n.UNSIGNED_SHORT&&(xt=n.R16UI),lt===n.UNSIGNED_INT&&(xt=n.R32UI),lt===n.BYTE&&(xt=n.R8I),lt===n.SHORT&&(xt=n.R16I),lt===n.INT&&(xt=n.R32I)),R===n.RG&&(lt===n.FLOAT&&(xt=n.RG32F),lt===n.HALF_FLOAT&&(xt=n.RG16F),lt===n.UNSIGNED_BYTE&&(xt=n.RG8),lt===n.UNSIGNED_SHORT&&Dt&&(xt=Dt.RG16_EXT),lt===n.SHORT&&Dt&&(xt=Dt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.RG8UI),lt===n.UNSIGNED_SHORT&&(xt=n.RG16UI),lt===n.UNSIGNED_INT&&(xt=n.RG32UI),lt===n.BYTE&&(xt=n.RG8I),lt===n.SHORT&&(xt=n.RG16I),lt===n.INT&&(xt=n.RG32I)),R===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),lt===n.UNSIGNED_INT&&(xt=n.RGB32UI),lt===n.BYTE&&(xt=n.RGB8I),lt===n.SHORT&&(xt=n.RGB16I),lt===n.INT&&(xt=n.RGB32I)),R===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),lt===n.UNSIGNED_INT&&(xt=n.RGBA32UI),lt===n.BYTE&&(xt=n.RGBA8I),lt===n.SHORT&&(xt=n.RGBA16I),lt===n.INT&&(xt=n.RGBA32I)),R===n.RGB&&(lt===n.UNSIGNED_SHORT&&Dt&&(xt=Dt.RGB16_EXT),lt===n.SHORT&&Dt&&(xt=Dt.RGB16_SNORM_EXT),lt===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),R===n.RGBA){let St=Ct?_o:Me.getTransfer(mt);lt===n.FLOAT&&(xt=n.RGBA32F),lt===n.HALF_FLOAT&&(xt=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(xt=St===Ie?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT&&Dt&&(xt=Dt.RGBA16_EXT),lt===n.SHORT&&Dt&&(xt=Dt.RGBA16_SNORM_EXT),lt===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function I(V,R){let lt;return V?R===null||R===si||R===br?lt=n.DEPTH24_STENCIL8:R===ri?lt=n.DEPTH32F_STENCIL8:R===_r&&(lt=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===si||R===br?lt=n.DEPTH_COMPONENT24:R===ri?lt=n.DEPTH_COMPONENT32F:R===_r&&(lt=n.DEPTH_COMPONENT16),lt}function T(V,R){return v(V)===!0||V.isFramebufferTexture&&V.minFilter!==cn&&V.minFilter!==dn?Math.log2(Math.max(R.width,R.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?R.mipmaps.length:1}function C(V){let R=V.target;R.removeEventListener("dispose",C),N(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&g.delete(R)}function w(V){let R=V.target;R.removeEventListener("dispose",w),U(R)}function N(V){let R=i.get(V);if(R.__webglInit===void 0)return;let lt=V.source,ut=x.get(lt);if(ut){let mt=ut[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&F(V),Object.keys(ut).length===0&&x.delete(lt)}i.remove(V)}function F(V){let R=i.get(V);n.deleteTexture(R.__webglTexture);let lt=V.source,ut=x.get(lt);delete ut[R.__cacheKey],c.memory.textures--}function U(V){let R=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(R.__webglFramebuffer[ut]))for(let mt=0;mt<R.__webglFramebuffer[ut].length;mt++)n.deleteFramebuffer(R.__webglFramebuffer[ut][mt]);else n.deleteFramebuffer(R.__webglFramebuffer[ut]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ut])}else{if(Array.isArray(R.__webglFramebuffer))for(let ut=0;ut<R.__webglFramebuffer.length;ut++)n.deleteFramebuffer(R.__webglFramebuffer[ut]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ut=0;ut<R.__webglColorRenderbuffer.length;ut++)R.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ut]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let lt=V.textures;for(let ut=0,mt=lt.length;ut<mt;ut++){let Ct=i.get(lt[ut]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),c.memory.textures--),i.remove(lt[ut])}i.remove(V)}let G=0;function H(){G=0}function B(){return G}function q(V){G=V}function j(){let V=G;return V>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,V}function st(V){let R=[];return R.push(V.wrapS),R.push(V.wrapT),R.push(V.wrapR||0),R.push(V.magFilter),R.push(V.minFilter),R.push(V.anisotropy),R.push(V.internalFormat),R.push(V.format),R.push(V.type),R.push(V.generateMipmaps),R.push(V.premultiplyAlpha),R.push(V.flipY),R.push(V.unpackAlignment),R.push(V.colorSpace),R.join()}function k(V,R){let lt=i.get(V);if(V.isVideoTexture&&nt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&lt.__version!==V.version){let ut=V.image;if(ut===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(lt,V,R);return}}else V.isExternalTexture&&(lt.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+R)}function J(V,R){let lt=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&lt.__version!==V.version){Pt(lt,V,R);return}else V.isExternalTexture&&(lt.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+R)}function W(V,R){let lt=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&lt.__version!==V.version){Pt(lt,V,R);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+R)}function ot(V,R){let lt=i.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&lt.__version!==V.version){ee(lt,V,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+R)}let _t={[el]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},bt={[cn]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Il]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},kt={[Zd]:n.NEVER,[tp]:n.ALWAYS,[Jd]:n.LESS,[pc]:n.LEQUAL,[jd]:n.EQUAL,[mc]:n.GEQUAL,[Kd]:n.GREATER,[Qd]:n.NOTEQUAL};function Nt(V,R){if(R.type===ri&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===dn||R.magFilter===Il||R.magFilter===qo||R.magFilter===Qi||R.minFilter===dn||R.minFilter===Il||R.minFilter===qo||R.minFilter===Qi)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,_t[R.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,_t[R.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,_t[R.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,bt[R.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,bt[R.minFilter]),R.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,kt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===cn||R.minFilter!==qo&&R.minFilter!==Qi||R.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Xt(V,R){let lt=!1;V.__webglInit===void 0&&(V.__webglInit=!0,R.addEventListener("dispose",C));let ut=R.source,mt=x.get(ut);mt===void 0&&(mt={},x.set(ut,mt));let Ct=st(R);if(Ct!==V.__cacheKey){mt[Ct]===void 0&&(mt[Ct]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,lt=!0),mt[Ct].usedTimes++;let Dt=mt[V.__cacheKey];Dt!==void 0&&(mt[V.__cacheKey].usedTimes--,Dt.usedTimes===0&&F(R)),V.__cacheKey=Ct,V.__webglTexture=mt[Ct].texture}return lt}function dt(V,R,lt){return Math.floor(Math.floor(V/lt)/R)}function pt(V,R,lt,ut){let Ct=V.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,lt,ut,R.data);else{Ct.sort((Yt,Y)=>Yt.start-Y.start);let Dt=0;for(let Yt=1;Yt<Ct.length;Yt++){let Y=Ct[Dt],Lt=Ct[Yt],qt=Y.start+Y.count,Kt=dt(Lt.start,R.width,4),le=dt(Y.start,R.width,4);Lt.start<=qt+1&&Kt===le&&dt(Lt.start+Lt.count-1,R.width,4)===Kt?Y.count=Math.max(Y.count,Lt.start+Lt.count-Y.start):(++Dt,Ct[Dt]=Lt)}Ct.length=Dt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),St=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Yt=0,Y=Ct.length;Yt<Y;Yt++){let Lt=Ct[Yt],qt=Math.floor(Lt.start/4),Kt=Math.ceil(Lt.count/4),le=qt%R.width,Q=Math.floor(qt/R.width),Ot=Kt,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,le),e.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,le,Q,Ot,yt,lt,ut,R.data)}V.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Pt(V,R,lt){let ut=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ut=n.TEXTURE_3D);let mt=Xt(V,R),Ct=R.source;e.bindTexture(ut,V.__webglTexture,n.TEXTURE0+lt);let Dt=i.get(Ct);if(Ct.version!==Dt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+lt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let yt=Me.getPrimaries(Me.workingColorSpace),Ft=R.colorSpace===Ri?null:Me.getPrimaries(R.colorSpace),zt=R.colorSpace===Ri||yt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let St=y(R.image,!1,s.maxTextureSize);St=Ze(R,St);let Rt=o.convert(R.format,R.colorSpace),Yt=o.convert(R.type),Y=S(R.internalFormat,Rt,Yt,R.normalized,R.colorSpace,R.isVideoTexture);Nt(ut,R);let Lt,qt=R.mipmaps,Kt=R.isVideoTexture!==!0,le=Dt.__version===void 0||mt===!0,Q=Ct.dataReady,Ot=T(R,St);if(R.isDepthTexture)Y=I(R.format===ts,R.type),le&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Y,St.width,St.height):e.texImage2D(n.TEXTURE_2D,0,Y,St.width,St.height,0,Rt,Yt,null));else if(R.isDataTexture)if(qt.length>0){Kt&&le&&e.texStorage2D(n.TEXTURE_2D,Ot,Y,qt[0].width,qt[0].height);for(let yt=0,Ft=qt.length;yt<Ft;yt++)Lt=qt[yt],Kt?Q&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Rt,Yt,Lt.data):e.texImage2D(n.TEXTURE_2D,yt,Y,Lt.width,Lt.height,0,Rt,Yt,Lt.data);R.generateMipmaps=!1}else Kt?(le&&e.texStorage2D(n.TEXTURE_2D,Ot,Y,St.width,St.height),Q&&pt(R,St,Rt,Yt)):e.texImage2D(n.TEXTURE_2D,0,Y,St.width,St.height,0,Rt,Yt,St.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Kt&&le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Y,qt[0].width,qt[0].height,St.depth);for(let yt=0,Ft=qt.length;yt<Ft;yt++)if(Lt=qt[yt],R.format!==Yn)if(Rt!==null)if(Kt){if(Q)if(R.layerUpdates.size>0){let zt=hu(Lt.width,Lt.height,R.format,R.type);for(let wt of R.layerUpdates){let Zt=Lt.data.subarray(wt*zt/Lt.data.BYTES_PER_ELEMENT,(wt+1)*zt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,wt,Lt.width,Lt.height,1,Rt,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Lt.width,Lt.height,St.depth,Rt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Y,Lt.width,Lt.height,St.depth,0,Lt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?Q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Lt.width,Lt.height,St.depth,Rt,Yt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Y,Lt.width,Lt.height,St.depth,0,Rt,Yt,Lt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Kt&&le&&e.texStorage2D(n.TEXTURE_2D,Ot,Y,qt[0].width,qt[0].height);for(let yt=0,Ft=qt.length;yt<Ft;yt++)Lt=qt[yt],R.format!==Yn?Rt!==null?Kt?Q&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Rt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Y,Lt.width,Lt.height,0,Lt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?Q&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Rt,Yt,Lt.data):e.texImage2D(n.TEXTURE_2D,yt,Y,Lt.width,Lt.height,0,Rt,Yt,Lt.data)}else if(R.isDataArrayTexture)if(Kt){if(le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Y,St.width,St.height,St.depth),Q)if(R.layerUpdates.size>0){let yt=hu(St.width,St.height,R.format,R.type);for(let Ft of R.layerUpdates){let zt=St.data.subarray(Ft*yt/St.data.BYTES_PER_ELEMENT,(Ft+1)*yt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,St.width,St.height,1,Rt,Yt,zt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Rt,Yt,St.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,St.width,St.height,St.depth,0,Rt,Yt,St.data);else if(R.isData3DTexture)Kt?(le&&e.texStorage3D(n.TEXTURE_3D,Ot,Y,St.width,St.height,St.depth),Q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Rt,Yt,St.data)):e.texImage3D(n.TEXTURE_3D,0,Y,St.width,St.height,St.depth,0,Rt,Yt,St.data);else if(R.isFramebufferTexture){if(le)if(Kt)e.texStorage2D(n.TEXTURE_2D,Ot,Y,St.width,St.height);else{let yt=St.width,Ft=St.height;for(let zt=0;zt<Ot;zt++)e.texImage2D(n.TEXTURE_2D,zt,Y,yt,Ft,0,Rt,Yt,null),yt>>=1,Ft>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let yt=n.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),St.parentNode!==yt){yt.appendChild(St),g.add(R),yt.onpaint=Ft=>{let zt=Ft.changedElements;for(let wt of g)zt.includes(wt.image)&&(wt.needsUpdate=!0)},yt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,St);else{let zt=n.RGBA,wt=n.RGBA,Zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,zt,wt,Zt,St)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(qt.length>0){if(Kt&&le){let yt=Ae(qt[0]);e.texStorage2D(n.TEXTURE_2D,Ot,Y,yt.width,yt.height)}for(let yt=0,Ft=qt.length;yt<Ft;yt++)Lt=qt[yt],Kt?Q&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Rt,Yt,Lt):e.texImage2D(n.TEXTURE_2D,yt,Y,Rt,Yt,Lt);R.generateMipmaps=!1}else if(Kt){if(le){let yt=Ae(St);e.texStorage2D(n.TEXTURE_2D,Ot,Y,yt.width,yt.height)}Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Yt,St)}else e.texImage2D(n.TEXTURE_2D,0,Y,Rt,Yt,St);v(R)&&A(ut),Dt.__version=Ct.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function ee(V,R,lt){if(R.image.length!==6)return;let ut=Xt(V,R),mt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+lt);let Ct=i.get(mt);if(mt.version!==Ct.__version||ut===!0){e.activeTexture(n.TEXTURE0+lt);let Dt=Me.getPrimaries(Me.workingColorSpace),xt=R.colorSpace===Ri?null:Me.getPrimaries(R.colorSpace),St=R.colorSpace===Ri||Dt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Rt=R.isCompressedTexture||R.image[0].isCompressedTexture,Yt=R.image[0]&&R.image[0].isDataTexture,Y=[];for(let wt=0;wt<6;wt++)!Rt&&!Yt?Y[wt]=y(R.image[wt],!0,s.maxCubemapSize):Y[wt]=Yt?R.image[wt].image:R.image[wt],Y[wt]=Ze(R,Y[wt]);let Lt=Y[0],qt=o.convert(R.format,R.colorSpace),Kt=o.convert(R.type),le=S(R.internalFormat,qt,Kt,R.normalized,R.colorSpace),Q=R.isVideoTexture!==!0,Ot=Ct.__version===void 0||ut===!0,yt=mt.dataReady,Ft=T(R,Lt);Nt(n.TEXTURE_CUBE_MAP,R);let zt;if(Rt){Q&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,le,Lt.width,Lt.height);for(let wt=0;wt<6;wt++){zt=Y[wt].mipmaps;for(let Zt=0;Zt<zt.length;Zt++){let Gt=zt[Zt];R.format!==Yn?qt!==null?Q?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,0,0,Gt.width,Gt.height,qt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,le,Gt.width,Gt.height,0,Gt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,0,0,Gt.width,Gt.height,qt,Kt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,le,Gt.width,Gt.height,0,qt,Kt,Gt.data)}}}else{if(zt=R.mipmaps,Q&&Ot){zt.length>0&&Ft++;let wt=Ae(Y[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,le,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Yt){Q?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Y[wt].width,Y[wt].height,qt,Kt,Y[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,le,Y[wt].width,Y[wt].height,0,qt,Kt,Y[wt].data);for(let Zt=0;Zt<zt.length;Zt++){let _e=zt[Zt].image[wt].image;Q?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,0,0,_e.width,_e.height,qt,Kt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,le,_e.width,_e.height,0,qt,Kt,_e.data)}}else{Q?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,qt,Kt,Y[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,le,qt,Kt,Y[wt]);for(let Zt=0;Zt<zt.length;Zt++){let Gt=zt[Zt];Q?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,0,0,qt,Kt,Gt.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,le,qt,Kt,Gt.image[wt])}}}v(R)&&A(n.TEXTURE_CUBE_MAP),Ct.__version=mt.version,R.onUpdate&&R.onUpdate(R)}V.__version=R.version}function Ut(V,R,lt,ut,mt,Ct){let Dt=o.convert(lt.format,lt.colorSpace),xt=o.convert(lt.type),St=S(lt.internalFormat,Dt,xt,lt.normalized,lt.colorSpace),Rt=i.get(R),Yt=i.get(lt);if(Yt.__renderTarget=R,!Rt.__hasExternalTextures){let Y=Math.max(1,R.width>>Ct),Lt=Math.max(1,R.height>>Ct);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Ct,St,Y,Lt,R.depth,0,Dt,xt,null):e.texImage2D(mt,Ct,St,Y,Lt,0,Dt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),Ve(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,mt,Yt.__webglTexture,0,Fe(R)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,mt,Yt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(V,R,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,V),R.depthBuffer){let ut=R.depthTexture,mt=ut&&ut.isDepthTexture?ut.type:null,Ct=I(R.stencilBuffer,mt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(R),Ct,R.width,R.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(R),Ct,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,V)}else{let ut=R.textures;for(let mt=0;mt<ut.length;mt++){let Ct=ut[mt],Dt=o.convert(Ct.format,Ct.colorSpace),xt=o.convert(Ct.type),St=S(Ct.internalFormat,Dt,xt,Ct.normalized,Ct.colorSpace);Ve(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(R),St,R.width,R.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(R),St,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,St,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(V,R,lt){let ut=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(R.depthTexture);if(mt.__renderTarget=R,(!mt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ut){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,R.depthTexture.addEventListener("dispose",C)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,R.depthTexture);let Rt=o.convert(R.depthTexture.format),Yt=o.convert(R.depthTexture.type),Y;R.depthTexture.format===mi?Y=n.DEPTH_COMPONENT24:R.depthTexture.format===ts&&(Y=n.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Y,R.width,R.height,0,Rt,Yt,null)}}else k(R.depthTexture,0);let Ct=mt.__webglTexture,Dt=Fe(R),xt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+lt:n.TEXTURE_2D,St=R.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===mi)Ve(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,xt,Ct,0,Dt):n.framebufferTexture2D(n.FRAMEBUFFER,St,xt,Ct,0);else if(R.depthTexture.format===ts)Ve(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,xt,Ct,0,Dt):n.framebufferTexture2D(n.FRAMEBUFFER,St,xt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(V){let R=i.get(V),lt=V.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==V.depthTexture){let ut=V.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ut){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ut.removeEventListener("dispose",mt)};ut.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=ut}if(V.depthTexture&&!R.__autoAllocateDepthBuffer)if(lt)for(let ut=0;ut<6;ut++)De(R.__webglFramebuffer[ut],V,ut);else{let ut=V.texture.mipmaps;ut&&ut.length>0?De(R.__webglFramebuffer[0],V,0):De(R.__webglFramebuffer,V,0)}else if(lt){R.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ut]),R.__webglDepthbuffer[ut]===void 0)R.__webglDepthbuffer[ut]=n.createRenderbuffer(),te(R.__webglDepthbuffer[ut],V,!1);else{let mt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=R.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Ct)}}else{let ut=V.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),te(R.__webglDepthbuffer,V,!1);else{let mt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(V,R,lt){let ut=i.get(V);R!==void 0&&Ut(ut.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&se(V)}function Se(V){let R=V.texture,lt=i.get(V),ut=i.get(R);V.addEventListener("dispose",w);let mt=V.textures,Ct=V.isWebGLCubeRenderTarget===!0,Dt=mt.length>1;if(Dt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=R.version,c.memory.textures++),Ct){lt.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer[xt]=[];for(let St=0;St<R.mipmaps.length;St++)lt.__webglFramebuffer[xt][St]=n.createFramebuffer()}else lt.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){lt.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)lt.__webglFramebuffer[xt]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let xt=0,St=mt.length;xt<St;xt++){let Rt=i.get(mt[xt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),c.memory.textures++)}if(V.samples>0&&Ve(V)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let xt=0;xt<mt.length;xt++){let St=mt[xt];lt.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[xt]);let Rt=o.convert(St.format,St.colorSpace),Yt=o.convert(St.type),Y=S(St.internalFormat,Rt,Yt,St.normalized,St.colorSpace,V.isXRRenderTarget===!0),Lt=Fe(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Y,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),te(lt.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0)for(let St=0;St<R.mipmaps.length;St++)Ut(lt.__webglFramebuffer[xt][St],V,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,St);else Ut(lt.__webglFramebuffer[xt],V,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);v(R)&&A(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let xt=0,St=mt.length;xt<St;xt++){let Rt=mt[xt],Yt=i.get(Rt),Y=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Y=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,Yt.__webglTexture),Nt(Y,Rt),Ut(lt.__webglFramebuffer,V,Rt,n.COLOR_ATTACHMENT0+xt,Y,0),v(Rt)&&A(Y)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(xt=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ut.__webglTexture),Nt(xt,R),R.mipmaps&&R.mipmaps.length>0)for(let St=0;St<R.mipmaps.length;St++)Ut(lt.__webglFramebuffer[St],V,R,n.COLOR_ATTACHMENT0,xt,St);else Ut(lt.__webglFramebuffer,V,R,n.COLOR_ATTACHMENT0,xt,0);v(R)&&A(xt),e.unbindTexture()}V.depthBuffer&&se(V)}function de(V){let R=V.textures;for(let lt=0,ut=R.length;lt<ut;lt++){let mt=R[lt];if(v(mt)){let Ct=E(V),Dt=i.get(mt).__webglTexture;e.bindTexture(Ct,Dt),A(Ct),e.unbindTexture()}}}let Te=[],Oe=[];function Ke(V){if(V.samples>0){if(Ve(V)===!1){let R=V.textures,lt=V.width,ut=V.height,mt=n.COLOR_BUFFER_BIT,Ct=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(V),xt=R.length>1;if(xt)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let St=V.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let Yt=i.get(R[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,lt,ut,0,0,lt,ut,mt,n.NEAREST),a===!0&&(Te.length=0,Oe.length=0,Te.push(n.COLOR_ATTACHMENT0+Rt),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&(Te.push(Ct),Oe.push(Ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let Yt=i.get(R[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&a){let R=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Fe(V){return Math.min(s.maxSamples,V.samples)}function Ve(V){let R=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function nt(V){let R=c.render.frame;d.get(V)!==R&&(d.set(V,R),V.update())}function Ze(V,R){let lt=V.colorSpace,ut=V.format,mt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||lt!==vo&&lt!==Ri&&(Me.getTransfer(lt)===Ie?(ut!==Yn||mt!==Pn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",lt)),R}function Ae(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(f.width=V.naturalWidth||V.width,f.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(f.width=V.displayWidth,f.height=V.displayHeight):(f.width=V.width,f.height=V.height),f}this.allocateTextureUnit=j,this.resetTextureUnits=H,this.getTextureUnits=B,this.setTextureUnits=q,this.setTexture2D=k,this.setTexture2DArray=J,this.setTexture3D=W,this.setTextureCube=ot,this.rebindTextures=fe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function bb(n,t){function e(i,s=Ri){let o,c=Me.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===jh)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===Yn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===es)return n.RG;if(i===Ol)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Zo||i===Jo||i===jo||i===Ko)if(c===Ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Zo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Zo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Bl||i===kl||i===zl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ul)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Hl||i===Gl||i===Xl||i===Wl||i===Qo||i===Yl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Vl||i===Hl)return c===Ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Gl)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xl)return o.COMPRESSED_R11_EAC;if(i===Wl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Qo)return o.COMPRESSED_RG11_EAC;if(i===Yl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$l||i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===$l)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return c===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===lc||i===cc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ac)return c===Ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===ta||i===fc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===hc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Eb(n,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,au(n)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,A,E,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(y,v):v.isMeshLambertMaterial?(o(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(y,v),g(y,v)):v.isMeshPhongMaterial?(o(y,v),d(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(y,v),p(y,v),v.isMeshPhysicalMaterial&&x(y,v,S)):v.isMeshMatcapMaterial?(o(y,v),_(y,v)):v.isMeshDepthMaterial?o(y,v):v.isMeshDistanceMaterial?(o(y,v),b(y,v)):v.isMeshNormalMaterial?o(y,v):v.isLineBasicMaterial?(c(y,v),v.isLineDashedMaterial&&l(y,v)):v.isPointsMaterial?a(y,v,A,E):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Tn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Tn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let A=t.get(v),E=A.envMap,S=A.envMapRotation;E&&(y.envMap.value=E,y.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Vp),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function c(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function l(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function a(y,v,A,E){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*A,y.scale.value=E*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function d(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function p(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function x(y,v,A){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,v){v.matcap&&(y.matcap.value=v.matcap)}function b(y,v){let A=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tb(n,t,e,i){let s={},o={},c=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,I){let T=I.program;i.uniformBlockBinding(S,T)}function f(S,I){let T=s[S.id];T===void 0&&(y(S),T=d(S),s[S.id]=T,S.addEventListener("dispose",A));let C=I.program;i.updateUBOMapping(S,C);let w=t.render.frame;o[S.id]!==w&&(p(S),o[S.id]=w)}function d(S){let I=g();S.__bindingPointIndex=I;let T=n.createBuffer(),C=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,T),T}function g(){for(let S=0;S<l;S++)if(c.indexOf(S)===-1)return c.push(S),S;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let I=s[S.id],T=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let w=0,N=T.length;w<N;w++){let F=T[w];if(Array.isArray(F))for(let U=0,G=F.length;U<G;U++)x(F[U],w,U,C);else x(F,w,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,I,T,C){if(b(S,I,T,C)===!0){let w=S.__offset,N=S.value;if(Array.isArray(N)){let F=0;for(let U=0;U<N.length;U++){let G=N[U],H=v(G);_(G,S.__data,F),typeof G!="number"&&typeof G!="boolean"&&!G.isMatrix3&&!ArrayBuffer.isView(G)&&(F+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(N,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function _(S,I,T){typeof S=="number"||typeof S=="boolean"?I[0]=S:S.isMatrix3?(I[0]=S.elements[0],I[1]=S.elements[1],I[2]=S.elements[2],I[3]=0,I[4]=S.elements[3],I[5]=S.elements[4],I[6]=S.elements[5],I[7]=0,I[8]=S.elements[6],I[9]=S.elements[7],I[10]=S.elements[8],I[11]=0):ArrayBuffer.isView(S)?I.set(new S.constructor(S.buffer,S.byteOffset,I.length)):S.toArray(I,T)}function b(S,I,T,C){let w=S.value,N=I+"_"+T;if(C[N]===void 0)return typeof w=="number"||typeof w=="boolean"?C[N]=w:ArrayBuffer.isView(w)?C[N]=w.slice():C[N]=w.clone(),!0;{let F=C[N];if(typeof w=="number"||typeof w=="boolean"){if(F!==w)return C[N]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(F.equals(w)===!1)return F.copy(w),!0}}return!1}function y(S){let I=S.uniforms,T=0,C=16;for(let N=0,F=I.length;N<F;N++){let U=Array.isArray(I[N])?I[N]:[I[N]];for(let G=0,H=U.length;G<H;G++){let B=U[G],q=Array.isArray(B.value)?B.value:[B.value];for(let j=0,st=q.length;j<st;j++){let k=q[j],J=v(k),W=T%C,ot=W%J.boundary,_t=W+ot;T+=ot,_t!==0&&C-_t<J.storage&&(T+=C-_t),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=T,T+=J.storage}}}let w=T%C;return w>0&&(T+=C-w),S.__size=T,S.__cache={},this}function v(S){let I={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(I.boundary=4,I.storage=4):S.isVector2?(I.boundary=8,I.storage=8):S.isVector3||S.isColor?(I.boundary=16,I.storage=12):S.isVector4?(I.boundary=16,I.storage=16):S.isMatrix3?(I.boundary=48,I.storage=48):S.isMatrix4?(I.boundary=64,I.storage=64):S.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(I.boundary=16,I.storage=S.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",S),I}function A(S){let I=S.target;I.removeEventListener("dispose",A);let T=c.indexOf(I.__bindingPointIndex);c.splice(T,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function E(){for(let S in s)n.deleteBuffer(s[S]);c=[],s={},o={}}return{bind:a,update:f,dispose:E}}function Cb(){return yi===null&&(yi=new ll(Ab,16,16,es,oi),yi.name="DFG_LUT",yi.minFilter=dn,yi.magFilter=dn,yi.wrapS=pi,yi.wrapT=pi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Vg,Hg,Gg,Xg,Wg,Yg,$g,qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,Bx,kx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,_y,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,By,ky,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,_v,pe,Vt,vi,gc,bv,Fp,Sr,Av,Cv,Pv,ea,pp,fu,du,pu,mu,Iv,Cs,yc,vc,Vv,Up,yu,Bp,kp,zp,yp,vp,_p,bp,Mp,vu,_u,bu,gu,wr,I_,R_,Ep,O_,xc,V_,H_,X_,Y_,q_,J_,K_,nb,Su,wu,hb,pb,mb,gb,xb,Dp,na,xu,Mb,Sb,Eu,Tu,wb,Vp,Ab,yi,_c,sa=ce(()=>{uu();uu();Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tx=`#ifdef USE_IRIDESCENCE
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
#endif`,ex=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,kx=`uniform sampler2D dfgLUT;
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
}`,zx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ey=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,by=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,My=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ty=`float getShadowMask() {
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
}`,Ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hy=`uniform sampler2D t2D;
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Zy=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Vg,alphahash_pars_fragment:Hg,alphamap_fragment:Gg,alphamap_pars_fragment:Xg,alphatest_fragment:Wg,alphatest_pars_fragment:Yg,aomap_fragment:$g,aomap_pars_fragment:qg,batching_pars_vertex:Zg,batching_vertex:Jg,begin_vertex:jg,beginnormal_vertex:Kg,bsdfs:Qg,iridescence_fragment:tx,bumpmap_pars_fragment:ex,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:lx,color_vertex:cx,common:hx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:yx,envmap_fragment:vx,envmap_common_pars_fragment:_x,envmap_pars_fragment:bx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Nx,envmap_vertex:Sx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Px,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Rx,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Bx,lights_physical_pars_fragment:kx,lights_fragment_begin:zx,lights_fragment_maps:Vx,lights_fragment_end:Hx,lightprobes_pars_fragment:Gx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:$x,map_fragment:qx,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:jx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:ty,morphcolor_vertex:ey,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:oy,normal_pars_fragment:ay,normal_pars_vertex:ly,normal_vertex:cy,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:fy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:xy,project_vertex:yy,dithering_fragment:vy,dithering_pars_fragment:_y,roughnessmap_fragment:by,roughnessmap_pars_fragment:My,shadowmap_pars_fragment:Sy,shadowmap_pars_vertex:wy,shadowmap_vertex:Ey,shadowmask_pars_fragment:Ty,skinbase_vertex:Ay,skinning_pars_vertex:Cy,skinning_vertex:Py,skinnormal_vertex:Iy,specularmap_fragment:Ry,specularmap_pars_fragment:Ly,tonemapping_fragment:Ny,tonemapping_pars_fragment:Dy,transmission_fragment:Oy,transmission_pars_fragment:Fy,uv_pars_fragment:Uy,uv_pars_vertex:By,uv_vertex:ky,worldpos_vertex:zy,background_vert:Vy,background_frag:Hy,backgroundCube_vert:Gy,backgroundCube_frag:Xy,cube_vert:Wy,cube_frag:Yy,depth_vert:$y,depth_frag:qy,distance_vert:Zy,distance_frag:Jy,equirect_vert:jy,equirect_frag:Ky,linedashed_vert:Qy,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:ov,meshnormal_vert:av,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:xv,shadow_frag:yv,sprite_vert:vv,sprite_frag:_v},Vt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},vi={basic:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:vn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:vn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:vn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:vn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:vn([Vt.points,Vt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:vn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:vn([Vt.common,Vt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:vn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:vn([Vt.sprite,Vt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:vn([Vt.common,Vt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:vn([Vt.lights,Vt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};vi.physical={uniforms:vn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};gc={r:0,b:0,g:0},bv=new Le,Fp=new ue;Fp.set(-1,0,0,0,1,0,0,0,1);Sr=4,Av=6,Cv=20,Pv=256,ea=new mr,pp=new oe,fu=null,du=0,pu=0,mu=!1,Iv=new K,Cs=new K,yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:c=256,position:l=Iv}=o;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:oi,format:Yn,colorSpace:vo,depthBuffer:!1},s=mp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Rv(o)),this._blurMaterial=Nv(o,t,e),this._ggxMaterial=Lv(o,t,e)}return s}_compileMaterial(t){let e=new Ee(new Ge,t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,i,s,o){let a=new xn(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,x=g.toneMapping;g.getClearColor(pp),g.toneMapping=ii,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ee(new Xi,new Fn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,y=b.material,v=!1,A=t.background;A?A.isColor&&(y.color.copy(A),t.background=null,v=!0):(y.color.copy(pp),v=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(a.up.set(0,f[E],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+d[E],o.y,o.z)):S===1?(a.up.set(0,0,f[E]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+d[E],o.z)):(a.up.set(0,f[E],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+d[E]));let I=this._cubeSize;Mr(s,S*I,E>2?I:0,I,I),g.setRenderTarget(s),v&&g.render(b,a),g.render(t,a)}g.toneMapping=x,g.autoClear=p,t.background=A}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ki||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let l=o.uniforms;l.envMap.value=t;let a=this._cubeSize;Mr(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(c,ea)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,l=this._lodMeshes[i];l.material=c;let a=c.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(f*f-d*d),p=f*1.25,x=g*p,{_lodMax:_}=this,b=this._sizeLods[i],y=3*b*(i>_-Sr?i-_+Sr:0),v=4*(this._cubeSize-b);a.envMap.value=t.texture,a.roughness.value=x,a.mipInt.value=_-e,Mr(o,y,v,3*b,2*b),s.setRenderTarget(o),s.render(l,ea),a.envMap.value=o.texture,a.roughness.value=0,a.mipInt.value=_-i,Mr(t,y,v,3*b,2*b),s.setRenderTarget(t),s.render(l,ea)}_blur(t,e,i,s){let o=this._pingPongRenderTarget,c=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,c),this._blurPass(o,t,i,i,c)}_blurPass(t,e,i,s,o){let c=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let f=l.uniforms;f.envMap.value=t.texture,f.sigma.value=o,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],g=3*d*(s>this._lodMax-Sr?s-this._lodMax+Sr:0),p=4*(this._cubeSize-d);Mr(e,g,p,3*d,2*d),c.setRenderTarget(e),c.render(a,ea)}};vc=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),o=new Un({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:xi});o.uniforms.tEquirect.value=e;let c=new Ee(s,o),l=e.minFilter;return e.minFilter===Qi&&(e.minFilter=dn),new Tl(1,10,this).update(t,c),e.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,s);t.setRenderTarget(o)}};Vv={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};Up=new wn,yu=new Gi(1,1),Bp=new So,kp=new ol,zp=new Po,yp=[],vp=[],_p=new Float32Array(16),bp=new Float32Array(9),Mp=new Float32Array(4);vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=l_(e.type)}},_u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C_(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let l=s[o];l.setValue(t,e[l.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){let l=t.getActiveUniform(e,c),a=t.getUniformLocation(e,l.name);P_(l,a,this)}let s=[],o=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,c=e.length;o!==c;++o){let l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let c=t[s];c.id in e&&i.push(c)}return i}};I_=37297,R_=0;Ep=new ue;O_={[Hh]:"Linear",[Gh]:"Reinhard",[Xh]:"Cineon",[Wh]:"ACESFilmic",[$h]:"AgX",[qh]:"Neutral",[Yh]:"Custom"};xc=new K;V_=/^[ \t]*#include +<([\w\d./]+)>/gm;H_=new Map;X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Y_={[Yo]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};q_={[Ki]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE",[$o]:"ENVMAP_TYPE_CUBE_UV"};J_={[Es]:"ENVMAP_MODE_REFRACTION"};K_={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};nb=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wu(t),e.set(t,i)),i}},wu=class{constructor(t){this.id=nb++,this.code=t,this.usedTimes=0}};hb=0;pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
}`,gb=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],xb=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Dp=new Le,na=new K,xu=new K;Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:Mb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Fo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends ti{constructor(t,e){super();let i=this,s=null,o=1,c=null,l="local-floor",a=1,f=null,d=null,g=null,p=null,x=null,_=null,b=typeof XRWebGLBinding<"u",y=new Eu,v={},A=e.getContextAttributes(),E=null,S=null,I=[],T=[],C=new jt,w=null,N=null,F=new xn;F.viewport=new We;let U=new xn;U.viewport=new We;let G=[F,U],H=new Al,B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let pt=I[dt];return pt===void 0&&(pt=new hr,I[dt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(dt){let pt=I[dt];return pt===void 0&&(pt=new hr,I[dt]=pt),pt.getGripSpace()},this.getHand=function(dt){let pt=I[dt];return pt===void 0&&(pt=new hr,I[dt]=pt),pt.getHandSpace()};function j(dt){let pt=T.indexOf(dt.inputSource);if(pt===-1)return;let Pt=I[pt];Pt!==void 0&&(Pt.update(dt.inputSource,dt.frame,f||c),Pt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function st(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",k);for(let dt=0;dt<I.length;dt++){let pt=T[dt];pt!==null&&(T[dt]=null,I[dt].disconnect(pt))}B=null,q=null,y.reset();for(let dt in v)delete v[dt];if(t.setRenderTarget(E),x=null,p=null,g=null,s=null,S=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),N!==null){let dt=N.camera;dt.fov=N.fov,dt.zoom=N.zoom,dt.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){o=dt,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){l=dt,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(dt){f=dt},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",st),s.addEventListener("inputsourceschange",k),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,ee=null,Ut=null;A.depth&&(Ut=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=A.stencil?ts:mi,ee=A.stencil?br:si);let te={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:o};g=this.getBinding(),p=g.createProjectionLayer(te),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Cn(p.textureWidth,p.textureHeight,{format:Yn,type:Pn,depthTexture:new Gi(p.textureWidth,p.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Pt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Cn(x.framebufferWidth,x.framebufferHeight,{format:Yn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),f=null,c=await s.requestReferenceSpace(l),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(dt){for(let pt=0;pt<dt.removed.length;pt++){let Pt=dt.removed[pt],ee=T.indexOf(Pt);ee>=0&&(T[ee]=null,I[ee].disconnect(Pt))}for(let pt=0;pt<dt.added.length;pt++){let Pt=dt.added[pt],ee=T.indexOf(Pt);if(ee===-1){for(let te=0;te<I.length;te++)if(te>=T.length){T.push(Pt),ee=te;break}else if(T[te]===null){T[te]=Pt,ee=te;break}if(ee===-1)break}let Ut=I[ee];Ut&&Ut.connect(Pt)}}let J=new K,W=new K;function ot(dt,pt,Pt){J.setFromMatrixPosition(pt.matrixWorld),W.setFromMatrixPosition(Pt.matrixWorld);let ee=J.distanceTo(W),Ut=pt.projectionMatrix.elements,te=Pt.projectionMatrix.elements,De=Ut[14]/(Ut[10]-1),se=Ut[14]/(Ut[10]+1),fe=(Ut[9]+1)/Ut[5],Se=(Ut[9]-1)/Ut[5],de=(Ut[8]-1)/Ut[0],Te=(te[8]+1)/te[0],Oe=De*de,Ke=De*Te,Fe=ee/(-de+Te),Ve=Fe*-de;if(pt.matrixWorld.decompose(dt.position,dt.quaternion,dt.scale),dt.translateX(Ve),dt.translateZ(Fe),dt.matrixWorld.compose(dt.position,dt.quaternion,dt.scale),dt.matrixWorldInverse.copy(dt.matrixWorld).invert(),Ut[10]===-1)dt.projectionMatrix.copy(pt.projectionMatrix),dt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let nt=De+Fe,Ze=se+Fe,Ae=Oe-Ve,V=Ke+(ee-Ve),R=fe*se/Ze*nt,lt=Se*se/Ze*nt;dt.projectionMatrix.makePerspective(Ae,V,R,lt,nt,Ze),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert()}}function _t(dt,pt){pt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(pt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let pt=dt.near,Pt=dt.far;y.texture!==null&&(y.depthNear>0&&(pt=y.depthNear),y.depthFar>0&&(Pt=y.depthFar)),H.near=U.near=F.near=pt,H.far=U.far=F.far=Pt,(B!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),B=H.near,q=H.far),H.layers.mask=dt.layers.mask|6,F.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let ee=dt.parent,Ut=H.cameras;_t(H,ee);for(let te=0;te<Ut.length;te++)_t(Ut[te],ee);Ut.length===2?ot(H,F,U):H.projectionMatrix.copy(F.projectionMatrix),N===null&&dt.isPerspectiveCamera&&(N={camera:dt,fov:dt.fov,zoom:dt.zoom}),bt(dt,H,ee)};function bt(dt,pt,Pt){Pt===null?dt.matrix.copy(pt.matrixWorld):(dt.matrix.copy(Pt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(pt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(pt.projectionMatrix),dt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=ar*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(dt){a=dt,p!==null&&(p.fixedFoveation=dt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=dt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(H)},this.getCameraTexture=function(dt){return v[dt]};let kt=null;function Nt(dt,pt){if(d=pt.getViewerPose(f||c),_=pt,d!==null){let Pt=d.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let ee=!1;Pt.length!==H.cameras.length&&(H.cameras.length=0,ee=!0);for(let se=0;se<Pt.length;se++){let fe=Pt[se],Se=null;if(x!==null)Se=x.getViewport(fe);else{let Te=g.getViewSubImage(p,fe);Se=Te.viewport,se===0&&(t.setRenderTargetTextures(S,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(S))}let de=G[se];de===void 0&&(de=new xn,de.layers.enable(se),de.viewport=new We,G[se]=de),de.matrix.fromArray(fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Se.x,Se.y,Se.width,Se.height),se===0&&(H.matrix.copy(de.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ee===!0&&H.cameras.push(de)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let se=g.getDepthInformation(Pt[0]);se&&se.isValid&&se.texture&&y.init(se,s.renderState)}if(Ut&&Ut.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let se=0;se<Pt.length;se++){let fe=Pt[se].camera;if(fe){let Se=v[fe];Se||(Se=new Ro,v[fe]=Se);let de=g.getCameraImage(fe);Se.sourceTexture=de}}}}for(let Pt=0;Pt<I.length;Pt++){let ee=T[Pt],Ut=I[Pt];ee!==null&&Ut!==void 0&&Ut.update(ee,pt,f||c)}kt&&kt(dt,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Xt=new Op;Xt.setAnimationLoop(Nt),this.setAnimationLoop=function(dt){kt=dt},this.dispose=function(){}}},wb=new Le,Vp=new ue;Vp.set(-1,0,0,0,1,0,0,0,1);Ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;_c=class{constructor(t={}){let{canvas:e=ep(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Pn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=c;let b=x,y=new Set([Fl,Ol,Dl]),v=new Set([Pn,si,_r,br,Ll,Nl]),A=new Uint32Array(4),E=new Int32Array(4),S=new K,I=null,T=null,C=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,U=!1,G=null,H=null,B=null,q=null;this._outputColorSpace=Sn;let j=0,st=0,k=null,J=-1,W=null,ot=new We,_t=new We,bt=null,kt=new oe(0),Nt=0,Xt=e.width,dt=e.height,pt=1,Pt=null,ee=null,Ut=new We(0,0,Xt,dt),te=new We(0,0,Xt,dt),De=!1,se=new fr,fe=!1,Se=!1,de=new Le,Te=new K,Oe=new We,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ve(){return k===null?pt:1}let nt=i;function Ze(L,X){return e.getContext(L,X)}let Ae,V,R,lt,ut,mt,Ct,Dt,xt,St,Rt,Yt,Y,Lt,qt,Kt,le,Q,Ot,yt,Ft,zt,wt;try{let L={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",we,!1),e.addEventListener("webglcontextcreationerror",_n,!1),nt===null){let X="webgl2";if(nt=Ze(X,L),nt===null)throw Ze(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(L){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",_n,!1),ie("WebGLRenderer: "+L.message),L}function Zt(){Ae=new Ov(nt),Ae.init(),Ft=new bb(nt,Ae),V=new Ev(nt,Ae,t,Ft),R=new vb(nt,Ae),V.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),H=nt.createFramebuffer(),B=nt.createFramebuffer(),q=nt.createFramebuffer(),lt=new Bv(nt),ut=new rb,mt=new _b(nt,Ae,R,ut,V,Ft,lt),Ct=new Dv(F),Dt=new zg(nt),zt=new Sv(nt,Dt),xt=new Fv(nt,Dt,lt,zt),St=new zv(nt,xt,Dt,zt,lt),Q=new kv(nt,V,mt),qt=new Tv(ut),Rt=new sb(F,Ct,Ae,V,zt,qt),Yt=new Eb(F,ut),Y=new ab,Lt=new db(Ae),le=new Mv(F,Ct,R,St,_,a),Kt=new yb(F,St,V),wt=new Tb(nt,lt,V,R),Ot=new wv(nt,Ae,lt),yt=new Uv(nt,Ae,lt),lt.programs=Rt.programs,F.capabilities=V,F.extensions=Ae,F.properties=ut,F.renderLists=Y,F.shadowMap=Kt,F.state=R,F.info=lt}b!==Pn&&(N=new Hv(b,e.width,e.height,l,s,o));let Gt=new Tu(F,nt);this.xr=Gt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(L){L!==void 0&&(pt=L,this.setSize(Xt,dt,!1))},this.getSize=function(L){return L.set(Xt,dt)},this.setSize=function(L,X,et=!0){if(Gt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=L,dt=X,e.width=Math.floor(L*pt),e.height=Math.floor(X*pt),et===!0&&(e.style.width=L+"px",e.style.height=X+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(Xt*pt,dt*pt).floor()},this.setDrawingBufferSize=function(L,X,et){Xt=L,dt=X,pt=et,e.width=Math.floor(L*et),e.height=Math.floor(X*et),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(b===Pn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(ot)},this.getViewport=function(L){return L.copy(Ut)},this.setViewport=function(L,X,et,rt){L.isVector4?Ut.set(L.x,L.y,L.z,L.w):Ut.set(L,X,et,rt),R.viewport(ot.copy(Ut).multiplyScalar(pt).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,X,et,rt){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,X,et,rt),R.scissor(_t.copy(te).multiplyScalar(pt).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(L){R.setScissorTest(De=L)},this.setOpaqueSort=function(L){Pt=L},this.setTransparentSort=function(L){ee=L},this.getClearColor=function(L){return L.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,et=!0){let rt=0;if(L){let it=!1;if(k!==null){let At=k.texture.format;it=y.has(At)}if(it){let At=k.texture.type,Tt=v.has(At),It=le.getClearColor(),Ht=le.getClearAlpha(),Jt=It.r,Bt=It.g,xe=It.b;Tt?(A[0]=Jt,A[1]=Bt,A[2]=xe,A[3]=Ht,nt.clearBufferuiv(nt.COLOR,0,A)):(E[0]=Jt,E[1]=Bt,E[2]=xe,E[3]=Ht,nt.clearBufferiv(nt.COLOR,0,E))}else rt|=nt.COLOR_BUFFER_BIT}X&&(rt|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(rt|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&nt.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),G=L},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",_n,!1),le.dispose(),Y.dispose(),Lt.dispose(),ut.dispose(),Ct.dispose(),St.dispose(),zt.dispose(),wt.dispose(),Rt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Ns),Gt.removeEventListener("sessionend",Xe),Vn.stop()};function _e(L){L.preventDefault(),Mo("WebGLRenderer: Context Lost."),U=!0}function we(){Mo("WebGLRenderer: Context Restored."),U=!1;let L=lt.autoReset,X=Kt.enabled,et=Kt.autoUpdate,rt=Kt.needsUpdate,it=Kt.type;Zt(),lt.autoReset=L,Kt.enabled=X,Kt.autoUpdate=et,Kt.needsUpdate=rt,Kt.type=it}function _n(L){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function bn(L){let X=L.target;X.removeEventListener("dispose",bn),Rr(X)}function Rr(L){as(L),ut.remove(L)}function as(L){let X=ut.get(L).programs;X!==void 0&&(X.forEach(function(et){Rt.releaseProgram(et)}),L.isShaderMaterial&&Rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,et,rt,it,At){X===null&&(X=Ke);let Tt=it.isMesh&&it.matrixWorld.determinantAffine()<0,It=ft(L,X,et,rt,it);R.setMaterial(rt,Tt);let Ht=et.index,Jt=1;if(rt.wireframe===!0){if(Ht=xt.getWireframeAttribute(et),Ht===void 0)return;Jt=2}let Bt=et.drawRange,xe=et.attributes.position,Wt=Bt.start*Jt,Pe=(Bt.start+Bt.count)*Jt;At!==null&&(Wt=Math.max(Wt,At.start*Jt),Pe=Math.min(Pe,(At.start+At.count)*Jt)),Ht!==null?(Wt=Math.max(Wt,0),Pe=Math.min(Pe,Ht.count)):xe!=null&&(Wt=Math.max(Wt,0),Pe=Math.min(Pe,xe.count));let Je=Pe-Wt;if(Je<0||Je===1/0)return;zt.setup(it,rt,It,et,Ht);let Ue,r=Ot;if(Ht!==null&&(Ue=Dt.get(Ht),r=yt,r.setIndex(Ue)),it.isMesh)rt.wireframe===!0?(R.setLineWidth(rt.wireframeLinewidth*Ve()),r.setMode(nt.LINES)):r.setMode(nt.TRIANGLES);else if(it.isLine){let h=rt.linewidth;h===void 0&&(h=1),R.setLineWidth(h*Ve()),it.isLineSegments?r.setMode(nt.LINES):it.isLineLoop?r.setMode(nt.LINE_LOOP):r.setMode(nt.LINE_STRIP)}else it.isPoints?r.setMode(nt.POINTS):it.isSprite&&r.setMode(nt.TRIANGLES);if(it.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))r.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let h=it._multiDrawStarts,u=it._multiDrawCounts,m=it._multiDrawCount,M=Ht?Dt.get(Ht).bytesPerElement:1,P=ut.get(rt).currentProgram.getUniforms();for(let O=0;O<m;O++)P.setValue(nt,"_gl_DrawID",O),r.render(h[O]/M,u[O])}else if(it.isInstancedMesh)r.renderInstances(Wt,Je,it.count);else if(et.isInstancedBufferGeometry){let h=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,u=Math.min(et.instanceCount,h);r.renderInstances(Wt,Je,u)}else r.render(Wt,Je)};function ls(L,X,et,rt){G!==null&&L.isNodeMaterial&&G.setObject(rt,L),fe===!0&&qt.setState(L,et,!1),L.transparent===!0&&L.side===yn&&L.forceSinglePass===!1?(L.side=Tn,L.needsUpdate=!0,z(L,X,rt),L.side=ji,L.needsUpdate=!0,z(L,X,rt),L.side=yn):z(L,X,rt)}this.compile=function(L,X,et=null){et===null&&(et=L),G!==null&&G.renderStart(L,X,et),T=Lt.get(et),T.init(X),w.push(T),et.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(T.pushLight(it),it.castShadow&&T.pushShadow(it))}),L!==et&&L.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(T.pushLight(it),it.castShadow&&T.pushShadow(it))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),Se=this.localClippingEnabled,fe=qt.init(this.clippingPlanes,Se),fe===!0&&qt.setGlobalState(this.clippingPlanes,X),G!==null&&Kt.render(T.state.shadowsArray,et,X);let rt=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let At=it.material;if(At)if(Array.isArray(At))for(let Tt=0;Tt<At.length;Tt++){let It=At[Tt];ls(It,et,X,it),rt.add(It)}else ls(At,et,X,it),rt.add(At)}),T=w.pop(),G!==null&&G.renderEnd(),rt},this.compileAsync=function(L,X,et=null){let rt=this.compile(L,X,et);return new Promise(it=>{function At(){if(rt.forEach(function(Tt){let Ht=ut.get(Tt).currentProgram;(Ht===void 0||Ht.isReady())&&rt.delete(Tt)}),rt.size===0){it(L);return}setTimeout(At,10)}Ae.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Rn=null;function Lr(L){Rn&&Rn(L)}function Ns(){Vn.stop()}function Xe(){Vn.start()}let Vn=new Op;Vn.setAnimationLoop(Lr),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(L){Rn=L,Gt.setAnimationLoop(L),L===null?Vn.stop():Vn.start()},Gt.addEventListener("sessionstart",Ns),Gt.addEventListener("sessionend",Xe),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(L,X);let et=Gt.enabled===!0&&Gt.isPresenting===!0,rt=N!==null&&(k===null||et)&&N.begin(F,k);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(X),X=Gt.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,X,k),T=Lt.get(L,w.length),T.init(X),T.state.textureUnits=mt.getTextureUnits(),w.push(T),de.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),se.setFromProjectionMatrix(de,Qn,X.reversedDepth),Se=this.localClippingEnabled,fe=qt.init(this.clippingPlanes,Se),I=Y.get(L,C.length),I.init(),C.push(I),Gt.enabled===!0&&Gt.isPresenting===!0){let Tt=F.xr.getDepthSensingMesh();Tt!==null&&Ni(Tt,X,-1/0,F.sortObjects)}Ni(L,X,0,F.sortObjects),I.finish(),G!==null&&G.updateLights(T.state.lightsArray),F.sortObjects===!0&&I.sort(Pt,ee),Fe=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,Fe&&le.addToRenderList(I,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&qt.beginShadows();let it=T.state.shadowsArray;if(Kt.render(it,L,X),fe===!0&&qt.endShadows(),(rt&&N.hasRenderPass())===!1){let Tt=I.opaque,It=I.transmissive;if(T.setupLights(),X.isArrayCamera){let Ht=X.cameras;if(It.length>0)for(let Jt=0,Bt=Ht.length;Jt<Bt;Jt++){let xe=Ht[Jt];ai(Tt,It,L,xe)}Fe&&le.render(L);for(let Jt=0,Bt=Ht.length;Jt<Bt;Jt++){let xe=Ht[Jt];Ds(I,L,xe,xe.viewport)}}else It.length>0&&ai(Tt,It,L,X),Fe&&le.render(L),Ds(I,L,X)}k!==null&&st===0&&(mt.updateMultisampleRenderTarget(k),mt.updateRenderTargetMipmap(k)),rt&&N.end(F),L.isScene===!0&&L.onAfterRender(F,L,X),zt.resetDefaultState(),J=-1,W=null,w.pop(),w.length>0?(T=w[w.length-1],mt.setTextureUnits(T.state.textureUnits),fe===!0&&qt.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?I=C[C.length-1]:I=null,G!==null&&G.renderEnd()};function Ni(L,X,et,rt){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLightProbeGrid)T.pushLightProbeGrid(L);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(se)){rt&&Oe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(de);let Tt=St.update(L),It=L.material;It.visible&&I.push(L,Tt,It,et,Oe.z,null,X)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(se))){let Tt=St.update(L),It=L.material;if(rt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Oe.copy(L.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Oe.copy(Tt.boundingSphere.center)),Oe.applyMatrix4(L.matrixWorld).applyMatrix4(de)),Array.isArray(It)){let Ht=Tt.groups;for(let Jt=0,Bt=Ht.length;Jt<Bt;Jt++){let xe=Ht[Jt],Wt=It[xe.materialIndex];Wt&&Wt.visible&&I.push(L,Tt,Wt,et,Oe.z,xe,X)}}else It.visible&&I.push(L,Tt,It,et,Oe.z,null,X)}}let At=L.children;for(let Tt=0,It=At.length;Tt<It;Tt++)Ni(At[Tt],X,et,rt)}function Ds(L,X,et,rt){let{opaque:it,transmissive:At,transparent:Tt}=L;T.setupLightsView(et),fe===!0&&qt.setGlobalState(F.clippingPlanes,et),rt&&R.viewport(ot.copy(rt)),it.length>0&&li(it,X,et),At.length>0&&li(At,X,et),Tt.length>0&&li(Tt,X,et),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ai(L,X,et,rt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[rt.id]===void 0){let Wt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[rt.id]=new Cn(1,1,{generateMipmaps:!0,type:Wt?oi:Pn,minFilter:Qi,samples:Math.max(4,V.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let At=T.state.transmissionRenderTarget[rt.id],Tt=rt.viewport||ot;At.setSize(Tt.z*F.transmissionResolutionScale,Tt.w*F.transmissionResolutionScale);let It=F.getRenderTarget(),Ht=F.getActiveCubeFace(),Jt=F.getActiveMipmapLevel();F.setRenderTarget(At),F.getClearColor(kt),Nt=F.getClearAlpha(),Nt<1&&F.setClearColor(16777215,.5),F.clear(),Fe&&le.render(et);let Bt=F.toneMapping;F.toneMapping=ii;let xe=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),T.setupLightsView(rt),fe===!0&&qt.setGlobalState(F.clippingPlanes,rt),li(L,et,rt),mt.updateMultisampleRenderTarget(At),mt.updateRenderTargetMipmap(At),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Pe=0,Je=X.length;Pe<Je;Pe++){let Ue=X[Pe],{object:r,geometry:h,material:u,group:m}=Ue;if(u.side===yn&&r.layers.test(rt.layers)){let M=u.side;u.side=Tn,u.needsUpdate=!0,D(r,et,rt,h,u,m),u.side=M,u.needsUpdate=!0,Wt=!0}}Wt===!0&&(mt.updateMultisampleRenderTarget(At),mt.updateRenderTargetMipmap(At))}F.setRenderTarget(It,Ht,Jt),F.setClearColor(kt,Nt),xe!==void 0&&(rt.viewport=xe),F.toneMapping=Bt}function li(L,X,et){let rt=X.isScene===!0?X.overrideMaterial:null;for(let it=0,At=L.length;it<At;it++){let Tt=L[it],{object:It,geometry:Ht,group:Jt}=Tt,Bt=Tt.material;Bt.allowOverride===!0&&rt!==null&&(Bt=rt),It.layers.test(et.layers)&&D(It,X,et,Ht,Bt,Jt)}}function D(L,X,et,rt,it,At){G!==null&&it.isNodeMaterial&&G.setObject(L,it),L.onBeforeRender(F,X,et,rt,it,At),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(F,X,et,rt,L,At),it.transparent===!0&&it.side===yn&&it.forceSinglePass===!1?(it.side=Tn,it.needsUpdate=!0,F.renderBufferDirect(et,X,rt,it,L,At),it.side=ji,it.needsUpdate=!0,F.renderBufferDirect(et,X,rt,it,L,At),it.side=yn):F.renderBufferDirect(et,X,rt,it,L,At),L.onAfterRender(F,X,et,rt,it,At)}function z(L,X,et){X.isScene!==!0&&(X=Ke);let rt=ut.get(L),it=T.state.lights,At=T.state.shadowsArray,Tt=it.state.version,It=Rt.getParameters(L,it.state,At,X,et,T.state.lightProbeGridArray),Ht=Rt.getProgramCacheKey(It),Jt=rt.programs;rt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,rt.fog=X.fog;let Bt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;rt.envMap=Ct.get(L.envMap||rt.environment,Bt),rt.envMapRotation=rt.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Jt===void 0&&(L.addEventListener("dispose",bn),Jt=new Map,rt.programs=Jt);let xe=Jt.get(Ht);if(xe!==void 0){if(rt.currentProgram===xe&&rt.lightsStateVersion===Tt)return ct(L,It),xe}else It.uniforms=Rt.getUniforms(L),G!==null&&L.isNodeMaterial&&G.build(L,et,It),L.onBeforeCompile(It,F),xe=Rt.acquireProgram(It,Ht),Jt.set(Ht,xe),rt.uniforms=It.uniforms;let Wt=rt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=qt.uniform),ct(L,It),rt.needsLights=ge(L),rt.lightsStateVersion=Tt,rt.needsLights&&(Wt.ambientLightColor.value=it.state.ambient,Wt.lightProbe.value=it.state.probe,Wt.sunLights.value=it.state.sun,Wt.sunLightShadows.value=it.state.sunShadow,Wt.directionalLights.value=it.state.directional,Wt.directionalLightShadows.value=it.state.directionalShadow,Wt.spotLights.value=it.state.spot,Wt.spotLightShadows.value=it.state.spotShadow,Wt.rectAreaLights.value=it.state.rectArea,Wt.ltc_1.value=it.state.rectAreaLTC1,Wt.ltc_2.value=it.state.rectAreaLTC2,Wt.pointLights.value=it.state.point,Wt.pointLightShadows.value=it.state.pointShadow,Wt.hemisphereLights.value=it.state.hemi,Wt.sunShadowMatrix.value=it.state.sunShadowMatrix,Wt.sunShadowCascade.value=it.state.sunShadowCascade,Wt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Wt.spotLightMatrix.value=it.state.spotLightMatrix,Wt.spotLightMap.value=it.state.spotLightMap,Wt.pointShadowMatrix.value=it.state.pointShadowMatrix),rt.lightProbeGrid=T.state.lightProbeGridArray.length>0,rt.currentProgram=xe,rt.uniformsList=null,xe}function ht(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=wr.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function ct(L,X){let et=ut.get(L);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function tt(L,X){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;S.setFromMatrixPosition(X.matrixWorld);for(let et=0,rt=L.length;et<rt;et++){let it=L[et];if(it.texture!==null&&it.boundingBox.containsPoint(S))return it}return null}function ft(L,X,et,rt,it){X.isScene!==!0&&(X=Ke),mt.resetTextureUnits();let At=X.fog,Tt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?X.environment:null,It=k===null?F.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Me.workingColorSpace,Ht=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Jt=Ct.get(rt.envMap||Tt,Ht),Bt=rt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Wt=!!et.morphAttributes.position,Pe=!!et.morphAttributes.normal,Je=!!et.morphAttributes.color,Ue=ii;rt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ue=F.toneMapping);let r=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,h=r!==void 0?r.length:0,u=ut.get(rt),m=T.state.lights;if(fe===!0&&(Se===!0||L!==W)){let Et=L===W&&rt.id===J;qt.setState(rt,L,Et)}let M=!1;rt.version===u.__version?(u.needsLights&&u.lightsStateVersion!==m.state.version||u.outputColorSpace!==It||it.isBatchedMesh&&u.batching===!1||!it.isBatchedMesh&&u.batching===!0||it.isBatchedMesh&&u.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&u.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&u.instancing===!1||!it.isInstancedMesh&&u.instancing===!0||it.isSkinnedMesh&&u.skinning===!1||!it.isSkinnedMesh&&u.skinning===!0||it.isInstancedMesh&&u.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&u.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&u.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&u.instancingMorph===!1&&it.morphTexture!==null||u.envMap!==Jt||rt.fog===!0&&u.fog!==At||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==qt.numPlanes||u.numIntersection!==qt.numIntersection)||u.vertexAlphas!==Bt||u.vertexTangents!==xe||u.morphTargets!==Wt||u.morphNormals!==Pe||u.morphColors!==Je||u.toneMapping!==Ue||u.morphTargetsCount!==h||!!u.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(M=!0):(M=!0,u.__version=rt.version);let P=u.currentProgram;M===!0&&(P=z(rt,X,it),G&&rt.isNodeMaterial&&G.onUpdateProgram(rt,P,u));let O=!1,$=!1,Z=!1,at=P.getUniforms(),Mt=u.uniforms;if(R.useProgram(P.program)&&(O=!0,$=!0,Z=!0),rt.id!==J&&(J=rt.id,$=!0),u.needsLights){let Et=tt(T.state.lightProbeGridArray,it);u.lightProbeGrid!==Et&&(u.lightProbeGrid=Et,$=!0)}if(O||W!==L){R.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),at.setValue(nt,"projectionMatrix",L.projectionMatrix),at.setValue(nt,"viewMatrix",L.matrixWorldInverse);let Qt=at.map.cameraPosition;Qt!==void 0&&Qt.setValue(nt,Te.setFromMatrixPosition(L.matrixWorld)),V.logarithmicDepthBuffer&&at.setValue(nt,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&at.setValue(nt,"isOrthographic",L.isOrthographicCamera===!0),W!==L&&(W=L,$=!0,Z=!0)}if(u.needsLights&&(m.state.sunShadowMap.length>0&&at.setValue(nt,"sunShadowMap",m.state.sunShadowMap,mt),m.state.directionalShadowMap.length>0&&at.setValue(nt,"directionalShadowMap",m.state.directionalShadowMap,mt),m.state.spotShadowMap.length>0&&at.setValue(nt,"spotShadowMap",m.state.spotShadowMap,mt),m.state.pointShadowMap.length>0&&at.setValue(nt,"pointShadowMap",m.state.pointShadowMap,mt)),it.isSkinnedMesh){at.setOptional(nt,it,"bindMatrix"),at.setOptional(nt,it,"bindMatrixInverse");let Et=it.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),at.setValue(nt,"boneTexture",Et.boneTexture,mt))}it.isBatchedMesh&&(at.setOptional(nt,it,"batchingTexture"),at.setValue(nt,"batchingTexture",it._matricesTexture,mt),at.setOptional(nt,it,"batchingIdTexture"),at.setValue(nt,"batchingIdTexture",it._indirectTexture,mt),at.setOptional(nt,it,"batchingColorTexture"),it._colorsTexture!==null&&at.setValue(nt,"batchingColorTexture",it._colorsTexture,mt));let vt=et.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&Q.update(it,et,P),($||u.receiveShadow!==it.receiveShadow)&&(u.receiveShadow=it.receiveShadow,at.setValue(nt,"receiveShadow",it.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&X.environment!==null&&(Mt.envMapIntensity.value=X.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=Cb()),$){if(at.setValue(nt,"toneMappingExposure",F.toneMappingExposure),u.needsLights&&$t(Mt,Z),At&&rt.fog===!0&&Yt.refreshFogUniforms(Mt,At),Yt.refreshMaterialUniforms(Mt,rt,pt,dt,T.state.transmissionRenderTarget[L.id]),u.needsLights&&u.lightProbeGrid){let Et=u.lightProbeGrid;Mt.probesSH.value=Et.texture,Mt.probesMin.value.copy(Et.boundingBox.min),Mt.probesMax.value.copy(Et.boundingBox.max),Mt.probesResolution.value.copy(Et.resolution)}wr.upload(nt,ht(u),Mt,mt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(wr.upload(nt,ht(u),Mt,mt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&at.setValue(nt,"center",it.center),at.setValue(nt,"modelViewMatrix",it.modelViewMatrix),at.setValue(nt,"normalMatrix",it.normalMatrix),at.setValue(nt,"modelMatrix",it.matrixWorld),rt.uniformsGroups!==void 0){let Et=rt.uniformsGroups;for(let Qt=0,he=Et.length;Qt<he;Qt++){let ye=Et[Qt];wt.update(ye,P),wt.bind(ye,P)}}return P}function $t(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function ge(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(L,X,et){let rt=ut.get(L);rt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ut.get(L.texture).__webglTexture=X,ut.get(L.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:et,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let et=ut.get(L);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,et=0){k=L,j=X,st=et;let rt=null,it=!1,At=!1;if(L){let It=ut.get(L);if(It.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(nt.FRAMEBUFFER,It.__webglFramebuffer),ot.copy(L.viewport),_t.copy(L.scissor),bt=L.scissorTest,R.viewport(ot),R.scissor(_t),R.setScissorTest(bt),J=-1;return}else if(It.__webglFramebuffer===void 0)mt.setupRenderTarget(L);else if(It.__hasExternalTextures)mt.rebindTextures(L,ut.get(L.texture).__webglTexture,ut.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Bt=L.depthTexture;if(It.__boundDepthTexture!==Bt){if(Bt!==null&&ut.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(L)}}let Ht=L.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(At=!0);let Jt=ut.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?rt=Jt[X][et]:rt=Jt[X],it=!0):L.samples>0&&mt.useMultisampledRTT(L)===!1?rt=ut.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?rt=Jt[et]:rt=Jt,ot.copy(L.viewport),_t.copy(L.scissor),bt=L.scissorTest}else ot.copy(Ut).multiplyScalar(pt).floor(),_t.copy(te).multiplyScalar(pt).floor(),bt=De;if(et!==0&&(rt=H),R.bindFramebuffer(nt.FRAMEBUFFER,rt)&&R.drawBuffers(L,rt),R.viewport(ot),R.scissor(_t),R.setScissorTest(bt),it){let It=ut.get(L.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,et)}else if(At){let It=X;for(let Ht=0;Ht<L.textures.length;Ht++){let Jt=ut.get(L.textures[Ht]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,et,It)}}else if(L!==null&&et!==0){let It=ut.get(L.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,It.__webglTexture,et)}J=-1};function gt(L){let X=ut.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=V.textureFormatReadable(L.format),X.__typeReadable=V.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,et,rt,it,At,Tt,It=0){if(!(L&&L.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ht=Ht[Tt]),Ht){R.bindFramebuffer(nt.FRAMEBUFFER,Ht);try{let Jt=L.textures[It],Bt=Jt.format,xe=Jt.type;L.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+It);let Wt=gt(Jt);if(Wt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-rt&&et>=0&&et<=L.height-it&&nt.readPixels(X,et,rt,it,Ft.convert(Bt),Ft.convert(xe),At)}finally{let Jt=k!==null?ut.get(k).__webglFramebuffer:null;R.bindFramebuffer(nt.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(L,X,et,rt,it,At,Tt,It=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ht=Ht[Tt]),Ht)if(X>=0&&X<=L.width-rt&&et>=0&&et<=L.height-it){R.bindFramebuffer(nt.FRAMEBUFFER,Ht);let Jt=L.textures[It],Bt=Jt.format,xe=Jt.type;L.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+It);let Wt=gt(Jt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,Pe),nt.bufferData(nt.PIXEL_PACK_BUFFER,At.byteLength,nt.STREAM_READ),nt.readPixels(X,et,rt,it,Ft.convert(Bt),Ft.convert(xe),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);let Je=k!==null?ut.get(k).__webglFramebuffer:null;R.bindFramebuffer(nt.FRAMEBUFFER,Je);let Ue=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await ip(nt,Ue,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,Pe),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,At),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(Pe),nt.deleteSync(Ue),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,et=0){let rt=Math.pow(2,-et),it=Math.floor(L.image.width*rt),At=Math.floor(L.image.height*rt),Tt=X!==null?X.x:0,It=X!==null?X.y:0;mt.setTexture2D(L,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,et,0,0,Tt,It,it,At),R.unbindTexture()},this.copyTextureToTexture=function(L,X,et=null,rt=null,it=0,At=0){let Tt,It,Ht,Jt,Bt,xe,Wt,Pe,Je,Ue=L.isCompressedTexture?L.mipmaps[At]:L.image;if(et!==null)Tt=et.max.x-et.min.x,It=et.max.y-et.min.y,Ht=et.isBox3?et.max.z-et.min.z:1,Jt=et.min.x,Bt=et.min.y,xe=et.isBox3?et.min.z:0;else{let Mt=Math.pow(2,-it);Tt=Math.floor(Ue.width*Mt),It=Math.floor(Ue.height*Mt),L.isDataArrayTexture?Ht=Ue.depth:L.isData3DTexture?Ht=Math.floor(Ue.depth*Mt):Ht=1,Jt=0,Bt=0,xe=0}rt!==null?(Wt=rt.x,Pe=rt.y,Je=rt.z):(Wt=0,Pe=0,Je=0);let r=Ft.convert(X.format),h=Ft.convert(X.type),u;X.isData3DTexture?(mt.setTexture3D(X,0),u=nt.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(mt.setTexture2DArray(X,0),u=nt.TEXTURE_2D_ARRAY):(mt.setTexture2D(X,0),u=nt.TEXTURE_2D),R.activeTexture(nt.TEXTURE0),R.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,X.flipY),R.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),R.pixelStorei(nt.UNPACK_ALIGNMENT,X.unpackAlignment);let m=R.getParameter(nt.UNPACK_ROW_LENGTH),M=R.getParameter(nt.UNPACK_IMAGE_HEIGHT),P=R.getParameter(nt.UNPACK_SKIP_PIXELS),O=R.getParameter(nt.UNPACK_SKIP_ROWS),$=R.getParameter(nt.UNPACK_SKIP_IMAGES);R.pixelStorei(nt.UNPACK_ROW_LENGTH,Ue.width),R.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Ue.height),R.pixelStorei(nt.UNPACK_SKIP_PIXELS,Jt),R.pixelStorei(nt.UNPACK_SKIP_ROWS,Bt),R.pixelStorei(nt.UNPACK_SKIP_IMAGES,xe);let Z=L.isDataArrayTexture||L.isData3DTexture,at=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let Mt=ut.get(L),vt=ut.get(X),Et=ut.get(Mt.__renderTarget),Qt=ut.get(vt.__renderTarget);R.bindFramebuffer(nt.READ_FRAMEBUFFER,Et.__webglFramebuffer),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let he=0;he<Ht;he++)Z&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ut.get(L).__webglTexture,it,xe+he),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ut.get(X).__webglTexture,At,Je+he)),nt.blitFramebuffer(Jt,Bt,Tt,It,Wt,Pe,Tt,It,nt.DEPTH_BUFFER_BIT,nt.NEAREST);R.bindFramebuffer(nt.READ_FRAMEBUFFER,null),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if(it!==0||L.isRenderTargetTexture||ut.has(L)){let Mt=ut.get(L),vt=ut.get(X);R.bindFramebuffer(nt.READ_FRAMEBUFFER,B),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,q);for(let Et=0;Et<Ht;Et++)Z?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Mt.__webglTexture,it,xe+Et):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Mt.__webglTexture,it),at?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,vt.__webglTexture,At,Je+Et):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,vt.__webglTexture,At),it!==0?nt.blitFramebuffer(Jt,Bt,Tt,It,Wt,Pe,Tt,It,nt.COLOR_BUFFER_BIT,nt.NEAREST):at?nt.copyTexSubImage3D(u,At,Wt,Pe,Je+Et,Jt,Bt,Tt,It):nt.copyTexSubImage2D(u,At,Wt,Pe,Jt,Bt,Tt,It);R.bindFramebuffer(nt.READ_FRAMEBUFFER,null),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else at?L.isDataTexture||L.isData3DTexture?nt.texSubImage3D(u,At,Wt,Pe,Je,Tt,It,Ht,r,h,Ue.data):X.isCompressedArrayTexture?nt.compressedTexSubImage3D(u,At,Wt,Pe,Je,Tt,It,Ht,r,Ue.data):nt.texSubImage3D(u,At,Wt,Pe,Je,Tt,It,Ht,r,h,Ue):L.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,At,Wt,Pe,Tt,It,r,h,Ue.data):L.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,At,Wt,Pe,Ue.width,Ue.height,r,Ue.data):nt.texSubImage2D(nt.TEXTURE_2D,At,Wt,Pe,Tt,It,r,h,Ue);R.pixelStorei(nt.UNPACK_ROW_LENGTH,m),R.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,M),R.pixelStorei(nt.UNPACK_SKIP_PIXELS,P),R.pixelStorei(nt.UNPACK_SKIP_ROWS,O),R.pixelStorei(nt.UNPACK_SKIP_IMAGES,$),At===0&&X.generateMipmaps&&nt.generateMipmap(u),R.unbindTexture()},this.initRenderTarget=function(L){ut.get(L).__webglFramebuffer===void 0&&mt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?mt.setTextureCube(L,0):L.isData3DTexture?mt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?mt.setTexture2DArray(L,0):mt.setTexture2D(L,0),R.unbindTexture()},this.resetState=function(){j=0,st=0,k=null,R.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}});function Ps(n,t){let e=0;for(let i of t)Mi(n,i)&&(e+=je(i)>0?1:-1);return e>0}function Au(n){let t=Cu(n);return Ib(t)}function Cu(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?an(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],o=new Map;for(let p of t){let x=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?fn(p.loops,me(p.loops,-p.tool.diameter)):p.loops:null;if(!x?.length)continue;let _=Math.max(0,p.zBottom);o.set(_,[...o.get(_)||[],...x])}let c=[...o.keys()].sort((p,x)=>p-x),l=[],a=[];for(let p of c){let x=an(o.get(p)),_=Qe(da(fn(x,a),s),.01);p>0&&_.length&&l.push({z:p,region:_}),a=an([...a,...x])}let f=an(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?an([...o.values()].flat().filter(p=>Ps(p[0],f))):[],g=Qe(an([...fn(s,a),...fn(f,d)]),.01);return l.push({z:e,region:g}),l}function Hp(n){let t=[];for(let e of n.ops){if(e.enabled===!1)continue;let i=e.tool.diameter;e.kind==="cutout"?t.push(...fn(me(e.region,i),e.region)):e.kind==="inside"?t.push(...fn(e.loops,me(e.loops,-i))):e.kind==="pocket"&&t.push(...e.region)}return an(t)}function Ib(n){let t=o=>{for(let c of n)if(Ps(o,c.region))return c.z;return 0},e=[],i=[],s=(o,c,l)=>(e.push(o,c,l),e.length/3-1);for(let o of n)for(let[c,...l]of qn(o.region)){let a=_=>_.map(([b,y])=>new jt(b,y)),f=a(c),d=l.map(a),g=Oo.triangulateShape(f,d),p=[...f,...d.flat()],x=e.length/3;for(let _ of p)e.push(_.x,_.y,o.z);for(let _ of g)i.push(x+_[0],x+_[1],x+_[2]);for(let _ of[c,...l])for(let b=0;b<_.length;b++){let y=_[b],v=_[(b+1)%_.length],A=v[0]-y[0],E=v[1]-y[1],S=Math.hypot(A,E);if(S<1e-9)continue;let I=(y[0]+v[0])/2,T=(y[1]+v[1])/2,C=E/S*.05,w=-A/S*.05,N=Ps([I+C,T+w],o.region)?[I-C,T-w]:[I+C,T+w],F=t(N);if(F>=o.z-1e-6)continue;let U=s(y[0],y[1],o.z),G=s(v[0],v[1],o.z),H=s(v[0],v[1],F),B=s(y[0],y[1],F);i.push(U,G,H,U,H,B)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var Pu=ce(()=>{sa();no()});function $n(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,o)=>n-(o+1)*(n-t)/i)}function Is(n,t,e,i,s,o,c){let l=[...t.breaks(e,i),i];if(c)for(let f of c.edges(e,i))l.push(f);l.sort((f,d)=>f-d);let a=e;for(let f of l){if(f-a<1e-9)continue;let d=(a+f)/2,g=c&&c.inside(d)?c.top:-1/0,[p,x]=t.at(a),_=Math.max(s(a),g),b=n.at;b&&(Math.abs(b.z-_)>1e-6||Math.abs(b.x-p)>1e-6||Math.abs(b.y-x)>1e-6)&&n.feed(p,x,_,o);let[y,v]=t.at(f);n.feed(y,v,Math.max(s(f),g),o),a=f}}function Db(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,o=n.p;for(let c=0;c<o.length;c++){let[l,a]=o[c],[f,d]=o[(c+1)%o.length],g=l*d-f*a;e+=g,i+=(l+f)*g,s+=(a+d)*g}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[c,l]of o)if(Math.hypot(c-i,l-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Ob(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Db(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function wc(n,t,e,i,s,o,c){let l=Math.tan(o.rampAngle*Math.PI/180),a=t.length<1?l:Ob(t,o),f=a>l*1.001,d=Math.max(0,(i-s)/a);if(t.length<1||d<1e-6||a>1){let[x,_]=t.at(e),b=f?$n(i,s,o.stepdown):[s];for(let y of b)n.feed(x,_,c&&c.inside(e)?Math.max(y,c.top):y,f?Math.min(o.plunge,o.feed):o.plunge),Is(n,t,e,e+t.length,()=>y,o.feed,c);return e}let g=f?Math.max(1,Math.min(o.feed,Math.round(o.plunge*Math.sqrt(1+a*a)/a))):Math.min(o.feed,o.plunge*2),p=e+d;return Is(n,t,e,p,x=>i-(x-e)/d*(i-s),g,c),Is(n,t,p,p+t.length,()=>s,o.feed,c),p}function Fb(n,t,e,i){let s=[];for(let o=t,c=0;c<500;o+=e,c++){let l=Hn(Qe(me(n,-o,i),.001),.005);if(!l.length)break;s.push(l)}return s}function Ub(n){let t=n.map((s,o)=>s.map(c=>({loop:c,depth:o,kids:[]})));for(let s=1;s<t.length;s++)for(let o of t[s])(t[s-1].find(l=>Mi(o.loop[0],l.loop)&&Math.sign(je(l.loop))===Math.sign(je(o.loop)))||t[s-1].find(l=>Mi(o.loop[0],l.loop))||t[0][0]).kids.push(o);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let o of s.kids)i(o);e[e.length-1].push(s.loop)};for(let s of t[0]||[])je(s.loop)>0&&i(s);for(let s of t[0]||[])je(s.loop)<=0&&!t[0].some(o=>o.kids.includes(s))&&i(s);return e}function Ar(n,t){let e=0;for(let i of t)Mi(n,i)&&(e+=je(i)>0?1:-1);return e>0}function Bb(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let o=s/i;if(!Ar([n[0]+(t[0]-n[0])*o,n[1]+(t[1]-n[1])*o],e))return!1}return!0}function Sc(n,t,e,i,s,o,c,l=null,a=null){let f=Math.min(i.stepover,e*.95),d=Fb(t,e+c,f,c>=.2?.05:void 0);if(!d.length)return;let g=me(t,-(e+c)+.01),p=Ub(d),x=s;for(let _ of $n(s,o,i.stepdown)){for(let b of p){let y=new kn(b[0]),[v,A]=y.at(0);n.goTo(v,A,Math.max(x,a?a(v,A):x)),n.feed(v,A,x,i.plunge);let E=wc(n,y,0,x,_,i);for(let S=1;S<b.length;S++){let I=y.at(E),T=new kn(b[S]),C=T.nearest(I);if(!Bb(I,T.at(C),g)){[v,A]=T.at(C);let w=n.travel?Math.max(x+1,Math.min(l??1/0,n.travel({x:I[0],y:I[1]},{x:v,y:A}))):l??x+1;n.rapid(I[0],I[1],w),n.rapid(v,A,w);let N=Math.max(x,a?a(v,A):x)+1;w>N&&n.rapid(v,A,N),n.feed(v,A,_,i.plunge)}Is(n,T,C,C+T.length,()=>_,i.feed),y=T,E=C}}x=_}n.retract()}function Xp(n,t,e,i,s,o,c){let l=Hn(Qe(me(t,-e),.001),.005);for(let a of l){let f=new kn(a),[d,g]=f.at(0);n.goTo(d,g,s);for(let p of $n(s,o,c))n.feed(d,g,p,i.plunge),Is(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function kb(n,t,e,i,s,o,c,l){let a=e?me(e,-(i-.05)):null,f=e?me(e,-(i+.05)):null,d=g=>!e||Ar(g,a)&&!Ar(g,f);for(let g of Hn(Qe(me(t,-(i+.02)),.001),.005)){let p=new kn(g),x=Math.max(8,Math.ceil(p.length/.5)),_=Array.from({length:x},(v,A)=>d(p.at(A/x*p.length)));if(!_.some(Boolean))continue;let b=_.every(Boolean),y=b?0:_.indexOf(!1);for(let v=0;v<x;v++){let A=(y+v)%x;if(!_[A]||!b&&_[(A-1+x)%x])continue;let E=A;for(;E-A<x-1&&_[(E+1)%x];)E++;let S=A/x*p.length,I=b?S+p.length:(E+1)/x*p.length,[T,C]=p.at(S);if(n.goTo(T,C,Math.max(o,l(T,C))),n.feed(T,C,c,s.plunge),Is(n,p,S,I,()=>c,s.feed*.9),n.retract(),b)break}}}function zb(n,t,e){for(let i of t)for(let s of Tr(i.loops.map(o=>[o]),n.at).map(o=>o[0])){let o=new kn(s.slice().reverse()),c=Math.max(8,Math.ceil(o.length/.25)),l=Array.from({length:c},(d,g)=>{let p=o.at(g/c*o.length);return!Ar(p,i.bad)&&(!i.keep||Ar(p,i.keep))});if(!l.some(Boolean))continue;let a=l.every(Boolean),f=a?0:l.indexOf(!1);for(let d=0;d<c;d++){let g=(f+d)%c;if(!l[g]||!a&&l[(g-1+c)%c])continue;let p=g;for(;p-g<c-1&&l[(p+1)%c];)p++;let x=g/c*o.length,_=a?x+o.length:p/c*o.length;if(!a&&_-x<.5)continue;let[b,y]=o.at(x);for(let v of $n(i.z,i.z-i.depth,e.stepdown))a?(!n.at||Math.hypot(n.at.x-b,n.at.y-y)>1e-6)&&n.goTo(b,y,i.z):n.goTo(b,y,i.z),n.feed(b,y,v,e.plunge),Is(n,o,x,_,()=>v,e.feed),a||n.retract();if(n.retract(),a)break}}}function Vb(n,t,e,i,s,o,c){let l=Qe(fn(t,me(me(t,-i),i)),.01);if(!l.length)return;let a=me(l,e+.5);for(let f of Hn(Qe(me(t,-e),.001),.005)){let d=new kn(f),g=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:g},(_,b)=>a.some(y=>Mi(d.at(b/g*d.length),y)));if(p.every(Boolean)){Xp(n,t,e,s,o,c,s.stepdown);return}let x=p.indexOf(!1);for(let _=0;_<g;_++){let b=(x+_)%g;if(!p[b]||p[(b-1+g)%g])continue;let y=b;for(;p[(y+1)%g]&&y-b<g;)y++;let v=b/g*d.length,A=(y+1)/g*d.length,[E,S]=d.at(v);n.goTo(E,S,o);let I=!0;for(let T of $n(o,c,s.stepdown)){let C=[...d.breaks(v,A),A],w=I?C:[...C.slice(0,-1).reverse(),v],[N,F]=d.at(I?v:A);n.feed(N,F,T,s.plunge);for(let U of w){let[G,H]=d.at(U);n.feed(G,H,T,s.feed)}I=!I}n.retract()}}}function Hb(n,t,e,i,s,o){let c=Math.min(i.stepover,e*1.6),l=t.minX-e-2,a=t.maxX+e+2;for(let f of $n(s,o,i.stepdown)){let d=t.minY+e*.6;n.goTo(l,d,s),n.feed(l,d,f,i.plunge);let g=1;for(;n.feed(g>0?a:l,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+c,t.maxY-e*.6),n.feed(g>0?a:l,d,f,i.feed),g=-g}n.retract()}function Gb(n,t,e,i){let s=t.thread,o=t.tool.cut??t.tool.diameter,c=Math.max(0,(s.major-o)/2),l=s.pitch,a=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let g=n.at||d[0],p=0;d.forEach((_,b)=>{Math.hypot(_.x-g.x,_.y-g.y)<Math.hypot(d[p].x-g.x,d[p].y-g.y)&&(p=b)});let[x]=d.splice(p,1);n.goTo(x.x,x.y,t.zTop);for(let _ of Gp[i]||Gp.balanced){let b=c*_;n.feed(x.x,x.y,t.zTop,e.plunge),n.feed(x.x,x.y,s.zLow,e.plunge);let y=s.zLow;for(let C=1;C<=f/2;C++){let w=Math.PI+Math.PI*C/(f/2);y=s.zLow+l/4*(C/(f/2)),n.feed(x.x+b/2+b/2*Math.cos(w),x.y+a*(b/2)*Math.sin(w),y,e.feed)}let v=(s.zHigh-y)/l,A=Math.max(1,Math.ceil(v*f)),E=0;for(let C=1;C<=A;C++)E=2*Math.PI*v*C/A,n.feed(x.x+b*Math.cos(E),x.y+a*b*Math.sin(E),y+l*E/(2*Math.PI),e.feed);let S=y+l*v,I=x.x+b/2*Math.cos(E),T=x.y+a*(b/2)*Math.sin(E);for(let C=1;C<=f/2;C++){let w=E+Math.PI*C/(f/2);n.feed(I+b/2*Math.cos(w),T+a*(b/2)*Math.sin(w),Math.min(t.zTop,S+l/4*(C/(f/2))),e.feed)}}n.feed(x.x,x.y,t.zTop,e.feed),n.retract()}}function Xb(n,t,e,i,s,o){let c=t.slice();for(;c.length;){let l=n.at||c[0],a=0;c.forEach((x,_)=>{Math.hypot(x.x-l.x,x.y-l.y)<Math.hypot(c[a].x-l.x,c[a].y-l.y)&&(a=_)});let[f]=c.splice(a,1),d=Math.max(0,f.d/2-e),g=Math.max(1,Math.ceil((s-o)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let x=1;x<=(g+1)*p;x++){let _=2*Math.PI*x/p,b=Math.max(o,s-(s-o)*x/(g*p));n.feed(f.x+d*Math.cos(_),f.y+d*Math.sin(_),b,i.feed)}n.feed(f.x,f.y,o,i.feed),n.retract()}}function Wb(n,t,e,i,s,o){let c=Math.max(.5,o*1.5);for(let l of t){n.goTo(l.x,l.y,i);let a=i;for(;a>s+1e-6;){let f=Math.max(s,a-c);a<i&&n.rapid(l.x,l.y,a+.5),n.feed(l.x,l.y,f,e.plunge),n.rapid(l.x,l.y,i+1),a=f}n.retract()}}function Wp(n,t,e,i,s=null){let o=Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!o)return null;let c=t.tabs.length??ui(t.material).length,l=2*e+c,a=Array.from({length:o},(d,g)=>{let p=s?s[g]:(g+.5)/o*n;return[p-l/2,p+l/2]}),f=n;return{top:i+(t.tabs.height??ui(t.material).height),inside:d=>{let g=(d%f+f)%f;return a.some(([p,x])=>g>p&&g<x)},edges:(d,g)=>{let p=[];for(let x=Math.floor(d/f);x*f<=g;x++)for(let[_,b]of a)for(let y of[_,b]){let v=x*f+y;v>d&&v<g&&p.push(v)}return p}}}function Yp(n,t,e){if(!e.tabs.enabled)return[];let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of qn(n).map(c=>c[0]))for(let c of Hn(Qe(me([o],t),.001),.005).filter(l=>je(l)>0)){let l=new kn(c.slice().reverse());for(let a=0;a<i;a++)s.push(l.at((a+.5)/i*l.length))}return s}function $p(n,t){let e=[];for(let i of n){let s=new kn(i);for(let o=0;o<t;o++)e.push(s.at((o+.5)/t*s.length))}return e}function qp(n,t,e,i){if(!t||!t.length)return null;let s=t.map(o=>n.project(o)).filter(o=>o.dist<=i).map(o=>o.at).sort((o,c)=>o-c);return s.length===e?s:null}function Yb(n,t,e,i,s,o,c,l){let a=[{off:e+l,fd:i}];l>0&&a.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let f=Math.max(0,Math.round(c.tabs.count));for(let d of a)for(let g of qn(t).map(p=>p[0])){let p=Hn(Qe(me([g],d.off),.001),.005).filter(_=>je(_)>0),x=l>0&&!d.finish&&c.tabs.enabled&&f?$p(Hn(Qe(me([g],e),.001),.005).filter(_=>je(_)>0).map(_=>_.slice().reverse()),f):null;for(let _ of p){let b=new kn(_.slice().reverse()),y=Wp(b.length,c,e,0,qp(b,x,f,l+.05)),[v,A]=b.at(0);n.goTo(v,A,s),n.feed(v,A,s,i.plunge);let E=0,S=s,I=d.finish?$n(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):$n(s,o,i.stepdown);for(let T of I)E=wc(n,b,E,S,T,d.fd,y),S=T;n.retract()}}}function $b(n,t,e,i,s,o,c,l,a){let f={...c,tabs:{...c.tabs,enabled:!!a}},d=[{off:e+l,fd:i}];l>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let g=new Set,p=Math.max(0,Math.round(f.tabs.count));for(let x of d)for(let _ of Tr(t.map(b=>[je(b)<0?b.slice().reverse():b]),n.at).map(b=>b[0])){let b=Hn(Qe(me([_],-x.off),.001),.005).filter(v=>je(v)>0);!x.finish&&b.length&&g.add(_);let y=l>0&&!x.finish&&f.tabs.enabled&&p?$p(Hn(Qe(me([_],-e),.001),.005).filter(v=>je(v)>0),p):null;for(let v of b){let A=new kn(v),E=Wp(A.length,f,e,0,qp(A,y,p,l+.05)),[S,I]=A.at(0);n.goTo(S,I,s),n.feed(S,I,s,i.plunge);let T=0,C=s,w=x.finish&&g.has(_)?$n(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):$n(s,o,i.stepdown);for(let N of w)T=wc(n,A,T,C,N,x.fd,E),C=N;n.retract()}}}function qb(n,t,e,i,s){let o=t.slice();for(;o.length;){let c=n.at||{x:o[0].pts[0][0],y:o[0].pts[0][1]},l=0,a=!1,f=1/0;o.forEach((p,x)=>{let _=p.pts[0],b=p.pts[p.pts.length-1],y=Math.hypot(_[0]-c.x,_[1]-c.y),v=p.closed?1/0:Math.hypot(b[0]-c.x,b[1]-c.y);Math.min(y,v)<f&&(f=Math.min(y,v),l=x,a=v<y)});let[d]=o.splice(l,1),g=a?d.pts.slice().reverse():d.pts;if(d.closed){let p=new kn(g[0][0]===g.at(-1)[0]&&g[0][1]===g.at(-1)[1]?g.slice(0,-1):g),[x,_]=p.at(0);n.goTo(x,_,i),n.feed(x,_,i,e.plunge);let b=0,y=i;for(let v of $n(i,s,e.stepdown))b=wc(n,p,b,y,v,e),y=v}else{let p=g;n.goTo(p[0][0],p[0][1],i);for(let x of $n(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],x,e.plunge);for(let[_,b]of p.slice(1))n.feed(_,b,x,e.feed);p=p.slice().reverse()}}n.retract()}}function Zb(n,t,e){let i=t.diameter/2,s=n.cell,o=t.kind==="ball",c=s*Math.SQRT1_2,l=Math.ceil((i+c)/s),a=S=>o?i-Math.sqrt(Math.max(0,i*i-S*S)):0,f=[];for(let S=-l;S<=l;S++)for(let I=-l;I<=l;I++){let T=Math.max(0,Math.hypot(I,S)*s-c);T<=i+1e-9&&f.push(I,S,a(T))}let{nx:d,ny:g,h:p,x0:x,y0:_}=n,b={r:i,c:s,n:l,zFloor:e,x:S=>x+S*s,y:S=>_+S*s};b.drop=(S,I)=>{let T=-1/0;for(let C=0;C<f.length;C+=3){let w=S+f[C],N=I+f[C+1];if(w<0||N<0||w>=d||N>=g)continue;let F=p[N*d+w]-f[C+2];F>T&&(T=F)}return T===-1/0?null:Math.max(T,e)},b.dropAt=(S,I)=>{let T=(S-x)/s,C=(I-_)/s,w=(i+c)/s,N=-1/0;for(let F=Math.max(0,Math.ceil(C-w));F<=Math.min(g-1,Math.floor(C+w));F++)for(let U=Math.max(0,Math.ceil(T-w));U<=Math.min(d-1,Math.floor(T+w));U++){let G=Math.max(0,Math.hypot(U-T,F-C)*s-c);if(G>i)continue;let H=p[F*d+U]-a(G);H>N&&(N=H)}return N===-1/0?null:Math.max(N,e)},b.underAt=(S,I)=>{let T=(S-x)/s,C=(I-_)/s,w=(i+c)/s,N=e;for(let F=Math.max(0,Math.ceil(C-w));F<=Math.min(g-1,Math.floor(C+w));F++)for(let U=Math.max(0,Math.ceil(T-w));U<=Math.min(d-1,Math.floor(T+w));U++)p[F*d+U]>N&&(N=p[F*d+U]);return N};let y=1/0,v=-1,A=1/0,E=-1;for(let S=0;S<g;S++)for(let I=0;I<d;I++)p[S*d+I]!==-1/0&&(I<y&&(y=I),I>v&&(v=I),S<A&&(A=S),S>E&&(E=S));return b.box=v<0?null:{i0:Math.max(0,y-l),i1:Math.min(d-1,v+l),j0:Math.max(0,A-l),j1:Math.min(g-1,E+l)},b}function Zp(n,t,e,i,s,o){let c=e[0],l=n.at;if(l&&!l.r&&Math.hypot(c.x-l.x,c.y-l.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(c.x-l.x,c.y-l.y)/(t.c/2))),d=Math.max(l.z,c.z),g=!1;for(let p=1;p<f;p++){let x=p/f,_=t.dropAt(l.x+(c.x-l.x)*x,l.y+(c.y-l.y)*x)??t.zFloor;_>l.z+(c.z-l.z)*x+.001&&(g=!0,d=Math.max(d,_))}g&&(n.feed(l.x,l.y,d+.5,i.feed),n.feed(c.x,c.y,d+.5,i.feed)),n.feed(c.x,c.y,c.z,i.plunge)}else n.goTo(c.x,c.y,t.underAt(c.x,c.y)+o),n.feed(c.x,c.y,c.z,i.plunge);let a=c;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,a.z-f.z>Jb*Math.hypot(f.x-a.x,f.y-a.y)?i.plunge:i.feed),a=f}function Kb(n,t,e,i,s,o,c,l=!0){let a=Zb(t,e,o);if(!a.box)return;let{r:f,c:d}=a,{i0:g,i1:p,j0:x,j1:_}=a.box,b=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,y=Math.max(1,Math.floor(Math.min(b,f)/d+1e-9)),v=3*y*d+1e-6,A=[];for(let E=x;E<=_;E+=y)A.push(E);A[A.length-1]!==_&&A.push(_),A.forEach((E,S)=>{let I=[],T=[];for(let C=g;C<=p;C++){let w=a.drop(C,E);if(w===null){T.length&&I.push(T),T=[];continue}T.push({x:a.x(C),y:a.y(E),z:w})}T.length&&I.push(T),S%2&&(I.reverse(),I.forEach(C=>C.reverse()));for(let C of I)Zp(n,a,Jp(C,.005),i,v,c)}),l&&Qb(n,a,i,Math.min(b,f),v,c),n.retract()}function Qb(n,t,e,i,s,o){let{i0:l,i1:a,j0:f,j1:d}=t.box,g=Math.floor((a-l)/2)+1,p=Math.floor((d-f)/2)+1,x=new Float32Array(g*p),_=-1/0;for(let S=0;S<p;S++)for(let I=0;I<g;I++){let T=t.drop(l+I*2,f+S*2);x[S*g+I]=T===null?NaN:T,T!==null&&T>_&&(_=T)}let b=2*t.c,y=jb*b,v=S=>t.x(l+S*2),A=S=>t.y(f+S*2),E=new Uint8Array(g*p);for(let S=0;S+1<p;S++)for(let I=0;I+1<g;I++){let T=x[S*g+I],C=x[S*g+I+1],w=x[(S+1)*g+I],N=x[(S+1)*g+I+1];[T,C,w,N].some(Number.isNaN)||(Math.abs(T-C)>y||Math.abs(w-N)>y||Math.abs(T-w)>y||Math.abs(C-N)>y)&&(E[S*g+I]=1)}for(let S=_-i/2;S>t.zFloor+.05;S-=i){let I=new Map,T=[],C=(U,G,H)=>{let B=H?`h${U},${G}`:`v${U},${G}`;if(!I.has(B)){let q=x[G*g+U],j=H?x[G*g+U+1]:x[(G+1)*g+U],st=(S-q)/(j-q);I.set(B,{key:B,x:H?v(U)+st*b:v(U),y:H?A(G):A(G)+st*b,segs:[]})}return I.get(B)};for(let U=0;U+1<p;U++)for(let G=0;G+1<g;G++){if(!E[U*g+G])continue;let H=x[U*g+G]>S,B=x[U*g+G+1]>S,q=x[(U+1)*g+G]>S,j=x[(U+1)*g+G+1]>S,st=[];H!==B&&st.push(C(G,U,!0)),B!==j&&st.push(C(G+1,U,!1)),q!==j&&st.push(C(G,U+1,!0)),H!==q&&st.push(C(G,U,!1));for(let k=0;k+1<st.length;k+=2){let J=[st[k],st[k+1]];T.push(J),J[0].segs.push(J),J[1].segs.push(J)}}let w=new Set,N=[];for(let U of T){if(w.has(U))continue;w.add(U);let G=[U[0],U[1]];for(let H of[!1,!0])for(;;){let B=H?G[0]:G[G.length-1],q=B.segs.find(st=>!w.has(st));if(!q)break;w.add(q);let j=q[0]===B?q[1]:q[0];H?G.unshift(j):G.push(j)}G.length>=3&&N.push(G)}let F=n.at;for(;N.length;){let U=0,G=1/0,H=!1;N.forEach((j,st)=>{for(let[k,J]of[[j[0],!1],[j[j.length-1],!0]]){let W=F?Math.hypot(k.x-F.x,k.y-F.y):0;W<G&&(G=W,U=st,H=J)}});let[B]=N.splice(U,1);H&&B.reverse();let q=B.map(j=>({x:j.x,y:j.y,z:Math.max(S,t.dropAt(j.x,j.y)??S)}));Zp(n,t,Jp(q,.005),e,s,o),F=n.at}}}function Jp(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,o]=i.pop(),c=n[s],l=n[o],a=l.x-c.x,f=l.y-c.y,d=l.z-c.z,g=a*a+f*f+d*d,p=-1,x=t;for(let _=s+1;_<o;_++){let b=n[_],y=g>0?((b.x-c.x)*a+(b.y-c.y)*f+(b.z-c.z)*d)/g:0,v=Math.hypot(c.x+a*y-b.x,c.y+f*y-b.y,c.z+d*y-b.z);v>x&&(x=v,p=_)}p>=0&&(e[p]=1,i.push([s,p],[p,o]))}return n.filter((s,o)=>e[o])}function tM(n){let t=[],e=[];n.forEach((i,s)=>{let o=[];for(let c of qn(i.region)){let l=eo([c[0]]),a=[...new Set(t.filter(d=>d.b.minX<l.maxX&&l.minX<d.b.maxX&&d.b.minY<l.maxY&&l.minY<d.b.maxY&&to(da(d.last,c))>0).map(d=>d.spot))],f=a[0]||{parts:[]};a.length||e.push(f);for(let d of a.slice(1)){f.parts.push(...d.parts),e=e.filter(g=>g!==d);for(let g of[...t,...o])g.spot===d&&(g.spot=f)}f.parts.push({k:s,area:c}),o.push({k:s,b:l,last:c,spot:f})}t.length=0,t.push(...o)});for(let i of e)i.parts.sort((s,o)=>s.k-o.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function Tr(n,t){let e=c=>{let l=eo([c[0]]);return[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]},i=n.map(c=>({a:c,m:e(c)})),s=[],o=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let c=0;for(let a=1;a<i.length;a++)Math.hypot(i[a].m[0]-o[0],i[a].m[1]-o[1])<Math.hypot(i[c].m[0]-o[0],i[c].m[1]-o[1])&&(c=a);let[l]=i.splice(c,1);s.push(l.a),o=l.m}return s}function eM(n,t,e,i,s,o){let c=[...new Set(n.map(a=>a.z))].sort((a,f)=>f-a),l=o;for(let a of c){if(a<t-1e-6||!Ar([i,s],nM(n,a,e)))break;l=a}return Math.max(l,t)}function nM(n,t,e){let i=n.filter(l=>Math.abs(l.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,o=n.inner.get(s);if(o&&o.n===i.length)return o.loops;let c=me(an(i.flatMap(l=>l.area)),-e-Nb);return n.inner.set(s,{n:i.length,loops:c}),c}function jp(n){let t=n.stock.top+Rb,e=[],i=null,s=(Gn[n.job.finish]||Gn.balanced).allowance,c=n.ops.some(l=>l.kind==="face"&&l.enabled)?n.analysis.top:n.stock.top;for(let l of n.ops){let a=new Iu(t),f=l.kind!=="face"&&l.zTop>=n.analysis.top-1e-6?Math.max(l.zTop,c):l.zTop,d=l.tool.diameter/2,g={...l.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!l.tool.cut},p=Math.min(l.tool.fluteLength||1/0,3*l.tool.diameter);switch(l.kind){case"face":Hb(a,n.stock,d,g,f,l.zBottom);break;case"hole":if(l.bore){Xb(a,l.centers,d,g,f,l.zBottom);break}case"pocket":case"step":for(let x of Tr(qn(l.region),a.at))Sc(a,x,d,g,f,l.zBottom,s),s>0&&Xp(a,x,d,g,f,l.zBottom,p);break;case"corners":{let x=n.ops.find(_=>_.id===l.after);Vb(a,l.region,d,x?x.tool.diameter/2:d*2,g,f,l.zBottom);break}case"rough3d":case"rest3d":{let x=l.kind==="rough3d"?l.allowance:0,_=b=>(y,v)=>eM(e,l.layers[b].zFrom,d,y,v,f);if(i||=new Ru(n.stock,c),a.travel=(b,y)=>i.over(b,y,d),l.kind==="rest3d"){for(let b of Tr(tM(l.layers),a.at))for(let{k:y,area:v}of b.parts){let A=l.layers[y],E=A.zFrom>=n.analysis.top-1e-6?f:A.zFrom;Sc(a,v,d,g,E,A.z,0,f+1,_(y));let S=me(me(v,-d),d);S.length&&l.enabled&&(e.push({zFrom:E,z:A.z,area:S}),i.layer(S,E,A.z))}a.travel=null,a.retract();break}l.layers.forEach((b,y)=>{let v=b.zFrom>=n.analysis.top-1e-6?f:b.zFrom;for(let E of Tr(qn(b.region),a.at))Sc(a,E,d,g,v,b.z,x,f+1,_(y));for(let E of Tr(qn(b.fresh||[]),a.at))Sc(a,E,d,g,f,b.z,x,f+1);x>0&&y&&kb(a,b.exact||b.region,l.layers[y-1].exact||l.layers[y-1].region,d,g,v,b.z,_(y));let A=me(me([...b.region,...b.fresh||[]],-(d+x)),d);A.length&&l.enabled&&(e.push({zFrom:v,z:b.z,area:A}),i.layer(A,v,b.z))}),a.travel=null,a.retract();break}case"finish3d":Kb(a,l.surface,l.tool,g,l.ridge,0,l.left??Lb,l.steep!==!1);break;case"drill":Wb(a,l.centers,g,f,l.zBottom,l.tool.diameter);break;case"thread":Gb(a,l,g,n.job.finish);break;case"cutout":Yb(a,l.region,d,g,f,l.zBottom,l.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":$b(a,l.loops,d,g,f,l.zBottom,n.job,s,l.tabs);break;case"online":case"vcarve":qb(a,l.lines,g,f,l.zBottom);break;case"chamfer":zb(a,l.levels.map(x=>x.z>=n.analysis.top-1e-6?{...x,z:x.z+c-n.analysis.top}:x),g);break}l.moves=a.moves}return n}var Rb,Lb,Nb,Iu,kn,Gp,Jb,jb,Ru,Lu=ce(()=>{no();oo();Rb=3,Lb=3.5,Nb=.02;Iu=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,o=this.clearZ;s&&this.travel&&(o=Math.min(o,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,o),this.rapid(t,e,o),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},kn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let o=this.p[s-1],c=this.p[s%this.p.length],l=this.s[s]-this.s[s-1]||1,a=(i-this.s[s-1])/l;return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}breaks(t,e){let i=[],s=this.length;for(let o=Math.floor(t/s);o*s<=e;o++)for(let c=0;c<this.p.length;c++){let l=o*s+this.s[c];l>t+1e-9&&l<e-1e-9&&i.push(l)}return i}project([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=this.p[o],l=this.p[(o+1)%this.p.length],a=l[0]-c[0],f=l[1]-c[1],d=a*a+f*f||1,g=Math.max(0,Math.min(1,((t-c[0])*a+(e-c[1])*f)/d)),p=Math.hypot(t-(c[0]+a*g),e-(c[1]+f*g));p<s&&(s=p,i=this.s[o]+g*Math.sqrt(d))}return{at:i,dist:s}}nearest([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=(this.p[o][0]-t)**2+(this.p[o][1]-e)**2;c<s&&(s=c,i=this.s[o])}return i}};Gp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};Jb=Math.tan(70*Math.PI/180);jb=Math.tan(50*Math.PI/180);Ru=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=me(t,-(s*Math.SQRT1_2+.02));for(let g=0;g<a;g++){let p=c+g*s,x=[];for(let _ of d)for(let b=0;b<_.length;b++){let[y,v]=_[b],[A,E]=_[(b+1)%_.length];v<=p!=E<=p&&x.push(y+(p-v)/(E-v)*(A-y))}x.sort((_,b)=>_-b);for(let _=0;_+1<x.length;_+=2)for(let b=Math.max(0,Math.ceil((x[_]-o)/s));b<=Math.min(l-1,Math.floor((x[_+1]-o)/s));b++){let y=g*l+b;f[y]<=e+1e-6&&i<f[y]&&(f[y]=i)}}}over(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=(i+1.5*s)/s,g=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let x=0;x<=g;x++){let _=(t.x+(e.x-t.x)*x/g-o)/s,b=(t.y+(e.y-t.y)*x/g-c)/s;for(let y=Math.max(0,Math.ceil(b-d));y<=Math.min(a-1,Math.floor(b+d));y++)for(let v=Math.max(0,Math.ceil(_-d));v<=Math.min(l-1,Math.floor(_+d));v++)(v-_)**2+(y-b)**2<=d*d&&f[y*l+v]>p&&(p=f[y*l+v])}return p+1}}});function Ac(n){let t=n.flatMap(_=>_.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(_=>_[0])),i=Math.min(...t.map(_=>_[1])),s=Math.max(...t.map(_=>_[0])),o=Math.max(...t.map(_=>_[1])),c=n.map(_=>({..._,pts:_.pts.map(([b,y])=>[b-e,y-i])})),l=c.map(_=>_.closed&&_.pts.length>2&&Math.abs(je(Qp(_.pts)))>Rs?nm(Qp(_.pts)):null),a=l.map(_=>_?je(_):0),f=c.map((_,b)=>{let y=_.pts[0],v=-1,A=0;return l.forEach((E,S)=>{!E||S===b||a[S]<=a[b]||!Mi(y,E)||(A++,(v<0||a[S]<a[v])&&(v=S))}),{parent:v,depth:A}}),d=l.map(_=>_?iM(_):null),g=_=>c[_].layer??c[_].color,p=(_,b)=>d[_]&&d[b]&&g(_)===g(b)&&Math.hypot(d[_].x-d[b].x,d[_].y-d[b].y)<.05;f.forEach((_,b)=>{if(_.step=null,!d[b])return;let y=0,v=b;for(let E=_.parent;E>=0&&p(b,E);E=f[E].parent)y++,v=E;let A=f.some((E,S)=>E.parent===b&&p(b,S));(y||A)&&f[v].depth>0&&(_.step=y,_.last=!A,_.top=v)});let x=new Map;return f.forEach(_=>{_.top!==void 0&&_.step!==null&&x.set(_.top,(x.get(_.top)||0)+1)}),f.forEach(_=>{_.top!==void 0&&_.step!==null&&(_.of=x.get(_.top))}),{shapes:c,loops:l,areas:a,nest:f,circles:d,size:[s-e,o-i]}}function iM(n){if(n.length<12)return null;let t=n.reduce((o,c)=>o+c[0],0)/n.length,e=n.reduce((o,c)=>o+c[1],0)/n.length,i=n.map(o=>Math.hypot(o[0]-t,o[1]-e)),s=i.reduce((o,c)=>o+c,0)/i.length;return s>0&&i.every(o=>Math.abs(o-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(je(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function im(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function sm(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...ui("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1,vcarve:1},disabled:{},toolOverride:{}}}function Nu(n){let t=new Map,e=o=>Math.round(o*100)/100,i=new Set(n.shapes.map(o=>o.layer??o.color)).size>1;n.shapes.forEach((o,c)=>{let l=im(n,c),a=n.nest[c],f=n.circles[c],d=i?`${o.layer??o.color}:`:"",g,p,x;if(!n.loops[c])g=`line:${d}`,p="line",x="line";else if(l==="outside"&&a.depth===0)g=`outline:${d}`,p="outline",x="outline";else if(f&&a.step!==null&&a.step!==void 0){let _=c;for(;n.nest[_].step>0;)_=n.nest[_].parent;let b=[];for(let y=_;y>=0;)b.push(e(2*n.circles[y].r)),y=n.nest.findIndex((A,E)=>A.parent===y&&n.nest[E].step===n.nest[y].step+1);g=`cb:${d}${b.join("/")}:${a.step}`,p="counterbore",x={d:2*f.r,sizes:b,step:a.step,last:a.last}}else if(f)g=`circle:${d}${e(2*f.r)}:${l}`,p="circle",x={d:2*f.r};else{let _=eo([n.loops[c]]),b=_.maxX-_.minX,y=_.maxY-_.minY,v=Math.abs(n.areas[c]-b*y)<.01*b*y;g=`shape:${d}${e(b)}x${e(y)}:${Math.round(n.areas[c])}:${l}`,p=v?"rect":"shape",x={w:b,h:y}}t.has(g)||t.set(g,{key:g,kind:p,label:x,layer:i?o.layer??o.color:null,idx:[],cut:l}),t.get(g).idx.push(c)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((o,c)=>s[o.kind]-s[c.kind]||(c.label?.d||0)-(o.label?.d||0)||o.key.localeCompare(c.key))}function Pr(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function is(n,t,e,i=null){let s=n.shapes[e],o=t.shapes?.[e]||i&&t.groups?.[i.get(e)],c=t.layers?.[s.layer??s.color],l=o?.cut||c?.cut||im(n,e),a=n.nest[e],f=l==="pocket"&&a.step!==null&&a.step!==void 0,d=t.stock?.thickness,g=()=>{let _=t.depths.pocket*(a.step+1);return d>0?Math.min(_,d*(a.step+1)/(a.of||2)):_},p=o?.depth!==void 0?o.depth:c?.depth!==void 0?c.depth:f?g():l==="pocket"||l==="online"||l==="vcarve"?t.depths[l]:null;return{cut:l==="online"||l==="vcarve"||l==="off"||n.loops[e]?l:"online",depth:l==="vcarve"&&p==null?t.depths.vcarve??1:p}}function Cc(n,t){let[e,i]=n.size,s=t.stock,o=s.fit?e+2*s.margin:Math.max(e,s.width),c=s.fit?i+2*s.margin:Math.max(i,s.depth),l=s.thickness;return{minX:(e-o)/2,minY:(i-c)/2,maxX:(e+o)/2,maxY:(i+c)/2,bottom:0,top:l,width:o,depth:c,thickness:l}}function Du(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function rm(n,t,e,i={}){e={...e,material:so(e.material)};let s=k=>jc(k,e.units),o=Cc(n,e),c=o.top,l=[],a=[],f=t.filter(k=>k.kind==="flat").sort((k,J)=>J.diameter-k.diameter),d=e.material==="aluminum"?8:12.8,g=new Set,p=k=>(g.add(k.id),k),x=k=>k==null||k>=c-1e-6?-e.throughDepth:Math.max(c-k,0),_=k=>c-k,b=k=>k==null||k>=c-1e-6?"through":`${s(k)} deep`,y=new Map,v=Pr(Nu(n));n.shapes.forEach((k,J)=>{let W=is(n,e,J,v);if(W.cut==="off")return;let ot=x(W.depth);if(ot>=c-1e-6)return;let _t=`${W.cut}@${ot}`;y.has(_t)||y.set(_t,{cut:W.cut,z:ot,depth:W.depth,idx:[]}),y.get(_t).idx.push(J)});let A=[...y.values()],E=n.shapes.map((k,J)=>is(n,e,J,v).cut),S=k=>{for(let J=n.nest[k].parent;J>=0;J=n.nest[J].parent)if(E[J]==="pocket")return!0;return!1},I=k=>A.filter(J=>J.cut===k).sort((J,W)=>W.z-J.z),T=(k,J)=>to(me(me(k,-J),J))/Math.max(to(k),Rs);for(let k of I("pocket")){let J=n.loops.map((kt,Nt)=>kt&&E[Nt]==="outside"&&k.idx.some(Xt=>tm(n,Nt,Xt))?kt:null).filter(Boolean),W=Qe(fn(Kp(k.idx.map(kt=>n.loops[kt])),an(J)),Rs);if(!W.length)continue;let ot=f.filter(kt=>kt.diameter<=d&&Ec(kt,_(k.z))&&me(W,-kt.diameter/2).length);if(!ot.length){l.push({kind:"notool",text:`No end mill fits the pockets ${b(k.depth)}.`});continue}let _t=ot.map(kt=>({t:kt,c:T(W,kt.diameter/2)})),bt=_t.find(kt=>kt.c>=.95)||_t.reduce((kt,Nt)=>Nt.c>kt.c?Nt:kt);bt.c<.995&&l.push({kind:"corners",text:`${bt.t.name} leaves the pockets' tightest corners rounded.`}),a.push({id:`pocket@${k.z}`,kind:"pocket",label:k.idx.length>1?`Clear ${k.idx.length} pockets`:"Clear the pocket",tool:p(bt.t),zTop:c,zBottom:k.z,region:W,detail:b(k.depth)})}let C=k=>k.slice().sort((J,W)=>Math.abs(J.diameter-6.35)-Math.abs(W.diameter-6.35))[0]||null,w=(k,J)=>{let W=f.filter(ot=>ot.diameter<=d&&Ec(ot,k)&&J(ot));return W.find(ot=>g.has(ot.id))||C(W)},N=k=>E[k]==="outside"&&n.loops[k]&&!S(k),F=k=>n.nest[k].depth>0,U=(Gn[e.finish]||Gn.balanced).allowance,G=(k,J)=>me([J],-(k.diameter/2+U+.1)).length>0;function H(k,J,W){let ot=f.filter(Nt=>Nt.diameter<=d&&Ec(Nt,_(k.z))),_t=C(ot),bt=new Map,kt=0;for(let Nt of J){let Xt=n.loops[Nt],dt=ot.filter(Pt=>G(Pt,Xt)),pt=dt.find(Pt=>g.has(Pt.id))||C(dt);if(!pt){kt++;continue}bt.has(pt)||bt.set(pt,[]),bt.get(pt).push(Xt)}kt&&l.push({kind:"notool",text:`No end mill fits inside ${kt>1?`${kt} shapes`:"a shape"} cut ${b(k.depth)} with room to move: left uncut.`});for(let Nt=!0;Nt&&bt.size>1;){Nt=!1;for(let[Xt,dt]of[...bt].filter(([pt])=>!g.has(pt.id)&&pt!==_t).sort((pt,Pt)=>pt[1].length-Pt[1].length)){let pt=[...bt.keys()].filter(Pt=>Pt!==Xt).sort((Pt,ee)=>ee.diameter-Pt.diameter);if(dt.every(Pt=>pt.some(ee=>G(ee,Pt)))){for(let Pt of dt)bt.get(pt.find(ee=>G(ee,Pt))).push(Pt);bt.delete(Xt),Nt=!0;break}}}for(let[Nt,Xt]of[...bt].sort((dt,pt)=>pt[0].diameter-dt[0].diameter))a.push({id:`inside@${k.z}#${Nt.id}${W?":tabs":""}`,kind:"inside",label:`${W?"Cut round the windows":Xt.length>1?`Cut ${Xt.length} shapes inside`:"Cut inside the shape"}`,tool:p(Nt),zTop:c,zBottom:k.z,loops:Xt,region:Xt,tabs:W&&k.z<0&&e.tabs.enabled,detail:`${b(k.depth)}${W&&k.z<0&&e.tabs.enabled?" \xB7 tabs hold the parts in them":""}`})}for(let k of I("inside")){let J=W=>n.shapes.some((ot,_t)=>N(_t)&&tm(n,_t,W));H(k,k.idx.filter(W=>!J(W)),!1),H(k,k.idx.filter(J),!0)}for(let k of I("outside"))for(let J of[!0,!1]){let W=k.idx.filter(kt=>N(kt)&&F(kt)===J);if(!W.length)continue;let ot=Kp(W.map(kt=>n.loops[kt])),_t=w(_(k.z),()=>!0);if(!_t){l.push({kind:"notool",text:`No end mill is long enough to cut out ${b(k.depth)} (${s(_(k.z))}).`});continue}let bt=k.z<0;a.push({id:`cutout${J?"-in":""}@${k.z}`,kind:"cutout",inner:J,label:J?"Cut out the parts in the windows":"Cut out the parts",tool:p(_t),zTop:c,zBottom:k.z,region:ot,tabs:bt,detail:`${b(k.depth)}${bt?` \xB7 ${e.tabs.enabled?`${e.tabs.count} tabs each`:"no tabs"}`:""}`})}for(let k of I("online")){let J=f.filter(_t=>Ec(_t,_(k.z))),W=J.filter(_t=>g.has(_t.id)).sort((_t,bt)=>_t.diameter-bt.diameter)[0]||J.sort((_t,bt)=>_t.diameter-bt.diameter)[0];if(!W){l.push({kind:"notool",text:`No end mill reaches ${b(k.depth)} for the lines.`});continue}let ot=k.idx.map(_t=>({pts:n.shapes[_t].pts,closed:!!n.loops[_t]}));a.push({id:`online@${k.z}`,kind:"online",label:"Cut on the lines",tool:p(W),zTop:c,zBottom:k.z,lines:ot,count:k.idx.length,detail:`${k.idx.length} line${k.idx.length>1?"s":""} \xB7 ${b(k.depth)} \xB7 a groove ${s(W.diameter)} wide`})}let B=t.filter(k=>(k.kind==="vbit"||k.kind==="chamfer")&&k.angle>0&&k.angle<180);for(let k of I("vcarve")){let J=_(k.z),W=Nt=>Nt.diameter/2>=J*Math.tan(ra(Nt))-1e-6&&(!Nt.fluteLength||Nt.fluteLength>=J-1e-6),ot=B.filter(W),_t=ot.find(Nt=>g.has(Nt.id))||ot.sort((Nt,Xt)=>Math.abs(Nt.angle-90)-Math.abs(Xt.angle-90)||Nt.diameter-Xt.diameter)[0];if(!_t){l.push({kind:"notool",text:B.length?`No V-bit in your Tool Library reaches ${s(J)} deep for the V-carve.`:"A V-carve needs a V-bit in your Tool Library."});continue}let bt=k.idx.map(Nt=>({pts:n.shapes[Nt].pts,closed:!!n.loops[Nt]})),kt=2*J*Math.tan(ra(_t));a.push({id:`vcarve@${k.z}`,kind:"vcarve",label:"V-carve the lines",tool:p(_t),zTop:c,zBottom:k.z,lines:bt,width:kt,count:k.idx.length,detail:`${k.idx.length} line${k.idx.length>1?"s":""} \xB7 ${s(J)} deep \xB7 ${s(kt)} wide at the top \xB7 ${Math.round(_t.angle)}\xB0 bit`})}let q=k=>k.kind==="online"||k.kind==="vcarve"?0:k.kind==="pocket"?1:k.kind==="cutout"&&k.inner?2:k.kind==="inside"?3:4;a.sort((k,J)=>q(k)-q(J)||J.zBottom-k.zBottom);for(let k of a){let J=e.toolOverride?.[k.id];if(J){let W=t.find(ot=>ot.id===J);W&&(k.tool=W)}k.enabled=!e.disabled?.[k.id],k.feeds=Jc(k.kind==="vcarve"?{...k.tool,diameter:Math.min(k.tool.diameter,k.width)}:k.tool,e.material,e.finish,i)}if(e.chamfer?.size>0){let k=sM({a:n,job:e,tools:t,stock:o,ops:a,warnings:l,L:s});k&&(k.enabled=!e.disabled?.[k.id],k.feeds=Jc({...k.tool,diameter:Math.min(k.tool.diameter,2*(k.size+Cr))},e.material,e.finish,i),a.push(k))}let j=e.tabs.enabled?e:{...e,tabs:{...e.tabs,enabled:!1}},st={top:c,size:[n.size[0],n.size[1],c]};return i.maxRpm>0&&i.maxRpm<zf&&l.push({kind:"spindle",text:`Spindle max is ${Math.round(i.maxRpm)} RPM (${i.source||"$30"}), so every bit is planned at ${Math.round(i.maxRpm)} RPM and its feed slowed to match. If the spindle goes faster, ${String(i.source||"$").startsWith("$")?"set its maximum in Firmware settings":"check its settings in the drive and in Firmware settings"}.`}),{analysis:st,stock:o,zero:Du(o,e.zero),ops:a,warnings:l,job:j,limits:i}}function sM({job:n,tools:t,stock:e,ops:i,warnings:s,L:o}){let c=n.chamfer.size,l=n.chamfer.edges||"all",a=e.top,f=t.filter(W=>(W.kind==="vbit"||W.kind==="chamfer")&&W.angle>0&&W.angle<180),d=W=>W.diameter/2>=c+Cr+.1&&(!W.fluteLength||W.fluteLength>=(c+Cr)/Math.tan(ra(W))-1e-6),g=t.find(W=>W.id===n.toolOverride?.chamfer&&f.includes(W)),p=g&&d(g)?g:null;g&&!p&&s.push({kind:"chamfer",text:`${g.name} is too small for a ${o(c)} chamfer, so another V-bit is used.`});let x=p||f.filter(d).sort((W,ot)=>Math.abs(W.angle-90)-Math.abs(ot.angle-90)||W.diameter-ot.diameter)[0];if(!x)return s.push({kind:"chamfer",text:f.length?`No V-bit in your Tool Library is wide enough for a ${o(c)} chamfer.`:"Adding a chamfer to top surfaces needs a V-bit in your Tool Library."}),null;let _=(c+Cr)/Math.tan(ra(x)),b={stock:e,ops:i},y=Cu(b),v=Hp(b);if(!v.length)return s.push({kind:"chamfer",text:"No cut makes an edge to chamfer."}),null;let A=[[e.minX,e.minY],[e.maxX,e.minY],[e.maxX,e.maxY],[e.minX,e.maxY]],E=an(y.flatMap(W=>W.region)),S=Qe(fn(fn([A],v),E),Rs),I=W=>W.kind==="cutout"?fn(me(W.region,W.tool.diameter),W.region):W.kind==="inside"?fn(W.loops,me(W.loops,-W.tool.diameter)):W.region,T=i.filter(W=>W.enabled!==!1&&W.kind!=="online"&&W.kind!=="vcarve"&&W.kind!=="chamfer"),C=T.filter(W=>W.zBottom>0).map(W=>{let ot=T.filter(_t=>_t.zBottom<W.zBottom).flatMap(I);return{z:W.zBottom,area:ot.length?fn(I(W),ot):I(W)}}),w=W=>an([...y.filter(ot=>ot.z>W).flatMap(ot=>ot.region),...a>W?S:[],...C.filter(ot=>ot.z>W).flatMap(ot=>ot.area)]),N=n.tabs.height??ui(n.material).height,F=n.tabs.length??ui(n.material).length,U=W=>{if(!n.tabs.enabled)return[];let ot=[];for(let _t of i){if(_t.enabled===!1||!_t.tabs||_t.zBottom>0)continue;let bt=_t.tool.diameter/2,kt=_t.kind==="cutout"?Yp(_t.region,bt,n):_t.kind==="inside"?rM(_t.loops,bt,n):[];for(let Nt of kt)ot.push({q:Nt,rad:F/2+bt+W+.5})}return ot.map(({q:[_t,bt],rad:kt})=>Array.from({length:24},(Nt,Xt)=>[_t+kt*Math.cos(Xt*Math.PI/12),bt+kt*Math.sin(Xt*Math.PI/12)]))},G=me(v,.05),H=x.diameter/2,B=c+Cr,q=!1,j=!1,st=0,k=[],J=[...new Set(y.map(W=>W.z))].filter(W=>W>ns).sort((W,ot)=>ot-W);for(let W of J){let ot=W-_;if(ot<-n.throughDepth+.1){q=!0;continue}let _t=Qe(an(y.filter(te=>te.z>=W-ns).flatMap(te=>te.region)),Rs);if(!_t.length)continue;let bt=W<a-ns?w(W+ns):[],kt=Qe(fn(w(Math.max(ot,ns)+ns),me(_t,.01)),Rs),Nt=n.tabs.enabled&&ot<=Math.max(ns,N+.2),Xt=Nt?U(H):[],dt=Math.min(H,(a-ot)*Math.tan(ra(x))),pt=an([...W<a-ns?me(bt,H+.1):[],...me(S,dt+.1),...me(kt,B+.1),...Xt]),Pt=[];for(let[te,...De]of qn(Lf(_t,Cr)))l!=="inside"&&Pt.push(te),l!=="outside"&&Pt.push(...De);let ee=te=>!Ps(te,G)||Ps(te,pt),Ut=Pt.filter(te=>{if(!te.some(se=>Ps(se,G)))return!1;let De=0;for(let se=0;se<te.length;se++){let fe=te[se],Se=te[(se+1)%te.length],de=Math.hypot(Se[0]-fe[0],Se[1]-fe[1]),Te=Math.max(1,Math.ceil(de/.25));for(let Oe=0;Oe<Te;Oe++)if(ee([fe[0]+(Se[0]-fe[0])*Oe/Te,fe[1]+(Se[1]-fe[1])*Oe/Te]))De=0;else if((De+=de/Te)>=.5)return!0}return st++,!1});Ut.length&&(k.push({z:W,depth:_,loops:Ut,bad:pt,keep:G}),Nt&&Xt.length&&l!=="inside"&&(j=!0))}return q&&s.push({kind:"chamfer",text:`Some edges are too low to chamfer ${o(c)} without cutting the spoilboard.`}),k.length?(j&&s.push({kind:"chamfer",text:"The chamfer lifts over the tabs: sand those spots after breaking the part free."}),st&&s.push({kind:"chamfer",text:`${st} edge${st>1?"s are":" is"} left square: a step below or other material is too close for a ${o(c)} chamfer.`}),{id:"chamfer",kind:"chamfer",label:"Add Chamfer to top surfaces",tool:x,zTop:a,zBottom:Math.min(...k.map(W=>W.z-W.depth)),region:an(y.flatMap(W=>W.region)),levels:k,show:k.map(W=>({z:W.z,loops:W.loops})),size:c,angle:x.angle/2,detail:`${o(c)} wide \xB7 ${Math.round(x.angle)}\xB0 bit \xB7 ${{all:"all edges",outside:"outside edges",inside:"pockets and holes"}[l]}`}):(s.push({kind:"chamfer",text:`No edge can take a ${o(c)} chamfer with ${x.name}.`}),null)}function rM(n,t,e){let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let o of n)for(let c of Hn(Qe(me([nm(o)],-t),.001),.005).filter(l=>je(l)>0)){let l=c.map((f,d)=>Math.hypot(c[(d+1)%c.length][0]-f[0],c[(d+1)%c.length][1]-f[1])),a=l.reduce((f,d)=>f+d,0);for(let f=0;f<i;f++){let d=(f+.5)/i*a,g=0;for(;g<c.length-1&&d>l[g];)d-=l[g++];let p=c[g],x=c[(g+1)%c.length],_=l[g]?d/l[g]:0;s.push([p[0]+(x[0]-p[0])*_,p[1]+(x[1]-p[1])*_])}}return s}function tm(n,t,e){if(!n.loops[e]||n.areas[t]>=n.areas[e])return!1;for(let i=n.nest[t].parent;i>=0;i=n.nest[i].parent)if(i===e)return!0;return!1}function Pc(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Tc,Rs,ns,ra,Cr,Kp,em,Ec,Qp,nm,om=ce(()=>{no();oo();Kc();Pu();Lu();Tc={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",vcarve:"V-carve on the line",off:"Off"},Rs=.01,ns=1e-4,ra=n=>n.angle*Math.PI/360,Cr=.25,Kp=n=>Qe(me(me(an(n),.01),-.01),Rs),em=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],Ec=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t,Qp=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,nm=n=>je(n)<0?n.slice().reverse():n});function am(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:o=!1,spindleDelay:c=3}=t,l=o?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${ss(s)}`:"G53 G0 Z0",a=n.zero,f=n.stock,d=[Ls(`ncCAM: ${e}`),Ls(`Stock ${ss(f.width)} x ${ss(f.depth)} x ${ss(f.thickness)} mm, ${(us[n.job.material]||{}).name||n.job.material}, ${(Gn[n.job.finish]||{}).name||n.job.finish}`),Ls(`Zero: X Y at the ${aM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],g=n.ops.filter(A=>A.enabled&&A.moves&&A.moves.length);for(let A of[...new Map(g.map(E=>[E.tool.id,E.tool])).values()])d.push(Ls(`T${fs(A,i)}: ${A.name}, ${ss(A.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,x=null,_={},b=null,y=null,v=-1/0;for(let A of g){(!x||A.tool.id!==x.id)&&(x&&d.push("M5"),d.push(l,`M6 T${fs(A.tool,i)}`,Ls(A.tool.name)),x=A.tool,v=!ro(A.tool)&&A.tool.fluteLength>0?p-A.tool.fluteLength:-1/0,ro(A.tool)?(d.push(`M3 S${A.feeds.rpm}`),c>0&&d.push(`G4 P${c}`)):d.push(Ls("No spindle: this tool does not spin")),_={},b=null,y=null),d.push(Ls(`${A.label}${A.detail?": "+A.detail:""}`));for(let E of A.moves){let S=ss(E.x-a.x),I=ss(E.y-a.y),T=ss(Math.max(E.z,v)-a.z);if(E.r&&(S!==_.x||I!==_.y)&&T!==_.z){let F=_.z===void 0||+T<+_.z?[`X${S} Y${I}`,`Z${T}`]:[`Z${T}`,`X${S} Y${I}`];for(let U of F)d.push(`${y==="G0"?"":"G0 "}${U}`),y="G0";_={x:S,y:I,z:T};continue}if(S===_.x&&I===_.y&&T===_.z)continue;let C=E.r?"G0":"G1",w=C===y?"":C;S!==_.x&&(w+=` X${S}`),I!==_.y&&(w+=` Y${I}`),T!==_.z&&(w+=` Z${T}`),!E.r&&E.f!==b&&(w+=` F${Math.round(E.f)}`,b=E.f),w=w.trim(),!(!w||w===C)&&(d.push(w),y=C,_={x:S,y:I,z:T})}}return d.push("M5",l,"M30",""),d.join(`
`)}function lm(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,o=null,c=null;for(let l of n.ops){if(!l.enabled||!l.moves)continue;(!c||l.tool.id!==c.id)&&(s+=(ro(l.tool)?e:0)+(c?i:0),c=l.tool);let a=0;for(let f of l.moves){if(o){let d=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);a+=d/(f.r?t:f.f)*60}o=f}l.seconds=a,s+=a}return s}var ss,oM,Ls,aM,cm=ce(()=>{oo();ss=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},oM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Ls=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>oM[t]??"")})`,aM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function lM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let o=0;o<3;o++){let c=Number(i[o+1])-s[o];if(c)return c>0}return!i[4]}function hm(n="",t=5e3){let e=async o=>{let c=await fetch(n+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([o,c])=>lM(o?.edition,c?.currentVersion)).catch(()=>!1),s=new Promise(o=>setTimeout(()=>o(!1),t));return Promise.race([i,s])}function um({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let o=e||(c=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}));return new Promise(c=>{let l=[],a=null,f=()=>{t.removeEventListener("message",d),clearTimeout(a),clearTimeout(g),c(l)},d=p=>{let x=p?.data;x?.type!=="cnc-data"||typeof x.data!="string"||!x.data.trim().startsWith("[SPINDLE:")||(l.push(x.data.trim()),clearTimeout(a),a=setTimeout(f,s))},g=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>o({command:"$SPINDLESH",meta:{sourceId:"ncCut2D",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var fm=ce(()=>{});function Ou(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++){let a=Math.hypot(l,c)*t;if(a>e+1e-6)continue;let f=Math.min(a,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let g=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(g)}s.push(l,c,d,a)}let o=Float32Array.from(s);return o.inner=Math.max(0,e-t*Math.SQRT1_2),o}function cM(n,t,e,i,s,o){let c=Math.hypot(i.x-e.x,i.y-e.y),l=Math.max(1,Math.ceil(c/(n.cell*.5))),a=!1;for(let f=s?0:1;f<=l;f++){let d=f/l,g=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,x=e.z+(i.z-e.z)*d;if(x>=n.top)continue;let _=Math.round(g),b=Math.round(p);for(let y=0;y<t.length;y+=4){let v=_+t[y],A=b+t[y+1];if(v<0||A<0||v>=n.nx||A>=n.ny)continue;let E=A*n.nx+v,S=x+t[y+2];if(n.h[E]>S+1e-4){if(s){n.h[E]>S+.05&&t[y+3]<=t.inner&&(a=!0);continue}n.h[E]=S,n.op[E]=o+1}}}return a}function dm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Fu(n,t,e,i,s){let o=(t.kind==="threadmill"?t.neck:t.diameter)/2,c=n.cell,l=o/c,a=t.kind==="ball"?H=>o-Math.sqrt(Math.max(0,o*o-H*H)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(H=>B=>B/H)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:g,sy:p,wx:x,wy:_,gap:b,deep:y,nx:v,ny:A}=n,E=1.5*c,S=l+1.5,I=(H,B,q,j)=>{let st=Math.hypot(B,q);if(st>S)return;let k=st*c;if(k<=o){let J=j+a(k);if(d[H]>J+1e-4)d[H]=J,n.op[H]=s+1,b[H]=1/0,y[H]=-1/0;else if(d[H]<J-1e-4)return;o-k>y[H]&&(y[H]=o-k,f&&o-k<E&&st>1e-6?(g[H]=B/st*(o-k),p[H]=q/st*(o-k),x[H]=-B/st,_[H]=-q/st):(g[H]=0,p[H]=0,x[H]=0,_[H]=0))}else f&&d[H]>j+1e-4&&k-o<b[H]&&(b[H]=k-o,g[H]=B/st*(o-k),p[H]=q/st*(o-k),x[H]=-B/st,_[H]=-q/st)},T=(e.x-n.x0)/c,C=(e.y-n.y0)/c,w=(i.x-n.x0)/c,N=(i.y-n.y0)/c;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let H=w-T,B=N-C,q=H*H+B*B,j=Math.max(0,Math.floor(Math.min(T,w)-S)),st=Math.min(v-1,Math.ceil(Math.max(T,w)+S)),k=Math.max(0,Math.floor(Math.min(C,N)-S)),J=Math.min(A-1,Math.ceil(Math.max(C,N)+S));for(let W=k;W<=J;W++)for(let ot=j;ot<=st;ot++){let _t=q>0?Math.max(0,Math.min(1,((ot-T)*H+(W-C)*B)/q)):0;I(W*v+ot,ot-(T+H*_t),W-(C+B*_t),e.z)}return}let F=Math.hypot(i.x-e.x,i.y-e.y),U=Math.max(1,Math.ceil(F/(c*.5))),G=Math.ceil(S);for(let H=1;H<=U;H++){let B=H/U,q=T+(w-T)*B,j=C+(N-C)*B,st=e.z+(i.z-e.z)*B;if(st>=n.top)continue;let k=Math.max(0,Math.floor(q-G)),J=Math.min(v-1,Math.ceil(q+G)),W=Math.max(0,Math.floor(j-G)),ot=Math.min(A-1,Math.ceil(j+G));for(let _t=W;_t<=ot;_t++)for(let bt=k;bt<=J;bt++)I(_t*v+bt,bt-q,_t-j,st)}}function pm(n,t){let e=new Li(n.stock,t||Li.cellFor(n.stock)),i=[];return n.ops.forEach((s,o)=>{if(!s.enabled||!s.moves)return;let c=Ou(s.tool,e.cell),l=null;for(let a of s.moves)l&&cM(e,c,l,a,!!a.r,o)&&i.push({op:s.id,at:a}),l=a}),{hm:e,collisions:i}}var Li,mm=ce(()=>{Li=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Ic=ce(()=>{Dr();Ku();wf();Af();Cf();om();Pu();Lu();cm();fm();mm();oo();Kc();no()});function uM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function fM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vm),this.state=Ne.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ne.DOLLY;break;case Zi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ne.ROTATE}break;case Zi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ne.PAN}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(ku)}function mM(n){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE||(n.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(vm))}function xM(n){this.enabled!==!1&&this._handleKeyDown(n)}function yM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ne.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ne.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(ku)}function vM(n){switch(this._trackPointer(n),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ne.NONE}}function _M(n){this.enabled!==!1&&n.preventDefault()}function bM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function MM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xm,ku,vm,Rc,ym,hM,on,In,Ne,Bu,Lc,_m=ce(()=>{sa();xm={type:"change"},ku={type:"start"},vm={type:"end"},Rc=new Hi,ym=new Dn,hM=Math.cos(70*ou.DEG2RAD),on=new K,In=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,Lc=class extends Wo{constructor(t,e=null){super(t,e),this.state=Ne.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new On,this._lastTargetPosition=new K,this._quat=new On().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new K,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new K,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fM.bind(this),this._onPointerDown=uM.bind(this),this._onPointerUp=dM.bind(this),this._onContextMenu=_M.bind(this),this._onMouseWheel=gM.bind(this),this._onKeyDown=xM.bind(this),this._onTouchStart=yM.bind(this),this._onTouchMove=vM.bind(this),this._onMouseDown=pM.bind(this),this._onMouseMove=mM.bind(this),this._interceptControlDown=bM.bind(this),this._interceptControlUp=MM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ne.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xm),this.update(),this.state=Ne.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;on.copy(e).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),e.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let l=on.length();c=this._clampDistance(l*this._scale);let a=l-c;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let l=new K(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let f=new K(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(l),this.object.updateMatrixWorld(),c=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Rc.origin.copy(this.object.position),Rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rc.direction))<hM?this.object.lookAt(this.target):(ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rc.intersectPlane(ym,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){on.setFromMatrixColumn(e,0),on.multiplyScalar(-t),this._panOffset.add(on)}_panUp(t,e){this.screenSpacePanning===!0?on.setFromMatrixColumn(e,1):(on.setFromMatrixColumn(e,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(t),this._panOffset.add(on)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let o=on.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,c=i.width,l=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(c,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function bm(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new oe(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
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
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function Mm(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new oe(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let o=new Io(i);o.colorSpace=Sn;let c=new Co(new ur({map:o,depthTest:!1,transparent:!0}));return c.scale.set(e*2,e,1),c.renderOrder=6,c}var zn,Ir,SM,Nc,Sm=ce(()=>{sa();_m();zn={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524",vcarve:"#e11d74"},Ir={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};SM=(n,t)=>n.some(e=>e.key===t);Nc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new _c({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new wo,this.camera=new xn(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Lc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new Vo(16777215,4478310,1.6));let t=new gr(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new gr(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Wn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new K((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),o=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),c=new K(-.45,-.8,.75).normalize(),l=[];for(let g of[t[0],e[0]])for(let p of[t[1],e[1]])for(let x of[t[2],e[2]])l.push(new K(g,p,x));let a=s.clone(),f=o*2,d=()=>{this.camera.position.copy(a).addScaledVector(c,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(a),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let g=0;g<8;g++){d();let p=1/0,x=-1/0,_=1/0,b=-1/0;for(let I of l){let T=I.clone().project(this.camera);p=Math.min(p,T.x),x=Math.max(x,T.x),_=Math.min(_,T.y),b=Math.max(b,T.y)}let y=Math.max((x-p)/2,(b-_)/2);if(!(y>0))break;let v=f*Math.tan(this.camera.fov*Math.PI/360),A=v*this.camera.aspect,E=new K().setFromMatrixColumn(this.camera.matrixWorld,0),S=new K().setFromMatrixColumn(this.camera.matrixWorld,1);a.addScaledVector(E,(p+x)/2*A).addScaledVector(S,(_+b)/2*v),f*=y/(1-i)}d(),this.controls.target.copy(a),this.controls.update()}showPart(t,e=[]){this.clear();let i=new Ge;i.setAttribute("position",new ke(t.positions,3)),i.setIndex(new ke(t.indices,1)),i.computeVertexNormals();let s=new Ee(i,new En({color:9348283,metalness:.15,roughness:.55,side:yn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let o=new bs(new dr(i,25),new ei({color:2832972,transparent:!0,opacity:.55}));this.content.add(o);for(let l of e)this.addLoops(l.loops,l.z,l.color,l.dashed,l.opacity);i.computeBoundingBox();let c=i.boundingBox;this.keepCamera||this.frame(c.min.toArray(),c.max.toArray())}addLoops(t,e,i,s,o=.95){for(let c of t){let l=c.map(([g,p])=>new K(g,p,e)),a=new Ge().setFromPoints([...l,l[0]]),f=s?new Bo({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:o,depthTest:!1}):new ei({color:i,transparent:!0,opacity:o,depthTest:!1}),d=new _s(a,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),o=new Go;if(o.setFromCamera(new jt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let a=o.intersectObjects(this.markers)[0];if(a?.object.userData.axis){this.onAxis?.(a.object.userData.axis);return}if(a){this.onMarker(a.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let c=o.intersectObject(this.pickMesh)[0];if(!c||!c.face)return;let l=c.face.normal.clone();l.dot(o.ray.direction)>0&&l.negate(),this.onPick([l.x,l.y,l.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:o,color:c,accent:l="#4c6ef5"}){this.clear();let a=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,g=Math.max(a,f,d),p=new Xi(a,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let x=new Ee(p,new En({color:c,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(x.renderOrder=2,this.content.add(x),this.content.add(new bs(new dr(p),new ei({color:new oe(c).multiplyScalar(.6)}))),e){let v=new Ge;v.setAttribute("position",new ke(e.positions,3)),v.setIndex(new ke(e.indices,1)),v.computeVertexNormals(),this.partMesh=new Ee(v,new En({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let _=o==="bed"?t.bottom:t.top,b=g*.014;this.markers=[];for(let v of i){let A=v.key===s,E=new Ee(new Wi(A?b*1.3:b,24,16),new Fn({color:A?l:16777215}));if(E.position.set(v.x,v.y,_),E.userData.key=v.key,E.renderOrder=4,E.material.depthTest=!1,!A){let I=new Ee(new Wi(b*1.25,24,16),new Fn({color:6187893,depthTest:!1}));I.renderOrder=3,E.add(I)}let S=new Ee(new Wi(b*3.5,12,8),new Fn({visible:!1}));if(S.userData.key=v.key,E.add(S),this.markers.push(S),this.content.add(E),A){let I=new Ee(new Uo(b*1.6,b*2,40),new Fn({color:l,transparent:!0,depthTest:!1,side:yn}));I.position.copy(E.position),I.renderOrder=4,this.content.add(I),this.pulse=I;let T=g*.24;for(let[C,w,N]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let F=new Xo(new K(...C),E.position,T,w,T*.15,T*.065);F.line.visible=!1;let U=new Ee(new ni(g*.0028,g*.0028,T*.86,12),new Fn({color:w,depthTest:!1}));U.position.y=T*.43,U.renderOrder=5,F.add(U),F.cone.material.depthTest=!1,F.renderOrder=5,F.cone.renderOrder=5,this.content.add(F);let G=Mm(N,w,g*.05);G.position.copy(E.position).add(new K(...C).multiplyScalar(T*1.18)),this.content.add(G);let H=new Ee(new ni(T*.1,T*.1,T*1.3,10),new Fn({visible:!1}));H.quaternion.setFromUnitVectors(new K(0,1,0),new K(...C)),H.position.copy(E.position).add(new K(...C).multiplyScalar(T*.65)),H.userData.axis=N.toLowerCase(),this.content.add(H),this.markers.unshift(H)}}}let y=Mm("Front",9675444,g*.04);y.position.set((t.minX+t.maxX)/2,t.minY-g*.08,t.bottom),this.content.add(y),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),SM(i,s)||(this.pulse=null),this.onFrame=v=>{if(!this.pulse)return;let A=v%1600/1600;this.pulse.scale.setScalar(1+A*1.6),this.pulse.material.opacity=.8*(1-A),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new K),o=t==="x"?new K(1,0,0):new K(0,0,1);i.matrixAutoUpdate=!1;let c=performance.now();return new Promise(l=>{let a=f=>{let d=Math.min(1,(f-c)/e),g=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Le().makeRotationAxis(o,Math.PI*g)).multiply(new Le().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(a):l()};requestAnimationFrame(a)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,o=t.ny,c=s*o,l=new Float32Array(c*3),a=new Float32Array(c*3),f=new oe(e);for(let A=0;A<o;A++)for(let E=0;E<s;E++){let S=A*s+E;l[S*3]=t.x0+E*t.cell,l[S*3+1]=t.y0+A*t.cell,l[S*3+2]=t.h[S],a[S*3]=f.r,a[S*3+1]=f.g,a[S*3+2]=f.b}let d=new Uint32Array((s-1)*(o-1)*6),g=0;for(let A=0;A<o-1;A++)for(let E=0;E<s-1;E++){let S=A*s+E,I=S+1,T=S+s,C=T+1;d[g++]=S,d[g++]=I,d[g++]=C,d[g++]=S,d[g++]=C,d[g++]=T}let p=new Ge;p.setAttribute("position",new ke(l,3).setUsage(Ts)),p.setAttribute("color",new ke(a,3).setUsage(Ts));let x=new Float32Array(c*3);for(let A=0;A<c;A++)x[A*3+2]=1;p.setAttribute("normal",new ke(x,3).setUsage(Ts));let _=new Float32Array(c*4);for(let A=0;A<c;A++)_[A*4+2]=t.h[A],_[A*4+3]=t.h[A];p.setAttribute("wall",new ke(_,4).setUsage(Ts)),p.setIndex(new ke(d,1));let b=new En({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Ir.aluminum?.5:.05,side:yn});bm(b,t.bottom,!1,f);let y=new Ee(p,b);this.content.add(y),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let v=new En({color:f.clone().multiplyScalar(.7),roughness:.9,side:yn});if(bm(v,t.bottom,!0),this.content.add(new Ee(p,v)),i){let A=new Ge;A.setAttribute("position",new ke(i.positions,3)),A.setIndex(new ke(i.indices,1)),A.computeVertexNormals(),this.partGhost=new Ee(A,new En({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Wn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(o-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let g=0;g<t.nx;g++)i.push(g);for(let g=1;g<t.ny;g++)i.push(g*t.nx+t.nx-1);for(let g=t.nx-2;g>=0;g--)i.push((t.ny-1)*t.nx+g);for(let g=t.ny-2;g>=0;g--)i.push(g*t.nx);let s=new Float32Array(i.length*6),o=new Float32Array(i.length*6),c=[],l=[[0,-1],[1,0],[0,1],[-1,0]],a=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let g=0;g<i.length;g++){let p=i[g],x=t.x0+p%t.nx*t.cell,_=t.y0+Math.floor(p/t.nx)*t.cell;s.set([x,_,t.h[p],x,_,t.bottom],g*6);let[b,y]=l[g<a[0]?0:g<a[1]?1:g<a[2]?2:3];if(o.set([b,y,0,b,y,0],g*6),g<i.length-1){let v=g*2;c.push(v,v+1,v+3,v,v+3,v+2)}}let f=new Ge;f.setAttribute("position",new ke(s,3).setUsage(Ts)),f.setAttribute("normal",new ke(o,3)),f.setIndex(c);let d=new Ee(f,new En({color:e.clone().multiplyScalar(.85),roughness:.85,side:yn}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:o,geo:c,base:l}=s,a=o.nx,f=o.ny,d=o.h,g=c.attributes.position,p=c.attributes.color,x=c.attributes.normal,_=c.attributes.wall,b=new oe,y=Math.max(0,t),v=Math.min(f-1,e),A=o.cell*1.5,E=(w,N,F)=>{let U=d[N*a+w],G=0;for(let H=-1;H<=1;H++)for(let B=-1;B<=1;B++){let q=w+B,j=N+H;(B||H)&&q>=0&&j>=0&&q<a&&j<f&&(G=Math.max(G,F*(d[j*a+q]-U)))}return G};for(let w=y;w<=v;w++)for(let N=0;N<a;N++){let F=w*a+N;g.array[F*3]=o.x0+N*o.cell+(o.sx?o.sx[F]:0),g.array[F*3+1]=o.y0+w*o.cell+(o.sy?o.sy[F]:0),g.array[F*3+2]=d[F];let U=o.op[F];if(U){let G=i[U-1];G.ink?b.copy(l).lerp(G,.9):(b.copy(l).lerp(G,.28),b.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[F]-o.bottom)/Math.max(1,o.top-o.bottom)))))}else b.copy(l);p.array[F*3]=b.r,p.array[F*3+1]=b.g,p.array[F*3+2]=b.b}let S=g.array,I=Math.max(0,y-1),T=Math.min(f-1,v+1);for(let w=I;w<=T;w++)for(let N=0;N<a;N++){let F=w*a+N,U=_.array,G=E(N,w,1),H=E(N,w,-1);if(U[F*4]=0,U[F*4+1]=0,U[F*4+2]=d[F],U[F*4+3]=d[F],o.wx&&(o.wx[F]||o.wy[F])&&(G>A||H>A)){U[F*4]=o.wx[F],U[F*4+1]=o.wy[F],U[F*4+2]=d[F]-H,U[F*4+3]=d[F]+G,x.array[F*3]=0,x.array[F*3+1]=0,x.array[F*3+2]=1;continue}let B=(w*a+Math.max(0,N-1))*3,q=(w*a+Math.min(a-1,N+1))*3,j=(Math.max(0,w-1)*a+N)*3,st=(Math.min(f-1,w+1)*a+N)*3,k=S[q]-S[B],J=S[q+1]-S[B+1],W=S[q+2]-S[B+2],ot=S[st]-S[j],_t=S[st+1]-S[j+1],bt=S[st+2]-S[j+2],kt=J*bt-W*_t,Nt=W*ot-k*bt,Xt=k*_t-J*ot,dt=Math.hypot(kt,Nt,Xt)||1;Xt<0&&(kt=-kt,Nt=-Nt,Xt=-Xt),x.array[F*3]=kt/dt,x.array[F*3+1]=Nt/dt,x.array[F*3+2]=Xt/dt}g.addUpdateRange(y*a*3,(v-y+1)*a*3),p.addUpdateRange(y*a*3,(v-y+1)*a*3),x.addUpdateRange(I*a*3,(T-I+1)*a*3),_.addUpdateRange(I*a*4,(T-I+1)*a*4),g.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=!0,_.needsUpdate=!0;let C=s.sides.g.attributes.position;s.sides.edge.forEach((w,N)=>{C.array[N*6+2]=d[w]}),C.needsUpdate=!0}setTool(t,e){for(let g of[...this.tool.children])this.tool.remove(g),g.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let g=new En({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new En({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),x=6,_=26,b=3.5,y=new Ee(new Ms(b*.55,x,32),p);y.rotation.x=-Math.PI/2,y.position.z=x/2;let v=new Ee(new ni(b,b,_,32),g);v.rotation.x=Math.PI/2,v.position.z=x+_/2,this.tool.add(y,v);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,o=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),c=new En({color:14015457,metalness:.85,roughness:.3}),l;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let g=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);l=new Ee(new Ms(i,g,48),c),l.rotation.x=-Math.PI/2,l.position.z=g/2}else if(t.kind==="ball"){l=new Wn;let g=new Ee(new ni(i,i,o-i,64),c);g.rotation.x=Math.PI/2,g.position.z=i+(o-i)/2;let p=new Ee(new Wi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),c);p.rotation.x=Math.PI/2,p.position.z=i,l.add(g,p)}else l=new Ee(new ni(i,i,o,64),c),l.rotation.x=Math.PI/2,l.position.z=o/2;let a=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new Ee(new ni(a,a,f,32),new En({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=o+f/2,this.tool.add(l,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Wn;for(let e of t){let i=e.track;if(!i)continue;let s=[],o=[];for(let l=4;l<i.length;l+=4)(i[l+3]>0?s:o).push(i[l-4],i[l-3],i[l-2]+.02,i[l],i[l+1],i[l+2]+.02);let c=(l,a,f)=>{if(!l.length)return;let d=new Ge;d.setAttribute("position",new ze(l,3));let g=new bs(d,new ei({color:a,transparent:!0,opacity:f}));g.renderOrder=3,this.paths.add(g)};c(s,zn[e.kind]||"#1abc9c",.75),c(o,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function TM(){return new Promise((n,t)=>{let e=indexedDB.open(wM,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function zu(n,t){let e=await TM();return new Promise((i,s)=>{let o=e.transaction("kv",n),c=t(o.objectStore("kv"));o.oncomplete=()=>{e.close(),i(c?.result)},o.onerror=o.onabort=()=>{e.close(),s(o.error)}})}function AM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function PM(){try{if(await os("migrated"))return;let n=await new Promise(t=>{let e=indexedDB.open(EM,1);e.onupgradeneeded=()=>{e.transaction.abort(),t(null)},e.onsuccess=()=>t(e.result),e.onerror=e.onblocked=()=>t(null)});if(n)try{let t=i=>new Promise(s=>{let o=n.transaction("kv","readonly").objectStore("kv").get(i);o.onsuccess=()=>s(o.result),o.onerror=()=>s(void 0)}),e=(await t("recent")||[]).filter(Oc);for(let i of e){let s=await t(`part:${i.key}`);s&&await rs(`part:${i.key}`,s)}e.length&&!Array.isArray(await os("recent"))&&await rs("recent",e)}finally{n.close()}await rs("migrated",!0)}catch{}}async function Tm(){await PM();let n=await os("recent");if(Array.isArray(n))return n.filter(Oc);let t=await os("last");if(!t?.bytes)return[];let e=Fc(t.name,t.bytes);await rs(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await rs("recent",i),await Dc("last"),i}async function Am(n,t,e=Fc(n.name,n.bytes)){await rs(`part:${e}`,n);let i=CM(n.name,n.bytes);t.some(c=>c.key===i)&&await Dc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(c=>c.key!==e&&c.key!==i)];for(let c of s.slice(wm))await Dc(`part:${c.key}`);let o=s.slice(0,wm);return await rs("recent",[...o,...(await Em()).filter(c=>!Oc(c))]),o}async function Vu(n,t){await Dc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await rs("recent",[...e,...(await Em()).filter(i=>!Oc(i))]),e}var wM,EM,os,rs,Dc,wm,Oc,Em,Fc,CM,Cm=ce(()=>{wM="nccut2d",EM="nccam";os=n=>zu("readonly",t=>t.get(n)).catch(()=>null),rs=(n,t)=>zu("readwrite",e=>e.put(t,n)).catch(()=>{}),Dc=n=>zu("readwrite",t=>t.delete(n)).catch(()=>{}),wm=10,Oc=n=>/\.(dxf|svg|pdf|ai)$/i.test(n?.name||""),Em=async()=>{let n=await os("recent");return Array.isArray(n)?n:[]},Fc=(n,t)=>`${n}|${t.byteLength}|${AM(t)}`;CM=(n,t)=>`${n}|${t.byteLength}`});function Pm(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=RM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Im(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Rm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,o=Pm(e.getAttribute("width")),c=Pm(e.getAttribute("height")),l=s?i[2]:o?.user??0,a=s?i[3]:c?.user??0,f=o&&s?o.mm/i[2]:c&&s?c.mm/i[3]:o?o.mm/o.user:25.4/96,d=o&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",g=document.createElement("div");g.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(l&&p.setAttribute("width",String(l)),a&&p.setAttribute("height",String(a))),g.appendChild(p),document.body.appendChild(g);let x=[],_={},b=y=>{_[y]=(_[y]||0)+1};try{DM(p);let y=s?i[3]:a||p.getBBox().height,v=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let A of v){if(A.closest(LM))continue;let E=getComputedStyle(A);if(E.display==="none"||E.visibility==="hidden")continue;let S=A.nodeName.toLowerCase();if(S==="text"){b("text");continue}if(S==="image"){b("image");continue}let I=E.stroke!=="none"&&parseFloat(E.strokeOpacity)!==0?Im(E.stroke):null,T=E.fill!=="none"&&parseFloat(E.fillOpacity)!==0?Im(E.fill):null;if(!I&&!T)continue;let C=A.getCTM();if(!C)continue;let w=NM(A);for(let N of OM(A,S)){let F=N.pts.map(([G,H])=>[(C.a*G+C.c*H+C.e)*f,(y-(C.b*G+C.d*H+C.f))*f]),U=cs(F,N.closed);U.length<2||x.push({pts:U,closed:N.closed&&U.length>2,color:I||T,layer:w,filled:!!T})}}}finally{g.remove()}return{shapes:x,units:d,skipped:_}}function NM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function DM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",o=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,c=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||c.setAttribute(f.name,f.value);let l=parseFloat(i.getAttribute("x"))||0,a=parseFloat(i.getAttribute("y"))||0;if(c.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${l} ${a})`),o&&!o.contains(i)){let f=o.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:o.innerHTML}):o.cloneNode(!0);f.removeAttribute("id"),c.appendChild(f)}i.replaceWith(c)}}}function OM(n,t){switch(t){case"path":try{return Gc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[hn(n,"x1"),hn(n,"y1")],[hn(n,"x2"),hn(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=hn(n,"r");return e>0?[{pts:aa(hn(n,"cx"),hn(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=hn(n,"rx"),i=hn(n,"ry");if(!(e>0&&i>0))return[];let s=la(hn(n,"cx"),hn(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=hn(n,"x"),i=hn(n,"y"),s=hn(n,"width"),o=hn(n,"height");if(!(s>0&&o>0))return[];let c=n.hasAttribute("rx")?hn(n,"rx"):hn(n,"ry"),l=n.hasAttribute("ry")?hn(n,"ry"):c;if(c=Math.min(c,s/2),l=Math.min(l,o/2),!(c>0))return[{pts:[[e,i],[e+s,i],[e+s,i+o],[e,i+o],[e,i]],closed:!0}];let a=Math.max(c,l),f=(g,p,x)=>Us(0,0,a,x,x+Math.PI/2,!0).map(([_,b])=>[g+_/a*c,p+b/a*l]),d=[...f(e+s-c,i+o-l,0),...f(e+c,i+o-l,Math.PI/2),...f(e+c,i+l,Math.PI),...f(e+s-c,i+l,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var RM,LM,hn,Lm=ce(()=>{Ic();RM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},LM="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";hn=(n,t)=>parseFloat(n.getAttribute(t))||0});function Dm(n){return Nm||=(async()=>{let t=async o=>{let c=await fetch(n.file(`lib/${o}`));if(!c.ok)throw new Error(`lib/${o}: ${c.status}`);return URL.createObjectURL(new Blob([await c.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw Nm=null,t})}var Nm,Om=ce(()=>{Nm=null});function Uc(n,t,e){if(n=String(n??""),FM.test(n))return null;n=n.replace(/,/g,".");var i=BM(n,t,e);return i!==null?i:UM(n,t,e)}function Fm(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function UM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Fm(e),o=t?25.4:1,c=0,l=function(){for(;i[c]===" ";)c++},a=function(){var x=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(c));if(!x||+x[2]==0)return null;c+=x[0].length;var _=x[1]!=null?x[1]/x[2]:parseFloat(x[3]);return x[4]?Object.prototype.hasOwnProperty.call(s,x[4])?{v:_*s[x[4]],d:1}:null:{v:_,d:0}},f,d=function(x){if(l(),!x&&(i[c]==="-"||i[c]==="+")){var _=i[c++]==="-",b=d(!0);return b&&{v:_?-b.v:b.v,d:b.d}}if(i[c]!=="(")return a();c++;var y=f();return l(),!y||i[c]!==")"?null:(c++,y)},g=function(){for(var x=d();;){l();var _=i[c];if(_!=="*"&&_!=="/")return x;c++;var b=d();if(!x||!b)return null;if(_==="*"){if(x.d+b.d>1)return null;x={v:x.v*b.v,d:x.d+b.d}}else{if(b.d||b.v===0)return null;x={v:x.v/b.v,d:x.d}}}};f=function(){for(var x=g();;){l();var _=i[c];if(_!=="+"&&_!=="-")return x;c++;var b=g();if(!x||!b)return null;x.d!==b.d&&(x.d?b={v:b.v*o,d:1}:x={v:x.v*o,d:1}),x={v:_==="+"?x.v+b.v:x.v-b.v,d:x.d}}};var p=f();return l(),!p||c<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/o:p.v).toFixed(t?4:3))}function BM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var o=parseFloat(s[2]),c;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;c=o+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;c=o/+s[5]}else c=o;s[1]==="-"&&(c=-c);var l=Fm(e),a=s[6];if(!a)return c;if(!Object.prototype.hasOwnProperty.call(l,a))return null;var f=c*l[a],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function Gu(n,t){return parseFloat(n.toFixed(t?4:3))}function kM(n,t){return t?n/Hu:n}function zM(n,t){if(!t)return n;for(var e=n*Hu,i=Gu(n,!0),s=0;s<=4;s++){var o=parseFloat(e.toFixed(s));if(Gu(o/Hu,!0)===i)return o}return e}function Um(n,t){return String(Gu(kM(n,t),t))}function Bm(n,t,e){var i=Uc(n,t,e);return i==null?null:zM(i,t)}function km(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(l){return l&&l.getAttribute&&l.tagName==="INPUT"&&l.getAttribute("data-unit")?l:null}function s(l){var a=Uc(l.value,e(),l.getAttribute("data-unit"));a==null||String(a)===l.value.trim()||(l.value=a,l.dispatchEvent(new Event("input",{bubbles:!0})))}function o(l){var a=i(l.target);a&&s(a)}function c(l){var a=i(l.target);if(!(!a||a.disabled||a.readOnly)){if(l.key==="Enter"){s(a);return}if(!(t.arrows===!1||l.key!=="ArrowUp"&&l.key!=="ArrowDown")&&!(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("nc-step"))){var f=e(),d=Uc(a.value,f,a.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var g=l.ctrlKey||l.metaKey?.001:l.shiftKey?10:l.altKey?.1:1;a.hasAttribute("data-integer")&&(g=Math.max(1,g));var p=d+(l.key==="ArrowUp"?g:-g),x=parseFloat(a.getAttribute("data-min")!=null?a.getAttribute("data-min"):a.getAttribute("min"));if(isFinite(x)&&p<x){if(!Number.isInteger(x)){l.preventDefault();return}p=x}p=parseFloat(p.toFixed(f?4:3)),l.preventDefault(),String(p)!==a.value&&(a.value=p,a.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(a))}}}return n.addEventListener("blur",o,!0),n.addEventListener("keydown",c,!0),function(){n.removeEventListener("blur",o,!0),n.removeEventListener("keydown",c,!0)}}function zm(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(E,S,I){var T=E.getAttribute(S)!=null?E.getAttribute(S):E.getAttribute(I),C=T==null||T===""?NaN:parseFloat(T);return isFinite(C)?C:null}function o(E){var S=t.stepOf&&t.stepOf(E,i())||{step:s(E,"data-step","step"),min:s(E,"data-min","min"),max:s(E,"data-max","max")};return{step:S.step>0?S.step:1,min:S.min==null?-1/0:S.min,max:S.max==null?1/0:S.max}}function c(E){var S=E.value.trim();if(!S)return null;var I=E.getAttribute("data-unit")?Uc(S,i(),E.getAttribute("data-unit")):Number(S.replace(",","."));return I==null||!isFinite(I)?null:I}function l(E){var S=String(E);return S.indexOf(".")<0?0:S.length-S.indexOf(".")-1}function a(E,S){E.dispatchEvent(new Event(S,{bubbles:!0}))}function f(E,S,I){if(E.disabled||E.readOnly)return!1;var T=o(E),C=T.step*(I||1),w=c(E),N=w==null?S>0?Math.max(C,T.min):T.min:(S>0?Math.floor(w/C+1e-6)+1:Math.ceil(w/C-1e-6)-1)*C;if(!isFinite(N))return!1;N=Math.min(T.max,Math.max(T.min,N));var F=String(Number(N.toFixed(l(T.step)+2)));return F===E.value.trim()?!1:(E.value=F,a(E,"input"),!0)}function d(E){var S=E.input,I=o(S),T=c(S);E.minus.disabled=S.disabled||T!=null&&T<=I.min+1e-9,E.plus.disabled=S.disabled||T!=null&&T>=I.max-1e-9,E.el.classList.toggle("is-disabled",!!S.disabled)}var g=null,p=null;function x(){if(g&&(clearTimeout(g),g=null),p){var E=p;p=null,a(E,"change")}}function _(E,S,I){var T=e.createElement("button");return T.type="button",T.className="nc-step-btn",T.textContent=E,T.tabIndex=-1,T.setAttribute("aria-label",(S>0?"Increase ":"Decrease ")+(I.getAttribute("aria-label")||I.id||"value")),T.addEventListener("pointerdown",function(C){if(!(C.button!==0||T.disabled)){C.preventDefault(),x(),p=I,f(I,S);var w=400,N=function(){if(!f(I,S))return x();w=Math.max(50,w*.8),g=setTimeout(N,w)};g=setTimeout(N,w)}}),["pointerup","pointerleave","pointercancel"].forEach(function(C){T.addEventListener(C,x)}),T.addEventListener("contextmenu",function(C){C.preventDefault()}),T.addEventListener("click",function(C){C.detail===0&&f(I,S)&&a(I,"change")}),T}function b(E){E.key!=="ArrowUp"&&E.key!=="ArrowDown"||(E.preventDefault(),f(E.target,E.key==="ArrowUp"?1:-1,E.shiftKey?10:1)&&a(E.target,"change"))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var y=e.createElement("style");y.id="nc-step-css",y.textContent=VM,e.head.appendChild(y)}var v=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(E){if(!(E.parentNode&&E.parentNode.classList&&E.parentNode.classList.contains("nc-step"))){var S={el:e.createElement("div"),input:E,minus:_("\u2212",-1,E),plus:_("+",1,E)};S.el.className="nc-step",E.parentNode.insertBefore(S.el,E),S.el.appendChild(S.minus),S.el.appendChild(E),S.el.appendChild(S.plus),E.addEventListener("keydown",b),v.push(S)}});function A(){v.forEach(d)}return n.addEventListener("input",A),n.addEventListener("change",A),A(),{refresh:A,unwire:function(){x(),n.removeEventListener("input",A),n.removeEventListener("change",A),v.forEach(function(E){E.input.removeEventListener("keydown",b),E.el.parentNode.insertBefore(E.input,E.el),E.el.parentNode.removeChild(E.el)}),v=[]}}}var Hu,FM,VM,Vm=ce(()=>{Hu=25.4;FM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;VM='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step>input{flex:1 1 0;min-width:0;width:auto;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}'});var Hm={};Wu(Hm,{mountApp:()=>GM});function GM(n,t,e){let i={get:async D=>{let z=await fetch(t.base+D);if(!z.ok)throw new Error(`${D}: ${z.status}`);return z.json()},post:(D,z)=>fetch(t.base+D,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)}),put:(D,z)=>fetch(t.base+D,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)})},s="/api/plugins/com.tmuka.nccut2d/settings",o={},c=D=>l({tabs:{...o.tabs,[D]:a.job.tabs[D]}}),l=async D=>{let z={...o,...D};try{let ht=await i.put(s,z);if(!ht.ok)throw new Error(`ncSender said ${ht.status}`);return o=z,!0}catch(ht){return console.warn("[ncCut2D] settings save failed:",ht),!1}},a={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,orient:{turn:0,fx:!1,fy:!1},scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},f=new Nc,d=D=>!!D.toolNumber&&(!a.slots||D.toolNumber<=a.slots),g=(D,z)=>ds.num(D,a.units,z),p=(D,z)=>ds.len(D,a.units,z),x=()=>a.units==="in",_=D=>Um(D,x()),b=D=>{let z=Bm(D.value,x());return z!=null&&Number.isFinite(z)&&z>0?z:null},y=0,v=hm(t.base).then(D=>{a.safeZCommand=D});(async()=>{let[D,z,ht,ct,tt,ft]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);o=tt&&typeof tt=="object"?tt:{};try{let Tt=(Array.isArray(ft)?ft:ft?.plugins||[]).find(It=>It.id==="com.tmuka.spoilboard-toolbox");if(Tt&&Tt.enabled!==!1){let It=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),Ht=parseFloat(It?.stockT);a.stockT=Ht>0?Ht*(It.units==="imperial"?25.4:1):0}}catch{a.stockT=0}a.saveToFm=!!o.saveToFileManager,a.units=ds.unitsFrom(D?.unitsPreference),a.numbering=D?.tool?.numbering==="toolId"?"toolId":"slot",a.slots=Math.max(0,Number(D?.tool?.count)||0);let $t=D?.tool?.probe?Number(D?.tool?.probeToolNumber)||99:null,ge=Number(D?.safeZHeight);a.safeZ=Number.isFinite(ge)?ge:null,a.tools=Uf(Array.isArray(z)?z:z?.tools),a.numbering=Ff(a.numbering,a.tools,a.slots,$t);let gt=ht?.settings||{},L=Tt=>{let It=parseFloat(gt[Tt]?.value);return Number.isFinite(It)&&It>0?It:null},X=ct?.machineState,et=!!gt[395]||/grblhal/i.test(ct?.greetingMessage||""),rt=X?.connected&&X?.status==="Idle"&&(!ct?.senderStatus||ct.senderStatus==="idle"),it=et&&rt?Bf(await um({base:t.base})):[];a.limits={...kf(gt,it),maxFeed:Math.min(L("110")||1/0,L("111")||1/0,1/0),maxPlunge:L("112")||void 0},Number.isFinite(a.limits.maxFeed)||delete a.limits.maxFeed;let At=Math.min(L("120")||1/0,L("121")||1/0);Number.isFinite(At)&&(a.limits.accel=At),a.maxRapid=Math.min(L("110")||5e3,L("111")||5e3),L("130")&&L("131")&&(a.travel={x:L("130"),y:L("131"),z:L("132")}),a.connected=!!ct?.machineState?.connected,bt(),a.recent=await Tm(),a.recent.length&&!a.a&&!a.loading&&st(a.recent[0].key)})();let A=0,E=/\.(dxf|svg|pdf|ai)$/i;async function S(D,z=null){if(!D&&!z)return;let ht=++A,ct=()=>ht!==A,tt=z?z.name:D.name;if(!E.test(tt)){a.error=/\.(step|stp|stl|3mf)$/i.test(tt)?"That\u2019s a 3D part: open it in ncCAM. ncCut2D reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",bt();return}a.fileName=tt,a.loading=`Reading ${tt}\u2026`,a.error="",a.plan=null,a.result=null,a.a=null,a.part=null,a.sel=new Set,a.step=1,a.maxStep=1,bt();try{let ft=z?z.bytes:await D.arrayBuffer();if(ct())return;let $t=Fc(tt,ft);if(!z&&a.recent.some(et=>et.key===$t)){let et=await os(`part:${$t}`);if(ct())return;et?.bytes&&k(et.bytes,ft)&&(z={...et,bytes:ft})}let ge=tt.split(".").pop().toLowerCase(),gt;if(ge==="dxf"?gt=Yc(new TextDecoder().decode(ft)):ge==="svg"?gt=Rm(new TextDecoder().decode(ft)):gt=await $c(new Uint8Array(ft.slice(0)),await Dm(t)),ct())return;let L=ju(gt.shapes);if(!L.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let X=Object.entries(gt.skipped||{}).filter(([,et])=>et>0).map(([et,rt])=>`${rt} ${et}`);if(a.info={units:gt.units,notes:X.length?`Not drawn: ${X.join(", ")} (convert text and hatches to curves to cut them).`:""},a.raw=L.shapes,a.bytes=ft.slice(0),a.partKey=$t,a.scale=z?.scale||1,a.orient={turn:0,fx:!1,fy:!1,...z?.orient},await I(z?.job),ct())return;j()}catch(ft){if(ct())return;a.error=ft.message||String(ft),a.fileName="",a.a=null}a.loading="",bt()}async function I(D){let z=a.orient,ht=a.scale===1&&!z.turn&&!z.fx&&!z.fy,ct=([et,rt])=>{let it=z.fx?-et:et,At=z.fy?-rt:rt;for(let Tt=0;Tt<z.turn;Tt++)[it,At]=[-At,it];return[it*a.scale,At*a.scale]},[tt,ft]=ct([1,0]),[$t,ge]=ct([0,1]),gt=ht?a.raw:Ju(a.raw,[tt,ft,$t,ge,0,0]),L=a.groups;if(a.a=Ac(gt),a.groups=Nu(a.a),D?.groups&&L?.length){let et={};for(let rt of a.groups){let it=L.find(At=>At.idx.includes(rt.idx[0]));it&&D.groups[it.key]&&(et[rt.key]=D.groups[it.key])}D={...D,groups:et}}await e("load",{shapes:gt});let X=sm(a.a,null);if(o.tabs)for(let et of["count","height","length"])o.tabs[et]>0&&(X.tabs[et]=o.tabs[et]);(o.zeroZ==="top"||o.zeroZ==="bed")&&(X.zero.z=o.zeroZ),D?.material&&(D={...D,material:so(D.material)}),a.job=D?{...X,...D,stock:{...X.stock,...D.stock,...D.stock?.fit!==!1?{width:X.stock.width,depth:X.stock.depth}:{}},groups:D.groups||{},shapes:D.shapes||{}}:X;for(let et of Object.keys(a.job.shapes))+et>=a.a.shapes.length&&delete a.job.shapes[et];a.sel=new Set([...a.sel].filter(et=>et<a.a.shapes.length)),await w()}let T=Promise.resolve();function C(D){return T=T.then(async()=>{a.loading="Resizing the drawing\u2026",bt();try{a.scale=D,a.result=null,a.maxStep=Math.min(a.maxStep,3),await I(a.job),j()}catch(z){a.error=z.message||String(z)}a.loading="",bt()}),T}async function w(D=!1){if(!a.a||!(a.job?.stock.thickness>0)){a.plan=null,a.part=null,bt();return}let z=++y;a.planning=!0,D&&(a.result=null),bt(),D&&await v;let ht=performance.now();try{let ct=await e("plan",{tools:a.tools,job:{...a.job,units:a.units},limits:a.limits,paths:D,gcodeOptions:{name:a.fileName,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}});if(z!==y)return;a.slow=U(performance.now()-ht,D)??(D?null:a.slow),a.plan=ct.plan,a.part=ct.part,j(),D&&(a.result=ct,a.simChecks=null)}catch(ct){z===y&&(a.error=ct.message||String(ct))}z===y&&(a.planning=!1,bt())}let N={plan:6e3,paths:15e3,tip:5e3},F=()=>{let D=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,z=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return D&&z};function U(D,z){return!F()||D<(z?N.paths:N.plan)?null:`${z?"Making the toolpaths":"Planning"} took ${Math.round(D/1e3)} s on this small computer. ncCut2D runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function G(D,z=""){return`<div class="ncc-busy" ${z?`style="${z}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${ae(D)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): ncCut2D works there, usually several times faster.</div></div></div>`}let H=null,B=setInterval(()=>{if(!n.isConnected){clearInterval(B);return}if(!(a.loading||a.planning||a.result&&!a.simChecks&&a.step===4)){H=null;return}H??=performance.now();let z=performance.now()-H,ht=Math.floor(z/1e3);n.querySelectorAll("[data-elapsed]").forEach(ct=>{ct.textContent=ht>=2?` ${ht} s`:""}),z>=N.tip&&F()&&n.querySelectorAll("[data-slowtip]").forEach(ct=>{ct.hidden=!1})},500),q=null;function j(){if(!a.bytes||!a.job)return;clearTimeout(q);let D={name:a.fileName,bytes:a.bytes,job:a.job,scale:a.scale,orient:a.orient,savedAt:Date.now()},z=a.partKey,ht=a.recent[0]?.key!==z;q=setTimeout(async()=>{a.recent=await Am(D,a.recent,z),ht&&bt()},400)}async function st(D){let z=await os(`part:${D}`);if(z?.bytes)return S(null,z);a.recent=await Vu(D,a.recent),a.error="That drawing is no longer kept in this browser.",bt()}function k(D,z){if(D.byteLength!==z.byteLength)return!1;let ht=new Uint8Array(D),ct=new Uint8Array(z);for(let tt=0;tt<ht.length;tt++)if(ht[tt]!==ct[tt])return!1;return!0}function J(){let D=a.bytes?a.partKey:null;return a.recent.filter(z=>z.key!==D)}function W(D){let z=(Date.now()-D)/864e5;return z<1?"today":z<2?"yesterday":z<30?`${Math.floor(z)} days ago`:new Date(D).toLocaleDateString()}let ot=null,_t=(D,z)=>D.dataset.tabcount!==void 0?{step:1,min:1,max:12}:D.dataset.tabsize?z?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:D.dataset.chamfersize!==void 0?z?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:z?.0625:1,min:0};function bt(){if(!n.isConnected)return;let D=n.querySelector("[data-keep-scroll]"),z=D?D.scrollTop:0,ht=n.querySelector(".ncc-body"),ct=ht&&n.dataset.step===String(a.step)?ht.scrollTop:0;n.dataset.step=a.step;let tt=a.step,ft=[a.a?"Give the stock\u2019s thickness, then choose how each kind of shape is cut and how deep.":"Drop a drawing. ncCut2D groups alike shapes so you choose each kind once.","Pick the material. ncCAM sets the speeds, feeds and depth of each pass.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][tt-1],$t=[a.a?"What to cut":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",a.simChecks&&!a.simChecks.ok?"Check the warnings":"Ready to cut"][tt-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">ncCut2D<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">DXF, SVG, PDF or AI to G-code</div></div>
        <div class="ncc-steps">${HM.map((X,et)=>{let rt=et+1,it=rt===tt?"on":rt<a.maxStep||rt<tt?"done":"";return`<button class="ncc-step ${it}" type="button" data-go="${rt}" ${rt<=a.maxStep?"":"disabled"}><span class="ncc-num">${it==="done"?"\u2713":rt}</span>${ae(X)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${Ye.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${ae($t)}</h1><p class="ncc-lede">${ae(ft)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${a.connected?"ok":""}"></span>${a.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${tt===3?"fixed":""}">${[dt,Fe,mt,St][tt-1]()}</div>
        <div class="ncc-foot">${kt()}</div>
      </section>
      ${a.toast?`<div class="ncc-toast" role="status">${ae(a.toast)}</div>`:""}`;let ge=n.querySelector("[data-keep-scroll]");ge&&(ge.scrollTop=z),ot&&ot.unwire(),ot=zm(n,{selector:"input[data-unit], input[data-tabcount]",imperial:x,stepOf:_t});let gt=n.querySelector("[data-viewer]");if(gt){gt.replaceWith(f.el);let X=a.loading||tt===4&&!a.result?G(a.loading||"Making toolpaths\u2026"):"";f.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach(et=>et.remove()),f.el.insertAdjacentHTML("beforeend",(tt===4?qt():"")+X),f.fit(),tt===2&&ut(),tt===3&&Ct(),tt===4&&a.result&&le()}let L=n.querySelector(".ncc-body");L&&ct&&(L.scrollTop=ct)}function kt(){let D=`<button class="ncc-back" type="button" data-go="${a.step-1}" ${a.step>1?"":"disabled"}>Back</button>`;if(a.step===1){let ht=a.a?a.job?.stock.thickness>0?a.plan&&!a.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${D}${ht?`<span class="ncc-foot-note">${ht}</span>`:""}<button class="ncc-next" type="button" data-go="2" ${a.plan&&a.plan.ops.length&&!a.loading&&!a.planning?"":"disabled"}>Next: Stock ${Ye.next}</button>`}if(a.step===2)return`${D}<button class="ncc-next" type="button" data-go="3">Next: Operations ${Ye.next}</button>`;if(a.step===3){let ht=a.plan&&a.plan.ops.some(ct=>ct.enabled);return`${D}<button class="ncc-next" type="button" data-go="4" ${ht&&!a.planning?"":"disabled"}>Make toolpaths ${Ye.next}</button>`}let z=a.simChecks&&!a.simChecks.ok;return`${D}${z?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next" type="button" data-act="load" ${a.result&&a.simChecks&&!z?"":"disabled"}>${Ye.load}Load into ncSender</button>`}let Nt={outside:zn.cutout,inside:zn.inside,pocket:zn.pocket,online:zn.online,vcarve:zn.vcarve,off:"#8a94a3"},Xt=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function dt(){if(!a.a&&!a.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${Ye.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${Xt}" data-file hidden></label>
        ${a.error?`<div class="ncc-hint bad" style="max-width: 520px">${Ye.warn}<span>${ae(a.error)}</span></div>`:""}
        ${J().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${J().map(z=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${ae(z.key)}"><span class="ncc-file-name">${ae(z.name)}</span><span class="ncc-file-sub">${W(z.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${ae(z.key)}" aria-label="Forget ${ae(z.name)}" title="Forget">${Ye.close}</button></div>`).join("")}</div>`:""}
        ${a.tools.length?"":`<div class="ncc-hint" style="max-width: 520px">${Ye.info}<span>Your Tool Library is empty. Add your end mills in Settings \u2192 Tool Library so ncCut2D can pick them.</span></div>`}
      </div>`;let D=a.a;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${Ye.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${ae(a.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${D?`${g(D.size[0])} \xD7 ${p(D.size[1])} \xB7 ${D.shapes.length} shape${D.shapes.length===1?"":"s"}`:"&nbsp;"}</div></div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${J().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${a.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${J().map(z=>`<option value="${ae(z.key)}">${ae(z.name)} \xB7 ${W(z.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${Xt}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${D?Pt():G(a.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Click a shape to choose its cut on its own; shift-click for more. ${pt()}</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${D?`${Te()}${de()}${Se()}${fe()}${Oe(!0)}`:""}
      </div>`}let pt=()=>["outside","inside","pocket","online","vcarve","off"].map(D=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${Nt[D]}"></span> ${ae(Tc[D])}</span>`).join(" ");function Pt(){let D=a.a,[z,ht]=D.size,ct=Math.max(z,ht)*.03+1,tt=Pr(a.groups),ft=D.shapes.map((gt,L)=>L).sort((gt,L)=>(D.areas[L]||0)-(D.areas[gt]||0)),$t=Math.max(z,ht)/500,ge=ft.map(gt=>{let L=D.shapes[gt],X=is(D,a.job,gt,tt),et=L.pts.map((Tt,It)=>`${It?"L":"M"}${Tt[0].toFixed(3)} ${(ht-Tt[1]).toFixed(3)}`).join("")+(D.loops[gt]?"Z":""),rt=Nt[X.cut],it=a.sel.has(gt),At=X.cut==="pocket"&&D.loops[gt]?`fill="${rt}" fill-opacity="0.22"`:D.loops[gt]?'fill="transparent"':'fill="none"';return`<path d="${et}" data-shape="${gt}" stroke="${it?"var(--color-accent)":rt}" stroke-width="${(it?3:1.4)*$t}" ${X.cut==="off"?`stroke-dasharray="${4*$t} ${3*$t}"`:""} ${At} vector-effect="non-scaling-stroke" style="cursor: pointer"><title>${ae(Ut(gt))} \xB7 ${ae(Tc[X.cut])}${ee(X)}</title></path>`}).join("");return`<svg viewBox="${-ct} ${-ct} ${z+2*ct} ${ht+2*ct}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">${ge}</svg>`}let ee=D=>D.cut==="off"?"":D.depth===null||D.depth===void 0?" \xB7 through":` \xB7 ${p(D.depth)} deep`;function Ut(D){let z=a.a,ht=z.circles[D];if(!z.loops[D])return"Line";if(ht)return`\xD8${p(2*ht.r)} circle`;let ct=Hc([z.shapes[D]]);return`${g(ct.w)} \xD7 ${p(ct.h)} shape`}function te(D){let z=D.idx.length,ht=z>1?`${z} \xD7 `:"";if(D.kind==="outline")return z>1?`Outline (${z} shapes joined)`:"Outline";if(D.kind==="line")return z>1?`${z} lines`:"A line";if(D.kind==="counterbore"){let{sizes:ct,step:tt,last:ft}=D.label;return`${ht}\xD8${p(ct[tt])} ${ft?"hole through the":tt?"inner step of the":"outer step of the"} counterbore${z>1?"s":""} (${ct.map($t=>g($t)).join(" / ")})`}return D.kind==="circle"?`${ht}\xD8${p(D.label.d)} circle${z>1?"s":""}`:`${ht}${g(D.label.w)} \xD7 ${p(D.label.h)} ${D.kind==="rect"?"rectangle":"shape"}${z>1?"s":""}`}let De=D=>D?["outside","inside","pocket","online","vcarve","off"]:["online","vcarve","off"];function se(D,z,ht){let ct=De(ht).map($t=>`<option value="${$t}" ${z.cut===$t?"selected":""}>${ae(Tc[$t])}</option>`).join(""),tt=z.depth===null||z.depth===void 0,ft=z.cut==="off"?"":`${z.cut==="vcarve"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${ae(D)}" ${tt?"checked":""}> Through</label>`}
      ${tt&&z.cut!=="vcarve"?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${a.units})" data-depth="${ae(D)}" value="${_(z.depth)}"><span class="ncc-unit">${a.units} deep</span>`}`;return`<div class="ncc-choose"><select class="ncc-select" data-cut="${ae(D)}" aria-label="Cut">${ct}</select>${ft}</div>`}function fe(){let D=Pr(a.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${a.groups.map(ht=>{let ct=is(a.a,a.job,ht.idx[0],D),tt=ht.idx.filter(ft=>a.job.shapes[ft]).length;return`<div class="ncc-decide" data-hover="${ae(ht.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${Nt[ct.cut]}"></span>${ae(te(ht))}${tt?`<small> \xB7 ${tt} set on ${tt>1?"their":"its"} own</small>`:""}</div>
        ${se(ht.key,ct,ht.kind!=="line")}
      </div>`}).join("")}</div>`}function Se(){if(!a.sel.size)return"";let D=[...a.sel],z=Pr(a.groups),ht=is(a.a,a.job,D[0],z),ct=D.every(ft=>a.a.loops[ft]),tt=D.some(ft=>a.job.shapes[ft]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${D.length>1?`${D.length} shapes selected`:ae(Ut(D[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${se("sel",ht,ct)}
        ${tt?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function de(){let D=a.job.stock.thickness,z=D?_(D):"";return`<div class="ncc-card ${D?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${D?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${a.units})" data-thick value="${z}" placeholder="?"><span class="ncc-unit">${a.units}</span>${a.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${_(a.stockT)} ${a.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${_(a.stockT)} ${a.units}">Stock</button>`:""}</div></div>
      </div>`}function Te(){let D=a.a,z=Hc(a.raw),ht=a.info?.units==null||a.info?.units==="unitless",ct=Math.round(a.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((tt,ft)=>`<div class="ncc-field"><label for="ncc-size${ft}">${tt} (${a.units})</label><input id="ncc-size${ft}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${ft}" value="${_(D.size[ft])}"></div>`).join("")}</div>
        <div class="ncc-seg" style="padding: 3px; margin-top: 8px" role="group" aria-label="Turn or flip the drawing">
          <button type="button" data-orient="turn" title="Turn the drawing a quarter turn counter-clockwise (swaps X and Y)">${a.orient.turn?`Turned ${a.orient.turn*90}\xB0`:"Turn 90\xB0"}</button>
          <button type="button" class="${a.orient.fx?"sel":""}" data-orient="fx" title="Mirror the drawing left to right (X)">Flip X</button>
          <button type="button" class="${a.orient.fy?"sel":""}" data-orient="fy" title="Mirror the drawing front to back (Y)">Flip Y</button>
        </div>
        <div class="ncc-row-sub">${ct===100?"As drawn":`Scaled to ${ct}%`}${a.info?.units?` \xB7 the file says ${ae(a.info.units)}`:""}.${ct!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${ht&&ct===100&&Math.max(z.w,z.h)<50?`<div class="ncc-hint">${Ye.info}<span>Only ${g(Math.max(z.w,z.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${a.info?.notes?`<div class="ncc-hint">${Ye.info}<span>${ae(a.info.notes)}</span></div>`:""}
      </div>`}function Oe(){let D=a.slow?`<div class="ncc-hint">${Ye.info}<span>${ae(a.slow)}</span></div>`:"";return a.plan?D+a.plan.warnings.map(z=>`<div class="ncc-hint ${z.kind==="notool"?"bad":""}">${z.kind==="notool"?Ye.warn:Ye.info}<span>${ae(z.text)}</span></div>`).join(""):D}let Ke=null;function Fe(){let D=a.job,z=a.plan?.stock||Cc(a.a,D),ht=Object.entries(us).map(([tt,ft])=>`<button class="ncc-pick ncc-mat ${D.material===tt?"sel":""}" type="button" data-material="${tt}"><span class="ncc-mat-swatch" style="background: ${Ir[tt]}"></span>${ae(ft.name)}<small>${ae(ft.note)}</small></button>`).join(""),ct=(tt,ft,$t)=>`<div class="ncc-field"><label for="ncc-${tt}">${ft}</label><input id="ncc-${tt}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-stock="${tt}" value="${_($t)}" ${D.stock.fit&&tt!=="thickness"?"disabled":""}></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${ht}</div></div>
        <div class="ncc-card">
          ${Ve("fit","Size the stock to the drawing",`Adds ${p(D.stock.margin)} on every side`,D.stock.fit)}
          <div class="ncc-fields">${ct("width",`Width X (${a.units})`,z.width)}${ct("depth",`Depth Y (${a.units})`,z.depth)}${ct("thickness",`Thickness Z (${a.units})`,z.thickness)}</div>
        </div>
        <div class="ncc-card">
          ${Ve("tabs","Leave tabs to hold the part",D.tabs.enabled?`${g(Ze().height)} \xD7 ${p(Ze().length)}, so the part stays put until you cut it free`:"The part comes loose at the end",D.tabs.enabled)}
          ${D.tabs.enabled?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Number of tabs</span><input class="ncc-input ncc-mono" type="text" inputmode="numeric" autocomplete="off" data-tabcount aria-label="Number of tabs" value="${D.tabs.count}"></div>
          ${V("height","Tab thickness","Thinner tabs","Thicker tabs")}
          ${V("length","Tab length","Shorter tabs","Longer tabs")}`:""}
        </div>
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${R(z)}
          <div style="font-size: 14px">X Y zero: <strong>${ae(nt(D.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${D.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${D.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let Ve=(D,z,ht,ct)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${ae(z)}</div><div class="ncc-row-sub">${ae(ht)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${ct}" aria-label="${ae(z)}" data-toggle="${D}"></button></div>`;function nt(D){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[D]}let Ze=()=>({...ui(a.job.material),...Object.fromEntries(["height","length"].filter(D=>a.job.tabs[D]!=null).map(D=>[D,a.job.tabs[D]]))}),Ae=()=>a.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function V(D,z,ht,ct){let tt=Ze()[D];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${z}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${D}" aria-label="${z} (${a.units})" value="${_(tt)}"></div>`}function R(D){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${g(D.width)} \xD7 ${g(D.depth)} \xD7 ${p(D.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let lt=null;function ut(){let D=a.plan?.stock||Cc(a.a,a.job),z=em.map(tt=>({key:tt,...Du(D,{xy:tt,z:"top"})})),ht=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",ct=`${a.part?.positions?.length}|${D.width}|${D.depth}|${D.thickness}`;f.keepCamera=lt===ct,f.showZero({stock:D,part:a.part,points:z,selected:a.job.zero.xy,zFace:a.job.zero.z,color:Ir[a.job.material],accent:ht}),lt=ct,Ke=null,Kt=null,f.onPick=null,f.onMarker=tt=>{tt!==a.job.zero.xy&&(a.job.zero.xy=tt,Xe())},f.onAxis=null}function mt(){let D=a.plan;if(!D)return G("Planning\u2026","position: static; flex: 1");let z=D.ops.map(gt=>{let L=xt(gt);return`<div class="ncc-op ${gt.enabled?"":"off"} ${a.focusOp===gt.id?"focus":""}" data-focus="${gt.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${zn[gt.kind]} 16%, transparent); color: ${zn[gt.kind]}">${Ye[gt.kind]||Ye.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${ae(gt.label)}</div><div class="ncc-op-sub ncc-mono">${ae(gt.detail)}</div></div>
        <select class="ncc-select" data-tool="${gt.id}" aria-label="Tool for ${ae(gt.label)}">${L.map(X=>`<option value="${X.id}" ${X.id===gt.tool.id?"selected":""}>T${fs(X,a.numbering)} \xB7 ${ae(X.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${gt.enabled}" aria-label="${ae(gt.label)}" data-op="${gt.id}"></button>
      </div>`}).join(""),ht=Pc(D),ct=new Map;for(let gt of D.ops)gt.enabled&&gt.kind!=="face"&&ct.set(gt.tool.id,(ct.get(gt.tool.id)||0)+1);let tt=[...ct].sort((gt,L)=>L[1]-gt[1])[0]?.[0],ft=D.ops.find(gt=>gt.enabled&&gt.tool.id===tt)||D.ops.find(gt=>gt.enabled),$t=ft?.feeds,ge=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(Gn).map(([gt,L])=>`<button type="button" class="${a.job.finish===gt?"sel":""}" data-finish="${gt}">${L.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${p(.2,a.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[a.job.finish]}</div>
            ${$t?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${ae(ft.tool.name)}<br>${ae(us[a.job.material].name)}${$t.rpm>0?` \xB7 ${$t.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${a.units==="in"?`${g($t.feed,1)} in/min`:`${$t.feed.toLocaleString()} mm/min`} \xB7 ${p($t.stepdown,a.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${ht.map(gt=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${fs(gt,a.numbering)}</span> ${ae(gt.name)}</span><span class="ncc-slot ${d(gt)?"":"hand"}">${d(gt)?`Slot ${gt.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${ht.some(gt=>!gt.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-ops">${z}</div>${Dt()}${Oe(!1)}<div class="ncc-plan-pair-in">${ge}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${ge}</div>
      </div>`}function Ct(){let z=(a.plan?.ops||[]).filter(ht=>ht.enabled&&ht.kind!=="face").flatMap(ht=>{let ct=a.focusOp&&a.focusOp!==ht.id;return ht.kind==="chamfer"?ht.show.map(ft=>({loops:ft.loops,z:ft.z+.05,color:zn.chamfer,opacity:ct?.2:1,top:ft.z})):{loops:ht.region||(ht.lines||[]).map(ft=>ft.pts)||[],z:ht.kind==="cutout"?ht.zTop+.05:Math.max(ht.zBottom,0)+.05,color:zn[ht.kind],dashed:ht.kind==="cutout",opacity:ct?.2:1,top:ht.zTop}});f.keepCamera=Ke===a.part?.positions,f.showPart(a.part,z),Ke=a.part?.positions,Kt=null,lt=null,f.onFrame=null,f.onMarker=null,f.onPick=null}function Dt(){let D=a.job.chamfer,z=D?.size>0,ht=z?D.size:Bc.size,ct=D?.edges||"all",tt=z?a.plan.ops.some(ft=>ft.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${ae(tt)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${z}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${z?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${a.units})" value="${_(ht)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([ft,$t])=>`<button type="button" class="${ct===ft?"sel":""}" data-chamfer-edges="${ft}">${$t}</button>`).join("")}</div>`:""}
      </div>`}function xt(D){let z=D.kind==="drill"?["drill"]:D.kind==="face"?["surfacing","flat"]:D.kind==="finish3d"?["ball","flat"]:D.kind==="chamfer"||D.kind==="vcarve"?["vbit","chamfer"]:D.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(D.kind)?["flat","pen","drag knife"]:["flat"],ht=a.tools.filter(ct=>z.includes(ct.kind)&&(D.angle==null||Math.abs(ct.angle/2-D.angle)<=1.5)).sort((ct,tt)=>tt.diameter-ct.diameter);return ht.some(ct=>ct.id===D.tool.id)?ht:[D.tool,...ht]}function St(){let D=a.result,z=D?.plan,ht=z?Pc(z):[],ct=z?z.ops.filter(tt=>tt.enabled).reduce((tt,ft,$t,ge)=>tt+($t>0&&ge[$t-1].tool.id!==ft.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${Lt()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${z?Math.max(1,Math.round(D.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${ht.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${z?ct:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        ${z?`<div class="ncc-card"><div class="ncc-label">Stock and zero</div>
          <div class="ncc-row-sub" style="margin: 0">Stock <span class="ncc-mono">${p(z.stock.width)} \xD7 ${p(z.stock.depth)} \xD7 ${p(z.stock.thickness)}</span> (X \xD7 Y \xD7 Z)</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">X Y zero: ${ae(nt(a.job.zero.xy))} of the stock</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">Z zero: ${a.job.zero.z==="bed"?"on the bed":"on top of the stock"}</div>
        </div>`:""}
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${Yt()}</div>
        ${a.slow?`<div class="ncc-hint">${Ye.info}<span>${ae(a.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${ae(Rt())}${D?` \xB7 ${(D.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A ncCut2D"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${a.saveToFm?"Load into ncSender also saves it in ncCut2D.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!a.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
        </div>
      </div>`}let Rt=()=>`${(a.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")}.nc`;function Yt(){let D=a.simChecks;return D?D.items.map(z=>`<div class="ncc-check"><span class="ncc-ck ${z.state}">${z.state==="bad"?Ye.cross:z.state==="info"?"!":Ye.check}</span><span>${ae(z.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${a.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let Y={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function Lt(){if(!a.result)return"";let z=a.result.plan.ops.filter(tt=>tt.enabled&&tt.track),ht=Y.total||1,ct=z[Math.max(0,Y.opIndexAt?.(Y.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${Y.playing?"Pause":"Play"}">${Y.playing?Ye.pause:Ye.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(ht)}" aria-valuenow="${Math.round(Y.t)}">
          ${z.map(tt=>`<i style="width: ${(tt.seconds||0)/ht*100}%; background: ${zn[tt.kind]}"></i>`).join("")}
          <b style="width: ${Y.t/ht*100}%"></b><em style="left: ${Y.t/ht*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${ls(z,ct)}</span><span class="ncc-mono" data-pb="clock">${kc(Y.t)} / ${kc(ht)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([tt,ft])=>`<button type="button" style="padding: 6px 8px" class="${Y.speed===tt?"sel":""}" data-speed="${tt}">${ft}</button>`).join("")}</div>`}function qt(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${f.paths?.visible!==!1&&a.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${a.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let Kt=null;function le(){if(Kt===a.result){Q();return}Kt=a.result,Ke=null,lt=null,f.onMarker=null,f.onPick=null;let D=a.result.plan,z=D.ops.filter(gt=>gt.enabled&&gt.track),ht=Li.cellFor(D.stock,F()?380*380:520*520);Y.ops=z,Y.hm=dm(new Li(D.stock,ht)),Y.colors=D.ops.map(gt=>{let L=new oe(gt.tool.kind==="pen"?"#1d3fae":gt.tool.kind==="drag knife"?"#1a1410":zn[gt.kind]);return(gt.tool.kind==="pen"||gt.tool.kind==="drag knife")&&(L.ink=!0),L}),Y.stamps=D.ops.map(gt=>Ou(gt.tool,ht));let ct=0;for(let gt of z)ct+=gt.track.length/4;Y.moves=new Float32Array(ct*4),Y.opOf=new Uint16Array(ct),Y.cum=new Float64Array(ct);let tt=0,ft=0,$t=null,ge=a.maxRapid||5e3;for(let gt of z){let L=D.ops.indexOf(gt);for(let X=0;X<gt.track.length;X+=4,tt++){if(Y.moves.set(gt.track.subarray(X,X+4),tt*4),Y.opOf[tt]=L,$t){let et=Math.hypot(gt.track[X]-$t[0],gt.track[X+1]-$t[1],gt.track[X+2]-$t[2]);ft+=et/(gt.track[X+3]>0?gt.track[X+3]:ge)*60}$t=[gt.track[X],gt.track[X+1],gt.track[X+2]],Y.cum[tt]=ft}}Y.total=ft,Y.opIndexAt=gt=>{let L=Math.min(ct-1,Ot(Y.cum,gt));return z.indexOf(D.ops[Y.opOf[L]])},Y.t=0,Y.i=1,Y.cursor=null,Y.toolOp=-1,Y.snaps=[],Y.goal=null,Y.cutT=0,f.showStock(Y.hm,Ir[D.job.material]||Ir.mdf,a.part);{let gt=Y.hm,L=[gt.x0,gt.y0,gt.bottom],X=[gt.x0+(gt.nx-1)*gt.cell,gt.y0+(gt.ny-1)*gt.cell,gt.top];for(let et of z){let rt=et.tool.diameter/2;for(let it=0;it<et.track.length;it+=4)et.track[it+3]!==0&&(L[0]=Math.min(L[0],et.track[it]-rt),X[0]=Math.max(X[0],et.track[it]+rt),L[1]=Math.min(L[1],et.track[it+1]-rt),X[1]=Math.max(X[1],et.track[it+1]+rt))}f.frame(L,X)}f.showPaths(z),a.showPaths=a.showPaths??!1,Q(),zt(0),Y.speed=[1,5,25].includes(o.playSpeed)?o.playSpeed:5,Y.rate=Math.max(1,Y.total/600/5),f.onFrame=_n,Lr(D),Y.playing=!1,Rn()}function Q(){f.paths&&(f.paths.visible=!!a.showPaths),f.partGhost&&(f.partGhost.visible=!!a.showPart)}function Ot(D,z){let ht=0,ct=D.length;for(;ht<ct;){let tt=ht+ct>>1;D[tt]<z?ht=tt+1:ct=tt}return ht}let yt=D=>({x:Y.moves[D*4],y:Y.moves[D*4+1],z:Y.moves[D*4+2],r:Y.moves[D*4+3]===0});function Ft(D,z=1/0){let ht=Y.hm,ct=Y.cum.length,tt=1/0,ft=-1,$t=(gt,L,X)=>{let et=a.result.plan.ops[X].tool.diameter/2/ht.cell+3,rt=Math.floor((Math.min(gt.y,L.y)-ht.y0)/ht.cell-et),it=Math.ceil((Math.max(gt.y,L.y)-ht.y0)/ht.cell+et);tt=Math.min(tt,Math.max(0,rt)),ft=Math.max(ft,Math.min(ht.ny-1,it))},ge=0;for(;Y.i<ct&&Y.cum[Y.i]<=D;){if((++ge&31)===0&&performance.now()>z)return Y.cutT=Y.cum[Y.i-1],[tt,ft,!1];!Y.cursor&&(Y.opOf[Y.i]!==Y.opOf[Y.i-1]||Math.floor(Y.cum[Y.i]/Y.total*10)>Math.floor(Y.cum[Y.i-1]/Y.total*10))&&Rr();let gt=Y.cursor||yt(Y.i-1),L=yt(Y.i),X=Y.opOf[Y.i];L.r||(Fu(ht,a.result.plan.ops[X].tool,gt,L,X),$t(gt,L,X)),Y.cursor=null,Y.i++}if(Y.i<ct&&D>Y.cum[Y.i-1]){let gt=Y.cursor||yt(Y.i-1),L=yt(Y.i),X=Y.opOf[Y.i],et=Y.cum[Y.i-1],rt=(D-et)/(Y.cum[Y.i]-et||1),it=yt(Y.i-1),At={x:it.x+(L.x-it.x)*rt,y:it.y+(L.y-it.y)*rt,z:it.z+(L.z-it.z)*rt};L.r||(Fu(ht,a.result.plan.ops[X].tool,gt,At,X),$t(gt,At,X)),Y.cursor=At}return Y.cutT=D,[tt,ft,!0]}function zt(D){let z=Y.cum.length;if(!z)return;let ht=Math.min(z-1,Ot(Y.cum,D)),ct=Y.opOf[ht];if(ct!==Y.toolOp){let gt=a.result.plan.ops[ct];f.setTool(gt.tool,gt.zTop-gt.zBottom),Y.toolOp=ct}let tt=yt(Math.max(0,ht-1)),ft=yt(ht),$t=ht>0?Y.cum[ht-1]:0,ge=ht>0?Math.max(0,Math.min(1,(D-$t)/(Y.cum[ht]-$t||1))):1;f.moveTool(tt.x+(ft.x-tt.x)*ge,tt.y+(ft.y-tt.y)*ge,tt.z+(ft.z-tt.z)*ge)}let wt=0,Zt=0,Gt=0,_e=[1/0,-1],we={drag:12,catchUp:250};function _n(D){let z=wt?Math.min(.1,(D-wt)/1e3):0;if(wt=D,!Y.cum||(Y.playing&&(Y.t=Math.min(Y.total,Y.t+z*Y.speed*Y.rate),Y.goal=Y.t),Y.goal==null))return;let[ht,ct,tt]=Ft(Y.goal,performance.now()+(Y.dragging||Y.playing?we.drag:we.catchUp));_e[0]=Math.min(_e[0],ht),_e[1]=Math.max(_e[1],ct),(tt||Y.playing||D-Gt>250)&&(f.refreshStock(_e[0],_e[1],Y.colors),_e[0]=1/0,_e[1]=-1,Gt=D),tt&&(Y.goal=null),Y.playing&&(zt(Y.t),Y.t>=Y.total?(Y.playing=!1,Rn()):D-Zt>200&&(Zt=D,Rn()))}let bn=["h","op","sx","sy","wx","wy","gap","deep"];function Rr(){Y.snaps.some(D=>D.i===Y.i)||Y.snaps.push({i:Y.i,data:bn.map(D=>Y.hm[D].slice())})}function as(D){if(D=Math.max(0,Math.min(Y.total,D)),D<(Y.cutT??0)){let z=Y.snaps.filter(ht=>Y.cum[ht.i-1]<=D).sort((ht,ct)=>ct.i-ht.i)[0];z?(bn.forEach((ht,ct)=>Y.hm[ht].set(z.data[ct])),Y.i=z.i):(Y.hm.h.fill(Y.hm.top),Y.hm.op.fill(0),Y.hm.sx.fill(0),Y.hm.sy.fill(0),Y.hm.wx.fill(0),Y.hm.wy.fill(0),Y.hm.gap.fill(1/0),Y.hm.deep.fill(-1/0),Y.i=1),Y.cursor=null,Y.cutT=Y.i>1?Y.cum[Y.i-1]:0,f.refreshStock(0,Y.hm.ny-1,Y.colors)}Y.goal=D,Y.t=D,zt(D),Rn()}let ls=(D,z)=>z?`Step ${D.indexOf(z)+1} of ${D.length} \xB7 ${ae(z.label)} \xB7 T${fs(z.tool,a.numbering)}`:"";function Rn(){let D=n.querySelector("[data-playbar]");if(!D)return;if(D._result!==a.result||D._total!==Y.total||!D.querySelector("[data-scrub]")){D.innerHTML=Lt(),D._result=a.result,D._total=Y.total;return}let z=a.result.plan.ops.filter(L=>L.enabled&&L.track),ht=Y.total||1,ct=`${Y.t/ht*100}%`,tt=z[Math.max(0,Y.opIndexAt?.(Y.t)??0)],ft=D.querySelector("[data-scrub]");ft.querySelector("b").style.width=ct,ft.querySelector("em").style.left=ct,ft.setAttribute("aria-valuenow",String(Math.round(Y.t)));let $t=(L,X)=>{L&&L.innerHTML!==X&&(L.innerHTML=X)};$t(D.querySelector('[data-pb="step"]'),ls(z,tt)),$t(D.querySelector('[data-pb="clock"]'),`${kc(Y.t)} / ${kc(ht)}`);let ge=D.querySelector('[data-act="play"]'),gt=Y.playing?"Pause":"Play";ge.getAttribute("aria-label")!==gt&&(ge.setAttribute("aria-label",gt),ge.innerHTML=Y.playing?Ye.pause:Ye.play);for(let L of D.querySelectorAll("[data-speed]"))L.classList.toggle("sel",+L.dataset.speed===Y.speed)}function Lr(D){setTimeout(()=>{if(a.result?.plan!==D)return;let z=a.result?.collisions||[],ht=[];if(ht.push(z.length?{state:"bad",text:`${z.length} fast move${z.length>1?"s go":" goes"} into the material (${[...new Set(z.map(ft=>D.ops.find($t=>$t.id===ft.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),a.travel){let ft=D.stock.width<=a.travel.x&&D.stock.depth<=a.travel.y;ht.push(ft?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${g(a.travel.x)} \xD7 ${p(a.travel.y)}).`})}let ct=Pc(D);ht.push(ct.every(ft=>ft.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),D.ops.find(ft=>ft.kind==="cutout"&&ft.enabled)&&ht.push({state:"ok",text:`The cut-out goes ${p(D.job.throughDepth,a.units==="in"?3:1)} into the spoilboard${D.job.tabs.enabled?`, with ${D.job.tabs.count} tabs`:""}`}),D.warnings.some(ft=>ft.kind==="undercut")&&ht.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),a.simChecks={ok:!ht.some(ft=>ft.state==="bad"),items:ht},bt()},50)}let Ns=D=>{if(!(D<1||D>4||D>a.maxStep+1)){if(D===4&&a.step!==4){Y.playing=!1,a.step=4,a.maxStep=4,bt(),w(!0);return}a.step=D,a.maxStep=Math.max(a.maxStep,D),D!==4&&(Y.playing=!1),bt()}},Xe=()=>{a.maxStep=Math.min(a.maxStep,Math.max(a.step,3)),a.result=null,w(!1)};n.addEventListener("click",D=>{let z=D.target.closest("[data-shape]");if(z||D.target.closest("[data-drawing]")){let ft=z?+z.dataset.shape:null;return ft===null?a.sel=new Set:D.shiftKey||D.metaKey||D.ctrlKey?a.sel.has(ft)?a.sel.delete(ft):a.sel.add(ft):a.sel=a.sel.size===1&&a.sel.has(ft)?new Set:new Set([ft]),bt()}let ht=D.target.closest("[data-focus]");if(ht&&!D.target.closest("button, select")){a.focusOp=a.focusOp===ht.dataset.focus?null:ht.dataset.focus,bt();return}let ct=D.target.closest("button, [data-scrub]");if(!ct||ct.disabled)return;let tt=ct.dataset;if(tt.go)return Ns(+tt.go);if(tt.stockT!==void 0)return a.stockT>0&&(a.job.stock.thickness=a.stockT),Xe();if(tt.material)return a.job.material=tt.material,Object.assign(a.job.tabs,ui(tt.material)),Xe();if(tt.zero)return a.job.zero.xy=tt.zero,Xe();if(tt.z)return a.job.zero.z=tt.z,l({zeroZ:tt.z}),Xe();if(tt.finish)return a.job.finish=tt.finish,Xe();if(tt.toggle==="fit"){let ft=a.plan?.stock;return a.job.stock.fit=!a.job.stock.fit,!a.job.stock.fit&&ft&&Object.assign(a.job.stock,{width:ft.width,depth:ft.depth,thickness:ft.thickness}),Xe()}if(tt.orient){let ft=a.orient;return tt.orient==="turn"?ft.turn=(ft.turn+1)%4:ft[tt.orient]=!ft[tt.orient],C(a.scale)}if(tt.scale==="reset")return C(1);if(tt.scale==="inch")return C(ds.INCH);if(tt.act==="unselect")return a.sel=new Set,bt();if(tt.act==="sel-reset"){for(let ft of a.sel)delete a.job.shapes[ft];return Xe()}if(tt.toggle==="tabs")return a.job.tabs.enabled=!a.job.tabs.enabled,Xe();if(tt.toggle==="savefm")return a.saveToFm=!a.saveToFm,bt(),l({saveToFileManager:a.saveToFm}).then(ft=>ft||Ni("Couldn\u2019t remember Save to File Manager for next time."));if(tt.toggle==="chamfer"){let ft=a.job.chamfer||{};return a.job.chamfer=ft.size>0?{...ft,last:ft.size,size:0}:{edges:"all",...ft,size:ft.last||Bc.size},Xe()}if(tt.chamferEdges)return a.job.chamfer.edges=tt.chamferEdges,Xe();if(tt.op)return a.job.disabled[tt.op]=!a.job.disabled[tt.op],Xe();if(tt.speed)return Y.speed=+tt.speed,l({playSpeed:Y.speed}),Rn();if(tt.act==="play")return Y.t>=Y.total&&as(0),Y.playing=!Y.playing,wt=0,Rn();if(tt.act==="paths"){a.showPaths=!a.showPaths,Q(),ct.classList.toggle("on",a.showPaths);return}if(tt.act==="ghost"){a.showPart=!a.showPart,Q(),ct.classList.toggle("on",a.showPart);return}if(tt.act==="close")return li();if(tt.recentOpen)return st(tt.recentOpen);if(tt.forget)return Vu(tt.forget,a.recent).then(ft=>{a.recent=ft,bt()});if(tt.act==="load")return Ds(ct)}),n.addEventListener("pointerdown",D=>{if(!D.target.closest("[data-scrub]")||!Y.cum)return;let ht=Y.playing;Y.playing=!1,Y.dragging=!0;let ct=ge=>{let gt=n.querySelector("[data-scrub]").getBoundingClientRect();gt.width>0&&as((ge-gt.left)/gt.width*Y.total)};ct(D.clientX);let tt=null,ft=ge=>{tt===null&&requestAnimationFrame(()=>{let gt=tt;tt=null,ct(gt)}),tt=ge.clientX},$t=()=>{Y.dragging=!1,window.removeEventListener("pointermove",ft),window.removeEventListener("pointerup",$t),Y.playing=ht&&Y.t<Y.total,wt=0,Rn()};window.addEventListener("pointermove",ft),window.addEventListener("pointerup",$t)}),n.addEventListener("change",D=>{let z=D.target;if(z.matches("input[data-unit]")){if(z.dataset.done===z.value)return;z.dataset.done=z.defaultValue=z.value}if(z.matches("[data-file]"))return S(z.files[0]);if(z.matches("[data-recent]"))return z.value&&st(z.value);if(z.dataset.tabcount!==void 0){let ct=Math.round(parseFloat(z.value.replace(",",".")));return Number.isFinite(ct)?(a.job.tabs.count=Math.max(1,Math.min(12,ct)),c("count"),Xe()):bt()}if(z.dataset.tabsize){let ct=b(z),tt=Ae();return ct?(a.job.tabs[z.dataset.tabsize]=Math.max(tt.min,Math.min(tt.max,Math.round(ct/tt.grid)*tt.grid)),c(z.dataset.tabsize),Xe()):bt()}if(z.dataset.chamfersize!==void 0){let ct=b(z),tt=a.job.chamfer;return ct?(tt.size=Math.max(Bc.min,Math.min(Bc.max,ct)),tt.last=tt.size,Xe()):bt()}if(z.dataset.tool)return a.job.toolOverride[z.dataset.tool]=+z.value||z.value,Xe();if(z.dataset.size){let ct=+z.dataset.size,tt=b(z);if(!(tt&&a.a?.size[ct]>0))return bt();let ft=tt/a.a.size[ct];return Math.abs(ft-1)<1e-9?bt():C(a.scale*ft)}if(z.matches("[data-thick]")){let ct=b(z);return ct&&(a.job.stock.thickness=ct),Xe()}let ht=z.dataset.cut??z.dataset.through??z.dataset.depth;if(ht!==void 0){let ct=ht==="sel"?[...a.sel].map(tt=>a.job.shapes[tt]||={}):[a.job.groups[ht]||={}];if(ht==="sel"){let tt=Pr(a.groups);[...a.sel].forEach((ft,$t)=>{let ge=is(a.a,{...a.job,shapes:{}},ft,tt);ct[$t].cut===void 0&&Object.assign(ct[$t],{cut:ge.cut,depth:ge.depth})})}else{let tt=a.groups.find($t=>$t.key===ht),ft=is(a.a,{...a.job,groups:{},shapes:{}},tt.idx[0],null);ct[0].cut===void 0&&Object.assign(ct[0],{cut:ft.cut,depth:ft.depth})}for(let tt of ct)if(z.dataset.cut!==void 0)tt.cut=z.value,tt.depth=z.value==="pocket"||z.value==="online"||z.value==="vcarve"?tt.depth??a.job.depths[z.value]:z.value==="off"?tt.depth:null;else if(z.dataset.through!==void 0)tt.depth=z.checked?null:Math.max(.1,Math.min(a.job.depths[tt.cut]||a.job.depths.pocket,(a.job.stock.thickness||6)-.5));else{let ft=b(z);ft&&(tt.depth=ft)}return Xe()}if(z.dataset.stock){let ct=b(z);return ct&&(a.job.stock[z.dataset.stock]=ct),Xe()}}),km(n,{imperial:x});let Vn=D=>{D?.isConnected&&D.matches("input[data-unit]")&&D.value!==D.defaultValue&&D.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",D=>Vn(D.target)),n.addEventListener("keydown",D=>{D.key==="Enter"&&Vn(D.target)}),n.addEventListener("dragover",D=>{let z=D.target.closest("[data-drop]");z&&(D.preventDefault(),z.classList.add("over"))}),n.addEventListener("dragleave",D=>{let z=D.target.closest("[data-drop]");z&&z.classList.remove("over")}),n.addEventListener("drop",D=>{D.target.closest("[data-drop]")&&(D.preventDefault(),S(D.dataTransfer.files[0]))});function Ni(D){a.toast=D,bt(),setTimeout(()=>{a.toast===D&&(a.toast="",bt())},2600)}async function Ds(D){D.disabled=!0;let z=!!a.saveToFm,ht=z?ai(Rt()).catch(ct=>ct):null;try{let ct=await i.post("/api/gcode-files/load-temp",{filename:Rt(),content:a.result.gcode});if(!ct.ok)throw new Error(`ncSender said ${ct.status}`);if(z)try{let tt=await ht;if(tt instanceof Error)throw tt;let ft=await i.post("/api/gcode-files/file/save",{path:tt,content:a.result.gcode});if(!ft.ok)throw new Error(`save failed (${ft.status})`)}catch(tt){alert(`The program was loaded, but saving it to File Manager failed: ${tt.message}`)}li()}catch(ct){D.disabled=!1,Ni(`Couldn\u2019t load the program: ${ct.message}`)}}async function ai(D){let z=D.replace(/\.nc$/,""),ht=new Set,ct=tt=>{for(let ft of tt||[])ft.type==="folder"?ct(ft.children):ht.add(ft.path)};ct((await i.get("/api/gcode-files"))?.tree);for(let tt=1;tt<1e3;tt++){let ft=`ncCut2D/${tt<2?D:`${z} (${tt}).nc`}`;if(!ht.has(ft))return ft}throw new Error("too many saved copies")}function li(){Y.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}bt(),window.__nccut2d={S:a,PLAY:Y,viewer:f,seek:D=>as(D)}}var Bc,HM,ae,kc,tn,Ye,Gm=ce(()=>{sa();Ic();Sm();Cm();Lm();Om();Vm();Bc={size:1,min:.5,max:6,step:.5},HM=["Drawing","Stock & Zero","Operations","Preview & Load"],ae=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},tn=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,Ye={close:tn('<path d="M6 6l12 12M18 6L6 18"/>'),next:tn('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:tn('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:tn('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:tn('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:tn('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:tn('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:tn('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:tn('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:tn('<path d="M3 9h18M3 15h18"/>'),pocket:tn('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:tn('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:tn('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:tn('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:tn('<path d="M3 18h6v-6h6V6h6"/>'),cutout:tn('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:tn('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:tn('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:tn('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:tn('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:tn('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Ic();function Uu(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=Ac(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:o,gcodeOptions:c,timing:l}){if(!n)throw new Error("No drawing open.");let a=rm(n,e,i,s),f=Au(a);o&&jp(a);let d=o?lm(a,l):0,g=o?am(a,c):"",p=o?pm(a,Li.cellFor(a.stock,300*300)).collisions.map(x=>({op:x.op,at:x.at})):[];for(let x of a.ops){if(!x.moves)continue;let _=new Float32Array(x.moves.length*4);x.moves.forEach((b,y)=>{_[y*4]=b.x,_[y*4+1]=b.y,_[y*4+2]=b.z,_[y*4+3]=b.r?0:b.f}),x.track=_,delete x.moves}return{plan:a,gcode:g,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var Xm="0.1.6-mxe34ii4";if(typeof document>"u"){let n=Uu();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcCut2D=window.NcCut2D||{};n.build!==Xm&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=Xm,n.mount=async(i,s)=>{let{mountApp:o}=await Promise.resolve().then(()=>(Gm(),Hm));try{o(i,s,await t(s))}catch(c){i.textContent=`ncCut2D could not start: ${c.message||c}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let c=0,l=new Map;s.onmessage=({data:d})=>{let g=l.get(d.id);g&&(l.delete(d.id),d.ok?g.resolve(d.result):g.reject(new Error(d.error)))};let a=(d,g={},p=[])=>new Promise((x,_)=>{let b=++c;l.set(b,{resolve:x,reject:_}),s.postMessage({...g,id:b,type:d},p)});if(await Promise.race([a("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return a.worker=s,a;s.terminate()}let o=Uu();return await o({type:"init"}),(c,l={})=>o({...l,type:c})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
