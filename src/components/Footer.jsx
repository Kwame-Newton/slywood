import styles from './Footer.module.css'

const footerLinks = {
  Shop: ['Men\'s Shoes', 'Women\'s Shoes', 'New Arrivals', 'Sale', 'Collections', 'Gift Cards'],
  Company: ['About Us', 'Careers', 'Press', 'Sustainability', 'Investors'],
  Support: ['Contact Us', 'Size Guide', 'Shipping Info', 'Returns', 'Track Order', 'FAQ'],
  Social: ['Instagram', 'Twitter / X', 'TikTok', 'YouTube', 'Pinterest'],
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top grid */}
      <div className={styles.top}>
        <div className={styles.brand}>
          <a href="#" className={styles.logo}>Nives<span>8</span></a>
          <p className={styles.tagline}>
            Performance In Every Step.<br />Engineered for those who push limits.
          </p>
          <div className={styles.socialRow}>
            {['IG', 'X', 'YT', 'TT'].map(s => (
              <a key={s} href="#" className={styles.socialIcon} aria-label={s}>{s}</a>
            ))}
          </div>
          <div className={styles.newsletter}>
            <p className={styles.newsletterLabel}>Join the movement</p>
            <div className={styles.emailRow}>
              <input
                type="email"
                placeholder="Your email address"
                className={styles.emailInput}
                aria-label="Email for newsletter"
                id="newsletter-email"
              />
              <button className={styles.emailBtn} aria-label="Subscribe">→</button>
            </div>
          </div>
        </div>

        <div className={styles.linksGrid}>
          {Object.entries(footerLinks).map(([cat, links]) => (
            <div key={cat} className={styles.linkCol}>
              <h3 className={styles.colTitle}>{cat}</h3>
              <ul className={styles.linkList}>
                {links.map(l => (
                  <li key={l}><a href="#" className={styles.link}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mid brand statement */}
      <div className={styles.bigStatement}>
        <span>WOODEAL</span><span className={styles.accent}>8</span>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <p className={styles.copy}>© 2026 Woods. All rights reserved.</p>
        <div className={styles.bottomLinks}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Preferences</a>
        </div>
        <div className={styles.payment}>
          {['VISA', 'MC', 'AMEX', 'PayPal'].map(p => (
            <span key={p} className={styles.payBadge}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
