import { validarBusqueda } from "./utils/validaciones.js";
import { buscarCiudades } from "./api/geocodificacion.js";
import { mostrarListaCiudades, limpiarResultados } from "./ui/resultados.js";
import { mostrarMensaje, establecerCargando } from "./ui/estado.js";
import { unidadPorDefecto } from "./config.js";
import { obtenerClima } from "./api/clima.js";
import { mostrarClima, limpiarClima } from "./ui/clima.js";

const formulario = document.querySelector("#formulario-busqueda");
const inputCiudad = document.querySelector("#ciudad");
const botonBuscar = document.querySelector("#btn-buscar")
const estado = document.querySelector("#estado");
const resultados = document.querySelector("#resultados");
const contenedorClima = document.querySelector("#clima");

let unidadActual = unidadPorDefecto;
let ciudadesEncontradas = [];

async function conCarga(tarea) {
    establecerCargando(botonBuscar, inputCiudad, true);
    try {
        await tarea();
    }finally{
        establecerCargando(botonBuscar, inputCiudad, false);
    }
}

async function seleccionarCiudad(ciudad) {
    limpiarResultados(resultados);
    limpiarClima(contenedorClima);
    mostrarMensaje(estado, "Consultando el clima...");

    try {
        const clima = await obtenerClima(ciudad, unidadActual);
        mostrarClima(contenedorClima, ciudad, clima);
        mostrarMensaje(estado, "");
    }catch(error) {
        mostrarMensaje(estado, "No fue posible obtener el clima. Intente de nuevo.", true);
        console.error(error);
    }
}


async function manejarBusqueda(texto) {
    limpiarResultados(resultados);
    limpiarClima(contenedorClima);
    mostrarMensaje(estado, "Buscando ciudades...");

    try {
        ciudadesEncontradas = await buscarCiudades(texto);
        
        if(ciudadesEncontradas.length === 0) {
            mostrarMensaje(estado, "No se encontraron ciudades con ese nombre.", true);
            return;
        }

        if(ciudadesEncontradas.length === 1) {
            await seleccionarCiudad(ciudadesEncontradas[0]);
            return;
        }

        mostrarMensaje(estado, "");
        mostrarListaCiudades(resultados, ciudadesEncontradas);
    }catch(error) {
        mostrarMensaje(estado, "No fue posible obtener las ciudades. Intenta de nuevo.", true);
        console.error(error);
    }
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const validacion = validarBusqueda(inputCiudad.value);
    if(!validacion.valido) {
        mostrarMensaje(estado, validacion.mensaje, true);
        return;
    }

    conCarga(() => manejarBusqueda(validacion.texto));
});

resultados.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-indice]");
    if(!boton) return;

    const ciudad = ciudadesEncontradas[Number(boton.dataset.indice)];
    conCarga(() => seleccionarCiudad(ciudad));
});