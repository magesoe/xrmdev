import { useEffect, useRef } from 'react';

export function Wave() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const points = Array.from({ length: 1300 }, () => [
      Math.random(),
      Math.random() * 2 - 1,
      Math.random(),
    ]);
    let frame = 0,
      last = 0,
      visible = false;
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (!ctx || now - last < 32) return;
      last = now;
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.fillStyle = '#d6fffb';
      for (const [seed, t, r] of points) {
        const x = (seed + now * 0.000013 * (r + 0.4)) % 1;
        // Scatter more widely around the two crests on the right.
        const crest = Math.exp(-(((x - 0.81 + t * 0.06) / 0.146) ** 2));
        const y =
          0.744 +
          0.07 * Math.sin(x * 7.4 - 0.35) -
          0.365 * crest +
          t * (0.02 + 0.22 * crest + 0.05 * x);
        ctx.globalAlpha =
          (0.2 + 0.6 * x) * (0.5 + 0.5 * Math.sin(seed * 100 + now * 0.002));
        ctx.beginPath();
        ctx.arc(x * el.width, y * el.height, r * 1.7, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <div className="wave" aria-hidden="true">
      <img src="./wave.webp" alt="" />
      <canvas ref={canvas} width="1800" height="1060" />
    </div>
  );
}
