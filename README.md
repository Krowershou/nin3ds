# NIN 3D

Tienda tecnológica + academia de fabricación digital (Colombia). Diseña · Imprime · Aprende.

Prototipo web en React (Vite + React Router) basado en la presentación "Idea de NIN".

## Rutas
- `/` Home
- `/productos` Catálogo con filtros y comparador (`?cat=Filamentos`)
- `/productos/:slug` Producto, con curso recomendado
- `/cursos` Academia · `/cursos/:id` Curso con progreso y lecciones
- `/recursos` Proyectos, guías y tutoriales

## Desarrollo
```bash
npm install
npm run dev
npm run build
```

Datos de ejemplo en `src/data.js`; carrito en `src/CartContext.jsx` (localStorage).

## Próximos pasos
Carrito/checkout, buscador global, cuenta de usuario, backend/CMS para productos y cursos, pasarela de pagos.
