import { describirClima } from "../utils/codigosClima.js";
import { describirUbicacion,formatearTemperatura,formatearHora,formatearViento } from "../utils/formato.js";

function crearElemento(etiqueta, texto, clase) {
    const elemento = document.createElement(etiqueta);
    elemento.textContent = texto;
    if(clase) elemento.classList.add(clase);
    return elemento;
}

export function mostrarClima(contenedor, ciudad, clima) {
    contenedor.innerHTML = "";

    const tarjeta = document.createElement("article")
    tarjeta.classList.add("tarjeta");

    tarjeta.append(
        crearElemento("h2", ciudad.name),
        crearElemento("p", describirUbicacion(ciudad), "ubicacion"),
        crearElemento("p", formatearTemperatura(clima.temperatura, clima.unidadTemperatura), "temperatura"),
        crearElemento("p", describirClima(clima.codigo)),
        crearElemento("p",`Viento: ${formatearViento(clima.viento, clima.unidadViento)}`),
        crearElemento("p", `Hora de la medición: ${formatearHora(clima.hora)}`)
    );

    contenedor.append(tarjeta);
}

export function limpiarClima(contenedor) {
    contenedor.innerHTML = "";
}