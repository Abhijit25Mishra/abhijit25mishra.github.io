import{d as e,i as t,n,o as r,r as i,s as a,u as o}from"./shell-B236ukbF.js";import{L as s,X as c,Z as l,_t as u,a as d,ct as f,lt as p,pt as m,t as h,vt as g,z as _}from"./three.module-6Jmxs4kw.js";import{t as v}from"./GLTFLoader-DAxozya5.js";var y=`/assets/face-DCgQWi6q.glb`,b={head:0,teethTop:1,teethLow:1,hair:2,brows:3,shirt:4,eyeL:5,eyeR:5},x=13,S=`
float inkSum(float x, float duty) { return floor(x) * duty + clamp(fract(x) - 0.5 + duty * 0.5, 0.0, duty); }
float inkLine(float phase, float duty) {
  float span = max(fwidth(phase), 1e-4);
  return clamp((inkSum(phase + span * 0.5, duty) - inkSum(phase - span * 0.5, duty)) / span, 0.0, 1.0);
}`,C=`
attribute float _open;
attribute float _tone;
uniform vec3 uTurn;
uniform vec3 uBody;
uniform vec3 uShift;
uniform float uShrug;
uniform float uRise;
uniform mat3 uGaze;
uniform vec3 uEyeAt;
uniform float uEyeSize;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vBall;
varying float vOpen;
varying float vTone;
varying float vRise;
#include <morphtarget_pars_vertex>
mat3 turnBy(vec3 a) {
  vec3 c = cos(a);
  vec3 s = sin(a);
  mat3 x = mat3(1.0, 0.0, 0.0, 0.0, c.x, s.x, 0.0, -s.x, c.x);
  mat3 y = mat3(c.y, 0.0, -s.y, 0.0, 1.0, 0.0, s.y, 0.0, c.y);
  mat3 z = mat3(c.z, s.z, 0.0, -s.z, c.z, 0.0, 0.0, 0.0, 1.0);
  return y * x * z;
}
void main() {
  #include <beginnormal_vertex>
  #include <morphinstance_vertex>
  #include <morphnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  vBall = position;
  #ifdef EYE
    transformed = uEyeAt + uGaze * transformed * uEyeSize;
    objectNormal = uGaze * objectNormal;
  #endif
  float hold = smoothstep(-2.0, -1.12, transformed.y);
  float shoulder = smoothstep(-1.4, -2.2, transformed.y);
  vec3 pivot = vec3(0.0, -1.25, -0.72);
  mat3 turn = turnBy(mix(uBody, uTurn, hold));
  vLocal = transformed;
  vRise = smoothstep(0.0, 1.0, uRise * 1.9 - (1.4 - transformed.y) * 0.24);
  vec3 placed = turn * (transformed - pivot) + pivot + uShift * mix(0.25, 1.0, hold);
  placed.y += uShrug * shoulder;
  placed.z = mix(-0.4, placed.z, vRise);
  vNormal = turn * objectNormal;
  vWorld = placed;
  vOpen = _open;
  vTone = _tone * 8.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(placed, 1.0);
}`,w=`
uniform vec3 uGround;
uniform vec3 uInk;
uniform vec3 uKey;
uniform float uDay;
uniform float uLines;
uniform float uTilt;
uniform float uSink;
uniform float uHigh;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vBall;
varying float vOpen;
varying float vTone;
varying float vRise;
${S}
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float noise(float x) { float i = floor(x); float f = fract(x); return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f)); }
void main() {
  vec3 n = normalize(vNormal);
  vec3 eyeward = normalize(cameraPosition - vWorld);
  float facing = clamp(dot(n, eyeward), 0.0, 1.0);
  float key = max(0.0, (dot(n, uKey) + 0.08) / 1.08);
  float rim = pow(max(0.0, dot(n, normalize(vec3(-uKey.x * 1.5, 0.35, -0.55)))), 1.6);
  float open = clamp(vOpen * 1.25, 0.0, 1.0);
  float light = pow(key, 1.45) * mix(0.2, 1.0, open) + 0.08 * open;
  float phase = (vLocal.y + uTilt * vRise * vLocal.z) * uLines;
  float tone = 1.0;
  float solid = 0.0;
  #if KIND == 0
    tone = vTone;
    light *= mix(0.25, 1.0, smoothstep(0.1, 0.5, open));
  #elif KIND == 1
    tone = 0.95;
    light = 0.9 * smoothstep(0.215, 0.11, abs(vLocal.x));
  #elif KIND == 2
    float strands = noise(vTone * 13.0) * 0.7 + noise(vTone * 31.0) * 0.3;
    float sheen = pow(max(0.0, dot(n, normalize(uKey + vec3(0.1, 0.75, 0.0)))), 3.0);
    light = 0.035 + light * 0.1 + (sheen * 0.8 + rim * 0.4) * mix(0.25, 1.0, smoothstep(0.35, 0.65, strands));
    phase += ((strands - 0.5) * 0.7 + vLocal.x * uLines * 0.45) * vRise;
    rim = 0.0;
  #elif KIND == 3
    light = 0.05 * noise(vTone * 30.0);
  #elif KIND == 4
    tone = 0.42;
  #elif KIND == 5
    vec3 q = normalize(vBall);
    float ring = acos(clamp(q.z, -1.0, 1.0));
    float soft = fwidth(ring) + 1e-4;
    float iris = smoothstep(0.52 + soft, 0.52 - soft, ring);
    float pupil = smoothstep(0.22 + soft, 0.22 - soft, ring);
    float glow = smoothstep(0.46, 0.3, ring) * smoothstep(0.25, -0.35, q.y - 0.05);
    float shade = smoothstep(0.075, -0.02, vLocal.y);
    light = mix(0.3, 1.0, shade) * mix(0.6, 1.0, smoothstep(0.12, 0.05, abs(abs(vLocal.x) - 0.315)));
    light = mix(light, 0.06 + 0.42 * glow, iris) * (1.0 - pupil);
    vec3 spark = normalize(uKey + eyeward);
    solid = smoothstep(0.972, 0.982, dot(n, spark)) * smoothstep(0.1, 0.055, vLocal.y);
    phase *= 2.0;
    rim = 0.0;
  #endif
  light = light * tone + rim * 0.62 * mix(0.4, 1.0, open) * smoothstep(0.0, 0.3, tone);
  light = clamp(light, 0.0, 1.0);
  float night = pow(light, 0.92) * 0.9;
  float day = 1.0 - pow(light, 0.72) * 0.96;
  float duty = mix(night, day, uDay);
  #if KIND != 5
    duty *= mix(smoothstep(0.02, 0.3, facing), smoothstep(-0.02, 0.16, facing), uDay);
  #endif
  duty = mix(0.05, duty, vRise);
  float ink = inkLine(phase, duty);
  ink = mix(ink, 1.0 - uDay, solid) * smoothstep(uSink - 0.02, uSink + 0.12, gl_FragCoord.y / uHigh);
  gl_FragColor = vec4(mix(uGround, uInk, ink), 1.0);
}`,T=`
varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,E=`
uniform vec3 uGround;
uniform vec3 uInk;
uniform vec2 uHalf;
uniform vec2 uLook;
uniform float uLines;
uniform float uTime;
uniform float uVoice;
uniform float uClear;
uniform float uTall;
uniform float uSink;
uniform float uHigh;
varying vec2 vAt;
${S}
void main() {
  vec2 spot = vAt * uHalf + uLook;
  float near = exp(-pow((spot.y + 0.62) / 0.75, 2.0));
  float away = abs(spot.x);
  float reach = smoothstep(0.35, 1.0, away) * exp(-max(0.0, away - 1.0) * 0.32);
  float wave = sin(away * 7.0 - uTime * 11.0) * 0.6 + sin(away * 11.5 - uTime * 15.0 + spot.y * 3.0) * 0.4;
  float lift = wave * near * reach * uVoice;
  float duty = 0.055 + near * reach * uVoice * 0.34 * (0.5 + 0.5 * wave);
  float quiet = mix(1.0, smoothstep(uClear - 1.1, uClear + 0.5, spot.x), uTall);
  float ink = inkLine((spot.y + lift * 0.06) * uLines, duty) * quiet * smoothstep(uSink - 0.02, uSink + 0.12, gl_FragCoord.y / uHigh);
  gl_FragColor = vec4(mix(uGround, uInk, ink), 1.0);
}`,D=(e,t)=>{let n=new Float32Array(e.length);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[i,a,o])n[e]+=p,n[e+1]+=m,n[e+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}return n},O=(e,t)=>{let n=new Float32Array(e.count*3);for(let r=0;r<e.count;r+=1)n[r*3]=e.getX(r)*t,n[r*3+1]=e.getY(r)*t,n[r*3+2]=e.getZ(r)*t;return new d(n,3)},k=(e,t)=>{e.setAttribute(`position`,O(e.attributes.position,t)),e.morphAttributes.position&&(e.morphAttributes.position=e.morphAttributes.position.map(e=>O(e,t)));let n=e.attributes.position.array,r=e.index.array,i=D(n,r);e.setAttribute(`normal`,new d(i,3));let a=e.morphAttributes.position;a&&(e.morphAttributes.normal=a.map(e=>{let t=D(n.map((t,n)=>t+e.array[n]),r);return new d(t.map((e,t)=>e-i[t]),3)}))},A=(e,t,n=new s)=>{let r=Math.cos(e),i=Math.sin(e),a=Math.cos(-t),o=Math.sin(-t);return n.set(r,i*o,i*a,0,a,-o,-i,r*o,r*a)},j=()=>{let e=new m(1,40,28),t=e.attributes.position.count;return e.setAttribute(`_open`,new d(new Float32Array(t).fill(1),1)),e.setAttribute(`_tone`,new d(new Float32Array(t).fill(.125),1)),e.deleteAttribute(`uv`),e},M=async(e,{tier:t})=>{let{scene:n}=await new v().loadAsync(y),r=new h({antialias:t>0,powerPreference:`high-performance`}),i=r.domElement;e.append(i);let a=new f,o=new c(18,1,5,30),s={uTurn:{value:new g},uBody:{value:new g},uShift:{value:new g},uShrug:{value:0},uRise:{value:0},uGround:{value:new g},uInk:{value:new g},uKey:{value:new g(-.5,.5,.7)},uDay:{value:0},uLines:{value:46},uTilt:{value:.42},uTime:{value:0},uVoice:{value:0},uHalf:{value:new u(1,1)},uLook:{value:new u},uClear:{value:0},uTall:{value:1},uSink:{value:-1},uHigh:{value:1}},d=[],m=(e,t={})=>{let n=new p({vertexShader:C,fragmentShader:w,uniforms:{...s,...t},defines:{KIND:b[e],...b[e]===5?{EYE:1}:{}},side:e.startsWith(`teeth`)?2:0});return d.push(n),n},S=[],D=[],O=(e,t,n)=>{let r=new _(t,m(e,n));return r.frustumCulled=!1,d.push(t),a.add(r),r},M=j();n.updateMatrixWorld(!0),n.traverse(e=>{if(e.isMesh){k(e.geometry,e.scale.x);let t=O(e.name,e.geometry);e.morphTargetDictionary&&(t.morphTargetDictionary=e.morphTargetDictionary,S.push(t))}else if(e.name.startsWith(`eye`)){let t={value:A(0,0)};D.push(t),O(e.name,M,{uGaze:t,uEyeAt:{value:e.position.clone()},uEyeSize:{value:e.scale.x}})}}),a.children.forEach(e=>{e.material.uniforms.uGaze||Object.assign(e.material.uniforms,{uGaze:{value:A(0,0)},uEyeAt:{value:new g},uEyeSize:{value:1}})});let N=new _(new l(2,2),new p({vertexShader:T,fragmentShader:E,uniforms:s,depthWrite:!1}));N.frustumCulled=!1,N.renderOrder=1,d.push(N.geometry,N.material),a.add(N);let P={w:1,h:1,unit:1,cx:0,cy:0};return{canvas:i,uniforms:s,frame:P,resize:(e,n,{x:i,y:a,scale:c,wide:l,lines:u,clear:d,sink:f})=>{r.setPixelRatio(Math.min(t?2:1.5,devicePixelRatio||1)),r.setSize(e,n,!1);let p=1/c,m=p*e/n;o.fov=Math.atan(p/x)*360/Math.PI,o.aspect=e/n;let h=-(i*2-1)*m,g=(a*2-1)*p;o.position.set(0,0,x),o.setViewOffset(e,n,(.5-i)*e,(.5-a)*n,e,n),o.updateProjectionMatrix(),s.uHalf.value.set(m,p),s.uLook.value.set(h,g),s.uLines.value=u,s.uTall.value=+!!l,s.uSink.value=f,s.uHigh.value=r.domElement.height,s.uClear.value=h-m+d*m*2,Object.assign(P,{w:e,h:n,unit:n/2/p,cx:i*e,cy:a*n})},setShapes:e=>S.forEach(t=>{Object.entries(t.morphTargetDictionary).forEach(([n,r])=>{t.morphTargetInfluences[r]=e[n]||0})}),setGaze:(e,t)=>D.forEach(n=>A(e,t,n.value)),renderer:r,render:()=>r.render(a,o),destroy:()=>{d.forEach(e=>e.dispose()),r.dispose(),r.forceContextLoss(),i.remove()}}},N=Math.PI*2,P=[`jaw`,`wide`,`pucker`,`smile`,`frown`,`browUpL`,`browUpR`,`browDown`,`blinkL`,`blinkR`,`cheek`],F={jaw:20,wide:17,pucker:17,smile:7,frown:9,browUpL:9,browUpR:9,browDown:7,cheek:7},I=5,L=[[-.62,.1],[.16,.16],[.5,-.12],[0,0],[-.3,-.2]],R={laugh:3.1,turn:2.6,wink:1.6,poke:.75},z=(e,t,n)=>n>e&&n<t?Math.sin((n-e)/(t-e)*Math.PI):0,B=(t,n,r,i)=>e(t,t+r,i)*(1-e(n-r,n,i)),V=(e=0)=>({value:e,speed:0}),H=(e,t,n,r,i)=>{e.speed+=((t-e.value)*n-e.speed*r)*i,e.value+=e.speed*i},ee=()=>{let t=Object.fromEntries(P.map(e=>[e,0])),i={yaw:V(.1),pitch:V(),roll:V(),lean:V(),slide:V(),body:V(),shrug:V()},a={x:0,y:0,jumpX:0,jumpY:0,jumpAt:0},o={time:0,seen:0,focus:{yaw:0,pitch:0},bored:0,boredAt:0,blinkAt:1.4,blink:0,near:0,tired:0,drag:null,spin:0,tip:0,act:null,actAt:0,mood:{},talk:0,beat:0,beatSide:1,side:1},s={jaw:0,wide:0,pucker:0,press:0},c=(e,t)=>{o.focus={yaw:e,pitch:t},o.seen=o.time,o.bored=0},l=(e,t=1)=>Object.assign(o,{act:e,actAt:o.time,side:t}),u=()=>o.talk||o.act||o.drag||o.time-o.seen<I?null:(o.time>o.boredAt&&(o.bored+=1,o.boredAt=o.time+1.9+o.bored*1.37%1.8),L[(o.bored-1+L.length)%L.length]),d=e=>{let t=o.time-o.blinkAt;t>.2&&(o.blinkAt=o.time+1.7+o.time*7.31%3.4);let n=+(t>0&&t<.1);o.blink+=(n-o.blink)*(1-Math.exp(-e*(n?42:24)))},f=()=>{let t={yaw:0,pitch:0,roll:0,lean:0,shrug:0,slide:0,shapes:{},own:0,eyeX:0};if(!o.act)return t;let n=o.time-o.actAt;if(n>R[o.act])return o.act=null,t;if(o.act===`laugh`){let e=B(0,3.1,.5,n),i=Math.sin(n*N*4.4)*B(.15,2.5,.35,n)*r(1,.45,n/3),a=z(1.25,1.75,n);t.pitch=-.2*B(.05,1.3,.35,n)+.2*B(1.3,2.9,.5,n)+i*.022,t.roll=.09*e*Math.sin(n*2.1),t.shrug=.05*e+i*.055+a*.05,t.lean=-.18*B(.05,1.5,.4,n),t.shapes={jaw:e*(.42+i*.17)*(1-a*.3),smile:e*1.12,cheek:e,blinkL:.96*B(.12,2.7,.2,n),blinkR:.96*B(.12,2.7,.2,n),browUpL:.35*e,browUpR:.35*e}}if(o.act===`turn`){let r=B(0,2.6,.75,n);t.own=e(0,.2,n)*(1-e(2.2,2.6,n)),t.yaw=1.12*r,t.pitch=-.08*r,t.eyeX=-.5*B(1.25,2.5,.25,n),t.shapes={browUpL:.55*B(1.2,2.6,.3,n),smile:.3*B(1.3,2.6,.4,n)}}if(o.act===`wink`){let e=B(.28,.82,.12,n),r=B(.05,1.6,.25,n);t.roll=-.13*r,t.yaw=.1*r,t.shapes={blinkL:e,cheek:.55*e+.2*r,smile:.85*r,browUpR:.55*r,browDown:.12*e}}if(o.act===`poke`){let e=z(0,.5,n);t.yaw=o.side*.17*e,t.roll=o.side*.07*e,t.lean=-.16*e,t.shapes={blinkL:B(.02,.24,.07,n),blinkR:B(.02,.24,.07,n),browUpL:o.side>0?.35:.95*B(.14,.75,.15,n),browUpR:o.side>0?.95*B(.14,.75,.15,n):.35,pucker:.25*z(.2,.7,n)}}return t},p=(t,n)=>{o.tired+=(+(t>.4)-o.tired)*n*.4;let r=t*(1-e(.5,.95,o.tired));o.near+=(r-o.near)*(1-Math.exp(-n*7))},m=(t,n,r)=>{let a=o.talk?.3:1,{yaw:s,pitch:c}=r?{yaw:r[0],pitch:r[1]}:{yaw:o.focus.yaw*a,pitch:o.focus.pitch*a},l=1-n.own,u=s*l+n.yaw,d=c*l+n.pitch,f=o.talk?.55:.78,p=Math.sin(o.time*.83)*.011+Math.sin(o.time*.37+2)*.016,m=Math.exp(-(o.time-o.beat)*6)*e(0,.07,o.time-o.beat)*o.talk,h=s*f*l+n.yaw+o.spin+p+m*.035*o.beatSide,g=c*.72*l+n.pitch+o.tip+Math.sin(o.time*.61)*.009+m*.055-o.near*.1,_=-h*.07+n.roll+Math.sin(o.time*.47)*.012+m*.02*o.beatSide,v=o.drag?190:o.act?70:30,y=o.drag?24:o.act?14:9.4;return H(i.yaw,h,v,y,t),H(i.pitch,g,v,y,t),H(i.roll,_,34,9.5,t),H(i.body,h*.2,11,6,t),H(i.lean,n.lean-o.near*.42+(o.talk?.09:0),40,10,t),H(i.shrug,n.shrug+Math.sin(o.time*1.5)*.006,260,20,t),{eyeYaw:u+o.spin*.4+n.eyeX,eyePitch:d}},h=(e,{eyeYaw:t,eyePitch:r})=>{if(o.time>a.jumpAt){let e=o.time*3.7;Object.assign(a,{jumpX:Math.sin(e*5.1)*.022,jumpY:Math.sin(e*3.3)*.014,jumpAt:o.time+.5+e%1.3})}let s=1-Math.exp(-e*21),c=n(t*1.06-i.yaw.value+a.jumpX,-.56,.56),l=n(-(r*1.05-i.pitch.value)+a.jumpY,-.36,.3);a.x+=(c-a.x)*s,a.y+=(l-a.y)*s},g=(e,r)=>{let{mood:i}=o,c=r.shapes,l={jaw:Math.max(s.jaw*.6,c.jaw||0)*(1-s.press),wide:s.wide*.62,pucker:Math.max(s.pucker*.85,c.pucker||0),smile:Math.max((i.smile||0)*(1-s.pucker*.6),c.smile||0,o.talk?0:.2),frown:(i.frown||0)+s.press*.12,browUpL:Math.max(i.browUpL||0,c.browUpL||0,o.near*.7),browUpR:Math.max(i.browUpR||0,c.browUpR||0,o.near*.55),browDown:Math.max(i.browDown||0,c.browDown||0),cheek:Math.max(i.cheek||0,c.cheek||0)};Object.entries(l).forEach(([n,r])=>{t[n]+=(r-t[n])*(1-Math.exp(-e*F[n]))});let u=n(-a.y*.95,-.2,.4)+t.smile*.03-o.near*.12-.09;t.blinkL=n(Math.max(o.blink,c.blinkL||0,u),-.26,1),t.blinkR=n(Math.max(o.blink,c.blinkR||0,u),-.2,1)};return{weights:t,pose:i,eyes:a,live:o,mouth:s,look:c,act:l,step:(e,t)=>{o.time+=e;let n=u();d(e),p(t,e),o.drag||(o.spin*=Math.exp(-e*2.6),o.tip*=Math.exp(-e*2.6));let r=f();h(e,m(e,r,n)),g(e,r)},settle:(e,n,r)=>{Object.assign(i.yaw,{value:e*.7,speed:0}),Object.assign(i.pitch,{value:n*.7,speed:0}),Object.assign(a,{x:e*.3,y:-n*.3}),P.forEach(e=>{t[e]=r[e]||0}),t.smile=Math.max(t.smile,.2)},beat:()=>Object.assign(o,{beat:o.time,beatSide:-o.beatSide})}},U={en:[/rishi/i,/prabhat|ravi\b/i,/en[-_]in/i,/daniel/i,/uk english male|ryan|george/i,/en[-_]gb/i,/google us english|alex|aaron|guy|samantha/i,/^.*\|en/i],hi:[/madhur|hemant/i,/hi[-_]in/i,/\|hi/i]},W=/albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo\b|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox/i,G=2.5,K=2.5,te={jaw:0,wide:0,pucker:0,press:0},ne={a:{jaw:.72,wide:.15},e:{jaw:.34,wide:.6},i:{jaw:.24,wide:.75},o:{jaw:.5,pucker:.65},u:{jaw:.22,pucker:.95},m:{press:1},f:{jaw:.07,press:.35,wide:.2},w:{jaw:.14,pucker:.85},s:{jaw:.11,wide:.45},l:{jaw:.27,wide:.12},k:{jaw:.24}},re=[[/^(oo|ou|ew|ue)/,`u`,1.4],[/^(ee|ea|ie|ei|ey)/,`i`,1.4],[/^(ai|ay)/,`e`,1.4],[/^(oa|ow|oe)/,`o`,1.4],[/^(au|aw|igh)/,`a`,1.3],[/^(sh|ch|j)/,`w`,.8],[/^(th)/,`l`,.7],[/^(ph)/,`f`,.8],[/^(wh|qu)/,`w`,.9],[/^e$/,null,0],[/^a/,`a`,1.2],[/^e/,`e`,1],[/^[iy]/,`i`,1],[/^o/,`o`,1.2],[/^u/,`u`,1],[/^[mbp]/,`m`,.8],[/^[fv]/,`f`,.8],[/^[wr]/,`w`,.7],[/^[szcx]/,`s`,.8],[/^[tdnl]/,`l`,.6],[/^[kgqh]/,`k`,.6]],q=[[/^[ािीुूेैोौ]/,null,0],[/^[आअ]/,`a`,1.2],[/^[इई]/,`i`,1],[/^[उऊ]/,`u`,1],[/^[एऐ]/,`e`,1.1],[/^[ओऔ]/,`o`,1.2],[/^[मबपभफ]/,`m`,.8],[/^[वर]/,`w`,.7],[/^[सशषचछजझ]/,`s`,.8],[/^[कखगघहड़]/,`k`,.6],[/^[तथदधनणलटठडढय]/,`l`,.6]],J={"ा":`a`,"ि":`i`,"ी":`i`,"ु":`u`,"ू":`u`,"े":`e`,"ै":`e`,"ो":`o`,"ौ":`o`},Y=/[्ंँः़]/,X=e=>{let t=[],n=e.toLowerCase().replace(/[^a-z]/g,``);for(;n;){let e=re.find(([e])=>e.test(n)),r=e?n.match(e[0])[0].length:1;e&&e[1]&&!(e[1]===`e`&&n.length===1&&t.length>1)&&t.push([e[1],e[2]]),n=n.slice(r)}return t},ie=e=>{let t=[],n=[...e.normalize(`NFC`).replace(/[^\u0900-\u0963]/g,``)];return n.forEach((e,r)=>{if(!Y.test(e)){if(J[e])t.push([J[e],1.1]);else{let i=q.find(([t])=>t.test(e));i&&i[1]&&t.push([i[1],i[2]]);let a=n[r+1];!/[अ-औ]/.test(e)&&a&&!J[a]&&a!==`्`&&t.push([`a`,.6])}}}),t},ae=(e,t=`en-IN`)=>{let n=t.startsWith(`hi`),r=.08,i=0;return{words:e.split(` `).map(e=>{let t=(n?ie(e):X(e)).filter(Boolean),a=t.reduce((e,[,t])=>e+t,0)||1,o=.09+a*(n?.082:.074),s=r,c=s,l=t.map(([e,t])=>{let n={shape:e,from:c,to:c+o*t/a};return c=n.to,n}),u=/[.?!।]["”]?$/.test(e)?.42:/[,:;]$/.test(e)?.2:.015;r=s+o+u;let d={word:e,at:i,start:s,end:s+o,parts:l};return i+=e.length+1,d}),total:r}},oe=(e,t,n)=>{let r=e.words.find(e=>t>=e.start&&t<e.end),i=r&&r.parts.find(e=>t<e.to);return Object.assign(n,te,i?ne[i.shape]:null)},se=e=>{let t=speechSynthesis.getVoices().map(e=>({voice:e,label:`${e.name}|${e.lang}`})).filter(({label:t,voice:n})=>!W.test(t)&&n.lang.toLowerCase().startsWith(e.slice(0,2))),n=U[e.slice(0,2)].map(e=>t.filter(({label:t})=>e.test(t)).sort((e,t)=>Number(t.voice.localService)-Number(e.voice.localService))[0]).find(Boolean);return n?n.voice:null},Z=()=>typeof speechSynthesis<`u`&&typeof SpeechSynthesisUtterance<`u`,ce=()=>Z()&&speechSynthesis.getVoices().length>0,le=()=>{let e={plan:null,time:0,pace:1,voice:!1,started:!0,ended:!1,waited:0,heard:0,over:0,turn:0},t=(t,r)=>{let i=t=>n=>{e.turn===r&&t(n)};t.onstart=i(()=>{e.started=!0}),t.onboundary=i(t=>{if(t.name&&t.name!==`word`)return;let r=e.plan.words.findLast(e=>e.at<=t.charIndex+1);r&&(e.heard&&r.start>.4&&(e.pace=n(e.pace*.6+(r.start/t.elapsedSeconds||1)*.4,.7,1.5)),e.heard+=1,e.started=!0,e.time=r.start)}),t.onend=i(()=>{e.ended=!0}),t.onerror=i(()=>{e.voice=!1,e.started=!0})},r=(n,{sound:r})=>{i();let a=n.lang||`en-IN`,o=r&&Z()?se(a):null;if(Object.assign(e,{plan:ae(n.say,a),time:0,pace:1,voice:!!o,started:!o,ended:!1,waited:0,heard:0,over:0,turn:e.turn+1}),o){let r=new SpeechSynthesisUtterance(n.say);Object.assign(r,{voice:o,lang:o.lang,rate:.98,pitch:1}),t(r,e.turn),e.utterance=r,speechSynthesis.speak(r)}return e.plan},i=()=>{e.turn+=1,e.plan=null,e.utterance=null,Z()&&(speechSynthesis.speaking||speechSynthesis.pending)&&speechSynthesis.cancel()};return{live:e,start:r,stop:i,step:t=>{if(!e.plan)return!1;if(!e.started){if(e.waited+=t,e.waited<G)return!0;e.started=!0,e.voice=!1,speechSynthesis.cancel()}let n=e.plan.words.at(-1),r=e.plan.words.find(t=>e.time<t.end),a=e.heard>1&&r?r.end+.12:1/0;return e.time=Math.min(e.time+t*e.pace,e.voice&&!e.ended?Math.max(e.time,Math.min(a,e.plan.total)):e.plan.total),e.voice&&e.ended&&(e.time=Math.max(e.time,n.start)),e.time<e.plan.total-.02||(e.over+=t,e.voice&&!e.ended&&e.over<K)?!0:(i(),!1)}}},Q=[{id:`who`,ask:`Who are you?`,say:`I’m Abhijit, a backend engineer. If the page loads and nobody ever thinks about the server, I did my job well.`,mood:[[0,{smile:.55,cheek:.2}],[6,{smile:.12,browUpL:.45,browUpR:.45}],[17,{smile:.75,cheek:.5,browUpR:.5}]]},{id:`build`,ask:`What do you build?`,say:`The part you never see. One Node.js backend that serves India, the UK and the UAE, and never mixes them up.`,mood:[[0,{smile:.25,browUpL:.7}],[5,{smile:.1}],[16,{smile:.6,cheek:.35,browUpR:.6}]]},{id:`night`,ask:`What happened that night?`,say:`Twenty-nine tickets, two AI agents. By morning, twenty-seven were built. Another agent reviewed every one, because nobody should mark their own homework.`,mood:[[0,{browDown:.6}],[5,{browDown:.3}],[9,{browUpL:.7,browUpR:.7}],[16,{smile:.65,cheek:.4,browUpR:.4}]]},{id:`maps`,ask:`Why maps?`,say:`Because “near” is harder than it looks. Is one area beside another, inside it, or around it? I taught a database to answer.`,mood:[[0,{browUpR:.75,smile:.2}],[7,{browDown:.35}],[18,{smile:.65,cheek:.35,browUpL:.3}]]},{id:`hindi`,ask:`Say it in Hindi`,lang:`hi-IN`,say:`मैं अभिजीत हूँ, और मैं वेबसाइट का वह हिस्सा बनाता हूँ जो दिखता नहीं, पर जिसके बिना कुछ चलता नहीं।`,also:`I’m Abhijit, and I build the part of a website you can’t see, but nothing runs without it.`,mood:[[0,{smile:.6,cheek:.3}],[11,{smile:.2,browUpL:.5,browUpR:.5}],[14,{smile:.75,cheek:.45}]]},{id:`laugh`,ask:`Make me laugh`,say:`One agent writes the code. Another agent reviews it. Finally, a code review without a calendar invite.`,mood:[[0,{browDown:.2}],[9,{browUpL:.8,browUpR:.8,smile:.35}],[13,{smile:.85,cheek:.6}]],after:`laugh`},{id:`surprise`,ask:`Surprise me`,say:`I built a werewolf game with seventeen secret roles. You are not getting mine.`,mood:[[0,{browUpR:.8,smile:.3}],[9,{smile:.7,cheek:.4,browUpR:.7}]],before:`turn`,after:`wink`}],ue=760,de=1.12,$=700,et=1.9,tt=6,nt=7,rt=`Ask me. I answer out loud.`,it=`This browser has no voice for this, so I use captions.`,at=`Stop`,ot=`Ask another`;i(`face`,`
.s-face { position:absolute; inset:0; color:var(--ink); }
.s-face-canvas { position:absolute; inset:0; touch-action:pan-y; }
.s-face-canvas canvas { position:absolute; inset:0; width:100%; height:100%; display:block; }
.s-face-canvas.is-near { cursor:grab; }
.s-face-canvas.is-held { cursor:grabbing; }
.s-face-side { position:absolute; left:clamp(28px, 5cqw, 96px); top:76px; bottom:0; width:min(41cqw, 780px); display:flex; flex-direction:column; justify-content:space-between; gap:20px; padding:22px 0 34px; pointer-events:none; }
.s-face-side > * { pointer-events:auto; }
.s-face-words { flex:1 1 auto; display:flex; flex-direction:column; justify-content:center; min-height:0; pointer-events:none; }
.s-face-caption { font-size:clamp(28px, min(3.5cqw, 5.7vh), 56px); line-height:1.08; font-weight:800; letter-spacing:-.022em; text-wrap:pretty; }
.s-face-caption.is-title { font-size:clamp(40px, min(6cqw, 11vh), 104px); line-height:.98; letter-spacing:-.032em; text-wrap:balance; }
.s-face-break { display:block; height:0; }
.s-face-caption[lang='hi'] { font-family:'Kohinoor Devanagari', 'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', var(--sans); line-height:1.32; font-weight:700; letter-spacing:0; }
.s-face-word { display:inline-block; opacity:0; transform:translateY(.32em); transition:opacity .16s linear, transform .38s var(--ease); }
.s-face-word.is-said { opacity:1; transform:none; }
.s-face-also { margin-top:14px; font-size:18px; line-height:1.4; font-weight:500; opacity:0; transition:opacity .4s; }
.s-face-also.is-said { opacity:.86; }
.s-face-hidden { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
.s-face-list { display:grid; grid-template-columns:1fr 1fr; column-gap:30px; }
.s-face-ask { position:relative; min-height:48px; padding:7px 0 5px; border:0; background:none; text-align:left; font-size:clamp(18px, 1.45cqw, 26px); line-height:1.2; font-weight:650; touch-action:manipulation; }
.s-face-ask::before, .s-face-ask::after { content:''; position:absolute; left:0; right:0; bottom:0; height:6px; background:currentColor; transform-origin:0 100%; }
.s-face-ask::before { transform:scaleY(.2); opacity:.5; transition:transform .32s var(--ease), opacity .2s; }
.s-face-ask::after { transform:scaleX(var(--done, 0)); opacity:0; }
.s-face-ask:hover::before, .s-face-ask:focus-visible::before { transform:scaleY(1); opacity:1; }
.s-face-ask.is-on::before { transform:scaleY(.2); opacity:.5; }
.s-face-ask.is-on::after { opacity:1; }
.s-face-ask:active { transform:translateY(1px); }
.s-face-tools { display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; }
.s-face-note { position:absolute; left:0; bottom:8px; }
.s-face-note:empty { display:none; }
.s-face-stop { min-width:84px; min-height:46px; padding:4px 18px 0; border:0; border-radius:4px; background:var(--ink); color:var(--ground); font-size:18px; font-weight:750; visibility:hidden; opacity:0; transition:opacity .2s; touch-action:manipulation; }
.s-face-stop.is-on { visibility:visible; opacity:1; }
.s-face-sound { min-height:46px; padding:4px 0 0; border:0; background:none; white-space:nowrap; font-size:17px; font-weight:600; text-decoration:underline; text-underline-offset:5px; touch-action:manipulation; }
.s-face-note { font-size:15px; line-height:1.35; }
.s-face.is-tall .s-face-side { left:18px; right:18px; top:auto; bottom:0; width:auto; max-width:640px; margin:0 auto; padding:0 0 16px; gap:14px; justify-content:flex-end; }
.s-face.is-tall .s-face-words { flex:0 1 auto; }
.s-face.is-tall .s-face-caption { font-size:clamp(24px, min(7.2cqw, 3.7vh), 44px); line-height:1.14; font-weight:750; }
.s-face.is-tall .s-face-caption.is-title { font-size:clamp(30px, min(9.4cqw, 5vh), 56px); font-weight:800; line-height:1.04; }
.s-face.is-tall .s-face-also { font-size:17px; margin-top:8px; }
.s-face.is-tall .s-face-also:empty { display:none; }
.s-face.is-tall .s-face-list { gap:8px; }
.s-face.is-tall .s-face-ask { min-height:50px; padding:5px 12px 2px; border:2px solid var(--ink); font-size:clamp(17px, 2.5cqw, 22px); line-height:1.08; font-weight:700; }
.s-face.is-tall .s-face-ask::before, .s-face.is-tall .s-face-ask::after { display:none; }
.s-face.is-tall .s-face-ask:active { background:var(--ink); color:var(--ground); }
.s-face.is-tall .s-face-tools { min-height:50px; gap:8px; }
.s-face.is-tall .s-face-sound { flex:1; min-height:50px; padding:4px 0 0 12px; font-size:16px; line-height:1.15; text-align:left; white-space:pre-line; text-decoration:none; }
.s-face.is-tall .s-face-stop { display:none; flex:1; min-height:50px; border-radius:0; }
.s-face.is-tall .s-face-note { display:none; position:static; grid-column:1 / -1; }
.s-face.is-tall.is-answer .s-face-ask { display:none; }
.s-face.is-tall.is-answer .s-face-tools { grid-column:1 / -1; }
.s-face.is-tall.is-answer .s-face-stop { display:block; visibility:visible; opacity:1; order:-1; }
.s-face.is-tall.is-answer .s-face-note:not(:empty) { display:block; }
`);var st=e=>(e.startsWith(`#`)?e.slice(1).match(/../g).map(e=>parseInt(e,16)):e.match(/[\d.]+/g).slice(0,3).map(Number)).map(e=>e/255),ct=()=>{let e=t(`div`,`s-face-side`),n=t(`div`,`s-face-words`),r=t(`h2`,`s-face-caption`),i=t(`p`,`s-face-also`),a=t(`p`,`s-face-hidden`);a.setAttribute(`aria-live`,`polite`),n.append(r,i,a);let o=t(`div`,`s-face-list`);o.setAttribute(`role`,`group`),o.setAttribute(`aria-label`,`Questions the face can answer`);let s=Q.map(e=>{let n=t(`button`,`s-face-ask`,e.ask);return n.type=`button`,o.append(n),n}),c=t(`div`,`s-face-tools`),l=t(`button`,`s-face-stop`,at);l.type=`button`;let u=t(`button`,`s-face-sound`);u.type=`button`;let d=t(`p`,`s-face-note`);return c.append(u,l),o.append(c,d),e.append(n,o),{side:e,caption:r,also:i,spoken:a,list:o,buttons:s,stop:l,sound:u,note:d}},lt={heavy:!0,mount:async(i,{reduced:s,tier:c})=>{let l=t(`div`,`s-face`),u=t(`div`,`s-face-canvas`);u.setAttribute(`role`,`img`),u.setAttribute(`aria-label`,`A man’s head and shoulders drawn with horizontal lines. It looks at the pointer and speaks the answers.`);let d=ct();l.append(u,d.side),i.append(l);let f=await M(u,{tier:c}),p=ee(),m=le(),{uniforms:h,frame:g}=f,_={rise:+!!s,line:null,plan:null,spans:[],shown:0,wait:0,sound:!0,px:0,py:0,inside:!1,over:null,press:null,voice:0,day:0,dayGoal:0,playing:!1,key:{x:0,y:0}},v={ground:[0,0,0],ink:[1,1,1]},y=(e,n)=>{d.caption.lang=n?n.slice(0,2):`en`,d.caption.replaceChildren(...e.split(` `).flatMap((e,n)=>{let r=t(`span`,`s-face-word`,e);return n?[` `,r]:[r]})),_.spans=[...d.caption.querySelectorAll(`.s-face-word`)],_.shown=0},b=e=>{for(;_.shown<e;_.shown+=1)_.spans[_.shown].classList.add(`is-said`)},x=()=>{y(rt),d.caption.classList.add(`is-title`),d.also.textContent=``,_.spans[1].after(t(`span`,`s-face-break`)),b(_.spans.length)},S=()=>{d.stop.textContent=_.tall&&!_.line?ot:at},C=()=>{let e=o(i);v.ground=st(e.ground),v.ink=st(e.ink),_.dayGoal=+!e.dark},w=e=>{h.uGround.value.lerp({x:v.ground[0],y:v.ground[1],z:v.ground[2]},e),h.uInk.value.lerp({x:v.ink[0],y:v.ink[1],z:v.ink[2]},e),_.day=r(_.day,_.dayGoal,e),h.uDay.value=_.day},T=(e,t)=>({yaw:n(Math.atan((e-g.cx)/g.unit/1.9),-.95,.95),pitch:n(Math.atan((t-g.cy)/g.unit/2.5),-.42,.42)}),E=e=>{let t=i.getBoundingClientRect(),n=e.getBoundingClientRect();return[n.left-t.left+Math.min(n.width/2,150),n.top-t.top+n.height/2]},D=(e,t)=>{let{yaw:n,pitch:r}=T(e,t);p.look(n,r)},O=()=>{if(!_.inside||_.press||_.over)return 0;let t=Math.hypot((_.px-g.cx)/g.unit,(_.py-g.cy)/g.unit-.3);return 1-e(.25,.85,t)},k=()=>{let{pose:e,eyes:t,weights:n}=p;f.setShapes(n),f.setGaze(t.x,t.y),h.uTurn.value.set(e.pitch.value,e.yaw.value,e.roll.value),h.uBody.value.set(0,e.body.value,0),h.uShift.value.set(e.yaw.value*.05,e.pitch.value*-.05,e.lean.value),h.uShrug.value=e.shrug.value,h.uRise.value=_.rise,h.uKey.value.set(-.85+_.key.x*.55,.5-_.key.y*.4,.58).normalize(),h.uVoice.value=_.voice,f.render()},A=()=>{let{plan:e,line:t}=_;if(!e)return{};let n=e.words.filter(e=>e.start<=m.live.time).length;return t.mood.findLast(([e])=>n>e)?.[1]||{}},j=()=>{_.line&&d.buttons[Q.indexOf(_.line)].classList.remove(`is-on`),d.stop.classList.remove(`is-on`),Object.assign(_,{line:null,plan:null,wait:0}),S(),p.live.talk=0,p.live.mood={},Object.assign(p.mouth,{jaw:0,wide:0,pucker:0,press:0})},N=()=>{m.stop(),p.live.act=null,j()},P=()=>{N(),_.tall&&(b(_.spans.length),d.also.classList.add(`is-said`))},F=e=>{_.line&&(e.type!==`click`||e.target.closest?.(`a[href], #forMachines`))&&P()},I=()=>{_.line||!_.tall?P():(l.classList.remove(`is-answer`),x(),_.asked.focus({preventScroll:!0}))},L=()=>{let{after:e}=_.line;b(_.spans.length),d.also.classList.add(`is-said`),j(),e&&p.act(e),p.live.seen=p.live.time},R=()=>{_.plan=m.start(_.line,{sound:_.sound}),p.live.talk=1,d.note.textContent=_.sound&&!m.live.voice?it:``},z=e=>{let t=e.mood.at(-1)[1];p.settle(-.12,0,{...t,...e.after===`laugh`?{jaw:.4,smile:1,cheek:1,blinkL:.95,blinkR:.95}:null,...e.after===`wink`?{blinkL:1,smile:.8}:null}),b(_.spans.length),d.also.classList.add(`is-said`),k()},B=e=>{N(),_.line=e,S(),l.classList.add(`is-answer`),y(e.say,e.lang),d.caption.classList.remove(`is-title`),d.also.textContent=e.also||``,d.also.classList.remove(`is-said`),d.spoken.lang=e.lang||`en`,d.spoken.textContent=_.sound&&ce()?``:e.say;let t=d.buttons[Q.indexOf(e)];t.classList.add(`is-on`),t.style.setProperty(`--done`,0),d.stop.classList.add(`is-on`),_.asked=t,_.tall&&d.stop.focus({preventScroll:!0}),s?(R(),z(e),V()):e.before?(p.act(e.before),_.wait=2.25,_.sound&&Z()&&speechSynthesis.speak(new SpeechSynthesisUtterance(``))):(p.look(-.06,0),R())},V=()=>{let e=m.live.turn,t=()=>{m.live.turn===e&&(m.step(.25)?_.quiet=setTimeout(t,250):j())};_.quiet=setTimeout(t,250)},H=e=>{if(_.wait){_.wait=Math.max(0,_.wait-e),_.wait||R();return}if(!_.plan)return;let t=m.step(e),{time:r}=m.live;if(!t){L();return}let i=_.plan.words.filter(e=>e.start-.05<=r).length;i>_.shown&&_.plan.words[i-1].word.length>5&&p.beat(),i>_.shown&&(p.live.seen=p.live.time),b(i),oe(_.plan,r,p.mouth),p.live.mood=A(),i>_.spans.length*.55&&d.also.classList.add(`is-said`),d.buttons[Q.indexOf(_.line)].style.setProperty(`--done`,n(r/_.plan.total).toFixed(3))},U=a(e=>{_.rise=Math.min(1,_.rise+e/et),H(e),p.step(e,O());let t=1-Math.exp(-e*2.6);_.key.x+=((_.inside?n(_.px/g.w*2-1,-1,1):0)-_.key.x)*t,_.key.y+=((_.inside?n(_.py/g.h*2-1,-1,1):0)-_.key.y)*t;let r=_.plan?.25+p.mouth.jaw*.9+p.mouth.pucker*.35:p.live.act===`laugh`?.6:0;_.voice+=(r-_.voice)*(1-Math.exp(-e*8)),h.uTime.value=p.live.time,w(1-Math.exp(-e*tt)),k()}),W=e=>{let t=i.getBoundingClientRect();if(Object.assign(_,{px:e.clientX-t.left,py:e.clientY-t.top,inside:!0}),_.press){let{x:t,y:r,spin:i,tip:a}=_.press,o=e.clientX-t;_.press.far=Math.max(_.press.far,Math.hypot(o,e.clientY-r)),p.live.spin=n(i+o/g.unit/1.1,-1.25,1.25),p.live.tip=n(a+(e.clientY-r)/g.unit/2.4,-.4,.4),p.live.seen=p.live.time}else _.over||D(_.px,_.py);s&&_.press&&(p.pose.yaw.value=p.live.spin,k()),u.classList.toggle(`is-near`,Math.hypot((_.px-g.cx)/.95,_.py-g.cy-g.unit*.05)<g.unit*1.2)},G=e=>{W(e),u.classList.contains(`is-near`)&&(_.press={x:e.clientX,y:e.clientY,spin:p.live.spin,tip:p.live.tip,far:0},p.live.drag=!0,u.classList.add(`is-held`))},K=()=>{if(!_.press)return;let{far:e}=_.press;_.press=null,p.live.drag=null,u.classList.remove(`is-held`),e<nt&&!s&&!p.live.act&&p.act(`poke`,_.px<g.cx?1:-1)},te=()=>{_.inside=!1,_.over=null},ne=e=>{let t=e.target.closest(`button`);_.over=t,t&&D(...E(t))},re=e=>{e.target.matches(`:focus-visible`)&&D(...E(e.target))},q=()=>{let e=_.sound?`Sound on`:`Sound off`,t=_.sound?`Voice is on.
Tap to mute it.`:`Voice is off.
Tap to hear me.`;d.sound.textContent=_.tall?t:e,d.sound.setAttribute(`aria-pressed`,String(_.sound))},J=[[i,`pointermove`,W],[u,`pointerdown`,G],[window,`pointerup`,K],[window,`pointercancel`,K],[i,`pointerleave`,te],[d.list,`pointerover`,ne],[d.list,`pointerleave`,()=>{_.over=null}],[d.list,`focusin`,re],[d.stop,`click`,I],[window,`pagehide`,F],[window,`popstate`,F],[document,`click`,F],[d.sound,`click`,()=>{_.sound=!_.sound,!_.sound&&_.plan&&m.live.voice&&(speechSynthesis.cancel(),m.live.voice=!1,m.live.turn+=1),q()}],...d.buttons.map((e,t)=>[e,`click`,()=>B(Q[t])])];J.forEach(([e,t,n])=>e.addEventListener(t,n));let Y=()=>{let e=i.clientWidth,t=i.clientHeight;if(!e||!t)return;let n=e>=ue&&e/t>de;_.tall=!n,l.classList.toggle(`is-tall`,_.tall),q(),S(),f.resize(e,t,n?{x:.715,y:.46,scale:.545,wide:n,lines:46,clear:.46,sink:-1}:{x:.5,y:t<$?.24:.28,scale:t<$?.275:.315,wide:n,lines:40,clear:0,sink:t<$?.5:.43}),_.playing||k()},X=new ResizeObserver(Y);return Z()&&speechSynthesis.getVoices(),x(),q(),C(),w(1),s&&p.settle(-.2,.03,{smile:.35}),Y(),X.observe(i),{play:()=>{s||(_.playing=!0,U.play())},pause:()=>{_.playing=!1,U.pause(),clearTimeout(_.quiet),_.line&&P()},destroy:()=>{U.pause(),clearTimeout(_.quiet),m.stop(),X.disconnect(),J.forEach(([e,t,n])=>e.removeEventListener(t,n)),f.destroy(),l.remove()},setTheme:()=>{C(),_.playing||(w(1),k())},rig:p,speaker:m,ask:e=>B(Q.find(t=>t.id===e))}}};export{lt as default};