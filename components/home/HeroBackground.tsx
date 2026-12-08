"use client";

import { useEffect, useRef } from "react";

const POSTER = "/media/hero-field-poster.jpg";
const VIDEO = "/media/hero-field.mp4";

const PLAYBACK_RATE = 0.25;

export function HeroBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyRate = () => {
      video.playbackRate = PLAYBACK_RATE;
    };

    applyRate();
    video.addEventListener("loadedmetadata", applyRate);
    video.addEventListener("play", applyRate);
    return () => {
      video.removeEventListener("loadedmetadata", applyRate);
      video.removeEventListener("play", applyRate);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const plane = planeRef.current;
    const dust = dustRef.current;
    if (!root || !plane || !dust) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      const rotY = currentX * 4.5;
      const rotX = -currentY * 3.2;
      const shiftX = currentX * -18;
      const shiftY = currentY * -12;

      plane.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 40px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.12)`;
      dust.style.transform = `translate3d(${currentX * -32}px, ${currentY * -22}px, 80px)`;

      raf = window.requestAnimationFrame(tick);
    };

    root.addEventListener("pointermove", onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      root.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-3d absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="hero-3d-stage absolute inset-[-8%] [perspective:1200px] [perspective-origin:50%_42%]">
        <div
          ref={planeRef}
          className="hero-3d-plane absolute inset-0 will-change-transform [transform-style:preserve-3d]"
          style={{
            transform: "translate3d(0,0,40px) rotateX(0deg) rotateY(0deg) scale(1.12)",
          }}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER}
          >
            <source src={VIDEO} type="video/mp4" />
          </video>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 68% 55%, transparent 18%, color-mix(in oklab, oklch(18% 0.04 230) 55%, transparent) 72%, color-mix(in oklab, oklch(16% 0.04 230) 82%, transparent) 100%)",
            }}
          />
        </div>

        <div
          ref={dustRef}
          className="hero-3d-dust pointer-events-none absolute inset-0 will-change-transform [transform-style:preserve-3d]"
          style={{ transform: "translate3d(0,0,80px)" }}
        >
          <span className="hero-dust hero-dust-a" />
          <span className="hero-dust hero-dust-b" />
          <span className="hero-dust hero-dust-c" />
        </div>
      </div>

      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
        style={{
          background:
            "linear-gradient(0deg, color-mix(in oklab, oklch(19.956% 0.039315 228.96) 70%, transparent), transparent)",
        }}
      />
    </div>
  );
}
