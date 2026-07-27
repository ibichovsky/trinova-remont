"use client";

import { useEffect, useRef } from "react";

const vertexShaderSource = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision mediump float;

  uniform vec2 resolution;
  uniform float time;
  uniform vec2 pointer;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec2 p = uv - 0.5;
    p.x *= resolution.x / resolution.y;

    float doorway = exp(-8.0 * length(p - vec2(0.29 + pointer.x * 0.025, -0.01 + pointer.y * 0.02)));
    float horizon = smoothstep(0.012, 0.0, abs(p.y + 0.15 + p.x * 0.09));
    float sweep = sin((p.x - p.y) * 8.0 - time * 0.16) * 0.5 + 0.5;
    float grain = hash(gl_FragCoord.xy + time * 9.0) - 0.5;

    vec3 graphite = vec3(0.031, 0.032, 0.035);
    vec3 bronze = vec3(0.57, 0.36, 0.19);
    vec3 warm = vec3(0.98, 0.73, 0.39);
    vec3 color = graphite;
    color += bronze * doorway * 0.42;
    color += warm * doorway * doorway * 0.14;
    color += bronze * horizon * (0.025 + sweep * 0.025);
    color += grain * 0.012;

    float vignette = 1.0 - smoothstep(0.35, 0.9, length(p));
    color *= 0.64 + vignette * 0.44;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export function HeroAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertexShader = createShader(
      gl,
      gl.VERTEX_SHADER,
      vertexShaderSource,
    );
    const fragmentShader = createShader(
      gl,
      gl.FRAGMENT_SHADER,
      fragmentShaderSource,
    );
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    gl.useProgram(program);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, "resolution");
    const time = gl.getUniformLocation(program, "time");
    const pointer = gl.getUniformLocation(program, "pointer");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const compact = window.matchMedia("(max-width: 760px)").matches;
    const pointerTarget = { x: 0, y: 0 };
    let frame = 0;
    let running = false;
    let inView = true;
    let pageVisible = document.visibilityState === "visible";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.4);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerTarget.x = event.clientX / window.innerWidth - 0.5;
      pointerTarget.y = 0.5 - event.clientY / window.innerHeight;
    };

    const startedAt = performance.now();
    const render = (now: number) => {
      if (!inView || !pageVisible) {
        running = false;
        return;
      }
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, (now - startedAt) / 1000);
      gl.uniform2f(pointer, pointerTarget.x, pointerTarget.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reducedMotion && !compact) {
        frame = requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running || !inView || !pageVisible) return;
      running = true;
      frame = requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      if (pageVisible) start();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      start();
    });
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
      },
      { rootMargin: "80px" },
    );

    if (!compact && !reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__webgl" aria-hidden="true" />;
}
