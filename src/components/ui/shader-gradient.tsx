"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ShaderMaterial } from "three";
import { Color, Vector2 } from "three";

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const FRAGMENT = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uStretch;
uniform float uScroll;
uniform vec2 uPointer;
uniform vec3 uPale;
uniform vec3 uMagenta;
uniform vec3 uBlue;
uniform vec3 uGap;
uniform vec3 uBase;
varying vec2 vUv;

const float WIDE = 1.9;

// Horizontal offset of a ribbon at height y: steep at the top, sweeping out
// toward the right edge near the bottom.
float curve(float y) {
  float u = 1.0 - y;
  float bend = max(u, 0.0);
  return 0.8 * u + 0.7 * bend * bend * bend * bend + 0.09 * sin(y * 5.5 + 0.6 + uTime * 0.25);
}

float curveSlope(float y) {
  float bend = max(1.0 - y, 0.0);
  return -0.8 - 2.8 * bend * bend * bend + 0.495 * cos(y * 5.5 + 0.6 + uTime * 0.25);
}

// Signed distance across a ribbon, corrected so its width stays even where the
// curve flattens out.
float across(vec2 p, float start) {
  float slope = curveSlope(p.y) * uStretch;
  return (p.x - start - curve(p.y)) * uStretch / sqrt(1.0 + slope * slope);
}

void main() {
  // Scrolling swings the ribbons around a point on the right of the hero.
  float aspect = WIDE * uStretch;
  vec2 pivot = vec2(aspect * 0.7, 0.6);
  float angle = uScroll * 0.7;
  float cosA = cos(angle);
  float sinA = sin(angle);
  vec2 turned = mat2(cosA, -sinA, sinA, cosA) * (vec2(vUv.x * aspect, vUv.y) - pivot) + pivot;
  // Sliding the sample point up moves the ribbons down the hero as you scroll.
  vec2 p = vec2(turned.x / uStretch, turned.y + uScroll * 0.4);

  // Ribbons lean gently away from the cursor.
  vec2 toPointer = p - uPointer * vec2(WIDE, 1.0);
  p.x += 0.05 * exp(-dot(toPointer, toPointer) * 3.0) + (uPointer.x - 0.5) * 0.04;

  float width = 0.105 * clamp(uStretch, 0.3, 1.2);
  float first = across(p, 0.84);
  vec3 color = mix(uBase, uGap, smoothstep(-0.02, 0.14, first));

  // Magenta and blue trade places over the scroll.
  vec3 side = mix(uMagenta, uBlue, uScroll);
  vec3 edge = mix(uBlue, uMagenta, uScroll);

  for (int i = 0; i < 3; i++) {
    float index = float(i);
    float start = 0.84 + 0.38 * index + 0.025 * sin(uTime * 0.3 + index * 1.7);
    float t = across(p, start) / width;
    float body = 1.0 - smoothstep(0.4, 1.3, abs(t));

    vec3 ribbon = mix(uPale, side, smoothstep(0.0, 0.55, abs(t)));
    ribbon = mix(ribbon, edge, smoothstep(0.35, 0.95, t));
    color = mix(color, ribbon, body);
  }

  // Sink into the page at the bottom edge.
  color = mix(uBase, color, smoothstep(0.0, 0.2, vUv.y));

  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 900.0;
  gl_FragColor = vec4(color + grain, 1.0);
  #include <colorspace_fragment>
}`;

function Gradient() {
  const materialRef = useRef<ShaderMaterial>(null);
  const pointer = useRef(new Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uStretch: { value: 1 },
      uScroll: { value: 0 },
      uPointer: { value: new Vector2(0.5, 0.5) },
      uPale: { value: new Color("#dcb4da") },
      uMagenta: { value: new Color("#d958d6") },
      uBlue: { value: new Color("#6a66e8") },
      uGap: { value: new Color("#190e2a") },
      uBase: { value: new Color("#0a0a0a") },
    }),
    [],
  );

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.set(event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ clock, size }) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uStretch.value = size.width / size.height / 1.9;

    // Progress over the first three quarters of a screen, eased at both ends.
    const progress = Math.min(1, window.scrollY / (window.innerHeight * 0.75));
    material.uniforms.uScroll.value = progress * progress * (3 - 2 * progress);
    (material.uniforms.uPointer.value as Vector2).lerp(pointer.current, 0.04);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={materialRef} vertexShader={VERTEX} fragmentShader={FRAGMENT} uniforms={uniforms} />
    </mesh>
  );
}

/** Three bent ribbons of pink, magenta and blue light. Pauses when off screen. */
export function ShaderGradient() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="h-full w-full opacity-60 md:opacity-100">
      <Canvas
        style={{ pointerEvents: "none" }}
        dpr={[1, 1.5]}
        frameloop={onScreen ? "always" : "never"}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Gradient />
      </Canvas>
    </div>
  );
}
