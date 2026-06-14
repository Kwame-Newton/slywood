import styles from './SmallGrid.module.css'

const items = [
  { id: 1, image: '/shoe1.png', label: 'Cloud Runner', category: 'Men\'s' },
  { id: 2, image: '/shoe2.png', label: 'Shadow Pro', category: 'Men\'s' },
  { id: 3, image: '/shoe3.png', label: 'Terra Boost', category: 'Unisex' },
  { id: 4, image: '/shoe4.png', label: 'Aero Flow', category: 'Women\'s' },
]

export default function SmallGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Shop by Style</p>
          <h2 className={styles.title}>Quick Picks</h2>
        </div>
        <div className={styles.grid}>
          {items.map(item => (
            <a href="#" key={item.id} className={styles.tile}>
              <div className={styles.imgWrap}>
                <img src={item.image} alt={item.label} className={styles.img} />
              </div>
              <div className={styles.info}>
                <span className={styles.cat}>{item.category}</span>
                <span className={styles.name}>{item.label}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
