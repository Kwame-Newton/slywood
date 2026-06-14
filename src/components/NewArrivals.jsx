import styles from './NewArrivals.module.css'
import ProductCard from './ProductCard'

const arrivals = [
  { id: 1, image: '/shoe4.png', name: 'Nives Blush Runner', price: '165', isNew: true },
  { id: 2, image: '/shoe1.png', name: 'Nives Ivory Classic', price: '195', isNew: true },
  { id: 3, image: '/shoe2.png', name: 'Nives Night Racer', price: '235', isNew: true },
]

export default function NewArrivals() {
  return (
    <section className={styles.section} id="new-arrivals">
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Just In</p>
            <h2 className={styles.title}>New Arrivals</h2>
          </div>
          <a href="#" className={styles.viewAll}>
            See All
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
        <div className={styles.grid}>
          {arrivals.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}
