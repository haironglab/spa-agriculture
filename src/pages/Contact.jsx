import styles from './Contact.module.css'

const contactInfo = [
  { icon: '📍', title: '公司地址', detail: '浙江省杭州市余杭区农业科技园区88号' },
  { icon: '📞', title: '联系电话', detail: '400-888-6666' },
  { icon: '📧', title: '电子邮箱', detail: 'contact@spa-agriculture.com' },
  { icon: '🕐', title: '工作时间', detail: '周一至周五 8:30 - 17:30' },
]

function Contact() {
  return (
    <div>
      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <h1 className="section-title">联系我们</h1>
          <p className="section-subtitle">期待您的来访与合作</p>

          <div className={styles.grid}>
            {/* 联系信息 */}
            <div className={styles.infoPanel}>
              <h2 className={styles.infoTitle}>联系方式</h2>
              <div className={styles.infoList}>
                {contactInfo.map((item) => (
                  <div key={item.title} className={styles.infoItem}>
                    <span className={styles.infoIcon}>{item.icon}</span>
                    <div>
                      <h4 className={styles.infoLabel}>{item.title}</h4>
                      <p className={styles.infoDetail}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 联系表单 */}
            <div className={styles.formPanel}>
              <h2 className={styles.formTitle}>在线留言</h2>
              <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>姓名</label>
                    <input type="text" className={styles.input} placeholder="请输入您的姓名" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>电话</label>
                    <input type="tel" className={styles.input} placeholder="请输入您的电话" />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>邮箱</label>
                  <input type="email" className={styles.input} placeholder="请输入您的邮箱" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>主题</label>
                  <input type="text" className={styles.input} placeholder="请输入留言主题" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>留言内容</label>
                  <textarea className={styles.textarea} rows={5} placeholder="请输入您的留言内容..." />
                </div>
                <button type="submit" className={styles.submitBtn}>提交留言</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
