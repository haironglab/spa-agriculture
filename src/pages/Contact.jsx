import { useSearchParams } from 'react-router-dom'
import { mushrooms } from '../products'
import { Arrow } from '../components/Navbar'

export default function Contact({ en }) {
  const [params] = useSearchParams()
  const product = mushrooms.find(m => m.id === params.get('product'))
  function compose(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = ['message','name','contact'].map(key => data.get(key)).join('\n')
    window.location.href = `mailto:contact@spa-agriculture.com?subject=${encodeURIComponent(en ? 'Mushroom enquiry' : '菌菇采购咨询')}&body=${encodeURIComponent(body)}`
  }
  return <section className="page"><div className="wrap section split">
    <div><div className="kicker">Contact us</div><h2>{en ? 'Get in touch' : '联系我们'}</h2>
      <p>{en ? 'Agricultural Science Park, Yuhang, Hangzhou, China' : '浙江省杭州市余杭区农业科技园区88号'}<br/>{en ? 'Monday – Friday' : '周一至周五'} 8:30 – 17:30</p>
      <p><a href="tel:4008886666">400-888-6666</a><br/><a href="mailto:contact@spa-agriculture.com">contact@spa-agriculture.com</a></p>
    </div>
    <form onSubmit={compose}>
      <label>{en ? 'Name' : '您的称呼'}<input name="name" autoComplete="name" required /></label>
      <label>{en ? 'Email or phone' : '邮箱或电话'}<input name="contact" required /></label>
      <label>{en ? 'Enquiry' : '采购需求'}<textarea key={String(en)} name="message" rows="4" defaultValue={product ? (en ? `Interested in ${product.name}: ` : `咨询${product.cn}：`) : ''} required /></label>
      <button className="pill">{en ? 'Open email app' : '打开邮箱发送'}<Arrow diagonal /></button>
    </form>
  </div></section>
}
