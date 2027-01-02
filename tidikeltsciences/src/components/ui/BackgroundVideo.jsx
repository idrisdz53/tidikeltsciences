/**
 * Ambient DNA background video matched natively to the deep navy (#040D21) canvas.
 * Kept at restrained opacity so typography and elevated cards remain crisp and legible.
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover opacity-[0.42] motion-reduce:hidden"
    >
      <source src="/media/dna-background.mp4" type="video/mp4" />
    </video>
  );
}
