import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

function Hero({ title, subtitle, buttonText, buttonLink }) {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        {buttonText && (
          <Link to={buttonLink || '/about'} className={styles.btn}>
            {buttonText}
          </Link>
        )}
      </div>
    </section>
  )
}

export default Hero
