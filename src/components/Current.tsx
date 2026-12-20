import { useEffect, useRef } from 'react';

// Each bend is anchored to a fraction of a section's height. Keep the bright
// crossings in the whitespace, and let the current run thin beside the text.
type Bend = [section: number, y: number, x: number, spread: number, light: number];
const course: Bend[] = [
  [0, .79, .35, .03, 0],
  [0, .87, .16, .06, .75],
  [1, .09, .025, .084, .46],
  [1, .59, .045, .09, .32],
  [1, .89, .34, .072, .59],
  [2, -.02, .72, .064, .6],
  [2, .19, .96, .08, .38],
  [2, .58, 1.02, .12, .24],
  [3, .03, .91, .08, .55],
  [3, .38, .73, .14, .32],
  [3, .68, .81, .09, .36],
  [4, .01, .56, .063, .69],
  [4, .06, .17, .08, .43],
  [4, .7, .04, .08, .4],
  [5, -.013, .29, .052, .55],
  [5, .065, .81, .08, .44],
  [5, .42, .99, .12, .28],
  [5, .9, .9, .07, .36],
  [6, .34, .72, .08, .52],
  [6, .61, .8, .12, .35],
  [7, -.04, .58, .07, .64],
  [7, .21, .025, .07, .21],
  [7, .77, .24, .07, .43],
  [7, .96, .86, .08, 0],
];

// On narrow screens the copy fills both columns. Curl along the outside
// edges instead of carrying the desktop crossings through the paragraphs.
const narrow: Bend[] = [
  [0, .84, .82, .16, 0], [1, .04, .97, .18, .46],
  [1, .62, 1.06, .17, .15], [1, .87, .92, .12, .2],
  [2, 0, .4, .07, .55], [2, .1, .01, .12, .18],
  [2, .43, -.05, .15, .15], [2, .72, .01, .09, .14],
  [2, .93, .15, .14, .26], [3, .01, .7, .08, .5],
  [3, .19, 1, .12, .25], [3, .68, 1.04, .18, .18],
  [3, .93, .48, .1, .55], [4, .1, .02, .13, .23],
  [4, .75, -.05, .12, .14], [5, 0, .48, .08, .55],
  [5, .1, .99, .16, .28], [5, .5, 1.04, .2, .3],
  [5, .92, .95, .18, .33], [6, 0, .48, .08, .49],
  [6, .23, -.04, .18, .15], [6, .76, .16, .1, .22],
  [7, 0, .93, .16, .5], [7, .62, 1.05, .22, .22],
  [7, .93, .4, .16, 0],
];

// The essay has one reading column. Weave through the illustrations on the
// right, crossing the page only in the space between chapters on phones.
function essayCourse(end: number, mobile: boolean): Bend[] {
  const path: Bend[] = [[0, .5, .8, .12, 0], [0, .78, .69, .09, .7]];
  for (let i = 1; i < end; i++) {
    const odd = i % 2 === 1;
    if (mobile) {
      const edge = odd ? .99 : .01;
      path.push(
        [i, 0, .5, .1, .62],
        [i, .13, edge, .14, .22],
        [i, .5, odd ? 1.03 : -.03, .19, .16],
        [i, .87, edge, .12, .24],
      );
    } else {
      path.push(
        [i, 0, odd ? .95 : .59, .07, .58],
        [i, .28, odd ? .77 : .83, .1, .66],
        [i, .55, odd ? .69 : .96, .14, .52],
        [i, .8, odd ? .83 : .73, .08, .7],
      );
    }
  }
  path.push(
    [end, 0, .49, .08, .52], [end, .2, .11, .07, .48],
    [end, .55, .03, .09, .25], [end, .82, .39, .075, .62],
    [end, .91, .8, .08, .4], [end, .73, 1.1, .12, 0],
  );
  return path;
}

function* paint(layer: HTMLDivElement, sections: HTMLElement[], essay: boolean) {
  const width = layer.clientWidth;
  const scale = Math.min(devicePixelRatio, 1.2, 1680 / width);
  const mobile = width <= 900;
  const path = essay ? essayCourse(sections.length - 1, mobile) : mobile ? narrow : course;
  const bends = path.map(([i, y, x, spread, light]) => {
    const section = sections[i];
    return [x * width, section.offsetTop + y * section.offsetHeight, spread * width, light];
  });
  // Split the static artwork into strips to avoid a page-sized GPU texture.
  const strips = Array.from({ length: Math.ceil(layer.clientHeight / 960) }, (_, i) => {
    const tile = document.createElement('canvas');
    tile.width = Math.round(width * scale);
    tile.height = Math.round(960 * scale);
    tile.style.top = `${960 * i}px`;
    const ctx = tile.getContext('2d', { willReadFrequently: true });
    ctx?.scale(scale, scale);
    return { tile, ctx };
  });
  // Keep the grain stable on resize and split the work over several frames.
  let deadline = performance.now() + 6;
  let seed = 31415;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  let distance = 0;
  for (let i = 0; i < bends.length - 1; i++) {
    const a = bends[Math.max(0, i - 1)], b = bends[i];
    const c = bends[i + 1], d = bends[Math.min(i + 2, bends.length - 1)];
    const length = Math.hypot(c[0] - b[0], c[1] - b[1]);
    // Catmull–Rom curve through the anchors, including width and brightness.
    for (let step = 0; step < length; step++) {
      if (step % 32 === 0 && performance.now() >= deadline) {
        yield;
        deadline = performance.now() + 6;
      }
      const t = step / length;
      const [x, y, spread, light] = b.map((v, k) => {
        const tangent = c[k] - a[k];
        const quadratic = 2 * a[k] - 5 * v + 4 * c[k] - d[k];
        const cubic = 3 * (v - c[k]) + d[k] - a[k];
        return v + .5 * t * (tangent + t * (quadratic + t * cubic));
      });
      const phase = distance++ / Math.min(width * .16, 240);
      for (let j = 0; j < (width <= 900 ? 25 : 48); j++) {
        const u = random() * 2 - 1;
        const dust = j < 4;
        const scatter = dust ? 2.9 : .17;
        const px = x + spread * (u * Math.cos(phase) + scatter * (random() - .5));
        const py = y + spread * (.58 * Math.sin(phase * .83 + u * 1.6) + scatter * (random() - .5));
        const ctx = strips[Math.floor(py / 960)]?.ctx;
        if (!ctx) continue;
        ctx.fillStyle = u < 0 ? '#77ebcd' : '#81c9ff';
        ctx.globalAlpha = light * random() * (dust ? .94 : .53);
        const size = dust ? random() * 1.9 : 1.38;
        ctx.fillRect(px, py % 960, size, size);
      }
    }
  }
  layer.replaceChildren(...strips.map(({tile}) => tile));
}

export function Current({ essay = false }: { essay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current!;
    const sections = essay
      ? Array.from(layer.parentElement!.querySelectorAll('section'))
      : ['.hero', '#factory', '.factory-practice', '.factory-design',
      '.factory-outlook', '#sessions', '.feature:not(.factory-design)', '#about']
      .map(selector => layer.parentElement!.querySelector<HTMLElement>(selector)!);
    let timer: number, frame: number;
    const cancel = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
    const observer = new ResizeObserver(() => {
      cancel();
      timer = window.setTimeout(() => {
        const drawing = paint(layer, sections, essay);
        const advance = () => {
          if (!drawing.next().done) frame = requestAnimationFrame(advance);
        };
        advance();
      }, 120);
    });
    sections.forEach(section => observer.observe(section));
    return () => {
      cancel();
      observer.disconnect();
    };
  }, [essay]);
  return <div className="current" ref={ref} aria-hidden="true" />;
}
