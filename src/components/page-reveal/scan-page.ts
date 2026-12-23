const containers = "section, article, aside, [data-scan-container]";
const text = "h1,h2,h3,h4,h5,h6,p,label";
const content = `${text},img,input,textarea,select,button,a,svg.lucide,[data-scan]`;
const glyphs = [31599, 23530, 10450, 17473, 11114, 31727].map((mask) => {
  const pixels = [];
  for (let bit = 0; bit < 15; bit++) {
    if (mask & (1 << bit))
      pixels.push({ x: (bit % 3) * 2, y: Math.floor(bit / 3) * 2 });
  }
  return pixels;
});

export function scanPage(page: HTMLElement) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !Element.prototype.animate || page.matches(":focus-within"))
    return;

  const width = window.innerWidth;
  const height = window.innerHeight;
  const range = document.createRange();
  const measurements = [];
  let left = width,
    top = height,
    right = 0,
    bottom = 0;

  // Finish layout reads before starting any clip animations.
  for (const element of page.querySelectorAll(`${containers},${content}`)) {
    if (
      element.closest("[data-scan-skip], [data-scan-skip-hide]") ||
      element.parentElement?.closest(content)
    )
      continue;
    const rect = element.getBoundingClientRect();
    if (
      !rect.width ||
      !rect.height ||
      rect.bottom <= 0 ||
      rect.top >= height ||
      rect.right <= 0 ||
      rect.left >= width
    )
      continue;

    const shell = element.matches(containers);
    // Short headings and labels often occupy a full grid column.
    let bounds = rect;
    if (element.matches(text)) {
      range.selectNodeContents(element);
      const line = range.getBoundingClientRect();
      if (line.width) bounds = line;
    }
    const delay = shell ? 0 : 260 + Math.max(0, rect.top / height) * 240;
    const band = Math.min(shell ? 20 : 60, bounds.width * 0.35);
    measurements.push({ element, rect, bounds, band, delay, shell });
    left = Math.min(left, bounds.left);
    top = Math.min(top, bounds.top);
    right = Math.max(right, bounds.right);
    bottom = Math.max(bottom, bounds.bottom);
  }
  if (!measurements.length) return;

  // Keep the original viewport coordinates and allow for the final 6x10 glyph.
  left = Math.max(0, Math.floor(left));
  top = Math.max(0, Math.floor(top));
  canvas.width = Math.max(0, Math.min(width, Math.ceil(right) + 6) - left);
  canvas.height = Math.max(0, Math.min(height, Math.ceil(bottom) + 10) - top);
  canvas.style.left = `${left}px`;
  canvas.style.top = `${top}px`;
  ctx.translate(-left, -top);
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "pointer-events-none fixed z-50";
  document.body.append(canvas);

  const targets = measurements.map(
    ({ element, rect, bounds, band, delay, shell }) => {
      const duration = shell ? 260 : 740;
      const animation = element.animate(
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
        { duration, delay, fill: "backwards" },
      );
      return {
        animation,
        delay,
        duration,
        rect,
        bounds,
        band,
        opacity: shell ? 0.35 : 0.85,
      };
    },
  );

  const controller = new AbortController();
  page.setAttribute("data-scan-active", "");
  let frame = 0;
  function stop() {
    page.removeAttribute("data-scan-active");
    controller.abort();
    cancelAnimationFrame(frame);
    targets.forEach(({ animation }) => animation.cancel());
    targets.length = 0;
    canvas.remove();
    canvas.width = 0;
  }
  for (const event of [
    "pointerdown",
    "keydown",
    "focusin",
    "scroll",
    "resize",
  ]) {
    window.addEventListener(event, stop, {
      capture: true,
      signal: controller.signal,
    });
  }

  const draw = (time: number) => {
    if (!page.isConnected) return stop();
    ctx.clearRect(left, top, canvas.width, canvas.height);
    let active = false;
    for (const {
      animation,
      delay,
      duration,
      rect,
      bounds,
      band,
      opacity,
    } of targets) {
      // The clips are linear. Read their clock without allocating a timing object per frame.
      const state = animation.playState;
      if (state === "finished" || state === "idle") continue;
      active = true;
      const timeMs = animation.currentTime;
      if (typeof timeMs !== "number" || timeMs <= delay) continue;
      const progress = (timeMs - delay) / duration;
      const edge = rect.left + progress * rect.width;

      const right = Math.min(bounds.right, edge + band);
      const bottom = Math.min(height, bounds.bottom);
      for (let x = Math.max(0, bounds.left, edge); x < right; x += 7) {
        ctx.globalAlpha = opacity * (1 - (x - edge) / band);
        for (let y = Math.max(0, bounds.top); y < bottom; y += 10) {
          const seed = Math.floor(x / 7 + y + time / 60);
          const glyph = glyphs[seed % glyphs.length];
          ctx.fillStyle = seed % 2 ? "#1179ed" : "#20c9ad";
          for (const pixel of glyph) {
            ctx.fillRect(x + pixel.x, y + pixel.y, 1.6, 1.6);
          }
        }
      }
    }
    if (!active) return stop();
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return stop;
}
