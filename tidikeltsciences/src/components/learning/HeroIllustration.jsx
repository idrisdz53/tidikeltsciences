const BASE_PAIR_RUNGS = [
  { y: 53.3, x1: 112.0, x2: 168.0, color: '#DFC072' },
  { y: 70.7, x1: 91.5, x2: 188.5, color: '#78C7E8' },
  { y: 88.0, x1: 84.0, x2: 196.0, color: '#DFC072' },
  { y: 105.3, x1: 91.5, x2: 188.5, color: '#78C7E8' },
  { y: 122.7, x1: 112.0, x2: 168.0, color: '#DFC072' },
  { y: 157.3, x1: 112.0, x2: 168.0, color: '#78C7E8' },
  { y: 174.7, x1: 91.5, x2: 188.5, color: '#DFC072' },
  { y: 192.0, x1: 84.0, x2: 196.0, color: '#78C7E8' },
  { y: 209.3, x1: 91.5, x2: 188.5, color: '#DFC072' },
  { y: 226.7, x1: 112.0, x2: 168.0, color: '#78C7E8' },
];

export function HeroIllustration() {
  return (
    <figure className="rounded-[8px] border border-hairline bg-surface p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
        <span className="text-sage">Fig. 01</span>
        <span>Double Helix Schematic</span>
      </div>

      <div className="rounded-[6px] border border-hairline bg-canvas p-3">
        <svg
          viewBox="0 0 280 280"
          role="img"
          aria-labelledby="hero-dna-title hero-dna-desc"
          className="mx-auto block h-auto w-full max-w-[300px]"
        >
          <title id="hero-dna-title">Stylized DNA double helix schematic</title>
          <desc id="hero-dna-desc">
            Minimal academic diagram of two intertwined DNA strands connected by
            paired horizontal rungs.
          </desc>

          {/* Subtle Scientific Plate Guides */}
          <line
            x1="140"
            y1="20"
            x2="140"
            y2="260"
            stroke="#1E3A66"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <line x1="40" y1="88" x2="240" y2="88" stroke="#1E3A66" strokeWidth="0.75" />
          <line x1="40" y1="140" x2="240" y2="140" stroke="#1E3A66" strokeWidth="0.75" />
          <line x1="40" y1="192" x2="240" y2="192" stroke="#1E3A66" strokeWidth="0.75" />

          {/* Corner Registration Marks */}
          <path d="M22 30 V22 H30" fill="none" stroke="#1E3A66" strokeWidth="1" />
          <path d="M250 22 H258 V30" fill="none" stroke="#1E3A66" strokeWidth="1" />
          <path d="M22 250 V258 H30" fill="none" stroke="#1E3A66" strokeWidth="1" />
          <path d="M250 258 H258 V250" fill="none" stroke="#1E3A66" strokeWidth="1" />

          {/* Base-Pair Rungs */}
          <g>
            {BASE_PAIR_RUNGS.map((rung) => (
              <g key={rung.y}>
                <line
                  x1={rung.x1}
                  y1={rung.y}
                  x2={rung.x2}
                  y2={rung.y}
                  stroke={rung.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx={140} cy={rung.y} r="2" fill="#040D21" stroke={rung.color} strokeWidth="1" />
              </g>
            ))}
          </g>

          {/* Back Segments of the Twist */}
          <path
            d="M 140.00 36.00 L 132.69 40.33 L 125.51 44.67 L 118.57 49.00 L 112.00 53.33 L 105.91 57.67 L 100.40 62.00 L 95.57 66.33 L 91.50 70.67 L 88.26 75.00 L 85.91 79.33 L 84.48 83.67 L 84.00 88.00 L 84.48 92.33 L 85.91 96.67 L 88.26 101.00 L 91.50 105.33 L 95.57 109.67 L 100.40 114.00 L 105.91 118.33 L 112.00 122.67 L 118.57 127.00 L 125.51 131.33 L 132.69 135.67 L 140.00 140.00"
            fill="none"
            stroke="#78C7E8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 140.00 140.00 L 132.69 144.33 L 125.51 148.67 L 118.57 153.00 L 112.00 157.33 L 105.91 161.67 L 100.40 166.00 L 95.57 170.33 L 91.50 174.67 L 88.26 179.00 L 85.91 183.33 L 84.48 187.67 L 84.00 192.00 L 84.48 196.33 L 85.91 200.67 L 88.26 205.00 L 91.50 209.33 L 95.57 213.67 L 100.40 218.00 L 105.91 222.33 L 112.00 226.67 L 118.57 231.00 L 125.51 235.33 L 132.69 239.67 L 140.00 244.00"
            fill="none"
            stroke="#5CA8FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle Navy Gap Halo at Crossover Node */}
          <circle cx="140" cy="140" r="6" fill="#040D21" />

          {/* Front Segments of the Twist */}
          <path
            d="M 140.00 36.00 L 147.31 40.33 L 154.49 44.67 L 161.43 49.00 L 168.00 53.33 L 174.09 57.67 L 179.60 62.00 L 184.43 66.33 L 188.50 70.67 L 191.74 75.00 L 194.09 79.33 L 195.52 83.67 L 196.00 88.00 L 195.52 92.33 L 194.09 96.67 L 191.74 101.00 L 188.50 105.33 L 184.43 109.67 L 179.60 114.00 L 174.09 118.33 L 168.00 122.67 L 161.43 127.00 L 154.49 131.33 L 147.31 135.67 L 140.00 140.00"
            fill="none"
            stroke="#5CA8FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 140.00 140.00 L 147.31 144.33 L 154.49 148.67 L 161.43 153.00 L 168.00 157.33 L 174.09 161.67 L 179.60 166.00 L 184.43 170.33 L 188.50 174.67 L 191.74 179.00 L 194.09 183.33 L 195.52 187.67 L 196.00 192.00 L 195.52 196.33 L 194.09 200.67 L 191.74 205.00 L 188.50 209.33 L 184.43 213.67 L 179.60 218.00 L 174.09 222.33 L 168.00 226.67 L 161.43 231.00 L 154.49 235.33 L 147.31 239.67 L 140.00 244.00"
            fill="none"
            stroke="#78C7E8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Strand Node Markers */}
          <circle cx="140" cy="36" r="4" fill="#5CA8FF" />
          <circle cx="140" cy="140" r="3.5" fill="#DFC072" />
          <circle cx="140" cy="244" r="4" fill="#78C7E8" />

          {BASE_PAIR_RUNGS.map((rung) => {
            const topHalf = rung.y < 140;
            return (
              <g key={`nodes-${rung.y}`}>
                <circle
                  cx={rung.x1}
                  cy={rung.y}
                  r="3"
                  fill={topHalf ? '#78C7E8' : '#5CA8FF'}
                />
                <circle
                  cx={rung.x2}
                  cy={rung.y}
                  r="3"
                  fill={topHalf ? '#5CA8FF' : '#78C7E8'}
                />
              </g>
            );
          })}

          {/* Minimal Antiparallel Directional Labels */}
          <text
            x="116"
            y="29"
            fill="#78C7E8"
            fontSize="10"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            5&apos;
          </text>
          <text
            x="154"
            y="29"
            fill="#5CA8FF"
            fontSize="10"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            3&apos;
          </text>
          <text
            x="116"
            y="260"
            fill="#5CA8FF"
            fontSize="10"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            5&apos;
          </text>
          <text
            x="154"
            y="260"
            fill="#78C7E8"
            fontSize="10"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            3&apos;
          </text>
        </svg>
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
