import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../CartContext.jsx'

const nav = [
  ['/productos', 'Productos'],
  ['/cursos', 'Cursos'],
  ['/productos?cat=Filamentos', 'Materiales'],
  ['/recursos', 'Recursos'],
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const close = () => setOpen(false)

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="logo" onClick={close} aria-label="NIN 3D inicio">
            NIN<span>3D</span>
          </Link>
          <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Principal">
            {nav.map(([to, label]) => (
              <NavLink key={label} to={to} onClick={close} end={to === '/'}
                className={({ isActive }) => (isActive && !to.includes('?') ? 'active' : '')}>
                {label}
              </NavLink>
            ))}
            <Link to="/recursos" onClick={close}>Nosotros</Link>
          </nav>
          <div className="header__actions">
            <button className="link-btn hide-sm">Buscar</button>
            <button className="link-btn hide-sm">Cuenta</button>
            <button className="cart-btn">Carrito · {count}</button>
            <button className="burger" onClick={() => setOpen(!open)} aria-label="Menú" aria-expanded={open}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="container footer__inner">
          <div className="logo logo--light">NIN<span>3D</span></div>
          <p>Diseña · Imprime · Aprende</p>
          <p className="muted">Colombia / 2026</p>
        </div>
      </footer>
    </>
  )
}
