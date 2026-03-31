const galleryPieces = [
  {
    title: "The Gilded Dawn",
    artist: "Elena Marceau",
    year: "2024",
    medium: "Oil on linen",
    size: "48 × 60 in",
    tone: "Warm amber, ivory, and antique gold",
    description:
      "A luminous study of first light spilling across a quiet estate, framed with the elegance of old-world portraiture.",
    accent: "from-amber-200 via-yellow-100 to-stone-50",
  },
  {
    title: "Velvet Nocturne",
    artist: "Lucien Vale",
    year: "2023",
    medium: "Mixed media on canvas",
    size: "54 × 42 in",
    tone: "Midnight blue, plum, and silver leaf",
    description:
      "A moody composition that evokes a candlelit salon, where shadow and shimmer move in graceful conversation.",
    accent: "from-slate-900 via-indigo-950 to-violet-900",
  },
  {
    title: "The Marble Garden",
    artist: "Isabelle Renard",
    year: "2025",
    medium: "Acrylic and gold pigment",
    size: "36 × 48 in",
    tone: "Pearl, sage, and gilded green",
    description:
      "An elegant botanical tableau inspired by formal gardens, with sculptural forms and a serene, stately rhythm.",
    accent: "from-emerald-100 via-emerald-50 to-stone-100",
  },
  {
    title: "Crown of Silence",
    artist: "Adrian Beaumont",
    year: "2022",
    medium: "Charcoal and graphite",
    size: "40 × 50 in",
    tone: "Charcoal, smoke, and soft pearl",
    description:
      "A restrained portrait of stillness and poise, where every line feels deliberate and every pause intentional.",
    accent: "from-zinc-900 via-stone-800 to-neutral-700",
  },
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero panel">
        <div className="badge">Regal Gallery Walkthrough</div>
        <h1>Step into a curated gallery of distinguished works</h1>
        <p className="lede">
          Explore available pieces through a refined, interactive experience designed to feel
          elegant, immersive, and timeless.
        </p>

        <div className="hero-grid">
          <article className="featured-card">
            <div className="featured-art" aria-hidden="true">
              <div className="featured-art-inner" />
            </div>
            <div className="featured-copy">
              <p className="eyebrow">Featured Collection</p>
              <h2>The Gilded Dawn</h2>
              <p>
                A luminous study of first light spilling across a quiet estate, framed with the
                elegance of old-world portraiture.
              </p>
              <div className="meta-row">
                <span>Elena Marceau</span>
                <span>Oil on linen</span>
                <span>48 × 60 in</span>
              </div>
            </div>
          </article>

          <aside className="info-card">
            <p className="eyebrow">Gallery Notes</p>
            <ul>
              <li>Swipe or click through available works below.</li>
              <li>Each piece is presented with its medium, scale, and mood.</li>
              <li>Designed with a polished palette of gold, ivory, and midnight tones.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Available Pieces</p>
            <h2>Walk the collection</h2>
          </div>
          <p className="section-copy">
            Select a work to reveal its details and atmosphere in a graceful, gallery-style view.
          </p>
        </div>

        <div className="gallery-layout">
          <div className="art-stage" aria-live="polite">
            {galleryPieces.map((piece, index) => (
              <article
                key={piece.title}
                className={`art-panel ${index === 0 ? "active" : ""}`}
              >
                <div className={`artwork ${piece.accent}`} aria-hidden="true">
                  <div className="artwork-frame">
                    <div className="artwork-glow" />
                  </div>
                </div>
                <div className="art-details">
                  <div className="art-topline">
                    <p className="eyebrow">{piece.year}</p>
                    <span>{piece.medium}</span>
                  </div>
                  <h3>{piece.title}</h3>
                  <p className="artist">By {piece.artist}</p>
                  <p>{piece.description}</p>
                  <div className="detail-grid">
                    <div>
                      <span className="detail-label">Size</span>
                      <strong>{piece.size}</strong>
                    </div>
                    <div>
                      <span className="detail-label">Palette</span>
                      <strong>{piece.tone}</strong>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="thumbnails" aria-label="Artwork selection">
            {galleryPieces.map((piece, index) => (
              <button key={piece.title} className={`thumb ${index === 0 ? "selected" : ""}`}>
                <span className={`thumb-art ${piece.accent}`} aria-hidden="true" />
                <span className="thumb-copy">
                  <strong>{piece.title}</strong>
                  <span>{piece.artist}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
