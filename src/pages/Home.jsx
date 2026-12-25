import Hero from '../components/Hero'
import Products from './Products'
import About from './About'

export default function Home({ en }) {
  return <>
    <Hero en={en} />
    <Products en={en} preview />
    <About en={en} preview />
  </>
}
