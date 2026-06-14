import styles from './MostPopular.module.css'
import ProductCard from './ProductCard'

const products = [
  { id: 1, image: '/shoe1.png', name: 'Nives Cloud Runner', price: '189', tag: 'BEST SELLER' },
  { id: 2, image: '/shoe2.png', name: 'Nives Shadow Pro', price: '219', isNew: true },
  { id: 3, image: '/shoe3.png', name: 'Nives Terra Boost', price: '249', tag: 'HOT' },
  { id: 4, image: '/shoe4.png', name: 'Nives Aero Flow', price: '175', isNew: true },
]

export default function MostPopular() {
  return (
    <section className={styles.section} id="popular">
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Featured</p>
            <h2 className={styles.title}>Most Popular</h2>
          </div>
          <a href="#" className={styles.viewAll}>
            View All
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
        <div className={styles.grid}>
          {products.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}
