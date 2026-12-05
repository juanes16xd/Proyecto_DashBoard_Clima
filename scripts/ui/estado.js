export function mostrarMensaje(elemento, texto, esError = false) {
    elemento.textContent = texto;
    elemento.classList.toggle("error", esError);
}

export function establecerCargando(boton, input, cargando) {
    boton.disabled = cargando;
    input.disabled = cargando;
    boton.textContent = cargando ? "Buscando..." : "Buscar";
}