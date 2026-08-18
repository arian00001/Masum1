import { useEffect, useRef } from "react";
import * as THREE from "three";

// Fullscreen animated shader background (flowing fbm gradient) that sits
// behind page content. Premium, GPU-driven, theme-aware (lerps to a dark
// palette when <html> has .dark) and pauses when the tab is hidden.

const VERT = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform float uDark;
uniform vec3 uLA; uniform vec3 uLB; uniform vec3 uLC;
uniform vec3 uDA; uniform vec3 uDB; uniform vec3 uDC;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash(i),b=hash(i+vec2(1.0,0.0)),c=hash(i+vec2(0.0,1.0)),d=hash(i+vec2(1.0,1.0));
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.0; a*=0.5; } return v; }
void main(){
  vec2 uv=vUv; uv.x*=uRes.x/max(uRes.y,1.0);
  float t=uTime*0.06;
  vec2 q=vec2(fbm(uv+t),fbm(uv-vec2(t,0.0)));
  float n=fbm(uv+q*0.8+t*0.4);
  vec3 light=mix(uLA,uLB,smoothstep(0.0,1.0,n));
  light=mix(light,uLC,smoothstep(0.55,1.0,n)*0.35);
  vec3 dark=mix(uDA,uDB,smoothstep(0.0,1.0,n));
  dark=mix(dark,uDC,smoothstep(0.6,1.0,n)*0.5);
  vec3 col=mix(light,dark,uDark);
  float g=hash(uv*uRes*0.5+t)*0.025; col+=g;
  gl_FragColor=vec4(col,1.0);
}
`;

const LIGHT = { A: [0.918, 0.918, 0.918], B: [0.8, 0.85, 0.74], C: [0.847, 1.0, 0.31] };
const DARKC = { A: [0.039, 0.039, 0.039], B: [0.075, 0.09, 0.055], C: [0.847, 1.0, 0.31] };

export default function WebGLBackground({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
    } catch {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    const geom = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uDark: { value: 0 },
        uLA: { value: new THREE.Vector3(...LIGHT.A) },
        uLB: { value: new THREE.Vector3(...LIGHT.B) },
        uLC: { value: new THREE.Vector3(...LIGHT.C) },
        uDA: { value: new THREE.Vector3(...DARKC.A) },
        uDB: { value: new THREE.Vector3(...DARKC.B) },
        uDC: { value: new THREE.Vector3(...DARKC.C) },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
    });
    scene.add(new THREE.Mesh(geom, mat));

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      mat.uniforms.uRes.value.set(w * dpr, h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const start = performance.now();
    let raf;
    let visible = true;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const target = document.documentElement.classList.contains("dark") ? 1 : 0;
      mat.uniforms.uDark.value += (target - mat.uniforms.uDark.value) * 0.05;
      mat.uniforms.uTime.value = (performance.now() - start) / 1000;
      renderer.render(scene, camera);
    };
    loop();
    const onVis = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      geom.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}