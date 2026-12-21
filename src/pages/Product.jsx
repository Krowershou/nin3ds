import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { products, courses, formatCOP } from '../data.js'
import { useCart } from '../CartContext.jsx'

export default function Product() {
  const { slug } = useParams()
  const p = products.find((x) => x.slug === slug)
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!p) return <div className="container section"><p>Producto no encontrado. <Link to="/productos">Volver al catálogo</Link></p></div>
  const course = courses.find((c) => c.id === p.course)

  return (
    <div className="container section">
      <nav className="crumbs">
        <Link to="/productos">Productos</Link> / <Link to={`/productos?cat=${p.category}`}>{p.category}</Link> / {p.name}
      </nav>
      <div className="product">
        <div className="product__img">
          <img src={p.image} alt={p.name} />
          <span className="tag tag--dark">Vista 3/4</span>
        </div>
        <div>
          <div className="eyebrow">{p.category}</div>
          <h1 className="h1-md">{p.name}</h1>
          <p className="lead">{p.tagline}</p>
          <div className="stars">★★★★★ <span className="muted">{p.rating}</span></div>
          <div className="price price--lg">{formatCOP(p.price)}</div>
          <p className="muted small">Envío nacional · Soporte local · Garantía</p>
          <div className="row">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Menos">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Más">+</button>
            </div>
            <button className="btn btn--primary" disabled={!p.stock}
              onClick={() => { add(p.id, qty); setAdded(true); setTimeout(() => setAdded(false), 1500) }}>
              {!p.stock ? 'Agotado' : added ? '¡Agregado!' : 'Agregar al carrito'}
            </button>
            <Link className="link-btn" to="/productos">Comparar</Link>
          </div>
          <p>{p.description}</p>
          <dl className="specs">
            <div><dt>Volumen</dt><dd>{p.volume}</dd></div>
            <div><dt>Materiales</dt><dd>{p.materials}</dd></div>
            <div><dt>Calibración</dt><dd>{p.calibration}</dd></div>
          </dl>
        </div>
      </div>

      {course && (
        <div className="cta">
          <div>
            <strong>¿Necesitas aprender a utilizar {p.category === 'Impresoras 3D' ? 'tu impresora' : 'este material'}?</strong>
            <p className="muted">Curso recomendado · {course.title}</p>
          </div>
          <Link className="btn btn--primary" to={`/cursos/${course.id}`}>Ver curso recomendado →</Link>
        </div>
      )}
    </div>
  )
}
