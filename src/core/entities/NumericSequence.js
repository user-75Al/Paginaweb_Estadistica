// src/core/entities/NumericSequence.js

/**
 * @class NumericSequence
 * @description Entidad que representa una secuencia de números válidos.
 *              Almacena el array de números para ser utilizado en los casos de uso.
 */
export class NumericSequence {
    /**
     * @property {number[]} _numeros - Array de números válidos.
     */
    _numeros;

    /**
     * Crea una instancia de NumericSequence.
     * @param {number[]} numeros - Un array de números.
     */
    constructor(numeros) {
        if (!Array.isArray(numeros) || !numeros.every(num => typeof num === 'number' && !isNaN(num))) {
            throw new Error("NumericSequence debe inicializarse con un array de números válidos.");
        }
        this._numeros = [...numeros]; // Copia defensiva del array
    }

    /**
     * Obtiene la secuencia de números.
     * @returns {number[]} El array de números.
     */
    obtenerNumeros() {
        return [...this._numeros]; // Retorna una copia para evitar mutaciones externas
    }

    /**
     * Obtiene el número de elementos en la secuencia.
     * @returns {number} La cantidad total de números.
     */
    obtenerCantidad() {
        return this._numeros.length;
    }
}
