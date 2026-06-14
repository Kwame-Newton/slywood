import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg}>
        
        <img src="/hero_banner.png" alt="Performance sneakers hero" className={styles.bgImg} />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <div className={styles.tag}>New Season 2026</div>
        <h1 className={styles.headline}>
          Performance<br />In Every Step
        </h1>
        <p className={styles.sub}>
          Engineered for athletes. Designed for everyone.
        </p>
        <div className={styles.ctas}>
          <a href="#popular" className={styles.ctaPrimary}>
            Shop Now
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
          <a href="#collection" className={styles.ctaSecondary}>
            Explore Collections
          </a>
        </div>
      </div>

      <div className={styles.tickerWrap}>
        <div className={styles.ticker}>
          {['New Arrivals', 'Free Shipping Over GH₵150', 'Men\'s Collection', 'Women\'s Collection', 'Limited Edition Drops', 'New Arrivals', 'Free Shipping Over GH₵150', 'Men\'s Collection', 'Women\'s Collection', 'Limited Edition Drops'].map((t, i) => (
            <span key={i}>{t} &nbsp;&nbsp;·&nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

<div className={styles.tickerWrap1}>
        <div className={styles.ticker1}>
          <span>Discount for customers that purchase through website for the next 3 month</span>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
