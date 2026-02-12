// src/core/Casosdeusos/CalculateStats.js

/**
 * @typedef {object} FrecuenciaItem
 * @property {number} valor - El valor numérico.
 * @property {number} frecuencia - La frecuencia absoluta de ese valor.
 * @property {string} porcentaje - El porcentaje de aparición de ese valor (ej. "25.00%").
 */

/**
 * @class CalculateStats
 * @description Caso de uso para calcular varias estadísticas descriptivas
 *              a partir de una secuencia de números.
 */
export class CalculateStats {

    /**
     * Calcula la media aritmética de un array de números.
     * @param {number[]} numeros - Array de números.
     * @returns {number} La media aritmética o NaN si el array está vacío.
     */
    calcularMedia(numeros) {
        if (!numeros || numeros.length === 0) {
            return NaN;
        }
        const suma = numeros.reduce((acc, curr) => acc + curr, 0);
        return suma / numeros.length;
    }

    /**
     * Calcula la mediana de un array de números.
     * @param {number[]} numeros - Array de números.
     * @returns {number} La mediana o NaN si el array está vacío.
     */
    calcularMediana(numeros) {
        if (!numeros || numeros.length === 0) {
            return NaN;
        }
        const ordenados = [...numeros].sort((a, b) => a - b);
        const medio = Math.floor(ordenados.length / 2);

        if (ordenados.length % 2 === 0) {
            // Si es par, promedio de los dos centrales
            return (ordenados[medio - 1] + ordenados[medio]) / 2;
        } else {
            // Si es impar, el valor central
            return ordenados[medio];
        }
    }

    /**
     * Calcula la moda de un array de números (puede ser multimodal).
     * @param {number[]} numeros - Array de números.
     * @returns {number[]} Un array con los valores de la moda o un array vacío si no hay moda clara (todos tienen la misma frecuencia).
     */
    calcularModa(numeros) {
        if (!numeros || numeros.length === 0) {
            return [];
        }

        const frecuencias = {};
        numeros.forEach(num => {
            frecuencias[num] = (frecuencias[num] || 0) + 1;
        });

        let moda = [];
        let frecuenciaMaxima = 0;

        for (const valor in frecuencias) {
            if (frecuencias[valor] > frecuenciaMaxima) {
                frecuenciaMaxima = frecuencias[valor];
                moda = [parseFloat(valor)]; // Nueva moda encontrada
            } else if (frecuencias[valor] === frecuenciaMaxima) {
                moda.push(parseFloat(valor)); // Otra moda con la misma frecuencia
            }
        }

        // Si todos los números tienen la misma frecuencia, no hay una moda distintiva.
        // Ejemplo: [1, 2, 3, 4] -> todas con frecuencia 1.
        if (moda.length === Object.keys(frecuencias).length && Object.keys(frecuencias).length > 1) {
            return [];
        }

        return moda.sort((a, b) => a - b);
    }

    /**
     * Calcula el valor mínimo de un array de números.
     * @param {number[]} numeros - Array de números.
     * @returns {number} El valor mínimo o Infinity si el array está vacío.
     */
    calcularMinimo(numeros) {
        if (!numeros || numeros.length === 0) {
            return Infinity;
        }
        return Math.min(...numeros);
    }

    /**
     * Calcula el valor máximo de un array de números.
     * @param {number[]} numeros - Array de números.
     * @returns {number} El valor máximo o -Infinity si el array está vacío.
     */
    calcularMaximo(numeros) {
        if (!numeros || numeros.length === 0) {
            return -Infinity;
        }
        return Math.max(...numeros);
    }

    /**
     * Genera una tabla de frecuencias absolutas y relativas.
     * @param {number[]} numeros - Array de números.
     * @returns {FrecuenciaItem[]} Un array de objetos con valor, frecuencia y porcentaje.
     */
    generarTablaFrecuencias(numeros) {
        if (!numeros || numeros.length === 0) {
            return [];
        }

        const totalDatos = numeros.length;
        const frecuencias = {};

        numeros.forEach(num => {
            frecuencias[num] = (frecuencias[num] || 0) + 1;
        });

        const tabla = Object.keys(frecuencias).map(valor => {
            const valNum = parseFloat(valor);
            const freq = frecuencias[valor];
            const porcentaje = ((freq / totalDatos) * 100).toFixed(2) + '%';
            return { valor: valNum, frecuencia: freq, porcentaje: porcentaje };
        });

        // Ordenar la tabla por valor numérico
        return tabla.sort((a, b) => a.valor - b.valor);
    }

    /**
     * Calcula el total de datos válidos.
     * @param {number[]} numeros - Array de números.
     * @returns {number} La cantidad de números en el array.
     */
    calcularTotalDatos(numeros) {
        if (!numeros) {
            return 0;
        }
        return numeros.length;
    }
}
