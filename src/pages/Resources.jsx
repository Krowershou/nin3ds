import { Link } from 'react-router-dom'
import { resources, images } from '../data.js'

export default function Resources() {
  return (
    <>
      <section className="container section academy">
        <div>
          <div className="eyebrow">Proyectos</div>
          <h1 className="h1-md">De una idea digital a una pieza real.</h1>
          <p className="lead">La inspiración atrae; los recursos convierten.</p>
          <Link className="link-accent" to="/recursos">Ver galería de proyectos →</Link>
        </div>
        <div className="hero__img"><img src={images.proyectos} alt="Piezas impresas en 3D" /></div>
      </section>
      <section className="container section">
        <h2 className="h1-md">Aprende antes de imprimir.</h2>
        <p className="muted">Contenido útil en el momento exacto.</p>
        <ul className="res">
          {resources.map((r) => (
            <li key={r.n}><span className="muted">{r.n}</span><div><strong>{r.title}</strong><p className="muted">{r.desc}</p></div><span>→</span></li>
          ))}
        </ul>
        <p className="muted">Una página de producto sugiere el curso correcto. Un curso recomienda el equipo correcto.</p>
      </section>
    </>
  )
}
