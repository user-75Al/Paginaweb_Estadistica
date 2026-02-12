// src/core/Casosdeusos/GenerateHistogramBins.js

/**
 * @typedef {object} BinData
 * @property {string[]} labels - Etiquetas para los bins (ej. "0-10", "10-20").
 * @property {number[]} counts - Conteo de elementos en cada bin.
 * @property {number} min - Valor mínimo de los datos.
 * @property {number} max - Valor máximo de los datos.
 */

/**
 * @class GenerateHistogramBins
 * @description Caso de uso para generar los intervalos (bins) y las frecuencias
 *              para la construcción de un histograma.
 */
export class GenerateHistogramBins {

    /**
     * Calcula el número de bins usando la Regla de Sturges.
     * k = 1 + 3.322 log10(n)
     * @param {number} n - El número total de datos.
     * @returns {number} El número recomendado de bins.
     */
    _calcularNumeroDeBinsSturges(n) {
        if (n <= 1) return 1; // Mínimo un bin para un solo dato o menos
        return Math.ceil(1 + 3.322 * Math.log10(n));
    }

    /**
     * Ejecuta el caso de uso para generar los datos del histograma.
     * @param {number[]} numeros - Array de números para el histograma.
     * @returns {BinData | null} Un objeto con las etiquetas y los conteos de los bins, o null si no hay datos.
     */
    ejecutar(numeros) {
        if (!numeros || numeros.length === 0) {
            return null;
        }

        const min = Math.min(...numeros);
        const max = Math.max(...numeros);

        if (min === max) {
            // Caso especial: todos los números son iguales. Un solo bin.
            return {
                labels: [`${min}`],
                counts: [numeros.length],
                min: min,
                max: max
            };
        }

        const n = numeros.length;
        const k = Math.max(5, this._calcularNumeroDeBinsSturges(n)); // Mínimo 5 bins, como se especifica

        const rango = max - min;
        const anchoBin = rango / k;

        const bins = Array(k).fill(0);
        const labels = [];

        // Asegurarse de que el último bin capture el valor máximo si anchoBin no es perfecto
        let limiteSuperiorAjustado = min;
        for (let i = 0; i < k; i++) {
            const limiteInferior = min + i * anchoBin;
            limiteSuperiorAjustado = min + (i + 1) * anchoBin;

            // Ajuste para que el último bin incluya el máximo
            if (i === k - 1) {
                limiteSuperiorAjustado = max;
            }

            labels.push(`${limiteInferior.toFixed(2)} - ${limiteSuperiorAjustado.toFixed(2)}`);
        }
        
        numeros.forEach(num => {
            let indiceBin = Math.floor((num - min) / anchoBin);
            // Asegurarse de que el valor máximo caiga en el último bin
            if (indiceBin === k) {
                indiceBin = k - 1;
            }
            if (indiceBin >= 0 && indiceBin < k) {
                bins[indiceBin]++;
            }
        });

        return {
            labels: labels,
            counts: bins,
            min: min,
            max: max
        };
    }
}
