import styles from './EditorialStrips.module.css'

export default function EditorialStrips() {
  return (
    <section className={styles.section}>
      {/* Strip 1: Attention, Not Subtle - Cyan */}
      <div className={styles.attentionStrip}>
        <div className={styles.attentionContent}>
          <p className={styles.eyebrow}>Statement Piece</p>
          <h2 className={styles.attentionTitle}>Attention,<br />Not Subtle</h2>
          <a href="#" className={styles.ctaBlack}>
            Shop Bold
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
        <div className={styles.attentionShoe}>
          <img src="/shoe3.png" alt="Statement sneaker" className={styles.shoeImg} />
          <div className={styles.rotatingText}>
            <svg viewBox="0 0 200 200" className={styles.svgCircle}>
              <defs>
                <path id="circle" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"/>
              </defs>
              <text fontSize="13" fontWeight="700" letterSpacing="8" fill="rgba(0,0,0,0.5)">
                <textPath href="#circle">NIVES8 · BOLD · PERFORMANCE · </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Strip 2: Outdoor wide image */}
      <div className={styles.outdoorStrip}>
        <img src="/womens.png" alt="Outdoor performance lifestyle" className={styles.outdoorImg} />
        <div className={styles.outdoorOverlay} />
        <div className={styles.outdoorContent}>
          <h2 className={styles.outdoorTitle}>Made For<br />The Street of Accra</h2>
          <a href="#" className={styles.ctaWhite}>Explore Range</a>
        </div>
      </div>
    </section>
  )
}
