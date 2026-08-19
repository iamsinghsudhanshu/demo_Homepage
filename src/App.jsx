import Header from './components/Header'
import Hero from './components/Hero'
import ProductShowcase from './components/ProductShowcase'
import Features from './components/Features'
import Pricing from './components/Pricing'
import EasterEgg from './components/EasterEgg'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ProductShowcase />
        <Features />
        <Pricing />
      </main>
      <EasterEgg />
    </div>
  )
}
