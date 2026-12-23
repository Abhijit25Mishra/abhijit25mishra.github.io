import{L as e,M as t,R as n,Y as r,Z as i,_ as a,_t as o,a as s,ct as c,d as l,h as u,i as d,it as f,l as p,lt as m,m as h,o as g,t as _,v,vt as y,xt as b,yt as x,z as S}from"./three.module-6Jmxs4kw.js";import{t as ee}from"./GLTFLoader-DAxozya5.js";import{t as C}from"./shell-B236ukbF.js";var w=.9995,T=.8,E=.6,D=Object.assign({"../../models/take-apart-agents.glb":()=>C(()=>import(`./take-apart-agents-1McgoRbu.js`).then(e=>e.default),[]),"../../models/take-apart-block.glb":()=>C(()=>import(`./take-apart-block-Bra3ToaC.js`).then(e=>e.default),[]),"../../models/take-apart-fitness.glb":()=>C(()=>import(`./take-apart-fitness-ESyiUa-A.js`).then(e=>e.default),[]),"../../models/take-apart-invoices.glb":()=>C(()=>import(`./take-apart-invoices-DANBCDL0.js`).then(e=>e.default),[]),"../../models/take-apart-leasing.glb":()=>C(()=>import(`./take-apart-leasing-oCB8-Y-B.js`).then(e=>e.default),[]),"../../models/take-apart-locality.glb":()=>C(()=>import(`./take-apart-locality-DRiIBZQu.js`).then(e=>e.default),[]),"../../models/take-apart-markets.glb":()=>C(()=>import(`./take-apart-markets-CVttLWCI.js`).then(e=>e.default),[]),"../../models/take-apart-werewolf.glb":()=>C(()=>import(`./take-apart-werewolf-Cg3SaDoj.js`).then(e=>e.default),[])}),O=new s(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3),k=new s(new Uint16Array([0,1,2,0,2,3]),1),A=Math.atan(Math.SQRT1_2),j=new y(Math.SQRT1_2,0,-Math.SQRT1_2),M=new y(-Math.sin(A)*Math.SQRT1_2,Math.cos(A),-Math.sin(A)*Math.SQRT1_2),N=e=>{let{position:t,color:n}=e.attributes,r=e.index.array,i=new Float32Array(r.length*3),a=new Float32Array(r.length*4),o=new Float32Array(r.length*3),s=new Map,c=new Uint32Array(r.length);r.forEach((e,r)=>{let o=[t.getX(e),t.getY(e),t.getZ(e)];i.set(o,r*3),a.set([n.getX(e),n.getY(e),n.getZ(e),n.getW(e)],r*4);let l=o.join();s.has(l)||s.set(l,s.size),c[r]=s.get(l)});let[l,u,d]=[new y,new y,new y];for(let e=0;e<r.length;e+=3){l.fromArray(i,e*3),u.fromArray(i,e*3+3).sub(l),d.fromArray(i,e*3+6).sub(l),u.cross(d).normalize();for(let t=0;t<3;t+=1)u.toArray(o,(e+t)*3)}return{spots:i,tones:a,normals:o,corner:c}},P=({spots:e,tones:t,normals:n,corner:r})=>{let i=new Map,a=r.length;for(let e=0;e<a;e+=3)if(!(t[e*4+3]<.1))for(let t=0;t<3;t+=1){let n=e+t,a=e+(t+1)%3;if(r[n]===r[a])continue;let o=Math.min(r[n],r[a])*1e6+Math.max(r[n],r[a]),s=i.get(o);s?s.other<0&&(s.other=n):i.set(o,{from:n,to:a,other:-1})}let[o,s]=[new y,new y];return[...i.values()].flatMap(({from:e,to:r,other:i})=>{let a=i<0?e:i;o.fromArray(n,e*3),s.fromArray(n,a*3);let c=o.dot(s);if(i>=0&&c>w)return[];let l=t[e*4+3]<E&&t[a*4+3]<E,u=+(t[e*4]>.68&&t[a*4]>.68);return[{from:e,to:r,mate:a,kind:i>=0&&(l||c>T)?0:1,light:u}]})},F=new WeakMap,I=e=>{if(!F.has(e)){let t=N(e);F.set(e,{...t,edges:P(t)})}return F.get(e)},L=(e,t,n)=>e.children.forEach(e=>{if(e.userData.part)return;e.updateMatrix();let r=t.clone().multiply(e.matrix);e.geometry&&n.push({geometry:e.geometry,matrix:r,strokes:!!e.isLineSegments}),L(e,r,n)}),R=t=>{let n=t.map(({geometry:t,matrix:n})=>({data:I(t),matrix:n,turn:new e().getNormalMatrix(n)})),r=n.reduce((e,{data:t})=>e+t.corner.length,0),[i,a,o]=[new Float32Array(r*3),new Float32Array(r*3),new Uint8Array(r*4)],c=new y,l=0;n.forEach(({data:e,matrix:t,turn:n})=>{for(let r=0;r<e.corner.length;r+=1,l+=1){c.fromArray(e.spots,r*3).applyMatrix4(t).toArray(i,l*3),c.fromArray(e.normals,r*3).applyMatrix3(n).normalize().toArray(a,l*3);for(let t=0;t<4;t+=1)o[l*4+t]=Math.round(e.tones[r*4+t]*255)}});let u=new g;return u.setAttribute(`position`,new s(i,3)),u.setAttribute(`normal`,new s(a,3)),u.setAttribute(`tone`,new s(o,4,!0)),u.computeBoundingBox(),u.computeBoundingSphere(),u},z=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),B=e=>e.reduce((e,t)=>{for(;e.length>1&&z(e.at(-2),e.at(-1),t)<=0;)e.pop();return e.push(t),e},[]),te=e=>{let{position:t}=e.attributes,n=new y,r=new Map;for(let e=0;e<t.count;e+=1){n.fromBufferAttribute(t,e);let i=[Math.round(n.dot(j)*50)/50,Math.round(n.dot(M)*50)/50];r.set(i.join(),i)}let i=[...r.values()].sort((e,t)=>e[0]-t[0]||e[1]-t[1]);return[...B(i).slice(0,-1),...B(i.reverse()).slice(0,-1)]},V=(e,t=new y)=>{let n=[],{position:r}=e.meshes[0]?.geometry.attributes.tone?e.meshes[0].geometry.attributes:{position:{count:0}};for(let e=0;e<r.count;e+=3)n.push([0,1,2].map(n=>new y().fromBufferAttribute(r,e+n).add(t)));return[...n,...e.kids.filter(e=>!e.reveal).flatMap(e=>V(e,t.clone().add(e.at)))]},H=e=>{let t=e.hull.getCenter(new y),n=[t.dot(j),t.dot(M)],r=V(e).map(e=>{let t=e.map(e=>[e.dot(j),e.dot(M)]),r=z(...t),i=e[0].clone().add(e[1]).add(e[2]).divideScalar(3),a=r>.004&&[0,1,2].every(e=>z(t[e],t[(e+1)%3],n)>=0),o=Math.hypot(i.dot(j)-n[0],i.dot(M)-n[1]);return{center:i,inside:a,depth:i.x+i.y+i.z,far:r>.004?o:1/0}}),i=r.filter(({inside:e})=>e).sort((e,t)=>t.depth-e.depth)[0];return i?t.addScaledVector(new y(1,1,1),(i.depth-t.x-t.y-t.z)/3):r.reduce((e,t)=>t.far<e.far?t:e,{far:1/0,center:t}).center},U=(t,n)=>{let[r,i,o,s,c]=[[],[],[],[],[]],l=new y,u=(e,t,n,r)=>e.push(...l.fromArray(t,n*3).applyMatrix4(r).toArray()),d=(e,t,n,r)=>e.push(...l.fromArray(t,n*3).applyMatrix3(r).normalize().toArray());if(t.forEach(({geometry:t,matrix:n})=>{let a=I(t),l=new e().getNormalMatrix(n);a.edges.forEach(e=>{u(r,a.spots,e.from,n),u(i,a.spots,e.to,n),d(o,a.normals,e.from,l),d(s,a.normals,e.mate,l),c.push(e.kind,e.light)})}),n.forEach(({geometry:e,matrix:t})=>{let{position:n,color:a}=e.attributes,u=e.index.array;for(let e=0;e<u.length;e+=2)r.push(...l.fromBufferAttribute(n,u[e]).applyMatrix4(t).toArray()),i.push(...l.fromBufferAttribute(n,u[e+1]).applyMatrix4(t).toArray()),o.push(0,1,0),s.push(0,1,0),c.push(2,a.getX(u[e])>.5?0:1)}),!r.length)return null;let f=new v;return f.setAttribute(`position`,O),f.setIndex(k),Object.entries({from:r,to:i,sideA:o,sideB:s}).forEach(([e,t])=>f.setAttribute(e,new a(new Float32Array(t),3))),f.setAttribute(`kind`,new a(new Float32Array(c),2)),f.instanceCount=c.length/2,f},W=e=>{let t=new v;return t.setAttribute(`position`,O),t.setIndex(k),t.setAttribute(`from`,new a(new Float32Array(e.flat()),3)),t.instanceCount=e.length,t},G=(e,t,n,r)=>{let i=new S(t,n);return i.frustumCulled=!1,i.renderOrder=r,i.layers.set(1),i.raycast=()=>{},e.add(i),i},K=(e,t,r)=>{let i=[];L(e,new n,i);let a=i.filter(e=>!e.strokes),o=t.own();o.uScale.value=r;let s=new u,c=e.userData,l={name:c.id,group:s,uniforms:o,meshes:[],box:new d,at:e.position.clone(),out:new y().fromArray(c.out||[0,0,0]),anchor:c.anchor?new y().fromArray(c.anchor):null,side:c.side,delay:c.delay||0,lift:c.lift?new y().fromArray(c.lift):null,seat:c.seat,reveal:!!c.reveal,guide:null};if(a.length){let e=new S(R(a),t.fill(o));e.userData.view=l,s.add(e),l.box.copy(e.geometry.boundingBox),l.flat=te(e.geometry),l.meshes.push(e)}let f=U(a,i.filter(e=>e.strokes));return f&&l.meshes.push(G(s,f,t.line(o),2)),c.guides&&(l.guide=G(s,W(c.guides),t.guide(o),1)),l.kids=e.children.filter(e=>e.userData.part).map(e=>K(e,t,r)),l.hull=l.box.clone(),l.kids.forEach(e=>{s.add(e.group),l.hull.union(e.hull.clone().translate(e.at))}),s.position.copy(l.at),l.anchor??=H(l),l},q=async(e,t,n=1)=>{let{scene:r}=await new ee().loadAsync(e),i=r.children.find(e=>e.userData.part)||r,a=Object.assign(K(i,t,n),{extras:i.userData});return i.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),a},J=async(e,t,n)=>q(await D[`../../models/take-apart-${e}.glb`](),t,n),Y=`
uniform vec3 uPaper[2]; uniform vec3 uInk[2]; uniform vec3 uBack[2]; uniform float uNight[2];
uniform vec4 uWipe; uniform float uDpr;
struct Look { vec3 paper; vec3 ink; vec3 back; float night; };
Look lookHere() {
  vec2 away = abs(gl_FragCoord.xy / uDpr - uWipe.xy);
  float inside = step(away.x * 0.5 + away.y * 0.866, uWipe.z);
  return Look(mix(uPaper[0], uPaper[1], inside), mix(uInk[0], uInk[1], inside), mix(uBack[0], uBack[1], inside), mix(uNight[0], uNight[1], inside));
}
uniform float uGone; uniform vec2 uClip;
void leave(float height) {
  if (height < uClip.x || height > uClip.y) discard;
  if (uGone > 0.001 && fract((gl_FragCoord.x + gl_FragCoord.y) / (9.0 * uDpr)) < uGone * 1.02) discard;
}`,X=`
attribute vec4 tone;
uniform float uScale; uniform float uGround; uniform mat4 uShadowMatrix;
varying vec3 vSpot; varying vec3 vNormalWorld; varying vec4 vTone; varying vec3 vShadow; varying float vHeight;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vSpot = uGround > 0.5 ? world.xyz : position * uScale;
  vHeight = world.y;
  vNormalWorld = mat3(modelMatrix) * normal;
  vTone = tone;
  vShadow = (uShadowMatrix * vec4(world.xyz + normalize(vNormalWorld) * 0.03 * uScale, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,Z=`
uniform vec3 uLight; uniform sampler2D uShadow; uniform float uShadowSize; uniform float uPass; uniform float uPx;
varying vec3 vShadow;
float lit() {
  if (uShadowSize < 1.0) return 1.0;
  if (any(lessThan(vShadow, vec3(0.0))) || any(greaterThan(vShadow, vec3(1.0)))) return 1.0;
  vec2 cell = vShadow.xy * uShadowSize - 0.5;
  vec2 part = fract(cell);
  vec2 base = (floor(cell) + 0.5) / uShadowSize;
  float unit = 1.0 / uShadowSize;
  float depth = vShadow.z - 0.00012;
  vec4 near = vec4(step(depth, texture2D(uShadow, base).r), step(depth, texture2D(uShadow, base + vec2(unit, 0.0)).r), step(depth, texture2D(uShadow, base + vec2(0.0, unit)).r), step(depth, texture2D(uShadow, base + unit).r));
  return smoothstep(0.35, 0.65, mix(mix(near.x, near.y, part.x), mix(near.z, near.w, part.x), part.y));
}
float hatch(vec3 at, float weight) {
  float line = dot(at, vec3(0.22, 1.0, -0.78)) + (sin(at.x * 3.1 + at.z * 2.3) + sin(at.y * 4.3 - at.x * 1.7)) * 0.38 * uPx;
  float level = log2(uPx * 9.5 / 0.04);
  float fade = fract(level);
  float gap = 0.04 * exp2(floor(level));
  float id = floor(line / gap + 0.5);
  float px = abs(line - id * gap) / max(1e-6, length(vec2(dFdx(line), dFdy(line))));
  float press = 0.85 + 0.3 * sin(id * 12.9 + dot(at, vec3(1.3, 0.4, 1.7)) * 1.4);
  float wide = weight * press * uDpr * (mod(id, 2.0) > 0.5 ? 1.0 - fade : 1.0);
  return wide < 0.02 ? 0.0 : smoothstep(wide + 0.6, wide - 0.6, px) * min(1.0, wide * 1.6);
}`,ne=`
precision highp float;
${Y}
${Z}
uniform float uDim; uniform float uGround; uniform float uNap;
varying vec3 vSpot; varying vec3 vNormalWorld; varying vec4 vTone; varying float vHeight;
void main() {
  leave(vHeight);
  if (uPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  Look look = lookHere();
  float facing = dot(normalize(vNormalWorld), uLight);
  float sun = facing > 0.0 ? lit() : 0.0;
  if (uGround > 0.5) {
    float dark = (1.0 - sun) * uGround;
    vec3 day = mix(mix(look.back, look.ink, 0.06 * dark), look.ink, hatch(vSpot, 0.42) * dark * 0.8);
    vec3 dusk = look.back * (1.0 - 0.3 * dark);
    gl_FragColor = vec4(mix(day, dusk, look.night), 1.0);
    return;
  }
  float plain = step(0.5, vTone.b);
  float band = facing > 0.55 ? 0.0 : facing > 0.0 ? 1.0 : 2.0;
  float shade = mix(mix(2.0, band, sun), 2.0, uNap);
  float dayTone = vTone.r * 0.94 + (1.0 - vTone.r) * (1.0 - plain) * (shade < 1.0 ? 0.05 * shade : 0.05 + 0.08 * (shade - 1.0));
  vec3 day = mix(look.paper, look.ink, dayTone);
  day = mix(day, look.ink, hatch(vSpot, 0.45) * clamp(shade - 1.0, 0.0, 1.0) * (1.0 - plain) * (1.0 - smoothstep(0.6, 0.8, vTone.r)));
  float glow = shade < 1.0 ? 1.0 - 0.3 * shade : 0.7 - 0.31 * (shade - 1.0);
  float floorShade = band < 0.5 ? mix(0.56, 1.0, sun) : glow;
  day = mix(day, look.ink, uNap * 0.34);
  vec3 dusk = mix(look.ink, look.paper, (1.0 - vTone.g) * mix(floorShade, 1.0, plain) * (1.0 - 0.74 * uNap));
  gl_FragColor = vec4(mix(mix(day, dusk, look.night), look.back, uDim), 1.0);
}`,re=`
attribute vec3 from; attribute vec3 to; attribute vec3 sideA; attribute vec3 sideB; attribute vec2 kind;
uniform vec3 uView; uniform vec2 uRes; uniform float uBias; uniform float uWeight; uniform float uDpr;
varying vec2 vAt; varying float vLong; varying float vWide; varying float vLight; varying float vRim; varying float vHeight;
void main() {
  mat3 turn = mat3(modelMatrix);
  bool seeA = dot(turn * sideA, uView) > 0.0;
  bool seeB = dot(turn * sideB, uView) > 0.0;
  bool rim = seeA != seeB;
  bool stroke = kind.x > 1.5;
  bool hidden = !stroke && ((!seeA && !seeB) || (kind.x < 0.5 && !rim));
  float wide = stroke ? 1.0 : rim ? 2.1 : 1.15;
  wide *= uWeight;
  vec4 worldA = modelMatrix * vec4(from, 1.0);
  vec4 worldB = modelMatrix * vec4(to, 1.0);
  vec4 a = projectionMatrix * viewMatrix * worldA;
  vec4 b = projectionMatrix * viewMatrix * worldB;
  vec2 pa = a.xy * 0.5 * uRes;
  vec2 pb = b.xy * 0.5 * uRes;
  vec2 way = pb - pa;
  vLong = length(way);
  way = vLong > 0.001 ? way / vLong : vec2(1.0, 0.0);
  float reach = wide * 0.5 + 0.8;
  vec2 spot = mix(pa, pb, position.x) + way * (position.x * 2.0 - 1.0) * reach + vec2(-way.y, way.x) * position.y * reach;
  vAt = vec2(position.x * vLong + (position.x * 2.0 - 1.0) * reach, position.y * reach);
  vWide = wide * 0.5;
  vLight = kind.y;
  vRim = rim && !stroke ? 1.0 : 0.0;
  vHeight = mix(worldA.y, worldB.y, position.x);
  gl_Position = hidden ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(spot / uRes * 2.0, mix(a.z, b.z, position.x) - uBias, 1.0);
}`,ie=`
precision highp float;
${Y}
uniform float uDim;
varying vec2 vAt; varying float vLong; varying float vWide; varying float vLight; varying float vRim; varying float vHeight;
void main() {
  leave(vHeight);
  Look look = lookHere();
  float past = max(max(-vAt.x, vAt.x - vLong), 0.0);
  float far = length(vec2(past, vAt.y));
  float soft = 0.55 / uDpr;
  float alpha = smoothstep(vWide + soft, vWide - soft, far) * min(1.0, vWide * 2.0 * uDpr);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(mix(mix(look.ink, look.paper, vLight * mix(1.0, look.night, vRim)), look.back, uDim), alpha);
}`,ae=`
attribute vec3 from;
uniform vec3 uOut; uniform vec2 uRes; uniform float uBias; uniform float uDpr;
varying float vAlong; varying float vAcross; varying float vHeight;
void main() {
  vec4 worldA = modelMatrix * vec4(from, 1.0);
  vec4 worldB = modelMatrix * vec4(from - uOut, 1.0);
  vec4 a = projectionMatrix * viewMatrix * worldA;
  vec4 b = projectionMatrix * viewMatrix * worldB;
  vec2 pa = a.xy * 0.5 * uRes;
  vec2 pb = b.xy * 0.5 * uRes;
  vec2 way = pb - pa;
  float size = length(way);
  way = size > 0.001 ? way / size : vec2(1.0, 0.0);
  vAlong = position.x * size;
  vAcross = position.y * 1.4;
  vHeight = mix(worldA.y, worldB.y, position.x);
  gl_Position = vec4((mix(pa, pb, position.x) + vec2(-way.y, way.x) * vAcross) / uRes * 2.0, mix(a.z, b.z, position.x) - uBias * 0.5, 1.0);
}`,oe=`
precision highp float;
${Y}
varying float vAlong; varying float vAcross; varying float vHeight;
void main() {
  leave(vHeight);
  Look look = lookHere();
  float dash = step(fract(vAlong / 9.0), 0.5);
  float alpha = dash * smoothstep(1.1, 0.4, abs(vAcross));
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(mix(mix(look.back, look.ink, 0.62), mix(look.back, look.paper, 0.62), look.night), alpha);
}`,se=()=>({uPaper:{value:[new p,new p]},uInk:{value:[new p,new p]},uBack:{value:[new p,new p]},uNight:{value:[1,1]},uWipe:{value:new x},uDpr:{value:1},uRes:{value:new o(1,1)},uPx:{value:.02},uBias:{value:0},uWeight:{value:1},uView:{value:new y(1,1,1)},uLight:{value:new y(0,1,0)},uShadow:{value:null},uShadowSize:{value:0},uShadowMatrix:{value:new n},uPass:{value:0}}),ce=e=>{let t=se(),n=e?new b(e,e,{depthTexture:new l(e,e,h)}):null;n&&Object.assign(t.uShadow,{value:n.depthTexture}),t.uShadowSize.value=e;let r=()=>({uGone:{value:0},uDim:{value:0},uClip:{value:new o(-1e4,1e4)},uScale:{value:1},uGround:{value:0},uNap:{value:0},uOut:{value:new y}}),i=(e,n,r,i)=>{let a=new m({vertexShader:e,fragmentShader:n,...r});return a.uniforms={...t,...i},a},a={transparent:!0,depthWrite:!1,side:2};return{shared:t,target:n,own:r,make:i,fill:e=>i(X,ne,{},e),line:e=>i(re,ie,a,e),guide:e=>i(ae,oe,a,e),dispose:()=>{n?.depthTexture.dispose(),n?.dispose()}}},le=[1.25,1.75,2],ue=[0,1024,2048],Q=300,de=Math.PI/4,$=Math.atan(Math.SQRT1_2),et=new y(-.55,1,.25).normalize(),tt=new y(0,1,0),nt=new n().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),rt=e=>{let t=e.own();t.uGround.value=1;let n=new S(new i(1,1).rotateX(-Math.PI/2),e.fill(t));return n.frustumCulled=!1,n.raycast=()=>{},{mesh:n,uniforms:t}},it=(e,n)=>{let i=new _({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1});i.outputColorSpace=t,i.toneMapping=0,i.info.autoReset=!1;let a=ce(ue[n]),{shared:s}=a,l=new c,u=rt(a);l.add(u.mesh);let d=new r(-1,1,1,-1,0,Q*2);d.layers.enable(1);let p=new r(-1,1,1,-1,0,Q*2),m={w:1,h:1},h=new f,g=new y,v=(e,t)=>{Object.assign(m,{w:Math.max(1,e),h:Math.max(1,t)});let r=Math.min(le[n],devicePixelRatio||1);i.setPixelRatio(r),i.setSize(m.w,m.h,!1),s.uDpr.value=r,s.uRes.value.set(m.w,m.h)},b=({pivot:e,turn:t,tilt:n,zoom:r,weight:i,x:a,y:o,sunTurn:c=t})=>{let l=de+t,u=$+n;s.uView.value.set(Math.sin(l)*Math.cos(u),Math.sin(u),Math.cos(l)*Math.cos(u)),d.position.copy(e).addScaledVector(s.uView.value,Q),d.lookAt(e),d.left=(-m.w/2-a)/r,d.right=(m.w/2-a)/r,d.top=(m.h/2+o)/r,d.bottom=(-m.h/2+o)/r,d.updateProjectionMatrix(),d.updateMatrixWorld(),s.uWeight.value=i,s.uPx.value=1/r,s.uBias.value=1.7/r/Q,s.uLight.value.copy(et).applyAxisAngle(tt,c)},x=e=>{let{pivot:t,reach:n}=e.sun||{pivot:e.pivot,reach:Math.hypot(m.w,m.h)*.56/e.zoom};Object.assign(p,{left:-n,right:n,top:n,bottom:-n}),p.position.copy(t).addScaledVector(s.uLight.value,Q),p.lookAt(t),p.updateProjectionMatrix(),p.updateMatrixWorld(),s.uShadowMatrix.value.copy(nt).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse)};return{scene:l,ink:a,size:m,resize:v,render:e=>{b(e),l.updateMatrixWorld(),a.target&&(x(e),s.uPass.value=1,s.uShadow.value=null,u.mesh.visible=!1,i.setRenderTarget(a.target),i.clear(),i.render(l,p),i.setRenderTarget(null),u.mesh.visible=!0,s.uPass.value=0,s.uShadow.value=a.target.depthTexture);let t=(m.w+m.h)*4/e.zoom;u.mesh.position.set(e.pivot.x,e.floor,e.pivot.z),u.mesh.scale.set(t,1,t),u.mesh.updateMatrixWorld(),i.render(l,d)},toScreen:e=>(g.copy(e).project(d),[(g.x*.5+.5)*m.w,(.5-g.y*.5)*m.h]),pick:(e,t,n)=>(h.setFromCamera(new o(e/m.w*2-1,1-t/m.h*2),d),h.intersectObjects(n,!1)[0]?.object.userData.view||null),renderer:i,wipe:s.uWipe.value,dispose:()=>{l.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),a.dispose(),i.dispose(),i.forceContextLoss()}}};export{M as a,j as i,Z as n,J as o,Y as r,q as s,it as t};