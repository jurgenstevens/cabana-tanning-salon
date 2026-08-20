import './App.css'
import Header from './components/Header/Header.jsx'
import Hero from './components/Main/Main.jsx'
import Pricing from './components/Pricing/Pricing.jsx'
import Hours from './components/Hours/Hours.jsx'
import Info from './components/Info/Info.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pricing />
        <Hours />
      </main>
      <Info />
    </>
  )
}

export default App
