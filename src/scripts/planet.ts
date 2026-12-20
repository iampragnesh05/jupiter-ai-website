/**
 * Jupiter planet for the intro (WebGL, no libraries).
 * Reused from MD file/preloader-reference.html: the fragment shader, the planet positions and
 * the slow-device quality drop. Changes: the fly-in ends on flat --accent, the rim light is a
 * warm paper tone (orange is kept for the red spot only), no pointer parallax, and drawing is
 * driven by the caller (gsap.ticker), so there is no second animation loop.
 */

/** Below this width / height ratio the layout is "narrow": text on top, planet rising from the bottom. */
export const NARROW_RATIO = 1.36;

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';

const FRAG = `
precision highp float;
uniform vec2 cen;uniform float R,roll,rot,t,zoom,px;uniform vec3 sun;uniform vec4 moon[4];
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
void st(inout vec3 c,float l,float at,float w,vec3 k){c=mix(c,k,smoothstep(at-w,at+w,l));}
vec3 bands(float l){
 vec3 c=vec3(.40,.37,.38);
 st(c,l,-.92,.10,vec3(.60,.50,.42));
 st(c,l,-.72,.04,vec3(.84,.74,.60));
 st(c,l,-.60,.03,vec3(.62,.40,.27));
 st(c,l,-.52,.03,vec3(.93,.84,.70));
 st(c,l,-.31,.02,vec3(.55,.25,.14));
 st(c,l,-.22,.03,vec3(.74,.42,.25));
 st(c,l,-.13,.02,vec3(.96,.88,.75));
 st(c,l,.02,.05,vec3(.95,.80,.60));
 st(c,l,.11,.02,vec3(.60,.27,.14));
 st(c,l,.25,.025,vec3(.86,.70,.53));
 st(c,l,.36,.02,vec3(.94,.86,.74));
 st(c,l,.47,.02,vec3(.68,.47,.34));
 st(c,l,.56,.04,vec3(.82,.72,.60));
 st(c,l,.80,.10,vec3(.50,.46,.45));
 return c;}
vec3 surf(vec3 n){
 float lat=asin(clamp(n.y,-1.,1.)),lon=atan(n.x,n.z)+rot;
 lon=mod(lon+3.14159,6.28318)-3.14159;
 vec2 d=vec2(lon/.27,(lat+.385)/.135);float r=length(d);
 float near=exp(-r*r*.42);
 float l=lat+sign(lat+.385)*near*.035;
 float sh=lon+t*.012*sin(lat*16.);
 vec3 q=vec3(cos(sh)*3.2,lat*15.,sin(sh)*3.2);
 float w=fbm(q+vec3(0,t*.02,0));
 float w2=fbm(vec3(q.x*2.2+w*3.2,q.y*1.5+w*2.4,q.z*2.2));
 float curl=.018+.05*smoothstep(.05,.2,abs(lat))*(1.-smoothstep(.3,.7,abs(lat)));
 vec3 c=bands(l+(w-.48)*curl*1.5+(w2-.48)*curl);
 c*=.72+.58*w2;
 float fine=fbm(vec3(q.x*1.4,q.y*5.+w2*5.,q.z*1.4));
 c*=.82+.36*fine;
 float wake=smoothstep(.25,.9,lon)*smoothstep(1.9,.9,lon)*exp(-pow((lat+.29)/.07,2.));
 c=mix(c,vec3(.95,.85,.72)*(.6+.7*w2),wake*.55*smoothstep(.42,.6,w2));
 float a=1.9*(1.-min(r,1.6))-t*.2+(w2-.5)*1.1;vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
 float s=fbm(vec3(e*2.2,3.)+r*1.5);
 vec3 red=mix(vec3(.80,.36,.23),vec3(.66,.20,.11),smoothstep(.9,.1,r))*(.72+.56*s);
 red=mix(red,vec3(.78,.24,.133),zoom);
 c=mix(c,vec3(.95,.84,.70)*(.75+.4*s),smoothstep(1.55,1.2,r+s*.2)*.85);
 c=mix(c,red,smoothstep(1.08,.93,r+(s-.5)*.12));
 return c;}
void main(){
 vec2 f=gl_FragCoord.xy;vec2 p=(f-cen)/R;
 vec3 col=vec3(.0004,.0003,.0003);
 vec2 g=f/(px*3.);vec2 ci=floor(g);float s=h2(ci);
 if(s>.9972){float b=fract(s*7919.);col+=vec3(1.,.95,.9)*b*b*(.6+.4*sin(t*(.5+b)+s*900.))*smoothstep(.5,.1,length(fract(g)-.5))*.9;}
 float cr=cos(roll),sr=sin(roll);vec2 u=vec2(cr*p.x+sr*p.y,-sr*p.x+cr*p.y);
 u.y/=.936;float r2=dot(u,u),r=sqrt(r2);
 vec3 S=normalize(vec3(cr*sun.x+sr*sun.y,-sr*sun.x+cr*sun.y,sun.z));
 float aa=1.5/R;
 vec2 ru=u/max(r,.001);float lit=smoothstep(-.75,.75,dot(vec3(ru,0.),S));
 float back=smoothstep(.2,-1.,S.z);
 if(r>1.-aa)col+=vec3(1.,.9,.78)*lit*(exp(-(r-1.)*26.)*(.35+.5*back)+exp(-(r-1.)*6.)*(.012+.05*back))*(1.-zoom);
 if(r<1.+aa){
  float z=sqrt(max(1.-r2,0.));vec3 n=vec3(u,z);
  vec3 c=surf(n);c=pow(c,vec3(2.1))*.80;
  float nl=dot(n,S),day=smoothstep(-.14,1.,nl);day*=day;
  float sh=1.;
  for(int i=0;i<4;i++){vec3 m=moon[i].xyz-n;float k=dot(m,S);if(k>0.){float q=length(m-S*k);sh*=1.-.92*smoothstep(moon[i].w*1.15,moon[i].w*.7,q);}}
  vec3 v=c*(day*sh*1.3*pow(max(z,.02),.28)+.0012);
  v+=vec3(1.,.88,.74)*pow(1.-z,4.)*smoothstep(-.35,.5,nl)*(.12+.55*back);
  v=mix(v,c*1.1,zoom);
  col=mix(col,v,smoothstep(1.+aa,1.-aa,r));
 }
 for(int i=0;i<4;i++){vec4 m=moon[i];vec2 q=(u-m.xy)/max(m.w,.0001);float k=length(q);
  if(k<1.1&&m.w>.001&&(m.z>0.||r>1.)){vec3 n=vec3(q,sqrt(max(1.-k*k,0.)));
   vec3 b=i==0?vec3(.93,.78,.38):i==1?vec3(.90,.86,.78):i==2?vec3(.66,.59,.51):vec3(.45,.39,.34);
   b*=.7+.5*fbm(n*4.+float(i)*9.);
   col=mix(col,b*b*(smoothstep(-.05,.8,dot(n,S))*1.3+.012),smoothstep(1.,1.-2.5/(R*m.w),k)*(1.-zoom));}}
 /* ends on flat --accent (#fc4109) */
 col=mix(pow(max(col,0.),vec3(1./2.1)),vec3(.98824,.25490,.03529),smoothstep(.55,1.,zoom));
 gl_FragColor=vec4(col+(h2(f)-.5)/200.*(1.-zoom),1.);}
`;

export interface PlanetState {
  /** Light, 0 (thin ring) to 1 (fully lit, red spot facing us). One quarter per word. */
  p: number;
  /** Fly-in, 0 to 1. At 1 the screen is flat --accent. */
  exit: number;
  /** Seconds, for cloud drift and star twinkle. */
  t: number;
  /** Gentle sway once fully lit. */
  sway: boolean;
}

export interface Planet {
  readonly narrow: boolean;
  resize(): void;
  /** Draw one frame. dt (seconds) feeds the slow-device quality drop. */
  frame(dt: number, s: PlanetState): void;
  destroy(): void;
}

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(2 - 2 * x, 3) / 2);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const cl = (x: number) => Math.max(0, Math.min(1, x));

export function createPlanet(canvas: HTMLCanvasElement): Planet | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    gl = null;
  }
  if (!gl) return null;

  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(sh));
      return null;
    }
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  const U: Record<string, WebGLUniformLocation | null> = {};
  for (const n of ['cen', 'R', 'roll', 'rot', 't', 'zoom', 'px', 'sun', 'moon']) {
    U[n] = gl.getUniformLocation(program, n);
  }

  let q = 1; // render scale; drops on slow devices
  let slow = 0;
  let W = 1;
  let H = 1;
  let narrow = false;

  const resize = () => {
    W = innerWidth;
    H = innerHeight;
    narrow = W / H < NARROW_RATIO;
    const d = Math.min(devicePixelRatio || 1, 1.5) * q;
    canvas.width = Math.round(W * d);
    canvas.height = Math.round(H * d);
  };
  resize();

  const draw = (s: PlanetState) => {
    if (!gl) return;
    const k = canvas.width / W;
    const x = ease(cl(s.exit));
    const lit = ease(cl(s.p));
    /* planet positions (from the reference) */
    let R = narrow ? Math.min(H * 0.5, W * 0.8) : Math.min(H * 0.57, W * 0.36);
    let cx = narrow ? W * 0.5 : W * 0.8;
    let cy = narrow ? H * 0.53 + R : H * 0.52;
    const roll = narrow ? Math.PI + 0.22 : -0.2;
    const rot =
      mix(2.5, 0.22, 1 - Math.pow(1 - cl(s.p), 1.8)) +
      Math.sin(s.t * 0.12) * 0.05 * (s.sway ? 1 : 0) * (1 - x);
    /* where the Great Red Spot sits, in planet radii; the camera flies into it */
    const a = -rot;
    const la = -0.385;
    const spx = Math.cos(la) * Math.sin(a);
    const spy = Math.sin(la) * 0.936;
    const c = Math.cos(roll);
    const sn = Math.sin(roll);
    const gx = c * spx - sn * spy;
    const gy = sn * spx + c * spy;
    if (x > 0) {
      const bx = cx + gx * R;
      const by = cy - gy * R;
      const R2 = R * Math.pow(26, x);
      const m = ease(cl(s.exit * 1.5));
      cx = mix(bx, W / 2, m) - gx * R2;
      cy = mix(by, H / 2, m) + gy * R2;
      R = R2;
    }
    const ang = mix(-2.72, narrow ? -0.62 : -0.72, lit);
    const sun = narrow
      ? [Math.sin(ang) * 0.45, -Math.sin(ang) * 0.9, Math.cos(ang)]
      : [Math.sin(ang), 0.34, Math.cos(ang)];
    /* four moons, one per finished word */
    const moons = (
      [
        [1.16, 0.034, 0.5, 0.1],
        [1.24, 0.03, 0.36, 1.9],
        [1.34, 0.048, 0.26, 3.6],
        [1.46, 0.044, 0.19, 5.2],
      ] as const
    ).flatMap(([o, r, v, f], i) => {
      const g = f + s.t * v;
      const on = ease(cl((s.p - i * 0.25) * 7));
      return [Math.sin(g) * o, Math.cos(g) * o * -0.16 + (i - 1.5) * 0.06, Math.cos(g) * o, r * on];
    });
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.cen, cx * k, (H - cy) * k);
    gl.uniform1f(U.R, R * k);
    gl.uniform1f(U.roll, roll);
    gl.uniform1f(U.rot, rot);
    gl.uniform1f(U.t, s.t);
    /* flat --accent from 95% of the fly-in, so the screen is solid by 1.4s whatever the frame timing */
    gl.uniform1f(U.zoom, cl((s.exit - 0.25) / 0.7));
    gl.uniform1f(U.px, k);
    gl.uniform3f(U.sun, sun[0], sun[1], sun[2]);
    gl.uniform4fv(U.moon, moons);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    get narrow() {
      return narrow;
    },
    resize,
    frame(dt, s) {
      /* slow device: draw fewer pixels (from the reference) */
      slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 12 && q > 0.4) {
        q *= 0.75;
        slow = 0;
        resize();
      }
      draw(s);
    },
    destroy() {
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      gl = null;
      canvas.width = 1;
      canvas.height = 1;
    },
  };
}
