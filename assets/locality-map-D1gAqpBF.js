import{d as e,i as t,n,o as r,r as i,s as a,u as o}from"./shell-B236ukbF.js";import{a as s,c,i as l,n as u,o as d,r as f,s as p,t as m}from"./city-BXFcYc5f.js";var h=420,g=`#version 300 es
precision highp float;
uniform vec2 uView, uCam;
uniform vec3 uGround, uInk, uLamp;
uniform float uK, uTime, uAge, uGone, uReach, uPen;
uniform vec4 uBend;
const vec2 LEAN = vec2(${m[0]}, ${m[1]});
const float LIFT = 0.62;
`,_=`
uniform vec4 uAreas[64];
vec4 areaAt(float id) { return id < -0.5 ? vec4(0.0) : uAreas[int(id + 0.5)]; }
vec4 place(vec2 at, float z, vec2 push) {
  vec2 p = at * uK + uCam + LEAN * z * uK + push;
  return vec4(p.x / uView.x * 2.0, -p.y / uView.y * 2.0, -z * 0.12, 1.0);
}
float springUp(float t) { t = clamp(t, 0.0, 1.0); return 1.0 - exp(-6.5 * t) * cos(9.0 * t) * (1.0 - t); }
`,v=`
vec3 paint(float tone) { return mix(uGround, uInk, clamp(tone, 0.0, 1.0)); }
float stripe(float q, float share) { float f = fwidth(q); return 1.0 - smoothstep(share - f, share + f, abs(fract(q) - 0.5) * 2.0); }
float lampAt(vec2 p) { return uLamp.z * (1.0 - smoothstep(0.0, uReach, distance(p, uLamp.xy))); }
`,y=`${g}${_}
in vec2 aAt; in float aEdge; in float aKind; in float aRoll; in float aAngle; in float aId; in float aUp; in float aLong;
out vec2 vAt; out float vEdge; out float vUp; flat out vec4 vArea; flat out vec4 vInfo;
void main() {
  vArea = areaAt(aId);
  vAt = aAt; vEdge = aEdge; vUp = aUp;
  vInfo = vec4(aKind, aRoll, aAngle, aLong);
  gl_Position = place(aAt, vArea.z * LIFT * aUp, vec2(0.0));
}`,b=`${g}${v}
in vec2 vAt; in float vEdge; in float vUp; flat in vec4 vArea; flat in vec4 vInfo;
out vec4 color;
float hills(vec2 p) { return sin(p.x * 0.62 + uBend.x) + sin(p.y * 0.71 - p.x * 0.3 + uBend.x * 2.0) + 0.6 * sin(p.x * 1.1 + p.y * 0.9) ; }
float dots(vec2 p, float turn) {
  p = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p / 0.17;
  p.x += step(1.0, mod(p.y, 2.0)) * 0.5;
  float grow = 0.2 + 0.13 * sin(vAt.x * 2.1 + uBend.x) * sin(vAt.y * 1.7 - uBend.x) + 0.1 * vArea.x;
  float d = length(fract(p) - 0.5);
  float f = 1.4 / (uK * 0.17);
  return 1.0 - smoothstep(grow - f * 0.5, grow + f * 0.5, d);
}
void main() {
  float kind = vInfo.x, roll = vInfo.y;
  float lit = vArea.x, caught = vArea.z;
  float lamp = lampAt(vAt);
  if (kind > 2.5 && kind < 3.5) {
    float ruled = stripe(vAt.x * 7.0 - vAt.y * 7.0, 0.34);
    float tone = mix(0.0, 0.9, ruled);
    color = vec4(paint(tone), 1.0);
    return;
  }
  vec2 turned = vec2(cos(vInfo.z), sin(vInfo.z));
  float tone = kind > 3.5 ? 0.0 : 0.045 + 0.03 * step(0.5, roll);
  float q = dot(vAt, mat2(0.7071, 0.7071, -0.7071, 0.7071) * turned);
  if (kind < 0.5) {
    float share = (0.07 + 0.2 * lamp + 0.22 * lit);
    float ruled = stripe(q * (roll > 0.66 ? 9.0 : 6.0), share);
    tone = mix(tone, 0.2 + 0.22 * uPen + 0.4 * lit + 0.35 * lamp, ruled);
  } else if (kind < 1.5) {
    tone = mix(tone, 0.5 + 0.4 * lit + 0.3 * lamp, dots(vAt, vInfo.z));
  } else if (kind < 2.5) {
    float level = hills(vAt) * 1.7;
    tone = mix(0.0, 0.15 + 0.35 * lit + 0.25 * lamp, stripe(level + 0.5, 0.035 * fwidth(level) * 40.0));
  }
  float c = cos(${u.toFixed(3)}), s = sin(${u.toFixed(3)});
  vec2 r = vec2(vAt.x * c + vAt.y * s, -vAt.x * s + vAt.y * c);
  float mid = sin(r.x * 0.2 + uBend.x) * 1.15 + sin(r.x * 0.43 + uBend.x * 2.0) * 0.42 + uBend.y;
  float slope = cos(r.x * 0.2 + uBend.x) * 0.23 + cos(r.x * 0.43 + uBend.x * 2.0) * 0.1806;
  float v = (r.y - mid) / sqrt(1.0 + slope * slope) / ${f.toFixed(3)};
  float front = mix(-uBend.z, uBend.z, smoothstep(0.0, 0.85, uAge) * (1.0 - uGone)) + (1.0 - v * v) * 1.6 - 1.6;
  if (abs(v) < 1.0 && r.x < front) {
    float calm = 1.0 - v * v;
    float wave = 0.42 * sin(r.x * 1.05 - uTime * 0.75 + v * 1.8) + 0.26 * sin(r.x * 2.3 - uTime * 0.5 - v * 3.2) + 0.12 * sin(r.x * 5.1 - uTime * 1.3 + v * 5.0);
    float flow = v * 4.0 + wave * calm;
    float thick = mix(0.2, 0.8, smoothstep(0.0, 0.85, calm)) + 0.1 * sin(r.x * 1.7 - uTime * 0.6);
    tone = mix(0.0, 1.0, stripe(flow, thick));
    float bank = (1.0 - abs(v)) * ${f.toFixed(3)} * uK;
    tone = max(tone, 1.0 - smoothstep(1.6, 2.6, bank));
  }
  float dial = distance(vAt, uLamp.xy);
  float ringAt = uReach * 0.62;
  float px = 1.0 / uK;
  float ring = 1.0 - smoothstep(0.6 * px, 1.6 * px, abs(dial - ringAt));
  vec2 away = vAt - uLamp.xy;
  float turn = atan(away.y, away.x) / 6.28318 * 72.0 + uTime * 0.25;
  float tick = step(ringAt - (mod(floor(turn), 6.0) < 0.5 ? 0.24 : 0.12), dial) * step(dial, ringAt) * step(abs(fract(turn) - 0.5) * 6.28318 / 72.0 * dial, 0.8 * px);
  float inside = 1.0 - smoothstep(ringAt - px, ringAt + px, dial);
  tone = mix(tone, max(tone, 0.13), inside * uLamp.z * (1.0 - caught));
  tone = max(tone, max(ring, tick) * uLamp.z * 0.85);
  tone = mix(tone, 1.0 - tone, smoothstep(0.02, 0.4, caught));
  color = vec4(paint(tone), 1.0);
}`,x=`${g}${_}
in vec2 aAt; in vec2 aMid; in float aZ; in float aId; in float aRoll; in float aFace; in vec4 aSpan; in float aShade;
out vec4 vSpan; flat out vec4 vArea; flat out vec3 vInfo; out float vLamp; flat out float vK; out float vZ;
void main() {
  vArea = areaAt(aId);
  float lamp = uLamp.z * (1.0 - smoothstep(0.0, uReach, distance(aMid, uLamp.xy)));
  float wake = springUp((uAge - 0.75 - length(aMid) * 0.05 - aRoll * 0.18) / 0.75) * (1.0 - smoothstep(0.0, 1.0, uGone * 1.4 - aRoll * 0.4));
  float grow = (0.8 + lamp * 1.15 + vArea.x * 0.3 + vArea.z * 0.45) * wake;
  float z = aZ * grow + vArea.z * LIFT;
  vSpan = aSpan * vec4(1.0, aFace < 1.5 ? grow : 1.0, 1.0, aFace < 1.5 ? grow : 1.0);
  vInfo = vec3(aFace, aShade, aRoll);
  vLamp = lamp;
  vK = uK;
  vZ = z;
  gl_Position = wake < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : place(aAt, z, vec2(0.0));
}`,S=`${g}${v}
in vec4 vSpan; flat in vec4 vArea; flat in vec3 vInfo; in float vLamp; flat in float vK; in float vZ;
out vec4 color;
void main() {
  float face = vInfo.x, shade = vInfo.y, roll = vInfo.z;
  float glow = clamp(vLamp * 1.25 + vArea.x * 0.55, 0.0, 1.0);
  float caught = smoothstep(0.02, 0.4, vArea.z);
  float px = 1.0 / vK;
  float tone; float edge;
  if (face < 1.5) {
    float bright = step(0.5, shade);
    float sides = face < 0.5 ? min(vSpan.x, vSpan.z - vSpan.x) : 1.0;
    edge = min(sides, vSpan.w - vSpan.y);
    float floors = stripe(vSpan.y * 11.0, 0.3);
    float bars = stripe(vSpan.x * 13.0, 0.42);
    float cut = roll > 0.5 ? floors : bars * step(0.12, fract(vSpan.y * 5.0));
    float penDark = mix(0.0, 1.0, stripe(vSpan.x * 17.0, 0.42));
    float penLight = mix(0.0, 0.8, stripe(vSpan.x * 9.0, 0.16));
    float calm = mix(mix(0.0, mix(0.04, 0.86, cut * step(0.25, roll)), bright), mix(penDark, penLight, bright), uPen);
    float hot = mix(mix(0.0, 0.92, cut), mix(1.0, 0.12, stripe(vSpan.y * 7.0, 0.16)), bright);
    tone = mix(calm, hot, glow);
    float taken = mix(mix(0.0, 0.85, cut), mix(1.0, 0.0, stripe(vSpan.x * 13.0, 0.2)), bright);
    tone = mix(tone, taken, caught);
  } else {
    edge = vSpan.y;
    float slope = face > 2.5 ? shade : 0.5;
    float calm = mix(0.13, 0.0, uPen);
    if (face > 2.5) calm = mix(mix(0.0, 0.17, step(0.5, shade)), mix(0.0, 0.7, stripe(vSpan.x * 15.0, 0.25) * step(shade, 0.5)), uPen);
    else if (roll > 0.72) calm = max(calm, 0.8 * stripe((vSpan.x + vSpan.y) * 10.0, 0.2));
    tone = mix(calm, face > 2.5 ? mix(0.1, 1.0, step(0.45, shade)) : 0.95, smoothstep(0.25, 0.75, glow));
    tone = mix(tone, face > 2.5 ? mix(0.12, 1.0, step(0.45, shade)) : 1.0, caught);
    if (face < 2.5 && roll > 0.4 && vSpan.w > 0.16) edge = min(edge, abs(edge - 0.07) + 0.4 * px);
  }
  float line = 1.0 - smoothstep(0.55 * px, 1.35 * px, edge);
  float lineTone = mix(mix(0.72, 1.0, uPen), mix(1.0, 0.0, step(0.6, tone)), glow);
  lineTone = mix(lineTone, 0.0, caught);
  color = vec4(paint(mix(tone, lineTone, line)), 1.0);
}`,C=`${g}${_}
in vec2 aAt; in vec2 aSide; in vec4 aRun; in float aStyle; in float aId; in float aSeed;
out float vSide; out vec3 vRun; flat out vec4 vArea; flat out vec3 vInfo; out vec2 vAt;
void main() {
  vArea = areaAt(aId);
  float wide = aRun.w * (aStyle > 1.5 && aStyle < 2.5 ? 1.0 : clamp(uK / 50.0, 0.6, 1.3));
  vSide = aRun.x * (wide + 2.0) * 0.5;
  vRun = vec3(aRun.y, aRun.z, wide);
  vInfo = vec3(aStyle, aSeed, aId);
  vAt = aAt;
  gl_Position = place(aAt, vArea.z * LIFT + 0.002, aSide * vSide);
}`,w=`${g}${v}
in float vSide; in vec3 vRun; flat in vec4 vArea; flat in vec3 vInfo; in vec2 vAt;
out vec4 color;
float bar(float at, float half_) { return 1.0 - smoothstep(half_ - 0.5, half_ + 0.5, abs(vSide - at)); }
float dash(float period, float share, float shift) { float q = vRun.x / period + shift; float f = 0.8 / (uK * period); float a = abs(fract(q) - 0.5) * 2.0; return 1.0 - smoothstep(share - f, share + f, a); }
void main() {
  float style = vInfo.x, seed = vInfo.y;
  float start = style > 5.5 ? 0.9 : 0.3 + seed * 0.45;
  float span = style > 5.5 ? 1.0 : 0.6;
  float drawn = smoothstep(0.0, 1.0, (uAge - start) / span) * (1.0 - smoothstep(0.0, 0.8, uGone));
  if (vRun.x > vRun.y * drawn) discard;
  float lamp = lampAt(vAt);
  float tone = 0.0, alpha = 0.0;
  float caught = smoothstep(0.02, 0.4, vArea.z);
  if (style < 0.5) {
    alpha = bar(0.0, 0.7);
    tone = mix(mix(0.3 + 0.2 * uPen, 0.75, max(lamp, vArea.x)), 0.35, caught);
  } else if (style < 1.5) {
    float cars = max(bar(-2.4, 1.0) * dash(1.9, 0.13, seed - uTime * 0.5), bar(2.4, 1.0) * dash(2.3, 0.11, seed + uTime * 0.42));
    float kerb = bar(0.0, 0.7);
    alpha = max(kerb, cars);
    tone = mix(mix(0.42 + 0.2 * uPen, 1.0, max(max(lamp, vArea.x), cars)), 0.2, caught);
  } else if (style < 2.5) {
    float on = max(vArea.x, caught);
    float near = vArea.y * (1.0 - on);
    alpha = max(bar(0.0, 1.5) * on, bar(0.0, 1.0) * near * dash(0.34, 0.62, -uTime * 0.35));
    tone = mix(1.0, 1.0, caught);
  } else if (style < 3.5) {
    alpha = bar(0.0, 0.7) * max(dash(0.5, 0.62, 0.0), dash(0.5, 0.07, 0.5));
    tone = 0.32 + 0.4 * lamp;
  } else if (style < 4.5) {
    float edge = max(bar(-vRun.z * 0.42, 0.55), bar(vRun.z * 0.42, 0.55));
    float axis = bar(0.0, 0.75) * max(dash(0.42, 0.66, 0.0), dash(0.42, 0.08, 0.5));
    float lane = vRun.z * 0.22;
    float cars = max(bar(-lane, 1.15) * dash(2.9, 0.12, seed - uTime * 0.36), bar(lane, 1.15) * dash(3.4, 0.1, seed * 3.0 + uTime * 0.3));
    alpha = bar(0.0, vRun.z * 0.45);
    tone = max(max(edge * (0.34 + 0.25 * uPen), axis * 0.75), cars);
    tone = max(tone, edge * lamp);
  } else if (style < 5.5) {
    alpha = bar(0.0, 0.6) * dash(0.16, 0.5, 0.0);
    tone = 0.34;
  } else {
    float body = bar(0.0, vRun.z * 0.25);
    float tram = bar(0.0, vRun.z * 0.13) * dash(5.5, 0.12, -uTime * 0.13);
    alpha = bar(0.0, vRun.z * 0.45);
    tone = body * (1.0 - tram);
  }
  if (alpha < 0.01) discard;
  color = vec4(paint(tone) * alpha, alpha);
}`,T=`${g}${_}
in vec2 aCorner; in vec2 aAt; in float aSize; in float aKind; in float aId; in float aSeed;
out vec2 vAt; flat out vec4 vInfo;
void main() {
  float born = springUp((uAge - 0.6 - aSeed * 0.6 - (aKind > 2.5 ? 0.9 : 0.0)) / 0.6) * (1.0 - uGone);
  float size = aSize * clamp(uK / 50.0, 0.7, 1.3) * 0.5 + 1.0;
  vAt = aCorner * size;
  vInfo = vec4(size - 1.0, aKind, aSeed, uLamp.z * (1.0 - smoothstep(0.0, uReach, distance(aAt, uLamp.xy))));
  gl_Position = place(aAt, 0.004, aCorner * size * born);
}`,E=`${g}${v}
in vec2 vAt; flat in vec4 vInfo;
out vec4 color;
float solid(float d) { return 1.0 - smoothstep(-0.5, 0.5, d); }
void main() {
  float size = vInfo.x, kind = vInfo.y;
  float tone = 1.0, alpha = 0.0;
  vec2 a = abs(vAt);
  if (kind < 0.5) {
    float box = max(a.x, a.y);
    alpha = solid(box - size);
    tone = mix(0.0, 0.95, solid(box - size + 1.6));
  } else if (kind < 1.5) {
    alpha = max(solid(max(a.x - size, a.y - 0.6)), solid(max(a.y - size, a.x - 0.6)));
    tone = 0.4 + 0.5 * vInfo.w;
  } else if (kind < 2.5) {
    float d = max(a.x * 0.866 + vAt.y * 0.5, -vAt.y) - size * 0.45;
    alpha = max(solid(abs(d) - 0.9), solid(length(vAt) - 1.8));
    tone = 0.75;
  } else {
    float d = length(vAt);
    alpha = solid(d - size);
    tone = 1.0 - solid(d - size * 0.52);
  }
  if (alpha < 0.01) discard;
  color = vec4(paint(tone) * alpha, alpha);
}`,D=`${g}${_}
in vec4 aRope; in float aRun;
out vec2 vRope;
void main() {
  float half_ = 17.0 * clamp(uK / 50.0, 0.7, 1.2);
  vRope = vec2(aRope.w * half_, aRun);
  vec2 p = aRope.xy + vec2(cos(aRope.z), sin(aRope.z)) * vRope.x;
  gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
}`,O=`${g}${v}
in vec2 vRope;
uniform float uHeat;
out vec4 color;
void main() {
  float a = abs(vRope.x);
  float scale = clamp(uK / 50.0, 0.7, 1.2);
  float core = 1.0 - smoothstep(3.6 * scale, 4.6 * scale, a);
  float rim = 1.0 - smoothstep(5.4 * scale, 6.4 * scale, a);
  float inner = (1.0 - smoothstep(9.0 * scale, 10.0 * scale, a)) * 0.34;
  float outer = (1.0 - smoothstep(15.5 * scale, 16.5 * scale, a)) * 0.15;
  float twist = stripe(vRope.y / 11.0 + vRope.x / 9.0 - uTime * 0.7, 0.3);
  float glow = max(inner, outer) * uHeat;
  vec3 tint = mix(uInk, uGround, rim * (1.0 - core));
  tint = mix(tint, uGround, core * twist * 0.85);
  float alpha = max(glow, rim);
  color = vec4(tint * alpha, alpha);
}`,k=(e,t,n)=>{let r=e.createProgram();if([[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]].forEach(([t,n])=>{let i=e.createShader(t);e.shaderSource(i,n),e.compileShader(i),e.attachShader(r,i),e.deleteShader(i)}),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getAttachedShaders(r).map(t=>e.getShaderInfoLog(t)).join(` `);throw Error(`locality-map shader: ${t||e.getProgramInfoLog(r)}`)}let i=Array.from({length:e.getProgramParameter(r,e.ACTIVE_UNIFORMS)},(t,n)=>e.getActiveUniform(r,n).name.replace(`[0]`,``));return{program:r,at:Object.fromEntries(i.map(t=>[t,e.getUniformLocation(r,t)]))}},A={plates:[[`aAt`,2],[`aEdge`,1],[`aKind`,1],[`aRoll`,1],[`aAngle`,1],[`aId`,1],[`aUp`,1],[`aLong`,1]],solids:[[`aAt`,2],[`aMid`,2],[`aZ`,1],[`aId`,1],[`aRoll`,1],[`aFace`,1],[`aSpan`,4],[`aShade`,1]],ribbons:[[`aAt`,2],[`aSide`,2],[`aRun`,4],[`aStyle`,1],[`aId`,1],[`aSeed`,1]],marks:[[`aAt`,2],[`aSize`,1],[`aKind`,1],[`aId`,1],[`aSeed`,1],[``,2]],rope:[[`aRope`,4],[`aRun`,1]]},j={plates:[y,b],solids:[x,S],ribbons:[C,w],marks:[T,E],rope:[D,O]},M=(e,t,n=0)=>{let r=k(e,...j[t]),i=e.createBuffer(),a=n?e.createBuffer():null,o=e.createVertexArray(),s=A[t].reduce((e,[,t])=>e+t,0)*4;if(e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,i),A[t].reduce((t,[i,a])=>{let o=i?e.getAttribLocation(r.program,i):-1;return o>=0&&(e.enableVertexAttribArray(o),e.vertexAttribPointer(o,a,e.FLOAT,!1,s,t),e.vertexAttribDivisor(o,n)),t+a*4},0),a){e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let t=e.getAttribLocation(r.program,`aCorner`);e.enableVertexAttribArray(t),e.vertexAttribPointer(t,2,e.FLOAT,!1,0,0)}return e.bindVertexArray(null),{...r,buffer:i,array:o,count:0}},N=e=>[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].flatMap(([t,n])=>[t*e,n*e,0,4,0,0,-1,1,1]),P=e=>{let t=e.reduce((t,n,r)=>[...t,r?t[r-1]+Math.hypot(n[0]-e[r-1][0],n[1]-e[r-1][1]):0],[]),n=new Float32Array(e.length*10);return e.forEach((r,i)=>{let a=e[Math.max(0,i-1)],o=e[Math.min(e.length-1,i+1)],s=Math.atan2(o[1]-a[1],o[0]-a[0])+Math.PI/2;n.set([r[0],r[1],s,-1,t[i],r[0],r[1],s,1,t[i]],i*10)}),n},ee=e=>{let t=e.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!t)return null;let n={plates:M(t,`plates`),solids:M(t,`solids`),ribbons:M(t,`ribbons`),marks:M(t,`marks`,1),rope:M(t,`rope`)},r=new Float32Array(256),i=(e,{data:n,count:r})=>{t.bindBuffer(t.ARRAY_BUFFER,e.buffer),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW),e.count=r},a=(e,t)=>{let r=N(t),a=new Float32Array(r.length+e.plates.data.length);a.set(r),a.set(e.plates.data,r.length),i(n.plates,{data:a,count:e.plates.count+6}),[`solids`,`ribbons`,`marks`].forEach(t=>i(n[t],e[t]))},o=(e,n)=>{let{at:i}=e;t.useProgram(e.program),t.bindVertexArray(e.array),t.uniform2f(i.uView,n.w,n.h),t.uniform2f(i.uCam,n.cam[0],n.cam[1]),t.uniform3fv(i.uGround,n.ground),t.uniform3fv(i.uInk,n.ink),t.uniform3fv(i.uLamp,n.lamp),t.uniform4fv(i.uBend,n.bend),[`uK`,`uTime`,`uAge`,`uGone`,`uReach`,`uPen`,`uHeat`].forEach(e=>i[e]&&t.uniform1f(i[e],n[e])),i.uAreas&&t.uniform4fv(i.uAreas,r)};return{load:a,render:i=>{if(i.areas.forEach((e,t)=>r.set(e,t*4)),t.viewport(0,0,e.width,e.height),t.clearColor(...i.ground,1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.BLEND),o(n.plates,i),t.drawArrays(t.TRIANGLES,0,n.plates.count),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),o(n.ribbons,i),t.drawArrays(t.TRIANGLES,0,n.ribbons.count),o(n.marks,i),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,n.marks.count),t.disable(t.BLEND),t.depthMask(!0),o(n.solids,i),t.drawArrays(t.TRIANGLES,0,n.solids.count),i.rope.length>2){t.enable(t.BLEND),t.disable(t.DEPTH_TEST);let e=i.rope.slice(0,h);t.bindBuffer(t.ARRAY_BUFFER,n.rope.buffer),t.bufferData(t.ARRAY_BUFFER,P(e),t.DYNAMIC_DRAW),o(n.rope,i),t.drawArrays(t.TRIANGLE_STRIP,0,e.length*2)}t.bindVertexArray(null)},release:()=>{Object.values(n).forEach(e=>{t.deleteProgram(e.program),t.deleteBuffer(e.buffer),t.deleteVertexArray(e.array)}),t.getExtension(`WEBGL_lose_context`)?.loseContext()}}},F=168,I=95,L=12,R=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0),z=e=>{let t=[...e,e[0]],n=t.reduce((e,n,r)=>[...e,r?e[r-1]+Math.hypot(n[0]-t[r-1][0],n[1]-t[r-1][1]):0],[]),r=n[n.length-1],i=1;return Array.from({length:F},(e,a)=>{let o=a/F*r;for(;i<t.length-1&&n[i]<o;)i+=1;let s=(o-n[i-1])/(n[i]-n[i-1]||1);return[t[i-1][0]+(t[i][0]-t[i-1][0])*s,t[i-1][1]+(t[i][1]-t[i-1][1])*s]})},B=(e,t)=>e.map((n,r)=>{let i=e[(r+e.length-1)%e.length],a=e[(r+1)%e.length],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1;return[n[0]+(a[1]-i[1])/o*t,n[1]-(a[0]-i[0])/o*t]}),V=e=>R(e)<0?[...e].reverse():e,H=(e,t)=>{let n=n=>e.reduce((e,r,i)=>i%6?e:e+Math.hypot(r[0]-t[(i+n)%F][0],r[1]-t[(i+n)%F][1]),0),r=Array.from({length:F/3},(e,t)=>t*3).reduce((e,t)=>{let r=n(t);return r<e.price?{shift:t,price:r}:e},{shift:0,price:1/0}).shift;return t.map((e,n)=>t[(n+r)%F])},te=()=>{let e={points:[],speeds:[],goal:[],heat:0,wanted:0},t=t=>{e.points=z(V(t)),e.speeds=e.points.map(()=>[0,0])};return{state:e,grab:t,tighten:(n,r,i)=>{if(n.length<3||l(n)<1){e.wanted=0;return}let a=z(B(z(V(n)),r));if(!e.points.length||e.heat<.05){let[e,r]=i||n[0];t(Array.from({length:24},(t,n)=>[e+Math.cos(n/24*6.283)*12,r+Math.sin(n/24*6.283)*12]))}e.goal=H(e.points,a),e.wanted=1},step:t=>{e.heat+=(e.wanted-e.heat)*(1-Math.exp(-t*9)),e.goal.length&&(e.points=e.points.map((n,r)=>{let i=e.speeds[r],a=e.goal[r],o=1+.35*Math.sin(r/F*12.566);return i[0]+=((a[0]-n[0])*I*o-i[0]*L)*t,i[1]+=((a[1]-n[1])*I*o-i[1]*L)*t,[n[0]+i[0]*t,n[1]+i[1]*t]}))},land:()=>{e.points=[...e.goal],e.heat=e.wanted},drop:()=>{e.points=[],e.goal=[],e.wanted=0,e.heat=0},line:()=>e.heat<.03||!e.points.length?[]:[...e.points,e.points[0],e.points[1]]}},U=[{href:`#relate`,label:`How places relate`},{href:`#twins`,label:`Twins and loops`},{href:`#override`,label:`Moving a boundary`},{href:`#shown`,label:`What gets shown`},{href:`#detect`,label:`Finding the place`},{href:`#retire`,label:`Retiring the old map`}],W=.62,ne=3.3,re=.5,ie=2.35,ae=1.7,oe=90,G=`s-locality-map`;i(`locality-map`,`
.${G} { position:absolute; inset:0; background:var(--ground); color:var(--ink); }
.${G}-canvas { position:absolute; inset:0; width:100%; height:100%; display:block; cursor:crosshair; touch-action:pan-y; }
.${G}-head { position:absolute; left:3.4cqw; top:clamp(92px, 13vh, 132px); max-width:min(47cqw, 860px); pointer-events:none; }
.${G}-title { font-size:clamp(46px, min(8.6cqw, 16vh), 168px); line-height:.9; font-weight:900; letter-spacing:-.035em; text-wrap:balance; }
.${G}-line { margin-top:.9em; max-width:25em; text-wrap:balance; font-size:clamp(17px, 1.55cqw, 25px); line-height:1.36; font-weight:500; }
.${G}-line span { background:var(--ground); box-decoration-break:clone; -webkit-box-decoration-break:clone; padding:.08em .3em .02em 0; }
.${G}-names { position:absolute; inset:0; pointer-events:none; }
.${G}-flag { position:absolute; left:0; top:0; visibility:hidden; will-change:transform; }
.${G}-flag::before { content:''; position:absolute; left:0; bottom:0; width:2px; height:var(--pole); margin-left:-1px; background:var(--ink); transform-origin:50% 100%; transform:rotate(${(Math.atan2(m[0],-m[1])*57.2958).toFixed(1)}deg); }
.${G}-flag::after { content:''; position:absolute; left:-5px; bottom:-5px; width:6px; height:6px; border:2px solid var(--ink); border-radius:50%; background:var(--ground); }
.${G}-name { position:absolute; left:0; top:0; transform:translate(-50%, -50%); min-height:40px; padding:4px 13px 1px; border:2px solid var(--ink); border-radius:0; background:var(--ground); color:var(--ink); font-size:clamp(15px, 1.25cqw, 19px); font-weight:750; line-height:1.1; white-space:nowrap; pointer-events:auto; opacity:0; transition:opacity .25s, background-color .22s, color .22s, border-color .22s; }
.${G}-name::before { content:''; position:absolute; inset:-5px; }
.${G}-up .${G}-name { opacity:1; }
.${G}-flag::before, .${G}-flag::after { opacity:0; transition:opacity .2s; }
.${G}-up.${G}-flag::before, .${G}-up.${G}-flag::after { opacity:1; }
.${G}-name:hover, .${G}-near .${G}-name { background:color-mix(in srgb, var(--ink) 24%, var(--ground)); }
.${G}-name[aria-pressed=true] { background:var(--ink); color:var(--ground); border-color:var(--ground); }
.${G}-name:focus-visible { outline:3px solid var(--ink); outline-offset:4px; }
.${G}-tip { position:absolute; left:0; top:0; padding:5px 11px 3px; background:var(--ink); color:var(--ground); font-size:16px; line-height:1.25; font-weight:750; white-space:nowrap; opacity:0; transition:opacity .16s; }
.${G}-tip small { display:block; font-size:14px; font-weight:500; }
.${G}-foot { position:absolute; right:3.4cqw; bottom:clamp(20px, 4vh, 40px); display:flex; align-items:flex-end; gap:12px; pointer-events:none; }
.${G}-panel { width:max-content; min-width:300px; max-width:min(560px, 92cqw); padding:18px 22px 17px; background:var(--ground); border:2px solid var(--ink); pointer-events:auto; transition:background-color .3s, color .3s; }
.${G}-panel p { font-size:19px; line-height:1.25; font-weight:750; max-width:19em; text-wrap:balance; }
.${G}-panel small { display:block; margin-top:5px; font-size:16px; line-height:1.35; font-weight:450; }
.${G}-full .${G}-panel { background:var(--ink); color:var(--ground); }
.${G}-links { display:grid; grid-auto-flow:row; column-gap:28px; margin-top:7px; }
.${G}-links:empty { display:none; }
.${G}-many .${G}-links { grid-template-columns:auto auto; }
.${G}-links a { display:flex; align-items:center; gap:11px; min-height:40px; padding-top:3px; font-size:clamp(20px, 1.7cqw, 25px); line-height:1.1; font-weight:850; letter-spacing:-.015em; text-decoration:none; white-space:nowrap; animation:${G}-arrive .45s var(--ease) both; }
.${G}-links a::after { content:''; width:9px; height:9px; margin-top:-7px; border:solid currentColor; border-width:0 3px 3px 0; transform:rotate(45deg); transition:transform .25s var(--ease); }
.${G}-links a:hover { text-decoration:underline; text-decoration-thickness:3px; }
.${G}-links a:hover::after { transform:translateY(5px) rotate(45deg); }
.${G}-full :is(a):focus-visible { outline-color:var(--ground); }
@keyframes ${G}-arrive { from { opacity:0; transform:translateY(10px); } }
.${G}-new { flex:none; min-height:48px; padding:4px 20px 1px; border:2px solid var(--ink); border-radius:0; background:var(--ground); color:var(--ink); font-size:17px; font-weight:750; pointer-events:auto; transition:background-color .2s, color .2s; }
.${G}-new:hover { background:var(--ink); color:var(--ground); }
@container (max-width:700px) {
  .${G}-head { left:18px; right:18px; top:84px; max-width:none; }
  .${G}-title { font-size:clamp(42px, 13.4cqw, 64px); }
  .${G}-line { margin-top:.5em; font-size:16px; line-height:1.34; max-width:none; }
  .${G}-foot { left:14px; right:14px; bottom:14px; display:block; }
  .${G}-panel { width:auto; min-width:0; max-width:none; padding:12px 16px 11px; }
  .${G}-panel p { max-width:13em; padding-top:3px; font-size:17px; }
  .${G}-panel small { max-width:calc(100% - 104px); font-size:15px; margin-top:1px; }
  .${G}-links { margin-top:3px; }
  .${G}-links a { font-size:16px; gap:7px; min-height:44px; }
  .${G}-some .${G}-links { grid-template-columns:auto auto; column-gap:12px; }
  .${G}-new { position:absolute; right:9px; top:9px; z-index:1; min-height:44px; padding:3px 13px 0; font-size:15px; }
  .${G}-full .${G}-new { background:var(--ink); color:var(--ground); border-color:var(--ground); }
  .${G}-name { font-size:15px; min-height:36px; padding:3px 9px 0; }
}
@media (prefers-reduced-motion:reduce) { .${G}-links a { animation:none; } }
`);var K=e=>{let t=e.trim();return t.startsWith(`#`)?[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255):(t.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(e=>Number(e)/255)},se=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`,q=(e,t,n)=>e.right+n<t.left||t.right+n<e.left||e.bottom+n<t.top||t.bottom+n<e.top,J=()=>1+Math.floor(Math.random()*999999),ce=e=>{let n=t(`canvas`,`${G}-canvas`);n.setAttribute(`aria-hidden`,`true`);let r=t(`header`,`${G}-head`),i=t(`p`,`${G}-line`);i.append(t(`span`,``,`Every office search starts with a place. I build the system that knows where places begin and end.`)),r.append(t(`h1`,`${G}-title`,`Locality platform`),i);let a=t(`div`,`${G}-names`);a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,`Choose the chapters to read`);let o=U.map(({label:e})=>{let n=t(`div`,`${G}-flag`),r=t(`button`,`${G}-name`,e);return r.type=`button`,r.setAttribute(`aria-pressed`,`false`),n.append(r),a.append(n),{flag:n,button:r}}),s=t(`div`,`${G}-tip`),c=t(`span`),l=t(`small`);s.append(c,l),s.setAttribute(`aria-hidden`,`true`),a.append(s);let u=t(`div`,`${G}-foot`),d=t(`nav`,`${G}-panel`);d.setAttribute(`aria-label`,`Chapters you caught`);let f=t(`p`);f.setAttribute(`aria-live`,`polite`);let p=t(`small`),m=t(`div`,`${G}-links`);d.append(f,p,m);let h=t(`button`,`${G}-new`,`New map`);return h.type=`button`,u.append(h,d),e.append(n,r,a,u),{canvas:n,head:r,flags:o,tip:s,tipName:c,tipLine:l,foot:u,panel:d,say:f,more:p,links:m,fresh:h}},Y=(e,t,n)=>{let r=e.getBoundingClientRect(),i=t.getBoundingClientRect();return{left:i.left-r.left-n,right:i.right-r.left+n,top:i.top-r.top-n,bottom:i.bottom-r.top+n}},le=(e,t,n,{pole:i,pad:a,shore:o})=>{let{w:s,h:c,k:l}=e.view,u=e.districts.filter(({kind:t,site:n})=>t===`built`&&Math.abs(e.river.distance(...n))>1.12+o).flatMap(({id:e,site:t,polygon:n})=>[t,...s<700?n.map(e=>[r(t[0],e[0],.5),r(t[1],e[1],.5)]):[]].map(t=>({id:e,x:s/2+t[0]*l,y:c/2+t[1]*l}))),d=(e,t)=>{let n=e.x+m[0]*i,r=e.y+m[1]*i;return{left:n-t.w/2,right:n+t.w/2,top:r-t.h/2,bottom:r+t.h/2+8}},f=n[0].bottom+34,p=n[1].top-20,h=s<700?[.62,.28,.7,.3,.68,.34].map((e,t)=>[e,r(f,p,t/5)/c]):[[.66,.24],[.88,.4],[.6,.5],[.44,.68],[.17,.76],[.36,.9]];return t.reduce((e,t,r)=>{let i=u.reduce((i,o)=>{let l=d(o,t);if(l.left<12||l.right>s-12||l.top<80||l.bottom>c-12||e.some(e=>e.id===o.id)||!n.every(e=>q(l,e,0))||!e.every(e=>q(l,e.box,a)))return i;let u=Math.hypot((o.x/s-h[r][0])*(s/c),o.y/c-h[r][1]);return u<i.away?{...o,box:l,away:u}:i},{away:1/0});return i.away<1/0?[...e,i]:e},[])},X={heavy:!0,mount(i,{reduced:l,tier:u=2,go:f}){let h=t(`div`,G);i.append(h);let g=ce(h),_=ee(g.canvas),v=te(),y=o(i),b=i.clientWidth<700?34:44,x={city:null,seats:[],areas:[],w:0,h:0,k:50,age:0,gone:0,leaving:!1,time:0,seed:J(),caught:new Set,path:[],drawing:!1,touched:!1,demo:null,over:-1,pointer:{x:0,y:0,inside:!1},lamp:{x:0,y:0,power:0,vx:0,vy:0},cam:[0,0],ground:K(y.ground),ink:K(y.ink),groundGoal:K(y.ground),inkGoal:K(y.ink),pen:+!y.dark,penGoal:+!y.dark,ratio:Math.min([1.25,1.5,2][u],devicePixelRatio||1),slow:0},S=([e,t])=>[(e-x.w/2-x.cam[0])/x.k,(t-x.h/2-x.cam[1])/x.k],C=([e,t])=>[x.w/2+x.cam[0]+e*x.k,x.h/2+x.cam[1]+t*x.k],w=([e,t])=>x.city.districts.reduce((n,{id:r,site:i,kind:a})=>{let o=Math.hypot(i[0]-e,i[1]-t);return o<n.gap?{id:a===`bare`?-1:r,gap:o}:n},{id:-1,gap:1/0}).id,T=e=>x.seats.findIndex(t=>t.id===e),E=()=>{let e=U.filter((e,t)=>x.seats[t]&&x.caught.has(x.seats[t].id));h.classList.toggle(`${G}-full`,x.caught.size>0),h.classList.toggle(`${G}-some`,e.length>1),h.classList.toggle(`${G}-many`,e.length>3);let n=new Set([...g.links.children].map(e=>e.getAttribute(`href`)));[...g.links.children].filter(t=>!e.some(({href:e})=>e===t.getAttribute(`href`))).forEach(e=>e.remove()),e.filter(({href:e})=>!n.has(e)).forEach(({href:e,label:n},r)=>{let i=t(`a`,``,n);i.href=e,i.style.animationDelay=`${.12+r*.07}s`,i.addEventListener(`click`,t=>{t.preventDefault(),f(e,t)}),g.links.append(i)});let r=matchMedia(`(pointer: coarse)`).matches,i=[...x.caught].slice(0,3).map(e=>x.city.districts[e].name);g.say.textContent=e.length?`You caught ${e.length===1?`a chapter`:`${e.length} chapters`}. Read on:`:x.caught.size?`${se(i)}: quiet streets`:`The map is the menu`,g.more.textContent=e.length?``:x.caught.size?`No chapter lives here. Loop around a name.`:r?`Tap a name, or draw a loop sideways around it.`:`Draw a loop around what you want to read, or click a name.`,g.more.hidden=!g.more.textContent,g.flags.forEach(({button:e},t)=>e.setAttribute(`aria-pressed`,String(!!(x.seats[t]&&x.caught.has(x.seats[t].id)))))},D=e=>{let t=[...x.caught];t.length?(v.tighten(p(x.city,t).map(([e,t])=>[x.w/2+e*x.k,x.h/2+t*x.k]),3,e),l&&v.land()):v.state.wanted=0},O=(e,t)=>{x.caught=new Set(e),E(),D(t),l&&q()},k=e=>{let t=new Set(x.caught);t.delete(e)||t.add(e);let[n,r]=C(x.city.districts[e].site);O(t,[n,r])},A=e=>{let t=e.map(S);return x.city.districts.filter(({site:e,polygon:n,kind:i})=>{if(i===`bare`)return!1;let a=[e,e,...n.map(t=>[r(e[0],t[0],.62),r(e[1],t[1],.62)])];return a.filter(([e,n])=>d(t,e,n)).length>a.length*.5}).map(({id:e})=>e)},j=()=>{x.seats.forEach((t,n)=>{let{flag:r,button:i}=g.flags[n],a=x.areas[t.id]?.[2]||0,o=t.x+x.cam[0]+m[0]*W*x.k*a,s=t.y+x.cam[1]+m[1]*W*x.k*a,c=x.age>1.35+n*.09&&!x.leaving;r.classList.toggle(`${G}-up`,c),r.classList.toggle(`${G}-near`,x.over===t.id);let l=(1-e(1.35+n*.09,1.75+n*.09,x.age))*26;r.style.transform=`translate(${o.toFixed(1)}px, ${(s-l).toFixed(1)}px)`,i.style.translate=`${(m[0]*b).toFixed(1)}px ${(m[1]*b).toFixed(1)}px`});let t=x.city.districts[x.over],n=t&&T(t.id)<0&&!x.drawing&&!x.leaving&&x.age>1.6&&x.pointer.inside;if(g.tip.style.opacity=+!!n,!n)return;let r=x.areas[t.id][2],[i,a]=C(t.site);g.tipName.textContent=t.name,g.tipLine.textContent=`touches ${t.neighbours.length} others`,g.tip.style.transform=`translate(${i.toFixed(1)}px, ${(a+m[1]*W*x.k*r).toFixed(1)}px) translate(-50%, -50%)`},M=()=>{let{w:e,h:t}=x;x.caught=new Set,x.seats=[],E();let r=e<700;x.k=r?t<700?21:25:n(Math.min(e/26,t/14.6),40,82);let i=Y(h,g.head,0),a=g.head.firstChild.getBoundingClientRect(),o=document.createRange();o.selectNodeContents(g.head.firstChild);let l=Math.max(o.getBoundingClientRect().right-a.left,r?e:420),d=[{left:-80,right:i.left+l+x.k*.6,top:-80,bottom:i.bottom+x.k*.35}],f=[{left:0,right:i.left+l+10,top:0,bottom:i.bottom+12},{...Y(h,g.foot,10),top:t-(r?142:210)}],p=g.flags.map(({button:e})=>({w:e.offsetWidth,h:e.offsetHeight})),m={seats:[]};for(let n=0;n<oe&&m.seats.length<U.length;n+=1){let i=c({seed:x.seed+n*7919,w:e,h:t,k:x.k,keepOut:d}),a=le(i,p,f,{pole:b,pad:r?5:12,shore:n<50?.3:-.5});a.length>m.seats.length&&(m={city:i,seats:a})}x.city=m.city,x.seats=m.seats,x.areas=m.city.districts.map(()=>[0,0,0,0]),v.drop(),g.flags.forEach(({flag:e},t)=>{e.style.visibility=m.seats[t]?`visible`:`hidden`});let y=r?[[2.5,1,6],[-3,6,5]]:[[e/x.k*.24,-t/x.k*.12,7.2],[-e/x.k*.2,t/x.k*.33,4.6]];_&&_.load(s(x.city,{tier:u,heart:y,stops:[...x.seats].sort((e,t)=>e.x-t.x).map(({id:e})=>e)}),x.city.radius+4),x.lamp={...x.lamp,x:y[0][0],y:y[0][1]},E()},N=()=>{g.canvas.width=Math.round(x.w*x.ratio),g.canvas.height=Math.round(x.h*x.ratio)},P=()=>{_&&x.city&&_.render({w:x.w,h:x.h,cam:x.cam,ground:x.ground,ink:x.ink,lamp:[x.lamp.x,x.lamp.y,x.lamp.power],bend:[x.city.river.phase,x.city.river.lift,x.city.radius+3,0],uK:x.k,uTime:x.time,uAge:x.age,uGone:x.gone,uReach:ne*(x.w<700?1.35:1),uPen:x.pen,uHeat:x.drawing||x.demo?1:v.state.heat,areas:x.areas,rope:x.path.length>2?x.path:v.line().map(([e,t])=>[e+x.cam[0],t+x.cam[1]])})},F=e=>{let t=e.map(([e])=>e),n=e.map(([,e])=>e),r=Math.max(...t)-Math.min(...t)<26&&Math.max(...n)-Math.min(...n)<26;if(x.path=[],r){let t=w(S(e[0]));t<0?O([]):k(t);return}v.grab(e.map(([e,t])=>[e-x.cam[0],t-x.cam[1]])),v.state.heat=1;let i=A(e);i.length||(v.state.goal=[]),O(i)},I=()=>{let e=x.seats[0];if(!e||x.touched)return;let{polygon:t}=x.city.districts[e.id],n=Math.max(...t.map(([t,n])=>Math.hypot(t-x.city.districts[e.id].site[0],n-x.city.districts[e.id].site[1])));x.demo={x:e.x,y:e.y,reach:n*x.k*.98,t:0}},L=t=>{let{demo:n}=x;n.t+=t/ae;let r=-2.1+e(0,1,n.t)*6.4,i=1+.09*Math.sin(r*3+1),a=[n.x+Math.cos(r)*n.reach*1.16*i,n.y+Math.sin(r)*n.reach*i];return x.path=[...x.path,a],n.t<1||(x.demo=null,F(x.path)),a},R=(e,t)=>{let{lamp:n,pointer:i,time:a}=x,o=x.seats[0],s=t?S(t):i.inside?S([i.x,i.y]):o?[(o.x-x.w/2)/x.k+Math.sin(a*.42)*2.6,(o.y-x.h/2)/x.k+1+Math.sin(a*.61+1)*1.7]:[0,0],c=i.inside?130:26,l=i.inside?21:9;n.vx+=((s[0]-n.x)*c-n.vx*l)*e,n.vy+=((s[1]-n.y)*c-n.vy*l)*e,n.x+=n.vx*e,n.y+=n.vy*e,n.power+=(+(x.age>.9&&!x.leaving)-n.power)*(1-Math.exp(-e*3.5)),x.over=x.age>1.4?w(i.inside?S([i.x,i.y]):[n.x,n.y]):-1;let u=i.inside?(i.x/x.w-.5)*-16:0,d=i.inside?(i.y/x.h-.5)*-11:0;x.cam=x.drawing?x.cam:[r(x.cam[0],u,1-Math.exp(-e*3)),r(x.cam[1],d,1-Math.exp(-e*3))]},z=e=>{let t=x.path.length>8?new Set(A(x.path)):null,n=x.city.districts[x.over];x.areas=x.areas.map(([i,a,o,s],c)=>{let l=c===x.over||t?.has(c)?1:0,u=n?.neighbours.includes(c)&&x.city.districts[c].kind!==`bare`?1:0,d=s+((+!!x.caught.has(c)-o)*170-s*15)*e;return[r(i,l,1-Math.exp(-e*11)),r(a,u,1-Math.exp(-e*9)),o+d*e,d]})},B=e=>{let t=1-Math.exp(-e*8);x.ground=x.ground.map((e,n)=>r(e,x.groundGoal[n],t)),x.ink=x.ink.map((e,n)=>r(e,x.inkGoal[n],t)),x.pen=r(x.pen,x.penGoal,t)},V=e=>{x.age<2||x.ratio<=1||(x.slow=r(x.slow,+(e>.0215),.04),x.slow<.7||(x.ratio=Math.max(1,x.ratio*.8),x.slow=0,N()))};function H(){x.leaving=!1,x.gone=0,x.age=l?9:0,x.path=[],M()}function q(){x.age=9,x.lamp.power=1,x.areas=x.areas.map((e,t)=>[0,0,+!!x.caught.has(t),0]),x.ground=x.groundGoal,x.ink=x.inkGoal,x.pen=x.penGoal,j(),P()}let X=a(e=>{if(!x.city)return;x.time+=e,x.age+=e,x.leaving&&(x.gone+=e/re,x.gone>=1&&H()),!x.touched&&!x.demo&&x.age>ie&&!x.caught.size&&I();let t=x.demo?L(e):null;R(e,t),z(e),B(e),x.path.length||v.step(e),j(),P(),V(e)}),Z=e=>{let t=g.canvas.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};g.canvas.addEventListener(`pointerdown`,e=>{x.city&&!x.leaving&&(x.touched=!0,x.demo=null,x.drawing=!0,x.path=[Z(e)],[x.pointer.x,x.pointer.y]=x.path[0],x.pointer.inside=!0,g.canvas.setPointerCapture(e.pointerId))}),g.canvas.addEventListener(`pointermove`,e=>{let t=Z(e);if([x.pointer.x,x.pointer.y]=t,x.pointer.inside=e.pointerType===`mouse`||x.drawing,!x.drawing)return;let n=x.path[x.path.length-1];Math.hypot(t[0]-n[0],t[1]-n[1])>4&&x.path.length<400&&(x.path=[...x.path,t]),l&&P()}),g.canvas.addEventListener(`pointerup`,e=>{x.drawing&&(x.drawing=!1,e.pointerType!==`mouse`&&(x.pointer.inside=!1),F(x.path))}),g.canvas.addEventListener(`pointercancel`,()=>{x.drawing=!1,x.path=[],x.pointer.inside=!1}),g.canvas.addEventListener(`pointerleave`,()=>{x.drawing||(x.pointer.inside=!1)});let Q=()=>{x.touched=!0,x.demo=null,x.drawing||(x.path=[])};g.flags.forEach(({button:e},t)=>{e.addEventListener(`click`,()=>{Q(),k(x.seats[t].id)});let n=()=>{[x.pointer.x,x.pointer.y]=[x.seats[t].x,x.seats[t].y],x.pointer.inside=!0};e.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&n()}),e.addEventListener(`focus`,()=>{e.matches(`:focus-visible`)&&n()}),e.addEventListener(`blur`,()=>{x.pointer.inside=!1})}),g.fresh.addEventListener(`click`,()=>{Q(),x.seed=J(),l?(H(),q()):(O([]),x.leaving=!0)});let $=()=>{let e=i.clientWidth,t=i.clientHeight;if(!e||!t)return;let n=x.city&&e===x.w&&Math.abs(t-x.h)<130;n&&t===x.h||(x.w=e,x.h=t,N(),n?D():(H(),l&&O(x.seats.slice(0,1).map(({id:e})=>e))),l&&q())},ue=new ResizeObserver($);return(document.fonts?.ready||Promise.resolve()).then(()=>{x.dead||(ue.observe(i),$())}),{play:()=>{l||X.play()},pause:()=>X.pause(),setTheme:()=>{let e=o(i);x.groundGoal=K(e.ground),x.inkGoal=K(e.ink),x.penGoal=+!e.dark,l&&q()},destroy:()=>{x.dead=!0,X.pause(),ue.disconnect(),_?.release(),h.remove()}}}};export{X as default};