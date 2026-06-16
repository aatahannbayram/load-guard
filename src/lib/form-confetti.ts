import type { Options as ConfettiOptions } from "canvas-confetti";

/** Celebratory confetti after a successful public form submission. */
export async function fireFormConfetti() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const confetti = (await import("canvas-confetti")).default;

  const brand = ["#e8554e", "#dc2626", "#2563eb", "#1d4ed8", "#fbbf24", "#fef3c7", "#ffffff"];

  const burst = (options: ConfettiOptions) =>
    confetti({
      disableForReducedMotion: true,
      colors: brand,
      ticks: 220,
      gravity: 1.05,
      scalar: 1.05,
      ...options,
    });

  burst({
    particleCount: 90,
    spread: 72,
    startVelocity: 42,
    origin: { x: 0.5, y: 0.58 },
  });

  burst({
    particleCount: 55,
    angle: 58,
    spread: 52,
    startVelocity: 38,
    origin: { x: 0.12, y: 0.62 },
  });

  burst({
    particleCount: 55,
    angle: 122,
    spread: 52,
    startVelocity: 38,
    origin: { x: 0.88, y: 0.62 },
  });

  window.setTimeout(() => {
    burst({
      particleCount: 45,
      spread: 110,
      startVelocity: 28,
      origin: { x: 0.5, y: 0.45 },
      shapes: ["circle", "square"],
    });
  }, 280);
}
