import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/Navbar'
import { mushrooms } from '../products'

function Product({ item, en, preview }) {
  const dialog = useRef(null)
  const title = en ? item.name : item.cn
  const image = <img loading="lazy" src={`/${item.id}.webp`} alt="" />
  return <article>
    <button className="card" onClick={() => dialog.current.showModal()}>
      {image}<span>{title}<em>{item.latin}</em></span><Arrow diagonal />
    </button>
    {!preview && <p>{en ? item.english : item.text}</p>}
    <dialog ref={dialog} aria-label={title} onClick={e => e.target === dialog.current && dialog.current.close()}>
      <div>{image}<button className="close" aria-label={en ? 'Close' : '关闭'} onClick={() => dialog.current.close()}>×</button>
        <section><h2>{title}</h2><em>{item.latin}</em><p>{en ? item.english : item.text}</p>
          <Link className="pill" to={'/contact?product=' + item.id}>{en ? 'Enquire' : '产品咨询'}<Arrow /></Link>
        </section>
      </div>
    </dialog>
  </article>
}
export default function Products({ en, preview = false }) {
  return <section className={preview ? '' : 'page'}>
    <div className="wrap section">
      <div className="heading">
        <div><div className="kicker">Our Products</div><h2>{preview ? (en ? 'Selected mushrooms' : '精选菌菇') : (en ? 'Mushrooms' : '产品中心')}</h2></div>
        {preview && <Link className="plain" to="/products">{en ? 'View all' : '查看全部产品'}<Arrow /></Link>}
      </div>
      <div className="cards">{mushrooms.map(item => <Product key={item.id} item={item} en={en} preview={preview} />)}</div>
    </div>
  </section>
}
