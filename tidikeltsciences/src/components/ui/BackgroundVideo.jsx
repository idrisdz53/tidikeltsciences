/**
 * Subtle ambient DNA background video blended into the warm ivory canvas.
 * Putting `mix-blend-multiply` directly on the fixed `<video>` inside MainLayout's
 * `isolate` stacking context blends the inverted grayscale DNA directly onto #F8F6F0.
 */
export function BackgroundVideo() {
  return (
    <video
      aria-hidden="true"
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover opacity-[0.18] mix-blend-multiply motion-reduce:hidden [filter:grayscale(1)_invert(1)_contrast(1.35)_brightness(1.12)]"
    >
      <source src="/media/dna-background.mp4" type="video/mp4" />
    </video>
  );
}
