import styles from './CollectionBanner.module.css'

export default function CollectionBanner() {
  return (
    <section className={styles.section} id="collection">
      <div className={styles.inner}>
        {/* Left: Tan/editorial card */}
        <div className={styles.editorialCard}>
          <div className={styles.editorialBg} />
          <div className={styles.editorialContent}>
            <p className={styles.eyebrow}>Limited Drop</p>
            <h2 className={styles.editorialTitle}>Built For<br />The Bold</h2>
            <a href="#" className={styles.ctaLight}>
              Shop Bold
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
          <img src="/shoe3.png" alt="Bold shoe editorial" className={styles.editorialShoe} />
        </div>

        {/* Right: Women's collection dark card */}
        <div className={styles.womensCard}>
          <img src="/womens.png" alt="Women's collection" className={styles.womensBg} />
          <div className={styles.womensOverlay} />
          <div className={styles.womensContent}>
            <p className={styles.womensEyebrow}>Exclusive</p>
            <h2 className={styles.womensTitle}>Women's<br />Collection</h2>
            <a href="#" className={styles.ctaDark}>
              Explore
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
