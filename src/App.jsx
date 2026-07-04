import { Header } from './components/Header.jsx'
import { Tarjeta } from './components/Tarjeta.jsx'
import { personajes } from './data/mock.js'

const App = () => {
  return (
    <section>
      <Header />
      <main>
          {personajes.map((personaje) => (
            <Tarjeta key={personaje.nombre} personaje={personaje} />
          ))}
      </main>
    </section>
  )
}
export { App }