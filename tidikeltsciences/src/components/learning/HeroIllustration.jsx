export function HeroIllustration() {
  return (
    <figure className="rounded-[8px] border border-hairline bg-surface p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
        <span className="text-sage">Fig. 01</span>
        <span>DNA Double Helix (2D)</span>
      </div>

      <div className="overflow-hidden rounded-[6px] border border-hairline bg-canvas">
        <img
          src="/media/dna-2d-helix.jpg"
          alt="2D textbook illustration of a right-handed DNA double helix showing sugar-phosphate backbones in blue and cyan with paired purine and pyrimidine bases joined by hydrogen bonds."
          width="1024"
          height="1024"
          loading="eager"
          decoding="async"
          className="block aspect-square h-auto w-full object-cover"
        />
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-2 text-[11px] text-ink-muted">
        <span>Active module: Genetics (L2)</span>
        <span className="font-mono uppercase tracking-wider text-sage">
          v1 Plate
        </span>
      </figcaption>
    </figure>
  );
}
