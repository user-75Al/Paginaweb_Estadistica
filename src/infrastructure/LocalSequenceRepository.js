// src/infrastructure/LocalSequenceRepository.js

import { SequenceRepository } from '../core/repositories/SequenceRepository.js';
import { NumericSequence } from '../core/entities/NumericSequence.js';

/**
 * @class LocalSequenceRepository
 * @extends SequenceRepository
 * @description Implementación concreta del repositorio que almacena la secuencia de números en memoria local.
 */
export class LocalSequenceRepository extends SequenceRepository {
    /**
     * @type {NumericSequence | null}
     */
    #numericSequence = null;

    constructor() {
        super();
    }

    /**
     * Guarda una secuencia de números en memoria.
     * @param {number[]} numeros - El array de números a guardar.
     */
    guardarSecuencia(numeros) {
        this.#numericSequence = new NumericSequence(numeros);
    }

    /**
     * Obtiene la secuencia de números almacenada.
     * @returns {number[]} El array de números almacenado, o un array vacío si no hay secuencia.
     */
    obtenerSecuencia() {
        return this.#numericSequence ? this.#numericSequence.obtenerNumeros() : [];
    }

    /**
     * Limpia la secuencia almacenada.
     */
    limpiarSecuencia() {
        this.#numericSequence = null;
    }
}
