import {Geocoding_URL, maximoDeResultados} from "../config.js";

export async function buscarCiudades(nombre) {
    const url = `${Geocoding_URL}?name=${encodeURIComponent(nombre)}&count=${maximoDeResultados}&language=es&format=json`;
    const respuesta = await fetch(url);
    
    if(!respuesta.ok) {
     throw new Error(`Error en la búsqueda de ciudades: (${respuesta.status})`);
}

const datos = await respuesta.json();

//si no hay considencias, la API no envía la propiedad "results", por lo que usamos el operador de coalescencia nula para devolver un array vacío en ese caso
return datos.results ?? [];
}