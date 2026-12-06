(()=>{var Hm=Object.create;var Bc=Object.defineProperty;var Gm=Object.getOwnPropertyDescriptor;var Xm=Object.getOwnPropertyNames;var Wm=Object.getPrototypeOf,Ym=Object.prototype.hasOwnProperty;var le=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Gu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Xu=(n,t)=>{for(var e in t)Bc(n,e,{get:t[e],enumerable:!0})},$m=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Xm(t))!Ym.call(n,s)&&s!==e&&Bc(n,s,{get:()=>t[s],enumerable:!(i=Gm(t,s))||i.enumerable});return n};var Wu=(n,t,e)=>(e=n!=null?Hm(Wm(n)):{},$m(t||!n||!n.__esModule?Bc(e,"default",{value:n,enumerable:!0}):e,n));function ra(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function Fs(n,t,e,i,s,a=!0){let l=s-i;a&&l<=0&&(l+=Math.PI*2),!a&&l>=0&&(l-=Math.PI*2);let o=ra(e,l);return Array.from({length:o+1},(h,f)=>{let d=i+l*f/o;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function aa(n,t,e,i,s,a=0,l=Math.PI*2){let o=Math.hypot(e,i),h=Math.atan2(i,e),f=o*s,d=l-a;d<=0&&(d+=Math.PI*2);let g=ra(o,d),p=Math.cos(h),x=Math.sin(h);return Array.from({length:g+1},(_,b)=>{let y=a+d*b/g,v=o*Math.cos(y),A=f*Math.sin(y);return[n+v*p-A*x,t+v*x+A*p]})}function Ni(n,t,e,i,s=[n],a=.01,l=0){let o=Yu(t,n,i),h=Yu(e,n,i);if(l>16||Math.max(o,h)<=a)return s.push(i),s;let f=(y,v)=>[(y[0]+v[0])/2,(y[1]+v[1])/2],d=f(n,t),g=f(t,e),p=f(e,i),x=f(d,g),_=f(g,p),b=f(x,_);return Ni(n,d,x,b,s,a,l+1),Ni(b,_,p,i,s,a,l+1),s}function Yu(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],a=Math.hypot(i,s);return a<1e-12?vi(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/a}function $u(n,t,e,i,s,a,l){if(!t||!e||n[0]===l[0]&&n[1]===l[1])return[n,l];t=Math.abs(t),e=Math.abs(e);let o=i*Math.PI/180,h=Math.cos(o),f=Math.sin(o),d=(n[0]-l[0])/2,g=(n[1]-l[1])/2,p=h*d+f*g,x=-f*d+h*g,_=p*p/(t*t)+x*x/(e*e);_>1&&(t*=Math.sqrt(_),e*=Math.sqrt(_));let b=t*t*e*e-t*t*x*x-e*e*p*p,y=Math.sqrt(Math.max(0,b/(t*t*x*x+e*e*p*p)));!!s==!!a&&(y=-y);let v=y*t*x/e,A=-y*e*p/t,E=h*v-f*A+(n[0]+l[0])/2,S=f*v+h*A+(n[1]+l[1])/2,I=(F,U,G,H)=>Math.atan2(F*H-U*G,F*G+U*H),T=I(1,0,(p-v)/t,(x-A)/e),C=I((p-v)/t,(x-A)/e,(-p-v)/t,(-x-A)/e);!a&&C>0&&(C-=Math.PI*2),a&&C<0&&(C+=Math.PI*2);let w=ra(Math.max(t,e),C),N=[];for(let F=0;F<=w;F++){let U=T+C*F/w,G=t*Math.cos(U),H=e*Math.sin(U);N.push([h*G-f*H+E,f*G+h*H+S])}return N[0]=n,N[w]=l,N}function zc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let a of n)for(let[l,o]of a.pts)l<t&&(t=l),o<e&&(e=o),l>i&&(i=l),o>s&&(s=o);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function ls(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||vi(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&vi(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function Ju(n,t=.05){let e=[],i=[];for(let o of n){if(o.closed||o.pts.length<2){e.push(o);continue}if(vi(o.pts[0],o.pts[o.pts.length-1])<=t&&o.pts.length>2){e.push({...o,closed:!0,pts:ls(o.pts.slice(0,-1).concat([o.pts[0]]),!0)});continue}i.push({...o,pts:o.pts.slice()})}let s=0,a=new Map;for(let o of i){let h=o.color+"|"+(o.layer||"");a.has(h)||a.set(h,[]),a.get(h).push(o)}let l=[];for(let o of a.values()){let h=new Array(o.length).fill(!1);for(let f=0;f<o.length;f++){if(h[f])continue;h[f]=!0;let d=o[f],g=!0;for(;g;){g=!1;let p=d.pts[0],x=d.pts[d.pts.length-1];for(let _=0;_<o.length;_++){if(h[_])continue;let b=o[_].pts,y=b[0],v=b[b.length-1];if(vi(x,y)<=t)d.pts.push(...b.slice(1));else if(vi(x,v)<=t)d.pts.push(...b.slice(0,-1).reverse());else if(vi(p,v)<=t)d.pts.unshift(...b.slice(0,-1));else if(vi(p,y)<=t)d.pts.unshift(...b.slice(1).reverse());else continue;h[_]=!0,s++,g=!0;break}}d.pts.length>2&&vi(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),l.push(d)}}return{shapes:e.concat(l),joined:s}}var vi,oa,kc,qu,Di,Rr,Zu,Lr=le(()=>{vi=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);oa=(n,t,e)=>{let i=Fs(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};kc=(n,t,e,i)=>Ni(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);qu=[1,0,0,1,0,0],Di=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Rr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];Zu=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Rr(t,i))}))});function Vc(n){let t=[];for(let x of String(n||"").matchAll(qm))t.push(x[1]||+x[2]);let e=[],i=0,s="",a=[0,0],l=[0,0],o=null,h=null,f="",d=()=>{let x=t[i++];if(typeof x!="number")throw new Error("bad path data");return x},g=()=>{let x=t[i];if(typeof x=="number"&&(x===0||x===1))return i++,x;if(typeof x=="number"){let _=String(x);return t.splice(i,1,+_[0],+_.slice(1)),i++,+_[0]}throw new Error("bad arc flag")},p=x=>{o&&o.length>1&&e.push({pts:o,closed:!1}),o=[x],l=x};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let x=s===s.toLowerCase(),_=s.toUpperCase(),b=(y,v)=>x?[a[0]+y,a[1]+v]:[y,v];switch(_){case"M":{let y=b(d(),d());p(y),a=y,s=x?"l":"L",h=null;break}case"L":{let y=b(d(),d());o.push(y),a=y,h=null;break}case"H":{let y=d(),v=[x?a[0]+y:y,a[1]];o.push(v),a=v,h=null;break}case"V":{let y=d(),v=[a[0],x?a[1]+y:y];o.push(v),a=v,h=null;break}case"C":{let y=b(d(),d()),v=b(d(),d()),A=b(d(),d());Ni(a,y,v,A,o),h=v,a=A;break}case"S":{let y=h&&"CS".includes(f)?[2*a[0]-h[0],2*a[1]-h[1]]:a,v=b(d(),d()),A=b(d(),d());Ni(a,y,v,A,o),h=v,a=A;break}case"Q":{let y=b(d(),d()),v=b(d(),d());kc(a,y,v,o),h=y,a=v;break}case"T":{let y=h&&"QT".includes(f)?[2*a[0]-h[0],2*a[1]-h[1]]:a,v=b(d(),d());kc(a,y,v,o),h=y,a=v;break}case"A":{let y=d(),v=d(),A=d(),E=g(),S=g(),I=b(d(),d());o.push(...$u(a,y,v,A,E,S,I).slice(1)),a=I,h=null;break}case"Z":{o&&o.length>1&&(o.push(l.slice()),e.push({pts:o,closed:!0})),o=[l],a=l,h=null;break}default:throw new Error(`unknown path command ${s}`)}f=_,_==="Z"&&(s="")}return o&&o.length>1&&e.push({pts:o,closed:!1}),e}var qm,ju=le(()=>{Lr();qm=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function Ku(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?Zm(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function Zm(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Nr,Qu=le(()=>{Nr=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=Ku(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=Ku(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var la,Hc=le(()=>{la=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function Jm(n){return la[n]}function re(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function Ce(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=Jm(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var fn=le(()=>{Hc()});function jm(n,t){var e=[],i=!1,s=!1,a=4;for(let o=0;o<=a;o++){for(var l={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}l.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:l.y=t.value;break;case 30:case 31:case 32:case 33:l.z=t.value;break;default:return e}t=n.next()}e.push(l),i=!1,s=!1}return n.rewind(),e}var Dr,tf=le(()=>{fn();Dr=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=jm(t,e),e=t.lastReadGroup;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Or,ef=le(()=>{fn();Or=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=re(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Fr,nf=le(()=>{fn();Fr=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=re(t);break;case 11:i.endPoint=re(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Ur,sf=le(()=>{fn();Ur=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=re(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Br,rf=le(()=>{fn();Br=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=re(t);break;case 11:i.middleOfText=re(t);break;case 12:i.insertionPoint=re(t);break;case 13:i.linearOrAngularPoint1=re(t);break;case 14:i.linearOrAngularPoint2=re(t);break;case 15:i.diameterOrRadiusPoint=re(t);break;case 16:i.arcPoint=re(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var kr,of=le(()=>{fn();kr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=re(t);break;case 11:i.majorAxisEndPoint=re(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var zr,af=le(()=>{fn();zr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=re(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Vr,lf=le(()=>{fn();Vr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(re(t));break;case 11:i.vertices.push(re(t));break;case 210:i.extrusionDirection=re(t);break;case 100:break;default:Ce(i,e,t);break}e=t.next()}return i}}});function Km(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,a=t.lastReadGroup;for(let l=0;l<n;l++){let o={};for(;!t.isEOF()&&!(a.code===0||s);){switch(a.code){case 10:if(i){s=!0;continue}o.x=a.value,i=!0;break;case 20:o.y=a.value;break;case 30:o.z=a.value;break;case 40:o.startWidth=a.value;break;case 41:o.endWidth=a.value;break;case 42:a.value!=0&&(o.bulge=a.value);break;default:return t.rewind(),i&&e.push(o),t.rewind(),e}a=t.next()}e.push(o),i=!1,s=!1}return t.rewind(),e}var Hr,cf=le(()=>{fn();Hr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=Km(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Gr,hf=le(()=>{fn();Gr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=re(t);break;case 11:i.directionVector=re(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Xr,uf=le(()=>{fn();Xr=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=re(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=re(t);break;case 100:break;default:Ce(s,e,t);break}e=t.next()}return s}}});var Wr,ff=le(()=>{fn();Wr=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});function Qm(n,t){let e=new Wr,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){t0(n,t);break}}return i}function t0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)Ce(e,t,n),t=n.next();return e}var Yr,df=le(()=>{fn();ff();Yr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i.vertices=Qm(t,e),i}}});var $r,pf=le(()=>{fn();$r=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=re(t);break;case 11:i.points[1]=re(t);break;case 12:i.points[2]=re(t);break;case 13:i.points[3]=re(t);break;case 210:i.extrusionDirection=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var qr,mf=le(()=>{fn();qr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(re(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(re(t));break;case 12:i.startTangent=re(t);break;case 13:i.endTangent=re(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=re(t);break;default:Ce(i,e,t);break}e=t.next()}return i}}});var Zr,gf=le(()=>{fn();Zr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=re(t);break;case 11:i.endPoint=re(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:Ce(i,e,t);break}e=t.next()}return i}}});var yf=Gu((xf,ca)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof ca=="object"&&ca.exports?ca.exports=t():n.log=t()})(xf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},a=null;function l(_,b){var y=_[b];if(typeof y.bind=="function")return y.bind(_);try{return Function.prototype.bind.call(y,_)}catch{return function(){return Function.prototype.apply.apply(y,[_,arguments])}}}function o(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function h(_){return _==="debug"&&(_="log"),typeof console===t?!1:_==="trace"&&e?o:console[_]!==void 0?l(console,_):console.log!==void 0?l(console,"log"):n}function f(){for(var _=this.getLevel(),b=0;b<i.length;b++){var y=i[b];this[y]=b<_?n:this.methodFactory(y,_,this.name)}if(this.log=this.debug,typeof console===t&&_<this.levels.SILENT)return"No console available for logging"}function d(_){return function(){typeof console!==t&&(f.call(this),this[_].apply(this,arguments))}}function g(_,b,y){return h(_)||d.apply(this,arguments)}function p(_,b){var y=this,v,A,E,S="loglevel";typeof _=="string"?S+=":"+_:typeof _=="symbol"&&(S=void 0);function I(F){var U=(i[F]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=U;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+U+";"}catch{}}}function T(){var F;if(!(typeof window===t||!S)){try{F=window.localStorage[S]}catch{}if(typeof F===t)try{var U=window.document.cookie,G=encodeURIComponent(S),H=U.indexOf(G+"=");H!==-1&&(F=/^([^;]+)/.exec(U.slice(H+G.length+1))[1])}catch{}return y.levels[F]===void 0&&(F=void 0),F}}function C(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function w(F){var U=F;if(typeof U=="string"&&y.levels[U.toUpperCase()]!==void 0&&(U=y.levels[U.toUpperCase()]),typeof U=="number"&&U>=0&&U<=y.levels.SILENT)return U;throw new TypeError("log.setLevel() called with invalid level: "+F)}y.name=_,y.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},y.methodFactory=b||g,y.getLevel=function(){return E??A??v},y.setLevel=function(F,U){return E=w(F),U!==!1&&I(E),f.call(y)},y.setDefaultLevel=function(F){A=w(F),T()||y.setLevel(F,!1)},y.resetLevel=function(){E=null,C(),f.call(y)},y.enableAll=function(F){y.setLevel(y.levels.TRACE,F)},y.disableAll=function(F){y.setLevel(y.levels.SILENT,F)},y.rebuild=function(){if(a!==y&&(v=w(a.getLevel())),f.call(y),a===y)for(var F in s)s[F].rebuild()},v=w(a?a.getLevel():"WARN");var N=T();N!=null&&(E=w(N)),f.call(y)}a=new p,a.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var y=s[b];return y||(y=s[b]=new p(b,a.methodFactory)),y};var x=typeof window!==t?window.log:void 0;return a.noConflict=function(){return typeof window!==t&&window.log===a&&(window.log=x),a},a.getLoggers=function(){return s},a.default=a,a})});function e0(n){n.registerEntityHandler(Dr),n.registerEntityHandler(Or),n.registerEntityHandler(Fr),n.registerEntityHandler(Ur),n.registerEntityHandler(Br),n.registerEntityHandler(kr),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Yr),n.registerEntityHandler($r),n.registerEntityHandler(qr),n.registerEntityHandler(Zr)}function ci(n,t,e){return n.code===t&&n.value===e}function cs(n){Se.default.debug("unhandled group "+_f(n))}function _f(n){return n.code+":"+n.value}function n0(n){return la[n]}var Se,Us,Gc=le(()=>{Qu();Hc();tf();ef();nf();sf();rf();of();af();lf();cf();hf();uf();df();pf();mf();gf();Se=Wu(yf());Se.default.setLevel("error");Us=class{constructor(){this._entityHandlers={},e0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,a)=>{t.on("data",l=>{e+=l}),t.on("end",()=>{try{s(i._parse(e))}catch(l){a(l)}}),t.on("error",l=>{a(l)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),a=new Nr(s);if(!a.hasNext())throw Error("Empty file");let l=this,o;function h(){for(o=a.next();!a.isEOF();)if(o.code===0&&o.value==="SECTION"){if(o=a.next(),o.code!==2){console.error("Unexpected code %s after 0:SECTION",_f(o)),o=a.next();continue}o.value==="HEADER"?(Se.default.debug("> HEADER"),e.header=f(),Se.default.debug("<")):o.value==="BLOCKS"?(Se.default.debug("> BLOCKS"),e.blocks=d(),Se.default.debug("<")):o.value==="ENTITIES"?(Se.default.debug("> ENTITIES"),e.entities=E(!1),Se.default.debug("<")):o.value==="TABLES"?(Se.default.debug("> TABLES"),e.tables=p(),Se.default.debug("<")):o.value==="EOF"?Se.default.debug("EOF"):Se.default.warn("Skipping section '%s'",o.value)}else o=a.next()}function f(){let T=null,C=null,w={};for(o=a.next();;){if(ci(o,0,"ENDSEC")){T&&(w[T]=C);break}else o.code===9?(T&&(w[T]=C),T=o.value):o.code===10?C={x:o.value}:o.code===20?C.y=o.value:o.code===30?C.z=o.value:C=o.value;o=a.next()}return o=a.next(),w}function d(){let T={};for(o=a.next();o.value!=="EOF"&&!ci(o,0,"ENDSEC");)if(ci(o,0,"BLOCK")){Se.default.debug("block {");let C=g();Se.default.debug("}"),I(C),C.name?T[C.name]=C:Se.default.error('block with handle "'+C.handle+'" is missing a name.')}else cs(o),o=a.next();return T}function g(){let T={};for(o=a.next();o.value!=="EOF";){switch(o.code){case 1:T.xrefPath=o.value,o=a.next();break;case 2:T.name=o.value,o=a.next();break;case 3:T.name2=o.value,o=a.next();break;case 5:T.handle=o.value,o=a.next();break;case 8:T.layer=o.value,o=a.next();break;case 10:T.position=S(o),o=a.next();break;case 67:T.paperSpace=!!(o.value&&o.value==1),o=a.next();break;case 70:o.value!=0&&(T.type=o.value),o=a.next();break;case 100:o=a.next();break;case 330:T.ownerHandle=o.value,o=a.next();break;case 0:if(o.value=="ENDBLK")break;T.entities=E(!0);break;default:cs(o),o=a.next()}if(ci(o,0,"ENDBLK")){o=a.next();break}}return T}function p(){let T={};for(o=a.next();o.value!=="EOF"&&!ci(o,0,"ENDSEC");)ci(o,0,"TABLE")?(o=a.next(),A[o.value]?(Se.default.debug(o.value+" Table {"),T[A[o.value].tableName]=_(o),Se.default.debug("}")):Se.default.debug("Unhandled Table "+o.value)):o=a.next();return o=a.next(),T}let x="ENDTAB";function _(T){let C=A[T.value],w={},N=0;for(o=a.next();!ci(o,0,x);)switch(o.code){case 5:w.handle=o.value,o=a.next();break;case 330:w.ownerHandle=o.value,o=a.next();break;case 100:o.value==="AcDbSymbolTable"||cs(o),o=a.next();break;case 70:N=o.value,o=a.next();break;case 0:o.value===C.dxfSymbolName?w[C.tableRecordsProperty]=C.parseTableRecords():(cs(o),o=a.next());break;default:cs(o),o=a.next()}let F=w[C.tableRecordsProperty];if(F){let U=(()=>{if(F.constructor===Array)return F.length;if(typeof F=="object")return Object.keys(F).length})();N!==U&&Se.default.warn("Parsed "+U+" "+C.dxfSymbolName+"'s but expected "+N)}return o=a.next(),w}function b(){let T=[],C={};for(Se.default.debug("ViewPort {"),o=a.next();!ci(o,0,x);)switch(o.code){case 2:C.name=o.value,o=a.next();break;case 10:C.lowerLeftCorner=S(o),o=a.next();break;case 11:C.upperRightCorner=S(o),o=a.next();break;case 12:C.center=S(o),o=a.next();break;case 13:C.snapBasePoint=S(o),o=a.next();break;case 14:C.snapSpacing=S(o),o=a.next();break;case 15:C.gridSpacing=S(o),o=a.next();break;case 16:C.viewDirectionFromTarget=S(o),o=a.next();break;case 17:C.viewTarget=S(o),o=a.next();break;case 42:C.lensLength=o.value,o=a.next();break;case 43:C.frontClippingPlane=o.value,o=a.next();break;case 44:C.backClippingPlane=o.value,o=a.next();break;case 45:C.viewHeight=o.value,o=a.next();break;case 50:C.snapRotationAngle=o.value,o=a.next();break;case 51:C.viewTwistAngle=o.value,o=a.next();break;case 79:C.orthographicType=o.value,o=a.next();break;case 110:C.ucsOrigin=S(o),o=a.next();break;case 111:C.ucsXAxis=S(o),o=a.next();break;case 112:C.ucsYAxis=S(o),o=a.next();break;case 110:C.ucsOrigin=S(o),o=a.next();break;case 281:C.renderMode=o.value,o=a.next();break;case 281:C.defaultLightingType=o.value,o=a.next();break;case 292:C.defaultLightingOn=o.value,o=a.next();break;case 330:C.ownerHandle=o.value,o=a.next();break;case 63:case 421:case 431:C.ambientColor=o.value,o=a.next();break;case 0:o.value==="VPORT"&&(Se.default.debug("}"),T.push(C),Se.default.debug("ViewPort {"),C={},o=a.next());break;default:cs(o),o=a.next();break}return Se.default.debug("}"),T.push(C),T}function y(){let T={},C={},w=0,N;for(Se.default.debug("LType {"),o=a.next();!ci(o,0,"ENDTAB");)switch(o.code){case 2:C.name=o.value,N=o.value,o=a.next();break;case 3:C.description=o.value,o=a.next();break;case 73:w=o.value,w>0&&(C.pattern=[]),o=a.next();break;case 40:C.patternLength=o.value,o=a.next();break;case 49:C.pattern.push(o.value),o=a.next();break;case 0:Se.default.debug("}"),w>0&&w!==C.pattern.length&&Se.default.warn("lengths do not match on LTYPE pattern"),T[N]=C,C={},Se.default.debug("LType {"),o=a.next();break;default:o=a.next()}return Se.default.debug("}"),T[N]=C,T}function v(){let T={},C={},w;for(Se.default.debug("Layer {"),o=a.next();!ci(o,0,"ENDTAB");)switch(o.code){case 2:C.name=o.value,w=o.value,o=a.next();break;case 62:C.visible=o.value>=0,C.colorIndex=Math.abs(o.value),C.color=n0(C.colorIndex),o=a.next();break;case 70:C.frozen=(o.value&1)!=0||(o.value&2)!=0,o=a.next();break;case 0:o.value==="LAYER"&&(Se.default.debug("}"),T[w]=C,Se.default.debug("Layer {"),C={},w=void 0,o=a.next());break;default:cs(o),o=a.next();break}return Se.default.debug("}"),T[w]=C,T}let A={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:b},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:y},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:v}};function E(T){let C=[],w=T?"ENDBLK":"ENDSEC";for(T||(o=a.next());;)if(o.code===0){if(o.value===w)break;let N=l._entityHandlers[o.value];if(N!=null){Se.default.debug(o.value+" {");let F=N.parseEntity(a,o);o=a.lastReadGroup,Se.default.debug("}"),I(F),C.push(F)}else{Se.default.warn("Unhandled entity "+o.value),o=a.next();continue}}else o=a.next();return w=="ENDSEC"&&(o=a.next()),C}function S(T){let C={},w=T.code;if(C.x=T.value,w+=10,T=a.next(),T.code!=w)throw new Error("Expected code for point value to be "+w+" but got "+T.code+".");return C.y=T.value,w+=10,T=a.next(),T.code!=w?(a.rewind(),C):(C.z=T.value,C)}function I(T){if(!T)throw new TypeError("entity cannot be undefined or null");T.handle||(T.handle=i++)}return h(),e}}});var vf,bf=le(()=>{Gc();Gc();vf=Us});function Xc(n){let t;try{t=new vf().parseSync(n)}catch(b){throw new Error(`This DXF could not be read (${b.message||b}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=i0[e]??1,s=t.tables?.layer?.layers||{},a=[],l={},o=b=>{l[b]=(l[b]||0)+1},h=(b,y)=>{let v=b.colorIndex;if(b.color!==void 0&&v!==0&&v!==256)return Mf(b.color);if(v===0&&y)return y;let A=s[b.layer];return A&&A.color!==void 0?Mf(A.color):y||"#000000"},f=(b,y,v,A,E)=>{if(b.length<2)return;let S=ls(b.map(I=>Rr(A,I)),y);S.length<2||a.push({pts:S,closed:y&&S.length>2,color:E,layer:v.layer||"0"})},d=b=>(b.extrusionDirectionZ??b.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:qu;function g(b,y,v){let A=Math.hypot(y.x-b.x,y.y-b.y);if(A<1e-12)return[];let E=Math.abs(v),S=A*(1+E*E)/(4*E),I=(b.x+y.x)/2,T=(b.y+y.y)/2,C=Math.sign(v)*(S-E*A/2),w=-(y.y-b.y)/A,N=(y.x-b.x)/A,F=I+w*C,U=T+N*C,G=Math.atan2(b.y-U,b.x-F),H=Math.atan2(y.y-U,y.x-F);return Fs(F,U,S,G,H,v>0).slice(1)}function p(b,y,v){let A=(b.vertices||[]).filter(T=>Number.isFinite(T.x)&&Number.isFinite(T.y));if(A.length<2)return;let E=!!b.shape,S=[[A[0].x,A[0].y]],I=E?A.length:A.length-1;for(let T=0;T<I;T++){let C=A[T],w=A[(T+1)%A.length];C.bulge?S.push(...g(C,w,C.bulge)):S.push([w.x,w.y])}f(S,E,b,y,v)}function x(b,y,v){let A=(b.controlPoints||[]).map(T=>[T.x,T.y]),E=b.knotValues||[],S=b.degreeOfSplineCurve||3;if(A.length>S&&E.length===A.length+S+1){let T=E[S],C=E[A.length],w=0;for(let U=1;U<A.length;U++)w+=Math.hypot(A[U][0]-A[U-1][0],A[U][1]-A[U-1][1]);let N=Math.max(A.length*8,Math.min(4e3,Math.ceil(w/.2))),F=[];for(let U=0;U<=N;U++)F.push(r0(S,A,E,T+(C-T)*U/N));return f(F,!!b.closed,b,y,v)}let I=(b.fitPoints||[]).map(T=>[T.x,T.y]);I.length>1&&f(I,!!b.closed,b,y,v)}function _(b,y,v,A){if(!(A>8))for(let E of b||[]){if(E.inPaperSpace||E.visible===!1)continue;let S=s[E.layer];if(S&&(S.visible===!1||S.frozen))continue;let I=h(E,v),T=Di(y,d(E));switch(E.type){case"LINE":E.vertices?.length>=2&&f(E.vertices.map(C=>[C.x,C.y]),!1,E,y,I);break;case"LWPOLYLINE":case"POLYLINE":if(E.is3dPolygonMesh||E.isPolyfaceMesh){o("mesh");break}p(E,T,I);break;case"CIRCLE":f(oa(E.center.x,E.center.y,E.radius),!0,E,T,I);break;case"ARC":f(Fs(E.center.x,E.center.y,E.radius,E.startAngle,E.endAngle,!0),!1,E,T,I);break;case"ELLIPSE":{let C=E.startAngle===void 0||Math.abs((E.endAngle??0)-(E.startAngle??0)-Math.PI*2)<1e-6||E.startAngle===0&&Math.abs(E.endAngle-Math.PI*2)<1e-6,w=aa(E.center.x,E.center.y,E.majorAxisEndPoint.x,E.majorAxisEndPoint.y,E.axisRatio,E.startAngle??0,E.endAngle??Math.PI*2);f(w,C,E,T,I);break}case"SPLINE":x(E,y,I);break;case"SOLID":{let C=(E.points||[]).filter(Boolean);if(C.length>=3){let w=C.length===4?[C[0],C[1],C[3],C[2]]:C;f(w.map(N=>[N.x,N.y]).concat([[w[0].x,w[0].y]]),!0,E,T,I)}break}case"INSERT":{let C=t.blocks?.[E.name];if(!C){o("missing block");break}let w=(E.rotation||0)*Math.PI/180,N=Math.cos(w),F=Math.sin(w),U=E.xScale??1,G=E.yScale??1,H=C.position||{x:0,y:0},k=Math.max(1,E.columnCount||1),W=Math.max(1,E.rowCount||1);for(let J=0;J<W;J++)for(let B=0;B<k;B++){let K=(E.position?.x||0)+B*(E.columnSpacing||0)*N-J*(E.rowSpacing||0)*F,j=(E.position?.y||0)+B*(E.columnSpacing||0)*F+J*(E.rowSpacing||0)*N,rt=Di(Di(y,[N*U,F*U,-F*G,N*G,K,j]),[1,0,0,1,-H.x,-H.y]);_(C.entities,rt,I,A+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":o("text");break;case"DIMENSION":o("dimension");break;case"POINT":break;default:o(E.type.toLowerCase())}}}return _(t.entities,[i,0,0,i,0,0],null,0),{shapes:a,units:s0[e]??"mm",skipped:l}}function r0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let a=[];for(let l=0;l<=n;l++)a.push(t[l+s-n].slice());for(let l=1;l<=n;l++)for(let o=n;o>=l;o--){let h=o+s-n,f=e[h+n-l+1]-e[h],d=f===0?0:(i-e[h])/f;a[o]=[(1-d)*a[o-1][0]+d*a[o][0],(1-d)*a[o-1][1]+d*a[o][1]]}return a[n]}var i0,s0,Mf,Sf=le(()=>{bf();Lr();i0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},s0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},Mf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function Wc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let a=0;a<Math.min(e.length-4,1024)&&i<0;a++)c0(e.subarray(a))&&(i=a);if(i<0)throw new Error(o0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let a=await s.getPage(1),l=await a.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),o=await s.getOptionalContentConfig().catch(()=>null);return{...h0(a,l,t.OPS,o),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function h0(n,{fnArray:t,argsArray:e},i,s){let a=[];for(let k in i)a[i[k]]=k;let l=n.getViewport({scale:1}),o=Di([Jr,0,0,-Jr,0,l.height*Jr],l.transform),h=l.width*Jr,f=l.height*Jr,d=[],g={},p=k=>{g[k]=(g[k]||0)+1},x={ctm:o,stroke:"#000000",fill:"#000000"},_=[],b=[],y=[],v=null,A=[0,0],E=[0,0],S=!1,I=()=>{for(let k=b.length-1;k>=0;k--)if(b[k]?.layer!==void 0)return b[k].layer;return""},T=()=>b.some(k=>k?.hidden),C=(k,W)=>Rr(x.ctm,[k,W]),w=(k,W)=>{v={pts:[C(k,W)],closed:!1},y.push(v),A=E=[k,W]},N=()=>{v||w(A[0],A[1])},F=()=>{v&&(v.closed=!0,v=null,A=E)};function U(k,W){let J=0;for(let B of k)switch(a[B]){case"moveTo":w(W[J],W[J+1]),J+=2;break;case"lineTo":N(),A=[W[J],W[J+1]],v.pts.push(C(...A)),J+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{N();let K,j,rt;a[B]==="curveTo"?(K=[W[J],W[J+1]],j=[W[J+2],W[J+3]],rt=[W[J+4],W[J+5]],J+=6):a[B]==="curveTo2"?(K=A,j=[W[J],W[J+1]],rt=[W[J+2],W[J+3]],J+=4):(K=[W[J],W[J+1]],rt=[W[J+2],W[J+3]],j=rt,J+=4),Ni(v.pts[v.pts.length-1],C(...K),C(...j),C(...rt),v.pts),A=rt;break}case"closePath":F();break;case"rectangle":{let[K,j,rt,Z]=W.slice(J,J+4);J+=4,w(K,j),v.pts.push(C(K+rt,j),C(K+rt,j+Z),C(K,j+Z)),F();break}}}let G=k=>{if(!k.filled||k.stroked||k.color!=="#ffffff"||k.pts.length!==5)return!1;let W=k.pts.map(dt=>dt[0]),J=k.pts.map(dt=>dt[1]),B=Math.min(...W),K=Math.max(...W),j=Math.min(...J),rt=Math.max(...J),Z=.1;return B>Z||j>Z||K<h-Z||rt<f-Z?!1:k.pts.every(dt=>(Math.abs(dt[0]-B)<Z||Math.abs(dt[0]-K)<Z)&&(Math.abs(dt[1]-j)<Z||Math.abs(dt[1]-rt)<Z))};function H([k,W,J]){J&&F();let B=T();for(let K of y){let j=K.closed||W,rt=ls(K.pts,j);if(rt.length<2)continue;let Z={pts:rt,closed:j&&rt.length>2,color:k?x.stroke:x.fill,layer:I(),filled:W};if(B){p("hidden");continue}if(G({...Z,stroked:k})){p("background");continue}d.push(Z)}y=[],v=null}for(let k=0;k<t.length;k++){let W=a[t[k]],J=e[k];if(Ef[W]){H(Ef[W]);continue}if(a0.includes(W)){S=!0;continue}if(l0.includes(W)){p("image");continue}switch(W){case"constructPath":U(J[0],J[1]);break;case"endPath":y=[],v=null;break;case"save":_.push({...x});break;case"restore":_.length&&(x=_.pop());break;case"transform":x.ctm=Di(x.ctm,J);break;case"paintFormXObjectBegin":_.push({...x}),J[0]&&(x.ctm=Di(x.ctm,J[0]));break;case"paintFormXObjectEnd":_.length&&(x=_.pop());break;case"setStrokeRGBColor":x.stroke=wf(J);break;case"setFillRGBColor":x.fill=wf(J);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":S=!1;break;case"endText":S&&p("text"),S=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let B=J[0]==="OC"?J[1]:null;if(!B){b.push(null);break}let K=B.type==="OCG"?s?.getGroup(B.id):null;b.push({layer:K?.name??"",hidden:s?!s.isVisible(B):!1});break}case"beginMarkedContent":b.push(null);break;case"endMarkedContent":b.pop();break}}return{shapes:d,skipped:g}}var Jr,wf,o0,Ef,a0,l0,c0,Tf=le(()=>{Lr();Jr=25.4/72,wf=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),o0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',Ef={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},a0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],l0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],c0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Af=le(()=>{});var Cf=Gu((OS,ha)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof ha<"u"&&ha.exports?(ha.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var a,l=0xdeadbeefcafe,o=(l&16777215)==15715070;function h(r,c,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof c>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,c,u):c==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,c))}function f(){return new h(null,void 0,void 0)}function d(r,c,u,m,M,P){for(;--P>=0;){var O=c*this[r++]+u[m]+M;M=Math.floor(O/67108864),u[m++]=O&67108863}return M}function g(r,c,u,m,M,P){for(var O=c&32767,X=c>>15;--P>=0;){var Y=this[r]&32767,st=this[r++]>>15,bt=X*Y+st*O;Y=O*Y+((bt&32767)<<15)+u[m]+(M&1073741823),M=(Y>>>30)+(bt>>>15)+X*st+(M>>>30),u[m++]=Y&1073741823}return M}function p(r,c,u,m,M,P){for(var O=c&16383,X=c>>14;--P>=0;){var Y=this[r]&16383,st=this[r++]>>14,bt=X*Y+st*O;Y=O*Y+((bt&16383)<<14)+u[m]+M,M=(Y>>28)+(bt>>14)+X*st,u[m++]=Y&268435455}return M}o&&e=="Microsoft Internet Explorer"?(h.prototype.am=g,a=30):o&&e!="Netscape"?(h.prototype.am=d,a=26):(h.prototype.am=p,a=28),h.prototype.DB=a,h.prototype.DM=(1<<a)-1,h.prototype.DV=1<<a;var x=52;h.prototype.FV=Math.pow(2,x),h.prototype.F1=x-a,h.prototype.F2=2*a-x;var _="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,y,v;for(y=48,v=0;v<=9;++v)b[y++]=v;for(y=97,v=10;v<36;++v)b[y++]=v;for(y=65,v=10;v<36;++v)b[y++]=v;function A(r){return _.charAt(r)}function E(r,c){var u=b[r.charCodeAt(c)];return u??-1}function S(r){for(var c=this.t-1;c>=0;--c)r[c]=this[c];r.t=this.t,r.s=this.s}function I(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function T(r){var c=f();return c.fromInt(r),c}function C(r,c){var u;if(c==16)u=4;else if(c==8)u=3;else if(c==256)u=8;else if(c==2)u=1;else if(c==32)u=5;else if(c==4)u=2;else{this.fromRadix(r,c);return}this.t=0,this.s=0;for(var m=r.length,M=!1,P=0;--m>=0;){var O=u==8?r[m]&255:E(r,m);if(O<0){r.charAt(m)=="-"&&(M=!0);continue}M=!1,P==0?this[this.t++]=O:P+u>this.DB?(this[this.t-1]|=(O&(1<<this.DB-P)-1)<<P,this[this.t++]=O>>this.DB-P):this[this.t-1]|=O<<P,P+=u,P>=this.DB&&(P-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,P>0&&(this[this.t-1]|=(1<<this.DB-P)-1<<P)),this.clamp(),M&&h.ZERO.subTo(this,this)}function w(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function N(r){if(this.s<0)return"-"+this.negate().toString(r);var c;if(r==16)c=4;else if(r==8)c=3;else if(r==2)c=1;else if(r==32)c=5;else if(r==4)c=2;else return this.toRadix(r);var u=(1<<c)-1,m,M=!1,P="",O=this.t,X=this.DB-O*this.DB%c;if(O-- >0)for(X<this.DB&&(m=this[O]>>X)>0&&(M=!0,P=A(m));O>=0;)X<c?(m=(this[O]&(1<<X)-1)<<c-X,m|=this[--O]>>(X+=this.DB-c)):(m=this[O]>>(X-=c)&u,X<=0&&(X+=this.DB,--O)),m>0&&(M=!0),M&&(P+=A(m));return M?P:"0"}function F(){var r=f();return h.ZERO.subTo(this,r),r}function U(){return this.s<0?this.negate():this}function G(r){var c=this.s-r.s;if(c!=0)return c;var u=this.t;if(c=u-r.t,c!=0)return this.s<0?-c:c;for(;--u>=0;)if((c=this[u]-r[u])!=0)return c;return 0}function H(r){var c=1,u;return(u=r>>>16)!=0&&(r=u,c+=16),(u=r>>8)!=0&&(r=u,c+=8),(u=r>>4)!=0&&(r=u,c+=4),(u=r>>2)!=0&&(r=u,c+=2),(u=r>>1)!=0&&(r=u,c+=1),c}function k(){return this.t<=0?0:this.DB*(this.t-1)+H(this[this.t-1]^this.s&this.DM)}function W(r,c){var u;for(u=this.t-1;u>=0;--u)c[u+r]=this[u];for(u=r-1;u>=0;--u)c[u]=0;c.t=this.t+r,c.s=this.s}function J(r,c){for(var u=r;u<this.t;++u)c[u-r]=this[u];c.t=Math.max(this.t-r,0),c.s=this.s}function B(r,c){var u=r%this.DB,m=this.DB-u,M=(1<<m)-1,P=Math.floor(r/this.DB),O=this.s<<u&this.DM,X;for(X=this.t-1;X>=0;--X)c[X+P+1]=this[X]>>m|O,O=(this[X]&M)<<u;for(X=P-1;X>=0;--X)c[X]=0;c[P]=O,c.t=this.t+P+1,c.s=this.s,c.clamp()}function K(r,c){c.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){c.t=0;return}var m=r%this.DB,M=this.DB-m,P=(1<<m)-1;c[0]=this[u]>>m;for(var O=u+1;O<this.t;++O)c[O-u-1]|=(this[O]&P)<<M,c[O-u]=this[O]>>m;m>0&&(c[this.t-u-1]|=(this.s&P)<<M),c.t=this.t-u,c.clamp()}function j(r,c){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]-r[u],c[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m-=r.s;u<this.t;)m+=this[u],c[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m-=r[u],c[u++]=m&this.DM,m>>=this.DB;m-=r.s}c.s=m<0?-1:0,m<-1?c[u++]=this.DV+m:m>0&&(c[u++]=m),c.t=u,c.clamp()}function rt(r,c){var u=this.abs(),m=r.abs(),M=u.t;for(c.t=M+m.t;--M>=0;)c[M]=0;for(M=0;M<m.t;++M)c[M+u.t]=u.am(0,m[M],c,M,0,u.t);c.s=0,c.clamp(),this.s!=r.s&&h.ZERO.subTo(c,c)}function Z(r){for(var c=this.abs(),u=r.t=2*c.t;--u>=0;)r[u]=0;for(u=0;u<c.t-1;++u){var m=c.am(u,c[u],r,2*u,0,1);(r[u+c.t]+=c.am(u+1,2*c[u],r,2*u+1,m,c.t-u-1))>=c.DV&&(r[u+c.t]-=c.DV,r[u+c.t+1]=1)}r.t>0&&(r[r.t-1]+=c.am(u,c[u],r,2*u,0,1)),r.s=0,r.clamp()}function dt(r,c,u){var m=r.abs();if(!(m.t<=0)){var M=this.abs();if(M.t<m.t){c?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var P=f(),O=this.s,X=r.s,Y=this.DB-H(m[m.t-1]);Y>0?(m.lShiftTo(Y,P),M.lShiftTo(Y,u)):(m.copyTo(P),M.copyTo(u));var st=P.t,bt=P[st-1];if(bt!=0){var _t=bt*(1<<this.F1)+(st>1?P[st-2]>>this.F2:0),Et=this.FV/_t,Kt=(1<<this.F1)/_t,fe=1<<this.F2,ye=u.t,ke=ye-st,Cn=c??f();for(P.dlShiftTo(ke,Cn),u.compareTo(Cn)>=0&&(u[u.t++]=1,u.subTo(Cn,u)),h.ONE.dlShiftTo(st,Cn),Cn.subTo(P,P);P.t<st;)P[P.t++]=0;for(;--ke>=0;){var li=u[--ye]==bt?this.DM:Math.floor(u[ye]*Et+(u[ye-1]+fe)*Kt);if((u[ye]+=P.am(0,li,u,ke,0,st))<li)for(P.dlShiftTo(ke,Cn),u.subTo(Cn,u);u[ye]<--li;)u.subTo(Cn,u)}c!=null&&(u.drShiftTo(st,c),O!=X&&h.ZERO.subTo(c,c)),u.t=st,u.clamp(),Y>0&&u.rShiftTo(Y,u),O<0&&h.ZERO.subTo(u,u)}}}function St(r){var c=f();return this.abs().divRemTo(r,null,c),this.s<0&&c.compareTo(h.ZERO)>0&&r.subTo(c,c),c}function Gt(r){this.m=r}function Wt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function te(r){return r}function ut(r){r.divRemTo(this.m,null,r)}function gt(r,c,u){r.multiplyTo(c,u),this.reduce(u)}function kt(r,c){r.squareTo(c),this.reduce(c)}Gt.prototype.convert=Wt,Gt.prototype.revert=te,Gt.prototype.reduce=ut,Gt.prototype.mulTo=gt,Gt.prototype.sqrTo=kt;function ee(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var c=r&3;return c=c*(2-(r&15)*c)&15,c=c*(2-(r&255)*c)&255,c=c*(2-((r&65535)*c&65535))&65535,c=c*(2-r*c%this.DV)%this.DV,c>0?this.DV-c:-c}function Bt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function he(r){var c=f();return r.abs().dlShiftTo(this.m.t,c),c.divRemTo(this.m,null,c),r.s<0&&c.compareTo(h.ZERO)>0&&this.m.subTo(c,c),c}function _e(r){var c=f();return r.copyTo(c),this.reduce(c),c}function ae(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var c=0;c<this.m.t;++c){var u=r[c]&32767,m=u*this.mpl+((u*this.mph+(r[c]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=c+this.m.t,r[u]+=this.m.am(0,m,r,c,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function pe(r,c){r.squareTo(c),this.reduce(c)}function Me(r,c,u){r.multiplyTo(c,u),this.reduce(u)}Bt.prototype.convert=he,Bt.prototype.revert=_e,Bt.prototype.reduce=ae,Bt.prototype.mulTo=Me,Bt.prototype.sqrTo=pe;function ue(){return(this.t>0?this[0]&1:this.s)==0}function Pe(r,c){if(r>4294967295||r<1)return h.ONE;var u=f(),m=f(),M=c.convert(this),P=H(r)-1;for(M.copyTo(u);--P>=0;)if(c.sqrTo(u,m),(r&1<<P)>0)c.mulTo(m,M,u);else{var O=u;u=m,m=O}return c.revert(u)}function Le(r,c){var u;return r<256||c.isEven()?u=new Gt(c):u=new Bt(c),this.exp(r,u)}h.prototype.copyTo=S,h.prototype.fromInt=I,h.prototype.fromString=C,h.prototype.clamp=w,h.prototype.dlShiftTo=W,h.prototype.drShiftTo=J,h.prototype.lShiftTo=B,h.prototype.rShiftTo=K,h.prototype.subTo=j,h.prototype.multiplyTo=rt,h.prototype.squareTo=Z,h.prototype.divRemTo=dt,h.prototype.invDigit=ee,h.prototype.isEven=ue,h.prototype.exp=Pe,h.prototype.toString=N,h.prototype.negate=F,h.prototype.abs=U,h.prototype.compareTo=G,h.prototype.bitLength=k,h.prototype.mod=St,h.prototype.modPowInt=Le,h.ZERO=T(0),h.ONE=T(1);function qe(){var r=f();return this.copyTo(r),r}function Ue(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Xe(){return this.t==0?this.s:this[0]<<24>>24}function nt(){return this.t==0?this.s:this[0]<<16>>16}function Qe(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function Ee(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function z(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var c=this.chunkSize(r),u=Math.pow(r,c),m=T(u),M=f(),P=f(),O="";for(this.divRemTo(m,M,P);M.signum()>0;)O=(u+P.intValue()).toString(r).substr(1)+O,M.divRemTo(m,M,P);return P.intValue().toString(r)+O}function R(r,c){this.fromInt(0),c==null&&(c=10);for(var u=this.chunkSize(c),m=Math.pow(c,u),M=!1,P=0,O=0,X=0;X<r.length;++X){var Y=E(r,X);if(Y<0){r.charAt(X)=="-"&&this.signum()==0&&(M=!0);continue}O=c*O+Y,++P>=u&&(this.dMultiply(m),this.dAddOffset(O,0),P=0,O=0)}P>0&&(this.dMultiply(Math.pow(c,P)),this.dAddOffset(O,0)),M&&h.ZERO.subTo(this,this)}function ot(r,c,u){if(typeof c=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(h.ONE.shiftLeft(r-1),q,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(c);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(h.ONE.shiftLeft(r-1),this);else{var m=new Array,M=r&7;m.length=(r>>3)+1,c.nextBytes(m),M>0?m[0]&=(1<<M)-1:m[0]=0,this.fromString(m,256)}}function ft(){var r=this.t,c=new Array;c[0]=this.s;var u=this.DB-r*this.DB%8,m,M=0;if(r-- >0)for(u<this.DB&&(m=this[r]>>u)!=(this.s&this.DM)>>u&&(c[M++]=m|this.s<<this.DB-u);r>=0;)u<8?(m=(this[r]&(1<<u)-1)<<8-u,m|=this[--r]>>(u+=this.DB-8)):(m=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(m&128)!=0&&(m|=-256),M==0&&(this.s&128)!=(m&128)&&++M,(M>0||m!=this.s)&&(c[M++]=m);return c}function mt(r){return this.compareTo(r)==0}function At(r){return this.compareTo(r)<0?this:r}function Rt(r){return this.compareTo(r)>0?this:r}function xt(r,c,u){var m,M,P=Math.min(r.t,this.t);for(m=0;m<P;++m)u[m]=c(this[m],r[m]);if(r.t<this.t){for(M=r.s&this.DM,m=P;m<this.t;++m)u[m]=c(this[m],M);u.t=this.t}else{for(M=this.s&this.DM,m=P;m<r.t;++m)u[m]=c(M,r[m]);u.t=r.t}u.s=c(this.s,r.s),u.clamp()}function Mt(r,c){return r&c}function Nt(r){var c=f();return this.bitwiseTo(r,Mt,c),c}function q(r,c){return r|c}function Dt(r){var c=f();return this.bitwiseTo(r,q,c),c}function Lt(r,c){return r^c}function Yt(r){var c=f();return this.bitwiseTo(r,Lt,c),c}function Qt(r,c){return r&~c}function se(r){var c=f();return this.bitwiseTo(r,Qt,c),c}function et(){for(var r=f(),c=0;c<this.t;++c)r[c]=this.DM&~this[c];return r.t=this.t,r.s=~this.s,r}function Ct(r){var c=f();return r<0?this.rShiftTo(-r,c):this.lShiftTo(r,c),c}function vt(r){var c=f();return r<0?this.lShiftTo(-r,c):this.rShiftTo(r,c),c}function Pt(r){if(r==0)return-1;var c=0;return(r&65535)==0&&(r>>=16,c+=16),(r&255)==0&&(r>>=8,c+=8),(r&15)==0&&(r>>=4,c+=4),(r&3)==0&&(r>>=2,c+=2),(r&1)==0&&++c,c}function Ot(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Pt(this[r]);return this.s<0?this.t*this.DB:-1}function wt(r){for(var c=0;r!=0;)r&=r-1,++c;return c}function Zt(){for(var r=0,c=this.s&this.DM,u=0;u<this.t;++u)r+=wt(this[u]^c);return r}function Vt(r){var c=Math.floor(r/this.DB);return c>=this.t?this.s!=0:(this[c]&1<<r%this.DB)!=0}function Re(r,c){var u=h.ONE.shiftLeft(r);return this.bitwiseTo(u,c,u),u}function Te(r){return this.changeBit(r,q)}function mn(r){return this.changeBit(r,Qt)}function An(r){return this.changeBit(r,Lt)}function ss(r,c){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]+r[u],c[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m+=r.s;u<this.t;)m+=this[u],c[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m+=r[u],c[u++]=m&this.DM,m>>=this.DB;m+=r.s}c.s=m<0?-1:0,m>0?c[u++]=m:m<-1&&(c[u++]=this.DV+m),c.t=u,c.clamp()}function Ls(r){var c=f();return this.addTo(r,c),c}function kn(r){var c=f();return this.subTo(r,c),c}function rs(r){var c=f();return this.multiplyTo(r,c),c}function Ir(){var r=f();return this.squareTo(r),r}function We(r){var c=f();return this.divRemTo(r,c,null),c}function os(r){var c=f();return this.divRemTo(r,null,c),c}function zn(r){var c=f(),u=f();return this.divRemTo(r,c,u),new Array(c,u)}function as(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Ns(r,c){if(r!=0){for(;this.t<=c;)this[this.t++]=0;for(this[c]+=r;this[c]>=this.DV;)this[c]-=this.DV,++c>=this.t&&(this[this.t++]=0),++this[c]}}function qn(){}function D(r){return r}function V(r,c,u){r.multiplyTo(c,u)}function ht(r,c){r.squareTo(c)}qn.prototype.convert=D,qn.prototype.revert=D,qn.prototype.mulTo=V,qn.prototype.sqrTo=ht;function ct(r){return this.exp(r,new qn)}function Q(r,c,u){var m=Math.min(this.t+r.t,c);for(u.s=0,u.t=m;m>0;)u[--m]=0;var M;for(M=u.t-this.t;m<M;++m)u[m+this.t]=this.am(0,r[m],u,m,0,this.t);for(M=Math.min(r.t,c);m<M;++m)this.am(0,r[m],u,m,0,c-m);u.clamp()}function pt(r,c,u){--c;var m=u.t=this.t+r.t-c;for(u.s=0;--m>=0;)u[m]=0;for(m=Math.max(c-this.t,0);m<r.t;++m)u[this.t+m-c]=this.am(c-m,r[m],u,0,0,this.t+m-c);u.clamp(),u.drShiftTo(1,u)}function Xt(r){this.r2=f(),this.q3=f(),h.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function ge(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var c=f();return r.copyTo(c),this.reduce(c),c}function yt(r){return r}function Ht(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function L(r,c){r.squareTo(c),this.reduce(c)}function $(r,c,u){r.multiplyTo(c,u),this.reduce(u)}Xt.prototype.convert=ge,Xt.prototype.revert=yt,Xt.prototype.reduce=Ht,Xt.prototype.mulTo=$,Xt.prototype.sqrTo=L;function at(r,c){var u=r.bitLength(),m,M=T(1),P;if(u<=0)return M;u<18?m=1:u<48?m=3:u<144?m=4:u<768?m=5:m=6,u<8?P=new Gt(c):c.isEven()?P=new Xt(c):P=new Bt(c);var O=new Array,X=3,Y=m-1,st=(1<<m)-1;if(O[1]=P.convert(this),m>1){var bt=f();for(P.sqrTo(O[1],bt);X<=st;)O[X]=f(),P.mulTo(bt,O[X-2],O[X]),X+=2}var _t=r.t-1,Et,Kt=!0,fe=f(),ye;for(u=H(r[_t])-1;_t>=0;){for(u>=Y?Et=r[_t]>>u-Y&st:(Et=(r[_t]&(1<<u+1)-1)<<Y-u,_t>0&&(Et|=r[_t-1]>>this.DB+u-Y)),X=m;(Et&1)==0;)Et>>=1,--X;if((u-=X)<0&&(u+=this.DB,--_t),Kt)O[Et].copyTo(M),Kt=!1;else{for(;X>1;)P.sqrTo(M,fe),P.sqrTo(fe,M),X-=2;X>0?P.sqrTo(M,fe):(ye=M,M=fe,fe=ye),P.mulTo(fe,O[Et],M)}for(;_t>=0&&(r[_t]&1<<u)==0;)P.sqrTo(M,fe),ye=M,M=fe,fe=ye,--u<0&&(u=this.DB-1,--_t)}return P.revert(M)}function it(r){var c=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(c.compareTo(u)<0){var m=c;c=u,u=m}var M=c.getLowestSetBit(),P=u.getLowestSetBit();if(P<0)return c;for(M<P&&(P=M),P>0&&(c.rShiftTo(P,c),u.rShiftTo(P,u));c.signum()>0;)(M=c.getLowestSetBit())>0&&c.rShiftTo(M,c),(M=u.getLowestSetBit())>0&&u.rShiftTo(M,u),c.compareTo(u)>=0?(c.subTo(u,c),c.rShiftTo(1,c)):(u.subTo(c,u),u.rShiftTo(1,u));return P>0&&u.lShiftTo(P,u),u}function lt(r){if(r<=0)return 0;var c=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(c==0)u=this[0]%r;else for(var m=this.t-1;m>=0;--m)u=(c*u+this[m])%r;return u}function It(r){var c=r.isEven();if(this.isEven()&&c||r.signum()==0)return h.ZERO;for(var u=r.clone(),m=this.clone(),M=T(1),P=T(0),O=T(0),X=T(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),c?((!M.isEven()||!P.isEven())&&(M.addTo(this,M),P.subTo(r,P)),M.rShiftTo(1,M)):P.isEven()||P.subTo(r,P),P.rShiftTo(1,P);for(;m.isEven();)m.rShiftTo(1,m),c?((!O.isEven()||!X.isEven())&&(O.addTo(this,O),X.subTo(r,X)),O.rShiftTo(1,O)):X.isEven()||X.subTo(r,X),X.rShiftTo(1,X);u.compareTo(m)>=0?(u.subTo(m,u),c&&M.subTo(O,M),P.subTo(X,P)):(m.subTo(u,m),c&&O.subTo(M,O),X.subTo(P,X))}if(m.compareTo(h.ONE)!=0)return h.ZERO;if(X.compareTo(r)>=0)return X.subtract(r);if(X.signum()<0)X.addTo(r,X);else return X;return X.signum()<0?X.add(r):X}var Tt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Ft=(1<<26)/Tt[Tt.length-1];function $t(r){var c,u=this.abs();if(u.t==1&&u[0]<=Tt[Tt.length-1]){for(c=0;c<Tt.length;++c)if(u[0]==Tt[c])return!0;return!1}if(u.isEven())return!1;for(c=1;c<Tt.length;){for(var m=Tt[c],M=c+1;M<Tt.length&&m<Ft;)m*=Tt[M++];for(m=u.modInt(m);c<M;)if(m%Tt[c++]==0)return!1}return u.millerRabin(r)}function Jt(r){var c=this.subtract(h.ONE),u=c.getLowestSetBit();if(u<=0)return!1;var m=c.shiftRight(u);r=r+1>>1,r>Tt.length&&(r=Tt.length);for(var M=f(),P=0;P<r;++P){M.fromInt(Tt[Math.floor(Math.random()*Tt.length)]);var O=M.modPow(m,this);if(O.compareTo(h.ONE)!=0&&O.compareTo(c)!=0){for(var X=1;X++<u&&O.compareTo(c)!=0;)if(O=O.modPowInt(2,this),O.compareTo(h.ONE)==0)return!1;if(O.compareTo(c)!=0)return!1}}return!0}h.prototype.chunkSize=Qe,h.prototype.toRadix=z,h.prototype.fromRadix=R,h.prototype.fromNumber=ot,h.prototype.bitwiseTo=xt,h.prototype.changeBit=Re,h.prototype.addTo=ss,h.prototype.dMultiply=as,h.prototype.dAddOffset=Ns,h.prototype.multiplyLowerTo=Q,h.prototype.multiplyUpperTo=pt,h.prototype.modInt=lt,h.prototype.millerRabin=Jt,h.prototype.clone=qe,h.prototype.intValue=Ue,h.prototype.byteValue=Xe,h.prototype.shortValue=nt,h.prototype.signum=Ee,h.prototype.toByteArray=ft,h.prototype.equals=mt,h.prototype.min=At,h.prototype.max=Rt,h.prototype.and=Nt,h.prototype.or=Dt,h.prototype.xor=Yt,h.prototype.andNot=se,h.prototype.not=et,h.prototype.shiftLeft=Ct,h.prototype.shiftRight=vt,h.prototype.getLowestSetBit=Ot,h.prototype.bitCount=Zt,h.prototype.testBit=Vt,h.prototype.setBit=Te,h.prototype.clearBit=mn,h.prototype.flipBit=An,h.prototype.add=Ls,h.prototype.subtract=kn,h.prototype.multiply=rs,h.prototype.divide=We,h.prototype.remainder=os,h.prototype.divideAndRemainder=zn,h.prototype.modPow=at,h.prototype.modInverse=It,h.prototype.pow=ct,h.prototype.gcd=it,h.prototype.isProbablePrime=$t,h.prototype.square=Ir;var Ut=h;Ut.prototype.IsNegative=function(){return this.compareTo(Ut.ZERO)==-1},Ut.op_Equality=function(r,c){return r.compareTo(c)==0},Ut.op_Inequality=function(r,c){return r.compareTo(c)!=0},Ut.op_GreaterThan=function(r,c){return r.compareTo(c)>0},Ut.op_LessThan=function(r,c){return r.compareTo(c)<0},Ut.op_Addition=function(r,c){return new Ut(r,void 0,void 0).add(new Ut(c,void 0,void 0))},Ut.op_Subtraction=function(r,c){return new Ut(r,void 0,void 0).subtract(new Ut(c,void 0,void 0))},Ut.Int128Mul=function(r,c){return new Ut(r,void 0,void 0).multiply(new Ut(c,void 0,void 0))},Ut.op_Division=function(r,c){return r.divide(c)},Ut.prototype.ToDouble=function(){return parseFloat(this.toString())};var xe=function(r,c){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in c.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=c.prototype[u]);for(u in c)typeof r[u]>"u"&&(r[u]=c[u]);r.$baseCtor=c}else{for(var m=Object.getOwnPropertyNames(c.prototype),M=0;M<m.length;M++)typeof Object.getOwnPropertyDescriptor(r.prototype,m[M])>"u"&&Object.defineProperty(r.prototype,m[M],Object.getOwnPropertyDescriptor(c.prototype,m[M]));for(u in c)typeof r[u]>"u"&&(r[u]=c[u]);r.$baseCtor=c}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,c){this.X=r,this.Y=c},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,c=this.m_Parent;c!==null;)r=!r,c=c.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var c=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=c},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,c=this.m_AllPolys.length;r<c;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},xe(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,c){return Math.max(r,c)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,c=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,c===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(c===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(c===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var m=r[0];typeof m.Z>"u"&&(m.Z=0),this.X=m.X,this.Y=m.Y,this.Z=m.Z}else this.X=0,this.Y=0,this.Z=0;else if(c===2)this.X=r[0],this.Y=r[1];else if(c===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var m=r[0];this.X=m.X,this.Y=m.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,c){return r.X===c.X&&r.Y===c.Y},n.IntPoint.op_Inequality=function(r,c){return r.X!==c.X||r.Y!==c.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,c,u){this.X=r,this.Y=c,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,c=r.length;if(c===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(c===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,c,u,m){this.left=r,this.top=c,this.right=u,this.bottom=m},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,c){var u=c.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,c){var u=c;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==c);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,c,u,m){return m?r.X===c.X&&r.Y===c.Y||r.X===u.X&&r.Y===u.Y||r.X>c.X==r.X<u.X&&r.Y>c.Y==r.Y<u.Y&&Ut.op_Equality(Ut.Int128Mul(r.X-c.X,u.Y-c.Y),Ut.Int128Mul(u.X-c.X,r.Y-c.Y)):r.X===c.X&&r.Y===c.Y||r.X===u.X&&r.Y===u.Y||r.X>c.X==r.X<u.X&&r.Y>c.Y==r.Y<u.Y&&(r.X-c.X)*(u.Y-c.Y)===(u.X-c.X)*(r.Y-c.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,c,u){for(var m=c;;){if(this.PointOnLineSegment(r,m.Pt,m.Next.Pt,u))return!0;if(m=m.Next,m===c)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,c=r.length,u,m,M,P,O,X,Y;return c===3?(u=r[0],m=r[1],Y=r[2],Y?Ut.op_Equality(Ut.Int128Mul(u.Delta.Y,m.Delta.X),Ut.Int128Mul(u.Delta.X,m.Delta.Y)):n.Cast_Int64(u.Delta.Y*m.Delta.X)===n.Cast_Int64(u.Delta.X*m.Delta.Y)):c===4?(M=r[0],P=r[1],O=r[2],Y=r[3],Y?Ut.op_Equality(Ut.Int128Mul(M.Y-P.Y,P.X-O.X),Ut.Int128Mul(M.X-P.X,P.Y-O.Y)):n.Cast_Int64((M.Y-P.Y)*(P.X-O.X))-n.Cast_Int64((M.X-P.X)*(P.Y-O.Y))===0):(M=r[0],P=r[1],O=r[2],X=r[3],Y=r[4],Y?Ut.op_Equality(Ut.Int128Mul(M.Y-P.Y,O.X-X.X),Ut.Int128Mul(M.X-P.X,O.Y-X.Y)):n.Cast_Int64((M.Y-P.Y)*(O.X-X.X))-n.Cast_Int64((M.X-P.X)*(O.Y-X.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,c,u){return u?Ut.op_Equality(Ut.Int128Mul(r.Delta.Y,c.Delta.X),Ut.Int128Mul(r.Delta.X,c.Delta.Y)):n.Cast_Int64(r.Delta.Y*c.Delta.X)===n.Cast_Int64(r.Delta.X*c.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,c,u,m){return m?Ut.op_Equality(Ut.Int128Mul(r.Y-c.Y,c.X-u.X),Ut.Int128Mul(r.X-c.X,c.Y-u.Y)):n.Cast_Int64((r.Y-c.Y)*(c.X-u.X))-n.Cast_Int64((r.X-c.X)*(c.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,c,u,m,M){return M?Ut.op_Equality(Ut.Int128Mul(r.Y-c.Y,u.X-m.X),Ut.Int128Mul(r.X-c.X,u.Y-m.Y)):n.Cast_Int64((r.Y-c.Y)*(u.X-m.X))-n.Cast_Int64((r.X-c.X)*(u.Y-m.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,c=this.m_edges.length;r<c;++r){for(var u=0,m=this.m_edges[r].length;u<m;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,c){c.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(c.Value=!0,this.RangeTest(r,c))},n.ClipperBase.prototype.InitEdge=function(r,c,u,m){r.Next=c,r.Prev=u,r.Curr.X=m.X,r.Curr.Y=m.Y,n.use_xyz&&(r.Curr.Z=m.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,c){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=c},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var c;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(c=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){c.Prev.Bot.X<r.Bot.X&&(r=c);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,c){var u,m=r,M;if(m.OutIdx===n.ClipperBase.Skip){if(r=m,c){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===m)c?m=r.Next:m=r.Prev;else{c?r=m.Next:r=m.Prev;var P=new n.LocalMinima;P.Next=null,P.Y=r.Bot.Y,P.LeftBound=null,P.RightBound=r,r.WindDelta=0,m=this.ProcessBound(r,c),this.InsertLocalMinima(P)}return m}if(r.Dx===n.ClipperBase.horizontal&&(c?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,c){for(;m.Top.Y===m.Next.Bot.Y&&m.Next.OutIdx!==n.ClipperBase.Skip;)m=m.Next;if(m.Dx===n.ClipperBase.horizontal&&m.Next.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Prev.Dx===n.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>m.Next.Top.X&&(m=M.Prev)}for(;r!==m;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),m=m.Next}else{for(;m.Top.Y===m.Prev.Bot.Y&&m.Prev.OutIdx!==n.ClipperBase.Skip;)m=m.Prev;if(m.Dx===n.ClipperBase.horizontal&&m.Prev.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Next.Dx===n.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===m.Prev.Top.X||M.Next.Top.X>m.Prev.Top.X)&&(m=M.Next)}for(;r!==m;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),m=m.Prev}return m},n.ClipperBase.prototype.AddPath=function(r,c,u){n.use_lines?!u&&c===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var m=r.length-1;if(u)for(;m>0&&n.IntPoint.op_Equality(r[m],r[0]);)--m;for(;m>0&&n.IntPoint.op_Equality(r[m],r[m-1]);)--m;if(u&&m<2||!u&&m<1)return!1;for(var M=new Array,P=0;P<=m;P++)M.push(new n.TEdge);var O=!0;M[1].Curr.X=r[1].X,M[1].Curr.Y=r[1].Y,n.use_xyz&&(M[1].Curr.Z=r[1].Z);var X={Value:this.m_UseFullRange};this.RangeTest(r[0],X),this.m_UseFullRange=X.Value,X.Value=this.m_UseFullRange,this.RangeTest(r[m],X),this.m_UseFullRange=X.Value,this.InitEdge(M[0],M[1],M[m],r[0]),this.InitEdge(M[m],M[0],M[m-1],r[m]);for(var P=m-1;P>=1;--P)X.Value=this.m_UseFullRange,this.RangeTest(r[P],X),this.m_UseFullRange=X.Value,this.InitEdge(M[P],M[P+1],M[P-1],r[P]);for(var Y=M[0],st=Y,bt=Y;;){if(st.Curr===st.Next.Curr&&(u||st.Next!==Y)){if(st===st.Next)break;st===Y&&(Y=st.Next),st=this.RemoveEdge(st),bt=st;continue}if(st.Prev===st.Next)break;if(u&&n.ClipperBase.SlopesEqual4(st.Prev.Curr,st.Curr,st.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(st.Prev.Curr,st.Curr,st.Next.Curr))){st===Y&&(Y=st.Next),st=this.RemoveEdge(st),st=st.Prev,bt=st;continue}if(st=st.Next,st===bt||!u&&st.Next===Y)break}if(!u&&st===st.Next||u&&st.Prev===st.Next)return!1;u||(this.m_HasOpenPaths=!0,Y.Prev.OutIdx=n.ClipperBase.Skip),st=Y;do this.InitEdge2(st,c),st=st.Next,O&&st.Curr.Y!==Y.Curr.Y&&(O=!1);while(st!==Y);if(O){if(u)return!1;st.Prev.OutIdx=n.ClipperBase.Skip;var _t=new n.LocalMinima;for(_t.Next=null,_t.Y=st.Bot.Y,_t.LeftBound=null,_t.RightBound=st,_t.RightBound.Side=n.EdgeSide.esRight,_t.RightBound.WindDelta=0;st.Bot.X!==st.Prev.Top.X&&this.ReverseHorizontal(st),st.Next.OutIdx!==n.ClipperBase.Skip;)st.NextInLML=st.Next,st=st.Next;return this.InsertLocalMinima(_t),this.m_edges.push(M),!0}this.m_edges.push(M);var Et,Kt=null;for(n.IntPoint.op_Equality(st.Prev.Bot,st.Prev.Top)&&(st=st.Next);st=this.FindNextLocMin(st),st!==Kt;){Kt===null&&(Kt=st);var _t=new n.LocalMinima;_t.Next=null,_t.Y=st.Bot.Y,st.Dx<st.Prev.Dx?(_t.LeftBound=st.Prev,_t.RightBound=st,Et=!1):(_t.LeftBound=st,_t.RightBound=st.Prev,Et=!0),_t.LeftBound.Side=n.EdgeSide.esLeft,_t.RightBound.Side=n.EdgeSide.esRight,u?_t.LeftBound.Next===_t.RightBound?_t.LeftBound.WindDelta=-1:_t.LeftBound.WindDelta=1:_t.LeftBound.WindDelta=0,_t.RightBound.WindDelta=-_t.LeftBound.WindDelta,st=this.ProcessBound(_t.LeftBound,Et),st.OutIdx===n.ClipperBase.Skip&&(st=this.ProcessBound(st,Et));var fe=this.ProcessBound(_t.RightBound,!Et);fe.OutIdx===n.ClipperBase.Skip&&(fe=this.ProcessBound(fe,!Et)),_t.LeftBound.OutIdx===n.ClipperBase.Skip?_t.LeftBound=null:_t.RightBound.OutIdx===n.ClipperBase.Skip&&(_t.RightBound=null),this.InsertLocalMinima(_t),Et||(st=fe)}return!0},n.ClipperBase.prototype.AddPaths=function(r,c,u){for(var m=!1,M=0,P=r.length;M<P;++M)this.AddPath(r[M],c,u)&&(m=!0);return m},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,c,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,c)||n.IntPoint.op_Equality(u,c)?!1:r.X!==u.X?c.X>r.X==c.X<u.X:c.Y>r.Y==c.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var c=r.Next;return r.Prev=null,c},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var c=this.m_MinimaList;c.Next!==null&&r.Y<c.Next.Y;)c=c.Next;r.Next=c.Next,c.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,c){return c.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var c=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=c,n.use_xyz&&(c=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=c)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var c=r.LeftBound;c!==null&&(c.Curr.X=c.Bot.X,c.Curr.Y=c.Bot.Y,n.use_xyz&&(c.Curr.Z=c.Bot.Z),c.OutIdx=n.ClipperBase.Unassigned),c=r.RightBound,c!==null&&(c.Curr.X=c.Bot.X,c.Curr.Y=c.Bot.Y,n.use_xyz&&(c.Curr.Z=c.Bot.Z),c.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var c=new n.Scanbeam;c.Y=r,c.Next=this.m_Scanbeam,this.m_Scanbeam=c}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var m=new n.Scanbeam;m.Y=r,m.Next=u.Next,u.Next=m}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var c=this.m_PolyOuts[r];c.Pts=null,c=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var c=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,c!==null?c.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=c,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,c){if(!(r.NextInAEL===r.PrevInAEL||c.NextInAEL===c.PrevInAEL)){if(r.NextInAEL===c){var u=c.NextInAEL;u!==null&&(u.PrevInAEL=r);var m=r.PrevInAEL;m!==null&&(m.NextInAEL=c),c.PrevInAEL=m,c.NextInAEL=r,r.PrevInAEL=c,r.NextInAEL=u}else if(c.NextInAEL===r){var M=r.NextInAEL;M!==null&&(M.PrevInAEL=c);var P=c.PrevInAEL;P!==null&&(P.NextInAEL=r),r.PrevInAEL=P,r.NextInAEL=c,c.PrevInAEL=r,c.NextInAEL=M}else{var O=r.NextInAEL,X=r.PrevInAEL;r.NextInAEL=c.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=c.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),c.NextInAEL=O,c.NextInAEL!==null&&(c.NextInAEL.PrevInAEL=c),c.PrevInAEL=X,c.PrevInAEL!==null&&(c.PrevInAEL.NextInAEL=c)}r.PrevInAEL===null?this.m_ActiveEdges=r:c.PrevInAEL===null&&(this.m_ActiveEdges=c)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var c=r.PrevInAEL,u=r.NextInAEL;c===null&&u===null&&r!==this.m_ActiveEdges||(c!==null?c.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=c),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var c=new n.Maxima;if(c.X=r,this.m_Maxima===null)this.m_Maxima=c,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)c.Next=this.m_Maxima,c.Prev=null,this.m_Maxima=c;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;c.Next=u.Next,c.Prev=u,u.Next!==null&&(u.Next.Prev=c),u.Next=c}},n.Clipper.prototype.Execute=function(){var r=arguments,c=r.length,u=r[1]instanceof n.PolyTree;if(c===4&&!u){var m=r[0],M=r[1],P=r[2],O=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(M),this.m_SubjFillType=P,this.m_ClipFillType=O,this.m_ClipType=m,this.m_UsingPolyTree=!1;try{var X=this.ExecuteInternal();X&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return X}else if(c===4&&u){var m=r[0],Y=r[1],P=r[2],O=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=P,this.m_ClipFillType=O,this.m_ClipType=m,this.m_UsingPolyTree=!0;try{var X=this.ExecuteInternal();X&&this.BuildResult2(Y)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return X}else if(c===2&&!u){var m=r[0],M=r[1];return this.Execute(m,M,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(c===2&&u){var m=r[0],Y=r[1];return this.Execute(m,Y,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var c=r.FirstLeft;c!==null&&(c.IsHole===r.IsHole||c.Pts===null);)c=c.FirstLeft;r.FirstLeft=c}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},c={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(c)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(c.v))return!1;this.ProcessEdgesAtTopOfScanbeam(c.v),r.v=c.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,m,M;for(m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,c=this.m_PolyOuts.length;r<c;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,c,u){var m=new n.Join;m.OutPt1=r,m.OutPt2=c,m.OffPt.X=u.X,m.OffPt.Y=u.Y,n.use_xyz&&(m.OffPt.Z=u.Z),this.m_Joins.push(m)},n.Clipper.prototype.AddGhostJoin=function(r,c){var u=new n.Join;u.OutPt1=r,u.OffPt.X=c.X,u.OffPt.Y=c.Y,n.use_xyz&&(u.OffPt.Z=c.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,c,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,c.Bot)?r.Z=c.Bot.Z:n.IntPoint.op_Equality(r,c.Top)?r.Z=c.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(c.Bot,c.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var c={},u,m;this.PopLocalMinima(r,c);){u=c.v.LeftBound,m=c.v.RightBound;var M=null;if(u===null?(this.InsertEdgeIntoAEL(m,null),this.SetWindingCount(m),this.IsContributing(m)&&(M=this.AddOutPt(m,m.Bot))):m===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(M=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(m,u),this.SetWindingCount(u),m.WindCnt=u.WindCnt,m.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(M=this.AddLocalMinPoly(u,m,u.Bot)),this.InsertScanbeam(u.Top.Y)),m!==null&&(n.ClipperBase.IsHorizontal(m)?(m.NextInLML!==null&&this.InsertScanbeam(m.NextInLML.Top.Y),this.AddEdgeToSEL(m)):this.InsertScanbeam(m.Top.Y)),!(u===null||m===null)){if(M!==null&&n.ClipperBase.IsHorizontal(m)&&this.m_GhostJoins.length>0&&m.WindDelta!==0)for(var P=0,O=this.m_GhostJoins.length;P<O;P++){var X=this.m_GhostJoins[P];this.HorzSegmentsOverlap(X.OutPt1.Pt.X,X.OffPt.X,m.Bot.X,m.Top.X)&&this.AddJoin(X.OutPt1,M,X.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var Y=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(M,Y,u.Top)}if(u.NextInAEL!==m){if(m.OutIdx>=0&&m.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(m.PrevInAEL.Curr,m.PrevInAEL.Top,m.Curr,m.Top,this.m_UseFullRange)&&m.WindDelta!==0&&m.PrevInAEL.WindDelta!==0){var Y=this.AddOutPt(m.PrevInAEL,m.Bot);this.AddJoin(M,Y,m.Top)}var st=u.NextInAEL;if(st!==null)for(;st!==m;)this.IntersectEdges(m,st,u.Curr),st=st.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,c){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(c===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(c===null&&(c=this.m_ActiveEdges);c.NextInAEL!==null&&!this.E2InsertsBeforeE1(c.NextInAEL,r);)c=c.NextInAEL;r.NextInAEL=c.NextInAEL,c.NextInAEL!==null&&(c.NextInAEL.PrevInAEL=r),r.PrevInAEL=c,c.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,c){return c.Curr.X===r.Curr.X?c.Top.Y>r.Top.Y?c.Top.X<n.Clipper.TopX(r,c.Top.Y):r.Top.X>n.Clipper.TopX(c,r.Top.Y):c.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var c,u;switch(r.PolyTyp===n.PolyType.ptSubject?(c=this.m_SubjFillType,u=this.m_ClipFillType):(c=this.m_ClipFillType,u=this.m_SubjFillType),c){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var c=r.PrevInAEL;c!==null&&(c.PolyTyp!==r.PolyTyp||c.WindDelta===0);)c=c.PrevInAEL;if(c===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,c=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=c.WindCnt2,c=c.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var m=!0,M=c.PrevInAEL;M!==null;)M.PolyTyp===c.PolyTyp&&M.WindDelta!==0&&(m=!m),M=M.PrevInAEL;r.WindCnt=m?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=c.WindCnt2,c=c.NextInAEL}else c.WindCnt*c.WindDelta<0?Math.abs(c.WindCnt)>1?c.WindDelta*r.WindDelta<0?r.WindCnt=c.WindCnt:r.WindCnt=c.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=c.WindCnt<0?c.WindCnt-1:c.WindCnt+1:c.WindDelta*r.WindDelta<0?r.WindCnt=c.WindCnt:r.WindCnt=c.WindCnt+r.WindDelta,r.WindCnt2=c.WindCnt2,c=c.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;c!==r;)c.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),c=c.NextInAEL;else for(;c!==r;)r.WindCnt2+=c.WindDelta,c=c.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var c=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),c.NextInSEL=null,c.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,c){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(c.NextInSEL===null&&c.PrevInSEL===null)){if(r.NextInSEL===c){var u=c.NextInSEL;u!==null&&(u.PrevInSEL=r);var m=r.PrevInSEL;m!==null&&(m.NextInSEL=c),c.PrevInSEL=m,c.NextInSEL=r,r.PrevInSEL=c,r.NextInSEL=u}else if(c.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=c);var m=c.PrevInSEL;m!==null&&(m.NextInSEL=r),r.PrevInSEL=m,r.NextInSEL=c,c.PrevInSEL=r,c.NextInSEL=u}else{var u=r.NextInSEL,m=r.PrevInSEL;r.NextInSEL=c.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=c.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),c.NextInSEL=u,c.NextInSEL!==null&&(c.NextInSEL.PrevInSEL=c),c.PrevInSEL=m,c.PrevInSEL!==null&&(c.PrevInSEL.NextInSEL=c)}r.PrevInSEL===null?this.m_SortedEdges=r:c.PrevInSEL===null&&(this.m_SortedEdges=c)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,c,u){this.AddOutPt(r,u),c.WindDelta===0&&this.AddOutPt(c,u),r.OutIdx===c.OutIdx?(r.OutIdx=-1,c.OutIdx=-1):r.OutIdx<c.OutIdx?this.AppendPolygon(r,c):this.AppendPolygon(c,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,c,u){var m,M,P;if(n.ClipperBase.IsHorizontal(c)||r.Dx>c.Dx?(m=this.AddOutPt(r,u),c.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,c.Side=n.EdgeSide.esRight,M=r,M.PrevInAEL===c?P=c.PrevInAEL:P=M.PrevInAEL):(m=this.AddOutPt(c,u),r.OutIdx=c.OutIdx,r.Side=n.EdgeSide.esRight,c.Side=n.EdgeSide.esLeft,M=c,M.PrevInAEL===r?P=r.PrevInAEL:P=M.PrevInAEL),P!==null&&P.OutIdx>=0&&P.Top.Y<u.Y&&M.Top.Y<u.Y){var O=n.Clipper.TopX(P,u.Y),X=n.Clipper.TopX(M,u.Y);if(O===X&&M.WindDelta!==0&&P.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(O,u.Y),P.Top,new n.IntPoint2(X,u.Y),M.Top,this.m_UseFullRange)){var Y=this.AddOutPt(P,u);this.AddJoin(m,Y,M.Top)}}return m},n.Clipper.prototype.AddOutPt=function(r,c){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var m=new n.OutPt;return u.Pts=m,m.Idx=u.Idx,m.Pt.X=c.X,m.Pt.Y=c.Y,n.use_xyz&&(m.Pt.Z=c.Z),m.Next=m,m.Prev=m,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,m}else{var u=this.m_PolyOuts[r.OutIdx],M=u.Pts,P=r.Side===n.EdgeSide.esLeft;if(P&&n.IntPoint.op_Equality(c,M.Pt))return M;if(!P&&n.IntPoint.op_Equality(c,M.Prev.Pt))return M.Prev;var m=new n.OutPt;return m.Idx=u.Idx,m.Pt.X=c.X,m.Pt.Y=c.Y,n.use_xyz&&(m.Pt.Z=c.Z),m.Next=M,m.Prev=M.Prev,m.Prev.Next=m,M.Prev=m,P&&(u.Pts=m),m}},n.Clipper.prototype.GetLastOutPt=function(r){var c=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?c.Pts:c.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,c){var u=new n.IntPoint1(r.Value);r.Value.X=c.Value.X,r.Value.Y=c.Value.Y,n.use_xyz&&(r.Value.Z=c.Value.Z),c.Value.X=u.X,c.Value.Y=u.Y,n.use_xyz&&(c.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,c,u,m){var M;return r>c&&(M=r,r=c,c=M),u>m&&(M=u,u=m,m=M),r<m&&u<c},n.Clipper.prototype.SetHoleState=function(r,c){for(var u=r.PrevInAEL,m=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(m===null?m=u:m.OutIdx===u.OutIdx&&(m=null)),u=u.PrevInAEL;m===null?(c.FirstLeft=null,c.IsHole=!1):(c.FirstLeft=this.m_PolyOuts[m.OutIdx],c.IsHole=!c.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,c){return r.Y===c.Y?n.ClipperBase.horizontal:(c.X-r.X)/(c.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,c){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var m=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var M=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=c.Prev;n.IntPoint.op_Equality(u.Pt,c.Pt)&&u!==c;)u=u.Prev;var P=Math.abs(this.GetDx(c.Pt,u.Pt));for(u=c.Next;n.IntPoint.op_Equality(u.Pt,c.Pt)&&u!==c;)u=u.Next;var O=Math.abs(this.GetDx(c.Pt,u.Pt));return Math.max(m,M)===Math.max(P,O)&&Math.min(m,M)===Math.min(P,O)?this.Area(r)>0:m>=P&&m>=O||M>=P&&M>=O},n.Clipper.prototype.GetBottomPt=function(r){for(var c=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,c=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(c=null,r=u):u.Next!==r&&u.Prev!==r&&(c=u)),u=u.Next;if(c!==null)for(;c!==u;)for(this.FirstIsBottomPt(u,c)||(r=c),c=c.Next;n.IntPoint.op_Inequality(c.Pt,r.Pt);)c=c.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,c){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),c.BottomPt===null&&(c.BottomPt=this.GetBottomPt(c.Pts));var u=r.BottomPt,m=c.BottomPt;return u.Pt.Y>m.Pt.Y?r:u.Pt.Y<m.Pt.Y?c:u.Pt.X<m.Pt.X?r:u.Pt.X>m.Pt.X||u.Next===u?c:m.Next===m||this.FirstIsBottomPt(u,m)?r:c},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,c){do if(r=r.FirstLeft,r===c)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var c=this.m_PolyOuts[r];c!==this.m_PolyOuts[c.Idx];)c=this.m_PolyOuts[c.Idx];return c},n.Clipper.prototype.AppendPolygon=function(r,c){var u=this.m_PolyOuts[r.OutIdx],m=this.m_PolyOuts[c.OutIdx],M;this.OutRec1RightOfOutRec2(u,m)?M=m:this.OutRec1RightOfOutRec2(m,u)?M=u:M=this.GetLowermostRec(u,m);var P=u.Pts,O=P.Prev,X=m.Pts,Y=X.Prev;r.Side===n.EdgeSide.esLeft?c.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(X),X.Next=P,P.Prev=X,O.Next=Y,Y.Prev=O,u.Pts=Y):(Y.Next=P,P.Prev=Y,X.Prev=O,O.Next=X,u.Pts=X):c.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(X),O.Next=Y,Y.Prev=O,X.Next=P,P.Prev=X):(O.Next=X,X.Prev=O,P.Prev=Y,Y.Next=P),u.BottomPt=null,M===m&&(m.FirstLeft!==u&&(u.FirstLeft=m.FirstLeft),u.IsHole=m.IsHole),m.Pts=null,m.BottomPt=null,m.FirstLeft=u;var st=r.OutIdx,bt=c.OutIdx;r.OutIdx=-1,c.OutIdx=-1;for(var _t=this.m_ActiveEdges;_t!==null;){if(_t.OutIdx===bt){_t.OutIdx=st,_t.Side=r.Side;break}_t=_t.NextInAEL}m.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var c,u;c=r;do u=c.Next,c.Next=c.Prev,c.Prev=u,c=u;while(c!==r)}},n.Clipper.SwapSides=function(r,c){var u=r.Side;r.Side=c.Side,c.Side=u},n.Clipper.SwapPolyIndexes=function(r,c){var u=r.OutIdx;r.OutIdx=c.OutIdx,c.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,c,u){var m=r.OutIdx>=0,M=c.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,c),n.use_lines&&(r.WindDelta===0||c.WindDelta===0)){if(r.WindDelta===0&&c.WindDelta===0)return;r.PolyTyp===c.PolyTyp&&r.WindDelta!==c.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?M&&(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):m&&(this.AddOutPt(c,u),M&&(c.OutIdx=-1)):r.PolyTyp!==c.PolyTyp&&(r.WindDelta===0&&Math.abs(c.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||c.WindCnt2===0)?(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):c.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(c,u),M&&(c.OutIdx=-1)));return}if(r.PolyTyp===c.PolyTyp)if(this.IsEvenOddFillType(r)){var P=r.WindCnt;r.WindCnt=c.WindCnt,c.WindCnt=P}else r.WindCnt+c.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=c.WindDelta,c.WindCnt-r.WindDelta===0?c.WindCnt=-c.WindCnt:c.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(c)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=c.WindDelta,this.IsEvenOddFillType(r)?c.WindCnt2=c.WindCnt2===0?1:0:c.WindCnt2-=r.WindDelta;var O,X,Y,st;r.PolyTyp===n.PolyType.ptSubject?(O=this.m_SubjFillType,Y=this.m_ClipFillType):(O=this.m_ClipFillType,Y=this.m_SubjFillType),c.PolyTyp===n.PolyType.ptSubject?(X=this.m_SubjFillType,st=this.m_ClipFillType):(X=this.m_ClipFillType,st=this.m_SubjFillType);var bt,_t;switch(O){case n.PolyFillType.pftPositive:bt=r.WindCnt;break;case n.PolyFillType.pftNegative:bt=-r.WindCnt;break;default:bt=Math.abs(r.WindCnt);break}switch(X){case n.PolyFillType.pftPositive:_t=c.WindCnt;break;case n.PolyFillType.pftNegative:_t=-c.WindCnt;break;default:_t=Math.abs(c.WindCnt);break}if(m&&M)bt!==0&&bt!==1||_t!==0&&_t!==1||r.PolyTyp!==c.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,c,u):(this.AddOutPt(r,u),this.AddOutPt(c,u),n.Clipper.SwapSides(r,c),n.Clipper.SwapPolyIndexes(r,c));else if(m)(_t===0||_t===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,c),n.Clipper.SwapPolyIndexes(r,c));else if(M)(bt===0||bt===1)&&(this.AddOutPt(c,u),n.Clipper.SwapSides(r,c),n.Clipper.SwapPolyIndexes(r,c));else if((bt===0||bt===1)&&(_t===0||_t===1)){var Et,Kt;switch(Y){case n.PolyFillType.pftPositive:Et=r.WindCnt2;break;case n.PolyFillType.pftNegative:Et=-r.WindCnt2;break;default:Et=Math.abs(r.WindCnt2);break}switch(st){case n.PolyFillType.pftPositive:Kt=c.WindCnt2;break;case n.PolyFillType.pftNegative:Kt=-c.WindCnt2;break;default:Kt=Math.abs(c.WindCnt2);break}if(r.PolyTyp!==c.PolyTyp)this.AddLocalMinPoly(r,c,u);else if(bt===1&&_t===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Et>0&&Kt>0&&this.AddLocalMinPoly(r,c,u);break;case n.ClipType.ctUnion:Et<=0&&Kt<=0&&this.AddLocalMinPoly(r,c,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Et>0&&Kt>0||r.PolyTyp===n.PolyType.ptSubject&&Et<=0&&Kt<=0)&&this.AddLocalMinPoly(r,c,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,c,u);break}else n.Clipper.SwapSides(r,c)}},n.Clipper.prototype.DeleteFromSEL=function(r){var c=r.PrevInSEL,u=r.NextInSEL;c===null&&u===null&&r!==this.m_SortedEdges||(c!==null?c.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=c),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,c){r.Bot.X<r.Top.X?(c.Left=r.Bot.X,c.Right=r.Top.X,c.Dir=n.Direction.dLeftToRight):(c.Left=r.Top.X,c.Right=r.Bot.X,c.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var c={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,c);for(var u=c.Dir,m=c.Left,M=c.Right,P=r.WindDelta===0,O=r,X=null;O.NextInLML!==null&&n.ClipperBase.IsHorizontal(O.NextInLML);)O=O.NextInLML;O.NextInLML===null&&(X=this.GetMaximaPair(O));var Y=this.m_Maxima;if(Y!==null)if(u===n.Direction.dLeftToRight){for(;Y!==null&&Y.X<=r.Bot.X;)Y=Y.Next;Y!==null&&Y.X>=O.Top.X&&(Y=null)}else{for(;Y.Next!==null&&Y.Next.X<r.Bot.X;)Y=Y.Next;Y.X<=O.Top.X&&(Y=null)}for(var st=null;;){for(var bt=r===O,_t=this.GetNextInAEL(r,u);_t!==null;){if(Y!==null)if(u===n.Direction.dLeftToRight)for(;Y!==null&&Y.X<_t.Curr.X;)r.OutIdx>=0&&!P&&this.AddOutPt(r,new n.IntPoint2(Y.X,r.Bot.Y)),Y=Y.Next;else for(;Y!==null&&Y.X>_t.Curr.X;)r.OutIdx>=0&&!P&&this.AddOutPt(r,new n.IntPoint2(Y.X,r.Bot.Y)),Y=Y.Prev;if(u===n.Direction.dLeftToRight&&_t.Curr.X>M||u===n.Direction.dRightToLeft&&_t.Curr.X<m||_t.Curr.X===r.Top.X&&r.NextInLML!==null&&_t.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!P){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(_t.Curr,r,_t):this.SetZ(_t.Curr,_t,r)),st=this.AddOutPt(r,_t.Curr);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var Kt=this.GetLastOutPt(Et);this.AddJoin(Kt,st,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(st,r.Bot)}if(_t===X&&bt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,X,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(X);return}if(u===n.Direction.dLeftToRight){var fe=new n.IntPoint2(_t.Curr.X,r.Curr.Y);this.IntersectEdges(r,_t,fe)}else{var fe=new n.IntPoint2(_t.Curr.X,r.Curr.Y);this.IntersectEdges(_t,r,fe)}var ye=this.GetNextInAEL(_t,u);this.SwapPositionsInAEL(r,_t),_t=ye}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),c={Dir:u,Left:m,Right:M},this.GetHorzDirection(r,c),u=c.Dir,m=c.Left,M=c.Right}if(r.OutIdx>=0&&st===null){st=this.GetLastOutPt(r);for(var Et=this.m_SortedEdges;Et!==null;){if(Et.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Et.Bot.X,Et.Top.X)){var Kt=this.GetLastOutPt(Et);this.AddJoin(Kt,st,Et.Top)}Et=Et.NextInSEL}this.AddGhostJoin(st,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(st=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var ke=r.PrevInAEL,ye=r.NextInAEL;if(ke!==null&&ke.Curr.X===r.Bot.X&&ke.Curr.Y===r.Bot.Y&&ke.WindDelta===0&&ke.OutIdx>=0&&ke.Curr.Y>ke.Top.Y&&n.ClipperBase.SlopesEqual3(r,ke,this.m_UseFullRange)){var Kt=this.AddOutPt(ke,r.Bot);this.AddJoin(st,Kt,r.Top)}else if(ye!==null&&ye.Curr.X===r.Bot.X&&ye.Curr.Y===r.Bot.Y&&ye.WindDelta!==0&&ye.OutIdx>=0&&ye.Curr.Y>ye.Top.Y&&n.ClipperBase.SlopesEqual3(r,ye,this.m_UseFullRange)){var Kt=this.AddOutPt(ye,r.Bot);this.AddJoin(st,Kt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,c){return c===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,c){return r!==null&&r.Top.Y===c&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,c){return r.Top.Y===c&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var c=this.GetMaximaPair(r);return c===null||c.OutIdx===n.ClipperBase.Skip||c.NextInAEL===c.PrevInAEL&&!n.ClipperBase.IsHorizontal(c)?null:c},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var c=this.m_ActiveEdges;for(this.m_SortedEdges=c;c!==null;)c.PrevInSEL=c.PrevInAEL,c.NextInSEL=c.NextInAEL,c.Curr.X=n.Clipper.TopX(c,r),c=c.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,c=this.m_SortedEdges;c.NextInSEL!==null;){var m=c.NextInSEL,M=new n.IntPoint0;if(c.Curr.X>m.Curr.X){this.IntersectPoint(c,m,M),M.Y<r&&(M=new n.IntPoint2(n.Clipper.TopX(c,r),r));var P=new n.IntersectNode;P.Edge1=c,P.Edge2=m,P.Pt.X=M.X,P.Pt.Y=M.Y,n.use_xyz&&(P.Pt.Z=M.Z),this.m_IntersectList.push(P),this.SwapPositionsInSEL(c,m),u=!0}else c=m}if(c.PrevInSEL!==null)c.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,c){return c.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,c=0;c<r;c++){if(!this.EdgesAdjacent(this.m_IntersectList[c])){for(var u=c+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var m=this.m_IntersectList[c];this.m_IntersectList[c]=this.m_IntersectList[u],this.m_IntersectList[u]=m}this.SwapPositionsInSEL(this.m_IntersectList[c].Edge1,this.m_IntersectList[c].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,c=this.m_IntersectList.length;r<c;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var qt=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Ie=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},je=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Be=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=qt:s.chromium?n.Clipper.Round=je:s.safari?n.Clipper.Round=Be:n.Clipper.Round=Ie,n.Clipper.TopX=function(r,c){return c===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(c-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,c,u){u.X=0,u.Y=0;var m,M;if(r.Dx===c.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(c)?u.Y=c.Bot.Y:(M=c.Bot.Y-c.Bot.X/c.Dx,u.Y=n.Clipper.Round(u.X/c.Dx+M));else if(c.Delta.X===0)u.X=c.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(m=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+m));else{m=r.Bot.X-r.Bot.Y*r.Dx,M=c.Bot.X-c.Bot.Y*c.Dx;var P=(M-m)/(r.Dx-c.Dx);u.Y=n.Clipper.Round(P),Math.abs(r.Dx)<Math.abs(c.Dx)?u.X=n.Clipper.Round(r.Dx*P+m):u.X=n.Clipper.Round(c.Dx*P+M)}if(u.Y<r.Top.Y||u.Y<c.Top.Y){if(r.Top.Y>c.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(c,r.Top.Y),u.X<r.Top.X;u.Y=c.Top.Y,Math.abs(r.Dx)<Math.abs(c.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(c,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(c.Dx)?u.X=n.Clipper.TopX(c,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var c=this.m_ActiveEdges;c!==null;){var u=this.IsMaxima(c,r);if(u){var m=this.GetMaximaPairEx(c);u=m===null||!n.ClipperBase.IsHorizontal(m)}if(u){this.StrictlySimple&&this.InsertMaxima(c.Top.X);var M=c.PrevInAEL;this.DoMaxima(c),M===null?c=this.m_ActiveEdges:c=M.NextInAEL}else{if(this.IsIntermediate(c,r)&&n.ClipperBase.IsHorizontal(c.NextInLML)?(c=this.UpdateEdgeIntoAEL(c),c.OutIdx>=0&&this.AddOutPt(c,c.Bot),this.AddEdgeToSEL(c)):(c.Curr.X=n.Clipper.TopX(c,r),c.Curr.Y=r),n.use_xyz&&(c.Top.Y===r?c.Curr.Z=c.Top.Z:c.Bot.Y===r?c.Curr.Z=c.Bot.Z:c.Curr.Z=0),this.StrictlySimple){var M=c.PrevInAEL;if(c.OutIdx>=0&&c.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===c.Curr.X&&M.WindDelta!==0){var P=new n.IntPoint1(c.Curr);n.use_xyz&&this.SetZ(P,M,c);var O=this.AddOutPt(M,P),X=this.AddOutPt(c,P);this.AddJoin(O,X,P)}}c=c.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,c=this.m_ActiveEdges;c!==null;){if(this.IsIntermediate(c,r)){var O=null;c.OutIdx>=0&&(O=this.AddOutPt(c,c.Top)),c=this.UpdateEdgeIntoAEL(c);var M=c.PrevInAEL,Y=c.NextInAEL;if(M!==null&&M.Curr.X===c.Bot.X&&M.Curr.Y===c.Bot.Y&&O!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&n.ClipperBase.SlopesEqual5(c.Curr,c.Top,M.Curr,M.Top,this.m_UseFullRange)&&c.WindDelta!==0&&M.WindDelta!==0){var X=this.AddOutPt(ePrev2,c.Bot);this.AddJoin(O,X,c.Top)}else if(Y!==null&&Y.Curr.X===c.Bot.X&&Y.Curr.Y===c.Bot.Y&&O!==null&&Y.OutIdx>=0&&Y.Curr.Y===Y.Top.Y&&n.ClipperBase.SlopesEqual5(c.Curr,c.Top,Y.Curr,Y.Top,this.m_UseFullRange)&&c.WindDelta!==0&&Y.WindDelta!==0){var X=this.AddOutPt(Y,c.Bot);this.AddJoin(O,X,c.Top)}}c=c.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var c=this.GetMaximaPairEx(r);if(c===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==c;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&c.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(c)):r.OutIdx>=0&&c.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,c,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(c)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),c.OutIdx>=0&&(this.AddOutPt(c,r.Top),c.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(c)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var c=0,u=r.length;c<u;c++)r[c].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var c=0,u=r;do c++,u=u.Next;while(u!==r);return c},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var c=0,u=this.m_PolyOuts.length;c<u;c++){var m=this.m_PolyOuts[c];if(m.Pts!==null){var M=m.Pts.Prev,P=this.PointCount(M);if(!(P<2)){for(var O=new Array(P),X=0;X<P;X++)O[X]=M.Pt,M=M.Prev;r.push(O)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var c=0,u=this.m_PolyOuts.length;c<u;c++){var m=this.m_PolyOuts[c],M=this.PointCount(m.Pts);if(!(m.IsOpen&&M<2||!m.IsOpen&&M<3)){this.FixHoleLinkage(m);var P=new n.PolyNode;r.m_AllPolys.push(P),m.PolyNode=P,P.m_polygon.length=M;for(var O=m.Pts.Prev,X=0;X<M;X++)P.m_polygon[X]=O.Pt,O=O.Prev}}for(var c=0,u=this.m_PolyOuts.length;c<u;c++){var m=this.m_PolyOuts[c];m.PolyNode!==null&&(m.IsOpen?(m.PolyNode.IsOpen=!0,r.AddChild(m.PolyNode)):m.FirstLeft!==null&&m.FirstLeft.PolyNode!==null?m.FirstLeft.PolyNode.AddChild(m.PolyNode):r.AddChild(m.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var c=r.Pts,u=c.Prev;c!==u;)if(c=c.Next,n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)){c===u&&(u=c.Prev);var m=c.Prev;m.Next=c.Next,c.Next.Prev=m,c=m}c===c.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var c=null;r.BottomPt=null;for(var u=r.Pts,m=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!m||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))c=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===c)break;c===null&&(c=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,c){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,c?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,c,u,m,M){return r<c?u<m?(M.Left=Math.max(r,u),M.Right=Math.min(c,m)):(M.Left=Math.max(r,m),M.Right=Math.min(c,u)):u<m?(M.Left=Math.max(c,u),M.Right=Math.min(r,m)):(M.Left=Math.max(c,m),M.Right=Math.min(r,u)),M.Left<M.Right},n.Clipper.prototype.JoinHorz=function(r,c,u,m,M,P){var O=r.Pt.X>c.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,X=u.Pt.X>m.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(O===X)return!1;if(O===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=M.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;P&&r.Pt.X!==M.X&&(r=r.Next),c=this.DupOutPt(r,!P),n.IntPoint.op_Inequality(c.Pt,M)&&(r=c,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),c=this.DupOutPt(r,!P))}else{for(;r.Next.Pt.X>=M.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;!P&&r.Pt.X!==M.X&&(r=r.Next),c=this.DupOutPt(r,P),n.IntPoint.op_Inequality(c.Pt,M)&&(r=c,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),c=this.DupOutPt(r,P))}if(X===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=M.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;P&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,!P),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,!P))}else{for(;u.Next.Pt.X>=M.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;!P&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,P),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,P))}return O===n.Direction.dLeftToRight===P?(r.Prev=u,u.Next=r,c.Next=m,m.Prev=c):(r.Next=u,u.Prev=r,c.Prev=m,m.Next=c),!0},n.Clipper.prototype.JoinPoints=function(r,c,u){var m=r.OutPt1,M=new n.OutPt,P=r.OutPt2,O=new n.OutPt,X=r.OutPt1.Pt.Y===r.OffPt.Y;if(X&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(c!==u)return!1;for(M=r.OutPt1.Next;M!==m&&n.IntPoint.op_Equality(M.Pt,r.OffPt);)M=M.Next;var Y=M.Pt.Y>r.OffPt.Y;for(O=r.OutPt2.Next;O!==P&&n.IntPoint.op_Equality(O.Pt,r.OffPt);)O=O.Next;var st=O.Pt.Y>r.OffPt.Y;return Y===st?!1:Y?(M=this.DupOutPt(m,!1),O=this.DupOutPt(P,!0),m.Prev=P,P.Next=m,M.Next=O,O.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),O=this.DupOutPt(P,!1),m.Next=P,P.Prev=m,M.Prev=O,O.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}else if(X){for(M=m;m.Prev.Pt.Y===m.Pt.Y&&m.Prev!==M&&m.Prev!==P;)m=m.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==m&&M.Next!==P;)M=M.Next;if(M.Next===m||M.Next===P)return!1;for(O=P;P.Prev.Pt.Y===P.Pt.Y&&P.Prev!==O&&P.Prev!==M;)P=P.Prev;for(;O.Next.Pt.Y===O.Pt.Y&&O.Next!==P&&O.Next!==m;)O=O.Next;if(O.Next===P||O.Next===m)return!1;var bt={Left:null,Right:null};if(!this.GetOverlap(m.Pt.X,M.Pt.X,P.Pt.X,O.Pt.X,bt))return!1;var _t=bt.Left,Et=bt.Right,Kt=new n.IntPoint0,fe;return m.Pt.X>=_t&&m.Pt.X<=Et?(Kt.X=m.Pt.X,Kt.Y=m.Pt.Y,n.use_xyz&&(Kt.Z=m.Pt.Z),fe=m.Pt.X>M.Pt.X):P.Pt.X>=_t&&P.Pt.X<=Et?(Kt.X=P.Pt.X,Kt.Y=P.Pt.Y,n.use_xyz&&(Kt.Z=P.Pt.Z),fe=P.Pt.X>O.Pt.X):M.Pt.X>=_t&&M.Pt.X<=Et?(Kt.X=M.Pt.X,Kt.Y=M.Pt.Y,n.use_xyz&&(Kt.Z=M.Pt.Z),fe=M.Pt.X>m.Pt.X):(Kt.X=O.Pt.X,Kt.Y=O.Pt.Y,n.use_xyz&&(Kt.Z=O.Pt.Z),fe=O.Pt.X>P.Pt.X),r.OutPt1=m,r.OutPt2=P,this.JoinHorz(m,M,P,O,Kt,fe)}else{for(M=m.Next;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Next;var ye=M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange);if(ye){for(M=m.Prev;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Prev;if(M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange))return!1}for(O=P.Next;n.IntPoint.op_Equality(O.Pt,P.Pt)&&O!==P;)O=O.Next;var ke=O.Pt.Y>P.Pt.Y||!n.ClipperBase.SlopesEqual4(P.Pt,O.Pt,r.OffPt,this.m_UseFullRange);if(ke){for(O=P.Prev;n.IntPoint.op_Equality(O.Pt,P.Pt)&&O!==P;)O=O.Prev;if(O.Pt.Y>P.Pt.Y||!n.ClipperBase.SlopesEqual4(P.Pt,O.Pt,r.OffPt,this.m_UseFullRange))return!1}return M===m||O===P||M===O||c===u&&ye===ke?!1:ye?(M=this.DupOutPt(m,!1),O=this.DupOutPt(P,!0),m.Prev=P,P.Next=m,M.Next=O,O.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),O=this.DupOutPt(P,!1),m.Next=P,P.Prev=m,M.Prev=O,O.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}},n.Clipper.GetBounds=function(r){for(var c=0,u=r.length;c<u&&r[c].length===0;)c++;if(c===u)return new n.IntRect(0,0,0,0);var m=new n.IntRect;for(m.left=r[c][0].X,m.right=m.left,m.top=r[c][0].Y,m.bottom=m.top;c<u;c++)for(var M=0,P=r[c].length;M<P;M++)r[c][M].X<m.left?m.left=r[c][M].X:r[c][M].X>m.right&&(m.right=r[c][M].X),r[c][M].Y<m.top?m.top=r[c][M].Y:r[c][M].Y>m.bottom&&(m.bottom=r[c][M].Y);return m},n.Clipper.prototype.GetBounds2=function(r){var c=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==c;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,c){var u=0,m=c.length;if(m<3)return 0;for(var M=c[0],P=1;P<=m;++P){var O=P===m?c[0]:c[P];if(O.Y===r.Y&&(O.X===r.X||M.Y===r.Y&&O.X>r.X==M.X<r.X))return-1;if(M.Y<r.Y!=O.Y<r.Y){if(M.X>=r.X)if(O.X>r.X)u=1-u;else{var X=(M.X-r.X)*(O.Y-r.Y)-(O.X-r.X)*(M.Y-r.Y);if(X===0)return-1;X>0==O.Y>M.Y&&(u=1-u)}else if(O.X>r.X){var X=(M.X-r.X)*(O.Y-r.Y)-(O.X-r.X)*(M.Y-r.Y);if(X===0)return-1;X>0==O.Y>M.Y&&(u=1-u)}}M=O}return u},n.Clipper.prototype.PointInPolygon=function(r,c){var u=0,m=c,M=r.X,P=r.Y,O=c.Pt.X,X=c.Pt.Y;do{c=c.Next;var Y=c.Pt.X,st=c.Pt.Y;if(st===P&&(Y===M||X===P&&Y>M==O<M))return-1;if(X<P!=st<P){if(O>=M)if(Y>M)u=1-u;else{var bt=(O-M)*(st-P)-(Y-M)*(X-P);if(bt===0)return-1;bt>0==st>X&&(u=1-u)}else if(Y>M){var bt=(O-M)*(st-P)-(Y-M)*(X-P);if(bt===0)return-1;bt>0==st>X&&(u=1-u)}}O=Y,X=st}while(m!==c);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,c){var u=r;do{var m=this.PointInPolygon(u.Pt,c);if(m>=0)return m>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,c){for(var u,m,M=0,P=this.m_PolyOuts.length;M<P;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&this.Poly2ContainsPoly1(u.Pts,c.Pts)&&(u.FirstLeft=c)},n.Clipper.prototype.FixupFirstLefts2=function(r,c){for(var u=c.FirstLeft,m,M,P=0,O=this.m_PolyOuts.length;P<O;P++)m=this.m_PolyOuts[P],!(m.Pts===null||m===c||m===r)&&(M=n.Clipper.ParseFirstLeft(m.FirstLeft),!(M!==u&&M!==r&&M!==c)&&(this.Poly2ContainsPoly1(m.Pts,r.Pts)?m.FirstLeft=r:this.Poly2ContainsPoly1(m.Pts,c.Pts)?m.FirstLeft=c:(m.FirstLeft===r||m.FirstLeft===c)&&(m.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,c){for(var u,m,M=0,P=this.m_PolyOuts.length;M<P;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&(u.FirstLeft=c)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,c=this.m_Joins.length;r<c;r++){var u=this.m_Joins[r],m=this.GetOutRec(u.OutPt1.Idx),M=this.GetOutRec(u.OutPt2.Idx);if(!(m.Pts===null||M.Pts===null)&&!(m.IsOpen||M.IsOpen)){var P;m===M?P=m:this.OutRec1RightOfOutRec2(m,M)?P=M:this.OutRec1RightOfOutRec2(M,m)?P=m:P=this.GetLowermostRec(m,M),this.JoinPoints(u,m,M)&&(m===M?(m.Pts=u.OutPt1,m.BottomPt=null,M=this.CreateOutRec(),M.Pts=u.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,m.Pts)?(M.IsHole=!m.IsHole,M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,m),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(m.Pts,M.Pts)?(M.IsHole=m.IsHole,m.IsHole=!M.IsHole,M.FirstLeft=m.FirstLeft,m.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,M),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):(M.IsHole=m.IsHole,M.FirstLeft=m.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(m,M))):(M.Pts=null,M.BottomPt=null,M.Idx=m.Idx,m.IsHole=P.IsHole,P===M&&(m.FirstLeft=M.FirstLeft),M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,m)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var c=r.Pts;do c.Idx=r.Idx,c=c.Prev;while(c!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var c=this.m_PolyOuts[r++],u=c.Pts;if(!(u===null||c.IsOpen))do{for(var m=u.Next;m!==c.Pts;){if(n.IntPoint.op_Equality(u.Pt,m.Pt)&&m.Next!==u&&m.Prev!==u){var M=u.Prev,P=m.Prev;u.Prev=P,P.Next=u,m.Prev=M,M.Next=m,c.Pts=u;var O=this.CreateOutRec();O.Pts=m,this.UpdateOutPtIdxs(O),this.Poly2ContainsPoly1(O.Pts,c.Pts)?(O.IsHole=!c.IsHole,O.FirstLeft=c,this.m_UsingPolyTree&&this.FixupFirstLefts2(O,c)):this.Poly2ContainsPoly1(c.Pts,O.Pts)?(O.IsHole=c.IsHole,c.IsHole=!O.IsHole,O.FirstLeft=c.FirstLeft,c.FirstLeft=O,this.m_UsingPolyTree&&this.FixupFirstLefts2(c,O)):(O.IsHole=c.IsHole,O.FirstLeft=c.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(c,O)),m=u}m=m.Next}u=u.Next}while(u!==c.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var c=r.length;if(c<3)return 0;for(var u=0,m=0,M=c-1;m<c;++m)u+=(r[M].X+r[m].X)*(r[M].Y-r[m].Y),M=m;return-u*.5},n.Clipper.prototype.Area=function(r){var c=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==c);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,c){var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPath(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,c,c),u},n.Clipper.SimplifyPolygons=function(r,c){typeof c>"u"&&(c=n.PolyFillType.pftEvenOdd);var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPaths(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,c,c),u},n.Clipper.DistanceSqrd=function(r,c){var u=r.X-c.X,m=r.Y-c.Y;return u*u+m*m},n.Clipper.DistanceFromLineSqrd=function(r,c,u){var m=c.Y-u.Y,M=u.X-c.X,P=m*c.X+M*c.Y;return P=m*r.X+M*r.Y-P,P*P/(m*m+M*M)},n.Clipper.SlopesNearCollinear=function(r,c,u,m){return Math.abs(r.X-c.X)>Math.abs(r.Y-c.Y)?r.X>c.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,c,u)<m:c.X>r.X==c.X<u.X?n.Clipper.DistanceFromLineSqrd(c,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,c)<m:r.Y>c.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,c,u)<m:c.Y>r.Y==c.Y<u.Y?n.Clipper.DistanceFromLineSqrd(c,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,c)<m},n.Clipper.PointsAreClose=function(r,c,u){var m=r.X-c.X,M=r.Y-c.Y;return m*m+M*M<=u},n.Clipper.ExcludeOp=function(r){var c=r.Prev;return c.Next=r.Next,r.Next.Prev=c,c.Idx=0,c},n.Clipper.CleanPolygon=function(r,c){typeof c>"u"&&(c=1.415);var u=r.length;if(u===0)return new Array;for(var m=new Array(u),M=0;M<u;++M)m[M]=new n.OutPt;for(var M=0;M<u;++M)m[M].Pt=r[M],m[M].Next=m[(M+1)%u],m[M].Next.Prev=m[M],m[M].Idx=0;for(var P=c*c,O=m[0];O.Idx===0&&O.Next!==O.Prev;)n.Clipper.PointsAreClose(O.Pt,O.Prev.Pt,P)?(O=n.Clipper.ExcludeOp(O),u--):n.Clipper.PointsAreClose(O.Prev.Pt,O.Next.Pt,P)?(n.Clipper.ExcludeOp(O.Next),O=n.Clipper.ExcludeOp(O),u-=2):n.Clipper.SlopesNearCollinear(O.Prev.Pt,O.Pt,O.Next.Pt,P)?(O=n.Clipper.ExcludeOp(O),u--):(O.Idx=1,O=O.Next);u<3&&(u=0);for(var X=new Array(u),M=0;M<u;++M)X[M]=new n.IntPoint1(O.Pt),O=O.Next;return m=null,X},n.Clipper.CleanPolygons=function(r,c){for(var u=new Array(r.length),m=0,M=r.length;m<M;m++)u[m]=n.Clipper.CleanPolygon(r[m],c);return u},n.Clipper.Minkowski=function(r,c,u,m){var M=m?1:0,P=r.length,O=c.length,X=new Array;if(u)for(var Y=0;Y<O;Y++){for(var st=new Array(P),bt=0,_t=r.length,Et=r[bt];bt<_t;bt++,Et=r[bt])st[bt]=new n.IntPoint2(c[Y].X+Et.X,c[Y].Y+Et.Y);X.push(st)}else for(var Y=0;Y<O;Y++){for(var st=new Array(P),bt=0,_t=r.length,Et=r[bt];bt<_t;bt++,Et=r[bt])st[bt]=new n.IntPoint2(c[Y].X-Et.X,c[Y].Y-Et.Y);X.push(st)}for(var Kt=new Array,Y=0;Y<O-1+M;Y++)for(var bt=0;bt<P;bt++){var fe=new Array;fe.push(X[Y%O][bt%P]),fe.push(X[(Y+1)%O][bt%P]),fe.push(X[(Y+1)%O][(bt+1)%P]),fe.push(X[Y%O][(bt+1)%P]),n.Clipper.Orientation(fe)||fe.reverse(),Kt.push(fe)}return Kt},n.Clipper.MinkowskiSum=function(r,c,u){if(c[0]instanceof Array){for(var M=c,O=new n.Paths,P=new n.Clipper,X=0;X<M.length;++X){var Y=n.Clipper.Minkowski(r,M[X],!0,u);if(P.AddPaths(Y,n.PolyType.ptSubject,!0),u){var m=n.Clipper.TranslatePath(M[X],r[0]);P.AddPath(m,n.PolyType.ptClip,!0)}}return P.Execute(n.ClipType.ctUnion,O,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),O}else{var m=c,M=n.Clipper.Minkowski(r,m,!0,u),P=new n.Clipper;return P.AddPaths(M,n.PolyType.ptSubject,!0),P.Execute(n.ClipType.ctUnion,M,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),M}},n.Clipper.TranslatePath=function(r,c){for(var u=new n.Path,m=0;m<r.length;m++)u.push(new n.IntPoint2(r[m].X+c.X,r[m].Y+c.Y));return u},n.Clipper.MinkowskiDiff=function(r,c){var u=n.Clipper.Minkowski(r,c,!1,!0),m=new n.Clipper;return m.AddPaths(u,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var c=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,c),c},n.Clipper.AddPolyNodeToPaths=function(r,c,u){var m=!0;switch(c){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:m=!r.IsOpen;break;default:break}r.m_polygon.length>0&&m&&u.push(r.m_polygon);for(var M=0,P=r.Childs(),O=P.length,X=P[M];M<O;M++,X=P[M])n.Clipper.AddPolyNodeToPaths(X,c,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var c=new n.Paths,u=0,m=r.ChildCount();u<m;u++)r.Childs()[u].IsOpen&&c.push(r.Childs()[u].m_polygon);return c},n.Clipper.ClosedPathsFromPolyTree=function(r){var c=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,c),c},xe(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,c){typeof r>"u"&&(r=2),typeof c>"u"&&(c=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=c,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,c,u){var m=r.length-1;if(!(m<0)){var M=new n.PolyNode;if(M.m_jointype=c,M.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;m>0&&n.IntPoint.op_Equality(r[0],r[m]);)m--;M.m_polygon.push(r[0]);for(var P=0,O=0,X=1;X<=m;X++)n.IntPoint.op_Inequality(M.m_polygon[P],r[X])&&(P++,M.m_polygon.push(r[X]),(r[X].Y>M.m_polygon[O].Y||r[X].Y===M.m_polygon[O].Y&&r[X].X<M.m_polygon[O].X)&&(O=P));if(!(u===n.EndType.etClosedPolygon&&P<2)&&(this.m_polyNodes.AddChild(M),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,O);else{var Y=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[O].Y>Y.Y||M.m_polygon[O].Y===Y.Y&&M.m_polygon[O].X<Y.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,O))}}},n.ClipperOffset.prototype.AddPaths=function(r,c,u){for(var m=0,M=r.length;m<M;m++)this.AddPath(r[m],c,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var c=this.m_polyNodes.Childs()[r];(c.m_endtype===n.EndType.etClosedPolygon||c.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(c.m_polygon))&&c.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var c=this.m_polyNodes.Childs()[r];c.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(c.m_polygon)&&c.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,c){var u=c.X-r.X,m=c.Y-r.Y;if(u===0&&m===0)return new n.DoublePoint2(0,0);var M=1/Math.sqrt(u*u+m*m);return u*=M,m*=M,new n.DoublePoint2(m,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var c=0;c<this.m_polyNodes.ChildCount();c++){var u=this.m_polyNodes.Childs()[c];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var m;this.ArcTolerance<=0?m=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?m=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:m=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-m/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/M),this.m_cos=Math.cos(n.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var c=0;c<this.m_polyNodes.ChildCount();c++){var u=this.m_polyNodes.Childs()[c];this.m_srcPoly=u.m_polygon;var P=this.m_srcPoly.length;if(!(P===0||r<=0&&(P<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,P===1){if(u.m_jointype===n.JoinType.jtRound)for(var O=1,X=0,Y=1;Y<=M;Y++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+O*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+X*r)));var st=O;O=O*this.m_cos-this.m_sin*X,X=st*this.m_sin+X*this.m_cos}else for(var O=-1,X=-1,Y=0;Y<4;++Y)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+O*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+X*r))),O<0?O=1:X<0?X=1:O=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var Y=0;Y<P-1;Y++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[Y],this.m_srcPoly[Y+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[P-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[P-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var bt=P-1,Y=0;Y<P;Y++)bt=this.OffsetPoint(Y,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var bt=P-1,Y=0;Y<P;Y++)bt=this.OffsetPoint(Y,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var _t=this.m_normals[P-1],Y=P-1;Y>0;Y--)this.m_normals[Y]=new n.DoublePoint2(-this.m_normals[Y-1].X,-this.m_normals[Y-1].Y);this.m_normals[0]=new n.DoublePoint2(-_t.X,-_t.Y),bt=0;for(var Y=P-1;Y>=0;Y--)bt=this.OffsetPoint(Y,bt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var bt=0,Y=1;Y<P-1;++Y)bt=this.OffsetPoint(Y,bt,u.m_jointype);var Et;if(u.m_endtype===n.EndType.etOpenButt){var Y=P-1;Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Y].X+this.m_normals[Y].X*r),n.ClipperOffset.Round(this.m_srcPoly[Y].Y+this.m_normals[Y].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Y].X-this.m_normals[Y].X*r),n.ClipperOffset.Round(this.m_srcPoly[Y].Y-this.m_normals[Y].Y*r)),this.m_destPoly.push(Et)}else{var Y=P-1;bt=P-2,this.m_sinA=0,this.m_normals[Y]=new n.DoublePoint2(-this.m_normals[Y].X,-this.m_normals[Y].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(Y,bt):this.DoRound(Y,bt)}for(var Y=P-1;Y>0;Y--)this.m_normals[Y]=new n.DoublePoint2(-this.m_normals[Y-1].X,-this.m_normals[Y-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),bt=P-1;for(var Y=bt-1;Y>0;--Y)bt=this.OffsetPoint(Y,bt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Et),Et=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Et)):(bt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,c=r[0]instanceof n.PolyTree;if(c){var u=r[0],m=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var P=n.Clipper.GetBounds(this.m_destPolys),O=new n.Path;if(O.push(new n.IntPoint2(P.left-10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.top-10)),O.push(new n.IntPoint2(P.left-10,P.top-10)),M.AddPath(O,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var X=u.Childs()[0];u.Childs()[0]=X.Childs()[0],u.Childs()[0].m_Parent=u;for(var Y=1;Y<X.ChildCount();Y++)u.AddChild(X.Childs()[Y])}else u.Clear()}}else{var u=r[0],m=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var P=n.Clipper.GetBounds(this.m_destPolys),O=new n.Path;O.push(new n.IntPoint2(P.left-10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.bottom+10)),O.push(new n.IntPoint2(P.right+10,P.top-10)),O.push(new n.IntPoint2(P.left-10,P.top-10)),M.AddPath(O,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,c,u){if(this.m_sinA=this.m_normals[c].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[c].Y,Math.abs(this.m_sinA*this.m_delta)<1){var m=this.m_normals[c].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[c].Y;if(m>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[c].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[c].Y*this.m_delta))),c}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[c].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[c].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var M=1+(this.m_normals[r].X*this.m_normals[c].X+this.m_normals[r].Y*this.m_normals[c].Y);M>=this.m_miterLim?this.DoMiter(r,c,M):this.DoSquare(r,c);break}case n.JoinType.jtSquare:this.DoSquare(r,c);break;case n.JoinType.jtRound:this.DoRound(r,c);break}return c=r,c},n.ClipperOffset.prototype.DoSquare=function(r,c){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[c].X*this.m_normals[r].X+this.m_normals[c].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[c].X-this.m_normals[c].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[c].Y+this.m_normals[c].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,c,u){var m=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[c].X+this.m_normals[r].X)*m),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[c].Y+this.m_normals[r].Y)*m)))},n.ClipperOffset.prototype.DoRound=function(r,c){for(var u=Math.atan2(this.m_sinA,this.m_normals[c].X*this.m_normals[r].X+this.m_normals[c].Y*this.m_normals[r].Y),m=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),M=this.m_normals[c].X,P=this.m_normals[c].Y,O,X=0;X<m;++X)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+M*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+P*this.m_delta))),O=M,M=M*this.m_cos-this.m_sin*P,P=O*this.m_sin+P*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(c){alert(c.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,c){return c||(c=1),n.Clipper.Area(r)/(c*c)},n.JS.AreaOfPolygons=function(r,c){c||(c=1);for(var u=0,m=0;m<r.length;m++)u+=n.Clipper.Area(r[m]);return u/(c*c)},n.JS.BoundsOfPath=function(r,c){return n.JS.BoundsOfPaths([r],c)},n.JS.BoundsOfPaths=function(r,c){c||(c=1);var u=n.Clipper.GetBounds(r);return u.left/=c,u.bottom/=c,u.right/=c,u.top/=c,u},n.JS.Clean=function(m,c){if(!(m instanceof Array))return[];var u=m[0]instanceof Array,m=n.JS.Clone(m);if(typeof c!="number"||c===null)return n.Error("Delta is not a number in Clean()."),m;if(m.length===0||m.length===1&&m[0].length===0||c<0)return m;u||(m=[m]);for(var M=m.length,P,O,X,Y,st,bt,_t,Et=[],Kt=0;Kt<M;Kt++)if(O=m[Kt],P=O.length,P!==0){if(P<3){X=O,Et.push(X);continue}for(X=O,Y=c*c,st=O[0],bt=1,_t=1;_t<P;_t++)(O[_t].X-st.X)*(O[_t].X-st.X)+(O[_t].Y-st.Y)*(O[_t].Y-st.Y)<=Y||(X[bt]=O[_t],st=O[_t],bt++);st=O[bt-1],(O[0].X-st.X)*(O[0].X-st.X)+(O[0].Y-st.Y)*(O[0].Y-st.Y)<=Y&&bt--,bt<P&&X.splice(bt,P-bt),X.length&&Et.push(X)}return!u&&Et.length?Et=Et[0]:!u&&Et.length===0?Et=[]:u&&Et.length===0&&(Et=[[]]),Et},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var c=r[0]instanceof Array;c||(r=[r]);var u=r.length,m,M,P,O,X=new Array(u);for(M=0;M<u;M++){for(m=r[M].length,O=new Array(m),P=0;P<m;P++)O[P]={X:r[M][P].X,Y:r[M][P].Y};X[M]=O}return c||(X=X[0]),X},n.JS.Lighten=function(r,c){if(!(r instanceof Array))return[];if(typeof c!="number"||c===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||c<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var m,M,P,O,X,Y,st,bt,_t,Et,Kt,fe,ye,ke,Cn,li,Ds,zm=r.length,Vm=c*c,Os=[];for(m=0;m<zm;m++)if(P=r[m],Y=P.length,Y!==0){for(O=0;O<1e6;O++){for(X=[],Y=P.length,P[Y-1].X!==P[0].X||P[Y-1].Y!==P[0].Y?(fe=1,P.push({X:P[0].X,Y:P[0].Y}),Y=P.length):fe=0,Kt=[],M=0;M<Y-2;M++)st=P[M],_t=P[M+1],bt=P[M+2],li=st.X,Ds=st.Y,ye=bt.X-li,ke=bt.Y-Ds,(ye!==0||ke!==0)&&(Cn=((_t.X-li)*ye+(_t.Y-Ds)*ke)/(ye*ye+ke*ke),Cn>1?(li=bt.X,Ds=bt.Y):Cn>0&&(li+=ye*Cn,Ds+=ke*Cn)),ye=_t.X-li,ke=_t.Y-Ds,Et=ye*ye+ke*ke,Et<=Vm&&(Kt[M+1]=1,M++);for(X.push({X:P[0].X,Y:P[0].Y}),M=1;M<Y-1;M++)Kt[M]||X.push({X:P[M].X,Y:P[M].Y});if(X.push({X:P[Y-1].X,Y:P[Y-1].Y}),fe&&P.pop(),Kt.length)P=X;else break}Y=X.length,X[Y-1].X===X[0].X&&X[Y-1].Y===X[0].Y&&X.pop(),X.length>2&&Os.push(X)}return u||(Os=Os[0]),typeof Os>"u"&&(Os=[]),Os},n.JS.PerimeterOfPath=function(r,c,u){if(typeof r>"u")return 0;var m=Math.sqrt,M=0,P,O,X=0,Y=0,st=0,bt=0,_t=r.length;if(_t<2)return 0;for(c&&(r[_t]=r[0],_t++);--_t;)P=r[_t],X=P.X,Y=P.Y,O=r[_t-1],st=O.X,bt=O.Y,M+=m((X-st)*(X-st)+(Y-bt)*(Y-bt));return c&&r.pop(),M/u},n.JS.PerimeterOfPaths=function(r,c,u){u||(u=1);for(var m=0,M=0;M<r.length;M++)m+=n.JS.PerimeterOfPath(r[M],c,u);return m},n.JS.ScaleDownPath=function(r,c){var u,m;for(c||(c=1),u=r.length;u--;)m=r[u],m.X=m.X/c,m.Y=m.Y/c},n.JS.ScaleDownPaths=function(r,c){var u,m,M;for(c||(c=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=M.X/c,M.Y=M.Y/c},n.JS.ScaleUpPath=function(r,c){var u,m,M=Math.round;for(c||(c=1),u=r.length;u--;)m=r[u],m.X=M(m.X*c),m.Y=M(m.Y*c)},n.JS.ScaleUpPaths=function(r,c){var u,m,M,P=Math.round;for(c||(c=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=P(M.X*c),M.Y=P(M.Y*c)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,c){var u=new n.ExPolygon;u.outer=r.Contour();var m=r.Childs(),M=m.length;u.holes=new Array(M);var P,O,X,Y,st,bt;for(X=0;X<M;X++)for(P=m[X],u.holes[X]=P.Contour(),Y=0,st=P.Childs(),bt=st.length;Y<bt;Y++)O=st[Y],n.JS.AddOuterPolyNodeToExPolygons(O,c);c.push(u)},n.JS.ExPolygonsToPaths=function(r){var c,u,m,M,P=new n.Paths;for(c=0,m=r.length;c<m;c++)for(P.push(r[c].outer),u=0,M=r[c].holes.length;u<M;u++)P.push(r[c].holes[u]);return P},n.JS.PolyTreeToExPolygons=function(r){var c=new n.ExPolygons,u,m,M,P;for(m=0,M=r.Childs(),P=M.length;m<P;m++)u=M[m],n.JS.AddOuterPolyNodeToExPolygons(u,c);return c}})()});function $c(n,t,e,i=Ze.default.PolyFillType.pftNonZero){let s=new Ze.default.Clipper;s.AddPaths(jr(t),Ze.default.PolyType.ptSubject,!0),e&&s.AddPaths(jr(e),Ze.default.PolyType.ptClip,!0);let a=new Ze.default.Paths;return s.Execute(n,a,i,i),ua(a)}function ve(n,t,e=If/bi){return n.length?(t<-2*Yc&&(n=Pf(n,-Yc,e),t+=Yc),Pf(n,t,e)):[]}function Pf(n,t,e){if(!n.length)return[];let i=new Ze.default.ClipperOffset(2,e*bi);i.AddPaths(jr(n),Ze.default.JoinType.jtRound,Ze.default.EndType.etClosedPolygon);let s=new Ze.default.Paths;return i.Execute(s,t*bi),ua(s)}function Rf(n,t){if(!n.length)return[];let e=new Ze.default.ClipperOffset(4,If);e.AddPaths(jr(n),Ze.default.JoinType.jtMiter,Ze.default.EndType.etClosedPolygon);let i=new Ze.default.Paths;return e.Execute(i,t*bi),ua(i)}function tn(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function Qr(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let a of n)for(let[l,o]of a)l<t&&(t=l),l>i&&(i=l),o<e&&(e=o),o>s&&(s=o);return{minX:t,minY:e,maxX:i,maxY:s}}function Zn(n){if(!n.length)return[];let t=new Ze.default.Clipper;t.AddPaths(jr(n),Ze.default.PolyType.ptSubject,!0);let e=new Ze.default.PolyTree;t.Execute(Ze.default.ClipType.ctUnion,e,Ze.default.PolyFillType.pftNonZero,Ze.default.PolyFillType.pftNonZero);let i=[],s=a=>{for(let l of a.Childs()){if(l.IsHole()){s(l);continue}let o=l.Childs().map(h=>h.Contour());i.push(ua([l.Contour(),...o]));for(let h of l.Childs())s(h)}};return s(e),i}function Mi([n,t],e){let i=!1;for(let s=0,a=e.length-1;s<e.length;a=s++){let[l,o]=e[s],[h,f]=e[a];o>t!=f>t&&n<(h-l)*(t-o)/(f-o)+l&&(i=!i)}return i}function nn(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(tn(e))>t)}function u0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let o=1;o<n.length;o++){let h=(n[o][0]-n[0][0])**2+(n[o][1]-n[0][1])**2;h>i&&(i=h,e=o)}let s=o=>{let h=new Uint8Array(o.length);h[0]=h[o.length-1]=1;let f=[[0,o.length-1]];for(;f.length;){let[d,g]=f.pop(),[p,x]=o[d],[_,b]=o[g],y=Math.hypot(_-p,b-x)||1e-12,v=-1,A=t;for(let E=d+1;E<g;E++){let S=Math.abs((_-p)*(x-o[E][1])-(p-o[E][0])*(b-x))/y;S>A&&(A=S,v=E)}v>0&&(h[v]=1,f.push([d,v],[v,g]))}return o.filter((d,g)=>h[g])},a=s(n.slice(0,e+1)),l=s([...n.slice(e),n[0]]);return[...a,...l.slice(1,-1)]}var Ze,bi,If,jr,ua,ln,dn,fa,Yc,Kr,hi,to=le(()=>{Ze=Wu(Cf(),1),bi=1e3,If=.01*bi,jr=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*bi),Y:Math.round(i*bi)}))),ua=n=>n.map(t=>t.map(e=>[e.X/bi,e.Y/bi]));ln=n=>$c(Ze.default.ClipType.ctUnion,n,null),dn=(n,t)=>$c(Ze.default.ClipType.ctDifference,n,t),fa=(n,t)=>$c(Ze.default.ClipType.ctIntersection,n,t);Yc=.005;Kr=n=>n.reduce((t,e)=>t+tn(e),0);hi=(n,t)=>n.map(e=>u0(e,t)).filter(e=>e.length>=3)});function Lf(n,t,e,i,s,a){var l=pa[e]||pa.mdf,o=i||{},h={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(o.maxRpm||24e3,Math.max(o.minRpm||0,l.rpm))),d=Math.min(l.maxChip,l.chip*n),g=t||2,p=Math.min(o.maxFeed||4e3,4e3),x=Math.min(f,Math.max(o.minRpm||0,12e3)),_=f*g*d>p&&f>x;_&&(f=Math.max(x,Math.round(p/(g*d)/100)*100));var b=f<=x&&f*g*d>p?Math.max(p,o.maxFeed||0):p,y=f*g,v=Math.min(b,y*d),A=h.chip<1?v*(l.keepChip?1:h.chip):y*Math.min(l.maxChip,l.chip*n*h.chip),E=a||{},S=Math.max(.05,n*l.stepdown*h.cut),I=0;if(E.compression&&l.wood&&E.depthMm>0&&n>0){var T=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,C=Math.min(E.fluteMm>0?E.fluteMm:1/0,T*n);I=Math.max(1,Math.ceil(E.depthMm/C-1e-9)),S=E.depthMm/I}E.fluteMm>0&&(S=Math.min(S,E.fluteMm));var w=E.stepMm>0?E.stepMm:S,N=n>0?w/n:0,F=Math.min(b,Math.max(150,A));if(!l.keepChip&&N>1&&A>0){var U=A*Math.max(.75,1-.125*(N-1)),G=Math.min(A,y*(l.minChip||0)*h.chip);A=Math.max(U,G)}var H=Math.min(b,Math.max(150,A)),k=Math.round(H),W=H/F;return{rpm:f,chipMm:H/y,feedMm:k,capped:A>b,maxFeedMm:b,rpmLowered:_,deepChip:W,passes:I,plungeMm:Math.round(Math.min(o.maxPlunge||1/0,p*.3,Math.max(60,k*.3))),stepMm:S,stepoverPct:Math.round(Math.min(.9,l.stepover*h.cut)*100)}}var pa,Nf=le(()=>{pa={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function eo(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Df.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":d0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function us(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function Of(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(h=>h.toolNumber).map(h=>h.toolNumber));for(let h=1;h<=e;h++)s.add(h);i&&s.add(i);let a=new Map,l=t.filter(h=>!h.toolNumber);for(let h of l){let f=h.toolId??h.id;f>e&&!s.has(f)&&(a.set(h.id,f),s.add(f))}let o=e+1;for(let h of l)if(!a.has(h.id)){for(;s.has(o);)o++;a.set(h.id,o),s.add(o)}return{mode:n,manual:a}}function Ff(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${eo(t)}`,kind:eo(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:p0(t),.../^(vbit|chamfer)$/.test(eo(t))?{angle:g0(t)}:{},...eo(t)==="threadmill"?m0(t):{}}))}function p0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function m0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),a=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:a||3*s,reachAssumed:!a,neck:Number(t.neck_diameter)||.7*s}}function g0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function Uf(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,a,l,o="",h="",f=""]=i[1].split("|"),[d,g]=f.split(",").map(Number);t.push({id:Number(s),num:a==="-"||a===""?null:Number(a),type:Number(l),current:o.includes("*"),name:h.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(g)&&g>0?g:void 0})}return t}function Bf(n={},t=[]){let e=t.find(l=>l.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=l=>{let o=parseFloat(n[l]?.value);return Number.isFinite(o)&&o>0?o:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(l=>l.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function qc(n,t,e,i={}){let s=no(t),a=hs[s],l=Vn[e]||Vn.balanced;if(!io(n)){let g=Math.round(Math.min(i.maxFeed||1/0,x0*l.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,g*.3)));return{rpm:0,feed:g,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let o=n.fluteLength>0?n.fluteLength:0,h=Lf(n.diameter,n.flutes,s,i,"average",{fluteMm:o}),f=Math.round(Math.min(h.maxFeedMm,Math.max(150,h.feedMm*l.feed))),d=Math.max(.05,h.stepMm*l.stepdown);return{rpm:h.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(60,f*.3))),stepdown:o?Math.min(d,o):d,stepover:Math.max(.05,n.diameter*Math.min(.9,a.stepover*l.stepover)),rampAngle:a.ramp}}var hs,f0,no,Vn,d0,Df,io,kf,x0,ui,so=le(()=>{Nf();hs=pa,f0={plastic:"acrylic"},no=n=>f0[n]||(hs[n]?n:"mdf"),Vn={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},d0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Df=new Set(["pen","drag knife"]),io=n=>!Df.has(n.kind??eo(n));kf=5e3,x0=1905;ui=n=>n==="aluminum"?{height:1,length:1}:{height:2,length:2}});var fs={};Xu(fs,{INCH:()=>y0,len:()=>Zc,num:()=>zf,toMm:()=>v0,unitsFrom:()=>_0});function zf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var y0,_0,Zc,v0,Jc=le(()=>{y0=25.4,_0=n=>n==="imperial"?"in":"mm";Zc=(n,t="mm",e)=>`${zf(n,t,e)} ${t}`,v0=(n,t="mm")=>t==="in"?n*25.4:n});function b0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function M0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=_o("canvas");return n.style.display="block",n}function vo(...n){let t="THREE."+n.shift();rr?rr("log",t,...n):console.log(t,...n)}function ep(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=ep(n);let t="THREE."+n.shift();if(rr)rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ie(...n){n=ep(n);let t="THREE."+n.shift();if(rr)rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function xs(...n){let t=n.join(" ");t in Vf||(Vf[t]=!0,ne(...n))}function np(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Ci(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function S0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function w0(n,t,e){return n!==t?(e-n)/(t-n):0}function mo(n,t,e){return(1-e)*n+e*t}function E0(n,t,e,i){return mo(n,t,1-Math.exp(-e*i))}function T0(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function A0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function C0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function P0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function I0(n,t){return n+Math.random()*(t-n)}function R0(n){return n*(.5-Math.random())}function L0(n){n!==void 0&&(Hf=n);let t=Hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N0(n){return n*er}function D0(n){return n*or}function O0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function F0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function U0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function B0(n,t,e,i,s){let a=Math.cos,l=Math.sin,o=a(e/2),h=l(e/2),f=a((t+i)/2),d=l((t+i)/2),g=a((t-i)/2),p=l((t-i)/2),x=a((i-t)/2),_=l((i-t)/2);switch(s){case"XYX":n.set(o*d,h*g,h*p,o*f);break;case"YZY":n.set(h*p,o*d,h*g,o*f);break;case"ZXZ":n.set(h*g,h*p,o*d,o*f);break;case"XZX":n.set(o*d,h*_,h*x,o*f);break;case"YXY":n.set(h*x,o*d,h*_,o*f);break;case"ZYZ":n.set(h*_,h*x,o*d,o*f);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function De(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function k0(){let n={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===Ne&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Ne&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,l){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return xs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return xs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xo]:{primaries:t,whitePoint:i,transfer:yo,toXYZ:Xf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Xf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}function nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function hh(n,t,e,i,s){for(let a=0,l=n.length-3;a<=l;a+=3){ps.fromArray(n,a);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),h=t.dot(ps),f=e.dot(ps),d=i.dot(ps);if(Math.max(-Math.max(h,f,d),Math.min(h,f,d))>o)return!1}return!0}function wa(n,t,e,i,s,a){js.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ho.x=a*js.x-s*js.y,ho.y=s*js.x+a*js.y):ho.copy(js),n.copy(t),n.x+=ho.x,n.y+=ho.y,n.applyMatrix4(rp)}function eg(n,t,e,i,s,a,l,o){let h;if(t.side===Tn?h=i.intersectTriangle(l,a,s,!0,o):h=i.intersectTriangle(s,a,l,t.side===Ji,o),h===null)return null;La.copy(o),La.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(La);return f<e.near||f>e.far?null:{distance:f,point:La.clone(),object:n}}function Na(n,t,e,i,s,a,l,o,h,f){n.getVertexPosition(o,Ca),n.getVertexPosition(h,Pa),n.getVertexPosition(f,Ia);let d=eg(n,t,e,i,Ca,Pa,Ia,sd);if(d){let g=new tt;di.getBarycoord(sd,Ca,Pa,Ia,g),s&&(d.uv=di.getInterpolatedAttribute(s,o,h,f,g,new jt)),a&&(d.uv1=di.getInterpolatedAttribute(a,o,h,f,g,new jt)),l&&(d.normal=di.getInterpolatedAttribute(l,o,h,f,g,new tt),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:h,c:f,normal:new tt,materialIndex:0};di.getNormal(Ca,Pa,Ia,p.normal),d.face=p,d.barycoord=g}return d}function Fa(n,t,e,i,s,a,l){let o=n.geometry.attributes.position;if(ll.fromBufferAttribute(o,s),cl.fromBufferAttribute(o,a),e.distanceSqToSegment(ll,cl,xh,od)>i)return;xh.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(xh);if(!(f<t.near||f>t.far))return{distance:f,point:od.clone().applyMatrix4(n.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:n}}function ig(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,a=op(n,0,s,e,!0),l=[];if(!a||a.next===a.prev)return l;let o,h,f;if(i&&(a=lg(n,t,a,e)),n.length>80*e){o=n[0],h=n[1];let d=o,g=h;for(let p=e;p<s;p+=e){let x=n[p],_=n[p+1];x<o&&(o=x),_<h&&(h=_),x>d&&(d=x),_>g&&(g=_)}f=Math.max(d-o,g-h),f=f!==0?32767/f:0}return Io(a,l,e,o,h,f,0),l}function op(n,t,e,i,s){let a;if(s===_g(n,t,e,i)>0)for(let l=t;l<e;l+=i)a=cd(l/i|0,n[l],n[l+1],a);else for(let l=e-i;l>=t;l-=i)a=cd(l/i|0,n[l],n[l+1],a);return a&&dr(a,a.next)&&(Lo(a),a=a.next),a}function Ms(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(dr(e,e.next)||Je(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,a,l){if(!n)return;!l&&a&&dg(n,i,s,a);let o=n;for(;n.prev!==n.next;){let h=n.prev,f=n.next;if(a?rg(n,i,s,a):sg(n)){t.push(h.i,n.i,f.i),Lo(n),n=f.next,o=f.next;continue}if(n=f,n===o){l?l===1?(n=og(Ms(n),t),Io(n,t,e,i,s,a,2)):l===2&&ag(n,t,e,i,s,a):Io(Ms(n),t,e,i,s,a,1);break}}}function sg(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,a=e.x,l=i.x,o=t.y,h=e.y,f=i.y,d=Math.min(s,a,l),g=Math.min(o,h,f),p=Math.max(s,a,l),x=Math.max(o,h,f),_=i.next;for(;_!==t;){if(_.x>=d&&_.x<=p&&_.y>=g&&_.y<=x&&po(s,o,a,h,l,f,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function rg(n,t,e,i){let s=n.prev,a=n,l=n.next;if(Je(s,a,l)>=0)return!1;let o=s.x,h=a.x,f=l.x,d=s.y,g=a.y,p=l.y,x=Math.min(o,h,f),_=Math.min(d,g,p),b=Math.max(o,h,f),y=Math.max(d,g,p),v=Th(x,_,t,e,i),A=Th(b,y,t,e,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=v&&S&&S.z<=A;){if(E.x>=x&&E.x<=b&&E.y>=_&&E.y<=y&&E!==s&&E!==l&&po(o,d,h,g,f,p,E.x,E.y)&&Je(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=x&&S.x<=b&&S.y>=_&&S.y<=y&&S!==s&&S!==l&&po(o,d,h,g,f,p,S.x,S.y)&&Je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=v;){if(E.x>=x&&E.x<=b&&E.y>=_&&E.y<=y&&E!==s&&E!==l&&po(o,d,h,g,f,p,E.x,E.y)&&Je(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=A;){if(S.x>=x&&S.x<=b&&S.y>=_&&S.y<=y&&S!==s&&S!==l&&po(o,d,h,g,f,p,S.x,S.y)&&Je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function og(n,t){let e=n;do{let i=e.prev,s=e.next.next;!dr(i,s)&&lp(i,e,e.next,s)&&Ro(i,s)&&Ro(s,i)&&(t.push(i.i,e.i,s.i),Lo(e),Lo(e.next),e=n=s),e=e.next}while(e!==n);return Ms(e)}function ag(n,t,e,i,s,a){let l=n;do{let o=l.next.next;for(;o!==l.prev;){if(l.i!==o.i&&gg(l,o)){let h=cp(l,o);l=Ms(l,l.next),h=Ms(h,h.next),Io(l,t,e,i,s,a,0),Io(h,t,e,i,s,a,0);return}o=o.next}l=l.next}while(l!==n)}function lg(n,t,e,i){let s=[];for(let a=0,l=t.length;a<l;a++){let o=t[a]*i,h=a<l-1?t[a+1]*i:n.length,f=op(n,o,h,i,!1);f===f.next&&(f.steiner=!0),s.push(mg(f))}s.sort(cg);for(let a=0;a<s.length;a++)e=hg(s[a],e);return e}function cg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function hg(n,t){let e=ug(n,t);if(!e)return t;let i=cp(e,n);return Ms(i,i.next),Ms(e,e.next)}function ug(n,t){let e=t,i=n.x,s=n.y,a=-1/0,l;if(dr(n,e))return e;do{if(dr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>a&&(a=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let o=l,h=l.x,f=l.y,d=1/0;e=l;do{if(i>=e.x&&e.x>=h&&i!==e.x&&ap(s<f?i:a,s,h,f,s<f?a:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);Ro(e,n)&&(g<d||g===d&&(e.x>l.x||e.x===l.x&&fg(l,e)))&&(l=e,d=g)}e=e.next}while(e!==o);return l}function fg(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function dg(n,t,e,i){let s=n;do s.z===0&&(s.z=Th(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(n){let t,e=1;do{let i=n,s;n=null;let a=null;for(t=0;i;){t++;let l=i,o=0;for(let f=0;f<e&&(o++,l=l.nextZ,!!l);f++);let h=e;for(;o>0||h>0&&l;)o!==0&&(h===0||!l||i.z<=l.z)?(s=i,i=i.nextZ,o--):(s=l,l=l.nextZ,h--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=l}a.nextZ=null,e*=2}while(t>1);return n}function Th(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ap(n,t,e,i,s,a,l,o){return(s-l)*(t-o)>=(n-l)*(a-o)&&(n-l)*(i-o)>=(e-l)*(t-o)&&(e-l)*(a-o)>=(s-l)*(i-o)}function po(n,t,e,i,s,a,l,o){return!(n===l&&t===o)&&ap(n,t,e,i,s,a,l,o)}function gg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!xg(n,t)&&(Ro(n,t)&&Ro(t,n)&&yg(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||dr(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function dr(n,t){return n.x===t.x&&n.y===t.y}function lp(n,t,e,i){let s=Va(Je(n,t,e)),a=Va(Je(n,t,i)),l=Va(Je(e,i,n)),o=Va(Je(e,i,t));return!!(s!==a&&l!==o||s===0&&za(n,e,t)||a===0&&za(n,i,t)||l===0&&za(e,n,i)||o===0&&za(e,t,i))}function za(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Va(n){return n>0?1:n<0?-1:0}function xg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ro(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function yg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cp(n,t){let e=Ah(n.i,n.x,n.y),i=Ah(t.i,t.x,t.y),s=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function cd(n,t,e,i){let s=Ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _g(n,t,e,i){let s=0;for(let a=t,l=e-i;a<e;a+=i)s+=(n[l]-n[a])*(n[a+1]+n[l+1]),l=a;return s}function hd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ud(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Ts(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fd(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let a=[];for(let l=0,o=s.length;l<o;l++)a[l]=s[l].clone();t[e][i]=a}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Ts(n[e]);for(let s in i)t[s]=i[s]}return t}function fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ru(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function Ks(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _h(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function up(n,t,e,i,s){let a=1-n;return a*a*a*t+3*a*a*n*e+3*a*n*n*i+n*n*n*s}function Sg(n,t,e,i,s){let a=1-n;return 3*a*a*(e-t)+6*a*n*(i-e)+3*n*n*(s-i)}function wg(n,t,e,i,s){let a=(n-t)/(s-t);for(let l=0;l<8;l++){let o=up(a,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let h=Sg(a,t,e,i,s);if(Math.abs(h)<1e-10)break;a=Math.max(0,Math.min(1,a-o/h))}return a}function dd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function _d(n,t){return n.distance-t.distance}function Rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let l=0,o=a.length;l<o;l++)Rh(a[l],t,e,!0)}}function lu(n,t,e,i){let s=Ng(i);switch(e){case Kh:return n*t;case tu:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case ts:return n*t*2/s.components*s.byteLength;case Dl:return n*t*2/s.components*s.byteLength;case Qh:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Ol:return n*t*4/s.components*s.byteLength;case $o:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Vl:case Gl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hl:case jo:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ko:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(n){switch(n){case In:case qh:return{byteLength:1,components:1};case _r:case Zh:case ai:return{byteLength:2,components:1};case Rl:case Ll:return{byteLength:2,components:4};case ri:case Il:case oi:return{byteLength:4,components:1};case Jh:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var qi,Zi,bd,Nh,Md,Xo,Sd,xr,Ji,Tn,vn,xi,yr,Dh,Oh,Fh,wd,Ss,Ed,Td,Ad,Cd,Pd,Id,Rd,Ld,Uh,Bh,Nd,Dd,Od,Fd,Ud,Bd,kd,zd,Vd,$a,qa,Za,ir,Ja,ja,Ka,Qa,kh,Hd,Gd,si,zh,Vh,Hh,Gh,Xh,Wh,Yh,$h,ji,ws,Al,Cl,Wo,tl,pi,el,hn,Xd,Yo,pn,Pl,Ki,In,qh,Zh,_r,Il,ri,oi,ai,Rl,Ll,vr,Jh,jh,Kh,Qh,Xn,mi,Qi,tu,Nl,ts,Dl,Ol,$o,qo,Zo,Jo,Fl,Ul,Bl,kl,zl,Vl,Hl,Gl,Xl,jo,Wl,Yl,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,Ko,uc,go,nl,Wa,Mh,Sh,wh,Eh,Wd,fc,Yd,Ri,Sn,xo,yo,Ne,Ya,$d,qd,Zd,Jd,dc,jd,Kd,pc,Qd,eu,Es,nu,ti,sr,Vf,rr,ip,ei,xn,Hf,er,or,su,jt,On,tt,jc,Gf,de,Kc,Xf,Wf,we,Bs,il,z0,ar,V0,th,wn,Ye,sl,Pn,bo,rl,Oe,ks,Jn,H0,G0,Oi,ma,Ln,Yf,$f,Ii,lr,X0,qf,zs,Si,ga,ro,W0,Y0,Zf,Jf,jf,Kf,$0,Vs,eh,sn,Gn,q0,cr,sp,Fi,xa,oe,yn,Mo,jn,wi,ih,Ei,Hs,Gs,Qf,sh,rh,oh,ah,lh,ch,di,zi,Ti,Kn,ya,Xs,Ws,Ys,Ui,Bi,ds,oo,_a,va,ps,en,ba,Z0,ze,So,wo,Ve,J0,ao,uh,ys,j0,Hn,fh,$s,Nn,lo,cn,Ge,ol,Mn,Eo,dh,K0,Q0,Dn,tg,gi,hr,qs,co,Zs,Js,js,ho,rp,Ma,uo,Sa,td,ph,ed,To,Ai,mh,Ea,Ta,Vi,Fn,nd,ms,Aa,id,Ca,Pa,Ia,gh,Ra,sd,La,Ae,al,gs,ng,Da,ur,ni,ll,cl,rd,fo,Oa,xh,od,_s,ad,ld,vs,Ao,Co,Hi,hl,Po,Gi,ii,bs,Ua,Ba,yh,ka,fr,Ch,No,Do,Oo,Xi,hp,bg,Mg,Un,ul,En,fl,dl,Fo,Wi,pl,ml,gl,xl,Bn,Yi,yl,_l,vl,Uo,$i,bl,Ml,fp,Sl,Bo,ko,vh,pd,md,wl,Ha,Ga,fi,zo,ki,gd,xd,_n,pr,Ph,mr,Qs,tr,El,Tl,ou,Eg,au,Tg,Ag,Cg,Pg,Ig,Rg,Lg,Ih,He,kS,yd,Vo,gr,Lh,vd,Xa,bh,Ho,Go,cu=le(()=>{qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bd=0,Nh=1,Md=2,Xo=1,Sd=2,xr=3,Ji=0,Tn=1,vn=2,xi=0,yr=1,Dh=2,Oh=3,Fh=4,wd=5,Ss=100,Ed=101,Td=102,Ad=103,Cd=104,Pd=200,Id=201,Rd=202,Ld=203,Uh=204,Bh=205,Nd=206,Dd=207,Od=208,Fd=209,Ud=210,Bd=211,kd=212,zd=213,Vd=214,$a=0,qa=1,Za=2,ir=3,Ja=4,ja=5,Ka=6,Qa=7,kh=0,Hd=1,Gd=2,si=0,zh=1,Vh=2,Hh=3,Gh=4,Xh=5,Wh=6,Yh=7,$h=300,ji=301,ws=302,Al=303,Cl=304,Wo=306,tl=1e3,pi=1001,el=1002,hn=1003,Xd=1004,Yo=1005,pn=1006,Pl=1007,Ki=1008,In=1009,qh=1010,Zh=1011,_r=1012,Il=1013,ri=1014,oi=1015,ai=1016,Rl=1017,Ll=1018,vr=1020,Jh=35902,jh=35899,Kh=1021,Qh=1022,Xn=1023,mi=1026,Qi=1027,tu=1028,Nl=1029,ts=1030,Dl=1031,Ol=1033,$o=33776,qo=33777,Zo=33778,Jo=33779,Fl=35840,Ul=35841,Bl=35842,kl=35843,zl=36196,Vl=37492,Hl=37496,Gl=37488,Xl=37489,jo=37490,Wl=37491,Yl=37808,$l=37809,ql=37810,Zl=37811,Jl=37812,jl=37813,Kl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Ko=36285,uc=36286,go=2300,nl=2301,Wa=2302,Mh=2303,Sh=2400,wh=2401,Eh=2402,Wd=3200,fc=0,Yd=1,Ri="",Sn="srgb",xo="srgb-linear",yo="linear",Ne="srgb",Ya=7680,$d=519,qd=512,Zd=513,Jd=514,dc=515,jd=516,Kd=517,pc=518,Qd=519,eu=35044,Es=35048,nu="300 es",ti=2e3,sr=2001;Vf={},rr=null;ip={[$a]:qa,[Za]:Ka,[Ja]:Qa,[ir]:ja,[qa]:$a,[Ka]:Za,[Qa]:Ja,[ja]:ir},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,l=s.length;a<l;a++)s[a].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,er=Math.PI/180,or=180/Math.PI;su={DEG2RAD:er,RAD2DEG:or,generateUUID:Ci,clamp:be,euclideanModulo:iu,mapLinear:S0,inverseLerp:w0,lerp:mo,damp:E0,pingpong:T0,smoothstep:A0,smootherstep:C0,randInt:P0,randFloat:I0,randFloatSpread:R0,seededRandom:L0,degToRad:N0,radToDeg:D0,isPowerOfTwo:O0,ceilPowerOfTwo:F0,floorPowerOfTwo:U0,setQuaternionFromProperEuler:B0,normalize:De,denormalize:Qn},jt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*i-l*s+t.x,this.y=a*s+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,l,o){let h=i[s+0],f=i[s+1],d=i[s+2],g=i[s+3],p=a[l+0],x=a[l+1],_=a[l+2],b=a[l+3];if(g!==b||h!==p||f!==x||d!==_){let y=h*p+f*x+d*_+g*b;y<0&&(p=-p,x=-x,_=-_,b=-b,y=-y);let v=1-o;if(y<.9995){let A=Math.acos(y),E=Math.sin(A);v=Math.sin(v*A)/E,o=Math.sin(o*A)/E,h=h*v+p*o,f=f*v+x*o,d=d*v+_*o,g=g*v+b*o}else{h=h*v+p*o,f=f*v+x*o,d=d*v+_*o,g=g*v+b*o;let A=1/Math.sqrt(h*h+f*f+d*d+g*g);h*=A,f*=A,d*=A,g*=A}}t[e]=h,t[e+1]=f,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,a,l){let o=i[s],h=i[s+1],f=i[s+2],d=i[s+3],g=a[l],p=a[l+1],x=a[l+2],_=a[l+3];return t[e]=o*_+d*g+h*x-f*p,t[e+1]=h*_+d*p+f*g-o*x,t[e+2]=f*_+d*x+o*p-h*g,t[e+3]=d*_-o*g-h*p-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,a=t._z,l=t._order,o=Math.cos,h=Math.sin,f=o(i/2),d=o(s/2),g=o(a/2),p=h(i/2),x=h(s/2),_=h(a/2);switch(l){case"XYZ":this._x=p*d*g+f*x*_,this._y=f*x*g-p*d*_,this._z=f*d*_+p*x*g,this._w=f*d*g-p*x*_;break;case"YXZ":this._x=p*d*g+f*x*_,this._y=f*x*g-p*d*_,this._z=f*d*_-p*x*g,this._w=f*d*g+p*x*_;break;case"ZXY":this._x=p*d*g-f*x*_,this._y=f*x*g+p*d*_,this._z=f*d*_+p*x*g,this._w=f*d*g-p*x*_;break;case"ZYX":this._x=p*d*g-f*x*_,this._y=f*x*g+p*d*_,this._z=f*d*_-p*x*g,this._w=f*d*g+p*x*_;break;case"YZX":this._x=p*d*g+f*x*_,this._y=f*x*g+p*d*_,this._z=f*d*_-p*x*g,this._w=f*d*g-p*x*_;break;case"XZY":this._x=p*d*g-f*x*_,this._y=f*x*g-p*d*_,this._z=f*d*_+p*x*g,this._w=f*d*g+p*x*_;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],a=e[8],l=e[1],o=e[5],h=e[9],f=e[2],d=e[6],g=e[10],p=i+o+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-h)*x,this._y=(a-f)*x,this._z=(l-s)*x}else if(i>o&&i>g){let x=2*Math.sqrt(1+i-o-g);this._w=(d-h)/x,this._x=.25*x,this._y=(s+l)/x,this._z=(a+f)/x}else if(o>g){let x=2*Math.sqrt(1+o-i-g);this._w=(a-f)/x,this._x=(s+l)/x,this._y=.25*x,this._z=(h+d)/x}else{let x=2*Math.sqrt(1+g-i-o);this._w=(l-s)/x,this._x=(a+f)/x,this._y=(h+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,a=t._z,l=t._w,o=e._x,h=e._y,f=e._z,d=e._w;return this._x=i*d+l*o+s*f-a*h,this._y=s*d+l*h+a*o-i*f,this._z=a*d+l*f+i*h-s*o,this._w=l*d-i*o-s*h-a*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,a=t._z,l=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,l=-l,o=-o);let h=1-e;if(o<.9995){let f=Math.acos(o),d=Math.sin(f);h=Math.sin(h*f)/d,e=Math.sin(e*f)/d,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+a*e,this._w=this._w*h+l*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+a*e,this._w=this._w*h+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,a=t.elements,l=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*l,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*l,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,a=t.x,l=t.y,o=t.z,h=t.w,f=2*(l*s-o*i),d=2*(o*e-a*s),g=2*(a*i-l*e);return this.x=e+h*f+l*g-o*d,this.y=i+h*d+o*f-a*g,this.z=s+h*g+a*d-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,a=t.z,l=e.x,o=e.y,h=e.z;return this.x=s*h-a*o,this.y=a*l-i*h,this.z=i*o-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jc.copy(this).projectOnVector(t),this.sub(jc)}reflect(t){return this.sub(jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new tt,Gf=new On,de=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,a,l,o,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,l,o,h,f)}set(t,e,i,s,a,l,o,h,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=h,d[6]=i,d[7]=l,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,a=this.elements,l=i[0],o=i[3],h=i[6],f=i[1],d=i[4],g=i[7],p=i[2],x=i[5],_=i[8],b=s[0],y=s[3],v=s[6],A=s[1],E=s[4],S=s[7],I=s[2],T=s[5],C=s[8];return a[0]=l*b+o*A+h*I,a[3]=l*y+o*E+h*T,a[6]=l*v+o*S+h*C,a[1]=f*b+d*A+g*I,a[4]=f*y+d*E+g*T,a[7]=f*v+d*S+g*C,a[2]=p*b+x*A+_*I,a[5]=p*y+x*E+_*T,a[8]=p*v+x*S+_*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],l=t[4],o=t[5],h=t[6],f=t[7],d=t[8];return e*l*d-e*o*f-i*a*d+i*o*h+s*a*f-s*l*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],l=t[4],o=t[5],h=t[6],f=t[7],d=t[8],g=d*l-o*f,p=o*h-d*a,x=f*a-l*h,_=e*g+i*p+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=g*b,t[1]=(s*f-d*i)*b,t[2]=(o*i-s*l)*b,t[3]=p*b,t[4]=(d*e-s*h)*b,t[5]=(s*a-o*e)*b,t[6]=x*b,t[7]=(i*h-f*e)*b,t[8]=(l*e-i*a)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,l,o){let h=Math.cos(a),f=Math.sin(a);return this.set(i*h,i*f,-i*(h*l+f*o)+l+t,-s*f,s*h,-s*(-f*l+h*o)+o+e,0,0,1),this}scale(t,e){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new de,Xf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we=k0();il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=_o("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let l=0;l<a.length;l++)a[l]=Pi(a[l]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},z0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let l=0,o=s.length;l<o;l++)s[l].isDataTexture?a.push(Qc(s[l].image)):a.push(Qc(s[l]))}else a=Qc(s);i.url=a}return e||(t.images[this.uuid]=i),i}};V0=0,th=new tt,wn=class n extends ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,a=pn,l=Ki,o=Xn,h=In,f=n.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ci(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=l,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=h,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tl:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tl:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=$h;wn.DEFAULT_ANISOTROPY=1;Ye=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*s+l[12]*a,this.y=l[1]*e+l[5]*i+l[9]*s+l[13]*a,this.z=l[2]*e+l[6]*i+l[10]*s+l[14]*a,this.w=l[3]*e+l[7]*i+l[11]*s+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a,h=t.elements,f=h[0],d=h[4],g=h[8],p=h[1],x=h[5],_=h[9],b=h[2],y=h[6],v=h[10];if(Math.abs(d-p)<.01&&Math.abs(g-b)<.01&&Math.abs(_-y)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+b)<.1&&Math.abs(_+y)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(f+1)/2,S=(x+1)/2,I=(v+1)/2,T=(d+p)/4,C=(g+b)/4,w=(_+y)/4;return E>S&&E>I?E<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(E),s=T/i,a=C/i):S>I?S<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),i=T/s,a=w/s):I<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(I),i=C/a,s=w/a),this.set(i,s,a,e),this}let A=Math.sqrt((y-_)*(y-_)+(g-b)*(g-b)+(p-d)*(p-d));return Math.abs(A)<.001&&(A=1),this.x=(y-_)/A,this.y=(g-b)/A,this.z=(p-d)/A,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},a=new wn(s),l=i.count;for(let o=0;o<l;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bo=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},rl=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Oe=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,a,l,o,h,f,d,g,p,x,_,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,l,o,h,f,d,g,p,x,_,b,y)}set(t,e,i,s,a,l,o,h,f,d,g,p,x,_,b,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=a,v[5]=l,v[9]=o,v[13]=h,v[2]=f,v[6]=d,v[10]=g,v[14]=p,v[3]=x,v[7]=_,v[11]=b,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),a=1/ks.setFromMatrixColumn(t,1).length(),l=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,a=t.z,l=Math.cos(i),o=Math.sin(i),h=Math.cos(s),f=Math.sin(s),d=Math.cos(a),g=Math.sin(a);if(t.order==="XYZ"){let p=l*d,x=l*g,_=o*d,b=o*g;e[0]=h*d,e[4]=-h*g,e[8]=f,e[1]=x+_*f,e[5]=p-b*f,e[9]=-o*h,e[2]=b-p*f,e[6]=_+x*f,e[10]=l*h}else if(t.order==="YXZ"){let p=h*d,x=h*g,_=f*d,b=f*g;e[0]=p+b*o,e[4]=_*o-x,e[8]=l*f,e[1]=l*g,e[5]=l*d,e[9]=-o,e[2]=x*o-_,e[6]=b+p*o,e[10]=l*h}else if(t.order==="ZXY"){let p=h*d,x=h*g,_=f*d,b=f*g;e[0]=p-b*o,e[4]=-l*g,e[8]=_+x*o,e[1]=x+_*o,e[5]=l*d,e[9]=b-p*o,e[2]=-l*f,e[6]=o,e[10]=l*h}else if(t.order==="ZYX"){let p=l*d,x=l*g,_=o*d,b=o*g;e[0]=h*d,e[4]=_*f-x,e[8]=p*f+b,e[1]=h*g,e[5]=b*f+p,e[9]=x*f-_,e[2]=-f,e[6]=o*h,e[10]=l*h}else if(t.order==="YZX"){let p=l*h,x=l*f,_=o*h,b=o*f;e[0]=h*d,e[4]=b-p*g,e[8]=_*g+x,e[1]=g,e[5]=l*d,e[9]=-o*d,e[2]=-f*d,e[6]=x*g+_,e[10]=p-b*g}else if(t.order==="XZY"){let p=l*h,x=l*f,_=o*h,b=o*f;e[0]=h*d,e[4]=-g,e[8]=f*d,e[1]=p*g+b,e[5]=l*d,e[9]=x*g-_,e[2]=_*g-x,e[6]=o*d,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H0,t,G0)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Oi.crossVectors(i,Ln),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Oi.crossVectors(i,Ln)),Oi.normalize(),ma.crossVectors(Ln,Oi),s[0]=Oi.x,s[4]=ma.x,s[8]=Ln.x,s[1]=Oi.y,s[5]=ma.y,s[9]=Ln.y,s[2]=Oi.z,s[6]=ma.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,a=this.elements,l=i[0],o=i[4],h=i[8],f=i[12],d=i[1],g=i[5],p=i[9],x=i[13],_=i[2],b=i[6],y=i[10],v=i[14],A=i[3],E=i[7],S=i[11],I=i[15],T=s[0],C=s[4],w=s[8],N=s[12],F=s[1],U=s[5],G=s[9],H=s[13],k=s[2],W=s[6],J=s[10],B=s[14],K=s[3],j=s[7],rt=s[11],Z=s[15];return a[0]=l*T+o*F+h*k+f*K,a[4]=l*C+o*U+h*W+f*j,a[8]=l*w+o*G+h*J+f*rt,a[12]=l*N+o*H+h*B+f*Z,a[1]=d*T+g*F+p*k+x*K,a[5]=d*C+g*U+p*W+x*j,a[9]=d*w+g*G+p*J+x*rt,a[13]=d*N+g*H+p*B+x*Z,a[2]=_*T+b*F+y*k+v*K,a[6]=_*C+b*U+y*W+v*j,a[10]=_*w+b*G+y*J+v*rt,a[14]=_*N+b*H+y*B+v*Z,a[3]=A*T+E*F+S*k+I*K,a[7]=A*C+E*U+S*W+I*j,a[11]=A*w+E*G+S*J+I*rt,a[15]=A*N+E*H+S*B+I*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],l=t[1],o=t[5],h=t[9],f=t[13],d=t[2],g=t[6],p=t[10],x=t[14],_=t[3],b=t[7],y=t[11],v=t[15],A=h*x-f*p,E=o*x-f*g,S=o*p-h*g,I=l*x-f*d,T=l*p-h*d,C=l*g-o*d;return e*(b*A-y*E+v*S)-i*(_*A-y*I+v*T)+s*(_*E-b*I+v*C)-a*(_*S-b*T+y*C)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],a=t[1],l=t[5],o=t[9],h=t[2],f=t[6],d=t[10];return e*(l*d-o*f)-i*(a*d-o*h)+s*(a*f-l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],l=t[4],o=t[5],h=t[6],f=t[7],d=t[8],g=t[9],p=t[10],x=t[11],_=t[12],b=t[13],y=t[14],v=t[15],A=e*o-i*l,E=e*h-s*l,S=e*f-a*l,I=i*h-s*o,T=i*f-a*o,C=s*f-a*h,w=d*b-g*_,N=d*y-p*_,F=d*v-x*_,U=g*y-p*b,G=g*v-x*b,H=p*v-x*y,k=A*H-E*G+S*U+I*F-T*N+C*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*H-h*G+f*U)*W,t[1]=(s*G-i*H-a*U)*W,t[2]=(b*C-y*T+v*I)*W,t[3]=(p*T-g*C-x*I)*W,t[4]=(h*F-l*H-f*N)*W,t[5]=(e*H-s*F+a*N)*W,t[6]=(y*S-_*C-v*E)*W,t[7]=(d*C-p*S+x*E)*W,t[8]=(l*G-o*F+f*w)*W,t[9]=(i*F-e*G-a*w)*W,t[10]=(_*T-b*S+v*A)*W,t[11]=(g*S-d*T-x*A)*W,t[12]=(o*N-l*U-h*w)*W,t[13]=(e*U-i*N+s*w)*W,t[14]=(b*E-_*I-y*A)*W,t[15]=(d*I-g*E+p*A)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),a=1-i,l=t.x,o=t.y,h=t.z,f=a*l,d=a*o;return this.set(f*l+i,f*o-s*h,f*h+s*o,0,f*o+s*h,d*o+i,d*h-s*l,0,f*h-s*o,d*h+s*l,a*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,l){return this.set(1,i,a,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,a=e._x,l=e._y,o=e._z,h=e._w,f=a+a,d=l+l,g=o+o,p=a*f,x=a*d,_=a*g,b=l*d,y=l*g,v=o*g,A=h*f,E=h*d,S=h*g,I=i.x,T=i.y,C=i.z;return s[0]=(1-(b+v))*I,s[1]=(x+S)*I,s[2]=(_-E)*I,s[3]=0,s[4]=(x-S)*T,s[5]=(1-(p+v))*T,s[6]=(y+A)*T,s[7]=0,s[8]=(_+E)*C,s[9]=(y-A)*C,s[10]=(1-(p+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let l=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),h=ks.set(s[8],s[9],s[10]).length();a<0&&(l=-l),Jn.copy(this);let f=1/l,d=1/o,g=1/h;return Jn.elements[0]*=f,Jn.elements[1]*=f,Jn.elements[2]*=f,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=g,Jn.elements[9]*=g,Jn.elements[10]*=g,e.setFromRotationMatrix(Jn),i.x=l,i.y=o,i.z=h,this}makePerspective(t,e,i,s,a,l,o=ti,h=!1){let f=this.elements,d=2*a/(e-t),g=2*a/(i-s),p=(e+t)/(e-t),x=(i+s)/(i-s),_,b;if(h)_=a/(l-a),b=l*a/(l-a);else if(o===ti)_=-(l+a)/(l-a),b=-2*l*a/(l-a);else if(o===sr)_=-l/(l-a),b=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=_,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,a,l,o=ti,h=!1){let f=this.elements,d=2/(e-t),g=2/(i-s),p=-(e+t)/(e-t),x=-(i+s)/(i-s),_,b;if(h)_=1/(l-a),b=l/(l-a);else if(o===ti)_=-2/(l-a),b=-(l+a)/(l-a);else if(o===sr)_=-1/(l-a),b=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=_,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new tt,Jn=new Oe,H0=new tt(0,0,0),G0=new tt(1,1,1),Oi=new tt,ma=new tt,Ln=new tt,Yf=new Oe,$f=new On,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,a=s[0],l=s[4],o=s[8],h=s[1],f=s[5],d=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-be(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,x),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X0=0,qf=new tt,zs=new On,Si=new Oe,ga=new tt,ro=new tt,W0=new tt,Y0=new On,Zf=new tt(1,0,0),Jf=new tt(0,1,0),jf=new tt(0,0,1),Kf={type:"added"},$0={type:"removed"},Vs={type:"childadded",child:null},eh={type:"childremoved",child:null},sn=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new Ii,i=new On,s=new tt(1,1,1);function a(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new de}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Zf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ga.copy(t):ga.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ro,ga,this.up):Si.lookAt(ga,ro,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Si),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($0),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*s,a[13]+=i-a[1]*e-a[5]*i-a[9]*s,a[14]+=s-a[2]*e-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let a=this.children;for(let l=0,o=a.length;l<o;l++)a[l].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let f=0,d=h.length;f<d;f++){let g=h[f];a(t.shapes,g)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,f=this.material.length;h<f;h++)o.push(a(t.materials,this.material[h]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(a(t.animations,h))}}if(e){let o=l(t.geometries),h=l(t.materials),f=l(t.textures),d=l(t.images),g=l(t.shapes),p=l(t.skeletons),x=l(t.animations),_=l(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function l(o){let h=[];for(let f in o){let d=o[f];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new tt(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,l=null,o=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let b of t.hand.values()){let y=e.getJointPose(b,i),v=this._getHandJoint(f,b);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let d=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],p=d.position.distanceTo(g.position),x=.02,_=.005;f.inputState.pinching&&p>x+_?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=x-_&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=a!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},xa={h:0,s:0,l:0};oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=iu(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,l=2*i-a;this.r=nh(l,a,t+1/3),this.g=nh(l,a,t),this.b=nh(l,a,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(a){a!==void 0&&parseFloat(a)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=s[1],o=s[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=sp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return we.workingToColorSpace(yn.copy(this),t),Math.round(be(yn.r*255,0,255))*65536+Math.round(be(yn.g*255,0,255))*256+Math.round(be(yn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,a=yn.b,l=Math.max(i,s,a),o=Math.min(i,s,a),h,f,d=(o+l)/2;if(o===l)h=0,f=0;else{let g=l-o;switch(f=d<=.5?g/(l+o):g/(2-l-o),l){case i:h=(s-a)/g+(s<a?6:0);break;case s:h=(a-i)/g+2;break;case a:h=(i-s)/g+4;break}h/=6}return t.h=h,t.s=f,t.l=d,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Sn){we.workingToColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(xa);let i=mo(Fi.h,xa.h,e),s=mo(Fi.s,xa.s,e),a=mo(Fi.l,xa.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new oe;oe.NAMES=sp;Mo=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new tt,wi=new tt,ih=new tt,Ei=new tt,Hs=new tt,Gs=new tt,Qf=new tt,sh=new tt,rh=new tt,oh=new tt,ah=new Ye,lh=new Ye,ch=new Ye,di=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){jn.subVectors(s,e),wi.subVectors(i,e),ih.subVectors(t,e);let l=jn.dot(jn),o=jn.dot(wi),h=jn.dot(ih),f=wi.dot(wi),d=wi.dot(ih),g=l*f-o*o;if(g===0)return a.set(0,0,0),null;let p=1/g,x=(f*h-o*d)*p,_=(l*d-o*h)*p;return a.set(1-x-_,_,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,a,l,o,h){return this.getBarycoord(t,e,i,s,Ei)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Ei.x),h.addScaledVector(l,Ei.y),h.addScaledVector(o,Ei.z),h)}static getInterpolatedAttribute(t,e,i,s,a,l){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(ah,a.x),l.addScaledVector(lh,a.y),l.addScaledVector(ch,a.z),l}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),wi.subVectors(t,e),jn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),jn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,a=this.c,l,o;Hs.subVectors(s,i),Gs.subVectors(a,i),sh.subVectors(t,i);let h=Hs.dot(sh),f=Gs.dot(sh);if(h<=0&&f<=0)return e.copy(i);rh.subVectors(t,s);let d=Hs.dot(rh),g=Gs.dot(rh);if(d>=0&&g<=d)return e.copy(s);let p=h*g-d*f;if(p<=0&&h>=0&&d<=0)return l=h/(h-d),e.copy(i).addScaledVector(Hs,l);oh.subVectors(t,a);let x=Hs.dot(oh),_=Gs.dot(oh);if(_>=0&&x<=_)return e.copy(a);let b=x*f-h*_;if(b<=0&&f>=0&&_<=0)return o=f/(f-_),e.copy(i).addScaledVector(Gs,o);let y=d*_-x*g;if(y<=0&&g-d>=0&&x-_>=0)return Qf.subVectors(a,s),o=(g-d)/(g-d+(x-_)),e.copy(s).addScaledVector(Qf,o);let v=1/(y+b+p);return l=b*v,o=p*v,e.copy(i).addScaledVector(Hs,l).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,o=a.count;l<o;l++)t.isMesh===!0?t.getVertexPosition(l,Kn):Kn.fromBufferAttribute(a,l),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ya.copy(i.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let a=0,l=s.length;a<l;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),_a.subVectors(this.max,oo),Xs.subVectors(t.a,oo),Ws.subVectors(t.b,oo),Ys.subVectors(t.c,oo),Ui.subVectors(Ws,Xs),Bi.subVectors(Ys,Ws),ds.subVectors(Xs,Ys);let e=[0,-Ui.z,Ui.y,0,-Bi.z,Bi.y,0,-ds.z,ds.y,Ui.z,0,-Ui.x,Bi.z,0,-Bi.x,ds.z,0,-ds.x,-Ui.y,Ui.x,0,-Bi.y,Bi.x,0,-ds.y,ds.x,0];return!hh(e,Xs,Ws,Ys,_a)||(e=[1,0,0,0,1,0,0,0,1],!hh(e,Xs,Ws,Ys,_a))?!1:(va.crossVectors(Ui,Bi),e=[va.x,va.y,va.z],hh(e,Xs,Ws,Ys,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Kn=new tt,ya=new zi,Xs=new tt,Ws=new tt,Ys=new tt,Ui=new tt,Bi=new tt,ds=new tt,oo=new tt,_a=new tt,va=new tt,ps=new tt;en=new tt,ba=new jt,Z0=0,ze=class extends ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),a=De(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},So=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}},wo=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ve=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},J0=new zi,ao=new tt,uh=new tt,ys=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):J0.setFromPoints(t).getCenter(i);let s=0;for(let a=0,l=t.length;a<l;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(uh)),this.expandByPoint(ao.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},j0=0,Hn=new Oe,fh=new sn,$s=new tt,Nn=new zi,lo=new zi,cn=new tt,Ge=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b0(t)?wo:So)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new de().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let l=t[s];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let a=e[i];Nn.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){let o=e[a];lo.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Nn.min,lo.min),Nn.expandByPoint(cn),cn.addVectors(Nn.max,lo.max),Nn.expandByPoint(cn)):(Nn.expandByPoint(lo.min),Nn.expandByPoint(lo.max))}Nn.getCenter(i);let s=0;for(let a=0,l=t.count;a<l;a++)cn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(cn));if(e)for(let a=0,l=e.length;a<l;a++){let o=e[a],h=this.morphTargetsRelative;for(let f=0,d=o.count;f<d;f++)cn.fromBufferAttribute(o,f),h&&($s.fromBufferAttribute(t,f),cn.add($s)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,a=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let o=[],h=[];for(let w=0;w<i.count;w++)o[w]=new tt,h[w]=new tt;let f=new tt,d=new tt,g=new tt,p=new jt,x=new jt,_=new jt,b=new tt,y=new tt;function v(w,N,F){f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,N),g.fromBufferAttribute(i,F),p.fromBufferAttribute(a,w),x.fromBufferAttribute(a,N),_.fromBufferAttribute(a,F),d.sub(f),g.sub(f),x.sub(p),_.sub(p);let U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(b.copy(d).multiplyScalar(_.y).addScaledVector(g,-x.y).multiplyScalar(U),y.copy(g).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(U),o[w].add(b),o[N].add(b),o[F].add(b),h[w].add(y),h[N].add(y),h[F].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let w=0,N=A.length;w<N;++w){let F=A[w],U=F.start,G=F.count;for(let H=U,k=U+G;H<k;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let E=new tt,S=new tt,I=new tt,T=new tt;function C(w){I.fromBufferAttribute(s,w),T.copy(I);let N=o[w];E.copy(N),E.sub(I.multiplyScalar(I.dot(N))).normalize(),S.crossVectors(T,N);let U=S.dot(h[w])<0?-1:1;l.setXYZW(w,E.x,E.y,E.z,U)}for(let w=0,N=A.length;w<N;++w){let F=A[w],U=F.start,G=F.count;for(let H=U,k=U+G;H<k;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new tt,a=new tt,l=new tt,o=new tt,h=new tt,f=new tt,d=new tt,g=new tt;if(t)for(let p=0,x=t.count;p<x;p+=3){let _=t.getX(p+0),b=t.getX(p+1),y=t.getX(p+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,b),l.fromBufferAttribute(e,y),d.subVectors(l,a),g.subVectors(s,a),d.cross(g),o.fromBufferAttribute(i,_),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),o.add(d),h.add(d),f.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),l.fromBufferAttribute(e,p+2),d.subVectors(l,a),g.subVectors(s,a),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,h){let f=o.array,d=o.itemSize,g=o.normalized,p=new f.constructor(h.length*d),x=0,_=0;for(let b=0,y=h.length;b<y;b++){o.isInterleavedBufferAttribute?x=h[b]*o.data.stride+o.offset:x=h[b]*d;for(let v=0;v<d;v++)p[_++]=f[x++]}return new ze(p,d,g)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let h=s[o],f=t(h,i);e.setAttribute(o,f)}let a=this.morphAttributes;for(let o in a){let h=[],f=a[o];for(let d=0,g=f.length;d<g;d++){let p=f[d],x=t(p,i);h.push(x)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let o=0,h=l.length;o<h;o++){let f=l[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let f=i[h];t.data.attributes[h]=f.toJSON(t.data)}let s={},a=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],d=[];for(let g=0,p=f.length;g<p;g++){let x=f[g];d.push(x.toJSON(t.data))}d.length>0&&(s[h]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let a=t.morphAttributes;for(let f in a){let d=[],g=a[f];for(let p=0,x=g.length;p<x;p++)d.push(g[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,d=l.length;f<d;f++){let g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Mn=new tt,Eo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),a=De(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dh=new tt,K0=new tt,Q0=new de,Dn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dh.subVectors(i,e).cross(K0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(s,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tg=0,gi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=yr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Bh,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let l=[];for(let o in a){let h=a[o];delete h.metadata,l.push(h)}return l}if(e){let a=s(t.textures),l=s(t.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},co=new tt,Zs=new tt,Js=new tt,js=new jt,ho=new jt,rp=new Oe,Ma=new tt,uo=new tt,Sa=new tt,td=new jt,ph=new jt,ed=new jt,To=class extends sn{constructor(t=new hr){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new Eo(i,3,0,!1)),qs.setAttribute("uv",new Eo(i,2,3,!1))}this.geometry=qs,this.material=t,this.center=new jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),rp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let l=this.center;wa(Ma.set(-.5,-.5,0),Js,l,Zs,s,a),wa(uo.set(.5,-.5,0),Js,l,Zs,s,a),wa(Sa.set(.5,.5,0),Js,l,Zs,s,a),td.set(0,0),ph.set(1,0),ed.set(1,1);let o=t.ray.intersectTriangle(Ma,uo,Sa,!1,co);if(o===null&&(wa(uo.set(-.5,.5,0),Js,l,Zs,s,a),ph.set(0,1),o=t.ray.intersectTriangle(Ma,Sa,uo,!1,co),o===null))return;let h=t.ray.origin.distanceTo(co);h<t.near||h>t.far||e.push({distance:h,point:co.clone(),uv:di.getInterpolation(co,Ma,uo,Sa,td,ph,ed,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ai=new tt,mh=new tt,Ea=new tt,Ta=new tt,Vi=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mh.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(mh);let a=t.distanceTo(e)*.5,l=-this.direction.dot(Ea),o=Ta.dot(this.direction),h=-Ta.dot(Ea),f=Ta.lengthSq(),d=Math.abs(1-l*l),g,p,x,_;if(d>0)if(g=l*h-o,p=l*o-h,_=a*d,g>=0)if(p>=-_)if(p<=_){let b=1/d;g*=b,p*=b,x=g*(g+l*p+2*o)+p*(l*g+p+2*h)+f}else p=a,g=Math.max(0,-(l*p+o)),x=-g*g+p*(p+2*h)+f;else p=-a,g=Math.max(0,-(l*p+o)),x=-g*g+p*(p+2*h)+f;else p<=-_?(g=Math.max(0,-(-l*a+o)),p=g>0?-a:Math.min(Math.max(-a,-h),a),x=-g*g+p*(p+2*h)+f):p<=_?(g=0,p=Math.min(Math.max(-a,-h),a),x=p*(p+2*h)+f):(g=Math.max(0,-(l*a+o)),p=g>0?a:Math.min(Math.max(-a,-h),a),x=-g*g+p*(p+2*h)+f);else p=l>0?-a:a,g=Math.max(0,-(l*p+o)),x=-g*g+p*(p+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(mh).addScaledVector(Ea,p),x}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,a=t.radius*t.radius;if(s>a)return null;let l=Math.sqrt(a-s),o=i-l,h=i+l;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,l,o,h,f=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(a=(t.min.y-p.y)*d,l=(t.max.y-p.y)*d):(a=(t.max.y-p.y)*d,l=(t.min.y-p.y)*d),i>l||a>s||((a>i||isNaN(i))&&(i=a),(l<s||isNaN(s))&&(s=l),g>=0?(o=(t.min.z-p.z)*g,h=(t.max.z-p.z)*g):(o=(t.max.z-p.z)*g,h=(t.min.z-p.z)*g),i>h||o>s)||((o>i||i!==i)&&(i=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,a){let l=this.origin,o=this.direction,h=o.x,f=o.y,d=o.z,g=t.x-l.x,p=t.y-l.y,x=t.z-l.z,_=e.x-l.x,b=e.y-l.y,y=e.z-l.z,v=i.x-l.x,A=i.y-l.y,E=i.z-l.z,S=Math.abs(h),I=Math.abs(f),T=Math.abs(d),C,w,N,F,U,G,H,k,W,J,B,K;if(S>=I&&S>=T?(N=h,G=g,W=_,K=v,h>=0?(C=f,w=d,F=p,U=x,H=b,k=y,J=A,B=E):(C=d,w=f,F=x,U=p,H=y,k=b,J=E,B=A)):I>=T?(N=f,G=p,W=b,K=A,f>=0?(C=d,w=h,F=x,U=g,H=y,k=_,J=E,B=v):(C=h,w=d,F=g,U=x,H=_,k=y,J=v,B=E)):(N=d,G=x,W=y,K=E,d>=0?(C=h,w=f,F=g,U=p,H=_,k=b,J=v,B=A):(C=f,w=h,F=p,U=g,H=b,k=_,J=A,B=v)),N===0)return null;let j=C/N,rt=w/N,Z=1/N,dt=F-j*G,St=U-rt*G,Gt=H-j*W,Wt=k-rt*W,te=J-j*K,ut=B-rt*K,gt=te*Wt-ut*Gt,kt=dt*ut-St*te,ee=Gt*St-Wt*dt;if(s){if(gt<0||kt<0||ee<0)return null}else if((gt<0||kt<0||ee<0)&&(gt>0||kt>0||ee>0))return null;let Bt=gt+kt+ee;if(Bt===0)return null;let he=Z*(gt*G+kt*W+ee*K);return(Bt>0?he<0:he>0)?null:this.at(he/Bt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new Oe,ms=new Vi,Aa=new ys,id=new tt,Ca=new tt,Pa=new tt,Ia=new tt,gh=new tt,Ra=new tt,sd=new tt,La=new tt,Ae=class extends sn{constructor(t=new Ge,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=s.length;a<l;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,l=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Ra.set(0,0,0);for(let h=0,f=a.length;h<f;h++){let d=o[h],g=a[h];d!==0&&(gh.fromBufferAttribute(g,t),l?Ra.addScaledVector(gh,d):Ra.addScaledVector(gh.sub(e),d))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(a),ms.copy(t.ray).recast(t.near),!(Aa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Aa,id)===null||ms.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(a).invert(),ms.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,a=this.geometry,l=this.material,o=a.index,h=a.attributes.position,f=a.attributes.uv,d=a.attributes.uv1,g=a.attributes.normal,p=a.groups,x=a.drawRange;if(o!==null)if(Array.isArray(l))for(let _=0,b=p.length;_<b;_++){let y=p[_],v=l[y.materialIndex],A=Math.max(y.start,x.start),E=Math.min(o.count,Math.min(y.start+y.count,x.start+x.count));for(let S=A,I=E;S<I;S+=3){let T=o.getX(S),C=o.getX(S+1),w=o.getX(S+2);s=Na(this,v,t,i,f,d,g,T,C,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),b=Math.min(o.count,x.start+x.count);for(let y=_,v=b;y<v;y+=3){let A=o.getX(y),E=o.getX(y+1),S=o.getX(y+2);s=Na(this,l,t,i,f,d,g,A,E,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(l))for(let _=0,b=p.length;_<b;_++){let y=p[_],v=l[y.materialIndex],A=Math.max(y.start,x.start),E=Math.min(h.count,Math.min(y.start+y.count,x.start+x.count));for(let S=A,I=E;S<I;S+=3){let T=S,C=S+1,w=S+2;s=Na(this,v,t,i,f,d,g,T,C,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),b=Math.min(h.count,x.start+x.count);for(let y=_,v=b;y<v;y+=3){let A=y,E=y+1,S=y+2;s=Na(this,l,t,i,f,d,g,A,E,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};al=class extends wn{constructor(t=null,e=1,i=1,s,a,l,o,h,f=hn,d=hn,g,p){super(null,l,o,h,f,d,s,a,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gs=new ys,ng=new jt(.5,.5),Da=new tt,ur=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,a=new Dn,l=new Dn){this.planes=[t,e,i,s,a,l]}set(t,e,i,s,a,l){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,a=t.elements,l=a[0],o=a[1],h=a[2],f=a[3],d=a[4],g=a[5],p=a[6],x=a[7],_=a[8],b=a[9],y=a[10],v=a[11],A=a[12],E=a[13],S=a[14],I=a[15];if(s[0].setComponents(f-l,x-d,v-_,I-A).normalize(),s[1].setComponents(f+l,x+d,v+_,I+A).normalize(),s[2].setComponents(f+o,x+g,v+b,I+E).normalize(),s[3].setComponents(f-o,x-g,v-b,I-E).normalize(),i)s[4].setComponents(h,p,y,S).normalize(),s[5].setComponents(f-h,x-p,v-y,I-S).normalize();else if(s[4].setComponents(f-h,x-p,v-y,I-S).normalize(),e===ti)s[5].setComponents(f+h,x+p,v+y,I+S).normalize();else if(e===sr)s[5].setComponents(h,p,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=ng.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ni=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new tt,cl=new tt,rd=new Oe,fo=new Vi,Oa=new ys,xh=new tt,od=new tt,_s=class extends sn{constructor(t=new Ge,e=new ni){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)ll.fromBufferAttribute(e,s-1),cl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new Ve(i,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=a,t.ray.intersectsSphere(Oa)===!1)return;rd.copy(s).invert(),fo.copy(t.ray).applyMatrix4(rd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let b=x,y=_-1;b<y;b+=f){let v=d.getX(b),A=d.getX(b+1),E=Fa(this,t,fo,h,v,A,b);E&&e.push(E)}if(this.isLineLoop){let b=d.getX(_-1),y=d.getX(x),v=Fa(this,t,fo,h,b,y,_-1);v&&e.push(v)}}else{let x=Math.max(0,l.start),_=Math.min(p.count,l.start+l.count);for(let b=x,y=_-1;b<y;b+=f){let v=Fa(this,t,fo,h,b,b+1,b);v&&e.push(v)}if(this.isLineLoop){let b=Fa(this,t,fo,h,_-1,x,_-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=s.length;a<l;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};ad=new tt,ld=new tt,vs=class extends _s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,a=e.count;s<a;s+=2)ad.fromBufferAttribute(e,s),ld.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ad.distanceTo(ld);t.setAttribute("lineDistance",new Ve(i,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends wn{constructor(t=[],e=ji,i,s,a,l,o,h,f,d){super(t,e,i,s,a,l,o,h,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Co=class extends wn{constructor(t,e,i,s,a,l,o,h,f){super(t,e,i,s,a,l,o,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends wn{constructor(t,e,i=ri,s,a,l,o=hn,h=hn,f,d=mi,g=1){if(d!==mi&&d!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,a,l,o,h,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hl=class extends Hi{constructor(t,e=ri,i=ji,s,a,l=hn,o=hn,h,f=mi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,a,l,o,h,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class n extends Ge{constructor(t=1,e=1,i=1,s=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:l};let o=this;s=Math.floor(s),a=Math.floor(a),l=Math.floor(l);let h=[],f=[],d=[],g=[],p=0,x=0;_("z","y","x",-1,-1,i,e,t,l,a,0),_("z","y","x",1,-1,i,e,-t,l,a,1),_("x","z","y",1,1,t,i,e,s,l,2),_("x","z","y",1,-1,t,i,-e,s,l,3),_("x","y","z",1,-1,t,e,i,s,a,4),_("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(h),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(g,2));function _(b,y,v,A,E,S,I,T,C,w,N){let F=S/C,U=I/w,G=S/2,H=I/2,k=T/2,W=C+1,J=w+1,B=0,K=0,j=new tt;for(let rt=0;rt<J;rt++){let Z=rt*U-H;for(let dt=0;dt<W;dt++){let St=dt*F-G;j[b]=St*A,j[y]=Z*E,j[v]=k,f.push(j.x,j.y,j.z),j[b]=0,j[y]=0,j[v]=T>0?1:-1,d.push(j.x,j.y,j.z),g.push(dt/C),g.push(1-rt/w),B+=1}}for(let rt=0;rt<w;rt++)for(let Z=0;Z<C;Z++){let dt=p+Z+W*rt,St=p+Z+W*(rt+1),Gt=p+(Z+1)+W*(rt+1),Wt=p+(Z+1)+W*rt;h.push(dt,St,Wt),h.push(St,Gt,Wt),K+=6}o.addGroup(x,K,N),x+=K,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ii=class n extends Ge{constructor(t=1,e=1,i=1,s=32,a=1,l=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:l,thetaStart:o,thetaLength:h};let f=this;s=Math.floor(s),a=Math.floor(a);let d=[],g=[],p=[],x=[],_=0,b=[],y=i/2,v=0;A(),l===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(x,2));function A(){let S=new tt,I=new tt,T=0,C=(e-t)/i;for(let w=0;w<=a;w++){let N=[],F=w/a,U=F*(e-t)+t;for(let G=0;G<=s;G++){let H=G/s,k=H*h+o,W=Math.sin(k),J=Math.cos(k);I.x=U*W,I.y=-F*i+y,I.z=U*J,g.push(I.x,I.y,I.z),S.set(W,C,J).normalize(),p.push(S.x,S.y,S.z),x.push(H,1-F),N.push(_++)}b.push(N)}for(let w=0;w<s;w++)for(let N=0;N<a;N++){let F=b[N][w],U=b[N+1][w],G=b[N+1][w+1],H=b[N][w+1];(t>0||N!==0)&&(d.push(F,U,H),T+=3),(e>0||N!==a-1)&&(d.push(U,G,H),T+=3)}f.addGroup(v,T,0),v+=T}function E(S){let I=_,T=new jt,C=new tt,w=0,N=S===!0?t:e,F=S===!0?1:-1;for(let G=1;G<=s;G++)g.push(0,y*F,0),p.push(0,F,0),x.push(.5,.5),_++;let U=_;for(let G=0;G<=s;G++){let k=G/s*h+o,W=Math.cos(k),J=Math.sin(k);C.x=N*J,C.y=y*F,C.z=N*W,g.push(C.x,C.y,C.z),p.push(0,F,0),T.x=W*.5+.5,T.y=J*.5*F+.5,x.push(T.x,T.y),_++}for(let G=0;G<s;G++){let H=I+G,k=U+G;S===!0?d.push(k,k+1,H):d.push(k+1,k,H),w+=3}f.addGroup(v,w,S===!0?1:2),v+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bs=class n extends ii{constructor(t=1,e=1,i=32,s=1,a=!1,l=0,o=Math.PI*2){super(0,t,e,i,s,a,l,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ua=new tt,Ba=new tt,yh=new tt,ka=new di,fr=class extends Ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),a=Math.cos(er*e),l=t.getIndex(),o=t.getAttribute("position"),h=l?l.count:o.count,f=[0,0,0],d=["a","b","c"],g=new Array(3),p={},x=[];for(let _=0;_<h;_+=3){l?(f[0]=l.getX(_),f[1]=l.getX(_+1),f[2]=l.getX(_+2)):(f[0]=_,f[1]=_+1,f[2]=_+2);let{a:b,b:y,c:v}=ka;if(b.fromBufferAttribute(o,f[0]),y.fromBufferAttribute(o,f[1]),v.fromBufferAttribute(o,f[2]),ka.getNormal(yh),g[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,g[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,g[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let A=0;A<3;A++){let E=(A+1)%3,S=g[A],I=g[E],T=ka[d[A]],C=ka[d[E]],w=`${S}_${I}`,N=`${I}_${S}`;N in p&&p[N]?(yh.dot(p[N].normal)<=a&&(x.push(T.x,T.y,T.z),x.push(C.x,C.y,C.z)),p[N]=null):w in p||(p[w]={index0:f[A],index1:f[E],normal:yh.clone()})}}for(let _ in p)if(p[_]){let{index0:b,index1:y}=p[_];Ua.fromBufferAttribute(o,b),Ba.fromBufferAttribute(o,y),x.push(Ua.x,Ua.y,Ua.z),x.push(Ba.x,Ba.y,Ba.z)}this.setAttribute("position",new Ve(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Ch=class{static triangulate(t,e,i=2){return ig(t,e,i)}},No=class n{static area(t){let e=t.length,i=0;for(let s=e-1,a=0;a<e;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],a=[];hd(t),ud(i,t);let l=t.length;e.forEach(hd);for(let h=0;h<e.length;h++)s.push(l),l+=e[h].length,ud(i,e[h]);let o=Ch.triangulate(i,s);for(let h=0;h<o.length;h+=3)a.push(o.slice(h,h+3));return a}};Do=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let a=t/2,l=e/2,o=Math.floor(i),h=Math.floor(s),f=o+1,d=h+1,g=t/o,p=e/h,x=[],_=[],b=[],y=[];for(let v=0;v<d;v++){let A=v*p-l;for(let E=0;E<f;E++){let S=E*g-a;_.push(S,-A,0),b.push(0,0,1),y.push(E/o),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let A=0;A<o;A++){let E=A+f*v,S=A+f*(v+1),I=A+1+f*(v+1),T=A+1+f*v;x.push(E,S,T),x.push(S,I,T)}this.setIndex(x),this.setAttribute("position",new Ve(_,3)),this.setAttribute("normal",new Ve(b,3)),this.setAttribute("uv",new Ve(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Oo=class n extends Ge{constructor(t=.5,e=1,i=32,s=1,a=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:l},i=Math.max(3,i),s=Math.max(1,s);let o=[],h=[],f=[],d=[],g=t,p=(e-t)/s,x=new tt,_=new jt;for(let b=0;b<=s;b++){for(let y=0;y<=i;y++){let v=a+y/i*l;x.x=g*Math.cos(v),x.y=g*Math.sin(v),h.push(x.x,x.y,x.z),f.push(0,0,1),_.x=(x.x/e+1)/2,_.y=(x.y/e+1)/2,d.push(_.x,_.y)}g+=p}for(let b=0;b<s;b++){let y=b*(i+1);for(let v=0;v<i;v++){let A=v+y,E=A,S=A+i+1,I=A+i+2,T=A+1;o.push(E,S,T),o.push(S,I,T)}}this.setIndex(o),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xi=class n extends Ge{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,l=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:l,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(l+o,Math.PI),f=0,d=[],g=new tt,p=new tt,x=[],_=[],b=[],y=[];for(let v=0;v<=i;v++){let A=[],E=v/i,S=l+E*o,I=t*Math.cos(S),T=Math.sqrt(t*t-I*I),C=0;v===0&&l===0?C=.5/e:v===i&&h===Math.PI&&(C=-.5/e);for(let w=0;w<=e;w++){let N=w/e,F=s+N*a;g.x=-T*Math.cos(F),g.y=I,g.z=T*Math.sin(F),_.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),y.push(N+C,1-E),A.push(f++)}d.push(A)}for(let v=0;v<i;v++)for(let A=0;A<e;A++){let E=d[v][A+1],S=d[v][A],I=d[v+1][A],T=d[v+1][A+1];(v!==0||l>0)&&x.push(E,S,T),(v!==i-1||h<Math.PI)&&x.push(S,I,T)}this.setIndex(x),this.setAttribute("position",new Ve(_,3)),this.setAttribute("normal",new Ve(b,3)),this.setAttribute("uv",new Ve(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};hp={clone:Ts,merge:bn},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Fo=class extends ni{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],a=e[i-1];n:{t:{let l;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=e[++i],t<s)break t}l=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(i=2,a=o);for(let h=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=a,a=e[--i-1],t>=a)break t}l=i,i=0;break e}break n}for(;i<l;){let o=i+l>>>1;t<e[o]?l=o:i=o+1}if(s=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let l=0;l!==s;++l)e[l]=i[a+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let s=this.parameterPositions,a=t-2,l=t+1,o=s[a],h=s[l];if(o===void 0)switch(this.getSettings_().endingStart){case wh:a=t,o=2*e-i;break;case Eh:a=s.length-2,o=e+s[a]-s[a+1];break;default:a=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case wh:l=t,h=2*i-e;break;case Eh:l=1,h=i+s[1]-s[0];break;default:l=t-1,h=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(h-i),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,e,i,s){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,h=t*o,f=h-o,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,_=(i-e)/(s-e),b=_*_,y=b*_,v=-p*y+2*p*b-p*_,A=(1+p)*y+(-1.5-2*p)*b+(-.5+p)*_+1,E=(-1-x)*y+(1.5+x)*b+.5*_,S=x*y-x*b;for(let I=0;I!==o;++I)a[I]=v*l[d+I]+A*l[f+I]+E*l[h+I]+S*l[g+I];return a}},ml=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,h=t*o,f=h-o,d=(i-e)/(s-e),g=1-d;for(let p=0;p!==o;++p)a[p]=l[f+p]*g+l[h+p]*d;return a}},gl=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends Wi{interpolate_(t,e,i,s){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,h=t*o,f=h-o,d=this.inTangents,g=this.outTangents;if(!d||!g){let _=(i-e)/(s-e),b=1-_;for(let y=0;y!==o;++y)a[y]=l[f+y]*b+l[h+y]*_;return a}let p=o*2,x=t-1;for(let _=0;_!==o;++_){let b=l[f+_],y=l[h+_],v=x*p+_*2,A=g[v],E=g[v+1],S=t*p+_*2,I=d[S],T=d[S+1],C=wg(i,e,A,I,s);a[_]=up(C,b,E,T,y)}return a}};Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),_h(t.settings)&&(i.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;_h(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,a=0,l=s-1;for(;a!==s&&i[a]<t;)++a;for(;l!==-1&&i[l]>e;)--l;if(++l,a!==0||l!==s){a>=l&&(l=Math.max(l,1),a=l-1);let o=this.getValueSize();this.times=i.slice(a,l),this.values=this.values.slice(a*o,l*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let o=0;o!==a;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){ie("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(l!==null&&l>h){ie("KeyframeTrack: Out of order keys.",this,o,h,l),t=!1;break}l=h}if(s!==void 0&&M0(s))for(let o=0,h=s.length;o!==h;++o){let f=s[o];if(isNaN(f)){ie("KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,a=t.length-1,l=1;for(let o=1;o<a;++o){let h=!1,f=t[o],d=t[o+1];if(f!==d&&(o!==1||f!==t[0]))if(s)h=!0;else{let g=o*i,p=g-i,x=g+i;for(let _=0;_!==i;++_){let b=e[g+_];if(b!==e[p+_]||b!==e[x+_]){h=!0;break}}}if(h){if(o!==l){t[l]=t[o];let g=o*i,p=l*i;for(let x=0;x!==i;++x)e[p+x]=e[g+x]}++l}}if(a>0){t[l]=t[a];for(let o=a*i,h=l*i,f=0;f!==i;++f)e[h+f]=e[o+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,_h(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=nl;Yi=class extends Bn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=go;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;yl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="color";_l=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="number";vl=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,h=(i-e)/(s-e),f=t*o;for(let d=f+o;f!==d;f+=4)On.slerpFlat(a,0,l,f-o,l,f,h);return a}},Uo=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;$i=class extends Bn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=go;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;bl=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="vector";Ml=class{constructor(t,e,i){let s=this,a=!1,l=0,o=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,l,o),a=!0},this.itemEnd=function(d){l++,s.onProgress!==void 0&&s.onProgress(d,l,o),l===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,g){return f.push(d,g),this},this.removeHandler=function(d){let g=f.indexOf(d);return g!==-1&&f.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=f.length;g<p;g+=2){let x=f[g],_=f[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new Ml,Sl=class{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,a){i.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";Bo=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ko=class extends Bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vh=new Oe,pd=new tt,md=new tt,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,l=s?s.z/a.x:1,o=s?s.w/a.y:1,h=s?s.x/a.x:0,f=s?s.y/a.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*l,0,0,.5*l+h,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+h,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),e.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new tt,Ga=new On,fi=new tt,zo=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Ga,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ha,Ga,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new tt,gd=new jt,xd=new jt,_n=class extends zo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,i,s,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(er*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,f=l.fullHeight;a+=l.offsetX*s/h,e-=l.offsetY*i/f,s*=l.width/h,i*=l.height/f}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=class extends zo{constructor(t=-1,e=1,i=1,s=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,l=i+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,l=a+f*this.view.width,o-=d*this.view.offsetY,h=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ph=class extends wl{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Qs=-90,tr=1,El=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Qs,tr,t,e);s.layers=this.layers,this.add(s);let a=new _n(Qs,tr,t,e);a.layers=this.layers,this.add(a);let l=new _n(Qs,tr,t,e);l.layers=this.layers,this.add(l);let o=new _n(Qs,tr,t,e);o.layers=this.layers,this.add(o);let h=new _n(Qs,tr,t,e);h.layers=this.layers,this.add(h);let f=new _n(Qs,tr,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,a,l,o,h]=e;for(let f of e)this.remove(f);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,l,o,h,f,d]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,p,x),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Tl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ou="\\[\\]\\.:\\/",Eg=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Tg="[^"+ou.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",au),Cg=/(WCOD+)?/.source.replace("WCOD",Tg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Rg=new RegExp("^"+Ag+Cg+Pg+Ig+"$"),Lg=["material","materials","bones","map"],Ih=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Rg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Lg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(a){for(let l=0;l<a.length;l++){let o=a[l];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[s];if(l===void 0){let f=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Ih;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];kS=new Float32Array(1),yd=new Oe,Vo=class{constructor(t,e,i=0,s=1/0){this.ray=new Vi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,i=[]){return Rh(t,this,i,e),i.sort(_d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,a=t.length;s<a;s++)Rh(t[s],this,i,e);return i.sort(_d),i}};gr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Lh=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let a=this.elements;return a[0]=t,a[2]=e,a[1]=i,a[3]=s,this}},vd=new tt,Ho=class extends sn{constructor(t=new tt(0,0,1),e=new tt(0,0,0),i=1,s=16776960,a=i*.2,l=a*.2){super(),this.type="ArrowHelper",Xa===void 0&&(Xa=new Ge,Xa.setAttribute("position",new Ve([0,0,0,0,1,0],3)),bh=new bs(.5,1,5,1),bh.translate(0,-.5,0)),this.position.copy(e),this.line=new _s(Xa,new ni({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ae(bh,new Fn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,a,l)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{vd.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(vd,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Go=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Dp(){let n=null,t=!1,e=null,i=null;function s(a,l){i=n.requestAnimationFrame(s),e(a,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function Og(n){let t=new WeakMap;function e(o,h){let f=o.array,d=o.usage,g=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),o.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:g}}function i(o,h,f){let d=h.array,g=h.updateRanges;if(n.bindBuffer(f,o),g.length===0)n.bufferSubData(f,0,d);else{g.sort((x,_)=>x.start-_.start);let p=0;for(let x=1;x<g.length;x++){let _=g[p],b=g[x];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++p,g[p]=b)}g.length=p+1;for(let x=0,_=g.length;x<_;x++){let b=g[x];n.bufferSubData(f,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(n.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=t.get(o);if(f===void 0)t.set(o,e(o,h));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,o,h),f.version=o.version}}return{get:s,remove:a,update:l}}function x_(n,t,e,i,s,a){let l=new oe(0),o=s===!0?0:1,h,f,d=null,g=0,p=null;function x(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let S=A.backgroundBlurriness>0;E=t.get(E,S)}return E}function _(A){let E=!1,S=x(A);S===null?y(l,o):S&&S.isColor&&(y(S,1),E=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(A,E){let S=x(E);S&&(S.isCubeTexture||S.mapping===Wo)?(f===void 0&&(f=new Ae(new Gi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ts(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Op),f.material.toneMapped=we.getTransfer(S.colorSpace)!==Ne,(d!==S||g!==S.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ae(new Do(2,2),new Un({name:"BackgroundMaterial",uniforms:Ts(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=we.getTransfer(S.colorSpace)!==Ne,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function y(A,E){A.getRGB(mc,ru(n)),e.buffers.color.setClear(mc.r,mc.g,mc.b,E,a)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(A,E=1){l.set(A),o=E,y(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(l,o)},render:_,addToRenderList:b,dispose:v}}function y_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),a=s,l=!1;function o(U,G,H,k,W){let J=!1,B=g(U,k,H,G);a!==B&&(a=B,f(a.object)),J=x(U,k,H,W),J&&_(U,k,H,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(J||l)&&(l=!1,S(U,G,H,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function h(){return n.createVertexArray()}function f(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function g(U,G,H,k){let W=k.wireframe===!0,J=i[G.id];J===void 0&&(J={},i[G.id]=J);let B=U.isInstancedMesh===!0?U.id:0,K=J[B];K===void 0&&(K={},J[B]=K);let j=K[H.id];j===void 0&&(j={},K[H.id]=j);let rt=j[W];return rt===void 0&&(rt=p(h()),j[W]=rt),rt}function p(U){let G=[],H=[],k=[];for(let W=0;W<e;W++)G[W]=0,H[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:H,attributeDivisors:k,object:U,attributes:{},index:null}}function x(U,G,H,k){let W=a.attributes,J=G.attributes,B=0,K=H.getAttributes();for(let j in K)if(K[j].location>=0){let Z=W[j],dt=J[j];if(dt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor)),Z===void 0||Z.attribute!==dt||dt&&Z.data!==dt.data)return!0;B++}return a.attributesNum!==B||a.index!==k}function _(U,G,H,k){let W={},J=G.attributes,B=0,K=H.getAttributes();for(let j in K)if(K[j].location>=0){let Z=J[j];Z===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let dt={};dt.attribute=Z,Z&&Z.data&&(dt.data=Z.data),W[j]=dt,B++}a.attributes=W,a.attributesNum=B,a.index=k}function b(){let U=a.newAttributes;for(let G=0,H=U.length;G<H;G++)U[G]=0}function y(U){v(U,0)}function v(U,G){let H=a.newAttributes,k=a.enabledAttributes,W=a.attributeDivisors;H[U]=1,k[U]===0&&(n.enableVertexAttribArray(U),k[U]=1),W[U]!==G&&(n.vertexAttribDivisor(U,G),W[U]=G)}function A(){let U=a.newAttributes,G=a.enabledAttributes;for(let H=0,k=G.length;H<k;H++)G[H]!==U[H]&&(n.disableVertexAttribArray(H),G[H]=0)}function E(U,G,H,k,W,J,B){B===!0?n.vertexAttribIPointer(U,G,H,W,J):n.vertexAttribPointer(U,G,H,k,W,J)}function S(U,G,H,k){b();let W=k.attributes,J=H.getAttributes(),B=G.defaultAttributeValues;for(let K in J){let j=J[K];if(j.location>=0){let rt=W[K];if(rt===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor)),rt!==void 0){let Z=rt.normalized,dt=rt.itemSize,St=t.get(rt);if(St===void 0)continue;let Gt=St.buffer,Wt=St.type,te=St.bytesPerElement,ut=Wt===n.INT||Wt===n.UNSIGNED_INT||rt.gpuType===Il;if(rt.isInterleavedBufferAttribute){let gt=rt.data,kt=gt.stride,ee=rt.offset;if(gt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<j.locationSize;Bt++)v(j.location+Bt,gt.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Bt=0;Bt<j.locationSize;Bt++)y(j.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let Bt=0;Bt<j.locationSize;Bt++)E(j.location+Bt,dt/j.locationSize,Wt,Z,kt*te,(ee+dt/j.locationSize*Bt)*te,ut)}else{if(rt.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)v(j.location+gt,rt.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let gt=0;gt<j.locationSize;gt++)y(j.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let gt=0;gt<j.locationSize;gt++)E(j.location+gt,dt/j.locationSize,Wt,Z,dt*te,dt/j.locationSize*gt*te,ut)}}else if(B!==void 0){let Z=B[K];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(j.location,Z);break;case 3:n.vertexAttrib3fv(j.location,Z);break;case 4:n.vertexAttrib4fv(j.location,Z);break;default:n.vertexAttrib1fv(j.location,Z)}}}}A()}function I(){N();for(let U in i){let G=i[U];for(let H in G){let k=G[H];for(let W in k){let J=k[W];for(let B in J)d(J[B].object),delete J[B];delete k[W]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let H in G){let k=G[H];for(let W in k){let J=k[W];for(let B in J)d(J[B].object),delete J[B];delete k[W]}}delete i[U.id]}function C(U){for(let G in i){let H=i[G];for(let k in H){let W=H[k];if(W[U.id]===void 0)continue;let J=W[U.id];for(let B in J)d(J[B].object),delete J[B];delete W[U.id]}}}function w(U){for(let G in i){let H=i[G],k=U.isInstancedMesh===!0?U.id:0,W=H[k];if(W!==void 0){for(let J in W){let B=W[J];for(let K in B)d(B[K].object),delete B[K];delete W[J]}delete H[k],Object.keys(H).length===0&&delete i[G]}}}function N(){F(),l=!0,a!==s&&(a=s,f(a.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:y,disableUnusedAttributes:A}}function __(n,t,e){let i;function s(h){i=h}function a(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawArraysInstanced(i,h,f,d),e.update(f,i,d))}function o(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];e.update(p,i,1)}this.setMode=s,this.render=a,this.renderInstances=l,this.renderMultiDraw=o}function v_(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(C){return!(C!==Xn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let w=C===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==In&&C!==oi&&!w&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=h(f);d!==f&&(ne("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let g=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:S,maxSamples:I,samples:T}}function b_(n){let t=this,e=null,i=0,s=!1,a=!1,l=new Dn,o=new de,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,p){e=d(g,p,0)},this.setState=function(g,p,x){let _=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,v=n.get(g);if(!s||_===null||_.length===0||a&&!y)a?d(null):f();else{let A=a?0:i,E=A*4,S=v.clippingState||null;h.value=S,S=d(_,p,E,x);for(let I=0;I!==E;++I)S[I]=e[I];v.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,p,x,_){let b=g!==null?g.length:0,y=null;if(b!==0){if(y=h.value,_!==!0||y===null){let v=x+b*4,A=p.matrixWorldInverse;o.getNormalMatrix(A),(y===null||y.length<v)&&(y=new Float32Array(v));for(let E=0,S=x;E!==b;++E,S+=4)l.copy(g[E]).applyMatrix4(A,o),l.normal.toArray(y,S),y[S+3]=l.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}function T_(n){let t=[],e=[],i=n,s=n-Mr+1+M_;for(let a=0;a<s;a++){let l=Math.pow(2,i);t.push(l);let o=1/(l-2),h=-o,f=1+o,d=[h,h,f,h,f,f,h,h,f,f,h,f],g=6,p=6,x=3,_=new Float32Array(x*p*g),b=new Float32Array(x*p*g);for(let v=0;v<g;v++){let A=v%3*2/3-1,E=v>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];_.set(S,x*p*v);for(let I=0;I<p;I++){let T=d[I*2]*2-1,C=d[I*2+1]*2-1;v===0?As.set(1,C,T):v===1?As.set(-T,1,-C):v===2?As.set(-T,C,1):v===3?As.set(-1,C,-T):v===4?As.set(-T,-1,C):As.set(T,C,-1),As.toArray(b,(v*p+I)*x)}}let y=new Ge;y.setAttribute("position",new ze(_,x)),y.setAttribute("outputDirection",new ze(b,x)),e.push(new Ae(y,null)),i>Mr&&i--}return{lodMeshes:e,sizeLods:t}}function pp(n,t,e){let i=new Pn(n,t,e);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function A_(n,t,e){return new Un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:w_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function C_(n,t,e){return new Un({name:"SphericalGaussianBlur",defines:{SAMPLES:S_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function mp(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function gp(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function vc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function P_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?l(p):a(p)}function a(p){if(p&&p.isTexture){let x=p.mapping;if(x===Al||x===Cl)if(t.has(p)){let _=t.get(p).texture;return o(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let b=new yc(_.height);return b.fromEquirectangularTexture(n,p),t.set(p,b),p.addEventListener("dispose",f),o(b.texture,p.mapping)}else return null}}return p}function l(p){if(p&&p.isTexture){let x=p.mapping,_=x===Al||x===Cl,b=x===ji||x===ws;if(_||b){let y=e.get(p),v=y!==void 0?y.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==v)return i===null&&(i=new xc(n)),y=_?i.fromEquirectangular(p,y):i.fromCubemap(p,y),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),y.texture;if(y!==void 0)return y.texture;{let A=p.image;return _&&A&&A.height>0||b&&A&&h(A)?(i===null&&(i=new xc(n)),y=_?i.fromEquirectangular(p):i.fromCubemap(p),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),p.addEventListener("dispose",d),y.texture):null}}}return p}function o(p,x){return x===Al?p.mapping=ji:x===Cl&&(p.mapping=ws),p}function h(p){let x=0,_=6;for(let b=0;b<_;b++)p[b]!==void 0&&x++;return x===_}function f(p){let x=p.target;x.removeEventListener("dispose",f);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function d(p){let x=p.target;x.removeEventListener("dispose",d);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function I_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xs("WebGLRenderer: "+i+" extension not supported."),s}}}function R_(n,t,e,i){let s={},a=new WeakMap;function l(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",l),delete s[p.id];let x=a.get(p);x&&(t.remove(x),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(g,p){return s[p.id]===!0||(p.addEventListener("dispose",l),s[p.id]=!0,e.memory.geometries++),p}function h(g){let p=g.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(g){let p=[],x=g.index,_=g.attributes.position,b=0;if(_===void 0)return;if(x!==null){let A=x.array;b=x.version;for(let E=0,S=A.length;E<S;E+=3){let I=A[E+0],T=A[E+1],C=A[E+2];p.push(I,T,T,C,C,I)}}else{let A=_.array;b=_.version;for(let E=0,S=A.length/3-1;E<S;E+=3){let I=E+0,T=E+1,C=E+2;p.push(I,T,T,C,C,I)}}let y=new(_.count>=65535?wo:So)(p,1);y.version=b;let v=a.get(g);v&&t.remove(v),a.set(g,y)}function d(g){let p=a.get(g);if(p){let x=g.index;x!==null&&p.version<x.version&&f(g)}else f(g);return a.get(g)}return{get:o,update:h,getWireframeAttribute:d}}function L_(n,t,e){let i;function s(g){i=g}let a,l;function o(g){a=g.type,l=g.bytesPerElement}function h(g,p){n.drawElements(i,p,a,g*l),e.update(p,i,1)}function f(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,a,g*l,x),e.update(p,i,x))}function d(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,g,0,x);let b=0;for(let y=0;y<x;y++)b+=p[y];e.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function N_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,o){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:ie("WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function D_(n,t,e){let i=new WeakMap,s=new Ye;function a(l,o,h){let f=l.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=d!==void 0?d.length:0,p=i.get(o);if(p===void 0||p.count!==g){let N=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;x===!0&&(E=1),_===!0&&(E=2),b===!0&&(E=3);let S=o.attributes.position.count*E,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*I*4*g),C=new bo(T,S,I,g);C.type=oi,C.needsUpdate=!0;let w=E*4;for(let F=0;F<g;F++){let U=y[F],G=v[F],H=A[F],k=S*I*4*F;for(let W=0;W<U.count;W++){let J=W*w;x===!0&&(s.fromBufferAttribute(U,W),T[k+J+0]=s.x,T[k+J+1]=s.y,T[k+J+2]=s.z,T[k+J+3]=0),_===!0&&(s.fromBufferAttribute(G,W),T[k+J+4]=s.x,T[k+J+5]=s.y,T[k+J+6]=s.z,T[k+J+7]=0),b===!0&&(s.fromBufferAttribute(H,W),T[k+J+8]=s.x,T[k+J+9]=s.y,T[k+J+10]=s.z,T[k+J+11]=H.itemSize===4?s.w:1)}}p={count:g,texture:C,size:new jt(S,I)},i.set(o,p),o.addEventListener("dispose",N)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let _=o.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",_),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:a}}function O_(n,t,e,i,s){let a=new WeakMap;function l(f){let d=s.render.frame,g=f.geometry,p=t.get(f,g);if(a.get(p)!==d&&(t.update(p),a.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),a.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),a.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;a.get(x)!==d&&(x.update(),a.set(x,d))}return p}function o(){a=new WeakMap}function h(f){let d=f.target;d.removeEventListener("dispose",h),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:l,dispose:o}}function U_(n,t,e,i,s,a){let l=new Pn(t,e,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,f=new Ge;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ae(f,d),p=new pr(-1,1,1,-1,0,1),x=null,_=null,b=!1,y,v=null,A=[],E=!1;this.setSize=function(S,I){l.setSize(S,I),o!==null&&o.setSize(S,I),h!==null&&h.setSize(S,I);for(let T=0;T<A.length;T++){let C=A[T];C.setSize&&C.setSize(S,I)}},this.setEffects=function(S){A=S,E=A.length>0&&A[0].isRenderPass===!0;let I=l.width,T=l.height;A.length>0&&o===null&&(o=new Pn(I,T,{type:ai,depthBuffer:!1,stencilBuffer:!1}),h=new Pn(I,T,{type:ai,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<A.length;C++){let w=A[C];w.setSize&&w.setSize(I,T)}},this.begin=function(S,I){if(b||S.toneMapping===si&&A.length===0)return!1;if(v=I,I!==null){let T=I.width,C=I.height;(l.width!==T||l.height!==C)&&this.setSize(T,C)}return E===!1&&S.setRenderTarget(l),y=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return E},this.end=function(S,I){S.toneMapping=y,b=!0;let T=l,C=o;for(let w=0;w<A.length;w++){let N=A[w];N.enabled!==!1&&(N.render(S,C,T,I),N.needsSwap!==!1&&(T=C,C=C===o?h:o))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,d.defines={},we.getTransfer(x)===Ne&&(d.defines.SRGB_TRANSFER="");let w=F_[_];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(v),S.render(g,p),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}function wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,a=xp[s];if(a===void 0&&(a=new Float32Array(s),xp[s]=a),t!==0){i.toArray(a,0);for(let l=1,o=0;l!==t;++l)o+=e,n[l].toArray(a,o)}return a}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bc(n,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function B_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),on(e,i)}}function G_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;vp.set(i),n.uniformMatrix3fv(this.addr,!1,vp),on(e,i)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;_p.set(i),n.uniformMatrix4fv(this.addr,!1,_p),on(e,i)}}function W_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function Z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(gu.compareFunction=e.isReversedDepthBuffer()?pc:dc,a=gu):a=Fp,e.setTexture2D(t||a,s)}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bp,s)}function ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||kp,s)}function nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Up,s)}function iv(n){switch(n){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return V_;case 35674:return H_;case 35675:return G_;case 35676:return X_;case 5124:case 35670:return W_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return q_;case 5125:return Z_;case 36294:return J_;case 36295:return j_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(n,t){n.uniform1fv(this.addr,t)}function rv(n,t){let e=wr(t,this.size,2);n.uniform2fv(this.addr,e)}function ov(n,t){let e=wr(t,this.size,3);n.uniform3fv(this.addr,e)}function av(n,t){let e=wr(t,this.size,4);n.uniform4fv(this.addr,e)}function lv(n,t){let e=wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cv(n,t){let e=wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hv(n,t){let e=wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uv(n,t){n.uniform1iv(this.addr,t)}function fv(n,t){n.uniform2iv(this.addr,t)}function dv(n,t){n.uniform3iv(this.addr,t)}function pv(n,t){n.uniform4iv(this.addr,t)}function mv(n,t){n.uniform1uiv(this.addr,t)}function gv(n,t){n.uniform2uiv(this.addr,t)}function xv(n,t){n.uniform3uiv(this.addr,t)}function yv(n,t){n.uniform4uiv(this.addr,t)}function _v(n,t,e){let i=this.cache,s=t.length,a=bc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));let l;this.type===n.SAMPLER_2D_SHADOW?l=gu:l=Fp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||l,a[o])}function vv(n,t,e){let i=this.cache,s=t.length,a=bc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||Bp,a[l])}function bv(n,t,e){let i=this.cache,s=t.length,a=bc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let l=0;l!==s;++l)e.setTextureCube(t[l]||kp,a[l])}function Mv(n,t,e){let i=this.cache,s=t.length,a=bc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||Up,a[l])}function Sv(n){switch(n){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Mv}}function Mp(n,t){n.seq.push(t),n.map[t.id]=t}function wv(n,t,e){let i=n.name,s=i.length;for(pu.lastIndex=0;;){let a=pu.exec(i),l=pu.lastIndex,o=a[1],h=a[2]==="]",f=a[3];if(h&&(o=o|0),f===void 0||f==="["&&l+2===s){Mp(e,f===void 0?new xu(o,n,t):new yu(o,n,t));break}else{let g=e.map[o];g===void 0&&(g=new _u(o),Mp(e,g)),e=g}}}function Sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Av(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=s;l<a;l++){let o=l+1;i.push(`${o===t?">":" "} ${o}: ${e[l]}`)}return i.join(`
`)}function Cv(n){we._getMatrix(wp,we.workingColorSpace,n);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case yo:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let o=parseInt(l[1]);return e.toUpperCase()+`

`+a+`

`+Av(n.getShaderSource(t),o)}else return a}function Pv(n,t){let e=Cv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rv(n,t){let e=Iv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Lv(){we.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Dv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ov(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(t,s),l=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[l]={type:a.type,location:n.getAttribLocation(t,l),locationSize:o}}return e}function ea(n){return n!==""}function Tp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function vu(n){return n.replace(Fv,Bv)}function Bv(n,t){let e=me[t];if(e===void 0){let i=Uv.get(t);if(i!==void 0)e=me[i],ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return vu(e)}function Cp(n){return n.replace(kv,zv)}function zv(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Pp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Hv(n){return Vv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Xv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Gv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function Yv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function qv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$v[n.combine]||"ENVMAP_BLENDING_NONE"}function Zv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Jv(n,t,e,i){let s=n.getContext(),a=e.defines,l=e.vertexShader,o=e.fragmentShader,h=Hv(e),f=Xv(e),d=Yv(e),g=qv(e),p=Zv(e),x=Nv(e),_=Dv(a),b=s.createProgram(),y,v,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ea).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ea).join(`
`),v.length>0&&(v+=`
`)):(y=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),v=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?me.tonemapping_pars_fragment:"",e.toneMapping!==si?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),l=vu(l),l=Tp(l,e),l=Ap(l,e),o=vu(o),o=Tp(o,e),o=Ap(o,e),l=Cp(l),o=Cp(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=A+y+l,S=A+v+o,I=Sp(s,s.VERTEX_SHADER,E),T=Sp(s,s.FRAGMENT_SHADER,S);s.attachShader(b,I),s.attachShader(b,T),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(U){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(b)||"",H=s.getShaderInfoLog(I)||"",k=s.getShaderInfoLog(T)||"",W=G.trim(),J=H.trim(),B=k.trim(),K=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,I,T);else{let rt=Ep(s,I,"vertex"),Z=Ep(s,T,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+rt+`
`+Z)}else W!==""?ne("WebGLProgram: Program Info Log:",W):(J===""||B==="")&&(j=!1);j&&(U.diagnostics={runnable:K,programLog:W,vertexShader:{log:J,prefix:y},fragmentShader:{log:B,prefix:v}})}s.deleteShader(I),s.deleteShader(T),w=new Sr(s,b),N=Ov(s,b)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let N;this.getAttributes=function(){return N===void 0&&C(this),N};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(b,Ev)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=I,this.fragmentShader=T,this}function Kv(n){return n===ts||n===jo||n===Ko}function Qv(n,t,e,i,s,a){let l=new lr,o=new bu,h=new Set,f=[],d=new Map,g=i.logarithmicDepthBuffer,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return h.add(w),w===0?"uv":`uv${w}`}function b(w,N,F,U,G,H){let k=U.fog,W=G.geometry,J=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,B=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,K=t.get(w.envMap||J,B),j=K&&K.mapping===Wo?K.image.height:null,rt=x[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&ne("WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,dt=Z!==void 0?Z.length:0,St=0;W.morphAttributes.position!==void 0&&(St=1),W.morphAttributes.normal!==void 0&&(St=2),W.morphAttributes.color!==void 0&&(St=3);let Gt,Wt,te,ut;if(rt){let Re=_i[rt];Gt=Re.vertexShader,Wt=Re.fragmentShader}else{Gt=w.vertexShader,Wt=w.fragmentShader;let Re=o.getVertexShaderStage(w),Te=o.getFragmentShaderStage(w);o.update(w,Re,Te),te=Re.id,ut=Te.id}let gt=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),ee=G.isInstancedMesh===!0,Bt=G.isBatchedMesh===!0,he=!!w.map,_e=!!w.matcap,ae=!!K,pe=!!w.aoMap,Me=!!w.lightMap,ue=!!w.bumpMap&&w.wireframe===!1,Pe=!!w.normalMap,Le=!!w.displacementMap,qe=!!w.emissiveMap,Ue=!!w.metalnessMap,Xe=!!w.roughnessMap,nt=w.anisotropy>0,Qe=w.clearcoat>0,Ee=w.dispersion>0,z=w.retroreflectivity>0,R=w.iridescence>0,ot=w.sheen>0,ft=w.transmission>0,mt=nt&&!!w.anisotropyMap,At=Qe&&!!w.clearcoatMap,Rt=Qe&&!!w.clearcoatNormalMap,xt=Qe&&!!w.clearcoatRoughnessMap,Mt=R&&!!w.iridescenceMap,Nt=R&&!!w.iridescenceThicknessMap,q=ot&&!!w.sheenColorMap,Dt=ot&&!!w.sheenRoughnessMap,Lt=!!w.specularMap,Yt=!!w.specularColorMap,Qt=!!w.specularIntensityMap,se=ft&&!!w.transmissionMap,et=ft&&!!w.thicknessMap,Ct=!!w.gradientMap,vt=!!w.alphaMap,Pt=w.alphaTest>0,Ot=!!w.alphaHash,wt=!!w.extensions,Zt=si;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let Vt={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:Gt,fragmentShader:Wt,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:ut,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&G._colorsTexture!==null,instancing:ee,instancingColor:ee&&G.instanceColor!==null,instancingMorph:ee&&G.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:he,matcap:_e,envMap:ae,envMapMode:ae&&K.mapping,envMapCubeUVHeight:j,aoMap:pe,lightMap:Me,bumpMap:ue,normalMap:Pe,displacementMap:Le,emissiveMap:qe,normalMapObjectSpace:Pe&&w.normalMapType===Yd,normalMapTangentSpace:Pe&&w.normalMapType===fc,packedNormalMap:Pe&&w.normalMapType===fc&&Kv(w.normalMap.format),metalnessMap:Ue,roughnessMap:Xe,anisotropy:nt,anisotropyMap:mt,clearcoat:Qe,clearcoatMap:At,clearcoatNormalMap:Rt,clearcoatRoughnessMap:xt,dispersion:Ee,retroreflection:z,iridescence:R,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:ot,sheenColorMap:q,sheenRoughnessMap:Dt,specularMap:Lt,specularColorMap:Yt,specularIntensityMap:Qt,transmission:ft,transmissionMap:se,thicknessMap:et,gradientMap:Ct,opaque:w.transparent===!1&&w.blending===yr&&w.alphaToCoverage===!1,alphaMap:vt,alphaTest:Pt,alphaHash:Ot,combine:w.combine,mapUv:he&&_(w.map.channel),aoMapUv:pe&&_(w.aoMap.channel),lightMapUv:Me&&_(w.lightMap.channel),bumpMapUv:ue&&_(w.bumpMap.channel),normalMapUv:Pe&&_(w.normalMap.channel),displacementMapUv:Le&&_(w.displacementMap.channel),emissiveMapUv:qe&&_(w.emissiveMap.channel),metalnessMapUv:Ue&&_(w.metalnessMap.channel),roughnessMapUv:Xe&&_(w.roughnessMap.channel),anisotropyMapUv:mt&&_(w.anisotropyMap.channel),clearcoatMapUv:At&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:q&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(w.sheenRoughnessMap.channel),specularMapUv:Lt&&_(w.specularMap.channel),specularColorMapUv:Yt&&_(w.specularColorMap.channel),specularIntensityMapUv:Qt&&_(w.specularIntensityMap.channel),transmissionMapUv:se&&_(w.transmissionMap.channel),thicknessMapUv:et&&_(w.thicknessMap.channel),alphaMapUv:vt&&_(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||nt),vertexNormals:!!W.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(he||vt),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||W.attributes.normal===void 0&&Pe===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:kt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:St,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:he&&w.map.isVideoTexture===!0&&we.getTransfer(w.map.colorSpace)===Ne,decodeVideoTextureEmissive:qe&&w.emissiveMap.isVideoTexture===!0&&we.getTransfer(w.emissiveMap.colorSpace)===Ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vn,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:wt&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&w.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Vt.vertexUv1s=h.has(1),Vt.vertexUv2s=h.has(2),Vt.vertexUv3s=h.has(3),h.clear(),Vt}function y(w){let N=[];if(w.shaderID?N.push(w.shaderID):(N.push(w.customVertexShaderID),N.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)N.push(F),N.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(v(N,w),A(N,w),N.push(n.outputColorSpace)),N.push(w.customProgramCacheKey),N.join()}function v(w,N){w.push(N.precision),w.push(N.outputColorSpace),w.push(N.envMapMode),w.push(N.envMapCubeUVHeight),w.push(N.mapUv),w.push(N.alphaMapUv),w.push(N.lightMapUv),w.push(N.aoMapUv),w.push(N.bumpMapUv),w.push(N.normalMapUv),w.push(N.displacementMapUv),w.push(N.emissiveMapUv),w.push(N.metalnessMapUv),w.push(N.roughnessMapUv),w.push(N.anisotropyMapUv),w.push(N.clearcoatMapUv),w.push(N.clearcoatNormalMapUv),w.push(N.clearcoatRoughnessMapUv),w.push(N.iridescenceMapUv),w.push(N.iridescenceThicknessMapUv),w.push(N.sheenColorMapUv),w.push(N.sheenRoughnessMapUv),w.push(N.specularMapUv),w.push(N.specularColorMapUv),w.push(N.specularIntensityMapUv),w.push(N.transmissionMapUv),w.push(N.thicknessMapUv),w.push(N.combine),w.push(N.fogExp2),w.push(N.sizeAttenuation),w.push(N.morphTargetsCount),w.push(N.morphAttributeCount),w.push(N.numSunLights),w.push(N.numDirLights),w.push(N.numPointLights),w.push(N.numSpotLights),w.push(N.numSpotLightMaps),w.push(N.numHemiLights),w.push(N.numRectAreaLights),w.push(N.numSunLightShadows),w.push(N.numDirLightShadows),w.push(N.numPointLightShadows),w.push(N.numSpotLightShadows),w.push(N.numSpotLightShadowsWithMaps),w.push(N.numLightProbes),w.push(N.shadowMapType),w.push(N.toneMapping),w.push(N.numClippingPlanes),w.push(N.numClipIntersection),w.push(N.depthPacking)}function A(w,N){l.disableAll(),N.instancing&&l.enable(0),N.instancingColor&&l.enable(1),N.instancingMorph&&l.enable(2),N.matcap&&l.enable(3),N.envMap&&l.enable(4),N.normalMapObjectSpace&&l.enable(5),N.normalMapTangentSpace&&l.enable(6),N.clearcoat&&l.enable(7),N.iridescence&&l.enable(8),N.alphaTest&&l.enable(9),N.vertexColors&&l.enable(10),N.vertexAlphas&&l.enable(11),N.vertexUv1s&&l.enable(12),N.vertexUv2s&&l.enable(13),N.vertexUv3s&&l.enable(14),N.vertexTangents&&l.enable(15),N.anisotropy&&l.enable(16),N.alphaHash&&l.enable(17),N.batching&&l.enable(18),N.dispersion&&l.enable(19),N.retroreflection&&l.enable(24),N.batchingColor&&l.enable(20),N.gradientMap&&l.enable(21),N.packedNormalMap&&l.enable(22),N.vertexNormals&&l.enable(23),w.push(l.mask),l.disableAll(),N.fog&&l.enable(0),N.useFog&&l.enable(1),N.flatShading&&l.enable(2),N.logarithmicDepthBuffer&&l.enable(3),N.reversedDepthBuffer&&l.enable(4),N.skinning&&l.enable(5),N.morphTargets&&l.enable(6),N.morphNormals&&l.enable(7),N.morphColors&&l.enable(8),N.premultipliedAlpha&&l.enable(9),N.shadowMapEnabled&&l.enable(10),N.doubleSided&&l.enable(11),N.flipSided&&l.enable(12),N.useDepthPacking&&l.enable(13),N.dithering&&l.enable(14),N.transmission&&l.enable(15),N.sheen&&l.enable(16),N.opaque&&l.enable(17),N.pointsUvs&&l.enable(18),N.decodeVideoTexture&&l.enable(19),N.decodeVideoTextureEmissive&&l.enable(20),N.alphaToCoverage&&l.enable(21),N.numLightProbeGrids>0&&l.enable(22),N.hasPositionAttribute&&l.enable(23),w.push(l.mask)}function E(w){let N=x[w.type],F;if(N){let U=_i[N];F=hp.clone(U.uniforms)}else F=w.uniforms;return F}function S(w,N){let F=d.get(N);return F!==void 0?++F.usedTimes:(F=new Jv(n,N,w,s),f.push(F),d.set(N,F)),F}function I(w){if(--w.usedTimes===0){let N=f.indexOf(w);f[N]=f[f.length-1],f.pop(),d.delete(w.cacheKey),w.destroy()}}function T(w){o.remove(w)}function C(){o.dispose()}return{getParameters:b,getProgramCacheKey:y,getUniforms:E,acquireProgram:S,releaseProgram:I,releaseShaderCache:T,programs:f,dispose:C}}function tb(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let o=n.get(l);return o===void 0&&(o={},n.set(l,o)),o}function i(l){n.delete(l)}function s(l,o,h){n.get(l)[o]=h}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function eb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ip(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rp(){let n=[],t=0,e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function l(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function o(p,x,_,b,y,v){let A=n[t];return A===void 0?(A={id:p.id,object:p,geometry:x,material:_,materialVariant:l(p),groupOrder:b,renderOrder:p.renderOrder,z:y,group:v},n[t]=A):(A.id=p.id,A.object=p,A.geometry=x,A.material=_,A.materialVariant=l(p),A.groupOrder=b,A.renderOrder=p.renderOrder,A.z=y,A.group=v),t++,A}function h(p,x,_,b,y,v,A){A.reversedDepth===!0&&(y=-y);let E=o(p,x,_,b,y,v);_.transmission>0?i.push(E):_.transparent===!0?s.push(E):e.push(E)}function f(p,x,_,b,y,v){let A=o(p,x,_,b,y,v);_.transmission>0?i.unshift(A):_.transparent===!0?s.unshift(A):e.unshift(A)}function d(p,x){e.length>1&&e.sort(p||eb),i.length>1&&i.sort(x||Ip),s.length>1&&s.sort(x||Ip)}function g(){for(let p=t,x=n.length;p<x;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:h,unshift:f,finish:g,sort:d}}function nb(){let n=new WeakMap;function t(i,s){let a=n.get(i),l;return a===void 0?(l=new Rp,n.set(i,[l])):s>=a.length?(l=new Rp,a.push(l)):l=a[s],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function ib(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new oe};break;case"SpotLight":e={position:new tt,direction:new tt,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function sb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function ob(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ab(n){let t=new ib,e=sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new tt);let s=new tt,a=new Oe,l=new Oe;function o(f){let d=0,g=0,p=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let x=0,_=0,b=0,y=0,v=0,A=0,E=0,S=0,I=0,T=0,C=0,w=0,N=0,F=0;f.sort(ob);for(let G=0,H=f.length;G<H;G++){let k=f[G],W=k.color,J=k.intensity,B=k.distance,K=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ts?K=k.shadow.map.texture:K=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=W.r*J,g+=W.g*J,p+=W.b*J;else if(k.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(k.sh.coefficients[j],J);F++}else if(k.isSunLight){let j=t.get(k);if(j.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let rt=k.shadow,Z=e.get(k);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),i.sunShadow[_]=Z,i.sunShadowMap[_]=K;let dt=rt.getViewportCount();for(let St=0;St<dt;St++)i.sunShadowMatrix[b+St]=rt.getMatrix(St),i.sunShadowCascade[b+St]=rt._cascadeData[St];b+=dt,_++}i.sun[x]=j,x++}else if(k.isDirectionalLight){let j=t.get(k);if(j.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let rt=k.shadow,Z=e.get(k);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,i.directionalShadow[y]=Z,i.directionalShadowMap[y]=K,i.directionalShadowMatrix[y]=k.shadow.matrix,I++}i.directional[y]=j,y++}else if(k.isSpotLight){let j=t.get(k);j.position.setFromMatrixPosition(k.matrixWorld),j.color.copy(W).multiplyScalar(J),j.distance=B,j.coneCos=Math.cos(k.angle),j.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),j.decay=k.decay,i.spot[A]=j;let rt=k.shadow;if(k.map&&(i.spotLightMap[w]=k.map,w++,rt.updateMatrices(k),k.castShadow&&N++),i.spotLightMatrix[A]=rt.matrix,k.castShadow){let Z=e.get(k);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,i.spotShadow[A]=Z,i.spotShadowMap[A]=K,C++}A++}else if(k.isRectAreaLight){let j=t.get(k);j.color.copy(W).multiplyScalar(J),j.halfWidth.set(k.width*.5,0,0),j.halfHeight.set(0,k.height*.5,0),i.rectArea[E]=j,E++}else if(k.isPointLight){let j=t.get(k);if(j.color.copy(k.color).multiplyScalar(k.intensity),j.distance=k.distance,j.decay=k.decay,k.castShadow){let rt=k.shadow,Z=e.get(k);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=k.shadow.matrix,T++}i.point[v]=j,v++}else if(k.isHemisphereLight){let j=t.get(k);j.skyColor.copy(k.color).multiplyScalar(J),j.groundColor.copy(k.groundColor).multiplyScalar(J),i.hemi[S]=j,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;let U=i.hash;(U.sunLength!==x||U.directionalLength!==y||U.pointLength!==v||U.spotLength!==A||U.rectAreaLength!==E||U.hemiLength!==S||U.numSunShadows!==_||U.numDirectionalShadows!==I||U.numPointShadows!==T||U.numSpotShadows!==C||U.numSpotMaps!==w||U.numLightProbes!==F)&&(i.sun.length=x,i.directional.length=y,i.spot.length=A,i.rectArea.length=E,i.point.length=v,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=F,U.sunLength=x,U.directionalLength=y,U.pointLength=v,U.spotLength=A,U.rectAreaLength=E,U.hemiLength=S,U.numSunShadows=_,U.numDirectionalShadows=I,U.numPointShadows=T,U.numSpotShadows=C,U.numSpotMaps=w,U.numLightProbes=F,i.version=rb++)}function h(f,d){let g=0,p=0,x=0,_=0,b=0,y=0,v=d.matrixWorldInverse;for(let A=0,E=f.length;A<E;A++){let S=f[A];if(S.isSunLight){let I=i.sun[g];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(v),g++}else if(S.isDirectionalLight){let I=i.directional[p];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),p++}else if(S.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(v),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(v),_++}else if(S.isRectAreaLight){let I=i.rectArea[b];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(v),l.identity(),a.copy(S.matrixWorld),a.premultiply(v),l.extractRotation(a),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(l),I.halfHeight.applyMatrix4(l),b++}else if(S.isPointLight){let I=i.point[x];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(v),x++}else if(S.isHemisphereLight){let I=i.hemi[y];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(v),y++}}}return{setup:o,setupView:h,state:i}}function Lp(n){let t=new ab(n),e=[],i=[],s=[];function a(p){g.camera=p,e.length=0,i.length=0,s.length=0}function l(p){e.push(p)}function o(p){i.push(p)}function h(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:g,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:o,pushLightProbeGrid:h}}function lb(n){let t=new WeakMap;function e(s,a=0){let l=t.get(s),o;return l===void 0?(o=new Lp(n),t.set(s,[o])):a>=l.length?(o=new Lp(n),l.push(o)):o=l[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function db(n,t,e){let i=new ur,s=new jt,a=new jt,l=new Ye,o=new fl,h=new dl,f={},d=e.maxTextureSize,g={[Ji]:Tn,[Tn]:Ji,[vn]:vn},p=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:cb,fragmentShader:hb}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let _=new Ge;_.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ae(_,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let v=this.type;this.render=function(T,C,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===Sd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);let N=n.getRenderTarget(),F=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(xi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=v!==this.type;H&&C.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=T.length;k<W;k++){let J=T[k],B=J.shadow;if(B===void 0){ne("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),a.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/K.x),s.x=a.x*K.x,B.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/K.y),s.y=a.y*K.y,B.mapSize.y=a.y));let j=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=j,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xr){if(J.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Pn(s.x,s.y,{format:ts,type:ai,minFilter:pn,magFilter:pn,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new Hi(s.x,s.y,oi),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=mi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn}else J.isPointLight?(B.map=new yc(s.x),B.map.depthTexture=new hl(s.x,ri)):(B.map=new Pn(s.x,s.y),B.map.depthTexture=new Hi(s.x,s.y,ri)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=mi,this.type===Xo?(B.map.depthTexture.compareFunction=j?pc:dc,B.map.depthTexture.minFilter=pn,B.map.depthTexture.magFilter=pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let rt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,w);for(let Z=0;Z<rt;Z++){let dt=B.getCamera(Z);if(J.isPointLight){let St=B.camera,Gt=B.matrix,Wt=J.distance||St.far;Wt!==St.far&&(St.far=Wt,St.updateProjectionMatrix()),ta.setFromMatrixPosition(J.matrixWorld),St.position.copy(ta),mu.copy(St.position),mu.add(ub[Z]),St.up.copy(fb[Z]),St.lookAt(mu),St.updateMatrixWorld(),Gt.makeTranslation(-ta.x,-ta.y,-ta.z),Np.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Np,St.coordinateSystem,St.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(B.map),n.clear());let St=B.getViewport(Z);l.set(a.x*St.x,a.y*St.y,a.x*St.z,a.y*St.w),G.viewport(l)}i=B.getFrustum(Z),S(C,w,dt,J,this.type)}B.isPointLightShadow!==!0&&this.type===xr&&A(B,w),B.needsUpdate=!1}v=this.type,y.needsUpdate=!1,n.setRenderTarget(N,F,U)};function A(T,C){let w=t.update(b);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new Pn(s.x,s.y,{format:ts,type:ai}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,w,p,b,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,w,x,b,null)}function E(T,C,w,N){let F=null,U=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)F=U;else if(F=w.isPointLight===!0?h:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=F.uuid,H=C.uuid,k=f[G];k===void 0&&(k={},f[G]=k);let W=k[H];W===void 0&&(W=F.clone(),k[H]=W,C.addEventListener("dispose",I)),F=W}if(F.visible=C.visible,F.wireframe=C.wireframe,N===xr?F.side=C.shadowSide!==null?C.shadowSide:C.side:F.side=C.shadowSide!==null?C.shadowSide:g[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let G=n.properties.get(F);G.light=w}return F}function S(T,C,w,N,F){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===xr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let H=t.update(T),k=T.material;if(Array.isArray(k)){let W=H.groups;for(let J=0,B=W.length;J<B;J++){let K=W[J],j=k[K.materialIndex];if(j&&j.visible){let rt=E(T,j,N,F);T.onBeforeShadow(n,T,C,w,H,rt,K),n.renderBufferDirect(w,null,H,rt,T,K),T.onAfterShadow(n,T,C,w,H,rt,K)}}}else if(k.visible){let W=E(T,k,N,F);T.onBeforeShadow(n,T,C,w,H,W,null),n.renderBufferDirect(w,null,H,W,T,null),T.onAfterShadow(n,T,C,w,H,W,null)}}let G=T.children;for(let H=0,k=G.length;H<k;H++)S(G[H],C,w,N,F)}function I(T){T.target.removeEventListener("dispose",I);for(let w in f){let N=f[w],F=T.target.uuid;F in N&&(N[F].dispose(),delete N[F])}}}function pb(n,t){function e(){let et=!1,Ct=new Ye,vt=null,Pt=new Ye(0,0,0,0);return{setMask:function(Ot){vt!==Ot&&!et&&(n.colorMask(Ot,Ot,Ot,Ot),vt=Ot)},setLocked:function(Ot){et=Ot},setClear:function(Ot,wt,Zt,Vt,Re){Re===!0&&(Ot*=Vt,wt*=Vt,Zt*=Vt),Ct.set(Ot,wt,Zt,Vt),Pt.equals(Ct)===!1&&(n.clearColor(Ot,wt,Zt,Vt),Pt.copy(Ct))},reset:function(){et=!1,vt=null,Pt.set(-1,0,0,0)}}}function i(){let et=!1,Ct=!1,vt=null,Pt=null,Ot=null;return{setReversed:function(wt){if(Ct!==wt){let Zt=t.get("EXT_clip_control");wt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Ct=wt;let Vt=Ot;Ot=null,this.setClear(Vt)}},getReversed:function(){return Ct},setTest:function(wt){wt?gt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(wt){vt!==wt&&!et&&(n.depthMask(wt),vt=wt)},setFunc:function(wt){if(Ct&&(wt=ip[wt]),Pt!==wt){switch(wt){case $a:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=wt}},setLocked:function(wt){et=wt},setClear:function(wt){Ot!==wt&&(Ot=wt,Ct&&(wt=1-wt),n.clearDepth(wt))},reset:function(){et=!1,vt=null,Pt=null,Ot=null,Ct=!1}}}function s(){let et=!1,Ct=null,vt=null,Pt=null,Ot=null,wt=null,Zt=null,Vt=null,Re=null;return{setTest:function(Te){et||(Te?gt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Te){Ct!==Te&&!et&&(n.stencilMask(Te),Ct=Te)},setFunc:function(Te,mn,An){(vt!==Te||Pt!==mn||Ot!==An)&&(n.stencilFunc(Te,mn,An),vt=Te,Pt=mn,Ot=An)},setOp:function(Te,mn,An){(wt!==Te||Zt!==mn||Vt!==An)&&(n.stencilOp(Te,mn,An),wt=Te,Zt=mn,Vt=An)},setLocked:function(Te){et=Te},setClear:function(Te){Re!==Te&&(n.clearStencil(Te),Re=Te)},reset:function(){et=!1,Ct=null,vt=null,Pt=null,Ot=null,wt=null,Zt=null,Vt=null,Re=null}}}let a=new e,l=new i,o=new s,h=new WeakMap,f=new WeakMap,d={},g={},p={},x=new WeakMap,_=[],b=null,y=!1,v=null,A=null,E=null,S=null,I=null,T=null,C=null,w=new oe(0,0,0),N=0,F=!1,U=null,G=null,H=null,k=null,W=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=K>=2);let rt=null,Z={},dt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Gt=new Ye().fromArray(dt),Wt=new Ye().fromArray(St);function te(et,Ct,vt,Pt){let Ot=new Uint8Array(4),wt=n.createTexture();n.bindTexture(et,wt),n.texParameteri(et,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(et,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<vt;Zt++)et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Ct+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return wt}let ut={};ut[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),o.setClear(0),gt(n.DEPTH_TEST),l.setFunc(ir),ue(!1),Pe(Nh),gt(n.CULL_FACE),pe(xi);function gt(et){d[et]!==!0&&(n.enable(et),d[et]=!0)}function kt(et){d[et]!==!1&&(n.disable(et),d[et]=!1)}function ee(et,Ct){return p[et]!==Ct?(n.bindFramebuffer(et,Ct),p[et]=Ct,et===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ct),et===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Bt(et,Ct){let vt=_,Pt=!1;if(et){vt=x.get(Ct),vt===void 0&&(vt=[],x.set(Ct,vt));let Ot=et.textures;if(vt.length!==Ot.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Zt=Ot.length;wt<Zt;wt++)vt[wt]=n.COLOR_ATTACHMENT0+wt;vt.length=Ot.length,Pt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(vt)}function he(et){return b!==et?(n.useProgram(et),b=et,!0):!1}let _e={[Ss]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};_e[Ad]=n.MIN,_e[Cd]=n.MAX;let ae={[Pd]:n.ZERO,[Id]:n.ONE,[Rd]:n.SRC_COLOR,[Uh]:n.SRC_ALPHA,[Ud]:n.SRC_ALPHA_SATURATE,[Od]:n.DST_COLOR,[Nd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Dd]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[zd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(et,Ct,vt,Pt,Ot,wt,Zt,Vt,Re,Te){if(et===xi){y===!0&&(kt(n.BLEND),y=!1);return}if(y===!1&&(gt(n.BLEND),y=!0),et!==wd){if(et!==v||Te!==F){if((A!==Ss||I!==Ss)&&(n.blendEquation(n.FUNC_ADD),A=Ss,I=Ss),Te)switch(et){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",et);break}else switch(et){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",et);break}E=null,S=null,T=null,C=null,w.set(0,0,0),N=0,v=et,F=Te}return}Ot=Ot||Ct,wt=wt||vt,Zt=Zt||Pt,(Ct!==A||Ot!==I)&&(n.blendEquationSeparate(_e[Ct],_e[Ot]),A=Ct,I=Ot),(vt!==E||Pt!==S||wt!==T||Zt!==C)&&(n.blendFuncSeparate(ae[vt],ae[Pt],ae[wt],ae[Zt]),E=vt,S=Pt,T=wt,C=Zt),(Vt.equals(w)===!1||Re!==N)&&(n.blendColor(Vt.r,Vt.g,Vt.b,Re),w.copy(Vt),N=Re),v=et,F=!1}function Me(et,Ct){et.side===vn?kt(n.CULL_FACE):gt(n.CULL_FACE);let vt=et.side===Tn;Ct&&(vt=!vt),ue(vt),et.blending===yr&&et.transparent===!1?pe(xi):pe(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),l.setFunc(et.depthFunc),l.setTest(et.depthTest),l.setMask(et.depthWrite),a.setMask(et.colorWrite);let Pt=et.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(et.stencilWriteMask),o.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),o.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),qe(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(et){U!==et&&(et?n.frontFace(n.CW):n.frontFace(n.CCW),U=et)}function Pe(et){et!==bd?(gt(n.CULL_FACE),et!==G&&(et===Nh?n.cullFace(n.BACK):et===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),G=et}function Le(et){et!==H&&(B&&n.lineWidth(et),H=et)}function qe(et,Ct,vt){et?(gt(n.POLYGON_OFFSET_FILL),(k!==Ct||W!==vt)&&(k=Ct,W=vt,l.getReversed()&&(Ct=-Ct),n.polygonOffset(Ct,vt))):kt(n.POLYGON_OFFSET_FILL)}function Ue(et){et?gt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Xe(et){et===void 0&&(et=n.TEXTURE0+J-1),rt!==et&&(n.activeTexture(et),rt=et)}function nt(et,Ct,vt){vt===void 0&&(rt===null?vt=n.TEXTURE0+J-1:vt=rt);let Pt=Z[vt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Z[vt]=Pt),(Pt.type!==et||Pt.texture!==Ct)&&(rt!==vt&&(n.activeTexture(vt),rt=vt),n.bindTexture(et,Ct||ut[et]),Pt.type=et,Pt.texture=Ct)}function Qe(){let et=Z[rt];et!==void 0&&et.type!==void 0&&(n.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(et){ie("WebGLState:",et)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(et){ie("WebGLState:",et)}}function R(){try{n.texSubImage2D(...arguments)}catch(et){ie("WebGLState:",et)}}function ot(){try{n.texSubImage3D(...arguments)}catch(et){ie("WebGLState:",et)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(et){ie("WebGLState:",et)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(et){ie("WebGLState:",et)}}function At(){try{n.texStorage2D(...arguments)}catch(et){ie("WebGLState:",et)}}function Rt(){try{n.texStorage3D(...arguments)}catch(et){ie("WebGLState:",et)}}function xt(){try{n.texImage2D(...arguments)}catch(et){ie("WebGLState:",et)}}function Mt(){try{n.texImage3D(...arguments)}catch(et){ie("WebGLState:",et)}}function Nt(et){return g[et]!==void 0?g[et]:n.getParameter(et)}function q(et,Ct){g[et]!==Ct&&(n.pixelStorei(et,Ct),g[et]=Ct)}function Dt(et){Gt.equals(et)===!1&&(n.scissor(et.x,et.y,et.z,et.w),Gt.copy(et))}function Lt(et){Wt.equals(et)===!1&&(n.viewport(et.x,et.y,et.z,et.w),Wt.copy(et))}function Yt(et,Ct){let vt=f.get(Ct);vt===void 0&&(vt=new WeakMap,f.set(Ct,vt));let Pt=vt.get(et);Pt===void 0&&(Pt=n.getUniformBlockIndex(Ct,et.name),vt.set(et,Pt))}function Qt(et,Ct){let Pt=f.get(Ct).get(et);h.get(Ct)!==Pt&&(n.uniformBlockBinding(Ct,Pt,et.__bindingPointIndex),h.set(Ct,Pt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},rt=null,Z={},p={},x=new WeakMap,_=[],b=null,y=!1,v=null,A=null,E=null,S=null,I=null,T=null,C=null,w=new oe(0,0,0),N=0,F=!1,U=null,G=null,H=null,k=null,W=null,Gt.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),o.reset()}return{buffers:{color:a,depth:l,stencil:o},enable:gt,disable:kt,bindFramebuffer:ee,drawBuffers:Bt,useProgram:he,setBlending:pe,setMaterial:Me,setFlipSided:ue,setCullFace:Pe,setLineWidth:Le,setPolygonOffset:qe,setScissorTest:Ue,activeTexture:Xe,bindTexture:nt,unbindTexture:Qe,compressedTexImage2D:Ee,compressedTexImage3D:z,texImage2D:xt,texImage3D:Mt,pixelStorei:q,getParameter:Nt,updateUBOMapping:Yt,uniformBlockBinding:Qt,texStorage2D:At,texStorage3D:Rt,texSubImage2D:R,texSubImage3D:ot,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:Dt,viewport:Lt,reset:se}}function mb(n,t,e,i,s,a,l){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new jt,d=new WeakMap,g=new Set,p,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(z,R){return _?new OffscreenCanvas(z,R):_o("canvas")}function y(z,R,ot){let ft=1,mt=Ee(z);if((mt.width>ot||mt.height>ot)&&(ft=ot/Math.max(mt.width,mt.height)),ft<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let At=Math.floor(ft*mt.width),Rt=Math.floor(ft*mt.height);p===void 0&&(p=b(At,Rt));let xt=R?b(At,Rt):p;return xt.width=At,xt.height=Rt,xt.getContext("2d").drawImage(z,0,0,At,Rt),ne("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+At+"x"+Rt+")."),xt}else return"data"in z&&ne("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),z;return z}function v(z){return z.generateMipmaps}function A(z){n.generateMipmap(z)}function E(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(z,R,ot,ft,mt,At=!1){if(z!==null){if(n[z]!==void 0)return n[z];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Rt;ft&&(Rt=t.get("EXT_texture_norm16"),Rt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=R;if(R===n.RED&&(ot===n.FLOAT&&(xt=n.R32F),ot===n.HALF_FLOAT&&(xt=n.R16F),ot===n.UNSIGNED_BYTE&&(xt=n.R8),ot===n.UNSIGNED_SHORT&&Rt&&(xt=Rt.R16_EXT),ot===n.SHORT&&Rt&&(xt=Rt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.R8UI),ot===n.UNSIGNED_SHORT&&(xt=n.R16UI),ot===n.UNSIGNED_INT&&(xt=n.R32UI),ot===n.BYTE&&(xt=n.R8I),ot===n.SHORT&&(xt=n.R16I),ot===n.INT&&(xt=n.R32I)),R===n.RG&&(ot===n.FLOAT&&(xt=n.RG32F),ot===n.HALF_FLOAT&&(xt=n.RG16F),ot===n.UNSIGNED_BYTE&&(xt=n.RG8),ot===n.UNSIGNED_SHORT&&Rt&&(xt=Rt.RG16_EXT),ot===n.SHORT&&Rt&&(xt=Rt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.RG8UI),ot===n.UNSIGNED_SHORT&&(xt=n.RG16UI),ot===n.UNSIGNED_INT&&(xt=n.RG32UI),ot===n.BYTE&&(xt=n.RG8I),ot===n.SHORT&&(xt=n.RG16I),ot===n.INT&&(xt=n.RG32I)),R===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),ot===n.UNSIGNED_INT&&(xt=n.RGB32UI),ot===n.BYTE&&(xt=n.RGB8I),ot===n.SHORT&&(xt=n.RGB16I),ot===n.INT&&(xt=n.RGB32I)),R===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),ot===n.UNSIGNED_INT&&(xt=n.RGBA32UI),ot===n.BYTE&&(xt=n.RGBA8I),ot===n.SHORT&&(xt=n.RGBA16I),ot===n.INT&&(xt=n.RGBA32I)),R===n.RGB&&(ot===n.UNSIGNED_SHORT&&Rt&&(xt=Rt.RGB16_EXT),ot===n.SHORT&&Rt&&(xt=Rt.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),R===n.RGBA){let Mt=At?yo:we.getTransfer(mt);ot===n.FLOAT&&(xt=n.RGBA32F),ot===n.HALF_FLOAT&&(xt=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(xt=Mt===Ne?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Rt&&(xt=Rt.RGBA16_EXT),ot===n.SHORT&&Rt&&(xt=Rt.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function I(z,R){let ot;return z?R===null||R===ri||R===vr?ot=n.DEPTH24_STENCIL8:R===oi?ot=n.DEPTH32F_STENCIL8:R===_r&&(ot=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ri||R===vr?ot=n.DEPTH_COMPONENT24:R===oi?ot=n.DEPTH_COMPONENT32F:R===_r&&(ot=n.DEPTH_COMPONENT16),ot}function T(z,R){return v(z)===!0||z.isFramebufferTexture&&z.minFilter!==hn&&z.minFilter!==pn?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function C(z){let R=z.target;R.removeEventListener("dispose",C),N(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&g.delete(R)}function w(z){let R=z.target;R.removeEventListener("dispose",w),U(R)}function N(z){let R=i.get(z);if(R.__webglInit===void 0)return;let ot=z.source,ft=x.get(ot);if(ft){let mt=ft[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&F(z),Object.keys(ft).length===0&&x.delete(ot)}i.remove(z)}function F(z){let R=i.get(z);n.deleteTexture(R.__webglTexture);let ot=z.source,ft=x.get(ot);delete ft[R.__cacheKey],l.memory.textures--}function U(z){let R=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(R.__webglFramebuffer[ft]))for(let mt=0;mt<R.__webglFramebuffer[ft].length;mt++)n.deleteFramebuffer(R.__webglFramebuffer[ft][mt]);else n.deleteFramebuffer(R.__webglFramebuffer[ft]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ft])}else{if(Array.isArray(R.__webglFramebuffer))for(let ft=0;ft<R.__webglFramebuffer.length;ft++)n.deleteFramebuffer(R.__webglFramebuffer[ft]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ft=0;ft<R.__webglColorRenderbuffer.length;ft++)R.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ft]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ot=z.textures;for(let ft=0,mt=ot.length;ft<mt;ft++){let At=i.get(ot[ft]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),l.memory.textures--),i.remove(ot[ft])}i.remove(z)}let G=0;function H(){G=0}function k(){return G}function W(z){G=z}function J(){let z=G;return z>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,z}function B(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function K(z,R){let ot=i.get(z);if(z.isVideoTexture&&nt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ot.__version!==z.version){let ft=z.image;if(ft===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(ot,z,R);return}}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+R)}function j(z,R){let ot=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){kt(ot,z,R);return}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+R)}function rt(z,R){let ot=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){kt(ot,z,R);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+R)}function Z(z,R){let ot=i.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&ot.__version!==z.version){ee(ot,z,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+R)}let dt={[tl]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},St={[hn]:n.NEAREST,[Xd]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},Gt={[qd]:n.NEVER,[Qd]:n.ALWAYS,[Zd]:n.LESS,[dc]:n.LEQUAL,[Jd]:n.EQUAL,[pc]:n.GEQUAL,[jd]:n.GREATER,[Kd]:n.NOTEQUAL};function Wt(z,R){if(R.type===oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===pn||R.magFilter===Pl||R.magFilter===Yo||R.magFilter===Ki||R.minFilter===pn||R.minFilter===Pl||R.minFilter===Yo||R.minFilter===Ki)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,dt[R.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,dt[R.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,dt[R.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,St[R.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,Gt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===hn||R.minFilter!==Yo&&R.minFilter!==Ki||R.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function te(z,R){let ot=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",C));let ft=R.source,mt=x.get(ft);mt===void 0&&(mt={},x.set(ft,mt));let At=B(R);if(At!==z.__cacheKey){mt[At]===void 0&&(mt[At]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,ot=!0),mt[At].usedTimes++;let Rt=mt[z.__cacheKey];Rt!==void 0&&(mt[z.__cacheKey].usedTimes--,Rt.usedTimes===0&&F(R)),z.__cacheKey=At,z.__webglTexture=mt[At].texture}return ot}function ut(z,R,ot){return Math.floor(Math.floor(z/ot)/R)}function gt(z,R,ot,ft){let At=z.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,ot,ft,R.data);else{At.sort((q,Dt)=>q.start-Dt.start);let Rt=0;for(let q=1;q<At.length;q++){let Dt=At[Rt],Lt=At[q],Yt=Dt.start+Dt.count,Qt=ut(Lt.start,R.width,4),se=ut(Dt.start,R.width,4);Lt.start<=Yt+1&&Qt===se&&ut(Lt.start+Lt.count-1,R.width,4)===Qt?Dt.count=Math.max(Dt.count,Lt.start+Lt.count-Dt.start):(++Rt,At[Rt]=Lt)}At.length=Rt+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),Mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let q=0,Dt=At.length;q<Dt;q++){let Lt=At[q],Yt=Math.floor(Lt.start/4),Qt=Math.ceil(Lt.count/4),se=Yt%R.width,et=Math.floor(Yt/R.width),Ct=Qt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,se),e.pixelStorei(n.UNPACK_SKIP_ROWS,et),e.texSubImage2D(n.TEXTURE_2D,0,se,et,Ct,vt,ot,ft,R.data)}z.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function kt(z,R,ot){let ft=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=n.TEXTURE_3D);let mt=te(z,R),At=R.source;e.bindTexture(ft,z.__webglTexture,n.TEXTURE0+ot);let Rt=i.get(At);if(At.version!==Rt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let vt=we.getPrimaries(we.workingColorSpace),Pt=R.colorSpace===Ri?null:we.getPrimaries(R.colorSpace),Ot=R.colorSpace===Ri||vt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let Mt=y(R.image,!1,s.maxTextureSize);Mt=Qe(R,Mt);let Nt=a.convert(R.format,R.colorSpace),q=a.convert(R.type),Dt=S(R.internalFormat,Nt,q,R.normalized,R.colorSpace,R.isVideoTexture);Wt(ft,R);let Lt,Yt=R.mipmaps,Qt=R.isVideoTexture!==!0,se=Rt.__version===void 0||mt===!0,et=At.dataReady,Ct=T(R,Mt);if(R.isDepthTexture)Dt=I(R.format===Qi,R.type),se&&(Qt?e.texStorage2D(n.TEXTURE_2D,1,Dt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,Mt.width,Mt.height,0,Nt,q,null));else if(R.isDataTexture)if(Yt.length>0){Qt&&se&&e.texStorage2D(n.TEXTURE_2D,Ct,Dt,Yt[0].width,Yt[0].height);for(let vt=0,Pt=Yt.length;vt<Pt;vt++)Lt=Yt[vt],Qt?et&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Nt,q,Lt.data):e.texImage2D(n.TEXTURE_2D,vt,Dt,Lt.width,Lt.height,0,Nt,q,Lt.data);R.generateMipmaps=!1}else Qt?(se&&e.texStorage2D(n.TEXTURE_2D,Ct,Dt,Mt.width,Mt.height),et&&gt(R,Mt,Nt,q)):e.texImage2D(n.TEXTURE_2D,0,Dt,Mt.width,Mt.height,0,Nt,q,Mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Qt&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Dt,Yt[0].width,Yt[0].height,Mt.depth);for(let vt=0,Pt=Yt.length;vt<Pt;vt++)if(Lt=Yt[vt],R.format!==Xn)if(Nt!==null)if(Qt){if(et)if(R.layerUpdates.size>0){let Ot=lu(Lt.width,Lt.height,R.format,R.type);for(let wt of R.layerUpdates){let Zt=Lt.data.subarray(wt*Ot/Lt.data.BYTES_PER_ELEMENT,(wt+1)*Ot/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,wt,Lt.width,Lt.height,1,Nt,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,Mt.depth,Nt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Dt,Lt.width,Lt.height,Mt.depth,0,Lt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,Mt.depth,Nt,q,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Dt,Lt.width,Lt.height,Mt.depth,0,Nt,q,Lt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Qt&&se&&e.texStorage2D(n.TEXTURE_2D,Ct,Dt,Yt[0].width,Yt[0].height);for(let vt=0,Pt=Yt.length;vt<Pt;vt++)Lt=Yt[vt],R.format!==Xn?Nt!==null?Qt?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Nt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Dt,Lt.width,Lt.height,0,Lt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?et&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Nt,q,Lt.data):e.texImage2D(n.TEXTURE_2D,vt,Dt,Lt.width,Lt.height,0,Nt,q,Lt.data)}else if(R.isDataArrayTexture)if(Qt){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Dt,Mt.width,Mt.height,Mt.depth),et)if(R.layerUpdates.size>0){let vt=lu(Mt.width,Mt.height,R.format,R.type);for(let Pt of R.layerUpdates){let Ot=Mt.data.subarray(Pt*vt/Mt.data.BYTES_PER_ELEMENT,(Pt+1)*vt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,Mt.width,Mt.height,1,Nt,q,Ot)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,q,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,Mt.width,Mt.height,Mt.depth,0,Nt,q,Mt.data);else if(R.isData3DTexture)Qt?(se&&e.texStorage3D(n.TEXTURE_3D,Ct,Dt,Mt.width,Mt.height,Mt.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,q,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,Mt.width,Mt.height,Mt.depth,0,Nt,q,Mt.data);else if(R.isFramebufferTexture){if(se)if(Qt)e.texStorage2D(n.TEXTURE_2D,Ct,Dt,Mt.width,Mt.height);else{let vt=Mt.width,Pt=Mt.height;for(let Ot=0;Ot<Ct;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Dt,vt,Pt,0,Nt,q,null),vt>>=1,Pt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let vt=n.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),Mt.parentNode!==vt){vt.appendChild(Mt),g.add(R),vt.onpaint=Pt=>{let Ot=Pt.changedElements;for(let wt of g)Ot.includes(wt.image)&&(wt.needsUpdate=!0)},vt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Mt);else{let Ot=n.RGBA,wt=n.RGBA,Zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ot,wt,Zt,Mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Yt.length>0){if(Qt&&se){let vt=Ee(Yt[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Dt,vt.width,vt.height)}for(let vt=0,Pt=Yt.length;vt<Pt;vt++)Lt=Yt[vt],Qt?et&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Nt,q,Lt):e.texImage2D(n.TEXTURE_2D,vt,Dt,Nt,q,Lt);R.generateMipmaps=!1}else if(Qt){if(se){let vt=Ee(Mt);e.texStorage2D(n.TEXTURE_2D,Ct,Dt,vt.width,vt.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,q,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,Nt,q,Mt);v(R)&&A(ft),Rt.__version=At.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function ee(z,R,ot){if(R.image.length!==6)return;let ft=te(z,R),mt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+ot);let At=i.get(mt);if(mt.version!==At.__version||ft===!0){e.activeTexture(n.TEXTURE0+ot);let Rt=we.getPrimaries(we.workingColorSpace),xt=R.colorSpace===Ri?null:we.getPrimaries(R.colorSpace),Mt=R.colorSpace===Ri||Rt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Nt=R.isCompressedTexture||R.image[0].isCompressedTexture,q=R.image[0]&&R.image[0].isDataTexture,Dt=[];for(let wt=0;wt<6;wt++)!Nt&&!q?Dt[wt]=y(R.image[wt],!0,s.maxCubemapSize):Dt[wt]=q?R.image[wt].image:R.image[wt],Dt[wt]=Qe(R,Dt[wt]);let Lt=Dt[0],Yt=a.convert(R.format,R.colorSpace),Qt=a.convert(R.type),se=S(R.internalFormat,Yt,Qt,R.normalized,R.colorSpace),et=R.isVideoTexture!==!0,Ct=At.__version===void 0||ft===!0,vt=mt.dataReady,Pt=T(R,Lt);Wt(n.TEXTURE_CUBE_MAP,R);let Ot;if(Nt){et&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,se,Lt.width,Lt.height);for(let wt=0;wt<6;wt++){Ot=Dt[wt].mipmaps;for(let Zt=0;Zt<Ot.length;Zt++){let Vt=Ot[Zt];R.format!==Xn?Yt!==null?et?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,0,0,Vt.width,Vt.height,Yt,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,se,Vt.width,Vt.height,0,Vt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,0,0,Vt.width,Vt.height,Yt,Qt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt,se,Vt.width,Vt.height,0,Yt,Qt,Vt.data)}}}else{if(Ot=R.mipmaps,et&&Ct){Ot.length>0&&Pt++;let wt=Ee(Dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,se,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(q){et?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Dt[wt].width,Dt[wt].height,Yt,Qt,Dt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,se,Dt[wt].width,Dt[wt].height,0,Yt,Qt,Dt[wt].data);for(let Zt=0;Zt<Ot.length;Zt++){let Re=Ot[Zt].image[wt].image;et?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,0,0,Re.width,Re.height,Yt,Qt,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,se,Re.width,Re.height,0,Yt,Qt,Re.data)}}else{et?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Yt,Qt,Dt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,se,Yt,Qt,Dt[wt]);for(let Zt=0;Zt<Ot.length;Zt++){let Vt=Ot[Zt];et?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,0,0,Yt,Qt,Vt.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt+1,se,Yt,Qt,Vt.image[wt])}}}v(R)&&A(n.TEXTURE_CUBE_MAP),At.__version=mt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Bt(z,R,ot,ft,mt,At){let Rt=a.convert(ot.format,ot.colorSpace),xt=a.convert(ot.type),Mt=S(ot.internalFormat,Rt,xt,ot.normalized,ot.colorSpace),Nt=i.get(R),q=i.get(ot);if(q.__renderTarget=R,!Nt.__hasExternalTextures){let Dt=Math.max(1,R.width>>At),Lt=Math.max(1,R.height>>At);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,At,Mt,Dt,Lt,R.depth,0,Rt,xt,null):e.texImage2D(mt,At,Mt,Dt,Lt,0,Rt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),Xe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,mt,q.__webglTexture,0,Ue(R)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,mt,q.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(z,R,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,z),R.depthBuffer){let ft=R.depthTexture,mt=ft&&ft.isDepthTexture?ft.type:null,At=I(R.stencilBuffer,mt),Rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Xe(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(R),At,R.width,R.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(R),At,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,z)}else{let ft=R.textures;for(let mt=0;mt<ft.length;mt++){let At=ft[mt],Rt=a.convert(At.format,At.colorSpace),xt=a.convert(At.type),Mt=S(At.internalFormat,Rt,xt,At.normalized,At.colorSpace);Xe(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(R),Mt,R.width,R.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(R),Mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(z,R,ot){let ft=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(R.depthTexture);if(mt.__renderTarget=R,(!mt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ft){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,R.depthTexture.addEventListener("dispose",C)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,R.depthTexture);let Nt=a.convert(R.depthTexture.format),q=a.convert(R.depthTexture.type),Dt;R.depthTexture.format===mi?Dt=n.DEPTH_COMPONENT24:R.depthTexture.format===Qi&&(Dt=n.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Dt,R.width,R.height,0,Nt,q,null)}}else K(R.depthTexture,0);let At=mt.__webglTexture,Rt=Ue(R),xt=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,Mt=R.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===mi)Xe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,xt,At,0,Rt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,xt,At,0);else if(R.depthTexture.format===Qi)Xe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,xt,At,0,Rt):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,xt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(z){let R=i.get(z),ot=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let ft=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",mt)};ft.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=ft}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(ot)for(let ft=0;ft<6;ft++)_e(R.__webglFramebuffer[ft],z,ft);else{let ft=z.texture.mipmaps;ft&&ft.length>0?_e(R.__webglFramebuffer[0],z,0):_e(R.__webglFramebuffer,z,0)}else if(ot){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=n.createRenderbuffer(),he(R.__webglDepthbuffer[ft],z,!1);else{let mt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}else{let ft=z.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),he(R.__webglDepthbuffer,z,!1);else{let mt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,At)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(z,R,ot){let ft=i.get(z);R!==void 0&&Bt(ft.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&ae(z)}function Me(z){let R=z.texture,ot=i.get(z),ft=i.get(R);z.addEventListener("dispose",w);let mt=z.textures,At=z.isWebGLCubeRenderTarget===!0,Rt=mt.length>1;if(Rt||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=R.version,l.memory.textures++),At){ot.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[xt]=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)ot.__webglFramebuffer[xt][Mt]=n.createFramebuffer()}else ot.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)ot.__webglFramebuffer[xt]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let xt=0,Mt=mt.length;xt<Mt;xt++){let Nt=i.get(mt[xt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),l.memory.textures++)}if(z.samples>0&&Xe(z)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let xt=0;xt<mt.length;xt++){let Mt=mt[xt];ot.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[xt]);let Nt=a.convert(Mt.format,Mt.colorSpace),q=a.convert(Mt.type),Dt=S(Mt.internalFormat,Nt,q,Mt.normalized,Mt.colorSpace,z.isXRRenderTarget===!0),Lt=Ue(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Dt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),he(ot.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Bt(ot.__webglFramebuffer[xt][Mt],z,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt);else Bt(ot.__webglFramebuffer[xt],z,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);v(R)&&A(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let xt=0,Mt=mt.length;xt<Mt;xt++){let Nt=mt[xt],q=i.get(Nt),Dt=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Dt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,q.__webglTexture),Wt(Dt,Nt),Bt(ot.__webglFramebuffer,z,Nt,n.COLOR_ATTACHMENT0+xt,Dt,0),v(Nt)&&A(Dt)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(xt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ft.__webglTexture),Wt(xt,R),R.mipmaps&&R.mipmaps.length>0)for(let Mt=0;Mt<R.mipmaps.length;Mt++)Bt(ot.__webglFramebuffer[Mt],z,R,n.COLOR_ATTACHMENT0,xt,Mt);else Bt(ot.__webglFramebuffer,z,R,n.COLOR_ATTACHMENT0,xt,0);v(R)&&A(xt),e.unbindTexture()}z.depthBuffer&&ae(z)}function ue(z){let R=z.textures;for(let ot=0,ft=R.length;ot<ft;ot++){let mt=R[ot];if(v(mt)){let At=E(z),Rt=i.get(mt).__webglTexture;e.bindTexture(At,Rt),A(At),e.unbindTexture()}}}let Pe=[],Le=[];function qe(z){if(z.samples>0){if(Xe(z)===!1){let R=z.textures,ot=z.width,ft=z.height,mt=n.COLOR_BUFFER_BIT,At=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(z),xt=R.length>1;if(xt)for(let Nt=0;Nt<R.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Mt=z.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Nt=0;Nt<R.length;Nt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Nt]);let q=i.get(R[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,ot,ft,0,0,ot,ft,mt,n.NEAREST),h===!0&&(Pe.length=0,Le.length=0,Pe.push(n.COLOR_ATTACHMENT0+Nt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(Pe.push(At),Le.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Nt=0;Nt<R.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Nt]);let q=i.get(R[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&h){let R=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Ue(z){return Math.min(s.maxSamples,z.samples)}function Xe(z){let R=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function nt(z){let R=l.render.frame;d.get(z)!==R&&(d.set(z,R),z.update())}function Qe(z,R){let ot=z.colorSpace,ft=z.format,mt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ot!==xo&&ot!==Ri&&(we.getTransfer(ot)===Ne?(ft!==Xn||mt!==In)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",ot)),R}function Ee(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(f.width=z.naturalWidth||z.width,f.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(f.width=z.displayWidth,f.height=z.displayHeight):(f.width=z.width,f.height=z.height),f}this.allocateTextureUnit=J,this.resetTextureUnits=H,this.getTextureUnits=k,this.setTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Xe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function gb(n,t){function e(i,s=Ri){let a,l=we.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Xn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===$o||i===qo||i===Zo||i===Jo)if(l===Ne)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===$o)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===$o)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ul||i===Bl||i===kl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Vl||i===Hl||i===Gl||i===Xl||i===jo||i===Wl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zl||i===Vl)return l===Ne?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Hl)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gl)return a.COMPRESSED_R11_EAC;if(i===Xl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===jo)return a.COMPRESSED_RG11_EAC;if(i===Wl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yl||i===$l||i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Yl)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return l===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===ac||i===lc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===oc)return l===Ne?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===hc||i===Ko||i===uc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===cc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function vb(n,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,ru(n)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,A,E,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?a(y,v):v.isMeshLambertMaterial?(a(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(a(y,v),g(y,v)):v.isMeshPhongMaterial?(a(y,v),d(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(a(y,v),p(y,v),v.isMeshPhysicalMaterial&&x(y,v,S)):v.isMeshMatcapMaterial?(a(y,v),_(y,v)):v.isMeshDepthMaterial?a(y,v):v.isMeshDistanceMaterial?(a(y,v),b(y,v)):v.isMeshNormalMaterial?a(y,v):v.isLineBasicMaterial?(l(y,v),v.isLineDashedMaterial&&o(y,v)):v.isPointsMaterial?h(y,v,A,E):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Tn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Tn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let A=t.get(v),E=A.envMap,S=A.envMapRotation;E&&(y.envMap.value=E,y.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(zp),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function l(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function o(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,A,E){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*A,y.scale.value=E*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function d(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function p(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function x(y,v,A){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,v){v.matcap&&(y.matcap.value=v.matcap)}function b(y,v){let A=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bb(n,t,e,i){let s={},a={},l=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,I){let T=I.program;i.uniformBlockBinding(S,T)}function f(S,I){let T=s[S.id];T===void 0&&(y(S),T=d(S),s[S.id]=T,S.addEventListener("dispose",A));let C=I.program;i.updateUBOMapping(S,C);let w=t.render.frame;a[S.id]!==w&&(p(S),a[S.id]=w)}function d(S){let I=g();S.__bindingPointIndex=I;let T=n.createBuffer(),C=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,T),T}function g(){for(let S=0;S<o;S++)if(l.indexOf(S)===-1)return l.push(S),S;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let I=s[S.id],T=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let w=0,N=T.length;w<N;w++){let F=T[w];if(Array.isArray(F))for(let U=0,G=F.length;U<G;U++)x(F[U],w,U,C);else x(F,w,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,I,T,C){if(b(S,I,T,C)===!0){let w=S.__offset,N=S.value;if(Array.isArray(N)){let F=0;for(let U=0;U<N.length;U++){let G=N[U],H=v(G);_(G,S.__data,F),typeof G!="number"&&typeof G!="boolean"&&!G.isMatrix3&&!ArrayBuffer.isView(G)&&(F+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(N,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function _(S,I,T){typeof S=="number"||typeof S=="boolean"?I[0]=S:S.isMatrix3?(I[0]=S.elements[0],I[1]=S.elements[1],I[2]=S.elements[2],I[3]=0,I[4]=S.elements[3],I[5]=S.elements[4],I[6]=S.elements[5],I[7]=0,I[8]=S.elements[6],I[9]=S.elements[7],I[10]=S.elements[8],I[11]=0):ArrayBuffer.isView(S)?I.set(new S.constructor(S.buffer,S.byteOffset,I.length)):S.toArray(I,T)}function b(S,I,T,C){let w=S.value,N=I+"_"+T;if(C[N]===void 0)return typeof w=="number"||typeof w=="boolean"?C[N]=w:ArrayBuffer.isView(w)?C[N]=w.slice():C[N]=w.clone(),!0;{let F=C[N];if(typeof w=="number"||typeof w=="boolean"){if(F!==w)return C[N]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(F.equals(w)===!1)return F.copy(w),!0}}return!1}function y(S){let I=S.uniforms,T=0,C=16;for(let N=0,F=I.length;N<F;N++){let U=Array.isArray(I[N])?I[N]:[I[N]];for(let G=0,H=U.length;G<H;G++){let k=U[G],W=Array.isArray(k.value)?k.value:[k.value];for(let J=0,B=W.length;J<B;J++){let K=W[J],j=v(K),rt=T%C,Z=rt%j.boundary,dt=rt+Z;T+=Z,dt!==0&&C-dt<j.storage&&(T+=C-dt),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=T,T+=j.storage}}}let w=T%C;return w>0&&(T+=C-w),S.__size=T,S.__cache={},this}function v(S){let I={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(I.boundary=4,I.storage=4):S.isVector2?(I.boundary=8,I.storage=8):S.isVector3||S.isColor?(I.boundary=16,I.storage=12):S.isVector4?(I.boundary=16,I.storage=16):S.isMatrix3?(I.boundary=48,I.storage=48):S.isMatrix4?(I.boundary=64,I.storage=64):S.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(I.boundary=16,I.storage=S.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",S),I}function A(S){let I=S.target;I.removeEventListener("dispose",A);let T=l.indexOf(I.__bindingPointIndex);l.splice(T,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete a[I.id]}function E(){for(let S in s)n.deleteBuffer(s[S]);l=[],s={},a={}}return{bind:h,update:f,dispose:E}}function Sb(){return yi===null&&(yi=new al(Mb,16,16,ts,ai),yi.name="DFG_LUT",yi.minFilter=pn,yi.magFilter=pn,yi.wrapS=pi,yi.wrapT=pi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Fg,Ug,Bg,kg,zg,Vg,Hg,Gg,Xg,Wg,Yg,$g,qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,_x,vx,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,Bx,kx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,_y,vy,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,By,ky,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,me,zt,_i,mc,g_,Op,Mr,M_,S_,w_,Qo,dp,hu,uu,fu,du,E_,As,xc,yc,F_,Fp,gu,Up,Bp,kp,xp,yp,_p,vp,bp,xu,yu,_u,pu,Sr,Ev,Tv,wp,Iv,gc,Fv,Uv,kv,Vv,Gv,Wv,$v,jv,bu,Mu,rb,cb,hb,ub,fb,Np,ta,mu,xb,yb,Su,wu,_b,zp,Mb,yi,_c,na=le(()=>{cu();cu();Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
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
#endif`,Dx=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,jy=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Fg,alphahash_pars_fragment:Ug,alphamap_fragment:Bg,alphamap_pars_fragment:kg,alphatest_fragment:zg,alphatest_pars_fragment:Vg,aomap_fragment:Hg,aomap_pars_fragment:Gg,batching_pars_vertex:Xg,batching_vertex:Wg,begin_vertex:Yg,beginnormal_vertex:$g,bsdfs:qg,iridescence_fragment:Zg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:tx,color_fragment:ex,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,cube_uv_reflection_fragment:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:fx,colorspace_pars_fragment:dx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Cx,envmap_vertex:yx,fog_vertex:_x,fog_pars_vertex:vx,fog_fragment:bx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:wx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Tx,lights_pars_begin:Ax,lights_toon_fragment:Px,lights_toon_pars_fragment:Ix,lights_phong_fragment:Rx,lights_phong_pars_fragment:Lx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Dx,lights_fragment_begin:Ox,lights_fragment_maps:Fx,lights_fragment_end:Ux,lightprobes_pars_fragment:Bx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Hx,map_fragment:Gx,map_pars_fragment:Xx,map_particle_fragment:Wx,map_particle_pars_fragment:Yx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:qx,morphinstance_vertex:Zx,morphcolor_vertex:Jx,morphnormal_vertex:jx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Qx,normal_fragment_begin:ty,normal_fragment_maps:ey,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:by,skinbase_vertex:My,skinning_pars_vertex:Sy,skinning_vertex:wy,skinnormal_vertex:Ey,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Cy,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Ry,uv_pars_fragment:Ly,uv_pars_vertex:Ny,uv_vertex:Dy,worldpos_vertex:Oy,background_vert:Fy,background_frag:Uy,backgroundCube_vert:By,backgroundCube_frag:ky,cube_vert:zy,cube_frag:Vy,depth_vert:Hy,depth_frag:Gy,distance_vert:Xy,distance_frag:Wy,equirect_vert:Yy,equirect_frag:$y,linedashed_vert:qy,linedashed_frag:Zy,meshbasic_vert:Jy,meshbasic_frag:jy,meshlambert_vert:Ky,meshlambert_frag:Qy,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:f_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},zt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new tt},probesMax:{value:new tt},probesResolution:{value:new tt}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},_i={basic:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:bn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:bn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:bn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new oe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:bn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:bn([zt.points,zt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:bn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:bn([zt.common,zt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:bn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:bn([zt.sprite,zt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:bn([zt.common,zt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:bn([zt.lights,zt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};_i.physical={uniforms:bn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};mc={r:0,b:0,g:0},g_=new Oe,Op=new de;Op.set(-1,0,0,0,1,0,0,0,1);Mr=4,M_=6,S_=20,w_=256,Qo=new pr,dp=new oe,hu=null,uu=0,fu=0,du=!1,E_=new tt,As=new tt,xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,a={}){let{size:l=256,position:o=E_}=a;hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,o),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=du,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:ai,format:Xn,colorSpace:xo,depthBuffer:!1},s=pp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(t,e,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=T_(a)),this._blurMaterial=C_(a,t,e),this._ggxMaterial=A_(a,t,e)}return s}_compileMaterial(t){let e=new Ae(new Ge,t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,i,s,a){let h=new _n(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,x=g.toneMapping;g.getClearColor(dp),g.toneMapping=si,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ae(new Gi,new Fn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,y=b.material,v=!1,A=t.background;A?A.isColor&&(y.color.copy(A),t.background=null,v=!0):(y.color.copy(dp),v=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(h.up.set(0,f[E],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x+d[E],a.y,a.z)):S===1?(h.up.set(0,0,f[E]),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y+d[E],a.z)):(h.up.set(0,f[E],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y,a.z+d[E]));let I=this._cubeSize;br(s,S*I,E>2?I:0,I,I),g.setRenderTarget(s),v&&g.render(b,h),g.render(t,h)}g.toneMapping=x,g.autoClear=p,t.background=A}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ji||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());let a=s?this._cubemapMaterial:this._equirectMaterial,l=this._lodMeshes[0];l.material=a;let o=a.uniforms;o.envMap.value=t;let h=this._cubeSize;br(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(l,Qo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,a=this._pingPongRenderTarget,l=this._ggxMaterial,o=this._lodMeshes[i];o.material=l;let h=l.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(f*f-d*d),p=f*1.25,x=g*p,{_lodMax:_}=this,b=this._sizeLods[i],y=3*b*(i>_-Mr?i-_+Mr:0),v=4*(this._cubeSize-b);h.envMap.value=t.texture,h.roughness.value=x,h.mipInt.value=_-e,br(a,y,v,3*b,2*b),s.setRenderTarget(a),s.render(o,Qo),h.envMap.value=a.texture,h.roughness.value=0,h.mipInt.value=_-i,br(t,y,v,3*b,2*b),s.setRenderTarget(t),s.render(o,Qo)}_blur(t,e,i,s){let a=this._pingPongRenderTarget,l=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,i,l),this._blurPass(a,t,i,i,l)}_blurPass(t,e,i,s,a){let l=this._renderer,o=this._blurMaterial,h=this._lodMeshes[s];h.material=o;let f=o.uniforms;f.envMap.value=t.texture,f.sigma.value=a,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],g=3*d*(s>this._lodMax-Mr?s-this._lodMax+Mr:0),p=4*(this._cubeSize-d);br(e,g,p,3*d,2*d),l.setRenderTarget(e),l.render(h,Qo)}};yc=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),a=new Un({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:xi});a.uniforms.tEquirect.value=e;let l=new Ae(s,a),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=pn),new El(1,10,this).update(t,l),e.minFilter=o,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,s);t.setRenderTarget(a)}};F_={[zh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};Fp=new wn,gu=new Hi(1,1),Up=new bo,Bp=new rl,kp=new Ao,xp=[],yp=[],_p=new Float32Array(16),vp=new Float32Array(9),bp=new Float32Array(4);xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let a=0,l=s.length;a!==l;++a){let o=s[a];o.setValue(t,e[o.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;Sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let o=t.getActiveUniform(e,l),h=t.getUniformLocation(e,o.name);wv(o,h,this)}let s=[],a=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(l):a.push(l);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,i,s){let a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,l=e.length;a!==l;++a){let o=e[a],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,a=t.length;s!==a;++s){let l=t[s];l.id in e&&i.push(l)}return i}};Ev=37297,Tv=0;wp=new de;Iv={[zh]:"Linear",[Vh]:"Reinhard",[Hh]:"Cineon",[Gh]:"ACESFilmic",[Wh]:"AgX",[Yh]:"Neutral",[Xh]:"Custom"};gc=new tt;Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;Uv=new Map;kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Vv={[Xo]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};Gv={[ji]:"ENVMAP_TYPE_CUBE",[ws]:"ENVMAP_TYPE_CUBE",[Wo]:"ENVMAP_TYPE_CUBE_UV"};Wv={[ws]:"ENVMAP_MODE_REFRACTION"};$v={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};jv=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mu(t),e.set(t,i)),i}},Mu=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};rb=0;cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`,ub=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],fb=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Np=new Oe,ta=new tt,mu=new tt;xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:xb,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends ei{constructor(t,e){super();let i=this,s=null,a=1,l=null,o="local-floor",h=1,f=null,d=null,g=null,p=null,x=null,_=null,b=typeof XRWebGLBinding<"u",y=new Su,v={},A=e.getContextAttributes(),E=null,S=null,I=[],T=[],C=new jt,w=null,N=null,F=new _n;F.viewport=new Ye;let U=new _n;U.viewport=new Ye;let G=[F,U],H=new Tl,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let gt=I[ut];return gt===void 0&&(gt=new cr,I[ut]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ut){let gt=I[ut];return gt===void 0&&(gt=new cr,I[ut]=gt),gt.getGripSpace()},this.getHand=function(ut){let gt=I[ut];return gt===void 0&&(gt=new cr,I[ut]=gt),gt.getHandSpace()};function J(ut){let gt=T.indexOf(ut.inputSource);if(gt===-1)return;let kt=I[gt];kt!==void 0&&(kt.update(ut.inputSource,ut.frame,f||l),kt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let ut=0;ut<I.length;ut++){let gt=T[ut];gt!==null&&(T[ut]=null,I[ut].disconnect(gt))}k=null,W=null,y.reset();for(let ut in v)delete v[ut];if(t.setRenderTarget(E),x=null,p=null,g=null,s=null,S=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),N!==null){let ut=N.camera;ut.fov=N.fov,ut.zoom=N.zoom,ut.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){a=ut,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(ut){f=ut},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,ee=null,Bt=null;A.depth&&(Bt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=A.stencil?Qi:mi,ee=A.stencil?vr:ri);let he={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:a};g=this.getBinding(),p=g.createProjectionLayer(he),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Pn(p.textureWidth,p.textureHeight,{format:Xn,type:In,depthTexture:new Hi(p.textureWidth,p.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let kt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Pn(x.framebufferWidth,x.framebufferHeight,{format:Xn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(h),f=null,l=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(ut){for(let gt=0;gt<ut.removed.length;gt++){let kt=ut.removed[gt],ee=T.indexOf(kt);ee>=0&&(T[ee]=null,I[ee].disconnect(kt))}for(let gt=0;gt<ut.added.length;gt++){let kt=ut.added[gt],ee=T.indexOf(kt);if(ee===-1){for(let he=0;he<I.length;he++)if(he>=T.length){T.push(kt),ee=he;break}else if(T[he]===null){T[he]=kt,ee=he;break}if(ee===-1)break}let Bt=I[ee];Bt&&Bt.connect(kt)}}let j=new tt,rt=new tt;function Z(ut,gt,kt){j.setFromMatrixPosition(gt.matrixWorld),rt.setFromMatrixPosition(kt.matrixWorld);let ee=j.distanceTo(rt),Bt=gt.projectionMatrix.elements,he=kt.projectionMatrix.elements,_e=Bt[14]/(Bt[10]-1),ae=Bt[14]/(Bt[10]+1),pe=(Bt[9]+1)/Bt[5],Me=(Bt[9]-1)/Bt[5],ue=(Bt[8]-1)/Bt[0],Pe=(he[8]+1)/he[0],Le=_e*ue,qe=_e*Pe,Ue=ee/(-ue+Pe),Xe=Ue*-ue;if(gt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(Xe),ut.translateZ(Ue),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Bt[10]===-1)ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let nt=_e+Ue,Qe=ae+Ue,Ee=Le-Xe,z=qe+(ee-Xe),R=pe*ae/Qe*nt,ot=Me*ae/Qe*nt;ut.projectionMatrix.makePerspective(Ee,z,R,ot,nt,Qe),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function dt(ut,gt){gt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(gt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let gt=ut.near,kt=ut.far;y.texture!==null&&(y.depthNear>0&&(gt=y.depthNear),y.depthFar>0&&(kt=y.depthFar)),H.near=U.near=F.near=gt,H.far=U.far=F.far=kt,(k!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),k=H.near,W=H.far),H.layers.mask=ut.layers.mask|6,F.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let ee=ut.parent,Bt=H.cameras;dt(H,ee);for(let he=0;he<Bt.length;he++)dt(Bt[he],ee);Bt.length===2?Z(H,F,U):H.projectionMatrix.copy(F.projectionMatrix),N===null&&ut.isPerspectiveCamera&&(N={camera:ut,fov:ut.fov,zoom:ut.zoom}),St(ut,H,ee)};function St(ut,gt,kt){kt===null?ut.matrix.copy(gt.matrixWorld):(ut.matrix.copy(kt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(gt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=or*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&x===null))return h},this.setFoveation=function(ut){h=ut,p!==null&&(p.fixedFoveation=ut),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ut)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(H)},this.getCameraTexture=function(ut){return v[ut]};let Gt=null;function Wt(ut,gt){if(d=gt.getViewerPose(f||l),_=gt,d!==null){let kt=d.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let ee=!1;kt.length!==H.cameras.length&&(H.cameras.length=0,ee=!0);for(let ae=0;ae<kt.length;ae++){let pe=kt[ae],Me=null;if(x!==null)Me=x.getViewport(pe);else{let Pe=g.getViewSubImage(p,pe);Me=Pe.viewport,ae===0&&(t.setRenderTargetTextures(S,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(S))}let ue=G[ae];ue===void 0&&(ue=new _n,ue.layers.enable(ae),ue.viewport=new Ye,G[ae]=ue),ue.matrix.fromArray(pe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(pe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Me.x,Me.y,Me.width,Me.height),ae===0&&(H.matrix.copy(ue.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ee===!0&&H.cameras.push(ue)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let ae=g.getDepthInformation(kt[0]);ae&&ae.isValid&&ae.texture&&y.init(ae,s.renderState)}if(Bt&&Bt.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let ae=0;ae<kt.length;ae++){let pe=kt[ae].camera;if(pe){let Me=v[pe];Me||(Me=new Po,v[pe]=Me);let ue=g.getCameraImage(pe);Me.sourceTexture=ue}}}}for(let kt=0;kt<I.length;kt++){let ee=T[kt],Bt=I[kt];ee!==null&&Bt!==void 0&&Bt.update(ee,gt,f||l)}Gt&&Gt(ut,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),_=null}let te=new Dp;te.setAnimationLoop(Wt),this.setAnimationLoop=function(ut){Gt=ut},this.dispose=function(){}}},_b=new Oe,zp=new de;zp.set(-1,0,0,0,1,0,0,0,1);Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;_c=class{constructor(t={}){let{canvas:e=tp(),context:i=null,depth:s=!0,stencil:a=!1,alpha:l=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=In}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=l;let b=x,y=new Set([Ol,Dl,Nl]),v=new Set([In,ri,_r,vr,Rl,Ll]),A=new Uint32Array(4),E=new Int32Array(4),S=new tt,I=null,T=null,C=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,U=!1,G=null,H=null,k=null,W=null;this._outputColorSpace=Sn;let J=0,B=0,K=null,j=-1,rt=null,Z=new Ye,dt=new Ye,St=null,Gt=new oe(0),Wt=0,te=e.width,ut=e.height,gt=1,kt=null,ee=null,Bt=new Ye(0,0,te,ut),he=new Ye(0,0,te,ut),_e=!1,ae=new ur,pe=!1,Me=!1,ue=new Oe,Pe=new tt,Le=new Ye,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Xe(){return K===null?gt:1}let nt=i;function Qe(L,$){return e.getContext(L,$)}let Ee,z,R,ot,ft,mt,At,Rt,xt,Mt,Nt,q,Dt,Lt,Yt,Qt,se,et,Ct,vt,Pt,Ot,wt;try{let L={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Re,!1),e.addEventListener("webglcontextrestored",Te,!1),e.addEventListener("webglcontextcreationerror",mn,!1),nt===null){let $="webgl2";if(nt=Qe($,L),nt===null)throw Qe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(L){throw e.removeEventListener("webglcontextlost",Re,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),ie("WebGLRenderer: "+L.message),L}function Zt(){Ee=new I_(nt),Ee.init(),Pt=new gb(nt,Ee),z=new v_(nt,Ee,t,Pt),R=new pb(nt,Ee),z.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),H=nt.createFramebuffer(),k=nt.createFramebuffer(),W=nt.createFramebuffer(),ot=new N_(nt),ft=new tb,mt=new mb(nt,Ee,R,ft,z,Pt,ot),At=new P_(F),Rt=new Og(nt),Ot=new y_(nt,Rt),xt=new R_(nt,Rt,ot,Ot),Mt=new O_(nt,xt,Rt,Ot,ot),et=new D_(nt,z,mt),Yt=new b_(ft),Nt=new Qv(F,At,Ee,z,Ot,Yt),q=new vb(F,ft),Dt=new nb,Lt=new lb(Ee),se=new x_(F,At,R,Mt,_,h),Qt=new db(F,Mt,z),wt=new bb(nt,ot,z,R),Ct=new __(nt,Ee,ot),vt=new L_(nt,Ee,ot),ot.programs=Nt.programs,F.capabilities=z,F.extensions=Ee,F.properties=ft,F.renderLists=Dt,F.shadowMap=Qt,F.state=R,F.info=ot}b!==In&&(N=new U_(b,e.width,e.height,o,s,a));let Vt=new wu(F,nt);this.xr=Vt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let L=Ee.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ee.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(L){L!==void 0&&(gt=L,this.setSize(te,ut,!1))},this.getSize=function(L){return L.set(te,ut)},this.setSize=function(L,$,at=!0){if(Vt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}te=L,ut=$,e.width=Math.floor(L*gt),e.height=Math.floor($*gt),at===!0&&(e.style.width=L+"px",e.style.height=$+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(te*gt,ut*gt).floor()},this.setDrawingBufferSize=function(L,$,at){te=L,ut=$,gt=at,e.width=Math.floor(L*at),e.height=Math.floor($*at),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(b===In){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Z)},this.getViewport=function(L){return L.copy(Bt)},this.setViewport=function(L,$,at,it){L.isVector4?Bt.set(L.x,L.y,L.z,L.w):Bt.set(L,$,at,it),R.viewport(Z.copy(Bt).multiplyScalar(gt).round())},this.getScissor=function(L){return L.copy(he)},this.setScissor=function(L,$,at,it){L.isVector4?he.set(L.x,L.y,L.z,L.w):he.set(L,$,at,it),R.scissor(dt.copy(he).multiplyScalar(gt).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(L){R.setScissorTest(_e=L)},this.setOpaqueSort=function(L){kt=L},this.setTransparentSort=function(L){ee=L},this.getClearColor=function(L){return L.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,at=!0){let it=0;if(L){let lt=!1;if(K!==null){let It=K.texture.format;lt=y.has(It)}if(lt){let It=K.texture.type,Tt=v.has(It),Ft=se.getClearColor(),$t=se.getClearAlpha(),Jt=Ft.r,Ut=Ft.g,xe=Ft.b;Tt?(A[0]=Jt,A[1]=Ut,A[2]=xe,A[3]=$t,nt.clearBufferuiv(nt.COLOR,0,A)):(E[0]=Jt,E[1]=Ut,E[2]=xe,E[3]=$t,nt.clearBufferiv(nt.COLOR,0,E))}else it|=nt.COLOR_BUFFER_BIT}$&&(it|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(it|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&nt.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),G=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Re,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),se.dispose(),Dt.dispose(),Lt.dispose(),ft.dispose(),At.dispose(),Mt.dispose(),Ot.dispose(),wt.dispose(),Nt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",We),Vt.removeEventListener("sessionend",os),zn.stop()};function Re(L){L.preventDefault(),vo("WebGLRenderer: Context Lost."),U=!0}function Te(){vo("WebGLRenderer: Context Restored."),U=!1;let L=ot.autoReset,$=Qt.enabled,at=Qt.autoUpdate,it=Qt.needsUpdate,lt=Qt.type;Zt(),ot.autoReset=L,Qt.enabled=$,Qt.autoUpdate=at,Qt.needsUpdate=it,Qt.type=lt}function mn(L){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function An(L){let $=L.target;$.removeEventListener("dispose",An),ss($)}function ss(L){Ls(L),ft.remove(L)}function Ls(L){let $=ft.get(L).programs;$!==void 0&&($.forEach(function(at){Nt.releaseProgram(at)}),L.isShaderMaterial&&Nt.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,at,it,lt,It){$===null&&($=qe);let Tt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Ft=Xt(L,$,at,it,lt);R.setMaterial(it,Tt);let $t=at.index,Jt=1;if(it.wireframe===!0){if($t=xt.getWireframeAttribute(at),$t===void 0)return;Jt=2}let Ut=at.drawRange,xe=at.attributes.position,qt=Ut.start*Jt,Ie=(Ut.start+Ut.count)*Jt;It!==null&&(qt=Math.max(qt,It.start*Jt),Ie=Math.min(Ie,(It.start+It.count)*Jt)),$t!==null?(qt=Math.max(qt,0),Ie=Math.min(Ie,$t.count)):xe!=null&&(qt=Math.max(qt,0),Ie=Math.min(Ie,xe.count));let je=Ie-qt;if(je<0||je===1/0)return;Ot.setup(lt,it,Ft,at,$t);let Be,r=Ct;if($t!==null&&(Be=Rt.get($t),r=vt,r.setIndex(Be)),lt.isMesh)it.wireframe===!0?(R.setLineWidth(it.wireframeLinewidth*Xe()),r.setMode(nt.LINES)):r.setMode(nt.TRIANGLES);else if(lt.isLine){let c=it.linewidth;c===void 0&&(c=1),R.setLineWidth(c*Xe()),lt.isLineSegments?r.setMode(nt.LINES):lt.isLineLoop?r.setMode(nt.LINE_LOOP):r.setMode(nt.LINE_STRIP)}else lt.isPoints?r.setMode(nt.POINTS):lt.isSprite&&r.setMode(nt.TRIANGLES);if(lt.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))r.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let c=lt._multiDrawStarts,u=lt._multiDrawCounts,m=lt._multiDrawCount,M=$t?Rt.get($t).bytesPerElement:1,P=ft.get(it).currentProgram.getUniforms();for(let O=0;O<m;O++)P.setValue(nt,"_gl_DrawID",O),r.render(c[O]/M,u[O])}else if(lt.isInstancedMesh)r.renderInstances(qt,je,lt.count);else if(at.isInstancedBufferGeometry){let c=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,u=Math.min(at.instanceCount,c);r.renderInstances(qt,je,u)}else r.render(qt,je)};function kn(L,$,at,it){G!==null&&L.isNodeMaterial&&G.setObject(it,L),pe===!0&&Yt.setState(L,at,!1),L.transparent===!0&&L.side===vn&&L.forceSinglePass===!1?(L.side=Tn,L.needsUpdate=!0,ht(L,$,it),L.side=Ji,L.needsUpdate=!0,ht(L,$,it),L.side=vn):ht(L,$,it)}this.compile=function(L,$,at=null){at===null&&(at=L),G!==null&&G.renderStart(L,$,at),T=Lt.get(at),T.init($),w.push(T),at.traverseVisible(function(lt){lt.isLight&&lt.layers.test($.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),L!==at&&L.traverseVisible(function(lt){lt.isLight&&lt.layers.test($.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),Me=this.localClippingEnabled,pe=Yt.init(this.clippingPlanes,Me),pe===!0&&Yt.setGlobalState(this.clippingPlanes,$),G!==null&&Qt.render(T.state.shadowsArray,at,$);let it=new Set;return L.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let It=lt.material;if(It)if(Array.isArray(It))for(let Tt=0;Tt<It.length;Tt++){let Ft=It[Tt];kn(Ft,at,$,lt),it.add(Ft)}else kn(It,at,$,lt),it.add(It)}),T=w.pop(),G!==null&&G.renderEnd(),it},this.compileAsync=function(L,$,at=null){let it=this.compile(L,$,at);return new Promise(lt=>{function It(){if(it.forEach(function(Tt){let $t=ft.get(Tt).currentProgram;($t===void 0||$t.isReady())&&it.delete(Tt)}),it.size===0){lt(L);return}setTimeout(It,10)}Ee.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let rs=null;function Ir(L){rs&&rs(L)}function We(){zn.stop()}function os(){zn.start()}let zn=new Dp;zn.setAnimationLoop(Ir),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(L){rs=L,Vt.setAnimationLoop(L),L===null?zn.stop():zn.start()},Vt.addEventListener("sessionstart",We),Vt.addEventListener("sessionend",os),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(L,$);let at=Vt.enabled===!0&&Vt.isPresenting===!0,it=N!==null&&(K===null||at)&&N.begin(F,K);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera($),$=Vt.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,$,K),T=Lt.get(L,w.length),T.init($),T.state.textureUnits=mt.getTextureUnits(),w.push(T),ue.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ae.setFromProjectionMatrix(ue,ti,$.reversedDepth),Me=this.localClippingEnabled,pe=Yt.init(this.clippingPlanes,Me),I=Dt.get(L,C.length),I.init(),C.push(I),Vt.enabled===!0&&Vt.isPresenting===!0){let Tt=F.xr.getDepthSensingMesh();Tt!==null&&as(Tt,$,-1/0,F.sortObjects)}as(L,$,0,F.sortObjects),I.finish(),G!==null&&G.updateLights(T.state.lightsArray),F.sortObjects===!0&&I.sort(kt,ee),Ue=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,Ue&&se.addToRenderList(I,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pe===!0&&Yt.beginShadows();let lt=T.state.shadowsArray;if(Qt.render(lt,L,$),pe===!0&&Yt.endShadows(),(it&&N.hasRenderPass())===!1){let Tt=I.opaque,Ft=I.transmissive;if(T.setupLights(),$.isArrayCamera){let $t=$.cameras;if(Ft.length>0)for(let Jt=0,Ut=$t.length;Jt<Ut;Jt++){let xe=$t[Jt];qn(Tt,Ft,L,xe)}Ue&&se.render(L);for(let Jt=0,Ut=$t.length;Jt<Ut;Jt++){let xe=$t[Jt];Ns(I,L,xe,xe.viewport)}}else Ft.length>0&&qn(Tt,Ft,L,$),Ue&&se.render(L),Ns(I,L,$)}K!==null&&B===0&&(mt.updateMultisampleRenderTarget(K),mt.updateRenderTargetMipmap(K)),it&&N.end(F),L.isScene===!0&&L.onAfterRender(F,L,$),Ot.resetDefaultState(),j=-1,rt=null,w.pop(),w.length>0?(T=w[w.length-1],mt.setTextureUnits(T.state.textureUnits),pe===!0&&Yt.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?I=C[C.length-1]:I=null,G!==null&&G.renderEnd()};function as(L,$,at,it){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)at=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLightProbeGrid)T.pushLightProbeGrid(L);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(ae)){it&&Le.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ue);let Tt=Mt.update(L),Ft=L.material;Ft.visible&&I.push(L,Tt,Ft,at,Le.z,null,$)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(ae))){let Tt=Mt.update(L),Ft=L.material;if(it&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Le.copy(L.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Le.copy(Tt.boundingSphere.center)),Le.applyMatrix4(L.matrixWorld).applyMatrix4(ue)),Array.isArray(Ft)){let $t=Tt.groups;for(let Jt=0,Ut=$t.length;Jt<Ut;Jt++){let xe=$t[Jt],qt=Ft[xe.materialIndex];qt&&qt.visible&&I.push(L,Tt,qt,at,Le.z,xe,$)}}else Ft.visible&&I.push(L,Tt,Ft,at,Le.z,null,$)}}let It=L.children;for(let Tt=0,Ft=It.length;Tt<Ft;Tt++)as(It[Tt],$,at,it)}function Ns(L,$,at,it){let{opaque:lt,transmissive:It,transparent:Tt}=L;T.setupLightsView(at),pe===!0&&Yt.setGlobalState(F.clippingPlanes,at),it&&R.viewport(Z.copy(it)),lt.length>0&&D(lt,$,at),It.length>0&&D(It,$,at),Tt.length>0&&D(Tt,$,at),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function qn(L,$,at,it){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[it.id]===void 0){let qt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[it.id]=new Pn(1,1,{generateMipmaps:!0,type:qt?ai:In,minFilter:Ki,samples:Math.max(4,z.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let It=T.state.transmissionRenderTarget[it.id],Tt=it.viewport||Z;It.setSize(Tt.z*F.transmissionResolutionScale,Tt.w*F.transmissionResolutionScale);let Ft=F.getRenderTarget(),$t=F.getActiveCubeFace(),Jt=F.getActiveMipmapLevel();F.setRenderTarget(It),F.getClearColor(Gt),Wt=F.getClearAlpha(),Wt<1&&F.setClearColor(16777215,.5),F.clear(),Ue&&se.render(at);let Ut=F.toneMapping;F.toneMapping=si;let xe=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),T.setupLightsView(it),pe===!0&&Yt.setGlobalState(F.clippingPlanes,it),D(L,at,it),mt.updateMultisampleRenderTarget(It),mt.updateRenderTargetMipmap(It),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ie=0,je=$.length;Ie<je;Ie++){let Be=$[Ie],{object:r,geometry:c,material:u,group:m}=Be;if(u.side===vn&&r.layers.test(it.layers)){let M=u.side;u.side=Tn,u.needsUpdate=!0,V(r,at,it,c,u,m),u.side=M,u.needsUpdate=!0,qt=!0}}qt===!0&&(mt.updateMultisampleRenderTarget(It),mt.updateRenderTargetMipmap(It))}F.setRenderTarget(Ft,$t,Jt),F.setClearColor(Gt,Wt),xe!==void 0&&(it.viewport=xe),F.toneMapping=Ut}function D(L,$,at){let it=$.isScene===!0?$.overrideMaterial:null;for(let lt=0,It=L.length;lt<It;lt++){let Tt=L[lt],{object:Ft,geometry:$t,group:Jt}=Tt,Ut=Tt.material;Ut.allowOverride===!0&&it!==null&&(Ut=it),Ft.layers.test(at.layers)&&V(Ft,$,at,$t,Ut,Jt)}}function V(L,$,at,it,lt,It){G!==null&&lt.isNodeMaterial&&G.setObject(L,lt),L.onBeforeRender(F,$,at,it,lt,It),L.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),lt.onBeforeRender(F,$,at,it,L,It),lt.transparent===!0&&lt.side===vn&&lt.forceSinglePass===!1?(lt.side=Tn,lt.needsUpdate=!0,F.renderBufferDirect(at,$,it,lt,L,It),lt.side=Ji,lt.needsUpdate=!0,F.renderBufferDirect(at,$,it,lt,L,It),lt.side=vn):F.renderBufferDirect(at,$,it,lt,L,It),L.onAfterRender(F,$,at,it,lt,It)}function ht(L,$,at){$.isScene!==!0&&($=qe);let it=ft.get(L),lt=T.state.lights,It=T.state.shadowsArray,Tt=lt.state.version,Ft=Nt.getParameters(L,lt.state,It,$,at,T.state.lightProbeGridArray),$t=Nt.getProgramCacheKey(Ft),Jt=it.programs;it.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,it.fog=$.fog;let Ut=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;it.envMap=At.get(L.envMap||it.environment,Ut),it.envMapRotation=it.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,Jt===void 0&&(L.addEventListener("dispose",An),Jt=new Map,it.programs=Jt);let xe=Jt.get($t);if(xe!==void 0){if(it.currentProgram===xe&&it.lightsStateVersion===Tt)return Q(L,Ft),xe}else Ft.uniforms=Nt.getUniforms(L),G!==null&&L.isNodeMaterial&&G.build(L,at,Ft),L.onBeforeCompile(Ft,F),xe=Nt.acquireProgram(Ft,$t),Jt.set($t,xe),it.uniforms=Ft.uniforms;let qt=it.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qt.clippingPlanes=Yt.uniform),Q(L,Ft),it.needsLights=yt(L),it.lightsStateVersion=Tt,it.needsLights&&(qt.ambientLightColor.value=lt.state.ambient,qt.lightProbe.value=lt.state.probe,qt.sunLights.value=lt.state.sun,qt.sunLightShadows.value=lt.state.sunShadow,qt.directionalLights.value=lt.state.directional,qt.directionalLightShadows.value=lt.state.directionalShadow,qt.spotLights.value=lt.state.spot,qt.spotLightShadows.value=lt.state.spotShadow,qt.rectAreaLights.value=lt.state.rectArea,qt.ltc_1.value=lt.state.rectAreaLTC1,qt.ltc_2.value=lt.state.rectAreaLTC2,qt.pointLights.value=lt.state.point,qt.pointLightShadows.value=lt.state.pointShadow,qt.hemisphereLights.value=lt.state.hemi,qt.sunShadowMatrix.value=lt.state.sunShadowMatrix,qt.sunShadowCascade.value=lt.state.sunShadowCascade,qt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,qt.spotLightMatrix.value=lt.state.spotLightMatrix,qt.spotLightMap.value=lt.state.spotLightMap,qt.pointShadowMatrix.value=lt.state.pointShadowMatrix),it.lightProbeGrid=T.state.lightProbeGridArray.length>0,it.currentProgram=xe,it.uniformsList=null,xe}function ct(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Sr.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function Q(L,$){let at=ft.get(L);at.outputColorSpace=$.outputColorSpace,at.batching=$.batching,at.batchingColor=$.batchingColor,at.instancing=$.instancing,at.instancingColor=$.instancingColor,at.instancingMorph=$.instancingMorph,at.skinning=$.skinning,at.morphTargets=$.morphTargets,at.morphNormals=$.morphNormals,at.morphColors=$.morphColors,at.morphTargetsCount=$.morphTargetsCount,at.numClippingPlanes=$.numClippingPlanes,at.numIntersection=$.numClipIntersection,at.vertexAlphas=$.vertexAlphas,at.vertexTangents=$.vertexTangents,at.toneMapping=$.toneMapping}function pt(L,$){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;S.setFromMatrixPosition($.matrixWorld);for(let at=0,it=L.length;at<it;at++){let lt=L[at];if(lt.texture!==null&&lt.boundingBox.containsPoint(S))return lt}return null}function Xt(L,$,at,it,lt){$.isScene!==!0&&($=qe),mt.resetTextureUnits();let It=$.fog,Tt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?$.environment:null,Ft=K===null?F.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:we.workingColorSpace,$t=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Jt=At.get(it.envMap||Tt,$t),Ut=it.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,xe=!!at.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),qt=!!at.morphAttributes.position,Ie=!!at.morphAttributes.normal,je=!!at.morphAttributes.color,Be=si;it.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Be=F.toneMapping);let r=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,c=r!==void 0?r.length:0,u=ft.get(it),m=T.state.lights;if(pe===!0&&(Me===!0||L!==rt)){let Et=L===rt&&it.id===j;Yt.setState(it,L,Et)}let M=!1;it.version===u.__version?(u.needsLights&&u.lightsStateVersion!==m.state.version||u.outputColorSpace!==Ft||lt.isBatchedMesh&&u.batching===!1||!lt.isBatchedMesh&&u.batching===!0||lt.isBatchedMesh&&u.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&u.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&u.instancing===!1||!lt.isInstancedMesh&&u.instancing===!0||lt.isSkinnedMesh&&u.skinning===!1||!lt.isSkinnedMesh&&u.skinning===!0||lt.isInstancedMesh&&u.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&u.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&u.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&u.instancingMorph===!1&&lt.morphTexture!==null||u.envMap!==Jt||it.fog===!0&&u.fog!==It||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==Yt.numPlanes||u.numIntersection!==Yt.numIntersection)||u.vertexAlphas!==Ut||u.vertexTangents!==xe||u.morphTargets!==qt||u.morphNormals!==Ie||u.morphColors!==je||u.toneMapping!==Be||u.morphTargetsCount!==c||!!u.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(M=!0):(M=!0,u.__version=it.version);let P=u.currentProgram;M===!0&&(P=ht(it,$,lt),G&&it.isNodeMaterial&&G.onUpdateProgram(it,P,u));let O=!1,X=!1,Y=!1,st=P.getUniforms(),bt=u.uniforms;if(R.useProgram(P.program)&&(O=!0,X=!0,Y=!0),it.id!==j&&(j=it.id,X=!0),u.needsLights){let Et=pt(T.state.lightProbeGridArray,lt);u.lightProbeGrid!==Et&&(u.lightProbeGrid=Et,X=!0)}if(O||rt!==L){R.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),st.setValue(nt,"projectionMatrix",L.projectionMatrix),st.setValue(nt,"viewMatrix",L.matrixWorldInverse);let Kt=st.map.cameraPosition;Kt!==void 0&&Kt.setValue(nt,Pe.setFromMatrixPosition(L.matrixWorld)),z.logarithmicDepthBuffer&&st.setValue(nt,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&st.setValue(nt,"isOrthographic",L.isOrthographicCamera===!0),rt!==L&&(rt=L,X=!0,Y=!0)}if(u.needsLights&&(m.state.sunShadowMap.length>0&&st.setValue(nt,"sunShadowMap",m.state.sunShadowMap,mt),m.state.directionalShadowMap.length>0&&st.setValue(nt,"directionalShadowMap",m.state.directionalShadowMap,mt),m.state.spotShadowMap.length>0&&st.setValue(nt,"spotShadowMap",m.state.spotShadowMap,mt),m.state.pointShadowMap.length>0&&st.setValue(nt,"pointShadowMap",m.state.pointShadowMap,mt)),lt.isSkinnedMesh){st.setOptional(nt,lt,"bindMatrix"),st.setOptional(nt,lt,"bindMatrixInverse");let Et=lt.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),st.setValue(nt,"boneTexture",Et.boneTexture,mt))}lt.isBatchedMesh&&(st.setOptional(nt,lt,"batchingTexture"),st.setValue(nt,"batchingTexture",lt._matricesTexture,mt),st.setOptional(nt,lt,"batchingIdTexture"),st.setValue(nt,"batchingIdTexture",lt._indirectTexture,mt),st.setOptional(nt,lt,"batchingColorTexture"),lt._colorsTexture!==null&&st.setValue(nt,"batchingColorTexture",lt._colorsTexture,mt));let _t=at.morphAttributes;if((_t.position!==void 0||_t.normal!==void 0||_t.color!==void 0)&&et.update(lt,at,P),(X||u.receiveShadow!==lt.receiveShadow)&&(u.receiveShadow=lt.receiveShadow,st.setValue(nt,"receiveShadow",lt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&$.environment!==null&&(bt.envMapIntensity.value=$.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=Sb()),X){if(st.setValue(nt,"toneMappingExposure",F.toneMappingExposure),u.needsLights&&ge(bt,Y),It&&it.fog===!0&&q.refreshFogUniforms(bt,It),q.refreshMaterialUniforms(bt,it,gt,ut,T.state.transmissionRenderTarget[L.id]),u.needsLights&&u.lightProbeGrid){let Et=u.lightProbeGrid;bt.probesSH.value=Et.texture,bt.probesMin.value.copy(Et.boundingBox.min),bt.probesMax.value.copy(Et.boundingBox.max),bt.probesResolution.value.copy(Et.resolution)}Sr.upload(nt,ct(u),bt,mt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Sr.upload(nt,ct(u),bt,mt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&st.setValue(nt,"center",lt.center),st.setValue(nt,"modelViewMatrix",lt.modelViewMatrix),st.setValue(nt,"normalMatrix",lt.normalMatrix),st.setValue(nt,"modelMatrix",lt.matrixWorld),it.uniformsGroups!==void 0){let Et=it.uniformsGroups;for(let Kt=0,fe=Et.length;Kt<fe;Kt++){let ye=Et[Kt];wt.update(ye,P),wt.bind(ye,P)}}return P}function ge(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.sunLights.needsUpdate=$,L.sunLightShadows.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function yt(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(L,$,at){let it=ft.get(L);it.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),ft.get(L.texture).__webglTexture=$,ft.get(L.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:at,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let at=ft.get(L);at.__webglFramebuffer=$,at.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,at=0){K=L,J=$,B=at;let it=null,lt=!1,It=!1;if(L){let Ft=ft.get(L);if(Ft.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(nt.FRAMEBUFFER,Ft.__webglFramebuffer),Z.copy(L.viewport),dt.copy(L.scissor),St=L.scissorTest,R.viewport(Z),R.scissor(dt),R.setScissorTest(St),j=-1;return}else if(Ft.__webglFramebuffer===void 0)mt.setupRenderTarget(L);else if(Ft.__hasExternalTextures)mt.rebindTextures(L,ft.get(L.texture).__webglTexture,ft.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ut=L.depthTexture;if(Ft.__boundDepthTexture!==Ut){if(Ut!==null&&ft.has(Ut)&&(L.width!==Ut.image.width||L.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(L)}}let $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(It=!0);let Jt=ft.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[$])?it=Jt[$][at]:it=Jt[$],lt=!0):L.samples>0&&mt.useMultisampledRTT(L)===!1?it=ft.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?it=Jt[at]:it=Jt,Z.copy(L.viewport),dt.copy(L.scissor),St=L.scissorTest}else Z.copy(Bt).multiplyScalar(gt).floor(),dt.copy(he).multiplyScalar(gt).floor(),St=_e;if(at!==0&&(it=H),R.bindFramebuffer(nt.FRAMEBUFFER,it)&&R.drawBuffers(L,it),R.viewport(Z),R.scissor(dt),R.setScissorTest(St),lt){let Ft=ft.get(L.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ft.__webglTexture,at)}else if(It){let Ft=$;for(let $t=0;$t<L.textures.length;$t++){let Jt=ft.get(L.textures[$t]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+$t,Jt.__webglTexture,at,Ft)}}else if(L!==null&&at!==0){let Ft=ft.get(L.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Ft.__webglTexture,at)}j=-1};function Ht(L){let $=ft.get(L);return($.__readFormat!==L.format||$.__readType!==L.type)&&($.__readFormat=L.format,$.__readType=L.type,$.__formatReadable=z.textureFormatReadable(L.format),$.__typeReadable=z.textureTypeReadable(L.type)),$}this.readRenderTargetPixels=function(L,$,at,it,lt,It,Tt,Ft=0){if(!(L&&L.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Tt!==void 0&&($t=$t[Tt]),$t){R.bindFramebuffer(nt.FRAMEBUFFER,$t);try{let Jt=L.textures[Ft],Ut=Jt.format,xe=Jt.type;L.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Ft);let qt=Ht(Jt);if(qt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-it&&at>=0&&at<=L.height-lt&&nt.readPixels($,at,it,lt,Pt.convert(Ut),Pt.convert(xe),It)}finally{let Jt=K!==null?ft.get(K).__webglFramebuffer:null;R.bindFramebuffer(nt.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(L,$,at,it,lt,It,Tt,Ft=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=ft.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Tt!==void 0&&($t=$t[Tt]),$t)if($>=0&&$<=L.width-it&&at>=0&&at<=L.height-lt){R.bindFramebuffer(nt.FRAMEBUFFER,$t);let Jt=L.textures[Ft],Ut=Jt.format,xe=Jt.type;L.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Ft);let qt=Ht(Jt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,Ie),nt.bufferData(nt.PIXEL_PACK_BUFFER,It.byteLength,nt.STREAM_READ),nt.readPixels($,at,it,lt,Pt.convert(Ut),Pt.convert(xe),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);let je=K!==null?ft.get(K).__webglFramebuffer:null;R.bindFramebuffer(nt.FRAMEBUFFER,je);let Be=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await np(nt,Be,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,Ie),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,It),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(Ie),nt.deleteSync(Be),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,at=0){let it=Math.pow(2,-at),lt=Math.floor(L.image.width*it),It=Math.floor(L.image.height*it),Tt=$!==null?$.x:0,Ft=$!==null?$.y:0;mt.setTexture2D(L,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,at,0,0,Tt,Ft,lt,It),R.unbindTexture()},this.copyTextureToTexture=function(L,$,at=null,it=null,lt=0,It=0){let Tt,Ft,$t,Jt,Ut,xe,qt,Ie,je,Be=L.isCompressedTexture?L.mipmaps[It]:L.image;if(at!==null)Tt=at.max.x-at.min.x,Ft=at.max.y-at.min.y,$t=at.isBox3?at.max.z-at.min.z:1,Jt=at.min.x,Ut=at.min.y,xe=at.isBox3?at.min.z:0;else{let bt=Math.pow(2,-lt);Tt=Math.floor(Be.width*bt),Ft=Math.floor(Be.height*bt),L.isDataArrayTexture?$t=Be.depth:L.isData3DTexture?$t=Math.floor(Be.depth*bt):$t=1,Jt=0,Ut=0,xe=0}it!==null?(qt=it.x,Ie=it.y,je=it.z):(qt=0,Ie=0,je=0);let r=Pt.convert($.format),c=Pt.convert($.type),u;$.isData3DTexture?(mt.setTexture3D($,0),u=nt.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(mt.setTexture2DArray($,0),u=nt.TEXTURE_2D_ARRAY):(mt.setTexture2D($,0),u=nt.TEXTURE_2D),R.activeTexture(nt.TEXTURE0),R.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,$.flipY),R.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),R.pixelStorei(nt.UNPACK_ALIGNMENT,$.unpackAlignment);let m=R.getParameter(nt.UNPACK_ROW_LENGTH),M=R.getParameter(nt.UNPACK_IMAGE_HEIGHT),P=R.getParameter(nt.UNPACK_SKIP_PIXELS),O=R.getParameter(nt.UNPACK_SKIP_ROWS),X=R.getParameter(nt.UNPACK_SKIP_IMAGES);R.pixelStorei(nt.UNPACK_ROW_LENGTH,Be.width),R.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Be.height),R.pixelStorei(nt.UNPACK_SKIP_PIXELS,Jt),R.pixelStorei(nt.UNPACK_SKIP_ROWS,Ut),R.pixelStorei(nt.UNPACK_SKIP_IMAGES,xe);let Y=L.isDataArrayTexture||L.isData3DTexture,st=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let bt=ft.get(L),_t=ft.get($),Et=ft.get(bt.__renderTarget),Kt=ft.get(_t.__renderTarget);R.bindFramebuffer(nt.READ_FRAMEBUFFER,Et.__webglFramebuffer),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let fe=0;fe<$t;fe++)Y&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ft.get(L).__webglTexture,lt,xe+fe),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ft.get($).__webglTexture,It,je+fe)),nt.blitFramebuffer(Jt,Ut,Tt,Ft,qt,Ie,Tt,Ft,nt.DEPTH_BUFFER_BIT,nt.NEAREST);R.bindFramebuffer(nt.READ_FRAMEBUFFER,null),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if(lt!==0||L.isRenderTargetTexture||ft.has(L)){let bt=ft.get(L),_t=ft.get($);R.bindFramebuffer(nt.READ_FRAMEBUFFER,k),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,W);for(let Et=0;Et<$t;Et++)Y?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,bt.__webglTexture,lt,xe+Et):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,bt.__webglTexture,lt),st?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,_t.__webglTexture,It,je+Et):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,_t.__webglTexture,It),lt!==0?nt.blitFramebuffer(Jt,Ut,Tt,Ft,qt,Ie,Tt,Ft,nt.COLOR_BUFFER_BIT,nt.NEAREST):st?nt.copyTexSubImage3D(u,It,qt,Ie,je+Et,Jt,Ut,Tt,Ft):nt.copyTexSubImage2D(u,It,qt,Ie,Jt,Ut,Tt,Ft);R.bindFramebuffer(nt.READ_FRAMEBUFFER,null),R.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else st?L.isDataTexture||L.isData3DTexture?nt.texSubImage3D(u,It,qt,Ie,je,Tt,Ft,$t,r,c,Be.data):$.isCompressedArrayTexture?nt.compressedTexSubImage3D(u,It,qt,Ie,je,Tt,Ft,$t,r,Be.data):nt.texSubImage3D(u,It,qt,Ie,je,Tt,Ft,$t,r,c,Be):L.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,It,qt,Ie,Tt,Ft,r,c,Be.data):L.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,It,qt,Ie,Be.width,Be.height,r,Be.data):nt.texSubImage2D(nt.TEXTURE_2D,It,qt,Ie,Tt,Ft,r,c,Be);R.pixelStorei(nt.UNPACK_ROW_LENGTH,m),R.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,M),R.pixelStorei(nt.UNPACK_SKIP_PIXELS,P),R.pixelStorei(nt.UNPACK_SKIP_ROWS,O),R.pixelStorei(nt.UNPACK_SKIP_IMAGES,X),It===0&&$.generateMipmaps&&nt.generateMipmap(u),R.unbindTexture()},this.initRenderTarget=function(L){ft.get(L).__webglFramebuffer===void 0&&mt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?mt.setTextureCube(L,0):L.isData3DTexture?mt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?mt.setTexture2DArray(L,0):mt.setTexture2D(L,0),R.unbindTexture()},this.resetState=function(){J=0,B=0,K=null,R.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}});function Cs(n,t){let e=0;for(let i of t)Mi(n,i)&&(e+=tn(i)>0?1:-1);return e>0}function Eu(n){let t=Tu(n);return Eb(t)}function Tu(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?ln(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],a=new Map;for(let p of t){let x=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?dn(p.loops,ve(p.loops,-p.tool.diameter)):p.loops:null;if(!x?.length)continue;let _=Math.max(0,p.zBottom);a.set(_,[...a.get(_)||[],...x])}let l=[...a.keys()].sort((p,x)=>p-x),o=[],h=[];for(let p of l){let x=ln(a.get(p)),_=nn(fa(dn(x,h),s),.01);p>0&&_.length&&o.push({z:p,region:_}),h=ln([...h,...x])}let f=ln(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?ln([...a.values()].flat().filter(p=>Cs(p[0],f))):[],g=nn(ln([...dn(s,h),...dn(f,d)]),.01);return o.push({z:e,region:g}),o}function Vp(n){let t=[];for(let e of n.ops){if(e.enabled===!1)continue;let i=e.tool.diameter;e.kind==="cutout"?t.push(...dn(ve(e.region,i),e.region)):e.kind==="inside"?t.push(...dn(e.loops,ve(e.loops,-i))):e.kind==="pocket"&&t.push(...e.region)}return ln(t)}function Eb(n){let t=a=>{for(let l of n)if(Cs(a,l.region))return l.z;return 0},e=[],i=[],s=(a,l,o)=>(e.push(a,l,o),e.length/3-1);for(let a of n)for(let[l,...o]of Zn(a.region)){let h=_=>_.map(([b,y])=>new jt(b,y)),f=h(l),d=o.map(h),g=No.triangulateShape(f,d),p=[...f,...d.flat()],x=e.length/3;for(let _ of p)e.push(_.x,_.y,a.z);for(let _ of g)i.push(x+_[0],x+_[1],x+_[2]);for(let _ of[l,...o])for(let b=0;b<_.length;b++){let y=_[b],v=_[(b+1)%_.length],A=v[0]-y[0],E=v[1]-y[1],S=Math.hypot(A,E);if(S<1e-9)continue;let I=(y[0]+v[0])/2,T=(y[1]+v[1])/2,C=E/S*.05,w=-A/S*.05,N=Cs([I+C,T+w],a.region)?[I-C,T-w]:[I+C,T+w],F=t(N);if(F>=a.z-1e-6)continue;let U=s(y[0],y[1],a.z),G=s(v[0],v[1],a.z),H=s(v[0],v[1],F),k=s(y[0],y[1],F);i.push(U,G,H,U,H,k)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var Au=le(()=>{na();to()});function Wn(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,a)=>n-(a+1)*(n-t)/i)}function Ps(n,t,e,i,s,a,l){let o=[...t.breaks(e,i),i];if(l)for(let f of l.edges(e,i))o.push(f);o.sort((f,d)=>f-d);let h=e;for(let f of o){if(f-h<1e-9)continue;let d=(h+f)/2,g=l&&l.inside(d)?l.top:-1/0,[p,x]=t.at(h),_=Math.max(s(h),g),b=n.at;b&&(Math.abs(b.z-_)>1e-6||Math.abs(b.x-p)>1e-6||Math.abs(b.y-x)>1e-6)&&n.feed(p,x,_,a);let[y,v]=t.at(f);n.feed(y,v,Math.max(s(f),g),a),h=f}}function Pb(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,a=n.p;for(let l=0;l<a.length;l++){let[o,h]=a[l],[f,d]=a[(l+1)%a.length],g=o*d-f*h;e+=g,i+=(o+f)*g,s+=(h+d)*g}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[l,o]of a)if(Math.hypot(l-i,o-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Ib(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Pb(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function Sc(n,t,e,i,s,a,l){let o=Math.tan(a.rampAngle*Math.PI/180),h=t.length<1?o:Ib(t,a),f=h>o*1.001,d=Math.max(0,(i-s)/h);if(t.length<1||d<1e-6||h>1){let[x,_]=t.at(e),b=f?Wn(i,s,a.stepdown):[s];for(let y of b)n.feed(x,_,l&&l.inside(e)?Math.max(y,l.top):y,f?Math.min(a.plunge,a.feed):a.plunge),Ps(n,t,e,e+t.length,()=>y,a.feed,l);return e}let g=f?Math.max(1,Math.min(a.feed,Math.round(a.plunge*Math.sqrt(1+h*h)/h))):Math.min(a.feed,a.plunge*2),p=e+d;return Ps(n,t,e,p,x=>i-(x-e)/d*(i-s),g,l),Ps(n,t,p,p+t.length,()=>s,a.feed,l),p}function Rb(n,t,e,i){let s=[];for(let a=t,l=0;l<500;a+=e,l++){let o=hi(nn(ve(n,-a,i),.001),.005);if(!o.length)break;s.push(o)}return s}function Lb(n){let t=n.map((s,a)=>s.map(l=>({loop:l,depth:a,kids:[]})));for(let s=1;s<t.length;s++)for(let a of t[s])(t[s-1].find(o=>Mi(a.loop[0],o.loop)&&Math.sign(tn(o.loop))===Math.sign(tn(a.loop)))||t[s-1].find(o=>Mi(a.loop[0],o.loop))||t[0][0]).kids.push(a);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let a of s.kids)i(a);e[e.length-1].push(s.loop)};for(let s of t[0]||[])tn(s.loop)>0&&i(s);for(let s of t[0]||[])tn(s.loop)<=0&&!t[0].some(a=>a.kids.includes(s))&&i(s);return e}function Tr(n,t){let e=0;for(let i of t)Mi(n,i)&&(e+=tn(i)>0?1:-1);return e>0}function Nb(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let a=s/i;if(!Tr([n[0]+(t[0]-n[0])*a,n[1]+(t[1]-n[1])*a],e))return!1}return!0}function Mc(n,t,e,i,s,a,l,o=null,h=null){let f=Math.min(i.stepover,e*.95),d=Rb(t,e+l,f,l>=.2?.05:void 0);if(!d.length)return;let g=ve(t,-(e+l)+.01),p=Lb(d),x=s;for(let _ of Wn(s,a,i.stepdown)){for(let b of p){let y=new Yn(b[0]),[v,A]=y.at(0);n.goTo(v,A,Math.max(x,h?h(v,A):x)),n.feed(v,A,x,i.plunge);let E=Sc(n,y,0,x,_,i);for(let S=1;S<b.length;S++){let I=y.at(E),T=new Yn(b[S]),C=T.nearest(I);if(!Nb(I,T.at(C),g)){[v,A]=T.at(C);let w=n.travel?Math.max(x+1,Math.min(o??1/0,n.travel({x:I[0],y:I[1]},{x:v,y:A}))):o??x+1;n.rapid(I[0],I[1],w),n.rapid(v,A,w);let N=Math.max(x,h?h(v,A):x)+1;w>N&&n.rapid(v,A,N),n.feed(v,A,_,i.plunge)}Ps(n,T,C,C+T.length,()=>_,i.feed),y=T,E=C}}x=_}n.retract()}function Gp(n,t,e,i,s,a,l){let o=hi(nn(ve(t,-e),.001),.005);for(let h of o){let f=new Yn(h),[d,g]=f.at(0);n.goTo(d,g,s);for(let p of Wn(s,a,l))n.feed(d,g,p,i.plunge),Ps(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function Db(n,t,e,i,s,a,l,o){let h=e?ve(e,-(i-.05)):null,f=e?ve(e,-(i+.05)):null,d=g=>!e||Tr(g,h)&&!Tr(g,f);for(let g of hi(nn(ve(t,-(i+.02)),.001),.005)){let p=new Yn(g),x=Math.max(8,Math.ceil(p.length/.5)),_=Array.from({length:x},(v,A)=>d(p.at(A/x*p.length)));if(!_.some(Boolean))continue;let b=_.every(Boolean),y=b?0:_.indexOf(!1);for(let v=0;v<x;v++){let A=(y+v)%x;if(!_[A]||!b&&_[(A-1+x)%x])continue;let E=A;for(;E-A<x-1&&_[(E+1)%x];)E++;let S=A/x*p.length,I=b?S+p.length:(E+1)/x*p.length,[T,C]=p.at(S);if(n.goTo(T,C,Math.max(a,o(T,C))),n.feed(T,C,l,s.plunge),Ps(n,p,S,I,()=>l,s.feed*.9),n.retract(),b)break}}}function Ob(n,t,e){for(let i of t)for(let s of Er(i.loops.map(a=>[a]),n.at).map(a=>a[0])){let a=new Yn(s.slice().reverse()),l=Math.max(8,Math.ceil(a.length/.25)),o=Array.from({length:l},(d,g)=>{let p=a.at(g/l*a.length);return!Tr(p,i.bad)&&(!i.keep||Tr(p,i.keep))});if(!o.some(Boolean))continue;let h=o.every(Boolean),f=h?0:o.indexOf(!1);for(let d=0;d<l;d++){let g=(f+d)%l;if(!o[g]||!h&&o[(g-1+l)%l])continue;let p=g;for(;p-g<l-1&&o[(p+1)%l];)p++;let x=g/l*a.length,_=h?x+a.length:p/l*a.length;if(!h&&_-x<.5)continue;let[b,y]=a.at(x);for(let v of Wn(i.z,i.z-i.depth,e.stepdown))h?(!n.at||Math.hypot(n.at.x-b,n.at.y-y)>1e-6)&&n.goTo(b,y,i.z):n.goTo(b,y,i.z),n.feed(b,y,v,e.plunge),Ps(n,a,x,_,()=>v,e.feed),h||n.retract();if(n.retract(),h)break}}}function Fb(n,t,e,i,s,a,l){let o=nn(dn(t,ve(ve(t,-i),i)),.01);if(!o.length)return;let h=ve(o,e+.5);for(let f of hi(nn(ve(t,-e),.001),.005)){let d=new Yn(f),g=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:g},(_,b)=>h.some(y=>Mi(d.at(b/g*d.length),y)));if(p.every(Boolean)){Gp(n,t,e,s,a,l,s.stepdown);return}let x=p.indexOf(!1);for(let _=0;_<g;_++){let b=(x+_)%g;if(!p[b]||p[(b-1+g)%g])continue;let y=b;for(;p[(y+1)%g]&&y-b<g;)y++;let v=b/g*d.length,A=(y+1)/g*d.length,[E,S]=d.at(v);n.goTo(E,S,a);let I=!0;for(let T of Wn(a,l,s.stepdown)){let C=[...d.breaks(v,A),A],w=I?C:[...C.slice(0,-1).reverse(),v],[N,F]=d.at(I?v:A);n.feed(N,F,T,s.plunge);for(let U of w){let[G,H]=d.at(U);n.feed(G,H,T,s.feed)}I=!I}n.retract()}}}function Ub(n,t,e,i,s,a){let l=Math.min(i.stepover,e*1.6),o=t.minX-e-2,h=t.maxX+e+2;for(let f of Wn(s,a,i.stepdown)){let d=t.minY+e*.6;n.goTo(o,d,s),n.feed(o,d,f,i.plunge);let g=1;for(;n.feed(g>0?h:o,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+l,t.maxY-e*.6),n.feed(g>0?h:o,d,f,i.feed),g=-g}n.retract()}function Bb(n,t,e,i){let s=t.thread,a=t.tool.cut??t.tool.diameter,l=Math.max(0,(s.major-a)/2),o=s.pitch,h=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let g=n.at||d[0],p=0;d.forEach((_,b)=>{Math.hypot(_.x-g.x,_.y-g.y)<Math.hypot(d[p].x-g.x,d[p].y-g.y)&&(p=b)});let[x]=d.splice(p,1);n.goTo(x.x,x.y,t.zTop);for(let _ of Hp[i]||Hp.balanced){let b=l*_;n.feed(x.x,x.y,t.zTop,e.plunge),n.feed(x.x,x.y,s.zLow,e.plunge);let y=s.zLow;for(let C=1;C<=f/2;C++){let w=Math.PI+Math.PI*C/(f/2);y=s.zLow+o/4*(C/(f/2)),n.feed(x.x+b/2+b/2*Math.cos(w),x.y+h*(b/2)*Math.sin(w),y,e.feed)}let v=(s.zHigh-y)/o,A=Math.max(1,Math.ceil(v*f)),E=0;for(let C=1;C<=A;C++)E=2*Math.PI*v*C/A,n.feed(x.x+b*Math.cos(E),x.y+h*b*Math.sin(E),y+o*E/(2*Math.PI),e.feed);let S=y+o*v,I=x.x+b/2*Math.cos(E),T=x.y+h*(b/2)*Math.sin(E);for(let C=1;C<=f/2;C++){let w=E+Math.PI*C/(f/2);n.feed(I+b/2*Math.cos(w),T+h*(b/2)*Math.sin(w),Math.min(t.zTop,S+o/4*(C/(f/2))),e.feed)}}n.feed(x.x,x.y,t.zTop,e.feed),n.retract()}}function kb(n,t,e,i,s,a){let l=t.slice();for(;l.length;){let o=n.at||l[0],h=0;l.forEach((x,_)=>{Math.hypot(x.x-o.x,x.y-o.y)<Math.hypot(l[h].x-o.x,l[h].y-o.y)&&(h=_)});let[f]=l.splice(h,1),d=Math.max(0,f.d/2-e),g=Math.max(1,Math.ceil((s-a)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let x=1;x<=(g+1)*p;x++){let _=2*Math.PI*x/p,b=Math.max(a,s-(s-a)*x/(g*p));n.feed(f.x+d*Math.cos(_),f.y+d*Math.sin(_),b,i.feed)}n.feed(f.x,f.y,a,i.feed),n.retract()}}function zb(n,t,e,i,s,a){let l=Math.max(.5,a*1.5);for(let o of t){n.goTo(o.x,o.y,i);let h=i;for(;h>s+1e-6;){let f=Math.max(s,h-l);h<i&&n.rapid(o.x,o.y,h+.5),n.feed(o.x,o.y,f,e.plunge),n.rapid(o.x,o.y,i+1),h=f}n.retract()}}function Xp(n,t,e,i){let s=Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!s)return null;let a=t.tabs.length??ui(t.material).length,l=2*e+a,o=Array.from({length:s},(f,d)=>{let g=(d+.5)/s*n;return[g-l/2,g+l/2]}),h=n;return{top:i+(t.tabs.height??ui(t.material).height),inside:f=>{let d=(f%h+h)%h;return o.some(([g,p])=>d>g&&d<p)},edges:(f,d)=>{let g=[];for(let p=Math.floor(f/h);p*h<=d;p++)for(let[x,_]of o)for(let b of[x,_]){let y=p*h+b;y>f&&y<d&&g.push(y)}return g}}}function Wp(n,t,e){if(!e.tabs.enabled)return[];let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let a of Zn(n).map(l=>l[0]))for(let l of hi(nn(ve([a],t),.001),.005).filter(o=>tn(o)>0)){let o=new Yn(l.slice().reverse());for(let h=0;h<i;h++)s.push(o.at((h+.5)/i*o.length))}return s}function Vb(n,t,e,i,s,a,l,o){let h=[{off:e+o,fd:i}];o>0&&h.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});for(let f of h)for(let d of Zn(t).map(g=>g[0])){let g=hi(nn(ve([d],f.off),.001),.005).filter(p=>tn(p)>0);for(let p of g){let x=new Yn(p.slice().reverse()),_=Xp(x.length,l,e,0),[b,y]=x.at(0);n.goTo(b,y,s),n.feed(b,y,s,i.plunge);let v=0,A=s,E=f.finish?Wn(s,a,Math.max(i.stepdown,Math.min(6*e,s-a))):Wn(s,a,i.stepdown);for(let S of E)v=Sc(n,x,v,A,S,f.fd,_),A=S;n.retract()}}}function Hb(n,t,e,i,s,a,l,o,h){let f={...l,tabs:{...l.tabs,enabled:!!h}},d=[{off:e+o,fd:i}];o>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let g=new Set;for(let p of d)for(let x of Er(t.map(_=>[tn(_)<0?_.slice().reverse():_]),n.at).map(_=>_[0])){let _=hi(nn(ve([x],-p.off),.001),.005).filter(b=>tn(b)>0);!p.finish&&_.length&&g.add(x);for(let b of _){let y=new Yn(b),v=Xp(y.length,f,e,0),[A,E]=y.at(0);n.goTo(A,E,s),n.feed(A,E,s,i.plunge);let S=0,I=s,T=p.finish&&g.has(x)?Wn(s,a,Math.max(i.stepdown,Math.min(6*e,s-a))):Wn(s,a,i.stepdown);for(let C of T)S=Sc(n,y,S,I,C,p.fd,v),I=C;n.retract()}}}function Gb(n,t,e,i,s){let a=t.slice();for(;a.length;){let l=n.at||{x:a[0].pts[0][0],y:a[0].pts[0][1]},o=0,h=!1,f=1/0;a.forEach((p,x)=>{let _=p.pts[0],b=p.pts[p.pts.length-1],y=Math.hypot(_[0]-l.x,_[1]-l.y),v=p.closed?1/0:Math.hypot(b[0]-l.x,b[1]-l.y);Math.min(y,v)<f&&(f=Math.min(y,v),o=x,h=v<y)});let[d]=a.splice(o,1),g=h?d.pts.slice().reverse():d.pts;if(d.closed){let p=new Yn(g[0][0]===g.at(-1)[0]&&g[0][1]===g.at(-1)[1]?g.slice(0,-1):g),[x,_]=p.at(0);n.goTo(x,_,i),n.feed(x,_,i,e.plunge);let b=0,y=i;for(let v of Wn(i,s,e.stepdown))b=Sc(n,p,b,y,v,e),y=v}else{let p=g;n.goTo(p[0][0],p[0][1],i);for(let x of Wn(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],x,e.plunge);for(let[_,b]of p.slice(1))n.feed(_,b,x,e.feed);p=p.slice().reverse()}}n.retract()}}function Xb(n,t,e){let i=t.diameter/2,s=n.cell,a=t.kind==="ball",l=s*Math.SQRT1_2,o=Math.ceil((i+l)/s),h=S=>a?i-Math.sqrt(Math.max(0,i*i-S*S)):0,f=[];for(let S=-o;S<=o;S++)for(let I=-o;I<=o;I++){let T=Math.max(0,Math.hypot(I,S)*s-l);T<=i+1e-9&&f.push(I,S,h(T))}let{nx:d,ny:g,h:p,x0:x,y0:_}=n,b={r:i,c:s,n:o,zFloor:e,x:S=>x+S*s,y:S=>_+S*s};b.drop=(S,I)=>{let T=-1/0;for(let C=0;C<f.length;C+=3){let w=S+f[C],N=I+f[C+1];if(w<0||N<0||w>=d||N>=g)continue;let F=p[N*d+w]-f[C+2];F>T&&(T=F)}return T===-1/0?null:Math.max(T,e)},b.dropAt=(S,I)=>{let T=(S-x)/s,C=(I-_)/s,w=(i+l)/s,N=-1/0;for(let F=Math.max(0,Math.ceil(C-w));F<=Math.min(g-1,Math.floor(C+w));F++)for(let U=Math.max(0,Math.ceil(T-w));U<=Math.min(d-1,Math.floor(T+w));U++){let G=Math.max(0,Math.hypot(U-T,F-C)*s-l);if(G>i)continue;let H=p[F*d+U]-h(G);H>N&&(N=H)}return N===-1/0?null:Math.max(N,e)},b.underAt=(S,I)=>{let T=(S-x)/s,C=(I-_)/s,w=(i+l)/s,N=e;for(let F=Math.max(0,Math.ceil(C-w));F<=Math.min(g-1,Math.floor(C+w));F++)for(let U=Math.max(0,Math.ceil(T-w));U<=Math.min(d-1,Math.floor(T+w));U++)p[F*d+U]>N&&(N=p[F*d+U]);return N};let y=1/0,v=-1,A=1/0,E=-1;for(let S=0;S<g;S++)for(let I=0;I<d;I++)p[S*d+I]!==-1/0&&(I<y&&(y=I),I>v&&(v=I),S<A&&(A=S),S>E&&(E=S));return b.box=v<0?null:{i0:Math.max(0,y-o),i1:Math.min(d-1,v+o),j0:Math.max(0,A-o),j1:Math.min(g-1,E+o)},b}function Yp(n,t,e,i,s,a){let l=e[0],o=n.at;if(o&&!o.r&&Math.hypot(l.x-o.x,l.y-o.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(l.x-o.x,l.y-o.y)/(t.c/2))),d=Math.max(o.z,l.z),g=!1;for(let p=1;p<f;p++){let x=p/f,_=t.dropAt(o.x+(l.x-o.x)*x,o.y+(l.y-o.y)*x)??t.zFloor;_>o.z+(l.z-o.z)*x+.001&&(g=!0,d=Math.max(d,_))}g&&(n.feed(o.x,o.y,d+.5,i.feed),n.feed(l.x,l.y,d+.5,i.feed)),n.feed(l.x,l.y,l.z,i.plunge)}else n.goTo(l.x,l.y,t.underAt(l.x,l.y)+a),n.feed(l.x,l.y,l.z,i.plunge);let h=l;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,h.z-f.z>Wb*Math.hypot(f.x-h.x,f.y-h.y)?i.plunge:i.feed),h=f}function $b(n,t,e,i,s,a,l,o=!0){let h=Xb(t,e,a);if(!h.box)return;let{r:f,c:d}=h,{i0:g,i1:p,j0:x,j1:_}=h.box,b=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,y=Math.max(1,Math.floor(Math.min(b,f)/d+1e-9)),v=3*y*d+1e-6,A=[];for(let E=x;E<=_;E+=y)A.push(E);A[A.length-1]!==_&&A.push(_),A.forEach((E,S)=>{let I=[],T=[];for(let C=g;C<=p;C++){let w=h.drop(C,E);if(w===null){T.length&&I.push(T),T=[];continue}T.push({x:h.x(C),y:h.y(E),z:w})}T.length&&I.push(T),S%2&&(I.reverse(),I.forEach(C=>C.reverse()));for(let C of I)Yp(n,h,$p(C,.005),i,v,l)}),o&&qb(n,h,i,Math.min(b,f),v,l),n.retract()}function qb(n,t,e,i,s,a){let{i0:o,i1:h,j0:f,j1:d}=t.box,g=Math.floor((h-o)/2)+1,p=Math.floor((d-f)/2)+1,x=new Float32Array(g*p),_=-1/0;for(let S=0;S<p;S++)for(let I=0;I<g;I++){let T=t.drop(o+I*2,f+S*2);x[S*g+I]=T===null?NaN:T,T!==null&&T>_&&(_=T)}let b=2*t.c,y=Yb*b,v=S=>t.x(o+S*2),A=S=>t.y(f+S*2),E=new Uint8Array(g*p);for(let S=0;S+1<p;S++)for(let I=0;I+1<g;I++){let T=x[S*g+I],C=x[S*g+I+1],w=x[(S+1)*g+I],N=x[(S+1)*g+I+1];[T,C,w,N].some(Number.isNaN)||(Math.abs(T-C)>y||Math.abs(w-N)>y||Math.abs(T-w)>y||Math.abs(C-N)>y)&&(E[S*g+I]=1)}for(let S=_-i/2;S>t.zFloor+.05;S-=i){let I=new Map,T=[],C=(U,G,H)=>{let k=H?`h${U},${G}`:`v${U},${G}`;if(!I.has(k)){let W=x[G*g+U],J=H?x[G*g+U+1]:x[(G+1)*g+U],B=(S-W)/(J-W);I.set(k,{key:k,x:H?v(U)+B*b:v(U),y:H?A(G):A(G)+B*b,segs:[]})}return I.get(k)};for(let U=0;U+1<p;U++)for(let G=0;G+1<g;G++){if(!E[U*g+G])continue;let H=x[U*g+G]>S,k=x[U*g+G+1]>S,W=x[(U+1)*g+G]>S,J=x[(U+1)*g+G+1]>S,B=[];H!==k&&B.push(C(G,U,!0)),k!==J&&B.push(C(G+1,U,!1)),W!==J&&B.push(C(G,U+1,!0)),H!==W&&B.push(C(G,U,!1));for(let K=0;K+1<B.length;K+=2){let j=[B[K],B[K+1]];T.push(j),j[0].segs.push(j),j[1].segs.push(j)}}let w=new Set,N=[];for(let U of T){if(w.has(U))continue;w.add(U);let G=[U[0],U[1]];for(let H of[!1,!0])for(;;){let k=H?G[0]:G[G.length-1],W=k.segs.find(B=>!w.has(B));if(!W)break;w.add(W);let J=W[0]===k?W[1]:W[0];H?G.unshift(J):G.push(J)}G.length>=3&&N.push(G)}let F=n.at;for(;N.length;){let U=0,G=1/0,H=!1;N.forEach((J,B)=>{for(let[K,j]of[[J[0],!1],[J[J.length-1],!0]]){let rt=F?Math.hypot(K.x-F.x,K.y-F.y):0;rt<G&&(G=rt,U=B,H=j)}});let[k]=N.splice(U,1);H&&k.reverse();let W=k.map(J=>({x:J.x,y:J.y,z:Math.max(S,t.dropAt(J.x,J.y)??S)}));Yp(n,t,$p(W,.005),e,s,a),F=n.at}}}function $p(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,a]=i.pop(),l=n[s],o=n[a],h=o.x-l.x,f=o.y-l.y,d=o.z-l.z,g=h*h+f*f+d*d,p=-1,x=t;for(let _=s+1;_<a;_++){let b=n[_],y=g>0?((b.x-l.x)*h+(b.y-l.y)*f+(b.z-l.z)*d)/g:0,v=Math.hypot(l.x+h*y-b.x,l.y+f*y-b.y,l.z+d*y-b.z);v>x&&(x=v,p=_)}p>=0&&(e[p]=1,i.push([s,p],[p,a]))}return n.filter((s,a)=>e[a])}function Zb(n){let t=[],e=[];n.forEach((i,s)=>{let a=[];for(let l of Zn(i.region)){let o=Qr([l[0]]),h=[...new Set(t.filter(d=>d.b.minX<o.maxX&&o.minX<d.b.maxX&&d.b.minY<o.maxY&&o.minY<d.b.maxY&&Kr(fa(d.last,l))>0).map(d=>d.spot))],f=h[0]||{parts:[]};h.length||e.push(f);for(let d of h.slice(1)){f.parts.push(...d.parts),e=e.filter(g=>g!==d);for(let g of[...t,...a])g.spot===d&&(g.spot=f)}f.parts.push({k:s,area:l}),a.push({k:s,b:o,last:l,spot:f})}t.length=0,t.push(...a)});for(let i of e)i.parts.sort((s,a)=>s.k-a.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function Er(n,t){let e=l=>{let o=Qr([l[0]]);return[(o.minX+o.maxX)/2,(o.minY+o.maxY)/2]},i=n.map(l=>({a:l,m:e(l)})),s=[],a=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let l=0;for(let h=1;h<i.length;h++)Math.hypot(i[h].m[0]-a[0],i[h].m[1]-a[1])<Math.hypot(i[l].m[0]-a[0],i[l].m[1]-a[1])&&(l=h);let[o]=i.splice(l,1);s.push(o.a),a=o.m}return s}function Jb(n,t,e,i,s,a){let l=[...new Set(n.map(h=>h.z))].sort((h,f)=>f-h),o=a;for(let h of l){if(h<t-1e-6||!Tr([i,s],jb(n,h,e)))break;o=h}return Math.max(o,t)}function jb(n,t,e){let i=n.filter(o=>Math.abs(o.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,a=n.inner.get(s);if(a&&a.n===i.length)return a.loops;let l=ve(ln(i.flatMap(o=>o.area)),-e-Cb);return n.inner.set(s,{n:i.length,loops:l}),l}function qp(n){let t=n.stock.top+Tb,e=[],i=null,s=(Vn[n.job.finish]||Vn.balanced).allowance,l=n.ops.some(o=>o.kind==="face"&&o.enabled)?n.analysis.top:n.stock.top;for(let o of n.ops){let h=new Cu(t),f=o.kind!=="face"&&o.zTop>=n.analysis.top-1e-6?Math.max(o.zTop,l):o.zTop,d=o.tool.diameter/2,g={...o.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!o.tool.cut},p=Math.min(o.tool.fluteLength||1/0,3*o.tool.diameter);switch(o.kind){case"face":Ub(h,n.stock,d,g,f,o.zBottom);break;case"hole":if(o.bore){kb(h,o.centers,d,g,f,o.zBottom);break}case"pocket":case"step":for(let x of Er(Zn(o.region),h.at))Mc(h,x,d,g,f,o.zBottom,s),s>0&&Gp(h,x,d,g,f,o.zBottom,p);break;case"corners":{let x=n.ops.find(_=>_.id===o.after);Fb(h,o.region,d,x?x.tool.diameter/2:d*2,g,f,o.zBottom);break}case"rough3d":case"rest3d":{let x=o.kind==="rough3d"?o.allowance:0,_=b=>(y,v)=>Jb(e,o.layers[b].zFrom,d,y,v,f);if(i||=new Pu(n.stock,l),h.travel=(b,y)=>i.over(b,y,d),o.kind==="rest3d"){for(let b of Er(Zb(o.layers),h.at))for(let{k:y,area:v}of b.parts){let A=o.layers[y],E=A.zFrom>=n.analysis.top-1e-6?f:A.zFrom;Mc(h,v,d,g,E,A.z,0,f+1,_(y));let S=ve(ve(v,-d),d);S.length&&o.enabled&&(e.push({zFrom:E,z:A.z,area:S}),i.layer(S,E,A.z))}h.travel=null,h.retract();break}o.layers.forEach((b,y)=>{let v=b.zFrom>=n.analysis.top-1e-6?f:b.zFrom;for(let E of Er(Zn(b.region),h.at))Mc(h,E,d,g,v,b.z,x,f+1,_(y));for(let E of Er(Zn(b.fresh||[]),h.at))Mc(h,E,d,g,f,b.z,x,f+1);x>0&&y&&Db(h,b.exact||b.region,o.layers[y-1].exact||o.layers[y-1].region,d,g,v,b.z,_(y));let A=ve(ve([...b.region,...b.fresh||[]],-(d+x)),d);A.length&&o.enabled&&(e.push({zFrom:v,z:b.z,area:A}),i.layer(A,v,b.z))}),h.travel=null,h.retract();break}case"finish3d":$b(h,o.surface,o.tool,g,o.ridge,0,o.left??Ab,o.steep!==!1);break;case"drill":zb(h,o.centers,g,f,o.zBottom,o.tool.diameter);break;case"thread":Bb(h,o,g,n.job.finish);break;case"cutout":Vb(h,o.region,d,g,f,o.zBottom,o.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":Hb(h,o.loops,d,g,f,o.zBottom,n.job,s,o.tabs);break;case"online":Gb(h,o.lines,g,f,o.zBottom);break;case"chamfer":Ob(h,o.levels.map(x=>x.z>=n.analysis.top-1e-6?{...x,z:x.z+l-n.analysis.top}:x),g);break}o.moves=h.moves}return n}var Tb,Ab,Cb,Cu,Yn,Hp,Wb,Yb,Pu,Iu=le(()=>{to();so();Tb=3,Ab=3.5,Cb=.02;Cu=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,a=this.clearZ;s&&this.travel&&(a=Math.min(a,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,a),this.rapid(t,e,a),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},Yn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let a=this.p[s-1],l=this.p[s%this.p.length],o=this.s[s]-this.s[s-1]||1,h=(i-this.s[s-1])/o;return[a[0]+(l[0]-a[0])*h,a[1]+(l[1]-a[1])*h]}breaks(t,e){let i=[],s=this.length;for(let a=Math.floor(t/s);a*s<=e;a++)for(let l=0;l<this.p.length;l++){let o=a*s+this.s[l];o>t+1e-9&&o<e-1e-9&&i.push(o)}return i}nearest([t,e]){let i=0,s=1/0;for(let a=0;a<this.p.length;a++){let l=(this.p[a][0]-t)**2+(this.p[a][1]-e)**2;l<s&&(s=l,i=this.s[a])}return i}};Hp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};Wb=Math.tan(70*Math.PI/180);Yb=Math.tan(50*Math.PI/180);Pu=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:a,y0:l,nx:o,ny:h,top:f}=this,d=ve(t,-(s*Math.SQRT1_2+.02));for(let g=0;g<h;g++){let p=l+g*s,x=[];for(let _ of d)for(let b=0;b<_.length;b++){let[y,v]=_[b],[A,E]=_[(b+1)%_.length];v<=p!=E<=p&&x.push(y+(p-v)/(E-v)*(A-y))}x.sort((_,b)=>_-b);for(let _=0;_+1<x.length;_+=2)for(let b=Math.max(0,Math.ceil((x[_]-a)/s));b<=Math.min(o-1,Math.floor((x[_+1]-a)/s));b++){let y=g*o+b;f[y]<=e+1e-6&&i<f[y]&&(f[y]=i)}}}over(t,e,i){let{c:s,x0:a,y0:l,nx:o,ny:h,top:f}=this,d=(i+1.5*s)/s,g=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let x=0;x<=g;x++){let _=(t.x+(e.x-t.x)*x/g-a)/s,b=(t.y+(e.y-t.y)*x/g-l)/s;for(let y=Math.max(0,Math.ceil(b-d));y<=Math.min(h-1,Math.floor(b+d));y++)for(let v=Math.max(0,Math.ceil(_-d));v<=Math.min(o-1,Math.floor(_+d));v++)(v-_)**2+(y-b)**2<=d*d&&f[y*o+v]>p&&(p=f[y*o+v])}return p+1}}});function Tc(n){let t=n.flatMap(_=>_.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(_=>_[0])),i=Math.min(...t.map(_=>_[1])),s=Math.max(...t.map(_=>_[0])),a=Math.max(...t.map(_=>_[1])),l=n.map(_=>({..._,pts:_.pts.map(([b,y])=>[b-e,y-i])})),o=l.map(_=>_.closed&&_.pts.length>2&&Math.abs(tn(Jp(_.pts)))>Is?Qp(Jp(_.pts)):null),h=o.map(_=>_?tn(_):0),f=l.map((_,b)=>{let y=_.pts[0],v=-1,A=0;return o.forEach((E,S)=>{!E||S===b||h[S]<=h[b]||!Mi(y,E)||(A++,(v<0||h[S]<h[v])&&(v=S))}),{parent:v,depth:A}}),d=o.map(_=>_?Kb(_):null),g=_=>l[_].layer??l[_].color,p=(_,b)=>d[_]&&d[b]&&g(_)===g(b)&&Math.hypot(d[_].x-d[b].x,d[_].y-d[b].y)<.05;f.forEach((_,b)=>{if(_.step=null,!d[b])return;let y=0,v=b;for(let E=_.parent;E>=0&&p(b,E);E=f[E].parent)y++,v=E;let A=f.some((E,S)=>E.parent===b&&p(b,S));(y||A)&&f[v].depth>0&&(_.step=y,_.last=!A,_.top=v)});let x=new Map;return f.forEach(_=>{_.top!==void 0&&_.step!==null&&x.set(_.top,(x.get(_.top)||0)+1)}),f.forEach(_=>{_.top!==void 0&&_.step!==null&&(_.of=x.get(_.top))}),{shapes:l,loops:o,areas:h,nest:f,circles:d,size:[s-e,a-i]}}function Kb(n){if(n.length<12)return null;let t=n.reduce((a,l)=>a+l[0],0)/n.length,e=n.reduce((a,l)=>a+l[1],0)/n.length,i=n.map(a=>Math.hypot(a[0]-t,a[1]-e)),s=i.reduce((a,l)=>a+l,0)/i.length;return s>0&&i.every(a=>Math.abs(a-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(tn(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function tm(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function em(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...ui("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1},disabled:{},toolOverride:{}}}function Ru(n){let t=new Map,e=a=>Math.round(a*100)/100,i=new Set(n.shapes.map(a=>a.layer??a.color)).size>1;n.shapes.forEach((a,l)=>{let o=tm(n,l),h=n.nest[l],f=n.circles[l],d=i?`${a.layer??a.color}:`:"",g,p,x;if(!n.loops[l])g=`line:${d}`,p="line",x="line";else if(o==="outside"&&h.depth===0)g=`outline:${d}`,p="outline",x="outline";else if(f&&h.step!==null&&h.step!==void 0){let _=l;for(;n.nest[_].step>0;)_=n.nest[_].parent;let b=[];for(let y=_;y>=0;)b.push(e(2*n.circles[y].r)),y=n.nest.findIndex((A,E)=>A.parent===y&&n.nest[E].step===n.nest[y].step+1);g=`cb:${d}${b.join("/")}:${h.step}`,p="counterbore",x={d:2*f.r,sizes:b,step:h.step,last:h.last}}else if(f)g=`circle:${d}${e(2*f.r)}:${o}`,p="circle",x={d:2*f.r};else{let _=Qr([n.loops[l]]),b=_.maxX-_.minX,y=_.maxY-_.minY,v=Math.abs(n.areas[l]-b*y)<.01*b*y;g=`shape:${d}${e(b)}x${e(y)}:${Math.round(n.areas[l])}:${o}`,p=v?"rect":"shape",x={w:b,h:y}}t.has(g)||t.set(g,{key:g,kind:p,label:x,layer:i?a.layer??a.color:null,idx:[],cut:o}),t.get(g).idx.push(l)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((a,l)=>s[a.kind]-s[l.kind]||(l.label?.d||0)-(a.label?.d||0)||a.key.localeCompare(l.key))}function Cr(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function ns(n,t,e,i=null){let s=n.shapes[e],a=t.shapes?.[e]||i&&t.groups?.[i.get(e)],l=t.layers?.[s.layer??s.color],o=a?.cut||l?.cut||tm(n,e),h=n.nest[e],f=o==="pocket"&&h.step!==null&&h.step!==void 0,d=t.stock?.thickness,g=()=>{let x=t.depths.pocket*(h.step+1);return d>0?Math.min(x,d*(h.step+1)/(h.of||2)):x},p=a?.depth!==void 0?a.depth:l?.depth!==void 0?l.depth:f?g():o==="pocket"||o==="online"?t.depths[o]:null;return{cut:o==="online"||o==="off"||n.loops[e]?o:"online",depth:p}}function Ac(n,t){let[e,i]=n.size,s=t.stock,a=s.fit?e+2*s.margin:Math.max(e,s.width),l=s.fit?i+2*s.margin:Math.max(i,s.depth),o=s.thickness;return{minX:(e-a)/2,minY:(i-l)/2,maxX:(e+a)/2,maxY:(i+l)/2,bottom:0,top:o,width:a,depth:l,thickness:o}}function Lu(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function nm(n,t,e,i={}){e={...e,material:no(e.material)};let s=B=>Zc(B,e.units),a=Ac(n,e),l=a.top,o=[],h=[],f=t.filter(B=>B.kind==="flat").sort((B,K)=>K.diameter-B.diameter),d=e.material==="aluminum"?8:12.8,g=new Set,p=B=>(g.add(B.id),B),x=B=>B==null||B>=l-1e-6?-e.throughDepth:Math.max(l-B,0),_=B=>l-B,b=B=>B==null||B>=l-1e-6?"through":`${s(B)} deep`,y=new Map,v=Cr(Ru(n));n.shapes.forEach((B,K)=>{let j=ns(n,e,K,v);if(j.cut==="off")return;let rt=x(j.depth);if(rt>=l-1e-6)return;let Z=`${j.cut}@${rt}`;y.has(Z)||y.set(Z,{cut:j.cut,z:rt,depth:j.depth,idx:[]}),y.get(Z).idx.push(K)});let A=[...y.values()],E=n.shapes.map((B,K)=>ns(n,e,K,v).cut),S=B=>{for(let K=n.nest[B].parent;K>=0;K=n.nest[K].parent)if(E[K]==="pocket")return!0;return!1},I=B=>A.filter(K=>K.cut===B).sort((K,j)=>j.z-K.z),T=(B,K)=>Kr(ve(ve(B,-K),K))/Math.max(Kr(B),Is);for(let B of I("pocket")){let K=n.loops.map((St,Gt)=>St&&E[Gt]==="outside"&&B.idx.some(Wt=>jp(n,Gt,Wt))?St:null).filter(Boolean),j=nn(dn(Zp(B.idx.map(St=>n.loops[St])),ln(K)),Is);if(!j.length)continue;let rt=f.filter(St=>St.diameter<=d&&wc(St,_(B.z))&&ve(j,-St.diameter/2).length);if(!rt.length){o.push({kind:"notool",text:`No end mill fits the pockets ${b(B.depth)}.`});continue}let Z=rt.map(St=>({t:St,c:T(j,St.diameter/2)})),dt=Z.find(St=>St.c>=.95)||Z.reduce((St,Gt)=>Gt.c>St.c?Gt:St);dt.c<.995&&o.push({kind:"corners",text:`${dt.t.name} leaves the pockets' tightest corners rounded.`}),h.push({id:`pocket@${B.z}`,kind:"pocket",label:B.idx.length>1?`Clear ${B.idx.length} pockets`:"Clear the pocket",tool:p(dt.t),zTop:l,zBottom:B.z,region:j,detail:b(B.depth)})}let C=B=>B.slice().sort((K,j)=>Math.abs(K.diameter-6.35)-Math.abs(j.diameter-6.35))[0]||null,w=(B,K)=>{let j=f.filter(rt=>rt.diameter<=d&&wc(rt,B)&&K(rt));return j.find(rt=>g.has(rt.id))||C(j)},N=B=>E[B]==="outside"&&n.loops[B]&&!S(B),F=B=>n.nest[B].depth>0,U=(Vn[e.finish]||Vn.balanced).allowance,G=(B,K)=>ve([K],-(B.diameter/2+U+.1)).length>0;function H(B,K,j){let rt=f.filter(Gt=>Gt.diameter<=d&&wc(Gt,_(B.z))),Z=C(rt),dt=new Map,St=0;for(let Gt of K){let Wt=n.loops[Gt],te=rt.filter(gt=>G(gt,Wt)),ut=te.find(gt=>g.has(gt.id))||C(te);if(!ut){St++;continue}dt.has(ut)||dt.set(ut,[]),dt.get(ut).push(Wt)}St&&o.push({kind:"notool",text:`No end mill fits inside ${St>1?`${St} shapes`:"a shape"} cut ${b(B.depth)} with room to move: left uncut.`});for(let Gt=!0;Gt&&dt.size>1;){Gt=!1;for(let[Wt,te]of[...dt].filter(([ut])=>!g.has(ut.id)&&ut!==Z).sort((ut,gt)=>ut[1].length-gt[1].length)){let ut=[...dt.keys()].filter(gt=>gt!==Wt).sort((gt,kt)=>kt.diameter-gt.diameter);if(te.every(gt=>ut.some(kt=>G(kt,gt)))){for(let gt of te)dt.get(ut.find(kt=>G(kt,gt))).push(gt);dt.delete(Wt),Gt=!0;break}}}for(let[Gt,Wt]of[...dt].sort((te,ut)=>ut[0].diameter-te[0].diameter))h.push({id:`inside@${B.z}#${Gt.id}${j?":tabs":""}`,kind:"inside",label:`${j?"Cut round the windows":Wt.length>1?`Cut ${Wt.length} shapes inside`:"Cut inside the shape"}`,tool:p(Gt),zTop:l,zBottom:B.z,loops:Wt,region:Wt,tabs:j&&B.z<0&&e.tabs.enabled,detail:`${b(B.depth)}${j&&B.z<0&&e.tabs.enabled?" \xB7 tabs hold the parts in them":""}`})}for(let B of I("inside")){let K=j=>n.shapes.some((rt,Z)=>N(Z)&&jp(n,Z,j));H(B,B.idx.filter(j=>!K(j)),!1),H(B,B.idx.filter(K),!0)}for(let B of I("outside"))for(let K of[!0,!1]){let j=B.idx.filter(St=>N(St)&&F(St)===K);if(!j.length)continue;let rt=Zp(j.map(St=>n.loops[St])),Z=w(_(B.z),()=>!0);if(!Z){o.push({kind:"notool",text:`No end mill is long enough to cut out ${b(B.depth)} (${s(_(B.z))}).`});continue}let dt=B.z<0;h.push({id:`cutout${K?"-in":""}@${B.z}`,kind:"cutout",inner:K,label:K?"Cut out the parts in the windows":"Cut out the parts",tool:p(Z),zTop:l,zBottom:B.z,region:rt,tabs:dt,detail:`${b(B.depth)}${dt?` \xB7 ${e.tabs.enabled?`${e.tabs.count} tabs each`:"no tabs"}`:""}`})}for(let B of I("online")){let K=f.filter(Z=>wc(Z,_(B.z))),j=K.filter(Z=>g.has(Z.id)).sort((Z,dt)=>Z.diameter-dt.diameter)[0]||K.sort((Z,dt)=>Z.diameter-dt.diameter)[0];if(!j){o.push({kind:"notool",text:`No end mill reaches ${b(B.depth)} for the lines.`});continue}let rt=B.idx.map(Z=>({pts:n.shapes[Z].pts,closed:!!n.loops[Z]}));h.push({id:`online@${B.z}`,kind:"online",label:"Cut on the lines",tool:p(j),zTop:l,zBottom:B.z,lines:rt,count:B.idx.length,detail:`${B.idx.length} line${B.idx.length>1?"s":""} \xB7 ${b(B.depth)} \xB7 a groove ${s(j.diameter)} wide`})}let k=B=>B.kind==="online"?0:B.kind==="pocket"?1:B.kind==="cutout"&&B.inner?2:B.kind==="inside"?3:4;h.sort((B,K)=>k(B)-k(K)||K.zBottom-B.zBottom);for(let B of h){let K=e.toolOverride?.[B.id];if(K){let j=t.find(rt=>rt.id===K);j&&(B.tool=j)}B.enabled=!e.disabled?.[B.id],B.feeds=qc(B.tool,e.material,e.finish,i)}if(e.chamfer?.size>0){let B=Qb({a:n,job:e,tools:t,stock:a,ops:h,warnings:o,L:s});B&&(B.enabled=!e.disabled?.[B.id],B.feeds=qc({...B.tool,diameter:Math.min(B.tool.diameter,2*(B.size+Ar))},e.material,e.finish,i),h.push(B))}let W=e.tabs.enabled?e:{...e,tabs:{...e.tabs,enabled:!1}},J={top:l,size:[n.size[0],n.size[1],l]};return i.maxRpm>0&&i.maxRpm<kf&&o.push({kind:"spindle",text:`Spindle max is ${Math.round(i.maxRpm)} RPM (${i.source||"$30"}), so every bit is planned at ${Math.round(i.maxRpm)} RPM and its feed slowed to match. If the spindle goes faster, ${String(i.source||"$").startsWith("$")?"set its maximum in Firmware settings":"check its settings in the drive and in Firmware settings"}.`}),{analysis:J,stock:a,zero:Lu(a,e.zero),ops:h,warnings:o,job:W,limits:i}}function Qb({job:n,tools:t,stock:e,ops:i,warnings:s,L:a}){let l=n.chamfer.size,o=n.chamfer.edges||"all",h=e.top,f=t.filter(Z=>(Z.kind==="vbit"||Z.kind==="chamfer")&&Z.angle>0&&Z.angle<180),d=Z=>Z.angle*Math.PI/360,g=Z=>Z.diameter/2>=l+Ar+.1&&(!Z.fluteLength||Z.fluteLength>=(l+Ar)/Math.tan(d(Z))-1e-6),p=t.find(Z=>Z.id===n.toolOverride?.chamfer&&f.includes(Z)),x=p&&g(p)?p:null;p&&!x&&s.push({kind:"chamfer",text:`${p.name} is too small for a ${a(l)} chamfer, so another V-bit is used.`});let _=x||f.filter(g).sort((Z,dt)=>Math.abs(Z.angle-90)-Math.abs(dt.angle-90)||Z.diameter-dt.diameter)[0];if(!_)return s.push({kind:"chamfer",text:f.length?`No V-bit in your Tool Library is wide enough for a ${a(l)} chamfer.`:"Adding a chamfer to top surfaces needs a V-bit in your Tool Library."}),null;let b=(l+Ar)/Math.tan(d(_)),y={stock:e,ops:i},v=Tu(y),A=Vp(y);if(!A.length)return s.push({kind:"chamfer",text:"No cut makes an edge to chamfer."}),null;let E=[[e.minX,e.minY],[e.maxX,e.minY],[e.maxX,e.maxY],[e.minX,e.maxY]],S=ln(v.flatMap(Z=>Z.region)),I=nn(dn(dn([E],A),S),Is),T=Z=>Z.kind==="cutout"?dn(ve(Z.region,Z.tool.diameter),Z.region):Z.kind==="inside"?dn(Z.loops,ve(Z.loops,-Z.tool.diameter)):Z.region,C=i.filter(Z=>Z.enabled!==!1&&Z.kind!=="online"&&Z.kind!=="chamfer"),w=C.filter(Z=>Z.zBottom>0).map(Z=>{let dt=C.filter(St=>St.zBottom<Z.zBottom).flatMap(T);return{z:Z.zBottom,area:dt.length?dn(T(Z),dt):T(Z)}}),N=Z=>ln([...v.filter(dt=>dt.z>Z).flatMap(dt=>dt.region),...h>Z?I:[],...w.filter(dt=>dt.z>Z).flatMap(dt=>dt.area)]),F=n.tabs.height??ui(n.material).height,U=n.tabs.length??ui(n.material).length,G=Z=>{if(!n.tabs.enabled)return[];let dt=[];for(let St of i){if(St.enabled===!1||!St.tabs||St.zBottom>0)continue;let Gt=St.tool.diameter/2,Wt=St.kind==="cutout"?Wp(St.region,Gt,n):St.kind==="inside"?tM(St.loops,Gt,n):[];for(let te of Wt)dt.push({q:te,rad:U/2+Gt+Z+.5})}return dt.map(({q:[St,Gt],rad:Wt})=>Array.from({length:24},(te,ut)=>[St+Wt*Math.cos(ut*Math.PI/12),Gt+Wt*Math.sin(ut*Math.PI/12)]))},H=ve(A,.05),k=_.diameter/2,W=l+Ar,J=!1,B=!1,K=0,j=[],rt=[...new Set(v.map(Z=>Z.z))].filter(Z=>Z>es).sort((Z,dt)=>dt-Z);for(let Z of rt){let dt=Z-b;if(dt<-n.throughDepth+.1){J=!0;continue}let St=nn(ln(v.filter(_e=>_e.z>=Z-es).flatMap(_e=>_e.region)),Is);if(!St.length)continue;let Gt=Z<h-es?N(Z+es):[],Wt=nn(dn(N(Math.max(dt,es)+es),ve(St,.01)),Is),te=n.tabs.enabled&&dt<=Math.max(es,F+.2),ut=te?G(k):[],gt=Math.min(k,(h-dt)*Math.tan(d(_))),kt=ln([...Z<h-es?ve(Gt,k+.1):[],...ve(I,gt+.1),...ve(Wt,W+.1),...ut]),ee=[];for(let[_e,...ae]of Zn(Rf(St,Ar)))o!=="inside"&&ee.push(_e),o!=="outside"&&ee.push(...ae);let Bt=_e=>!Cs(_e,H)||Cs(_e,kt),he=ee.filter(_e=>{if(!_e.some(pe=>Cs(pe,H)))return!1;let ae=0;for(let pe=0;pe<_e.length;pe++){let Me=_e[pe],ue=_e[(pe+1)%_e.length],Pe=Math.hypot(ue[0]-Me[0],ue[1]-Me[1]),Le=Math.max(1,Math.ceil(Pe/.25));for(let qe=0;qe<Le;qe++)if(Bt([Me[0]+(ue[0]-Me[0])*qe/Le,Me[1]+(ue[1]-Me[1])*qe/Le]))ae=0;else if((ae+=Pe/Le)>=.5)return!0}return K++,!1});he.length&&(j.push({z:Z,depth:b,loops:he,bad:kt,keep:H}),te&&ut.length&&o!=="inside"&&(B=!0))}return J&&s.push({kind:"chamfer",text:`Some edges are too low to chamfer ${a(l)} without cutting the spoilboard.`}),j.length?(B&&s.push({kind:"chamfer",text:"The chamfer lifts over the tabs: sand those spots after breaking the part free."}),K&&s.push({kind:"chamfer",text:`${K} edge${K>1?"s are":" is"} left square: a step below or other material is too close for a ${a(l)} chamfer.`}),{id:"chamfer",kind:"chamfer",label:"Add Chamfer to top surfaces",tool:_,zTop:h,zBottom:Math.min(...j.map(Z=>Z.z-Z.depth)),region:ln(v.flatMap(Z=>Z.region)),levels:j,show:j.map(Z=>({z:Z.z,loops:Z.loops})),size:l,angle:_.angle/2,detail:`${a(l)} wide \xB7 ${Math.round(_.angle)}\xB0 bit \xB7 ${{all:"all edges",outside:"outside edges",inside:"pockets and holes"}[o]}`}):(s.push({kind:"chamfer",text:`No edge can take a ${a(l)} chamfer with ${_.name}.`}),null)}function tM(n,t,e){let i=Math.max(0,Math.round(e.tabs.count)),s=[];for(let a of n)for(let l of hi(nn(ve([Qp(a)],-t),.001),.005).filter(o=>tn(o)>0)){let o=l.map((f,d)=>Math.hypot(l[(d+1)%l.length][0]-f[0],l[(d+1)%l.length][1]-f[1])),h=o.reduce((f,d)=>f+d,0);for(let f=0;f<i;f++){let d=(f+.5)/i*h,g=0;for(;g<l.length-1&&d>o[g];)d-=o[g++];let p=l[g],x=l[(g+1)%l.length],_=o[g]?d/o[g]:0;s.push([p[0]+(x[0]-p[0])*_,p[1]+(x[1]-p[1])*_])}}return s}function jp(n,t,e){if(!n.loops[e]||n.areas[t]>=n.areas[e])return!1;for(let i=n.nest[t].parent;i>=0;i=n.nest[i].parent)if(i===e)return!0;return!1}function Cc(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Ec,Is,es,Ar,Zp,Kp,wc,Jp,Qp,im=le(()=>{to();so();Jc();Au();Iu();Ec={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",off:"Off"},Is=.01,es=1e-4,Ar=.25,Zp=n=>nn(ve(ve(ln(n),.01),-.01),Is),Kp=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],wc=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t,Jp=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,Qp=n=>tn(n)<0?n.slice().reverse():n});function sm(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:a=!1,spindleDelay:l=3}=t,o=a?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${is(s)}`:"G53 G0 Z0",h=n.zero,f=n.stock,d=[Rs(`ncCAM: ${e}`),Rs(`Stock ${is(f.width)} x ${is(f.depth)} x ${is(f.thickness)} mm, ${(hs[n.job.material]||{}).name||n.job.material}, ${(Vn[n.job.finish]||{}).name||n.job.finish}`),Rs(`Zero: X Y at the ${nM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],g=n.ops.filter(A=>A.enabled&&A.moves&&A.moves.length);for(let A of[...new Map(g.map(E=>[E.tool.id,E.tool])).values()])d.push(Rs(`T${us(A,i)}: ${A.name}, ${is(A.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,x=null,_={},b=null,y=null,v=-1/0;for(let A of g){(!x||A.tool.id!==x.id)&&(x&&d.push("M5"),d.push(o,`M6 T${us(A.tool,i)}`,Rs(A.tool.name)),x=A.tool,v=!io(A.tool)&&A.tool.fluteLength>0?p-A.tool.fluteLength:-1/0,io(A.tool)?(d.push(`M3 S${A.feeds.rpm}`),l>0&&d.push(`G4 P${l}`)):d.push(Rs("No spindle: this tool does not spin")),_={},b=null,y=null),d.push(Rs(`${A.label}${A.detail?": "+A.detail:""}`));for(let E of A.moves){let S=is(E.x-h.x),I=is(E.y-h.y),T=is(Math.max(E.z,v)-h.z);if(E.r&&(S!==_.x||I!==_.y)&&T!==_.z){let F=_.z===void 0||+T<+_.z?[`X${S} Y${I}`,`Z${T}`]:[`Z${T}`,`X${S} Y${I}`];for(let U of F)d.push(`${y==="G0"?"":"G0 "}${U}`),y="G0";_={x:S,y:I,z:T};continue}if(S===_.x&&I===_.y&&T===_.z)continue;let C=E.r?"G0":"G1",w=C===y?"":C;S!==_.x&&(w+=` X${S}`),I!==_.y&&(w+=` Y${I}`),T!==_.z&&(w+=` Z${T}`),!E.r&&E.f!==b&&(w+=` F${Math.round(E.f)}`,b=E.f),w=w.trim(),!(!w||w===C)&&(d.push(w),y=C,_={x:S,y:I,z:T})}}return d.push("M5",o,"M30",""),d.join(`
`)}function rm(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,a=null,l=null;for(let o of n.ops){if(!o.enabled||!o.moves)continue;(!l||o.tool.id!==l.id)&&(s+=(io(o.tool)?e:0)+(l?i:0),l=o.tool);let h=0;for(let f of o.moves){if(a){let d=Math.hypot(f.x-a.x,f.y-a.y,f.z-a.z);h+=d/(f.r?t:f.f)*60}a=f}o.seconds=h,s+=h}return s}var is,eM,Rs,nM,om=le(()=>{so();is=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},eM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Rs=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>eM[t]??"")})`,nM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function iM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let a=0;a<3;a++){let l=Number(i[a+1])-s[a];if(l)return l>0}return!i[4]}function am(n="",t=5e3){let e=async a=>{let l=await fetch(n+a);if(!l.ok)throw new Error(`${a}: ${l.status}`);return l.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([a,l])=>iM(a?.edition,l?.currentVersion)).catch(()=>!1),s=new Promise(a=>setTimeout(()=>a(!1),t));return Promise.race([i,s])}function lm({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let a=e||(l=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}));return new Promise(l=>{let o=[],h=null,f=()=>{t.removeEventListener("message",d),clearTimeout(h),clearTimeout(g),l(o)},d=p=>{let x=p?.data;x?.type!=="cnc-data"||typeof x.data!="string"||!x.data.trim().startsWith("[SPINDLE:")||(o.push(x.data.trim()),clearTimeout(h),h=setTimeout(f,s))},g=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>a({command:"$SPINDLESH",meta:{sourceId:"ncCut2D",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var cm=le(()=>{});function Nu(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let l=-i;l<=i;l++)for(let o=-i;o<=i;o++){let h=Math.hypot(o,l)*t;if(h>e+1e-6)continue;let f=Math.min(h,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let g=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(g)}s.push(o,l,d,h)}let a=Float32Array.from(s);return a.inner=Math.max(0,e-t*Math.SQRT1_2),a}function sM(n,t,e,i,s,a){let l=Math.hypot(i.x-e.x,i.y-e.y),o=Math.max(1,Math.ceil(l/(n.cell*.5))),h=!1;for(let f=s?0:1;f<=o;f++){let d=f/o,g=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,x=e.z+(i.z-e.z)*d;if(x>=n.top)continue;let _=Math.round(g),b=Math.round(p);for(let y=0;y<t.length;y+=4){let v=_+t[y],A=b+t[y+1];if(v<0||A<0||v>=n.nx||A>=n.ny)continue;let E=A*n.nx+v,S=x+t[y+2];if(n.h[E]>S+1e-4){if(s){n.h[E]>S+.05&&t[y+3]<=t.inner&&(h=!0);continue}n.h[E]=S,n.op[E]=a+1}}}return h}function hm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Du(n,t,e,i,s){let a=(t.kind==="threadmill"?t.neck:t.diameter)/2,l=n.cell,o=a/l,h=t.kind==="ball"?H=>a-Math.sqrt(Math.max(0,a*a-H*H)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(H=>k=>k/H)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:g,sy:p,wx:x,wy:_,gap:b,deep:y,nx:v,ny:A}=n,E=1.5*l,S=o+1.5,I=(H,k,W,J)=>{let B=Math.hypot(k,W);if(B>S)return;let K=B*l;if(K<=a){let j=J+h(K);if(d[H]>j+1e-4)d[H]=j,n.op[H]=s+1,b[H]=1/0,y[H]=-1/0;else if(d[H]<j-1e-4)return;a-K>y[H]&&(y[H]=a-K,f&&a-K<E&&B>1e-6?(g[H]=k/B*(a-K),p[H]=W/B*(a-K),x[H]=-k/B,_[H]=-W/B):(g[H]=0,p[H]=0,x[H]=0,_[H]=0))}else f&&d[H]>J+1e-4&&K-a<b[H]&&(b[H]=K-a,g[H]=k/B*(a-K),p[H]=W/B*(a-K),x[H]=-k/B,_[H]=-W/B)},T=(e.x-n.x0)/l,C=(e.y-n.y0)/l,w=(i.x-n.x0)/l,N=(i.y-n.y0)/l;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let H=w-T,k=N-C,W=H*H+k*k,J=Math.max(0,Math.floor(Math.min(T,w)-S)),B=Math.min(v-1,Math.ceil(Math.max(T,w)+S)),K=Math.max(0,Math.floor(Math.min(C,N)-S)),j=Math.min(A-1,Math.ceil(Math.max(C,N)+S));for(let rt=K;rt<=j;rt++)for(let Z=J;Z<=B;Z++){let dt=W>0?Math.max(0,Math.min(1,((Z-T)*H+(rt-C)*k)/W)):0;I(rt*v+Z,Z-(T+H*dt),rt-(C+k*dt),e.z)}return}let F=Math.hypot(i.x-e.x,i.y-e.y),U=Math.max(1,Math.ceil(F/(l*.5))),G=Math.ceil(S);for(let H=1;H<=U;H++){let k=H/U,W=T+(w-T)*k,J=C+(N-C)*k,B=e.z+(i.z-e.z)*k;if(B>=n.top)continue;let K=Math.max(0,Math.floor(W-G)),j=Math.min(v-1,Math.ceil(W+G)),rt=Math.max(0,Math.floor(J-G)),Z=Math.min(A-1,Math.ceil(J+G));for(let dt=rt;dt<=Z;dt++)for(let St=K;St<=j;St++)I(dt*v+St,St-W,dt-J,B)}}function um(n,t){let e=new Li(n.stock,t||Li.cellFor(n.stock)),i=[];return n.ops.forEach((s,a)=>{if(!s.enabled||!s.moves)return;let l=Nu(s.tool,e.cell),o=null;for(let h of s.moves)o&&sM(e,l,o,h,!!h.r,a)&&i.push({op:s.id,at:h}),o=h}),{hm:e,collisions:i}}var Li,fm=le(()=>{Li=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Pc=le(()=>{Lr();ju();Sf();Tf();Af();im();Au();Iu();om();cm();fm();so();Jc();to()});function oM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function aM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gm),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function cM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Fe.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Uu)}function hM(n){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function uM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gm))}function fM(n){this.enabled!==!1&&this._handleKeyDown(n)}function dM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Fe.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Fe.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Uu)}function pM(n){switch(this._trackPointer(n),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Fe.NONE}}function mM(n){this.enabled!==!1&&n.preventDefault()}function gM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var pm,Uu,gm,Ic,mm,rM,an,Rn,Fe,Fu,Rc,xm=le(()=>{na();pm={type:"change"},Uu={type:"start"},gm={type:"end"},Ic=new Vi,mm=new Dn,rM=Math.cos(70*su.DEG2RAD),an=new tt,Rn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fu=1e-6,Rc=class extends Go{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new On,this._lastTargetPosition=new tt,this._quat=new On().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new tt,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new tt,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=aM.bind(this),this._onPointerDown=oM.bind(this),this._onPointerUp=lM.bind(this),this._onContextMenu=mM.bind(this),this._onMouseWheel=uM.bind(this),this._onKeyDown=fM.bind(this),this._onTouchStart=dM.bind(this),this._onTouchMove=pM.bind(this),this._onMouseDown=cM.bind(this),this._onMouseMove=hM.bind(this),this._interceptControlDown=gM.bind(this),this._interceptControlUp=xM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pm),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;an.copy(e).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=l!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),e.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let o=an.length();l=this._clampDistance(o*this._scale);let h=o-l;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){let o=new tt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;let f=new tt(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(o),this.object.updateMatrixWorld(),l=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Ic.origin.copy(this.object.position),Ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ic.direction))<rM?this.object.lookAt(this.target):(mm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ic.intersectPlane(mm,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fu||this._lastTargetPosition.distanceToSquared(this.target)>Fu?(this.dispatchEvent(pm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){an.setFromMatrixColumn(e,0),an.multiplyScalar(-t),this._panOffset.add(an)}_panUp(t,e){this.screenSpacePanning===!0?an.setFromMatrixColumn(e,1):(an.setFromMatrixColumn(e,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(t),this._panOffset.add(an)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let a=an.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,a=e-i.top,l=i.width,o=i.height;this._mouse.x=s/l*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(l,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function ym(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new oe(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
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
diffuseColor.rgb = mix(diffuseColor.rgb, uBase, onWall);`).replace("#include <normal_fragment_begin>",me.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")+`
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function _m(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new oe(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let a=new Co(i);a.colorSpace=Sn;let l=new To(new hr({map:a,depthTest:!1,transparent:!0}));return l.scale.set(e*2,e,1),l.renderOrder=6,l}var $n,Pr,yM,Lc,vm=le(()=>{na();xm();$n={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524"},Pr={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};yM=(n,t)=>n.some(e=>e.key===t);Lc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new _c({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new Mo,this.camera=new _n(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Rc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new ko(16777215,4478310,1.6));let t=new mr(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new mr(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Gn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new tt((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),a=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),l=new tt(-.45,-.8,.75).normalize(),o=[];for(let g of[t[0],e[0]])for(let p of[t[1],e[1]])for(let x of[t[2],e[2]])o.push(new tt(g,p,x));let h=s.clone(),f=a*2,d=()=>{this.camera.position.copy(h).addScaledVector(l,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(h),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let g=0;g<8;g++){d();let p=1/0,x=-1/0,_=1/0,b=-1/0;for(let I of o){let T=I.clone().project(this.camera);p=Math.min(p,T.x),x=Math.max(x,T.x),_=Math.min(_,T.y),b=Math.max(b,T.y)}let y=Math.max((x-p)/2,(b-_)/2);if(!(y>0))break;let v=f*Math.tan(this.camera.fov*Math.PI/360),A=v*this.camera.aspect,E=new tt().setFromMatrixColumn(this.camera.matrixWorld,0),S=new tt().setFromMatrixColumn(this.camera.matrixWorld,1);h.addScaledVector(E,(p+x)/2*A).addScaledVector(S,(_+b)/2*v),f*=y/(1-i)}d(),this.controls.target.copy(h),this.controls.update()}showPart(t,e=[]){this.clear();let i=new Ge;i.setAttribute("position",new ze(t.positions,3)),i.setIndex(new ze(t.indices,1)),i.computeVertexNormals();let s=new Ae(i,new En({color:9348283,metalness:.15,roughness:.55,side:vn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let a=new vs(new fr(i,25),new ni({color:2832972,transparent:!0,opacity:.55}));this.content.add(a);for(let o of e)this.addLoops(o.loops,o.z,o.color,o.dashed,o.opacity);i.computeBoundingBox();let l=i.boundingBox;this.keepCamera||this.frame(l.min.toArray(),l.max.toArray())}addLoops(t,e,i,s,a=.95){for(let l of t){let o=l.map(([g,p])=>new tt(g,p,e)),h=new Ge().setFromPoints([...o,o[0]]),f=s?new Fo({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:a,depthTest:!1}):new ni({color:i,transparent:!0,opacity:a,depthTest:!1}),d=new _s(h,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),a=new Vo;if(a.setFromCamera(new jt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let h=a.intersectObjects(this.markers)[0];if(h?.object.userData.axis){this.onAxis?.(h.object.userData.axis);return}if(h){this.onMarker(h.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let l=a.intersectObject(this.pickMesh)[0];if(!l||!l.face)return;let o=l.face.normal.clone();o.dot(a.ray.direction)>0&&o.negate(),this.onPick([o.x,o.y,o.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:a,color:l,accent:o="#4c6ef5"}){this.clear();let h=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,g=Math.max(h,f,d),p=new Gi(h,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let x=new Ae(p,new En({color:l,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(x.renderOrder=2,this.content.add(x),this.content.add(new vs(new fr(p),new ni({color:new oe(l).multiplyScalar(.6)}))),e){let v=new Ge;v.setAttribute("position",new ze(e.positions,3)),v.setIndex(new ze(e.indices,1)),v.computeVertexNormals(),this.partMesh=new Ae(v,new En({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let _=a==="bed"?t.bottom:t.top,b=g*.014;this.markers=[];for(let v of i){let A=v.key===s,E=new Ae(new Xi(A?b*1.3:b,24,16),new Fn({color:A?o:16777215}));if(E.position.set(v.x,v.y,_),E.userData.key=v.key,E.renderOrder=4,E.material.depthTest=!1,!A){let I=new Ae(new Xi(b*1.25,24,16),new Fn({color:6187893,depthTest:!1}));I.renderOrder=3,E.add(I)}let S=new Ae(new Xi(b*3.5,12,8),new Fn({visible:!1}));if(S.userData.key=v.key,E.add(S),this.markers.push(S),this.content.add(E),A){let I=new Ae(new Oo(b*1.6,b*2,40),new Fn({color:o,transparent:!0,depthTest:!1,side:vn}));I.position.copy(E.position),I.renderOrder=4,this.content.add(I),this.pulse=I;let T=g*.24;for(let[C,w,N]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let F=new Ho(new tt(...C),E.position,T,w,T*.15,T*.065);F.line.visible=!1;let U=new Ae(new ii(g*.0028,g*.0028,T*.86,12),new Fn({color:w,depthTest:!1}));U.position.y=T*.43,U.renderOrder=5,F.add(U),F.cone.material.depthTest=!1,F.renderOrder=5,F.cone.renderOrder=5,this.content.add(F);let G=_m(N,w,g*.05);G.position.copy(E.position).add(new tt(...C).multiplyScalar(T*1.18)),this.content.add(G);let H=new Ae(new ii(T*.1,T*.1,T*1.3,10),new Fn({visible:!1}));H.quaternion.setFromUnitVectors(new tt(0,1,0),new tt(...C)),H.position.copy(E.position).add(new tt(...C).multiplyScalar(T*.65)),H.userData.axis=N.toLowerCase(),this.content.add(H),this.markers.unshift(H)}}}let y=_m("Front",9675444,g*.04);y.position.set((t.minX+t.maxX)/2,t.minY-g*.08,t.bottom),this.content.add(y),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),yM(i,s)||(this.pulse=null),this.onFrame=v=>{if(!this.pulse)return;let A=v%1600/1600;this.pulse.scale.setScalar(1+A*1.6),this.pulse.material.opacity=.8*(1-A),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new tt),a=t==="x"?new tt(1,0,0):new tt(0,0,1);i.matrixAutoUpdate=!1;let l=performance.now();return new Promise(o=>{let h=f=>{let d=Math.min(1,(f-l)/e),g=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Oe().makeRotationAxis(a,Math.PI*g)).multiply(new Oe().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(h):o()};requestAnimationFrame(h)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,a=t.ny,l=s*a,o=new Float32Array(l*3),h=new Float32Array(l*3),f=new oe(e);for(let A=0;A<a;A++)for(let E=0;E<s;E++){let S=A*s+E;o[S*3]=t.x0+E*t.cell,o[S*3+1]=t.y0+A*t.cell,o[S*3+2]=t.h[S],h[S*3]=f.r,h[S*3+1]=f.g,h[S*3+2]=f.b}let d=new Uint32Array((s-1)*(a-1)*6),g=0;for(let A=0;A<a-1;A++)for(let E=0;E<s-1;E++){let S=A*s+E,I=S+1,T=S+s,C=T+1;d[g++]=S,d[g++]=I,d[g++]=C,d[g++]=S,d[g++]=C,d[g++]=T}let p=new Ge;p.setAttribute("position",new ze(o,3).setUsage(Es)),p.setAttribute("color",new ze(h,3).setUsage(Es));let x=new Float32Array(l*3);for(let A=0;A<l;A++)x[A*3+2]=1;p.setAttribute("normal",new ze(x,3).setUsage(Es));let _=new Float32Array(l*4);for(let A=0;A<l;A++)_[A*4+2]=t.h[A],_[A*4+3]=t.h[A];p.setAttribute("wall",new ze(_,4).setUsage(Es)),p.setIndex(new ze(d,1));let b=new En({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Pr.aluminum?.5:.05,side:vn});ym(b,t.bottom,!1,f);let y=new Ae(p,b);this.content.add(y),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let v=new En({color:f.clone().multiplyScalar(.7),roughness:.9,side:vn});if(ym(v,t.bottom,!0),this.content.add(new Ae(p,v)),i){let A=new Ge;A.setAttribute("position",new ze(i.positions,3)),A.setIndex(new ze(i.indices,1)),A.computeVertexNormals(),this.partGhost=new Ae(A,new En({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Gn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(a-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let g=0;g<t.nx;g++)i.push(g);for(let g=1;g<t.ny;g++)i.push(g*t.nx+t.nx-1);for(let g=t.nx-2;g>=0;g--)i.push((t.ny-1)*t.nx+g);for(let g=t.ny-2;g>=0;g--)i.push(g*t.nx);let s=new Float32Array(i.length*6),a=new Float32Array(i.length*6),l=[],o=[[0,-1],[1,0],[0,1],[-1,0]],h=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let g=0;g<i.length;g++){let p=i[g],x=t.x0+p%t.nx*t.cell,_=t.y0+Math.floor(p/t.nx)*t.cell;s.set([x,_,t.h[p],x,_,t.bottom],g*6);let[b,y]=o[g<h[0]?0:g<h[1]?1:g<h[2]?2:3];if(a.set([b,y,0,b,y,0],g*6),g<i.length-1){let v=g*2;l.push(v,v+1,v+3,v,v+3,v+2)}}let f=new Ge;f.setAttribute("position",new ze(s,3).setUsage(Es)),f.setAttribute("normal",new ze(a,3)),f.setIndex(l);let d=new Ae(f,new En({color:e.clone().multiplyScalar(.85),roughness:.85,side:vn}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:a,geo:l,base:o}=s,h=a.nx,f=a.ny,d=a.h,g=l.attributes.position,p=l.attributes.color,x=l.attributes.normal,_=l.attributes.wall,b=new oe,y=Math.max(0,t),v=Math.min(f-1,e),A=a.cell*1.5,E=(w,N,F)=>{let U=d[N*h+w],G=0;for(let H=-1;H<=1;H++)for(let k=-1;k<=1;k++){let W=w+k,J=N+H;(k||H)&&W>=0&&J>=0&&W<h&&J<f&&(G=Math.max(G,F*(d[J*h+W]-U)))}return G};for(let w=y;w<=v;w++)for(let N=0;N<h;N++){let F=w*h+N;g.array[F*3]=a.x0+N*a.cell+(a.sx?a.sx[F]:0),g.array[F*3+1]=a.y0+w*a.cell+(a.sy?a.sy[F]:0),g.array[F*3+2]=d[F];let U=a.op[F];if(U){let G=i[U-1];G.ink?b.copy(o).lerp(G,.9):(b.copy(o).lerp(G,.28),b.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[F]-a.bottom)/Math.max(1,a.top-a.bottom)))))}else b.copy(o);p.array[F*3]=b.r,p.array[F*3+1]=b.g,p.array[F*3+2]=b.b}let S=g.array,I=Math.max(0,y-1),T=Math.min(f-1,v+1);for(let w=I;w<=T;w++)for(let N=0;N<h;N++){let F=w*h+N,U=_.array,G=E(N,w,1),H=E(N,w,-1);if(U[F*4]=0,U[F*4+1]=0,U[F*4+2]=d[F],U[F*4+3]=d[F],a.wx&&(a.wx[F]||a.wy[F])&&(G>A||H>A)){U[F*4]=a.wx[F],U[F*4+1]=a.wy[F],U[F*4+2]=d[F]-H,U[F*4+3]=d[F]+G,x.array[F*3]=0,x.array[F*3+1]=0,x.array[F*3+2]=1;continue}let k=(w*h+Math.max(0,N-1))*3,W=(w*h+Math.min(h-1,N+1))*3,J=(Math.max(0,w-1)*h+N)*3,B=(Math.min(f-1,w+1)*h+N)*3,K=S[W]-S[k],j=S[W+1]-S[k+1],rt=S[W+2]-S[k+2],Z=S[B]-S[J],dt=S[B+1]-S[J+1],St=S[B+2]-S[J+2],Gt=j*St-rt*dt,Wt=rt*Z-K*St,te=K*dt-j*Z,ut=Math.hypot(Gt,Wt,te)||1;te<0&&(Gt=-Gt,Wt=-Wt,te=-te),x.array[F*3]=Gt/ut,x.array[F*3+1]=Wt/ut,x.array[F*3+2]=te/ut}g.addUpdateRange(y*h*3,(v-y+1)*h*3),p.addUpdateRange(y*h*3,(v-y+1)*h*3),x.addUpdateRange(I*h*3,(T-I+1)*h*3),_.addUpdateRange(I*h*4,(T-I+1)*h*4),g.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=!0,_.needsUpdate=!0;let C=s.sides.g.attributes.position;s.sides.edge.forEach((w,N)=>{C.array[N*6+2]=d[w]}),C.needsUpdate=!0}setTool(t,e){for(let g of[...this.tool.children])this.tool.remove(g),g.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let g=new En({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new En({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),x=6,_=26,b=3.5,y=new Ae(new bs(b*.55,x,32),p);y.rotation.x=-Math.PI/2,y.position.z=x/2;let v=new Ae(new ii(b,b,_,32),g);v.rotation.x=Math.PI/2,v.position.z=x+_/2,this.tool.add(y,v);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,a=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),l=new En({color:14015457,metalness:.85,roughness:.3}),o;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let g=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);o=new Ae(new bs(i,g,48),l),o.rotation.x=-Math.PI/2,o.position.z=g/2}else if(t.kind==="ball"){o=new Gn;let g=new Ae(new ii(i,i,a-i,64),l);g.rotation.x=Math.PI/2,g.position.z=i+(a-i)/2;let p=new Ae(new Xi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),l);p.rotation.x=Math.PI/2,p.position.z=i,o.add(g,p)}else o=new Ae(new ii(i,i,a,64),l),o.rotation.x=Math.PI/2,o.position.z=a/2;let h=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new Ae(new ii(h,h,f,32),new En({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=a+f/2,this.tool.add(o,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Gn;for(let e of t){let i=e.track;if(!i)continue;let s=[],a=[];for(let o=4;o<i.length;o+=4)(i[o+3]>0?s:a).push(i[o-4],i[o-3],i[o-2]+.02,i[o],i[o+1],i[o+2]+.02);let l=(o,h,f)=>{if(!o.length)return;let d=new Ge;d.setAttribute("position",new Ve(o,3));let g=new vs(d,new ni({color:h,transparent:!0,opacity:f}));g.renderOrder=3,this.paths.add(g)};l(s,$n[e.kind]||"#1abc9c",.75),l(a,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function vM(){return new Promise((n,t)=>{let e=indexedDB.open(_M,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function ku(n,t){let e=await vM();return new Promise((i,s)=>{let a=e.transaction("kv",n),l=t(a.objectStore("kv"));a.oncomplete=()=>{e.close(),i(l?.result)},a.onerror=a.onabort=()=>{e.close(),s(a.error)}})}function bM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function bm(){let n=await ia("recent");if(Array.isArray(n))return n;let t=await ia("last");if(!t?.bytes)return[];let e=Dc(t.name,t.bytes);await sa(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await sa("recent",i),await Nc("last"),i}async function Mm(n,t,e=Dc(n.name,n.bytes)){await sa(`part:${e}`,n);let i=MM(n.name,n.bytes);t.some(a=>a.key===i)&&await Nc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(a=>a.key!==e&&a.key!==i)];for(let a of s.slice(Bu))await Nc(`part:${a.key}`);return await sa("recent",s.slice(0,Bu)),s.slice(0,Bu)}async function zu(n,t){await Nc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await sa("recent",e),e}var _M,ia,sa,Nc,Bu,Dc,MM,Sm=le(()=>{_M="nccam";ia=n=>ku("readonly",t=>t.get(n)).catch(()=>null),sa=(n,t)=>ku("readwrite",e=>e.put(t,n)).catch(()=>{}),Nc=n=>ku("readwrite",t=>t.delete(n)).catch(()=>{}),Bu=10,Dc=(n,t)=>`${n}|${t.byteLength}|${bM(t)}`;MM=(n,t)=>`${n}|${t.byteLength}`});function wm(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=wM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Em(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Tm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,a=wm(e.getAttribute("width")),l=wm(e.getAttribute("height")),o=s?i[2]:a?.user??0,h=s?i[3]:l?.user??0,f=a&&s?a.mm/i[2]:l&&s?l.mm/i[3]:a?a.mm/a.user:25.4/96,d=a&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",g=document.createElement("div");g.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(o&&p.setAttribute("width",String(o)),h&&p.setAttribute("height",String(h))),g.appendChild(p),document.body.appendChild(g);let x=[],_={},b=y=>{_[y]=(_[y]||0)+1};try{AM(p);let y=s?i[3]:h||p.getBBox().height,v=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let A of v){if(A.closest(EM))continue;let E=getComputedStyle(A);if(E.display==="none"||E.visibility==="hidden")continue;let S=A.nodeName.toLowerCase();if(S==="text"){b("text");continue}if(S==="image"){b("image");continue}let I=E.stroke!=="none"&&parseFloat(E.strokeOpacity)!==0?Em(E.stroke):null,T=E.fill!=="none"&&parseFloat(E.fillOpacity)!==0?Em(E.fill):null;if(!I&&!T)continue;let C=A.getCTM();if(!C)continue;let w=TM(A);for(let N of CM(A,S)){let F=N.pts.map(([G,H])=>[(C.a*G+C.c*H+C.e)*f,(y-(C.b*G+C.d*H+C.f))*f]),U=ls(F,N.closed);U.length<2||x.push({pts:U,closed:N.closed&&U.length>2,color:I||T,layer:w,filled:!!T})}}}finally{g.remove()}return{shapes:x,units:d,skipped:_}}function TM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function AM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",a=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,l=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||l.setAttribute(f.name,f.value);let o=parseFloat(i.getAttribute("x"))||0,h=parseFloat(i.getAttribute("y"))||0;if(l.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${o} ${h})`),a&&!a.contains(i)){let f=a.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:a.innerHTML}):a.cloneNode(!0);f.removeAttribute("id"),l.appendChild(f)}i.replaceWith(l)}}}function CM(n,t){switch(t){case"path":try{return Vc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[un(n,"x1"),un(n,"y1")],[un(n,"x2"),un(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=un(n,"r");return e>0?[{pts:oa(un(n,"cx"),un(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=un(n,"rx"),i=un(n,"ry");if(!(e>0&&i>0))return[];let s=aa(un(n,"cx"),un(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=un(n,"x"),i=un(n,"y"),s=un(n,"width"),a=un(n,"height");if(!(s>0&&a>0))return[];let l=n.hasAttribute("rx")?un(n,"rx"):un(n,"ry"),o=n.hasAttribute("ry")?un(n,"ry"):l;if(l=Math.min(l,s/2),o=Math.min(o,a/2),!(l>0))return[{pts:[[e,i],[e+s,i],[e+s,i+a],[e,i+a],[e,i]],closed:!0}];let h=Math.max(l,o),f=(g,p,x)=>Fs(0,0,h,x,x+Math.PI/2,!0).map(([_,b])=>[g+_/h*l,p+b/h*o]),d=[...f(e+s-l,i+a-o,0),...f(e+l,i+a-o,Math.PI/2),...f(e+l,i+o,Math.PI),...f(e+s-l,i+o,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var wM,EM,un,Am=le(()=>{Pc();wM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},EM="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";un=(n,t)=>parseFloat(n.getAttribute(t))||0});function Pm(n){return Cm||=(async()=>{let t=async a=>{let l=await fetch(n.file(`lib/${a}`));if(!l.ok)throw new Error(`lib/${a}: ${l.status}`);return URL.createObjectURL(new Blob([await l.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw Cm=null,t})}var Cm,Im=le(()=>{Cm=null});function Oc(n,t,e){if(n=String(n??""),PM.test(n))return null;n=n.replace(/,/g,".");var i=RM(n,t,e);return i!==null?i:IM(n,t,e)}function Rm(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function IM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Rm(e),a=t?25.4:1,l=0,o=function(){for(;i[l]===" ";)l++},h=function(){var x=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(l));if(!x||+x[2]==0)return null;l+=x[0].length;var _=x[1]!=null?x[1]/x[2]:parseFloat(x[3]);return x[4]?Object.prototype.hasOwnProperty.call(s,x[4])?{v:_*s[x[4]],d:1}:null:{v:_,d:0}},f,d=function(x){if(o(),!x&&(i[l]==="-"||i[l]==="+")){var _=i[l++]==="-",b=d(!0);return b&&{v:_?-b.v:b.v,d:b.d}}if(i[l]!=="(")return h();l++;var y=f();return o(),!y||i[l]!==")"?null:(l++,y)},g=function(){for(var x=d();;){o();var _=i[l];if(_!=="*"&&_!=="/")return x;l++;var b=d();if(!x||!b)return null;if(_==="*"){if(x.d+b.d>1)return null;x={v:x.v*b.v,d:x.d+b.d}}else{if(b.d||b.v===0)return null;x={v:x.v/b.v,d:x.d}}}};f=function(){for(var x=g();;){o();var _=i[l];if(_!=="+"&&_!=="-")return x;l++;var b=g();if(!x||!b)return null;x.d!==b.d&&(x.d?b={v:b.v*a,d:1}:x={v:x.v*a,d:1}),x={v:_==="+"?x.v+b.v:x.v-b.v,d:x.d}}};var p=f();return o(),!p||l<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/a:p.v).toFixed(t?4:3))}function RM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var a=parseFloat(s[2]),l;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;l=a+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;l=a/+s[5]}else l=a;s[1]==="-"&&(l=-l);var o=Rm(e),h=s[6];if(!h)return l;if(!Object.prototype.hasOwnProperty.call(o,h))return null;var f=l*o[h],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function Hu(n,t){return parseFloat(n.toFixed(t?4:3))}function LM(n,t){return t?n/Vu:n}function NM(n,t){if(!t)return n;for(var e=n*Vu,i=Hu(n,!0),s=0;s<=4;s++){var a=parseFloat(e.toFixed(s));if(Hu(a/Vu,!0)===i)return a}return e}function Lm(n,t){return String(Hu(LM(n,t),t))}function Nm(n,t,e){var i=Oc(n,t,e);return i==null?null:NM(i,t)}function Dm(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(o){return o&&o.getAttribute&&o.tagName==="INPUT"&&o.getAttribute("data-unit")?o:null}function s(o){var h=Oc(o.value,e(),o.getAttribute("data-unit"));h==null||String(h)===o.value.trim()||(o.value=h,o.dispatchEvent(new Event("input",{bubbles:!0})))}function a(o){var h=i(o.target);h&&s(h)}function l(o){var h=i(o.target);if(!(!h||h.disabled||h.readOnly)){if(o.key==="Enter"){s(h);return}if(!(t.arrows===!1||o.key!=="ArrowUp"&&o.key!=="ArrowDown")&&!(h.parentNode&&h.parentNode.classList&&h.parentNode.classList.contains("nc-step"))){var f=e(),d=Oc(h.value,f,h.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var g=o.ctrlKey||o.metaKey?.001:o.shiftKey?10:o.altKey?.1:1;h.hasAttribute("data-integer")&&(g=Math.max(1,g));var p=d+(o.key==="ArrowUp"?g:-g),x=parseFloat(h.getAttribute("data-min")!=null?h.getAttribute("data-min"):h.getAttribute("min"));if(isFinite(x)&&p<x){if(!Number.isInteger(x)){o.preventDefault();return}p=x}p=parseFloat(p.toFixed(f?4:3)),o.preventDefault(),String(p)!==h.value&&(h.value=p,h.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(h))}}}return n.addEventListener("blur",a,!0),n.addEventListener("keydown",l,!0),function(){n.removeEventListener("blur",a,!0),n.removeEventListener("keydown",l,!0)}}function Om(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(E,S,I){var T=E.getAttribute(S)!=null?E.getAttribute(S):E.getAttribute(I),C=T==null||T===""?NaN:parseFloat(T);return isFinite(C)?C:null}function a(E){var S=t.stepOf&&t.stepOf(E,i())||{step:s(E,"data-step","step"),min:s(E,"data-min","min"),max:s(E,"data-max","max")};return{step:S.step>0?S.step:1,min:S.min==null?-1/0:S.min,max:S.max==null?1/0:S.max}}function l(E){var S=E.value.trim();if(!S)return null;var I=E.getAttribute("data-unit")?Oc(S,i(),E.getAttribute("data-unit")):Number(S.replace(",","."));return I==null||!isFinite(I)?null:I}function o(E){var S=String(E);return S.indexOf(".")<0?0:S.length-S.indexOf(".")-1}function h(E,S){E.dispatchEvent(new Event(S,{bubbles:!0}))}function f(E,S,I){if(E.disabled||E.readOnly)return!1;var T=a(E),C=T.step*(I||1),w=l(E),N=w==null?S>0?Math.max(C,T.min):T.min:(S>0?Math.floor(w/C+1e-6)+1:Math.ceil(w/C-1e-6)-1)*C;if(!isFinite(N))return!1;N=Math.min(T.max,Math.max(T.min,N));var F=String(Number(N.toFixed(o(T.step)+2)));return F===E.value.trim()?!1:(E.value=F,h(E,"input"),!0)}function d(E){var S=E.input,I=a(S),T=l(S);E.minus.disabled=S.disabled||T!=null&&T<=I.min+1e-9,E.plus.disabled=S.disabled||T!=null&&T>=I.max-1e-9,E.el.classList.toggle("is-disabled",!!S.disabled)}var g=null,p=null;function x(){if(g&&(clearTimeout(g),g=null),p){var E=p;p=null,h(E,"change")}}function _(E,S,I){var T=e.createElement("button");return T.type="button",T.className="nc-step-btn",T.textContent=E,T.tabIndex=-1,T.setAttribute("aria-label",(S>0?"Increase ":"Decrease ")+(I.getAttribute("aria-label")||I.id||"value")),T.addEventListener("pointerdown",function(C){if(!(C.button!==0||T.disabled)){C.preventDefault(),x(),p=I,f(I,S);var w=400,N=function(){if(!f(I,S))return x();w=Math.max(50,w*.8),g=setTimeout(N,w)};g=setTimeout(N,w)}}),["pointerup","pointerleave","pointercancel"].forEach(function(C){T.addEventListener(C,x)}),T.addEventListener("contextmenu",function(C){C.preventDefault()}),T.addEventListener("click",function(C){C.detail===0&&f(I,S)&&h(I,"change")}),T}function b(E){E.key!=="ArrowUp"&&E.key!=="ArrowDown"||(E.preventDefault(),f(E.target,E.key==="ArrowUp"?1:-1,E.shiftKey?10:1)&&h(E.target,"change"))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var y=e.createElement("style");y.id="nc-step-css",y.textContent=DM,e.head.appendChild(y)}var v=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(E){if(!(E.parentNode&&E.parentNode.classList&&E.parentNode.classList.contains("nc-step"))){var S={el:e.createElement("div"),input:E,minus:_("\u2212",-1,E),plus:_("+",1,E)};S.el.className="nc-step",E.parentNode.insertBefore(S.el,E),S.el.appendChild(S.minus),S.el.appendChild(E),S.el.appendChild(S.plus),E.addEventListener("keydown",b),v.push(S)}});function A(){v.forEach(d)}return n.addEventListener("input",A),n.addEventListener("change",A),A(),{refresh:A,unwire:function(){x(),n.removeEventListener("input",A),n.removeEventListener("change",A),v.forEach(function(E){E.input.removeEventListener("keydown",b),E.el.parentNode.insertBefore(E.input,E.el),E.el.parentNode.removeChild(E.el)}),v=[]}}}var Vu,PM,DM,Fm=le(()=>{Vu=25.4;PM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;DM='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step>input{flex:1 1 0;min-width:0;width:auto;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}'});var Um={};Xu(Um,{mountApp:()=>FM});function FM(n,t,e){let i={get:async D=>{let V=await fetch(t.base+D);if(!V.ok)throw new Error(`${D}: ${V.status}`);return V.json()},post:(D,V)=>fetch(t.base+D,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(V)}),put:(D,V)=>fetch(t.base+D,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(V)})},s="/api/plugins/com.tmuka.nccut2d/settings",a={},l=async D=>{let V={...a,...D};try{let ht=await i.put(s,V);if(!ht.ok)throw new Error(`ncSender said ${ht.status}`);return a=V,!0}catch(ht){return console.warn("[ncCut2D] settings save failed:",ht),!1}},o={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},h=new Lc,f=D=>!!D.toolNumber&&(!o.slots||D.toolNumber<=o.slots),d=(D,V)=>fs.num(D,o.units,V),g=(D,V)=>fs.len(D,o.units,V),p=()=>o.units==="in",x=D=>Lm(D,p()),_=D=>{let V=Nm(D.value,p());return V!=null&&Number.isFinite(V)&&V>0?V:null},b=0,y=am(t.base).then(D=>{o.safeZCommand=D});(async()=>{let[D,V,ht,ct,Q,pt]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);a=Q&&typeof Q=="object"?Q:{};try{let It=(Array.isArray(pt)?pt:pt?.plugins||[]).find(Tt=>Tt.id==="com.tmuka.spoilboard-toolbox");if(It&&It.enabled!==!1){let Tt=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),Ft=parseFloat(Tt?.stockT);o.stockT=Ft>0?Ft*(Tt.units==="imperial"?25.4:1):0}}catch{o.stockT=0}o.saveToFm=!!a.saveToFileManager,o.units=fs.unitsFrom(D?.unitsPreference),o.numbering=D?.tool?.numbering==="toolId"?"toolId":"slot",o.slots=Math.max(0,Number(D?.tool?.count)||0);let Xt=D?.tool?.probe?Number(D?.tool?.probeToolNumber)||99:null,ge=Number(D?.safeZHeight);o.safeZ=Number.isFinite(ge)?ge:null,o.tools=Ff(Array.isArray(V)?V:V?.tools),o.numbering=Of(o.numbering,o.tools,o.slots,Xt);let yt=ht?.settings||{},Ht=It=>{let Tt=parseFloat(yt[It]?.value);return Number.isFinite(Tt)&&Tt>0?Tt:null},L=ct?.machineState,$=!!yt[395]||/grblhal/i.test(ct?.greetingMessage||""),at=L?.connected&&L?.status==="Idle"&&(!ct?.senderStatus||ct.senderStatus==="idle"),it=$&&at?Uf(await lm({base:t.base})):[];o.limits={...Bf(yt,it),maxFeed:Math.min(Ht("110")||1/0,Ht("111")||1/0,1/0),maxPlunge:Ht("112")||void 0},Number.isFinite(o.limits.maxFeed)||delete o.limits.maxFeed;let lt=Math.min(Ht("120")||1/0,Ht("121")||1/0);Number.isFinite(lt)&&(o.limits.accel=lt),o.maxRapid=Math.min(Ht("110")||5e3,Ht("111")||5e3),Ht("130")&&Ht("131")&&(o.travel={x:Ht("130"),y:Ht("131"),z:Ht("132")}),o.connected=!!ct?.machineState?.connected,dt(),o.recent=await bm(),o.recent.length&&!o.a&&!o.loading&&J(o.recent[0].key)})();let v=0,A=/\.(dxf|svg|pdf|ai)$/i;async function E(D,V=null){if(!D&&!V)return;let ht=++v,ct=()=>ht!==v,Q=V?V.name:D.name;if(!A.test(Q)){o.error=/\.(step|stp|stl|3mf)$/i.test(Q)?"That\u2019s a 3D part: open it in ncCAM. ncCut2D reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",dt();return}o.fileName=Q,o.loading=`Reading ${Q}\u2026`,o.error="",o.plan=null,o.result=null,o.a=null,o.part=null,o.sel=new Set,o.step=1,o.maxStep=1,dt();try{let pt=V?V.bytes:await D.arrayBuffer();if(ct())return;let Xt=Dc(Q,pt);if(!V&&o.recent.some($=>$.key===Xt)){let $=await ia(`part:${Xt}`);if(ct())return;$?.bytes&&B($.bytes,pt)&&(V={...$,bytes:pt})}let ge=Q.split(".").pop().toLowerCase(),yt;if(ge==="dxf"?yt=Xc(new TextDecoder().decode(pt)):ge==="svg"?yt=Tm(new TextDecoder().decode(pt)):yt=await Wc(new Uint8Array(pt.slice(0)),await Pm(t)),ct())return;let Ht=Ju(yt.shapes);if(!Ht.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let L=Object.entries(yt.skipped||{}).filter(([,$])=>$>0).map(([$,at])=>`${at} ${$}`);if(o.info={units:yt.units,notes:L.length?`Not drawn: ${L.join(", ")} (convert text and hatches to curves to cut them).`:""},o.raw=Ht.shapes,o.bytes=pt.slice(0),o.partKey=Xt,o.scale=V?.scale||1,await S(V?.job),ct())return;W()}catch(pt){if(ct())return;o.error=pt.message||String(pt),o.fileName="",o.a=null}o.loading="",dt()}async function S(D){let V=o.scale===1?o.raw:Zu(o.raw,[o.scale,0,0,o.scale,0,0]),ht=o.groups;if(o.a=Tc(V),o.groups=Ru(o.a),D?.groups&&ht?.length){let Q={};for(let pt of o.groups){let Xt=ht.find(ge=>ge.idx.includes(pt.idx[0]));Xt&&D.groups[Xt.key]&&(Q[pt.key]=D.groups[Xt.key])}D={...D,groups:Q}}await e("load",{shapes:V});let ct=em(o.a,null);D?.material&&(D={...D,material:no(D.material)}),o.job=D?{...ct,...D,stock:{...ct.stock,...D.stock,...D.stock?.fit!==!1?{width:ct.stock.width,depth:ct.stock.depth}:{}},groups:D.groups||{},shapes:D.shapes||{}}:ct;for(let Q of Object.keys(o.job.shapes))+Q>=o.a.shapes.length&&delete o.job.shapes[Q];o.sel=new Set([...o.sel].filter(Q=>Q<o.a.shapes.length)),await C()}let I=Promise.resolve();function T(D){return I=I.then(async()=>{o.loading="Resizing the drawing\u2026",dt();try{o.scale=D,o.result=null,o.maxStep=Math.min(o.maxStep,3),await S(o.job),W()}catch(V){o.error=V.message||String(V)}o.loading="",dt()}),I}async function C(D=!1){if(!o.a||!(o.job?.stock.thickness>0)){o.plan=null,o.part=null,dt();return}let V=++b;o.planning=!0,D&&(o.result=null),dt(),D&&await y;let ht=performance.now();try{let ct=await e("plan",{tools:o.tools,job:{...o.job,units:o.units},limits:o.limits,paths:D,gcodeOptions:{name:o.fileName,numbering:o.numbering,safeZHeightMm:o.safeZ,safeZCommand:o.safeZCommand},timing:{maxRapid:o.maxRapid||5e3}});if(V!==b)return;o.slow=F(performance.now()-ht,D)??(D?null:o.slow),o.plan=ct.plan,o.part=ct.part,W(),D&&(o.result=ct,o.simChecks=null)}catch(ct){V===b&&(o.error=ct.message||String(ct))}V===b&&(o.planning=!1,dt())}let w={plan:6e3,paths:15e3,tip:5e3},N=()=>{let D=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,V=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return D&&V};function F(D,V){return!N()||D<(V?w.paths:w.plan)?null:`${V?"Making the toolpaths":"Planning"} took ${Math.round(D/1e3)} s on this small computer. ncCut2D runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function U(D,V=""){return`<div class="ncc-busy" ${V?`style="${V}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${ce(D)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): ncCut2D works there, usually several times faster.</div></div></div>`}let G=null,H=setInterval(()=>{if(!n.isConnected){clearInterval(H);return}if(!(o.loading||o.planning||o.result&&!o.simChecks&&o.step===4)){G=null;return}G??=performance.now();let V=performance.now()-G,ht=Math.floor(V/1e3);n.querySelectorAll("[data-elapsed]").forEach(ct=>{ct.textContent=ht>=2?` ${ht} s`:""}),V>=w.tip&&N()&&n.querySelectorAll("[data-slowtip]").forEach(ct=>{ct.hidden=!1})},500),k=null;function W(){if(!o.bytes||!o.job)return;clearTimeout(k);let D={name:o.fileName,bytes:o.bytes,job:o.job,scale:o.scale,savedAt:Date.now()},V=o.partKey,ht=o.recent[0]?.key!==V;k=setTimeout(async()=>{o.recent=await Mm(D,o.recent,V),ht&&dt()},400)}async function J(D){let V=await ia(`part:${D}`);if(V?.bytes)return E(null,V);o.recent=await zu(D,o.recent),o.error="That drawing is no longer kept in this browser.",dt()}function B(D,V){if(D.byteLength!==V.byteLength)return!1;let ht=new Uint8Array(D),ct=new Uint8Array(V);for(let Q=0;Q<ht.length;Q++)if(ht[Q]!==ct[Q])return!1;return!0}function K(){let D=o.bytes?o.partKey:null;return o.recent.filter(V=>V.key!==D)}function j(D){let V=(Date.now()-D)/864e5;return V<1?"today":V<2?"yesterday":V<30?`${Math.floor(V)} days ago`:new Date(D).toLocaleDateString()}let rt=null,Z=(D,V)=>D.dataset.tabcount!==void 0?{step:1,min:1,max:12}:D.dataset.tabsize?V?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:D.dataset.chamfersize!==void 0?V?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:V?.0625:1,min:0};function dt(){if(!n.isConnected)return;let D=n.querySelector("[data-keep-scroll]"),V=D?D.scrollTop:0,ht=n.querySelector(".ncc-body"),ct=ht&&n.dataset.step===String(o.step)?ht.scrollTop:0;n.dataset.step=o.step;let Q=o.step,pt=[o.a?"Give the stock\u2019s thickness, then choose how each kind of shape is cut and how deep.":"Drop a drawing. ncCut2D groups alike shapes so you choose each kind once.","Pick the material. ncCAM sets the speeds, feeds and depth of each pass.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][Q-1],Xt=[o.a?"What to cut":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",o.simChecks&&!o.simChecks.ok?"Check the warnings":"Ready to cut"][Q-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">ncCut2D<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">DXF, SVG, PDF or AI to G-code</div></div>
        <div class="ncc-steps">${OM.map((L,$)=>{let at=$+1,it=at===Q?"on":at<o.maxStep||at<Q?"done":"";return`<button class="ncc-step ${it}" type="button" data-go="${at}" ${at<=o.maxStep?"":"disabled"}><span class="ncc-num">${it==="done"?"\u2713":at}</span>${ce(L)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${$e.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${ce(Xt)}</h1><p class="ncc-lede">${ce(pt)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${o.connected?"ok":""}"></span>${o.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${Q===3?"fixed":""}">${[te,qe,ft,xt][Q-1]()}</div>
        <div class="ncc-foot">${St()}</div>
      </section>
      ${o.toast?`<div class="ncc-toast" role="status">${ce(o.toast)}</div>`:""}`;let ge=n.querySelector("[data-keep-scroll]");ge&&(ge.scrollTop=V),rt&&rt.unwire(),rt=Om(n,{selector:"input[data-unit], input[data-tabcount]",imperial:p,stepOf:Z});let yt=n.querySelector("[data-viewer]");if(yt){yt.replaceWith(h.el);let L=o.loading||Q===4&&!o.result?U(o.loading||"Making toolpaths\u2026"):"";h.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach($=>$.remove()),h.el.insertAdjacentHTML("beforeend",(Q===4?Lt():"")+L),h.fit(),Q===2&&ot(),Q===3&&mt(),Q===4&&o.result&&Qt()}let Ht=n.querySelector(".ncc-body");Ht&&ct&&(Ht.scrollTop=ct)}function St(){let D=`<button class="ncc-back" type="button" data-go="${o.step-1}" ${o.step>1?"":"disabled"}>Back</button>`;if(o.step===1){let ht=o.a?o.job?.stock.thickness>0?o.plan&&!o.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${D}${ht?`<span class="ncc-foot-note">${ht}</span>`:""}<button class="ncc-next" type="button" data-go="2" ${o.plan&&o.plan.ops.length&&!o.loading&&!o.planning?"":"disabled"}>Next: Stock ${$e.next}</button>`}if(o.step===2)return`${D}<button class="ncc-next" type="button" data-go="3">Next: Operations ${$e.next}</button>`;if(o.step===3){let ht=o.plan&&o.plan.ops.some(ct=>ct.enabled);return`${D}<button class="ncc-next" type="button" data-go="4" ${ht&&!o.planning?"":"disabled"}>Make toolpaths ${$e.next}</button>`}let V=o.simChecks&&!o.simChecks.ok;return`${D}${V?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next" type="button" data-act="load" ${o.result&&o.simChecks&&!V?"":"disabled"}>${$e.load}Load into ncSender</button>`}let Gt={outside:$n.cutout,inside:$n.inside,pocket:$n.pocket,online:$n.online,off:"#8a94a3"},Wt=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function te(){if(!o.a&&!o.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${$e.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${Wt}" data-file hidden></label>
        ${o.error?`<div class="ncc-hint bad" style="max-width: 520px">${$e.warn}<span>${ce(o.error)}</span></div>`:""}
        ${K().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${K().map(V=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${ce(V.key)}"><span class="ncc-file-name">${ce(V.name)}</span><span class="ncc-file-sub">${j(V.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${ce(V.key)}" aria-label="Forget ${ce(V.name)}" title="Forget">${$e.close}</button></div>`).join("")}</div>`:""}
        ${o.tools.length?"":`<div class="ncc-hint" style="max-width: 520px">${$e.info}<span>Your Tool Library is empty. Add your end mills in Settings \u2192 Tool Library so ncCut2D can pick them.</span></div>`}
      </div>`;let D=o.a;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${$e.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${ce(o.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${D?`${d(D.size[0])} \xD7 ${g(D.size[1])} \xB7 ${D.shapes.length} shape${D.shapes.length===1?"":"s"}`:"&nbsp;"}</div></div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${K().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${o.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${K().map(V=>`<option value="${ce(V.key)}">${ce(V.name)} \xB7 ${j(V.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${Wt}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${D?gt():U(o.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Click a shape to choose its cut on its own; shift-click for more. ${ut()}</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${D?`${ue()}${Me()}${pe()}${ae()}${Pe(!0)}`:""}
      </div>`}let ut=()=>["outside","inside","pocket","online","off"].map(D=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${Gt[D]}"></span> ${ce(Ec[D])}</span>`).join(" ");function gt(){let D=o.a,[V,ht]=D.size,ct=Math.max(V,ht)*.03+1,Q=Cr(o.groups),pt=D.shapes.map((yt,Ht)=>Ht).sort((yt,Ht)=>(D.areas[Ht]||0)-(D.areas[yt]||0)),Xt=Math.max(V,ht)/500,ge=pt.map(yt=>{let Ht=D.shapes[yt],L=ns(D,o.job,yt,Q),$=Ht.pts.map((It,Tt)=>`${Tt?"L":"M"}${It[0].toFixed(3)} ${(ht-It[1]).toFixed(3)}`).join("")+(D.loops[yt]?"Z":""),at=Gt[L.cut],it=o.sel.has(yt),lt=L.cut==="pocket"&&D.loops[yt]?`fill="${at}" fill-opacity="0.22"`:D.loops[yt]?'fill="transparent"':'fill="none"';return`<path d="${$}" data-shape="${yt}" stroke="${it?"var(--color-accent)":at}" stroke-width="${(it?3:1.4)*Xt}" ${L.cut==="off"?`stroke-dasharray="${4*Xt} ${3*Xt}"`:""} ${lt} vector-effect="non-scaling-stroke" style="cursor: pointer"><title>${ce(ee(yt))} \xB7 ${ce(Ec[L.cut])}${kt(L)}</title></path>`}).join("");return`<svg viewBox="${-ct} ${-ct} ${V+2*ct} ${ht+2*ct}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">${ge}</svg>`}let kt=D=>D.cut==="off"?"":D.depth===null||D.depth===void 0?" \xB7 through":` \xB7 ${g(D.depth)} deep`;function ee(D){let V=o.a,ht=V.circles[D];if(!V.loops[D])return"Line";if(ht)return`\xD8${g(2*ht.r)} circle`;let ct=zc([V.shapes[D]]);return`${d(ct.w)} \xD7 ${g(ct.h)} shape`}function Bt(D){let V=D.idx.length,ht=V>1?`${V} \xD7 `:"";if(D.kind==="outline")return V>1?`Outline (${V} shapes joined)`:"Outline";if(D.kind==="line")return V>1?`${V} lines`:"A line";if(D.kind==="counterbore"){let{sizes:ct,step:Q,last:pt}=D.label;return`${ht}\xD8${g(ct[Q])} ${pt?"hole through the":Q?"inner step of the":"outer step of the"} counterbore${V>1?"s":""} (${ct.map(Xt=>d(Xt)).join(" / ")})`}return D.kind==="circle"?`${ht}\xD8${g(D.label.d)} circle${V>1?"s":""}`:`${ht}${d(D.label.w)} \xD7 ${g(D.label.h)} ${D.kind==="rect"?"rectangle":"shape"}${V>1?"s":""}`}let he=D=>D?["outside","inside","pocket","online","off"]:["online","off"];function _e(D,V,ht){let ct=he(ht).map(Xt=>`<option value="${Xt}" ${V.cut===Xt?"selected":""}>${ce(Ec[Xt])}</option>`).join(""),Q=V.depth===null||V.depth===void 0,pt=V.cut==="off"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${ce(D)}" ${Q?"checked":""}> Through</label>
      ${Q?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${o.units})" data-depth="${ce(D)}" value="${x(V.depth)}"><span class="ncc-unit">${o.units} deep</span>`}`;return`<div class="ncc-choose"><select class="ncc-select" data-cut="${ce(D)}" aria-label="Cut">${ct}</select>${pt}</div>`}function ae(){let D=Cr(o.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${o.groups.map(ht=>{let ct=ns(o.a,o.job,ht.idx[0],D),Q=ht.idx.filter(pt=>o.job.shapes[pt]).length;return`<div class="ncc-decide" data-hover="${ce(ht.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${Gt[ct.cut]}"></span>${ce(Bt(ht))}${Q?`<small> \xB7 ${Q} set on ${Q>1?"their":"its"} own</small>`:""}</div>
        ${_e(ht.key,ct,ht.kind!=="line")}
      </div>`}).join("")}</div>`}function pe(){if(!o.sel.size)return"";let D=[...o.sel],V=Cr(o.groups),ht=ns(o.a,o.job,D[0],V),ct=D.every(pt=>o.a.loops[pt]),Q=D.some(pt=>o.job.shapes[pt]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${D.length>1?`${D.length} shapes selected`:ce(ee(D[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${_e("sel",ht,ct)}
        ${Q?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function Me(){let D=o.job.stock.thickness,V=D?x(D):"";return`<div class="ncc-card ${D?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${D?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${o.units})" data-thick value="${V}" placeholder="?"><span class="ncc-unit">${o.units}</span>${o.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${x(o.stockT)} ${o.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${x(o.stockT)} ${o.units}">Stock</button>`:""}</div></div>
      </div>`}function ue(){let D=o.a,V=zc(o.raw),ht=o.info?.units==null||o.info?.units==="unitless",ct=Math.round(o.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((Q,pt)=>`<div class="ncc-field"><label for="ncc-size${pt}">${Q} (${o.units})</label><input id="ncc-size${pt}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${pt}" value="${x(D.size[pt])}"></div>`).join("")}</div>
        <div class="ncc-row-sub">${ct===100?"As drawn":`Scaled to ${ct}%`}${o.info?.units?` \xB7 the file says ${ce(o.info.units)}`:""}.${ct!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${ht&&ct===100&&Math.max(V.w,V.h)<50?`<div class="ncc-hint">${$e.info}<span>Only ${d(Math.max(V.w,V.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${o.info?.notes?`<div class="ncc-hint">${$e.info}<span>${ce(o.info.notes)}</span></div>`:""}
      </div>`}function Pe(){let D=o.slow?`<div class="ncc-hint">${$e.info}<span>${ce(o.slow)}</span></div>`:"";return o.plan?D+o.plan.warnings.map(V=>`<div class="ncc-hint ${V.kind==="notool"?"bad":""}">${V.kind==="notool"?$e.warn:$e.info}<span>${ce(V.text)}</span></div>`).join(""):D}let Le=null;function qe(){let D=o.job,V=o.plan?.stock||Ac(o.a,D),ht=Object.entries(hs).map(([Q,pt])=>`<button class="ncc-pick ncc-mat ${D.material===Q?"sel":""}" type="button" data-material="${Q}"><span class="ncc-mat-swatch" style="background: ${Pr[Q]}"></span>${ce(pt.name)}<small>${ce(pt.note)}</small></button>`).join(""),ct=(Q,pt,Xt)=>`<div class="ncc-field"><label for="ncc-${Q}">${pt}</label><input id="ncc-${Q}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-stock="${Q}" value="${x(Xt)}" ${D.stock.fit&&Q!=="thickness"?"disabled":""}></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${ht}</div></div>
        <div class="ncc-card">
          ${Ue("fit","Size the stock to the drawing",`Adds ${g(D.stock.margin)} on every side`,D.stock.fit)}
          <div class="ncc-fields">${ct("width",`Width X (${o.units})`,V.width)}${ct("depth",`Depth Y (${o.units})`,V.depth)}${ct("thickness",`Thickness Z (${o.units})`,V.thickness)}</div>
        </div>
        <div class="ncc-card">
          ${Ue("tabs","Leave tabs to hold the part",D.tabs.enabled?`${d(nt().height)} \xD7 ${g(nt().length)}, so the part stays put until you cut it free`:"The part comes loose at the end",D.tabs.enabled)}
          ${D.tabs.enabled?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Number of tabs</span><input class="ncc-input ncc-mono" type="text" inputmode="numeric" autocomplete="off" data-tabcount aria-label="Number of tabs" value="${D.tabs.count}"></div>
          ${Ee("height","Tab thickness","Thinner tabs","Thicker tabs")}
          ${Ee("length","Tab length","Shorter tabs","Longer tabs")}`:""}
        </div>
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${z(V)}
          <div style="font-size: 14px">X Y zero: <strong>${ce(Xe(D.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${D.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${D.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let Ue=(D,V,ht,ct)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${ce(V)}</div><div class="ncc-row-sub">${ce(ht)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${ct}" aria-label="${ce(V)}" data-toggle="${D}"></button></div>`;function Xe(D){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[D]}let nt=()=>({...ui(o.job.material),...Object.fromEntries(["height","length"].filter(D=>o.job.tabs[D]!=null).map(D=>[D,o.job.tabs[D]]))}),Qe=()=>o.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function Ee(D,V,ht,ct){let Q=nt()[D];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${V}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${D}" aria-label="${V} (${o.units})" value="${x(Q)}"></div>`}function z(D){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${d(D.width)} \xD7 ${d(D.depth)} \xD7 ${g(D.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let R=null;function ot(){let D=o.plan?.stock||Ac(o.a,o.job),V=Kp.map(Q=>({key:Q,...Lu(D,{xy:Q,z:"top"})})),ht=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",ct=`${o.part?.positions?.length}|${D.width}|${D.depth}|${D.thickness}`;h.keepCamera=R===ct,h.showZero({stock:D,part:o.part,points:V,selected:o.job.zero.xy,zFace:o.job.zero.z,color:Pr[o.job.material],accent:ht}),R=ct,Le=null,Yt=null,h.onPick=null,h.onMarker=Q=>{Q!==o.job.zero.xy&&(o.job.zero.xy=Q,We())},h.onAxis=null}function ft(){let D=o.plan;if(!D)return U("Planning\u2026","position: static; flex: 1");let V=D.ops.map(yt=>{let Ht=Rt(yt);return`<div class="ncc-op ${yt.enabled?"":"off"} ${o.focusOp===yt.id?"focus":""}" data-focus="${yt.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${$n[yt.kind]} 16%, transparent); color: ${$n[yt.kind]}">${$e[yt.kind]||$e.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${ce(yt.label)}</div><div class="ncc-op-sub ncc-mono">${ce(yt.detail)}</div></div>
        <select class="ncc-select" data-tool="${yt.id}" aria-label="Tool for ${ce(yt.label)}">${Ht.map(L=>`<option value="${L.id}" ${L.id===yt.tool.id?"selected":""}>T${us(L,o.numbering)} \xB7 ${ce(L.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${yt.enabled}" aria-label="${ce(yt.label)}" data-op="${yt.id}"></button>
      </div>`}).join(""),ht=Cc(D),ct=new Map;for(let yt of D.ops)yt.enabled&&yt.kind!=="face"&&ct.set(yt.tool.id,(ct.get(yt.tool.id)||0)+1);let Q=[...ct].sort((yt,Ht)=>Ht[1]-yt[1])[0]?.[0],pt=D.ops.find(yt=>yt.enabled&&yt.tool.id===Q)||D.ops.find(yt=>yt.enabled),Xt=pt?.feeds,ge=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(Vn).map(([yt,Ht])=>`<button type="button" class="${o.job.finish===yt?"sel":""}" data-finish="${yt}">${Ht.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${g(.2,o.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[o.job.finish]}</div>
            ${Xt?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${ce(pt.tool.name)}<br>${ce(hs[o.job.material].name)}${Xt.rpm>0?` \xB7 ${Xt.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${o.units==="in"?`${d(Xt.feed,1)} in/min`:`${Xt.feed.toLocaleString()} mm/min`} \xB7 ${g(Xt.stepdown,o.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${ht.map(yt=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${us(yt,o.numbering)}</span> ${ce(yt.name)}</span><span class="ncc-slot ${f(yt)?"":"hand"}">${f(yt)?`Slot ${yt.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${ht.some(yt=>!yt.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-ops">${V}</div>${At()}${Pe(!1)}<div class="ncc-plan-pair-in">${ge}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${ge}</div>
      </div>`}function mt(){let V=(o.plan?.ops||[]).filter(ht=>ht.enabled&&ht.kind!=="face").flatMap(ht=>{let ct=o.focusOp&&o.focusOp!==ht.id;return ht.kind==="chamfer"?ht.show.map(pt=>({loops:pt.loops,z:pt.z+.05,color:$n.chamfer,opacity:ct?.2:1,top:pt.z})):{loops:ht.region||(ht.lines||[]).map(pt=>pt.pts)||[],z:ht.kind==="cutout"?ht.zTop+.05:Math.max(ht.zBottom,0)+.05,color:$n[ht.kind],dashed:ht.kind==="cutout",opacity:ct?.2:1,top:ht.zTop}});h.keepCamera=Le===o.part?.positions,h.showPart(o.part,V),Le=o.part?.positions,Yt=null,R=null,h.onFrame=null,h.onMarker=null,h.onPick=null}function At(){let D=o.job.chamfer,V=D?.size>0,ht=V?D.size:Fc.size,ct=D?.edges||"all",Q=V?o.plan.ops.some(pt=>pt.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${ce(Q)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${V}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${V?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${o.units})" value="${x(ht)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([pt,Xt])=>`<button type="button" class="${ct===pt?"sel":""}" data-chamfer-edges="${pt}">${Xt}</button>`).join("")}</div>`:""}
      </div>`}function Rt(D){let V=D.kind==="drill"?["drill"]:D.kind==="face"?["surfacing","flat"]:D.kind==="finish3d"?["ball","flat"]:D.kind==="chamfer"?["vbit","chamfer"]:D.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(D.kind)?["flat","pen","drag knife"]:["flat"],ht=o.tools.filter(ct=>V.includes(ct.kind)&&(D.angle==null||Math.abs(ct.angle/2-D.angle)<=1.5)).sort((ct,Q)=>Q.diameter-ct.diameter);return ht.some(ct=>ct.id===D.tool.id)?ht:[D.tool,...ht]}function xt(){let D=o.result,V=D?.plan,ht=V?Cc(V):[],ct=V?V.ops.filter(Q=>Q.enabled).reduce((Q,pt,Xt,ge)=>Q+(Xt>0&&ge[Xt-1].tool.id!==pt.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${Dt()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${V?Math.max(1,Math.round(D.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${ht.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${V?ct:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${Nt()}</div>
        ${o.slow?`<div class="ncc-hint">${$e.info}<span>${ce(o.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${ce(Mt())}${D?` \xB7 ${(D.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A ncCut2D"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${o.saveToFm?"Load into ncSender also saves it in ncCut2D.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!o.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
        </div>
      </div>`}let Mt=()=>`${(o.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")}.nc`;function Nt(){let D=o.simChecks;return D?D.items.map(V=>`<div class="ncc-check"><span class="ncc-ck ${V.state}">${V.state==="bad"?$e.cross:V.state==="info"?"!":$e.check}</span><span>${ce(V.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${o.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let q={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function Dt(){if(!o.result)return"";let V=o.result.plan.ops.filter(Q=>Q.enabled&&Q.track),ht=q.total||1,ct=V[Math.max(0,q.opIndexAt?.(q.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${q.playing?"Pause":"Play"}">${q.playing?$e.pause:$e.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(ht)}" aria-valuenow="${Math.round(q.t)}">
          ${V.map(Q=>`<i style="width: ${(Q.seconds||0)/ht*100}%; background: ${$n[Q.kind]}"></i>`).join("")}
          <b style="width: ${q.t/ht*100}%"></b><em style="left: ${q.t/ht*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${Ls(V,ct)}</span><span class="ncc-mono" data-pb="clock">${Uc(q.t)} / ${Uc(ht)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([Q,pt])=>`<button type="button" style="padding: 6px 8px" class="${q.speed===Q?"sel":""}" data-speed="${Q}">${pt}</button>`).join("")}</div>`}function Lt(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${h.paths?.visible!==!1&&o.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${o.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let Yt=null;function Qt(){if(Yt===o.result){se();return}Yt=o.result,Le=null,R=null,h.onMarker=null,h.onPick=null;let D=o.result.plan,V=D.ops.filter(yt=>yt.enabled&&yt.track),ht=Li.cellFor(D.stock,N()?380*380:520*520);q.ops=V,q.hm=hm(new Li(D.stock,ht)),q.colors=D.ops.map(yt=>{let Ht=new oe(yt.tool.kind==="pen"?"#1d3fae":yt.tool.kind==="drag knife"?"#1a1410":$n[yt.kind]);return(yt.tool.kind==="pen"||yt.tool.kind==="drag knife")&&(Ht.ink=!0),Ht}),q.stamps=D.ops.map(yt=>Nu(yt.tool,ht));let ct=0;for(let yt of V)ct+=yt.track.length/4;q.moves=new Float32Array(ct*4),q.opOf=new Uint16Array(ct),q.cum=new Float64Array(ct);let Q=0,pt=0,Xt=null,ge=o.maxRapid||5e3;for(let yt of V){let Ht=D.ops.indexOf(yt);for(let L=0;L<yt.track.length;L+=4,Q++){if(q.moves.set(yt.track.subarray(L,L+4),Q*4),q.opOf[Q]=Ht,Xt){let $=Math.hypot(yt.track[L]-Xt[0],yt.track[L+1]-Xt[1],yt.track[L+2]-Xt[2]);pt+=$/(yt.track[L+3]>0?yt.track[L+3]:ge)*60}Xt=[yt.track[L],yt.track[L+1],yt.track[L+2]],q.cum[Q]=pt}}q.total=pt,q.opIndexAt=yt=>{let Ht=Math.min(ct-1,et(q.cum,yt));return V.indexOf(D.ops[q.opOf[Ht]])},q.t=0,q.i=1,q.cursor=null,q.toolOp=-1,q.snaps=[],q.goal=null,q.cutT=0,h.showStock(q.hm,Pr[D.job.material]||Pr.mdf,o.part);{let yt=q.hm,Ht=[yt.x0,yt.y0,yt.bottom],L=[yt.x0+(yt.nx-1)*yt.cell,yt.y0+(yt.ny-1)*yt.cell,yt.top];for(let $ of V){let at=$.tool.diameter/2;for(let it=0;it<$.track.length;it+=4)$.track[it+3]!==0&&(Ht[0]=Math.min(Ht[0],$.track[it]-at),L[0]=Math.max(L[0],$.track[it]+at),Ht[1]=Math.min(Ht[1],$.track[it+1]-at),L[1]=Math.max(L[1],$.track[it+1]+at))}h.frame(Ht,L)}h.showPaths(V),o.showPaths=o.showPaths??!1,se(),Pt(0),q.speed=5,q.rate=Math.max(1,q.total/600/5),h.onFrame=Te,rs(D),q.playing=!1,kn()}function se(){h.paths&&(h.paths.visible=!!o.showPaths),h.partGhost&&(h.partGhost.visible=!!o.showPart)}function et(D,V){let ht=0,ct=D.length;for(;ht<ct;){let Q=ht+ct>>1;D[Q]<V?ht=Q+1:ct=Q}return ht}let Ct=D=>({x:q.moves[D*4],y:q.moves[D*4+1],z:q.moves[D*4+2],r:q.moves[D*4+3]===0});function vt(D,V=1/0){let ht=q.hm,ct=q.cum.length,Q=1/0,pt=-1,Xt=(yt,Ht,L)=>{let $=o.result.plan.ops[L].tool.diameter/2/ht.cell+3,at=Math.floor((Math.min(yt.y,Ht.y)-ht.y0)/ht.cell-$),it=Math.ceil((Math.max(yt.y,Ht.y)-ht.y0)/ht.cell+$);Q=Math.min(Q,Math.max(0,at)),pt=Math.max(pt,Math.min(ht.ny-1,it))},ge=0;for(;q.i<ct&&q.cum[q.i]<=D;){if((++ge&31)===0&&performance.now()>V)return q.cutT=q.cum[q.i-1],[Q,pt,!1];!q.cursor&&(q.opOf[q.i]!==q.opOf[q.i-1]||Math.floor(q.cum[q.i]/q.total*10)>Math.floor(q.cum[q.i-1]/q.total*10))&&An();let yt=q.cursor||Ct(q.i-1),Ht=Ct(q.i),L=q.opOf[q.i];Ht.r||(Du(ht,o.result.plan.ops[L].tool,yt,Ht,L),Xt(yt,Ht,L)),q.cursor=null,q.i++}if(q.i<ct&&D>q.cum[q.i-1]){let yt=q.cursor||Ct(q.i-1),Ht=Ct(q.i),L=q.opOf[q.i],$=q.cum[q.i-1],at=(D-$)/(q.cum[q.i]-$||1),it=Ct(q.i-1),lt={x:it.x+(Ht.x-it.x)*at,y:it.y+(Ht.y-it.y)*at,z:it.z+(Ht.z-it.z)*at};Ht.r||(Du(ht,o.result.plan.ops[L].tool,yt,lt,L),Xt(yt,lt,L)),q.cursor=lt}return q.cutT=D,[Q,pt,!0]}function Pt(D){let V=q.cum.length;if(!V)return;let ht=Math.min(V-1,et(q.cum,D)),ct=q.opOf[ht];if(ct!==q.toolOp){let yt=o.result.plan.ops[ct];h.setTool(yt.tool,yt.zTop-yt.zBottom),q.toolOp=ct}let Q=Ct(Math.max(0,ht-1)),pt=Ct(ht),Xt=ht>0?q.cum[ht-1]:0,ge=ht>0?Math.max(0,Math.min(1,(D-Xt)/(q.cum[ht]-Xt||1))):1;h.moveTool(Q.x+(pt.x-Q.x)*ge,Q.y+(pt.y-Q.y)*ge,Q.z+(pt.z-Q.z)*ge)}let Ot=0,wt=0,Zt=0,Vt=[1/0,-1],Re={drag:12,catchUp:250};function Te(D){let V=Ot?Math.min(.1,(D-Ot)/1e3):0;if(Ot=D,!q.cum||(q.playing&&(q.t=Math.min(q.total,q.t+V*q.speed*q.rate),q.goal=q.t),q.goal==null))return;let[ht,ct,Q]=vt(q.goal,performance.now()+(q.dragging||q.playing?Re.drag:Re.catchUp));Vt[0]=Math.min(Vt[0],ht),Vt[1]=Math.max(Vt[1],ct),(Q||q.playing||D-Zt>250)&&(h.refreshStock(Vt[0],Vt[1],q.colors),Vt[0]=1/0,Vt[1]=-1,Zt=D),Q&&(q.goal=null),q.playing&&(Pt(q.t),q.t>=q.total?(q.playing=!1,kn()):D-wt>200&&(wt=D,kn()))}let mn=["h","op","sx","sy","wx","wy","gap","deep"];function An(){q.snaps.some(D=>D.i===q.i)||q.snaps.push({i:q.i,data:mn.map(D=>q.hm[D].slice())})}function ss(D){if(D=Math.max(0,Math.min(q.total,D)),D<(q.cutT??0)){let V=q.snaps.filter(ht=>q.cum[ht.i-1]<=D).sort((ht,ct)=>ct.i-ht.i)[0];V?(mn.forEach((ht,ct)=>q.hm[ht].set(V.data[ct])),q.i=V.i):(q.hm.h.fill(q.hm.top),q.hm.op.fill(0),q.hm.sx.fill(0),q.hm.sy.fill(0),q.hm.wx.fill(0),q.hm.wy.fill(0),q.hm.gap.fill(1/0),q.hm.deep.fill(-1/0),q.i=1),q.cursor=null,q.cutT=q.i>1?q.cum[q.i-1]:0,h.refreshStock(0,q.hm.ny-1,q.colors)}q.goal=D,q.t=D,Pt(D),kn()}let Ls=(D,V)=>V?`Step ${D.indexOf(V)+1} of ${D.length} \xB7 ${ce(V.label)} \xB7 T${us(V.tool,o.numbering)}`:"";function kn(){let D=n.querySelector("[data-playbar]");if(!D)return;if(D._result!==o.result||D._total!==q.total||!D.querySelector("[data-scrub]")){D.innerHTML=Dt(),D._result=o.result,D._total=q.total;return}let V=o.result.plan.ops.filter(Ht=>Ht.enabled&&Ht.track),ht=q.total||1,ct=`${q.t/ht*100}%`,Q=V[Math.max(0,q.opIndexAt?.(q.t)??0)],pt=D.querySelector("[data-scrub]");pt.querySelector("b").style.width=ct,pt.querySelector("em").style.left=ct,pt.setAttribute("aria-valuenow",String(Math.round(q.t)));let Xt=(Ht,L)=>{Ht&&Ht.innerHTML!==L&&(Ht.innerHTML=L)};Xt(D.querySelector('[data-pb="step"]'),Ls(V,Q)),Xt(D.querySelector('[data-pb="clock"]'),`${Uc(q.t)} / ${Uc(ht)}`);let ge=D.querySelector('[data-act="play"]'),yt=q.playing?"Pause":"Play";ge.getAttribute("aria-label")!==yt&&(ge.setAttribute("aria-label",yt),ge.innerHTML=q.playing?$e.pause:$e.play);for(let Ht of D.querySelectorAll("[data-speed]"))Ht.classList.toggle("sel",+Ht.dataset.speed===q.speed)}function rs(D){setTimeout(()=>{if(o.result?.plan!==D)return;let V=o.result?.collisions||[],ht=[];if(ht.push(V.length?{state:"bad",text:`${V.length} fast move${V.length>1?"s go":" goes"} into the material (${[...new Set(V.map(pt=>D.ops.find(Xt=>Xt.id===pt.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),o.travel){let pt=D.stock.width<=o.travel.x&&D.stock.depth<=o.travel.y;ht.push(pt?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${d(o.travel.x)} \xD7 ${g(o.travel.y)}).`})}let ct=Cc(D);ht.push(ct.every(pt=>pt.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),D.ops.find(pt=>pt.kind==="cutout"&&pt.enabled)&&ht.push({state:"ok",text:`The cut-out goes ${g(D.job.throughDepth,o.units==="in"?3:1)} into the spoilboard${D.job.tabs.enabled?`, with ${D.job.tabs.count} tabs`:""}`}),D.warnings.some(pt=>pt.kind==="undercut")&&ht.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),o.simChecks={ok:!ht.some(pt=>pt.state==="bad"),items:ht},dt()},50)}let Ir=D=>{if(!(D<1||D>4||D>o.maxStep+1)){if(D===4&&o.step!==4){q.playing=!1,o.step=4,o.maxStep=4,dt(),C(!0);return}o.step=D,o.maxStep=Math.max(o.maxStep,D),D!==4&&(q.playing=!1),dt()}},We=()=>{o.maxStep=Math.min(o.maxStep,Math.max(o.step,3)),o.result=null,C(!1)};n.addEventListener("click",D=>{let V=D.target.closest("[data-shape]");if(V||D.target.closest("[data-drawing]")){let pt=V?+V.dataset.shape:null;return pt===null?o.sel=new Set:D.shiftKey||D.metaKey||D.ctrlKey?o.sel.has(pt)?o.sel.delete(pt):o.sel.add(pt):o.sel=o.sel.size===1&&o.sel.has(pt)?new Set:new Set([pt]),dt()}let ht=D.target.closest("[data-focus]");if(ht&&!D.target.closest("button, select")){o.focusOp=o.focusOp===ht.dataset.focus?null:ht.dataset.focus,dt();return}let ct=D.target.closest("button, [data-scrub]");if(!ct||ct.disabled)return;let Q=ct.dataset;if(Q.go)return Ir(+Q.go);if(Q.stockT!==void 0)return o.stockT>0&&(o.job.stock.thickness=o.stockT),We();if(Q.material)return o.job.material=Q.material,Object.assign(o.job.tabs,ui(Q.material)),We();if(Q.zero)return o.job.zero.xy=Q.zero,We();if(Q.z)return o.job.zero.z=Q.z,We();if(Q.finish)return o.job.finish=Q.finish,We();if(Q.toggle==="fit"){let pt=o.plan?.stock;return o.job.stock.fit=!o.job.stock.fit,!o.job.stock.fit&&pt&&Object.assign(o.job.stock,{width:pt.width,depth:pt.depth,thickness:pt.thickness}),We()}if(Q.scale==="reset")return T(1);if(Q.scale==="inch")return T(fs.INCH);if(Q.act==="unselect")return o.sel=new Set,dt();if(Q.act==="sel-reset"){for(let pt of o.sel)delete o.job.shapes[pt];return We()}if(Q.toggle==="tabs")return o.job.tabs.enabled=!o.job.tabs.enabled,We();if(Q.toggle==="savefm")return o.saveToFm=!o.saveToFm,dt(),l({saveToFileManager:o.saveToFm}).then(pt=>pt||zn("Couldn\u2019t remember Save to File Manager for next time."));if(Q.toggle==="chamfer"){let pt=o.job.chamfer||{};return o.job.chamfer=pt.size>0?{...pt,last:pt.size,size:0}:{edges:"all",...pt,size:pt.last||Fc.size},We()}if(Q.chamferEdges)return o.job.chamfer.edges=Q.chamferEdges,We();if(Q.op)return o.job.disabled[Q.op]=!o.job.disabled[Q.op],We();if(Q.speed)return q.speed=+Q.speed,kn();if(Q.act==="play")return q.t>=q.total&&ss(0),q.playing=!q.playing,Ot=0,kn();if(Q.act==="paths"){o.showPaths=!o.showPaths,se(),ct.classList.toggle("on",o.showPaths);return}if(Q.act==="ghost"){o.showPart=!o.showPart,se(),ct.classList.toggle("on",o.showPart);return}if(Q.act==="close")return qn();if(Q.recentOpen)return J(Q.recentOpen);if(Q.forget)return zu(Q.forget,o.recent).then(pt=>{o.recent=pt,dt()});if(Q.act==="load")return as(ct)}),n.addEventListener("pointerdown",D=>{if(!D.target.closest("[data-scrub]")||!q.cum)return;let ht=q.playing;q.playing=!1,q.dragging=!0;let ct=ge=>{let yt=n.querySelector("[data-scrub]").getBoundingClientRect();yt.width>0&&ss((ge-yt.left)/yt.width*q.total)};ct(D.clientX);let Q=null,pt=ge=>{Q===null&&requestAnimationFrame(()=>{let yt=Q;Q=null,ct(yt)}),Q=ge.clientX},Xt=()=>{q.dragging=!1,window.removeEventListener("pointermove",pt),window.removeEventListener("pointerup",Xt),q.playing=ht&&q.t<q.total,Ot=0,kn()};window.addEventListener("pointermove",pt),window.addEventListener("pointerup",Xt)}),n.addEventListener("change",D=>{let V=D.target;if(V.matches("input[data-unit]")){if(V.dataset.done===V.value)return;V.dataset.done=V.defaultValue=V.value}if(V.matches("[data-file]"))return E(V.files[0]);if(V.matches("[data-recent]"))return V.value&&J(V.value);if(V.dataset.tabcount!==void 0){let ct=Math.round(parseFloat(V.value.replace(",",".")));return Number.isFinite(ct)?(o.job.tabs.count=Math.max(1,Math.min(12,ct)),We()):dt()}if(V.dataset.tabsize){let ct=_(V),Q=Qe();return ct?(o.job.tabs[V.dataset.tabsize]=Math.max(Q.min,Math.min(Q.max,Math.round(ct/Q.grid)*Q.grid)),We()):dt()}if(V.dataset.chamfersize!==void 0){let ct=_(V),Q=o.job.chamfer;return ct?(Q.size=Math.max(Fc.min,Math.min(Fc.max,ct)),Q.last=Q.size,We()):dt()}if(V.dataset.tool)return o.job.toolOverride[V.dataset.tool]=+V.value||V.value,We();if(V.dataset.size){let ct=+V.dataset.size,Q=_(V);if(!(Q&&o.a?.size[ct]>0))return dt();let pt=Q/o.a.size[ct];return Math.abs(pt-1)<1e-9?dt():T(o.scale*pt)}if(V.matches("[data-thick]")){let ct=_(V);return ct&&(o.job.stock.thickness=ct),We()}let ht=V.dataset.cut??V.dataset.through??V.dataset.depth;if(ht!==void 0){let ct=ht==="sel"?[...o.sel].map(Q=>o.job.shapes[Q]||={}):[o.job.groups[ht]||={}];if(ht==="sel"){let Q=Cr(o.groups);[...o.sel].forEach((pt,Xt)=>{let ge=ns(o.a,{...o.job,shapes:{}},pt,Q);ct[Xt].cut===void 0&&Object.assign(ct[Xt],{cut:ge.cut,depth:ge.depth})})}else{let Q=o.groups.find(Xt=>Xt.key===ht),pt=ns(o.a,{...o.job,groups:{},shapes:{}},Q.idx[0],null);ct[0].cut===void 0&&Object.assign(ct[0],{cut:pt.cut,depth:pt.depth})}for(let Q of ct)if(V.dataset.cut!==void 0)Q.cut=V.value,Q.depth=V.value==="pocket"||V.value==="online"?Q.depth??o.job.depths[V.value]:V.value==="off"?Q.depth:null;else if(V.dataset.through!==void 0)Q.depth=V.checked?null:Math.max(.1,Math.min(o.job.depths[Q.cut]||o.job.depths.pocket,(o.job.stock.thickness||6)-.5));else{let pt=_(V);pt&&(Q.depth=pt)}return We()}if(V.dataset.stock){let ct=_(V);return ct&&(o.job.stock[V.dataset.stock]=ct),We()}}),Dm(n,{imperial:p});let os=D=>{D?.isConnected&&D.matches("input[data-unit]")&&D.value!==D.defaultValue&&D.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",D=>os(D.target)),n.addEventListener("keydown",D=>{D.key==="Enter"&&os(D.target)}),n.addEventListener("dragover",D=>{let V=D.target.closest("[data-drop]");V&&(D.preventDefault(),V.classList.add("over"))}),n.addEventListener("dragleave",D=>{let V=D.target.closest("[data-drop]");V&&V.classList.remove("over")}),n.addEventListener("drop",D=>{D.target.closest("[data-drop]")&&(D.preventDefault(),E(D.dataTransfer.files[0]))});function zn(D){o.toast=D,dt(),setTimeout(()=>{o.toast===D&&(o.toast="",dt())},2600)}async function as(D){D.disabled=!0;let V=!!o.saveToFm,ht=V?Ns(Mt()).catch(ct=>ct):null;try{let ct=await i.post("/api/gcode-files/load-temp",{filename:Mt(),content:o.result.gcode});if(!ct.ok)throw new Error(`ncSender said ${ct.status}`);if(V)try{let Q=await ht;if(Q instanceof Error)throw Q;let pt=await i.post("/api/gcode-files/file/save",{path:Q,content:o.result.gcode});if(!pt.ok)throw new Error(`save failed (${pt.status})`)}catch(Q){alert(`The program was loaded, but saving it to File Manager failed: ${Q.message}`)}qn()}catch(ct){D.disabled=!1,zn(`Couldn\u2019t load the program: ${ct.message}`)}}async function Ns(D){let V=D.replace(/\.nc$/,""),ht=new Set,ct=Q=>{for(let pt of Q||[])pt.type==="folder"?ct(pt.children):ht.add(pt.path)};ct((await i.get("/api/gcode-files"))?.tree);for(let Q=1;Q<1e3;Q++){let pt=`ncCut2D/${Q<2?D:`${V} (${Q}).nc`}`;if(!ht.has(pt))return pt}throw new Error("too many saved copies")}function qn(){q.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}dt(),window.__nccut2d={S:o,PLAY:q,viewer:h,seek:D=>ss(D)}}var Fc,OM,ce,Uc,Ke,$e,Bm=le(()=>{na();Pc();vm();Sm();Am();Im();Fm();Fc={size:1,min:.5,max:6,step:.5},OM=["Drawing","Stock & Zero","Operations","Preview & Load"],ce=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Uc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ke=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,$e={close:Ke('<path d="M6 6l12 12M18 6L6 18"/>'),next:Ke('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:Ke('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:Ke('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:Ke('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:Ke('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:Ke('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:Ke('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:Ke('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:Ke('<path d="M3 9h18M3 15h18"/>'),pocket:Ke('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:Ke('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:Ke('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:Ke('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:Ke('<path d="M3 18h6v-6h6V6h6"/>'),cutout:Ke('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:Ke('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:Ke('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:Ke('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:Ke('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Pc();function Ou(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=Tc(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:a,gcodeOptions:l,timing:o}){if(!n)throw new Error("No drawing open.");let h=nm(n,e,i,s),f=Eu(h);a&&qp(h);let d=a?rm(h,o):0,g=a?sm(h,l):"",p=a?um(h,Li.cellFor(h.stock,300*300)).collisions.map(x=>({op:x.op,at:x.at})):[];for(let x of h.ops){if(!x.moves)continue;let _=new Float32Array(x.moves.length*4);x.moves.forEach((b,y)=>{_[y*4]=b.x,_[y*4+1]=b.y,_[y*4+2]=b.z,_[y*4+3]=b.r?0:b.f}),x.track=_,delete x.moves}return{plan:h,gcode:g,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var km="0.1.5-mxc1jaxo";if(typeof document>"u"){let n=Ou();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcCut2D=window.NcCut2D||{};n.build!==km&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=km,n.mount=async(i,s)=>{let{mountApp:a}=await Promise.resolve().then(()=>(Bm(),Um));try{a(i,s,await t(s))}catch(l){i.textContent=`ncCut2D could not start: ${l.message||l}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let l=0,o=new Map;s.onmessage=({data:d})=>{let g=o.get(d.id);g&&(o.delete(d.id),d.ok?g.resolve(d.result):g.reject(new Error(d.error)))};let h=(d,g={},p=[])=>new Promise((x,_)=>{let b=++l;o.set(b,{resolve:x,reject:_}),s.postMessage({...g,id:b,type:d},p)});if(await Promise.race([h("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return h.worker=s,h;s.terminate()}let a=Ou();return await a({type:"init"}),(l,o={})=>a({...o,type:l})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
