import { useEffect, useRef } from "react";

function readCssRgb(styles: CSSStyleDeclaration, token: string, fallback: string) {
  const raw = styles.getPropertyValue(token).trim();
  if (!raw) return fallback;

  const hex = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const digits = hex[1];
    const full =
      digits.length === 3
        ? digits
            .split("")
            .map((char) => char + char)
            .join("")
        : digits;
    const red = parseInt(full.slice(0, 2), 16);
    const green = parseInt(full.slice(2, 4), 16);
    const blue = parseInt(full.slice(4, 6), 16);
    return `${red}, ${green}, ${blue}`;
  }

  const rgb = raw.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (rgb) return `${rgb[1]}, ${rgb[2]}, ${rgb[3]}`;

  return fallback;
}

export function EngineConsole() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const rootStyles = getComputedStyle(document.documentElement);
    const boneRgb = readCssRgb(rootStyles, "--color-bone", "243, 244, 246");
    const amberRgb = readCssRgb(rootStyles, "--color-amber", "245, 158, 11");

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    let width = 0;
    let height = 0;
    let currentDpr = 0;
    let cachedRect: DOMRect | null = null;
    let rectDirty = true;
    let frame = 0;
    let visible = true;
    let lastReadout = 0;
    let lastReadoutText = "";
    let lastTime = 0;

    const pointer = { x: 0.62, y: 0.56, targetX: 0.62, targetY: 0.56, inside: false };

    const updateReadout = () => {
      if (!readoutRef.current || !width || !height) return;
      const pad = (value: number) => String(Math.max(0, Math.round(value))).padStart(3, "0");
      const nextText = `X ${pad(pointer.x * width)} / Y ${pad(pointer.y * height)}`;
      if (nextText === lastReadoutText) return;
      lastReadoutText = nextText;
      readoutRef.current.textContent = nextText;
    };

    const draw = (time: number) => {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;
      const max = Math.max(width, height);

      const glow = context.createRadialGradient(px, py, 0, px, py, max * 0.62);
      glow.addColorStop(0, `rgba(${amberRgb}, 0.14)`);
      glow.addColorStop(0.38, `rgba(${amberRgb}, 0.045)`);
      glow.addColorStop(1, `rgba(${amberRgb}, 0)`);
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const horizon = height * 0.43 + (pointer.y - 0.5) * height * 0.08;
      const vanishingX = width * 0.5 + (pointer.x - 0.5) * width * 0.26;

      context.lineWidth = 1;

      const columns = 18;
      for (let index = 0; index <= columns; index += 1) {
        const x = (index / columns) * width;
        const center = Math.abs(index - columns / 2) < 0.5;
        context.strokeStyle = `rgba(${boneRgb}, ${center ? 0.16 : 0.055})`;
        context.beginPath();
        context.moveTo(x, height);
        context.lineTo(vanishingX + (x - width / 2) * 0.1, horizon);
        context.stroke();
      }

      const rows = 11;
      for (let index = 1; index <= rows; index += 1) {
        const progress = index / rows;
        const baseY = horizon + Math.pow(progress, 2.15) * (height - horizon);
        const amplitude = (1.5 + progress * 4.5) * Math.sin(progress * Math.PI * 0.9);
        const phase = time * 0.00038 + index * 0.62;

        context.strokeStyle =
          index === rows ? `rgba(${amberRgb}, 0.2)` : `rgba(${boneRgb}, ${0.05 + progress * 0.035})`;
        context.beginPath();

        const steps = 32;
        for (let step = 0; step <= steps; step += 1) {
          const ratio = step / steps;
          const sx = ratio * width;
          const sy = baseY + Math.sin(ratio * Math.PI * 2 + phase) * amplitude;
          if (step === 0) context.moveTo(sx, sy);
          else context.lineTo(sx, sy);
        }

        context.stroke();
      }

      if (pointer.inside) {
        context.strokeStyle = `rgba(${amberRgb}, 0.28)`;
        context.setLineDash([2, 6]);
        context.beginPath();
        context.moveTo(px, 0);
        context.lineTo(px, height);
        context.moveTo(0, py);
        context.lineTo(width, py);
        context.stroke();
        context.setLineDash([]);
      }

      const pulse = reduced ? 0 : Math.sin(time * 0.0014) * 1.5;
      context.strokeStyle = `rgba(${amberRgb}, ${pointer.inside ? 0.5 : 0.2})`;
      context.beginPath();
      context.arc(px, py, 10 + pulse, 0, Math.PI * 2);
      context.stroke();

      context.fillStyle = `rgba(${amberRgb}, ${pointer.inside ? 0.95 : 0.4})`;
      context.beginPath();
      context.arc(px, py, 2.2, 0, Math.PI * 2);
      context.fill();
    };

    const refreshRect = () => {
      cachedRect = canvas.getBoundingClientRect();
      rectDirty = false;
      return cachedRect;
    };

    const resize = () => {
      const rect = refreshRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (rect.width === width && rect.height === height && dpr === currentDpr) return;
      width = rect.width;
      height = rect.height;
      currentDpr = dpr;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
      updateReadout();
    };

    const loop = (time: number) => {
      const delta = lastTime ? Math.min(48, Math.max(1, time - lastTime)) : 16;
      lastTime = time;

      const easing = Math.min(1, delta / 180);
      pointer.x += (pointer.targetX - pointer.x) * easing;
      pointer.y += (pointer.targetY - pointer.y) * easing;

      draw(time);

      if (time - lastReadout > 110) {
        lastReadout = time;
        updateReadout();
      }

      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || reduced || !visible || document.hidden) return;
      lastTime = 0;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerEnter = () => {
      refreshRect();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = rectDirty || !cachedRect ? refreshRect() : cachedRect;
      if (!rect.width || !rect.height) return;
      pointer.targetX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointer.targetY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      pointer.inside = true;

      if (reduced) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        draw(0);
        updateReadout();
      }
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      if (reduced) draw(0);
    };

    const onScroll = () => {
      rectDirty = true;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onReducedChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      if (reduced) {
        stop();
        draw(0);
        updateReadout();
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(canvas);

    canvas.addEventListener("pointerenter", onPointerEnter);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedQuery.addEventListener("change", onReducedChange);

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointerenter", onPointerEnter);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <div className="relative flex h-full min-h-[440px] flex-col border border-line bg-console">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <span className="mono-label flex items-center gap-2 text-muted">
          <span className="status-dot motion-reduce:after:hidden" aria-hidden="true" />
          Fig. 01 — Campo reactivo
        </span>
        <span
          ref={readoutRef}
          aria-hidden="true"
          className="font-mono text-[10px] tracking-[0.12em] text-muted/85 tabular-nums"
        >
          X 000 / Y 000
        </span>
      </div>

      <div className="relative min-h-[250px] flex-1">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full touch-pan-y"
        />

        <span aria-hidden="true" className="absolute left-3 top-3 h-3 w-3 border-l border-t border-amber/30" />
        <span aria-hidden="true" className="absolute right-3 top-3 h-3 w-3 border-r border-t border-amber/30" />
        <span aria-hidden="true" className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-amber/30" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-amber/30" />

        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80">
          Mueve el cursor / toca la retícula
        </span>
      </div>

      <div className="border-t border-line bg-ink/75 p-4 font-mono text-[11px] leading-relaxed text-bone/85">
        <div className="flex items-center justify-between text-muted">
          <span>jlm@lab:~$</span>
          <span className="text-amber">● live</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <p>
            <span className="text-amber">$</span> stack --surface
          </p>
          <p className="flex gap-3">
            <span className="w-16 shrink-0 text-muted">web</span>
            <span className="min-w-0">typescript · javascript · php · sql · react · sass · tailwind</span>
          </p>
          <p className="flex gap-3">
            <span className="w-16 shrink-0 text-muted">design</span>
            <span className="min-w-0">ui/ux · illustrator · photoshop · blender 3d</span>
          </p>
          <p className="flex gap-3">
            <span className="w-16 shrink-0 text-muted">systems</span>
            <span className="min-w-0">c++20 · rust · kotlin · tauri · vulkan · dx12</span>
          </p>
          <p className="flex gap-3">
            <span className="w-16 shrink-0 text-muted">agents</span>
            <span className="min-w-0">workflows · specs · human review</span>
          </p>
          <p className="terminal-caret text-muted">ready</p>
        </div>
      </div>
    </div>
  );
}
