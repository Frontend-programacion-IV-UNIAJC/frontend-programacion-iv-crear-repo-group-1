# BiblioTech

Proyecto académico de **Programación IV - Frontend y Experiencia de Usuario**.

## Descripción

BiblioTech es una aplicación web que permite explorar un catálogo de libros, realizar búsquedas, filtrar por categorías, consultar información individual de cada libro y guardar libros favoritos.

## Enlaces del proyecto

- **Repositorio de GitHub:** https://github.com/Frontend-programacion-iv-UNIAJC/frontend-programacion-iv-crear-repo-group-1
- **Aplicación publicada:** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-1/

## Tecnologías utilizadas

- Astro
- JavaScript
- HTML
- CSS
- TypeScript

## API utilizada

**Open Library**

Endpoint principal:

https://openlibrary.org/search.json?q=ingenieria&limit=12

La aplicación realiza peticiones a la API de Open Library para obtener información de los libros. También consulta el registro individual de cada obra mediante su identificador para obtener su descripción cuando está disponible.

La información obtenida se adapta a la estructura utilizada por BiblioTech.

## Correspondencia de campos de la API

| Campo en BiblioTech | Campo de Open Library | Cómo se obtiene                                |
| ------------------- | --------------------- | ---------------------------------------------- |
| id                  | key                   | Se extrae el identificador final de la ruta.   |
| titulo              | title                 | Se obtiene directamente.                       |
| autor               | author_name           | Se unen los nombres de los autores.            |
| categoria           | subject               | Se utiliza la primera categoría disponible.    |
| imagen              | cover_i               | Se construye la dirección de la portada.       |
| anio                | first_publish_year    | Se obtiene el año de publicación.              |
| editorial           | publisher             | Se utiliza la primera editorial disponible.    |
| descripcion         | description           | Se consulta el registro individual de la obra. |

## Páginas del proyecto

La aplicación cuenta con las siguientes páginas:

- **Inicio:** presentación de BiblioTech y libros destacados.
- **Catálogo:** visualización, búsqueda y filtrado de libros.
- **Detalle:** consulta de la información bibliográfica de cada libro.
- **Favoritos:** visualización de los libros guardados por el usuario.
- **Registro:** formulario de registro con validación de datos.
- **Contacto:** formulario de contacto con validaciones.
- **Acerca de:** información general del proyecto.
- **Estados:** demostración visual de los estados de carga y disponibilidad de información.
- **Página 404:** página personalizada para rutas no encontradas.

## Funcionalidades

- Visualización de libros destacados en la página de inicio.
- Catálogo de libros obtenido desde una API.
- Búsqueda de libros por título y autor.
- Búsqueda que no distingue entre mayúsculas, minúsculas ni tildes.
- Filtrado de libros por categoría.
- Combinación de búsqueda y filtros.
- Contador dinámico de resultados.
- Mensaje cuando no se encuentran resultados.
- Botón para limpiar la búsqueda y los filtros.
- Paginación de seis libros por página.
- Actualización de la paginación según los resultados filtrados.
- Navegación mediante teclado.
- Consulta de descripciones desde Open Library cuando están disponibles.
- Páginas individuales con información de cada libro.
- Sistema de favoritos.
- Almacenamiento de favoritos mediante localStorage y JSON.
- Actualización de favoritos sin necesidad de recargar la página.
- Conservación de favoritos después de cerrar o recargar la página.
- Formularios con validación de datos.
- Diseño adaptable a dispositivos móviles y computadores.
- Estados de carga, resultados vacíos y portadas no disponibles.
- Página personalizada para rutas no encontradas.

## Sistema de favoritos

Los favoritos se administran desde el archivo:

`src/scripts/favoritos.js`

El sistema utiliza localStorage para guardar los identificadores de los libros seleccionados.

Los datos se almacenan en formato JSON y se utiliza try/catch para manejar posibles errores.

Cuando se agrega o elimina un favorito, se genera el evento personalizado `favoritos:cambio`, que permite actualizar los componentes que muestran los libros favoritos sin recargar la página.

## Manejo de datos faltantes

Cuando la API no proporciona algún dato, se utilizan valores alternativos para evitar que la aplicación presente información vacía.

Las descripciones se obtienen consultando el registro individual de cada obra. Si Open Library no tiene una descripción registrada, se muestra un mensaje alternativo.

Si la conexión con la API falla, se utilizan los libros de prueba definidos en el proyecto.

Cuando un libro no tiene portada disponible, se muestra una alternativa visual para mantener la presentación de la tarjeta.

## Diseño adaptable

La aplicación cuenta con estilos responsivos para facilitar su visualización en computadores, tabletas y dispositivos móviles.

Se verificó su presentación en una pantalla de 320 píxeles de ancho, comprobando que no se produzca desbordamiento horizontal.

También se tuvieron en cuenta aspectos de accesibilidad como la navegación mediante teclado, las etiquetas de los formularios, la jerarquía de encabezados y los indicadores de foco.

## Pruebas realizadas

Se realizaron pruebas para comprobar:

1. Búsqueda con mayúsculas, minúsculas y palabras con o sin tildes.
2. Combinación de búsqueda y filtros por categoría.
3. Mensaje de resultados vacíos y funcionamiento del botón para limpiar.
4. Reinicio de la paginación al aplicar filtros y actualización de los números de página.
5. Navegación mediante las teclas Tab y Enter.
6. Visualización adaptable en una pantalla de 320 píxeles.
7. Conservación de favoritos después de recargar la página.
8. Eliminación de favoritos sin recargar la página.
9. Funcionamiento de las páginas individuales de los libros.
10. Uso de datos de prueba cuando la API no está disponible.
11. Validación de los campos del formulario de registro.
12. Validación de los campos del formulario de contacto.
13. Visualización de los estados de carga, ausencia de resultados y ausencia de portada.

## Verificación del proyecto

Para comprobar el funcionamiento y la calidad del proyecto se utilizaron los siguientes comandos:

```bash
npm run build
```

```bash
npx astro check
```

La compilación del proyecto finalizó correctamente. Se generaron 22 páginas estáticas.

La verificación de Astro finalizó con los siguientes resultados:

- 0 errores.
- 0 advertencias.
- 0 sugerencias.

La cantidad de páginas generadas puede variar dependiendo de la disponibilidad de la API y de los datos utilizados como respaldo.

## Auditorías Lighthouse

Se realizaron auditorías con Lighthouse en dispositivos móviles para evaluar:

- Performance.
- Accessibility.
- Best Practices.
- SEO.

Las páginas revisadas obtuvieron puntuaciones superiores al mínimo de 85 en las cuatro categorías.

Las capturas de las auditorías se encuentran organizadas en:

`docs/lighthouse/`

## Instalación y ejecución

### Requisitos

- Node.js.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/Frontend-programacion-iv-UNIAJC/frontend-programacion-iv-crear-repo-group-1.git
```

### Ingresar a la carpeta

```bash
cd frontend-programacion-iv-crear-repo-group-1
```

### Instalar las dependencias

```bash
npm install
```

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

### Construir el proyecto

```bash
npm run build
```

### Verificar el proyecto

```bash
npx astro check
```

## Proyecto académico

**Asignatura:** Programación IV

**Institución:** Institución Universitaria Antonio José Camacho.

**Proyecto:** BiblioTech.
