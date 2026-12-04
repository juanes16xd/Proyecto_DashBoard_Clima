import { minimoDeCaracteres}from"../config.js";

export function validarBusqueda(texto) {
    const limpio = texto.trim();

    if(limpio.length < minimoDeCaracteres) {
        return{
            valido: false,
            mensaje: `La búsqueda debe tener al menos ${minimoDeCaracteres} caracteres`
        };
    }
    return {
        valido: true,
        texto: limpio
    };
}