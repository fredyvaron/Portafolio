import './App.css'
import Home from './Component/Home'
import Nav from './Component/Nav'
import Footer from './Component/Foote'
import Proyectos from './Component/Proyectos'
import Contacteme from './Component/Contacteme'
import Skill from './Component/Skill'
import Sobremi from './Component/Sobremi'
import Experiencia from './Component/Experiencia'
import Educacion from './Component/Educacion'

function App() {
  return (
    <div className="App min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <a href="#contenido" className="skip-link">Saltar al contenido principal</a>
      <Nav />
      <main id="contenido">
        <Home />
        <Sobremi />
        <Experiencia />
        <Skill />
        <Proyectos />
        <Educacion />
        <Contacteme />
      </main>
      <Footer />
    </div>
  )
}

export default App
