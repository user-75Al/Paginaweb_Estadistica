// src/core/repositories/SequenceRepository.js

/**
 * @interface SequenceRepository
 * @description Puerto abstracto que define la interfaz para el almacenamiento y recuperación
 *              de secuencias numéricas.
 *              Las implementaciones concretas deben adherirse a esta interfaz.
 */
export class SequenceRepository {
    /**
     * Guarda una secuencia de números.
     * @param {number[]} numeros - El array de números a guardar.
     * @returns {void}
     * @abstract
     */
    guardarSecuencia(numeros) {
        throw new Error("El método 'guardarSecuencia' debe ser implementado por la subclase.");
    }

    /**
     * Obtiene la secuencia de números almacenada.
     * @returns {number[]} El array de números almacenado.
     * @abstract
     */
    obtenerSecuencia() {
        throw new Error("El método 'obtenerSecuencia' debe ser implementado por la subclase.");
    }

    /**
     * Limpia la secuencia almacenada.
     * @returns {void}
     * @abstract
     */
    limpiarSecuencia() {
        throw new Error("El método 'limpiarSecuencia' debe ser implementado por la subclase.");
    }
}
