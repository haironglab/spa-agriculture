import { useState } from 'react'
import styles from './Products.module.css'

const categories = [
  { id: 'all', name: '全部' },
  { id: 'vegetable', name: '有机蔬菜' },
  { id: 'fruit', name: '优质水果' },
  { id: 'grain', name: '绿色粮油' },
  { id: 'livestock', name: '生态养殖' },
]

const products = [
  { id: 1, name: '有机西红柿', category: 'vegetable', desc: '自然成熟，口感鲜美，富含番茄红素', color: '#e74c3c' },
  { id: 2, name: '有机黄瓜', category: 'vegetable', desc: '清脆爽口，纯天然无农药种植', color: '#27ae60' },
  { id: 3, name: '有机生菜', category: 'vegetable', desc: '新鲜采摘，富含多种维生素', color: '#2ecc71' },
  { id: 4, name: '有机胡萝卜', category: 'vegetable', desc: '甘甜可口，富含β-胡萝卜素', color: '#e67e22' },
  { id: 5, name: '红富士苹果', category: 'fruit', desc: '精选优质果园，甜脆多汁', color: '#c0392b' },
  { id: 6, name: '阳光甜橙', category: 'fruit', desc: '阳光充足自然甜，维C丰富', color: '#f39c12' },
  { id: 7, name: '有机蓝莓', category: 'fruit', desc: '花青素之王，天然抗氧化', color: '#8e44ad' },
  { id: 8, name: '新鲜草莓', category: 'fruit', desc: '奶香草莓，颗颗精选', color: '#e74c3c' },
  { id: 9, name: '有机大米', category: 'grain', desc: '东北黑土地种植，颗粒饱满', color: '#f1c40f' },
  { id: 10, name: '冷榨菜籽油', category: 'grain', desc: '物理冷榨工艺，保留天然营养', color: '#d4a373' },
  { id: 11, name: '有机杂粮', category: 'grain', desc: '五谷杂粮组合，均衡营养', color: '#8d6e63' },
  { id: 12, name: '散养土鸡', category: 'livestock', desc: '林下散养180天，肉质紧实鲜美', color: '#e67e22' },
  { id: 13, name: '生态鸡蛋', category: 'livestock', desc: '散养母鸡所产，营养价值高', color: '#f5cba7' },
  { id: 14, name: '生态猪肉', category: 'livestock', desc: '绿色饲料喂养，肉质鲜嫩', color: '#ec7063' },
]

function Products() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? products
    : products.filter((p) => p.category === active)

  return (
    <div>
      <section className={`section ${styles.productsSection}`}>
        <div className="container">
          <h1 className="section-title">产品中心</h1>
          <p className="section-subtitle">绿色有机，品质之选</p>

          <div className={styles.tabs}>
            {categories.map((c) => (
              <button
                key={c.id}
                className={`${styles.tab} ${active === c.id ? styles.tabActive : ''}`}
                onClick={() => setActive(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filtered.map((p) => (
              <div key={p.id} className={styles.card}>
                <div
                  className={styles.cardImage}
                  style={{ background: `linear-gradient(135deg, ${p.color}33, ${p.color}66)` }}
                >
                  <span className={styles.cardEmoji}>
                    {p.category === 'vegetable' ? '🥬' :
                     p.category === 'fruit' ? '🍎' :
                     p.category === 'grain' ? '🌾' : '🐔'}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardName}>{p.name}</h3>
                  <p className={styles.cardDesc}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Products
