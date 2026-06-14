import styles from './ProductCard.module.css'

export default function ProductCard({ image, name, price, tag, isNew }) {
  return (
    <div className={styles.card}>
      <div className={styles.imgWrap}>
        {isNew && <span className={styles.newBadge}>NEW</span>}
        {tag && <span className={styles.tag}>{tag}</span>}
        <img src={image} alt={name} className={styles.img} />
        <div className={styles.quickAdd}>
          <button className={styles.quickBtn}>Quick Add +</button>
        </div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>GH₵{price}</span>
          <button className={styles.wishBtn} aria-label="Wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
