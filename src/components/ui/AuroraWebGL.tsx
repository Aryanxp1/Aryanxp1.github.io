import React, { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Color } from 'ogl';

interface AuroraWebGLProps {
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
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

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

    // Subtle pointer lens influence
    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);
    float mDist = length(p - m);
    float mouseGlow = exp(-mDist * 2.6) * 0.22;

    // Flowing organic silk waves driven by time + scroll
    float t = uTime * 0.14;
    float flow1 = snoise(vec2(p.x * 1.15 + t, p.y * 1.6 - uScroll * 0.9 + t * 0.5));
    float flow2 = snoise(vec2(p.x * 1.8 - t * 0.6, p.y * 1.1 + flow1 * 0.65));

    // Top soft atmospheric canopy + gentle lower mist
    float topBand = smoothstep(0.95, 0.18, uv.y);
    float ribbon = smoothstep(-0.35, 0.72, flow1 * 0.65 + flow2 * 0.35);

    vec3 col = mix(uColorA, uColorB, clamp(ribbon, 0.0, 1.0));
    col = mix(col, uColorC, clamp(flow2 * 0.5 + 0.35, 0.0, 1.0) * 0.45);

    float intensity = (0.14 + 0.16 * (1.0 - topBand)) * ribbon + mouseGlow;
    vec3 finalColor = col * clamp(intensity, 0.0, 0.42);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export const AuroraWebGL: React.FC<AuroraWebGLProps> = ({ reducedMotion, scrollProgressRef }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (reducedMotion) return;

    let renderer: Renderer | null = null;
    let rafId = 0;

    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.75),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0.027, 0.027, 0.035, 1);
    container.appendChild(gl.canvas);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';

    const mouse = { x: 0.55, y: 0.3, tx: 0.55, ty: 0.3 };

    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1280, container.clientHeight || 720] },
        uMouse: { value: [0.55, 0.3] },
        uScroll: { value: 0 },
        uColorA: { value: new Color('#141726') }, // Deep Slate Velvet
        uColorB: { value: new Color('#E5C07B') }, // Brushed Champagne
        uColorC: { value: new Color('#7DD3FC') }, // Glacier Sky
      },
    });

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
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [reducedMotion, scrollProgressRef]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070709]">
      <div ref={containerRef} className="absolute inset-0 h-full w-full opacity-90" />
      <div className="bg-dot-matrix absolute inset-0 opacity-60" />
    </div>
  );
};
