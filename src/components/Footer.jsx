import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h3 className={styles.logo}>🌿 SPA农业有限公司</h3>
            <p className={styles.desc}>
              专注绿色有机农业，致力于为消费者提供安全、健康、优质的农产品。
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>快速链接</h4>
            <Link to="/" className={styles.footerLink}>首页</Link>
            <Link to="/about" className={styles.footerLink}>关于我们</Link>
            <Link to="/products" className={styles.footerLink}>产品中心</Link>
            <Link to="/news" className={styles.footerLink}>新闻动态</Link>
            <Link to="/contact" className={styles.footerLink}>联系我们</Link>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>联系方式</h4>
            <p className={styles.info}>📍 浙江省杭州市余杭区农业科技园区88号</p>
            <p className={styles.info}>📞 400-888-6666</p>
            <p className={styles.info}>📧 contact@spa-agriculture.com</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} SPA农业有限公司 版权所有</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
