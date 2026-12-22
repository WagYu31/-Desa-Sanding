"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Compass } from "@phosphor-icons/react";
import { MaskTextReveal, MagneticButton } from "@/components/ui/motion-primitives";
import { VILLAGE_PROFILE } from "@/lib/sanding-data";
import { cn } from "@/lib/utils";

const HERO_SCENES = [
  {
    id: "panorama",
    label: "111 Ha Sawah",
    caption: "Bentang alam persawahan & kolam air tawar",
    src: "/images/hero-sanding.jpg",
    camOffset: [0, 0] as [number, number],
  },
  {
    id: "lele",
    label: "Budidaya Lele",
    caption: "Unit ekonomi produktif BUMDes Sukses Bersama",
    src: "/images/potensi-lele.jpg",
    camOffset: [0.18, -0.06] as [number, number],
  },
  {
    id: "balai",
    label: "Balai Desa",
    caption: "Pusat layanan 9 surat mandiri warga",
    src: "/images/balai-sanding.jpg",
    camOffset: [-0.14, 0.05] as [number, number],
  },
];

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  varying vec2 vUv;
  varying float vElevation;

  float invStep(float a, float b, float x) {
    return 1.0 - smoothstep(a, b, x);
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    // 3D sculptural depth relief: foreground terraces & water rise closer to camera
    float ridge = sin(uv.x * 4.8 + uTime * 0.22) * cos(uv.y * 3.8) * 0.16;
    float foregroundLift = invStep(0.06, 0.72, uv.y) * 0.62;
    float breeze = sin(uv.x * 10.5 - uTime * 1.15 + uv.y * 4.5) * 0.036 * invStep(0.14, 0.72, uv.y);

    float depth = foregroundLift + ridge + breeze;
    pos.z += depth + uScroll * 0.72;

    // Tactile 3D spatial parallax from cursor
    pos.x += uPointer.x * (0.34 * (1.0 - uv.y * 0.8));
    pos.y += uPointer.y * (0.18 * (1.0 - uv.y * 0.8));

    vElevation = depth;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uMix;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElevation;

  float invStep(float a, float b, float x) {
    return 1.0 - smoothstep(a, b, x);
  }

  void main() {
    vec2 uv = vUv;

    // Subtle living breeze on fields & fluid ripple across lower-right water basins
    float pondMask = smoothstep(0.34, 0.62, uv.x) * invStep(0.10, 0.62, uv.y);
    float paddyMask = smoothstep(0.05, 0.56, uv.x) * invStep(0.20, 0.76, uv.y);

    uv.x += sin(uv.y * 24.0 + uTime * 1.25) * 0.0014 * paddyMask;
    uv.y += cos(uv.x * 30.0 - uTime * 1.85) * 0.0017 * pondMask;

    // Smooth depth parallax UV shift
    vec2 parallaxUv = clamp(uv + uPointer * 0.009 * (1.0 - vUv.y * 0.55), 0.002, 0.998);

    vec4 colA = texture2D(uTexA, parallaxUv);
    vec4 colB = texture2D(uTexB, parallaxUv);
    vec3 col = mix(colA.rgb, colB.rgb, smoothstep(0.0, 1.0, uMix));

    // Luminous cinematic sunlight shafts from upper-right sunrise (clean, no particles)
    vec2 sunOrigin = vec2(0.86, 0.92);
    vec2 toSun = vUv - sunOrigin;
    float sunDist = length(toSun);
    float sunBloom = exp(-sunDist * 2.2) * (0.20 + 0.03 * sin(uTime * 0.7));
    float rayAngle = atan(toSun.y, toSun.x + 0.0001);
    float softRays = pow(max(0.0001, 0.5 + 0.5 * sin(rayAngle * 9.0 + uTime * 0.25)), 3.0)
      * exp(-sunDist * 2.5) * 0.085;

    // Gentle moving golden reflection glint on water surface
    float shimmer = pow(
      max(0.0001, sin(vUv.x * 52.0 + uTime * 2.0) * cos(vUv.y * 40.0 - uTime * 1.5)),
      4.0
    );
    vec3 waterGlint = vec3(1.0, 0.93, 0.74) * shimmer * pondMask * 0.16;

    // Gentle warm sunrise valley mist breathing across horizon
    float mistBand = exp(-pow((vUv.y - 0.62) * 5.2, 2.0)) * (0.06 + 0.025 * sin(vUv.x * 4.0 - uTime * 0.35));

    col += vec3(1.0, 0.84, 0.48) * (sunBloom + softRays);
    col += waterGlint;
    col += vec3(0.95, 0.98, 0.94) * mistBand;

    // Subtle rich film contrast boost so landscape looks vivid & crystal clear
    col = clamp((col - 0.5) * 1.08 + 0.5, 0.0, 1.0);

    // Focused readability scrim strictly on left text lane & top/bottom edges
    float leftScrim = invStep(0.0, 0.58, vUv.x) * 0.56;
    float bottomScrim = invStep(0.0, 0.28, vUv.y) * 0.42;
    float topScrim = smoothstep(0.80, 1.0, vUv.y) * 0.28;

    vec3 deepNavy = vec3(0.02, 0.086, 0.141);
    col = mix(col, deepNavy, clamp(leftScrim + bottomScrim * 0.65 + topScrim * 0.5, 0.0, 0.76));
    col *= 0.98 + vElevation * 0.09;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ThreeDepthHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const [webglReady, setWebglReady] = useState(false);
  const [activeScene, setActiveScene] = useState(0);

  const activeSceneRef = useRef(0);
  const switchFnRef = useRef<((idx: number) => void) | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const scrollProgressRef = useRef(0);
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      scrollProgressRef.current = latest;
    });
  }, [scrollYProgress]);

  // Apple-style full-bleed to rounded cinema frame scroll choreography
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const stageRadius = useTransform(scrollYProgress, [0, 0.65], [0, 36]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);

  useEffect(() => {
    if (reduced || !canvasHostRef.current) return;
    const host = canvasHostRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 5.45);

    const uniforms = {
      uTexA: { value: null as THREE.Texture | null },
      uTexB: { value: null as THREE.Texture | null },
      uMix: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    };

    const planeGeo = new THREE.PlaneGeometry(11.6, 6.6, 54, 34);
    const planeMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    const terrainMesh = new THREE.Mesh(planeGeo, planeMat);
    scene.add(terrainMesh);

    const loader = new THREE.TextureLoader();
    let disposed = false;
    const textures: (THREE.Texture | null)[] = HERO_SCENES.map(() => null);
    let mixTarget = 0;
    let currentSceneIdx = 0;

    HERO_SCENES.forEach((item, index) => {
      loader.load(item.src, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        textures[index] = tex;
        if (index === 0) {
          uniforms.uTexA.value = tex;
          uniforms.uTexB.value = tex;
          fitCover();
          setWebglReady(true);
        }
      });
    });

    switchFnRef.current = (nextIdx: number) => {
      const nextTex = textures[nextIdx];
      if (!nextTex || nextIdx === currentSceneIdx) return;
      uniforms.uTexA.value = textures[currentSceneIdx] || nextTex;
      uniforms.uTexB.value = nextTex;
      uniforms.uMix.value = 0;
      mixTarget = 1;
      currentSceneIdx = nextIdx;
      activeSceneRef.current = nextIdx;
    };

    function fitCover() {
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      const viewAspect = w / h;
      camera.aspect = viewAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const imgAspect = 16 / 9;
      const dist = camera.position.z;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFovRad / 2) * dist;
      const visibleWidth = visibleHeight * viewAspect;

      let scaleX = visibleWidth / 11.6;
      let scaleY = visibleHeight / 6.6;
      if (viewAspect > imgAspect) {
        scaleY = visibleWidth / imgAspect / 6.6;
      } else {
        scaleX = (visibleHeight * imgAspect) / 11.6;
      }
      const coverScale = Math.max(scaleX, scaleY) * 1.09;
      terrainMesh.scale.set(coverScale, coverScale, 1);
    }

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -((e.clientY / window.innerHeight) * 2 - 1);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", fitCover);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden || !uniforms.uTexA.value) return;

      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;

      if (mixTarget > 0 && uniforms.uMix.value < 1) {
        uniforms.uMix.value = Math.min(1, uniforms.uMix.value + 0.032);
      }

      pointerCurrent.lerp(pointerTarget, 0.06);
      uniforms.uPointer.value.copy(pointerCurrent);
      uniforms.uScroll.value += (scrollProgressRef.current - uniforms.uScroll.value) * 0.08;

      const [ox, oy] = HERO_SCENES[activeSceneRef.current]?.camOffset || [0, 0];
      const targetX = ox + pointerCurrent.x * 0.28 + Math.sin(elapsed * 0.22) * 0.06;
      const targetY = oy + pointerCurrent.y * 0.16 + Math.cos(elapsed * 0.18) * 0.04;

      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;
      camera.position.z = 5.45 - uniforms.uScroll.value * 0.72;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    fitCover();
    animate();

    return () => {
      disposed = true;
      switchFnRef.current = null;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", fitCover);
      planeGeo.dispose();
      planeMat.dispose();
      textures.forEach((t) => t?.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  function handleSceneSelect(index: number) {
    setActiveScene(index);
    switchFnRef.current?.(index);
  }

  return (
    <section ref={sectionRef} className="relative bg-[#051624] pb-6">
      <motion.div
        style={
          reduced
            ? undefined
            : {
                scale: stageScale,
                borderRadius: stageRadius,
              }
        }
        className="relative min-h-[100dvh] w-full overflow-hidden bg-[#051624] text-white flex flex-col justify-between will-change-transform shadow-[0_40px_100px_-30px_rgba(0,0,0,0.75)]"
      >
        {/* Static LCP fallback image */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            webglReady && !reduced ? "opacity-0" : "opacity-100"
          }`}
        >
          <Image
            src={HERO_SCENES[activeScene].src}
            alt="Panorama Desa Sanding Kecamatan Petir Kabupaten Serang"
            fill
            priority
            sizes="100vw"
            className="object-cover scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#051624]/82 via-[#051624]/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#051624]/80 via-transparent to-[#051624]/35"
          />
        </div>

        {/* Live Three.js 3D Depth Panorama */}
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className={`absolute inset-0 z-0 transition-opacity duration-700 ${
            webglReady && !reduced ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Hero Main Content */}
        <motion.div
          style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-10 md:pt-28 flex-1 flex items-center"
        >
          <div className="max-w-3xl">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 inline-flex items-center rounded-full border border-amber-300/35 bg-[#051624]/55 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 backdrop-blur-md"
            >
              {VILLAGE_PROFILE.name} · {VILLAGE_PROFILE.subdistrict}, {VILLAGE_PROFILE.regency}
            </motion.p>

            <MaskTextReveal
              as="h1"
              immediate
              delay={0.08}
              stagger={0.11}
              lines={["Sanding Tersenyum,", "Harmonis & Mandiri."]}
              className="text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.03] text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
            />

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-100/92"
            >
              Portal digital resmi Pemerintah Desa Sanding untuk 9 layanan surat online,
              keterbukaan APBDes 2026, dan budidaya lele BUMDes.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="/layanan"
                variant="primary"
                icon={<ArrowUpRight size={16} weight="bold" />}
              >
                Ajukan Surat
              </MagneticButton>
              <MagneticButton
                href="/profil"
                variant="glass"
                icon={<Compass size={16} weight="regular" />}
              >
                Profil &amp; SOTK
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Interactive 3-Scene Cinema Switcher Dock */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl glass-dark px-4 py-3.5 sm:px-5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                Lanskap Interaktif 3D
              </p>
              <p className="text-xs sm:text-sm font-medium text-white truncate">
                {HERO_SCENES[activeScene].caption}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {HERO_SCENES.map((item, idx) => {
                const selected = idx === activeScene;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSceneSelect(idx)}
                    aria-pressed={selected}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                      selected ? "text-[#04141f]" : "text-slate-200 hover:text-white"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="hero-scene-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 z-0 rounded-full bg-emerald-400"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
