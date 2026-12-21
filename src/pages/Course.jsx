import { Link, useParams } from 'react-router-dom'
import { courses } from '../data.js'

export default function Course() {
  const { id } = useParams()
  const c = courses.find((x) => x.id === id)
  if (!c) return <div className="container section"><Link to="/cursos">Volver a la academia</Link></div>

  return (
    <div className="container section">
      <div className="eyebrow">Curso / {c.title}</div>
      <div className="course__head">
        <h1 className="h1-md">{c.headline}</h1>
        <div className="progress">
          <div className="progress__top"><span>Progreso general</span><b>{c.progress}%</b></div>
          <div className="bar"><i style={{ width: `${c.progress}%` }} /></div>
        </div>
      </div>
      <div className="course">
        <div className="player">
          <div className="eyebrow eyebrow--amber">Módulo {c.current.module} · Lección {c.current.lesson}</div>
          <div className="player__lines" aria-hidden>{[...Array(9)].map((_, i) => <i key={i} style={{ width: `${40 + i * 6}%` }} />)}</div>
          <button className="play" aria-label="Reproducir">▶</button>
          <h3>{c.current.title}</h3>
        </div>
        <div>
          <div className="section-label">Contenido del curso</div>
          <ol className="lessons">
            {c.lessons.map((l, i) => (
              <li key={l.t} className={l.current ? 'is-current' : ''}>
                <span className="muted">{String(i + 1).padStart(2, '0')}</span>
                <span>{l.t}</span>
                <em>{l.current ? 'ACTUAL' : `${l.p}%`}</em>
              </li>
            ))}
          </ol>
          <div className="cta cta--sm">
            <div><strong>¿Todavía no tienes impresora?</strong><p className="muted">Explora equipos recomendados para este curso.</p></div>
            <Link className="btn btn--primary" to="/productos?cat=Impresoras 3D">Ver equipos</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
