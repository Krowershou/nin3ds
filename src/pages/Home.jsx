import { Link } from 'react-router-dom'
import { images } from '../data.js'

const tiles = [
  ['01', 'Impresoras 3D', '/productos?cat=Impresoras 3D', 'orange'],
  ['02', 'Filamentos', '/productos?cat=Filamentos', 'amber'],
  ['03', 'Accesorios', '/productos?cat=Accesorios', 'dark'],
  ['04', 'Cursos', '/cursos', 'orange'],
]

export default function Home() {
  return (
    <>
      <section className="container hero">
        <div className="hero__text">
          <div className="eyebrow">Fabricación digital / Colombia</div>
          <h1>Imprime<br />tus ideas.</h1>
          <p className="lead">Productos, materiales y formación para convertir una idea digital en algo real.</p>
          <div className="row">
            <Link className="btn btn--primary" to="/productos">Explorar productos</Link>
            <Link className="btn btn--dark" to="/cursos">Aprender impresión 3D</Link>
          </div>
        </div>
        <div className="hero__img">
          <img src={images.hero} alt="Impresora 3D fabricando un jarrón naranja" />
          <span className="tag">Capa 127 / 340</span>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-label">Explora NIN 3D</h2>
        <div className="tiles">
          {tiles.map(([n, t, to, c]) => (
            <Link key={t} to={to} className={`tile tile--${c}`}>
              <span className="tile__n">{n}</span>
              <strong>{t}</strong>
              <span className="tile__go">Explorar →</span>
            </Link>
          ))}
        </div>
        <p className="muted">Comprar y aprender, en un mismo sistema.</p>
      </section>
    </>
  )
}
