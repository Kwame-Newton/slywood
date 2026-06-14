import styles from './Testimonial.module.css'

const testimonials = [
  {
    id: 1,
    quote: "These are far more than sneakers – they are an expression of motivation. Put them on and find a new will to push past your old limits.",
    author: "Marcus T.",
    role: "Marathon Runner",
  },
  {
    id: 2,
    quote: "The comfort, style and quality that Nives8 delivers is unmatched. I wear them everywhere – from gym to the streets.",
    author: "Amara K.",
    role: "Fitness Coach",
  },
  {
    id: 3,
    quote: "Every detail is intentional. The performance built into these shoes gives me the edge I need on race day.",
    author: "Devon R.",
    role: "Track Athlete",
  },
]

export default function Testimonial() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Reviews</p>
          <h2 className={styles.title}>What They Say</h2>
          <div className={styles.stars}>★★★★★</div>
        </div>
        <div className={styles.grid}>
          {testimonials.map(t => (
            <div key={t.id} className={styles.card}>
              <div className={styles.cardStars}>★★★★★</div>
              <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.author[0]}</div>
                <div>
                  <p className={styles.authorName}>{t.author}</p>
                  <p className={styles.authorRole}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
