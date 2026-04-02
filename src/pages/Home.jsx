import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import styles from './Home.module.css'

const products = [
  { id: 1, name: '有机蔬菜', desc: '无农药、无化肥，自然生长的新鲜蔬菜', icon: '🥬' },
  { id: 2, name: '优质水果', desc: '精选果园直供，营养丰富口感佳', icon: '🍎' },
  { id: 3, name: '绿色粮油', desc: '天然谷物压榨，健康生活之选', icon: '🌾' },
  { id: 4, name: '生态养殖', desc: '自然放养，绿色饲料，品质保障', icon: '🐔' },
]

const stats = [
  { number: '50,000+', label: '亩种植基地' },
  { number: '200+', label: '产品种类' },
  { number: '1,000+', label: '合作客户' },
  { number: '20', label: '年行业经验' },
]

function Home() {
  return (
    <div>
      <Hero
        title="SPA农业有限公司"
        subtitle="专注绿色有机农业二十年，从田间到餐桌，守护您和家人的健康"
        buttonText="了解更多"
        buttonLink="/about"
      />

      {/* 公司简介 */}
      <section className={`section ${styles.intro}`}>
        <div className="container">
          <h2 className="section-title">关于SPA农业</h2>
          <p className="section-subtitle">绿色、有机、健康 —— 我们的不懈追求</p>
          <div className={styles.introContent}>
            <p>
              SPA农业有限公司成立于2005年，是一家集有机种植、生态养殖、农产品加工与销售为一体的现代化农业企业。
              公司拥有超过50,000亩的绿色种植基地，坚持"从源头把控品质"的理念，为千万家庭提供安全、健康、优质的农产品。
            </p>
          </div>
        </div>
      </section>

      {/* 核心产品 */}
      <section className={`section ${styles.productsSection}`}>
        <div className="container">
          <h2 className="section-title">核心产品</h2>
          <p className="section-subtitle">四大产品线，满足您的多样需求</p>
          <div className={styles.productGrid}>
            {products.map((p) => (
              <Link to="/products" key={p.id} className={styles.productCard}>
                <span className={styles.productIcon}>{p.icon}</span>
                <h3 className={styles.productName}>{p.name}</h3>
                <p className={styles.productDesc}>{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 数据亮点 */}
      <section className={`section ${styles.statsSection}`}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <div className={styles.statNumber}>{s.number}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
