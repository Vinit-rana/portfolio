"use client";

import { useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Theme } from "@/lib/theme";
import { getActiveUniverse } from "@/lib/universe";
import { createFrameClock } from "@/lib/frameClock";
import { EarthSystem } from "./EarthSystem";

const noise = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`;

const bgVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const bgFragment = /* glsl */ `
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uWarp;
  uniform float uIntensity;
  uniform vec3 uBg;
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform vec3 uC3;
  varying vec2 vUv;
  ${noise}

  float fbm(vec3 p) {
    float f = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      f += a * snoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return f;
  }

  void main() {
    vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
    vec2 p = (vUv - 0.5) * aspect;
    vec2 m = uMouse * 0.5 * aspect;

    float md = length(p - m);
    p += (p - m) * exp(-md * 4.0) * 0.25;

    float r0 = length(p);
    float twist = uWarp * 3.5 * exp(-r0 * 1.6);
    float cs = cos(twist), sn = sin(twist);
    p = mat2(cs, -sn, sn, cs) * p;

    float t = uTime * 0.045;
    vec2 q = vec2(fbm(vec3(p * 1.3, t)), fbm(vec3(p * 1.3 + 5.2, t)));
    vec2 r = vec2(fbm(vec3(p * 1.6 + 3.5 * q + 1.7, t * 1.4)), fbm(vec3(p * 1.6 + 3.5 * q + 9.2, t * 1.4)));
    float f = fbm(vec3(p + 3.0 * r, t));

    vec3 col = mix(uBg, uC1, smoothstep(-0.35, 0.55, f));
    col = mix(col, uC2, smoothstep(0.25, 0.95, length(q)) * 0.9);
    col = mix(col, uC3, smoothstep(0.45, 1.1, r.x + r.y) * 0.85);

    float ring = smoothstep(0.02, 0.0, abs(r0 - (0.25 + uWarp * 0.9))) * uWarp;
    col += uC2 * ring * 0.6;

    float vig = smoothstep(1.25, 0.15, length((vUv - 0.5) * aspect));
    col = mix(uBg, col, uIntensity * vig);

    float grain = fract(sin(dot(vUv * uRes + fract(uTime) * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.07;

    gl_FragColor = vec4(col, 1.0);
  }
`;

type Palette = { bg: string; c1: string; c2: string; c3: string };

const darkPalettes: Palette[] = [
  { bg: "#07080d", c1: "#3b1d8f", c2: "#ff5a4f", c3: "#23d5ff" },
  { bg: "#040d12", c1: "#0c4b6e", c2: "#23d5ff", c3: "#c6ff3d" },
  { bg: "#050d0a", c1: "#0f5d45", c2: "#c6ff3d", c3: "#18ffb2" },
  { bg: "#0d0610", c1: "#7a1b6b", c2: "#ff3db8", c3: "#ffb13d" },
  { bg: "#0b0907", c1: "#6b3a10", c2: "#ffcf5a", c3: "#ff6b61" },
  { bg: "#05070f", c1: "#1c2f8f", c2: "#6a7dff", c3: "#ff5a4f" },
];

const white = new THREE.Color("#ffffff");

function toColors(p: Palette, theme: Theme) {
  const lift = (hex: string, amount: number) => new THREE.Color(hex).lerp(white, amount);
  return theme === "dark"
    ? { bg: new THREE.Color(p.bg), c1: lift(p.c1, 0), c2: lift(p.c2, 0), c3: lift(p.c3, 0) }
    : { bg: new THREE.Color("#f6f5f1"), c1: lift(p.c1, 0.78), c2: lift(p.c2, 0.45), c3: lift(p.c3, 0.5) };
}

const bgUniforms = {
  uTime: { value: 0 },
  uRes: { value: new THREE.Vector2(1, 1) },
  uMouse: { value: new THREE.Vector2(0, 0) },
  uWarp: { value: 0 },
  uIntensity: { value: 0.5 },
  uBg: { value: new THREE.Color("#07080d") },
  uC1: { value: new THREE.Color("#3b1d8f") },
  uC2: { value: new THREE.Color("#ff5a4f") },
  uC3: { value: new THREE.Color("#23d5ff") },
};

const bgMaterial = new THREE.ShaderMaterial({
  uniforms: bgUniforms,
  vertexShader: bgVertex,
  fragmentShader: bgFragment,
  depthWrite: false,
  depthTest: false,
});

const pointer = new THREE.Vector2();
const tint = new THREE.Color();
let warpStart = -10;
const bgClock = createFrameClock();

function Scene({ theme }: { theme: Theme }) {
  const { size } = useThree();
  const targets = useMemo(() => darkPalettes.map((p) => toColors(p, theme)), [theme]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / innerHeight) * 2 - 1);
    };
    const onShift = () => {
      warpStart = performance.now() / 1000;
    };
    addEventListener("pointermove", onMove);
    addEventListener("universe-shift", onShift);
    addEventListener("theme-pulse", onShift);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("universe-shift", onShift);
      removeEventListener("theme-pulse", onShift);
    };
  }, []);

  useFrame(() => {
    const { time, delta } = bgClock();
    const k = 1 - Math.exp(-delta * 2.5);
    const index = getActiveUniverse();
    const target = targets[index];

    bgUniforms.uTime.value = time;
    bgUniforms.uRes.value.set(size.width, size.height);
    bgUniforms.uMouse.value.lerp(pointer, 0.06);
    bgUniforms.uIntensity.value = THREE.MathUtils.lerp(bgUniforms.uIntensity.value, theme === "dark" ? 0.5 : 0.4, k);
    bgUniforms.uBg.value.lerp(target.bg, k);
    bgUniforms.uC1.value.lerp(target.c1, k);
    bgUniforms.uC2.value.lerp(target.c2, k);
    bgUniforms.uC3.value.lerp(target.c3, k);
    const since = performance.now() / 1000 - warpStart;
    bgUniforms.uWarp.value = since < 0 ? 0 : Math.exp(-since * 2.2) * Math.min(1, since * 8);
    tint.set(darkPalettes[index].c3);
  });

  return (
    <>
      <mesh frustumCulled={false} renderOrder={-1} material={bgMaterial}>
        <planeGeometry args={[2, 2]} />
      </mesh>
      <EarthSystem theme={theme} tint={tint} />
    </>
  );
}

export default function Multiverse({ theme }: { theme: Theme }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene theme={theme} />
    </Canvas>
  );
}
