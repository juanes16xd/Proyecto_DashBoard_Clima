import { Weather_URL } from "../config.js";

export async function obtenerClima({latitude, longitude}, unidad) {
    const parametros = new URLSearchParams({
     latitude,
     longitude,
     current: "temperature_2m,weather_code,wind_speed_10m",
     temperature_unit: unidad,
     timezone: "auto",
    });

 const respuesta = await fetch(`${Weather_URL}?${parametros}`);

 if(!respuesta.ok) {
    throw new Error(`Error al obtener el clima (${respuesta.status})`);
 }

 const datos = await respuesta.json();

 return {
    temperatura: datos.current.temperature_2m,
    unidadTemperatura: datos.current_units.temperature_2m,
    viento: datos.current.wind_speed_10m,
    unidadViento: datos.current_units.wind_speed_10m,
    codigo: datos.current.weather_code,
    hora: datos.current.time,
  };
}