import React, { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Color } from 'ogl';

interface AuroraWebGLProps {
  theme: 'light' | 'dark';
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

const VERT = /* glsl */ `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uIsDark;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentA;
  uniform vec3 uAccentB;

  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
           + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);
    float mDist = length(p - m);
    float mouseGlow = exp(-mDist * 2.5) * 0.25;

    float t = uTime * 0.14;
    float flow1 = snoise(vec2(p.x * 1.15 + t, p.y * 1.5 - uScroll * 0.85 + t * 0.45));
    float flow2 = snoise(vec2(p.x * 1.7 - t * 0.55, p.y * 1.1 + flow1 * 0.6));

    float ribbon = smoothstep(-0.3, 0.78, flow1 * 0.65 + flow2 * 0.35);
    vec3 tint = mix(uAccentA, uAccentB, clamp(flow2 * 0.5 + 0.5, 0.0, 1.0));

    float mixStrength = uIsDark > 0.5
      ? (0.08 + 0.14 * ribbon + mouseGlow * 0.45)
      : (0.12 + 0.22 * ribbon + mouseGlow * 0.35);

    vec3 finalColor = mix(uBaseColor, tint, clamp(mixStrength, 0.0, 0.45));
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const AuroraWebGL: React.FC<AuroraWebGLProps> = ({
  theme,
  reducedMotion,
  scrollProgressRef,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const programRef = useRef<Program | null>(null);

  // Sync theme uniforms smoothly without recreating the WebGL context
  useEffect(() => {
    const program = programRef.current;
    if (!program) return;
    if (theme === 'dark') {
      program.uniforms.uIsDark.value = 1;
      program.uniforms.uBaseColor.value = new Color('#090B0E');
      program.uniforms.uAccentA.value = new Color('#33C09E');
      program.uniforms.uAccentB.value = new Color('#047857');
    } else {
      program.uniforms.uIsDark.value = 0;
      program.uniforms.uBaseColor.value = new Color('#F9F9F9');
      program.uniforms.uAccentA.value = new Color('#E3F5EE');
      program.uniforms.uAccentB.value = new Color('#6FC3A8');
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let renderer: Renderer | null = null;
    let rafId = 0;

    try {
      const isSmallViewport = window.innerWidth < 768;
      renderer = new Renderer({
        alpha: true,
        antialias: !isSmallViewport,
        dpr: isSmallViewport ? 1 : Math.min(window.devicePixelRatio || 1, 1.75),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    container.appendChild(gl.canvas);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';

    const mouse = { x: 0.55, y: 0.3, tx: 0.55, ty: 0.3 };

    const isDark = theme === 'dark';
    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1280, container.clientHeight || 720] },
        uMouse: { value: [0.55, 0.3] },
        uScroll: { value: 0 },
        uIsDark: { value: isDark ? 1 : 0 },
        uBaseColor: { value: new Color(isDark ? '#090B0E' : '#F9F9F9') },
        uAccentA: { value: new Color(isDark ? '#33C09E' : '#E3F5EE') },
        uAccentB: { value: new Color(isDark ? '#047857' : '#6FC3A8') },
      },
    });
    programRef.current = program;

    const geometry = new Triangle(gl);
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = e.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const start = performance.now();
    const render = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      program.uniforms.uTime.value = (now - start) * 0.001;
      program.uniforms.uMouse.value = [mouse.x, mouse.y];
      program.uniforms.uScroll.value = scrollProgressRef.current;

      renderer?.render({ scene: mesh });
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      programRef.current = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, scrollProgressRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      <div className="bg-dot-matrix absolute inset-0 opacity-70" />
    </div>
  );
};
