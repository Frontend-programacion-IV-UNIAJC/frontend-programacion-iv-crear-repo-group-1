# BiblioTech

Proyecto académico de **Programación IV - Frontend y Experiencia de Usuario**, desarrollado en la Institución Universitaria Antonio José Camacho.

BiblioTech es una aplicación web que permite explorar un catálogo de libros, realizar búsquedas, filtrar publicaciones por categorías, consultar información bibliográfica y guardar libros favoritos.

## Enlaces del proyecto

- **Repositorio:** https://github.com/Frontend-programacion-iv-UNIAJC/frontend-programacion-iv-crear-repo-group-1
- **Aplicación publicada:** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-1/

## Tecnologías utilizadas

- Astro
- JavaScript
- HTML5
- CSS3
- TypeScript
- Open Library API

## Funcionalidades principales

- Catálogo de libros obtenido mediante una API externa.
- Búsqueda por título y autor.
- Búsqueda sin distinción de mayúsculas, minúsculas ni tildes.
- Filtros por categoría.
- Combinación de búsqueda y filtros.
- Paginación de seis libros por página.
- Consulta de información individual de cada libro.
- Sistema de favoritos con almacenamiento en `localStorage`.
- Formularios de registro y contacto con validaciones.
- Manejo de estados de carga, resultados vacíos y portadas no disponibles.
- Diseño adaptable a computadores, tabletas y dispositivos móviles.
- Página personalizada para rutas no encontradas.

## Páginas de la aplicación

- Inicio.
- Catálogo.
- Detalle de libros.
- Favoritos.
- Registro.
- Contacto.
- Acerca de.
- Estados.
- Página 404.

## API utilizada

La aplicación utiliza **Open Library** para consultar información bibliográfica de los libros.

Endpoint principal:

https://openlibrary.org/search.json?q=ingenieria&limit=12

También consulta los registros individuales de las obras para obtener sus descripciones cuando están disponibles.

Si la API no está disponible, la aplicación utiliza datos de prueba como alternativa.

## Estructura del repositorio

```text
TIENDA-JC/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── 1_Briefing/
├── 2_Acta/
├── 3_Wireframe/
│
├── bibliotech/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── scripts/
│   ├── docs/
│   │   └── lighthouse/
│   ├── astro.config.mjs
│   ├── package.json
│   └── README.md
│
└── README.md
```

La aplicación Astro se encuentra dentro de la carpeta `bibliotech`. Allí también se encuentra su documentación específica y las evidencias de las auditorías Lighthouse.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Frontend-programacion-iv-UNIAJC/frontend-programacion-iv-crear-repo-group-1.git
```

### 2. Ingresar al repositorio

```bash
cd frontend-programacion-iv-crear-repo-group-1
```

### 3. Entrar a la aplicación

```bash
cd bibliotech
```

### 4. Instalar las dependencias

```bash
npm install
```

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

### 6. Construir el proyecto

```bash
npm run build
```

### 7. Verificar el proyecto

```bash
npx astro check
```

## Pruebas y calidad

Se realizaron pruebas de búsqueda, filtros, paginación, favoritos, formularios, navegación mediante teclado y diseño adaptable.

También se realizaron auditorías con Lighthouse en dispositivos móviles, obteniendo puntuaciones superiores a 85 en Performance, Accessibility, Best Practices y SEO en las páginas revisadas.

La última compilación registrada generó **22 páginas estáticas** y la verificación de Astro finalizó con **0 errores, 0 advertencias y 0 sugerencias**.

## Despliegue

La publicación se realiza mediante GitHub Actions y GitHub Pages.

El flujo de despliegue se encuentra en:

`.github/workflows/deploy.yml`

La configuración de Astro utiliza la ruta base correspondiente al repositorio para permitir su publicación en GitHub Pages.

## Documentación y evidencias

- **Documentación específica:** `bibliotech/README.md`
- **Capturas de Lighthouse:** `bibliotech/docs/lighthouse/`
- **Briefing:** `1_Briefing/`
- **Acta:** `2_Acta/`
- **Wireframes:** `3_Wireframe/`

## Información académica

**Proyecto:** BiblioTech.

**Asignatura:** Programación IV - Frontend y Experiencia de Usuario.

**Institución:** Institución Universitaria Antonio José Camacho.
