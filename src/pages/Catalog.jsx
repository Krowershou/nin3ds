import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { products, categories, formatCOP } from '../data.js'
import ProductCard from '../components/ProductCard.jsx'

const levels = ['Entrada', 'Pro', 'Aula']
const sorts = {
  recomendados: () => 0,
  'precio ↑': (a, b) => a.price - b.price,
  'precio ↓': (a, b) => b.price - a.price,
}

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || ''
  const [q, setQ] = useState('')
  const [level, setLevel] = useState('')
  const [onlyStock, setOnlyStock] = useState(false)
  const [maxPrice, setMaxPrice] = useState(5000000)
  const [sort, setSort] = useState('recomendados')
  const [compare, setCompare] = useState([])
  const [filtersOpen, setFiltersOpen] = useState(false)

  const list = useMemo(() =>
    products
      .filter((p) => (!cat || p.category === cat)
        && (!level || p.level === level)
        && (!onlyStock || p.stock)
        && p.price <= maxPrice
        && p.name.toLowerCase().includes(q.toLowerCase()))
      .sort(sorts[sort]), [cat, level, onlyStock, maxPrice, q, sort])

  const toggleCompare = (id) =>
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < 3 ? [...c, id] : c))
  const selected = products.filter((p) => compare.includes(p.id))

  return (
    <div className="container section">
      <div className="eyebrow">Catálogo / Productos</div>
      <h1 className="h1-md">Encuentra lo que necesitas</h1>

      <button className="btn btn--dark filters-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>
        Filtros {filtersOpen ? '−' : '+'}
      </button>

      <div className="catalog">
        <aside className={`panel panel--dark ${filtersOpen ? 'is-open' : ''}`}>
          <input className="input" placeholder="Buscar productos" value={q} onChange={(e) => setQ(e.target.value)} />
          <fieldset>
            <legend>Categoría</legend>
            {['', ...categories].map((c) => (
              <label key={c} className="radio">
                <input type="radio" name="cat" checked={cat === c}
                  onChange={() => setParams(c ? { cat: c } : {})} /> {c || 'Todas'}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Nivel de uso</legend>
            {['', ...levels].map((l) => (
              <label key={l} className="radio">
                <input type="radio" name="lvl" checked={level === l} onChange={() => setLevel(l)} /> {l || 'Todos'}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Precio máx.: {formatCOP(maxPrice)}</legend>
            <input type="range" min="50000" max="5000000" step="50000" value={maxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)} />
          </fieldset>
          <label className="radio">
            <input type="checkbox" checked={onlyStock} onChange={(e) => setOnlyStock(e.target.checked)} /> Solo disponibles
          </label>
        </aside>

        <section>
          <div className="toolbar">
            <strong>{list.length} productos</strong>
            <label className="muted">Ordenar:{' '}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.keys(sorts).map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          <div className="grid">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} comparing={compare.includes(p.id)} onCompare={toggleCompare} />
            ))}
            {!list.length && <p className="muted">No hay productos con esos filtros.</p>}
          </div>
        </section>

        <aside className="panel panel--dark2 compare">
          <div className="eyebrow eyebrow--amber">Compara</div>
          <h3>Elige con confianza.</h3>
          {selected.length === 0 && <p className="muted">Marca hasta 3 productos para compararlos.</p>}
          <ul>
            {selected.map((p) => (
              <li key={p.id}><span>{p.name}</span><em>{p.level}</em></li>
            ))}
          </ul>
          {selected.length > 1 && (
            <table className="cmp">
              <tbody>
                {[['Precio', 'price'], ['Volumen', 'volume'], ['Materiales', 'materials'], ['Calibración', 'calibration']].map(([l, k]) => (
                  <tr key={k}><th>{l}</th>{selected.map((p) => <td key={p.id}>{k === 'price' ? formatCOP(p.price) : p[k]}</td>)}</tr>
                ))}
              </tbody>
            </table>
          )}
          <Link className="link-accent" to="#" onClick={(e) => e.preventDefault()}>
            Comparar {selected.length || ''} productos →
          </Link>
        </aside>
      </div>
    </div>
  )
}
