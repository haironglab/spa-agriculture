import styles from './News.module.css'

const news = [
  {
    id: 1,
    category: '公司动态',
    title: 'SPA农业2024年度总结：种植面积突破五万亩',
    date: '2024-12-20',
    summary: '经过全体员工的共同努力，公司种植基地面积在2024年底正式突破50,000亩大关，标志着企业发展迈入新阶段。',
  },
  {
    id: 2,
    category: '行业资讯',
    title: '国家出台新政策支持有机农业发展',
    date: '2024-11-15',
    summary: '农业农村部近日发布《关于加快推进有机农业发展的指导意见》，明确提出到2030年全国有机农产品认证面积达到1亿亩。',
  },
  {
    id: 3,
    category: '公司动态',
    title: 'SPA农业荣获"全国绿色食品示范企业"称号',
    date: '2024-10-08',
    summary: '在第二十届中国绿色食品博览会上，SPA农业凭借卓越的产品品质和完善的质量管理体系，荣获该项殊荣。',
  },
  {
    id: 4,
    category: '公司动态',
    title: '新一代智慧农业管理系统正式上线',
    date: '2024-09-01',
    summary: '公司自主研发的智慧农业管理系统正式投入使用，实现了从种植、采收到物流的全流程数字化管理。',
  },
  {
    id: 5,
    category: '行业资讯',
    title: '有机农产品消费趋势报告发布',
    date: '2024-08-12',
    summary: '最新市场调研数据显示，2024年上半年有机农产品市场规模同比增长18%，消费者对食品安全关注度持续提升。',
  },
  {
    id: 6,
    category: '公司动态',
    title: 'SPA农业与多家大型超市达成战略合作',
    date: '2024-07-20',
    summary: '公司与全国多家知名连锁超市签署战略合作协议，将进一步拓展产品销售渠道，让更多消费者享受优质农产品。',
  },
]

function News() {
  return (
    <div>
      <section className={`section ${styles.newsSection}`}>
        <div className="container">
          <h1 className="section-title">新闻动态</h1>
          <p className="section-subtitle">了解SPA农业最新资讯与行业动态</p>

          <div className={styles.grid}>
            {news.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={`${styles.badge} ${item.category === '公司动态' ? styles.badgeCompany : styles.badgeIndustry}`}>
                    {item.category}
                  </span>
                  <span className={styles.date}>{item.date}</span>
                </div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.summary}>{item.summary}</p>
                <span className={styles.readMore}>阅读更多 →</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default News
