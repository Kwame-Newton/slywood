import { useState } from 'react'
import styles from './FAQ.module.css'

const faqs = [
  { q: 'What sizes are available?', a: 'We offer sizes from US 5 to US 15 for Men and US 4 to US 13 for Women, including half sizes for most styles.' },
  { q: 'Do you offer free shipping?', a: 'Yes! Free standard shipping on all orders over GH₵150. Express and next-day shipping options are also available at checkout.' },
  { q: 'What is the return policy?', a: 'We offer 30-day hassle-free returns. Items must be in original condition and packaging. Return shipping is free for US customers.' },
  { q: 'Are the shoes true to size?', a: 'Most Nives8 models run true to size. Check individual product pages for specific fit guidance and size recommendations.' },
  { q: 'How do I care for my sneakers?', a: 'We recommend spot cleaning with a damp cloth and mild soap. Avoid machine washing. Air dry away from direct sunlight.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>Support</p>
          <h2 className={styles.title}>Know More<br />About Us</h2>
          <p className={styles.body}>
            Have questions about our products, shipping or returns? We've got you covered. Reach out anytime.
          </p>
          <a href="#" className={styles.cta}>Contact Us</a>
        </div>
        <div className={styles.right}>
          {faqs.map((f, i) => (
            <div key={i} className={`${styles.item} ${open === i ? styles.itemOpen : ''}`}>
              <button
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                id={`faq-q-${i}`}
              >
                <span>{f.q}</span>
                <span className={styles.icon}>{open === i ? '−' : '+'}</span>
              </button>
              <div
                className={styles.answer}
                aria-labelledby={`faq-q-${i}`}
                style={{ maxHeight: open === i ? '200px' : '0' }}
              >
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
