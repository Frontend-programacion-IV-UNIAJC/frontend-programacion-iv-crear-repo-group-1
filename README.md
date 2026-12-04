# BiblioTech

Proyecto de Programación IV - Frontend y Experiencia de Usuario.

## Descripción

BiblioTech es una aplicación web que permite explorar un catálogo de libros, realizar búsquedas, filtrar por categorías, consultar información individual de cada libro y guardar libros favoritos.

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

Para obtener la información de los libros se realiza una petición a la API de Open Library. Además, se consulta el registro individual de cada obra mediante su identificador para obtener su descripción cuando está disponible.

La información obtenida se adapta a la estructura utilizada por BiblioTech.

## Correspondencia de campos de la API

| Campo en BiblioTech | Campo de Open Library | Cómo se obtiene                               |
| ------------------- | --------------------- | --------------------------------------------- |
| id                  | key                   | Se extrae el identificador final de la ruta   |
| titulo              | title                 | Se obtiene directamente                       |
| autor               | author_name           | Se unen los nombres de los autores            |
| categoria           | subject               | Se utiliza la primera categoría disponible    |
| imagen              | cover_i               | Se construye la dirección de la portada       |
| anio                | first_publish_year    | Se obtiene el año de publicación              |
| editorial           | publisher             | Se utiliza la primera editorial disponible    |
| descripcion         | description           | Se consulta el registro individual de la obra |

## Funcionalidades

- Visualización de libros destacados en la página de inicio.
- Catálogo de libros obtenido desde una API.
- Búsqueda de libros por título y autor.
- Búsqueda que no distingue entre mayúsculas, minúsculas ni tildes.
- Filtrado de libros por categoría.
- Combinación de búsqueda y filtros.
- Contador dinámico de resultados, con singular y plural.
- Mensaje cuando no se encuentran resultados.
- Botón para limpiar la búsqueda y los filtros.
- Paginación de seis libros por página.
- Actualización de la paginación según los resultados filtrados.
- Navegación mediante teclado.
- Consulta de descripciones de los libros desde Open Library cuando están disponibles.
- Páginas individuales con información de cada libro.
- Sistema de favoritos.
- Almacenamiento de favoritos mediante localStorage y JSON.
- Actualización de favoritos sin necesidad de recargar la página.
- Conservación de favoritos después de cerrar o recargar la página.
- Diseño adaptable a dispositivos móviles y computadores.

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

## Diseño adaptable

La aplicación cuenta con estilos responsivos para facilitar su visualización en computadores, tabletas y dispositivos móviles.

Se verificó su presentación en una pantalla de 320 píxeles de ancho, comprobando que no se produzca desbordamiento horizontal.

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

También se ejecutó el comando `npm run build` y la compilación finalizó correctamente, generando 19 páginas.

## Instalación y ejecución

Clonar el repositorio e ingresar a la carpeta del proyecto.

Instalar dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Construir el proyecto:

```bash
npm run build
```

## Proyecto académico

Asignatura: Programación IV

Institución: Institución Universitaria Antonio José Camacho.
