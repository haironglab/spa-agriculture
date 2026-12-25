import { Brand } from './Navbar'

export default function Footer({ en }) {
  return <footer><div className="wrap"><Brand/><span>© {new Date().getFullYear()} SPA Agriculture</span><a href="/credits.txt" target="_blank" rel="noreferrer">{en ? 'Photography' : '图片来源'}</a></div></footer>
}
