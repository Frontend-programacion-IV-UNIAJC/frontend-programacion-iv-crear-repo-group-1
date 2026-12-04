const CLAVE_FAVORITOS = "bibliotech-favoritos";

// Consultar los favoritos guardados.
export function obtenerFavoritos() {
  try {
    const guardados = localStorage.getItem(CLAVE_FAVORITOS);
    const favoritos = JSON.parse(guardados || "[]");

    return Array.isArray(favoritos) ? favoritos.map(String) : [];
  } catch {
    return [];
  }
}

// Guardar los favoritos y comunicar el cambio.
export function guardarFavoritos(favoritos) {
  try {
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(favoritos));

    window.dispatchEvent(
      new CustomEvent("favoritos:cambio", {
        detail: { favoritos },
      }),
    );

    return true;
  } catch {
    return false;
  }
}

// Actualizar el texto y el estado de los botones.
export function actualizarBotonesFavoritos() {
  const favoritos = obtenerFavoritos();

  document.querySelectorAll("[data-favorito]").forEach((boton) => {
    const id = boton.dataset.favorito || "";
    const esFavorito = favoritos.includes(id);

    boton.setAttribute("aria-pressed", String(esFavorito));

    boton.textContent = esFavorito
      ? "♥ Quitar de favoritos"
      : "♡ Agregar a favoritos";
  });
}

// Agregar o quitar un libro de favoritos.
export function alternarFavorito(id) {
  if (!id) return;

  let favoritos = obtenerFavoritos();

  if (favoritos.includes(id)) {
    favoritos = favoritos.filter((favorito) => favorito !== id);
  } else {
    favoritos.push(id);
  }

  guardarFavoritos(favoritos);
}

// Escuchar los cambios realizados en los favoritos.
document.addEventListener("click", (evento) => {
  const objetivo = evento.target;

  if (!(objetivo instanceof Element)) return;

  const boton = objetivo.closest("[data-favorito]");

  if (!boton) return;

  const id = boton.dataset.favorito;

  if (!id) return;

  alternarFavorito(id);
});

// Actualizar los botones cuando cambien los favoritos.
window.addEventListener("favoritos:cambio", actualizarBotonesFavoritos);

// Actualizar los botones al cargar la página.
actualizarBotonesFavoritos();
