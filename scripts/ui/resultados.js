import {describirUbicacion} from "../utils/formato.js";

export function limpiarResultados(contenedor) {
    contenedor.innerHTML = "";
}

export function mostrarListaCiudades(contenedor,ciudades) {
    limpiarResultados(contenedor);

    const titulo = document.createElement("h2");
    titulo.textContent = "Selecciona una ciudad";

    const lista = document.createElement("ul");

    ciudades.forEach((ciudad, indice) => {
        const item = document.createElement("li");
        const boton = document.createElement("button");
        boton.type = "button";
        boton.dataset.indice = indice;

        const nombre = document.createElement("strong");
        nombre.textContent = ciudad.name;

        const ubicacion = document.createElement("span");
        ubicacion.textContent = describirUbicacion(ciudad);

        boton.appendChild(nombre, ubicacion);
        item.append(boton);
        lista.append(indice);
    });
    contenedor.append(titulo, lista);
}