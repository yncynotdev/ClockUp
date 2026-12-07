import type { ShallowRef } from "vue";

/**
 * Tracks pointer coordinates relative to a container and sets `--mx` / `--my` CSS variables
 * so dot-matrix backgrounds can render a smooth cursor glow without triggering Vue re-renders.
 */
export function useCursorGlow(target: Readonly<ShallowRef<HTMLElement | null>>) {
  const active = ref(false);

  let lastClientX = 0;
  let lastClientY = 0;
  let rafId = 0;

  function flush() {
    rafId = 0;
    const el = target.value;
    if (!el || !active.value) return;

    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${lastClientX - rect.left}px`);
    el.style.setProperty("--my", `${lastClientY - rect.top}px`);
  }

  function scheduleUpdate() {
    if (!rafId) {
      rafId = requestAnimationFrame(flush);
    }
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    lastClientX = event.clientX;
    lastClientY = event.clientY;
    active.value = true;
    scheduleUpdate();
  }

  function onPointerLeave() {
    active.value = false;
  }

  function onScroll() {
    if (active.value) {
      scheduleUpdate();
    }
  }

  onMounted(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.addEventListener("scroll", onScroll, { passive: true });
  });

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", onScroll);
    if (rafId) cancelAnimationFrame(rafId);
  });

  return {
    active,
    onPointerMove,
    onPointerLeave,
  };
}
