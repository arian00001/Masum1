import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion, animate } from 'framer-motion';
import { Home, ArrowLeft, AlertTriangle, Search } from 'lucide-react';

/* ============================ WebGL Evil Two Eyes ============================ */
const VERTEX_SHADER = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform float uTime;
uniform vec3 uResolution;
uniform sampler2D uNoiseTexture;
uniform float uPupilSize;
uniform float uIrisWidth;
uniform float uGlowIntensity;
uniform float uIntensity;
uniform float uScale;
uniform float uEyeSpacing;
uniform float uNoiseScale;
uniform vec2 uMouse;
uniform float uPupilFollow;
uniform float uFlameSpeed;
uniform vec3 uEyeColor;
uniform vec3 uBgColor;
uniform float uZoom;

vec3 renderSingleEye(vec2 uv, float ft) {
  float polarRadius = length(uv) * 2.0;
  float polarAngle = (2.0 * atan(uv.x, uv.y)) / 6.28 * 0.3;
  vec2 polarUv = vec2(polarRadius, polarAngle);

  vec4 noiseA = texture2D(uNoiseTexture, polarUv * vec2(0.2, 7.0) * uNoiseScale + vec2(-ft * 0.1, 0.0));
  vec4 noiseB = texture2D(uNoiseTexture, polarUv * vec2(0.3, 4.0) * uNoiseScale + vec2(-ft * 0.2, 0.0));
  vec4 noiseC = texture2D(uNoiseTexture, polarUv * vec2(0.1, 5.0) * uNoiseScale + vec2(-ft * 0.1, 0.0));

  float distanceMask = 1.0 - length(uv);

  float innerRing = clamp(-1.0 * ((distanceMask - 0.7) / max(uIrisWidth, 0.001)), 0.0, 1.0);
  innerRing = (innerRing * distanceMask - 0.2) / 0.28;
  innerRing += noiseA.r - 0.5;
  innerRing *= 1.3;
  innerRing = clamp(innerRing, 0.0, 1.0);

  float outerRing = clamp(-1.0 * ((distanceMask - 0.5) / 0.2), 0.0, 1.0);
  outerRing = (outerRing * distanceMask - 0.1) / 0.38;
  outerRing += noiseC.r - 0.5;
  outerRing *= 1.3;
  outerRing = clamp(outerRing, 0.0, 1.0);

  innerRing += outerRing;

  float innerEye = distanceMask - 0.1 * 2.0;
  innerEye *= noiseB.r * 2.0;

  vec2 pupilOffset = uMouse * uPupilFollow * 0.12;
  vec2 pupilUv = uv - pupilOffset;
  float pupil = 1.0 - length(pupilUv * vec2(9.0, 2.3));
  pupil *= uPupilSize;
  pupil = clamp(pupil, 0.0, 1.0);
  pupil /= 0.35;

  float outerEyeGlow = 1.0 - length(uv * vec2(0.5, 1.5));
  outerEyeGlow = clamp(outerEyeGlow + 0.5, 0.0, 1.0);
  outerEyeGlow += noiseC.r - 0.5;
  float outerBgGlow = outerEyeGlow;
  outerEyeGlow = pow(outerEyeGlow, 2.0);
  outerEyeGlow += distanceMask;
  outerEyeGlow *= uGlowIntensity;
  outerEyeGlow = clamp(outerEyeGlow, 0.0, 1.0);
  outerEyeGlow *= pow(1.0 - distanceMask, 2.0) * 2.5;

  outerBgGlow += distanceMask;
  outerBgGlow = pow(outerBgGlow, 0.5);
  outerBgGlow *= 0.15;

  return uEyeColor * uIntensity * clamp(max(innerRing + innerEye, outerEyeGlow + outerBgGlow) - pupil, 0.0, 3.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uResolution.xy) / uResolution.y;
  float aspect = uResolution.x / uResolution.y;
  float dynamicScale = uScale;
  float dynamicSpacing = uEyeSpacing;
  if (aspect < 1.0) {
    dynamicScale *= aspect * 0.85;
    dynamicSpacing = 0.95;
  }
  uv /= dynamicScale;

  // Zoom into the right eye as uZoom grows (uZoom = 1 at rest)
  vec2 zoomCenter = vec2(dynamicSpacing, 0.0);
  uv = zoomCenter + (uv - zoomCenter) / uZoom;

  float ft = uTime * uFlameSpeed;
  vec2 leftEyeUv = uv - vec2(-dynamicSpacing, 0.0);
  vec2 rightEyeUv = uv - vec2(dynamicSpacing, 0.0);
  vec3 leftEyeColor = renderSingleEye(leftEyeUv, ft);
  vec3 rightEyeColor = renderSingleEye(rightEyeUv, ft);
  vec3 finalColor = leftEyeColor + rightEyeColor + uBgColor;
  gl_FragColor = vec4(finalColor, 1.0);
}
`;

const CONFIG = {
  eyeColor: '#FF6F37',
  intensity: 1.5,
  pupilSize: 0.55,
  irisWidth: 0.22,
  glowIntensity: 0.25,
  scale: 0.45,
  eyeSpacing: 1.25,
  noiseScale: 1.0,
  pupilFollow: 0.8,
  flameSpeed: 1.0,
  backgroundColor: '#120F17',
};

function hexToVec3(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return [isNaN(r) ? 0 : r, isNaN(g) ? 0 : g, isNaN(b) ? 0 : b];
}

function generateNoiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  function hash(x, y, s) {
    let n = x * 374761393 + y * 668265263 + s * 1274126177;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function noise(px, py, freq, seed) {
    const fx = (px / size) * freq;
    const fy = (py / size) * freq;
    const ix = Math.floor(fx);
    const iy = Math.floor(fy);
    const tx = fx - ix;
    const ty = fy - iy;
    const w = freq | 0;
    const v00 = hash(((ix % w) + w) % w, ((iy % w) + w) % w, seed);
    const v10 = hash((((ix + 1) % w) + w) % w, ((iy % w) + w) % w, seed);
    const v01 = hash(((ix % w) + w) % w, (((iy + 1) % w) + w) % w, seed);
    const v11 = hash((((ix + 1) % w) + w) % w, (((iy + 1) % w) + w) % w, seed);
    return v00 * (1 - tx) * (1 - ty) + v10 * tx * (1 - ty) + v01 * (1 - tx) * ty + v11 * tx * ty;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let v = 0;
      let amp = 0.4;
      let totalAmp = 0;
      for (let o = 0; o < 8; o++) {
        const f = 32 * (1 << o);
        v += amp * noise(x, y, f, o * 31);
        totalAmp += amp;
        amp *= 0.65;
      }
      v /= totalAmp;
      v = (v - 0.5) * 2.2 + 0.5;
      v = Math.max(0, Math.min(1, v));
      const val = Math.round(v * 255);
      const i = (y * size + x) * 4;
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
      data[i + 3] = 255;
    }
  }
  return data;
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vsSource, fsSource) {
  const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function useEvilEyes(zoomRef) {
  const containerRef = useRef(null);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
    if (!program) return;

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const positionLoc = gl.getAttribLocation(program, 'position');

    const noiseData = generateNoiseTexture(256);
    const noiseTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, noiseTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseData);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);

    const U = (name) => gl.getUniformLocation(program, name);
    const uniforms = {
      uTime: U('uTime'), uResolution: U('uResolution'), uNoiseTexture: U('uNoiseTexture'),
      uPupilSize: U('uPupilSize'), uIrisWidth: U('uIrisWidth'), uGlowIntensity: U('uGlowIntensity'),
      uIntensity: U('uIntensity'), uScale: U('uScale'), uEyeSpacing: U('uEyeSpacing'),
      uNoiseScale: U('uNoiseScale'), uMouse: U('uMouse'), uPupilFollow: U('uPupilFollow'),
      uFlameSpeed: U('uFlameSpeed'), uEyeColor: U('uEyeColor'), uBgColor: U('uBgColor'),
      uZoom: U('uZoom'),
    };

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const updateMouse = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouse.tx = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.ty = -(((clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onMove = (e) => updateMouse(e.clientX, e.clientY);
    const onTouch = (e) => { if (e.touches?.[0]) updateMouse(e.touches[0].clientX, e.touches[0].clientY); };
    const onLeave = () => { mouse.tx = 0; mouse.ty = 0; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch);
    container.addEventListener('mouseleave', onLeave);

    const resize = () => {
      const width = container.offsetWidth || window.innerWidth;
      const height = container.offsetHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize);
    resize();

    let raf;
    const eyeRgb = hexToVec3(CONFIG.eyeColor);
    const bgRgb = hexToVec3(CONFIG.backgroundColor);
    const render = (time) => {
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.enableVertexAttribArray(positionLoc);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(uniforms.uTime, time * 0.001);
      gl.uniform3f(uniforms.uResolution, canvas.width, canvas.height, canvas.width / canvas.height);
      gl.uniform2f(uniforms.uMouse, mouse.x, mouse.y);
      gl.uniform1f(uniforms.uPupilSize, CONFIG.pupilSize);
      gl.uniform1f(uniforms.uIrisWidth, CONFIG.irisWidth);
      gl.uniform1f(uniforms.uGlowIntensity, CONFIG.glowIntensity);
      gl.uniform1f(uniforms.uIntensity, CONFIG.intensity);
      gl.uniform1f(uniforms.uScale, CONFIG.scale);
      gl.uniform1f(uniforms.uEyeSpacing, CONFIG.eyeSpacing);
      gl.uniform1f(uniforms.uNoiseScale, CONFIG.noiseScale);
      gl.uniform1f(uniforms.uPupilFollow, CONFIG.pupilFollow);
      gl.uniform1f(uniforms.uFlameSpeed, CONFIG.flameSpeed);
      gl.uniform3f(uniforms.uEyeColor, eyeRgb[0], eyeRgb[1], eyeRgb[2]);
      gl.uniform3f(uniforms.uBgColor, bgRgb[0], bgRgb[1], bgRgb[2]);
      gl.uniform1f(uniforms.uZoom, zoomRef.current);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, noiseTexture);
      gl.uniform1i(uniforms.uNoiseTexture, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      container.removeEventListener('mouseleave', onLeave);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, [zoomRef]);
  return containerRef;
}

/* ================================ Page ================================ */
export default function PageNotFound({}) {
  const location = useLocation();
  const navigate = useNavigate();
  const pageName = location.pathname.substring(1);
  const zoomRef = useRef(1);
  const [zooming, setZooming] = useState(false);
  const eyesRef = useEvilEyes(zoomRef);

  const { data: authData, isFetched } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        return { user, isAuthenticated: true };
      } catch (error) {
        return { user: null, isAuthenticated: false };
      }
    },
  });

  const handleHome = () => {
    if (zooming) return;
    setZooming(true);
    animate(1, 7, {
      duration: 0.9,
      ease: [0.4, 0, 1, 1],
      onUpdate: (v) => { zoomRef.current = v; },
      onComplete: () => navigate('/home'),
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden noise-bg"
      style={{ backgroundColor: '#120F17' }}>
      {/* WebGL Evil Two Eyes background */}
      <div ref={eyesRef} className="absolute inset-0 z-0" style={{ width: '100vw', height: '100vh' }} />

      {/* Vignette so foreground text stays legible */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(18,15,23,0.35) 0%, rgba(18,15,23,0.78) 70%, rgba(18,15,23,0.92) 100%)' }}
      />

      {/* Grid overlay (subtle cyber) */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-30"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,111,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,111,55,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative z-10 max-w-lg w-full text-center"
        style={{
          opacity: zooming ? 0 : 1,
          transform: zooming ? 'scale(1.25)' : 'scale(1)',
          transition: 'opacity 0.7s ease-in, transform 0.9s ease-in',
          pointerEvents: zooming ? 'none' : 'auto',
        }}
      >
        {/* Glitch 404 */}
        <div className="relative inline-block mb-2">
          <h1 className="text-[7rem] sm:text-[10rem] font-mono-cyber font-black leading-none tracking-tighter text-[#FF6F37]"
              style={{ textShadow: '0 0 30px rgba(255,111,55,0.6)' }}>
            404
          </h1>
          <motion.h1
            aria-hidden
            className="absolute inset-0 text-[7rem] sm:text-[10rem] font-mono-cyber font-black leading-none tracking-tighter text-[#FF6F37]/30"
            animate={{ x: [0, -3, 3, 0], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            404
          </motion.h1>
        </div>

        {/* Divider line */}
        <motion.div
          className="h-px w-24 mx-auto mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, #FF6F37, transparent)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-[#FF6F37]/30 bg-[#FF6F37]/5 backdrop-blur-sm"
        >
          <AlertTriangle size={14} className="text-[#FF6F37]" />
          <span className="text-xs font-mono-cyber tracking-widest text-[#E8E8E8]">
            SIGNAL_LOST / ROUTE_UNDEFINED
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-3xl sm:text-4xl font-mono-cyber font-bold tracking-tight text-white mb-4"
        >
          They see you wander
          <br />
          <span className="text-[#FF6F37]">into the void</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-[#E8E8E8] leading-relaxed mb-2"
        >
          The eyes are watching — but the route you're chasing doesn't exist in this universe.
        </motion.p>
        {pageName && (
          <p className="text-[#E8E8E8]/60 text-sm font-mono-cyber mb-8">
            <span className="text-[#E8E8E8]/40">path: </span>
            <span className="text-[#FF6F37]/80">/{pageName}</span>
          </p>
        )}

        {/* Admin note */}
        {isFetched && authData.isAuthenticated && authData.user?.role === 'admin' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 mb-8 p-4 rounded-xl border border-[#FF6F37]/20 bg-black/40 backdrop-blur-sm text-left"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#FF6F37]/10 flex items-center justify-center">
                <Search size={15} className="text-[#FF6F37]" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-mono-cyber font-semibold text-[#FF6F37]">
                  DEV_NOTE
                </p>
                <p className="text-sm text-[#E8E8E8] leading-relaxed">
                  This page hasn't been built yet. Ask in chat to generate it.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-2"
        >
          <button
            onClick={handleHome}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FF6F37] text-[#120F17] font-mono-cyber font-semibold text-sm tracking-wide hover:scale-[1.02] transition-transform"
            style={{ boxShadow: '0 0 24px rgba(255,111,55,0.5)' }}
          >
            <Home size={16} />
            RETURN HOME
          </button>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#FF6F37]/40 bg-black/40 backdrop-blur-sm text-[#E8E8E8] font-mono-cyber font-medium text-sm tracking-wide hover:border-[#FF6F37] hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            GO BACK
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}