import { Link } from 'react-router-dom'
import { Arrow } from '../components/Navbar'

export default function About({ en, preview = false }) {
  return <section className={preview ? 'story' : 'page'}>
    <div className="wrap section split">
      <img src={preview ? '/forest.webp' : '/logs.webp'} alt="" loading="lazy" />
      <div>
        <div className="kicker">Our Story</div>
        <h2>{en ? 'Rooted in China' : '从山林到餐桌'}</h2>
        <p>{en ? 'Founded in Hangzhou in 2005, SPA Agriculture grows, processes and supplies Chinese mushrooms. Our selection ranges from fragrant shiitake to delicate morels and tender oyster mushrooms.' : 'SPA 农业于 2005 年在浙江杭州成立，专注于中国食用菌的种植、加工与供应。从醇香的香菇到鲜美的羊肚菌、细嫩的平菇，我们希望让更多人尝到中国菌菇各自独特的风味。'}</p>
        {!preview && <p>{en ? 'Looking for a particular variety or pack size? Tell us how you plan to use it, your volume and destination, and we can discuss suitable options.' : '不同的烹饪与加工方式，对菌菇的大小、厚度与含水量有不同要求。欢迎告诉我们您的用途、采购数量与收货地区，一起确定合适的品种和包装规格。'}</p>}
        <Link className="plain" to={preview ? '/about' : '/contact'}>{preview ? (en ? 'About us' : '关于我们') : (en ? 'Contact' : '联系我们')}<Arrow /></Link>
      </div>
    </div>
  </section>
}
