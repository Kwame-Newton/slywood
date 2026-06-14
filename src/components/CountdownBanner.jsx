import { useState, useEffect, useRef } from 'react'
import styles from './CountdownBanner.module.css'

function useCountdown(targetDate) {
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 })

  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate) - new Date()
      if (diff <= 0) return
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return time
}

export default function CountdownBanner() {
  const target = '2026-07-01T00:00:00Z'
  const { days, hours, mins, secs } = useCountdown(target)

  return (
    <section className={styles.section}>
      <div className={styles.bgWrap}>
        <img src="/shoe1.png" alt="Nives8 launch collection" className={styles.bgShoe} />
        <div className={styles.bgGrad} />
      </div>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Exclusive Launch</p>
        <h2 className={styles.title}>WooDeal</h2>
        <p className={styles.subtitle}>The next chapter drops soon</p>
        <div className={styles.countdown} role="timer" aria-label="Countdown to launch">
          {[
            { val: days, label: 'Days' },
            { val: hours, label: 'Hrs' },
            { val: mins, label: 'Min' },
            { val: secs, label: 'Sec' },
          ].map(({ val, label }, i) => (
            <div key={label} className={styles.unit}>
              <span className={styles.num}>{String(val).padStart(2, '0')}</span>
              <span className={styles.label}>{label}</span>
              {i < 3 && <span className={styles.sep}>:</span>}
            </div>
          ))}
        </div>
        <a href="#" className={styles.cta} id="notify-btn">
          Notify Me
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </a>
      </div>
    </section>
  )
}
