import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import News from './pages/News'
import Contact from './pages/Contact'

export default function App() {
  const [en, setEn] = useState(() => localStorage.getItem('lang') === 'en')
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'zh-CN'
    document.title = en ? 'SPA Agriculture | Chinese Mushrooms' : 'SPA农业 | 中国菌菇 · 山野之鲜'
    localStorage.setItem('lang', en ? 'en' : 'zh-CN')
  }, [en])
  return <>
    <Navbar key={`nav-${pathname}`} en={en} toggle={() => setEn(!en)} />
    <main key={pathname}>
      <Routes>
        <Route path="/" element={<Home en={en} />} />
        <Route path="/about" element={<About en={en} />} />
        <Route path="/products" element={<Products en={en} />} />
        <Route path="/news" element={<News en={en} />} />
        <Route path="/contact" element={<Contact en={en} />} />
      </Routes>
    </main>
    <Footer en={en} />
  </>
}
