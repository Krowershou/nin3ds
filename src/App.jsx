import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import Product from './pages/Product.jsx'
import Academy from './pages/Academy.jsx'
import Course from './pages/Course.jsx'
import Resources from './pages/Resources.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="productos" element={<Catalog />} />
          <Route path="productos/:slug" element={<Product />} />
          <Route path="cursos" element={<Academy />} />
          <Route path="cursos/:id" element={<Course />} />
          <Route path="recursos" element={<Resources />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </>
  )
}
