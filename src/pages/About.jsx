import styles from './About.module.css'

const timeline = [
  { year: '2005', event: '公司在浙江杭州注册成立，首个有机蔬菜基地投入使用' },
  { year: '2008', event: '获得国家有机产品认证，产品进入长三角主要超市' },
  { year: '2012', event: '种植基地扩展至30,000亩，新增生态养殖业务' },
  { year: '2016', event: '建成现代化农产品加工中心，实现全产业链运营' },
  { year: '2020', event: '线上电商平台上线，产品覆盖全国200多个城市' },
  { year: '2024', event: '种植面积突破50,000亩，合作客户超1,000家' },
]

const team = [
  { name: '张明远', role: '创始人兼CEO', desc: '30年农业从业经验，农业科学博士' },
  { name: '李秀芳', role: '技术总监', desc: '有机种植技术专家，主导多项技术创新' },
  { name: '王建国', role: '运营总监', desc: '15年供应链管理经验，精通现代农业运营' },
  { name: '陈雨晴', role: '品牌总监', desc: '资深品牌策划师，打造绿色农业品牌形象' },
]

function About() {
  return (
    <div>
      {/* 公司介绍 */}
      <section className={`section ${styles.introSection}`}>
        <div className="container">
          <h1 className="section-title">关于我们</h1>
          <p className="section-subtitle">二十年深耕，只为一份绿色承诺</p>
          <div className={styles.introGrid}>
            <div className={styles.introText}>
              <p>
                SPA农业有限公司成立于2005年，总部位于浙江杭州，是一家集有机种植、生态养殖、
                农产品精深加工与销售为一体的现代化综合农业企业。
              </p>
              <p>
                公司始终秉承"绿色、安全、健康"的经营理念，坚持从源头把控品质。经过近二十年的
                发展，已拥有超过50,000亩的绿色种植基地、现代化加工中心及完善的冷链物流体系，
                产品覆盖全国200多个城市。
              </p>
            </div>
            <div className={styles.introImage}>
              <div className={styles.imagePlaceholder}>
                <span>🌱</span>
                <p>绿色有机农场</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 企业文化 */}
      <section className={`section ${styles.cultureSection}`}>
        <div className="container">
          <h2 className="section-title">企业文化与愿景</h2>
          <div className={styles.cultureGrid}>
            <div className={styles.cultureCard}>
              <div className={styles.cultureIcon}>🎯</div>
              <h3>企业使命</h3>
              <p>让每个家庭都能享受到安全、健康、优质的农产品</p>
            </div>
            <div className={styles.cultureCard}>
              <div className={styles.cultureIcon}>🔭</div>
              <h3>企业愿景</h3>
              <p>成为中国领先的绿色有机农业综合服务商</p>
            </div>
            <div className={styles.cultureCard}>
              <div className={styles.cultureIcon}>💚</div>
              <h3>核心价值观</h3>
              <p>绿色为本、品质为先、创新驱动、共享共赢</p>
            </div>
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className={`section ${styles.timelineSection}`}>
        <div className="container">
          <h2 className="section-title">发展历程</h2>
          <p className="section-subtitle">一步一个脚印，见证成长的力量</p>
          <div className={styles.timeline}>
            {timeline.map((item, i) => (
              <div key={item.year} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <p className={styles.timelineEvent}>{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 团队介绍 */}
      <section className={`section ${styles.teamSection}`}>
        <div className="container">
          <h2 className="section-title">核心团队</h2>
          <p className="section-subtitle">经验丰富的专业团队，引领企业持续发展</p>
          <div className={styles.teamGrid}>
            {team.map((m) => (
              <div key={m.name} className={styles.teamCard}>
                <div className={styles.avatar}>
                  {m.name.charAt(0)}
                </div>
                <h3 className={styles.teamName}>{m.name}</h3>
                <p className={styles.teamRole}>{m.role}</p>
                <p className={styles.teamDesc}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
