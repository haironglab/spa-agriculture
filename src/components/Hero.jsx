import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mushrooms } from '../products'
import { Arrow } from './Navbar'

export default function Hero({ en }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hidden, setHidden] = useState(document.hidden)
  useEffect(() => {
    const visibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [])
  useEffect(() => {
    if (paused || hidden) return
    const timer = setTimeout(() => setIndex(i => (i + 1) % mushrooms.length), 6000)
    return () => clearTimeout(timer)
  }, [index, paused, hidden])

  const lines = en ? ['Forest grown.', 'Full of flavor.'] : ['中国菌菇', '山野之鲜']
  const item = mushrooms[index]
  const move = step => setIndex(i => (i + step + mushrooms.length) % mushrooms.length)
  return <section className="hero">
    {mushrooms.map(({id}, i) => <img key={id} alt="" className={'scene ' + (index === i ? 'visible' : '')} src={`/${i ? id : 'harvest'}.webp`} fetchPriority={i ? 'low' : 'high'}/>)}
    <div className="wrap stage">
      <div className="intro">
        <div className="kicker" key={`label-${index}`}>Chinese Mushrooms</div>
        <h1 key={`${en}-${index}`} aria-label={lines.join(en ? ' ' : '，')}>
          {lines.map((line, row) => <span className="headline" aria-hidden="true" key={line}>
            {(en ? line.split(' ') : [...line]).map((part, col) => (
              <span className="word" key={col} style={{ animationDelay: `${80 + row * 320 + col * (en ? 120 : 80)}ms` }}>
                {en && col > 0 ? ' ' : ''}{part}
              </span>
            ))}
            {!en && row === 1 && <span className="seal">山珍</span>}
          </span>)}
        </h1>
        <p key={`description-${index}`}>{en ? 'Cultivating, processing and supplying specialty mushrooms from China.' : '专注中国优质食用菌的种植、加工与供应'}</p>
        <div className="actions">
          <Link className="pill" to="/products">{en ? 'Explore products' : '探索产品'}<Arrow /></Link>
          <Link className="plain" to="/about">{en ? 'Our story' : '了解我们'}<Arrow diagonal /></Link>
        </div>
      </div>
      <div className="controls">
        <button aria-label={en ? 'Previous' : '上一张'} onClick={() => move(-1)}><Arrow /></button>
        <button aria-label={en ? 'Next' : '下一张'} onClick={() => move(1)}><Arrow /></button>
        <button className="playback" onClick={() => setPaused(p => !p)} aria-label={paused ? (en ? 'Play' : '自动播放') : (en ? 'Pause' : '暂停播放')}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused ? 'M4 2L14 8 4 14Z' : 'M3 2h3v12H3zm7 0h3v12h-3z'} /></svg>
        </button>
        <span>0{index + 1}</span><i><b style={{transform:`translateX(${index * 100}%)`}}/></i><span>0{mushrooms.length}</span>
      </div>
      <div className="species" aria-live={paused ? 'polite' : 'off'}><div key={index}>{en ? item.name : item.cn}<em>{item.latin}</em></div></div>
    </div>
  </section>
}
