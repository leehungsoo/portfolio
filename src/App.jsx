import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Roster from './components/Roster.jsx'
import Skills from './components/Skills.jsx'
import History from './components/History.jsx'
import Contact from './components/Contact.jsx'
import UltCharge from './components/UltCharge.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Roster />
        <Skills />
        <History />
        <Contact />
      </main>
      <UltCharge />
    </>
  )
}
