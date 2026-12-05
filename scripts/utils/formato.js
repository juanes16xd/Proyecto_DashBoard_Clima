export function describirUbicacion(ciudad) {
    return [ciudad.admin1, ciudad.country].filter(Boolean).join(", ");
}

export function formatearTemperatura(valor, unidad) {
    return `${Math.round(valor)} ${unidad}`;
}

export function formatearViento(valor, unidad) {
    return `${valor.toLocaleString("es-CO")} ${unidad}`;
}

//La API ya entrega la hora local de la ciudad,solo se toma la parte de la hora
export function formatearHora(textoHora) {
    return textoHora.split("T")[1];
}