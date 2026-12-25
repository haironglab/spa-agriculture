import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export function Brand() {
  return <Link to="/" className="brand"><img src="/favicon.svg" alt=""/><span>SPA 农业<small>SPA AGRICULTURE</small></span></Link>
}
export function Arrow({ diagonal = false }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={{transform: diagonal ? 'rotate(-45deg)' : undefined}}><path d="M2 12h19m-7-7 7 7-7 7"/></svg>
}
const links = [['/', '首页', 'Home'], ['/about','关于我们','About'], ['/products','产品中心','Products'], ['/news','新闻资讯','Journal']]
export default function Navbar({ en, toggle }) {
  const [open, setOpen] = useState(false)
  return <header className={open ? 'open' : ''} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <div className="bar wrap">
      <Brand />
      <nav>{links.map(([url,cn,eng]) => <NavLink key={url} to={url} onClick={() => setOpen(false)}>{en ? eng : cn}</NavLink>)}</nav>
      <div className="tools">
        <button className="lang" onClick={toggle} aria-label={en ? '切换到中文' : 'Switch to English'}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>{en ? '中文' : 'EN'}
        </button>
        <Link className="outline" to="/contact" onClick={() => setOpen(false)}>{en ? 'Contact' : '联系我们'}<Arrow diagonal /></Link>
        <button className="menu" aria-label={en ? 'Menu' : '菜单'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      </div>
    </div>
  </header>
}
