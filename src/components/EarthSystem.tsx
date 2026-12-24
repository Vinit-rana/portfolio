"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Theme } from "@/lib/theme";
import { createFrameClock } from "@/lib/frameClock";

const SUN = new THREE.Vector3(-1, 0.3, 0.4).normalize();

const earthVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPosW = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const earthFragment = /* glsl */ `
  uniform sampler2D uDay;
  uniform sampler2D uNight;
  uniform sampler2D uSpec;
  uniform sampler2D uClouds;
  uniform vec3 uSun;
  uniform vec3 uAtmo;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vec3 n = normalize(vNormalW);
    vec3 v = normalize(cameraPosition - vPosW);
    float sun = dot(n, uSun);
    float dayMix = smoothstep(-0.2, 0.35, sun);

    vec3 day = texture2D(uDay, vUv).rgb * (0.18 + 1.1 * max(sun, 0.0));
    vec3 night = pow(texture2D(uNight, vUv).rgb, vec3(1.6)) * vec3(1.6, 1.15, 0.7);
    vec3 col = mix(night, day, dayMix);

    float cloud = texture2D(uClouds, vUv + vec2(uTime * 0.0035, 0.0)).a;
    col = mix(col, vec3(max(sun, 0.0) * 1.05 + 0.015), cloud * mix(0.12, 0.85, dayMix));

    float water = texture2D(uSpec, vUv).r * (1.0 - cloud);
    vec3 h = normalize(uSun + v);
    col += vec3(1.0, 0.92, 0.8) * pow(max(dot(n, h), 0.0), 60.0) * water * 0.9 * dayMix;

    float fres = pow(1.0 - max(dot(n, v), 0.0), 2.6);
    col = mix(col, uAtmo, fres * (0.08 + 0.5 * smoothstep(-0.35, 0.6, sun)));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const glowVertex = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vNormalW;
  void main() {
    vNormalV = normalize(normalMatrix * normal);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const glowFragment = /* glsl */ `
  uniform vec3 uAtmo;
  uniform vec3 uSun;
  uniform float uStrength;
  varying vec3 vNormalV;
  varying vec3 vNormalW;
  void main() {
    float facing = clamp(-dot(vNormalV, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
    float rim = pow(facing, 2.2);
    float lit = 0.35 + 0.65 * smoothstep(-0.5, 0.6, dot(normalize(vNormalW), uSun));
    gl_FragColor = vec4(uAtmo * rim * lit * uStrength, 1.0);
  }
`;

const loader = new THREE.TextureLoader();
const load = (url: string) => {
  const texture = loader.load(url);
  texture.anisotropy = 4;
  return texture;
};
const clouds = load("/textures/earth_clouds_1024.png");
clouds.wrapS = THREE.RepeatWrapping;
const moonMap = load("/textures/moon_1024.jpg");

const earthUniforms = {
  uDay: { value: load("/textures/earth_atmos_2048.jpg") },
  uNight: { value: load("/textures/earth_lights_2048.png") },
  uSpec: { value: load("/textures/earth_specular_2048.jpg") },
  uClouds: { value: clouds },
  uSun: { value: SUN },
  uAtmo: { value: new THREE.Color("#5ab8ff") },
  uTime: { value: 0 },
};

const glowUniforms = {
  uAtmo: earthUniforms.uAtmo,
  uSun: { value: SUN },
  uStrength: { value: 2.4 },
};

const earthMaterial = new THREE.ShaderMaterial({
  uniforms: earthUniforms,
  vertexShader: earthVertex,
  fragmentShader: earthFragment,
});

const glowMaterial = new THREE.ShaderMaterial({
  uniforms: glowUniforms,
  vertexShader: glowVertex,
  fragmentShader: glowFragment,
  side: THREE.BackSide,
  blending: THREE.AdditiveBlending,
  transparent: true,
  depthWrite: false,
});

const STAR_COUNT = 1600;
const starPositions = new Float32Array(STAR_COUNT * 3);
for (let i = 0; i < STAR_COUNT; i++) {
  const dir = new THREE.Vector3().randomDirection();
  const r = 18 + Math.random() * 22;
  starPositions.set([dir.x * r, dir.y * r, dir.z * r - 10], i * 3);
}

const starMaterial = new THREE.PointsMaterial({
  size: 0.09,
  color: "#ffffff",
  transparent: true,
  opacity: 0.85,
  depthWrite: false,
});

const earthClock = createFrameClock();
const atmoTarget = new THREE.Color();
const atmoBase = new THREE.Color("#5ab8ff");

const moons = [
  { radius: 0.22, orbit: 2.05, speed: 0.22, tilt: [0.32, 0, 0.12], color: "#ffffff", phase: 0.6 },
  { radius: 0.13, orbit: 2.75, speed: -0.14, tilt: [-0.45, 0, -0.28], color: "#ff8a7a", phase: 2.4 },
  { radius: 0.085, orbit: 1.5, speed: 0.4, tilt: [1.1, 0, 0.3], color: "#8fe9ff", phase: 4.1 },
] as const;

const ringGeometries = moons.map((m) => {
  const curve = new THREE.EllipseCurve(0, 0, m.orbit, m.orbit);
  return new THREE.BufferGeometry().setFromPoints(curve.getPoints(160).map((p) => new THREE.Vector3(p.x, 0, p.y)));
});

type Props = { theme: Theme; tint: THREE.Color };

export function EarthSystem({ theme, tint }: Props) {
  const system = useRef<THREE.Group>(null);
  const earth = useRef<THREE.Mesh>(null);
  const orbits = useRef<(THREE.Group | null)[]>([]);
  const stars = useRef<THREE.Points>(null);
  const { viewport } = useThree();


  useFrame((state) => {
    const { time: t, delta } = earthClock();
    const k = 1 - Math.exp(-delta * 2.5);
    earthUniforms.uTime.value = t;
    earthUniforms.uAtmo.value.lerp(atmoTarget.copy(atmoBase).lerp(tint, 0.45), k);
    glowUniforms.uStrength.value = THREE.MathUtils.lerp(glowUniforms.uStrength.value, theme === "dark" ? 2.4 : 0.7, k);
    starMaterial.opacity = THREE.MathUtils.lerp(starMaterial.opacity, theme === "dark" ? 0.85 : 0, k);

    if (earth.current) earth.current.rotation.y += delta * 0.06;
    orbits.current.forEach((o, i) => {
      if (o) o.rotation.y = moons[i].phase + t * moons[i].speed;
    });
    if (stars.current) stars.current.rotation.y = t * 0.004 + scrollY * 0.00008;

    const group = system.current;
    if (!group) return;
    const wide = viewport.aspect > 1.15;
    const hero = Math.min(1, scrollY / innerHeight);
    const ease = hero * hero * (3 - 2 * hero);
    const vw = viewport.width;
    const vh = viewport.height;
    const start = wide ? { x: vw * 0.2, y: -vh * 0.02, s: 0.82 } : { x: vw * 0.22, y: vh * 0.3, s: 0.42 };
    const end = wide ? { x: vw * 0.4, y: -vh * 0.3, s: 0.38 } : { x: vw * 0.38, y: vh * 0.38, s: 0.26 };
    const float = Math.sin(t * 0.6) * 0.05;

    group.position.x = THREE.MathUtils.lerp(group.position.x, THREE.MathUtils.lerp(start.x, end.x, ease), 0.08);
    group.position.y = THREE.MathUtils.lerp(group.position.y, THREE.MathUtils.lerp(start.y, end.y, ease) + float, 0.08);
    group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, THREE.MathUtils.lerp(start.s, end.s, ease), 0.08));
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.18 + state.pointer.y * -0.12 + ease * 0.35, 0.05);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, state.pointer.x * 0.18, 0.05);
  });

  return (
    <>
      <points ref={stars} material={starMaterial} renderOrder={0}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
      </points>

      <directionalLight position={SUN.clone().multiplyScalar(10)} intensity={3} />
      <ambientLight intensity={0.04} />

      <group ref={system}>
        <group rotation={[0, 0, 0.41]}>
          <mesh ref={earth} material={earthMaterial}>
            <sphereGeometry args={[1, 96, 96]} />
          </mesh>
        </group>

        <mesh scale={1.22} material={glowMaterial}>
          <sphereGeometry args={[1, 64, 64]} />
        </mesh>

        {moons.map((m, i) => (
          <group key={m.orbit} rotation={m.tilt as unknown as [number, number, number]}>
            <lineLoop geometry={ringGeometries[i]}>
              <lineBasicMaterial color={m.color} transparent opacity={theme === "dark" ? 0.14 : 0.25} depthWrite={false} />
            </lineLoop>
            <group
              ref={(el) => {
                orbits.current[i] = el;
              }}
            >
              <mesh position={[m.orbit, 0, 0]}>
                <sphereGeometry args={[m.radius, 48, 48]} />
                <meshStandardMaterial map={moonMap} color={m.color} roughness={1} metalness={0} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </>
  );
}
