import { Link } from 'react-router-dom'
import { formatCOP } from '../data.js'
import { useCart } from '../CartContext.jsx'

export default function ProductCard({ p, comparing, onCompare }) {
  const { add } = useCart()
  const isPrinter = p.category === 'Impresoras 3D'
  return (
    <article className="card">
      <Link to={`/productos/${p.slug}`} className="card__img">
        <img src={p.image} alt={p.name} loading="lazy" />
        {!p.stock && <span className="badge">Agotado</span>}
      </Link>
      <div className="card__body">
        <div className={`eyebrow ${isPrinter ? '' : 'eyebrow--amber'}`}>{p.category}</div>
        <h3>{p.name}</h3>
        <p className="muted">{p.tagline}</p>
        <div className="price">{formatCOP(p.price)}</div>
        <div className="card__actions">
          {isPrinter ? (
            <Link className="btn btn--dark" to={`/productos/${p.slug}`}>Ver producto</Link>
          ) : (
            <button className="btn btn--primary" disabled={!p.stock} onClick={() => add(p.id)}>Agregar</button>
          )}
          {onCompare && (
            <label className="check">
              <input type="checkbox" checked={comparing} onChange={() => onCompare(p.id)} /> Comparar
            </label>
          )}
        </div>
      </div>
    </article>
  )
}
