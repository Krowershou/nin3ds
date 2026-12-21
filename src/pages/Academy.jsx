import { Link } from 'react-router-dom'
import { courses, images } from '../data.js'

export default function Academy() {
  return (
    <>
      <section className="container section academy">
        <div>
          <div className="eyebrow">Academia NIN 3D</div>
          <h1 className="h1-md">Aprender haciendo convierte curiosidad en dominio</h1>
          <p className="lead">De tu primera impresión a proyectos más avanzados.</p>
          <div className="route"><span>Tu ruta</span><b>Iniciar</b><b>Continuar</b><b>Dominar</b></div>
          <Link className="btn btn--primary" to="/cursos/primeros-pasos">Inscribirme a la academia →</Link>
        </div>
        <div className="hero__img">
          <img src={images.academia} alt="Persona calibrando una impresora 3D" />
          <span className="tag tag--dark">Proyectos reales · Ritmo propio</span>
        </div>
      </section>
      <section className="container section">
        <div className="tiles tiles--3">
          {courses.map((c) => (
            <Link key={c.id} to={`/cursos/${c.id}`} className="tile tile--light">
              <span className="tile__n">{c.n}</span>
              <strong>{c.title}</strong>
              <p className="muted">{c.desc}</p>
              <span className="tile__go">{c.modules} módulos · {c.projects} proyectos</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
