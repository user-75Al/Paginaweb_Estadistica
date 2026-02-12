// src/core/Casosdeusos/ParseNumberString.js

/**
 * @typedef {object} ResultadoParseo
 * @property {number[]} numeros - Array de números válidos extraídos.
 * @property {string | null} advertencia - Mensaje de advertencia si se descartaron caracteres no numéricos, o null.
 */

/**
 * @class ParseNumberString
 * @description Caso de uso para parsear una cadena de texto que contiene números
 *              separados por comas, espacios o punto y coma, extrayendo solo los números válidos.
 */
export class ParseNumberString {

    /**
     * Ejecuta el caso de uso para parsear la cadena.
     * @param {string} cadenaNumeros - La cadena de texto de entrada con números.
     * @returns {ResultadoParseo} Un objeto que contiene el array de números y un posible mensaje de advertencia.
     */
    ejecutar(cadenaNumeros) {
        const numerosValidos = [];
        let advertencia = null;

        if (!cadenaNumeros || cadenaNumeros.trim() === '') {
            return { numeros: [], advertencia: null };
        }

        // Reemplazar todos los separadores comunes (espacio, coma, punto y coma) con un único separador para dividir
        // Y limpiar múltiples separadores consecutivos
        const cadenaLimpia = cadenaNumeros
            .replace(/[,\s;]+/g, ' ') // Reemplaza comas, espacios o punto y coma por un solo espacio
            .trim();

        if (cadenaLimpia === '') {
            return { numeros: [], advertencia: null };
        }

        const partes = cadenaLimpia.split(' ');

        partes.forEach(parte => {
            // Intentar convertir la parte a número
            const numero = parseFloat(parte);

            // Verificar si la parte original es exactamente igual al string del número parseado
            // Esto ayuda a descartar cadenas como "5a", que parseFloat convertiría a 5
            // Pero "5a" no es un número válido completo
            if (!isNaN(numero) && parte.trim() !== '' && String(numero) === parte.trim()) {
                numerosValidos.push(numero);
            } else if (parte.trim() !== '') {
                // Si hay una parte que no es un número válido, emitir advertencia.
                // Evitar advertir por cadenas vacías resultantes de múltiples separadores.
                advertencia = "Se descartaron caracteres o entradas no numéricas.";
            }
        });

        return { numeros: numerosValidos, advertencia: advertencia };
    }
}
