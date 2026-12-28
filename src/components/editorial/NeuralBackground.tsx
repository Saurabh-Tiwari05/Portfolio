import { useEffect, useRef } from "react";

import { useTheme } from "@/context/ThemeContext";

// =====================================================
// PARTICLE TYPES
// =====================================================

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

// =====================================================
// PERFORMANCE CONFIGURATION
// =====================================================

const CONFIG = {
  mobile: {
    particles: 36,
    fps: 24,
    dpr: 1,
    connectionDistance: 125,
  },

  desktop: {
    minParticles: 90,
    maxParticles: 140,
    fps: 45,
    dpr: 1.5,
    connectionDistance: 185,
  },

  pointerDistance: 230,

  startupDelay: 700,
};

// =====================================================
// NEURAL NETWORK BACKGROUND
// =====================================================

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const parent = canvas.parentElement;

    const ctx = canvas.getContext("2d");

    if (!parent || !ctx) return;

    // =============================================
    // MEDIA PREFERENCES
    // =============================================

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    // =============================================
    // ANIMATION STATE
    // =============================================

    let width = 0;
    let height = 0;

    let pixelRatio = 1;

    let frameId = 0;
    let resizeFrame = 0;

    let startupTimer = 0;

    let previousTime = 0;

    let visible = true;
    let started = false;
    let disposed = false;

    let mobile = false;

    let frameInterval = 1000 / 45;

    let connectionDistance = 185;

    let connectionDistanceSquared = connectionDistance * connectionDistance;

    const pointerDistance = CONFIG.pointerDistance;

    const pointerDistanceSquared = pointerDistance * pointerDistance;

    let particles: Particle[] = [];

    let networkColor = "#B69B68";

    const pointer = {
      x: -1000,
      y: -1000,

      clientX: -1000,
      clientY: -1000,

      active: false,
    };

    // =============================================
    // RESPONSIVE CONFIGURATION
    // =============================================

    const updateConfiguration = () => {
      mobile = width < 768;

      const settings = mobile ? CONFIG.mobile : CONFIG.desktop;

      frameInterval = 1000 / settings.fps;

      connectionDistance = settings.connectionDistance;

      connectionDistanceSquared = connectionDistance * connectionDistance;

      pixelRatio = Math.min(window.devicePixelRatio || 1, settings.dpr);
    };

    // =============================================
    // PARTICLE GENERATION
    // =============================================

    const createParticles = () => {
      const count = mobile
        ? CONFIG.mobile.particles
        : Math.min(
            CONFIG.desktop.maxParticles,
            Math.max(
              CONFIG.desktop.minParticles,
              Math.floor((width * height) / 12000),
            ),
          );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,

        y: Math.random() * height,

        vx: (Math.random() - 0.5) * 0.45,

        vy: (Math.random() - 0.5) * 0.45,

        radius: 1.4 + Math.random() * 1.8,
      }));
    };

    // =============================================
    // POINTER COORDINATES
    // =============================================

    const updatePointer = () => {
      if (!pointer.active) return;

      const rect = canvas.getBoundingClientRect();

      pointer.x = pointer.clientX - rect.left;

      pointer.y = pointer.clientY - rect.top;
    };

    // =============================================
    // UPDATE PARTICLE POSITIONS
    // =============================================

    const updateParticles = (delta: number) => {
      for (const particle of particles) {
        particle.x += particle.vx * delta;

        particle.y += particle.vy * delta;

        if (particle.x <= 0 || particle.x >= width) {
          particle.vx *= -1;

          particle.x = Math.max(0, Math.min(width, particle.x));
        }

        if (particle.y <= 0 || particle.y >= height) {
          particle.vy *= -1;

          particle.y = Math.max(0, Math.min(height, particle.y));
        }
      }
    };

    // =============================================
    // DRAW CONNECTIONS AND PARTICLES
    // =============================================

    const draw = (delta: number) => {
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);

      if (delta > 0) {
        updateParticles(delta);
      }

      if (pointer.active) {
        updatePointer();
      }

      ctx.strokeStyle = networkColor;
      ctx.fillStyle = networkColor;

      ctx.lineWidth = 0.9;

      const pointerEnabled =
        pointer.active && pointerQuery.matches && !motionQuery.matches;

      // =========================================
      // PARTICLE CONNECTIONS
      // =========================================

      for (let i = 0; i < particles.length; i++) {
        const current = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const next = particles[j];

          const dx = current.x - next.x;

          const dy = current.y - next.y;

          const distanceSquared = dx * dx + dy * dy;

          // Avoid unnecessary square roots.

          if (distanceSquared >= connectionDistanceSquared) {
            continue;
          }

          const distance = Math.sqrt(distanceSquared);

          ctx.globalAlpha = (1 - distance / connectionDistance) * 0.38;

          ctx.beginPath();

          ctx.moveTo(current.x, current.y);

          ctx.lineTo(next.x, next.y);

          ctx.stroke();
        }

        // =======================================
        // INTERACTIVE POINTER CONNECTIONS
        // =======================================

        let nearPointer = false;

        if (pointerEnabled) {
          const dx = current.x - pointer.x;

          const dy = current.y - pointer.y;

          const distanceSquared = dx * dx + dy * dy;

          nearPointer = distanceSquared < pointerDistanceSquared;

          if (nearPointer) {
            const distance = Math.sqrt(distanceSquared);

            ctx.globalAlpha = (1 - distance / pointerDistance) * 0.85;

            ctx.beginPath();

            ctx.moveTo(current.x, current.y);

            ctx.lineTo(pointer.x, pointer.y);

            ctx.stroke();
          }
        }

        // =======================================
        // DRAW NODE
        // =======================================

        ctx.globalAlpha = nearPointer ? 0.95 : 0.55;

        ctx.beginPath();

        ctx.arc(
          current.x,
          current.y,
          nearPointer ? current.radius + 0.7 : current.radius,
          0,
          Math.PI * 2,
        );

        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    // =============================================
    // RESPONSIVE CANVAS
    // =============================================

    const resize = () => {
      if (disposed) return;

      const rect = canvas.getBoundingClientRect();

      const nextWidth = Math.round(rect.width);

      const nextHeight = Math.round(rect.height);

      if (!nextWidth || !nextHeight) {
        return;
      }

      const nextDpr = Math.min(
        window.devicePixelRatio || 1,
        nextWidth < 768 ? CONFIG.mobile.dpr : CONFIG.desktop.dpr,
      );

      const dimensionsChanged =
        nextWidth !== width || nextHeight !== height || nextDpr !== pixelRatio;

      networkColor = getComputedStyle(canvas).color;

      if (!dimensionsChanged) {
        if (started) draw(0);
        return;
      }

      width = nextWidth;
      height = nextHeight;

      updateConfiguration();

      canvas.width = Math.round(width * pixelRatio);

      canvas.height = Math.round(height * pixelRatio);

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      createParticles();

      if (started || motionQuery.matches) {
        draw(0);
      }
    };

    const scheduleResize = () => {
      if (resizeFrame) return;

      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;

        resize();
      });
    };

    // =============================================
    // ANIMATION LOOP
    // =============================================

    const animate = (time: number) => {
      if (
        disposed ||
        !started ||
        !visible ||
        document.hidden ||
        motionQuery.matches
      ) {
        frameId = 0;
        previousTime = 0;

        return;
      }

      frameId = requestAnimationFrame(animate);

      if (!previousTime) {
        previousTime = time;

        draw(0);

        return;
      }

      const elapsed = time - previousTime;

      // Limit drawing frequency.

      if (elapsed < frameInterval - 1) {
        return;
      }

      previousTime = time - (elapsed % frameInterval);

      const delta = Math.min(elapsed / 16.67, 3);

      draw(delta);
    };

    // =============================================
    // START / STOP ANIMATION
    // =============================================

    const stopAnimation = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      frameId = 0;

      previousTime = 0;
    };

    const syncAnimation = () => {
      stopAnimation();

      if (disposed) return;

      if (motionQuery.matches) {
        pointer.active = false;

        if (width && height) {
          draw(0);
        }

        return;
      }

      if (started && visible && !document.hidden) {
        frameId = requestAnimationFrame(animate);
      }
    };

    // =============================================
    // POINTER INTERACTION
    // =============================================

    const handlePointerMove = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        !pointerQuery.matches ||
        motionQuery.matches
      ) {
        return;
      }

      pointer.clientX = event.clientX;

      pointer.clientY = event.clientY;

      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;

      pointer.x = -1000;

      pointer.y = -1000;
    };

    const handlePointerPreference = () => {
      if (!pointerQuery.matches) {
        handlePointerLeave();
      }
    };

    // =============================================
    // RESIZE & VISIBILITY OBSERVERS
    // =============================================

    const resizeObserver = new ResizeObserver(scheduleResize);

    resizeObserver.observe(parent);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (!visible) {
          pointer.active = false;
        }

        syncAnimation();
      },
      {
        threshold: 0,
      },
    );

    intersectionObserver.observe(parent);

    // =============================================
    // EVENT LISTENERS
    // =============================================

    parent.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    parent.addEventListener("pointerleave", handlePointerLeave);

    document.addEventListener("visibilitychange", syncAnimation);

    motionQuery.addEventListener("change", syncAnimation);

    pointerQuery.addEventListener("change", handlePointerPreference);

    window.addEventListener("resize", scheduleResize, { passive: true });

    // =============================================
    // INITIALIZE AFTER CRITICAL CONTENT
    // =============================================

    if (motionQuery.matches) {
      resize();

      started = true;

      draw(0);
    } else {
      startupTimer = window.setTimeout(() => {
        if (disposed) return;

        started = true;

        resize();

        syncAnimation();
      }, CONFIG.startupDelay);
    }

    // =============================================
    // CLEANUP
    // =============================================

    return () => {
      disposed = true;

      window.clearTimeout(startupTimer);

      stopAnimation();

      if (resizeFrame) {
        cancelAnimationFrame(resizeFrame);
      }

      resizeObserver.disconnect();

      intersectionObserver.disconnect();

      parent.removeEventListener("pointermove", handlePointerMove);

      parent.removeEventListener("pointerleave", handlePointerLeave);

      document.removeEventListener("visibilitychange", syncAnimation);

      motionQuery.removeEventListener("change", syncAnimation);

      pointerQuery.removeEventListener("change", handlePointerPreference);

      window.removeEventListener("resize", scheduleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0

        h-full w-full

        text-accent-text
      "
    />
  );
}
