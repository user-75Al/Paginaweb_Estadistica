// src/presentation/implementations/components/StatsGrid.js

/**
 * @class StatsGrid
 * @description Componente para mostrar las métricas estadísticas clave en una cuadrícula.
 */
export class StatsGrid {
    /**
     * @property {HTMLElement} #elemento - El elemento DOM raíz de este componente.
     */
    #elemento;

    constructor() {
        this.#elemento = document.createElement('section');
        this.#elemento.className = 'stats-grid';
        this.actualizar({
            media: 'N/A',
            mediana: 'N/A',
            moda: ['N/A'],
            min: 'N/A',
            max: 'N/A',
            totalDatos: 'N/A'
        }); // Inicializar con valores N/A
    }

    /**
     * Actualiza la visualización de la cuadrícula de estadísticas.
     * @param {object} stats - Un objeto con las estadísticas a mostrar.
     * @param {number | string} stats.media - La media aritmética.
     * @param {number | string} stats.mediana - La mediana.
     * @param {(number | string)[]} stats.moda - La moda (puede ser un array).
     * @param {number | string} stats.min - El valor mínimo.
     * @param {number | string} stats.max - El valor máximo.
     * @param {number | string} stats.totalDatos - El total de datos.
     */
    actualizar(stats) {
        this.#elemento.innerHTML = `
            ${this.#crearTarjeta('Media', stats.media)}
            ${this.#crearTarjeta('Mediana', stats.mediana)}
            ${this.#crearTarjeta('Moda', Array.isArray(stats.moda) ? stats.moda.join(', ') : stats.moda)}
            ${this.#crearTarjeta('Mínimo', stats.min)}
            ${this.#crearTarjeta('Máximo', stats.max)}
            ${this.#crearTarjeta('Total Datos', stats.totalDatos)}
        `;
    }

    /**
     * Crea el HTML para una tarjeta de estadística individual.
     * @param {string} titulo - El título de la estadística.
     * @param {string | number} valor - El valor de la estadística.
     * @returns {string} El HTML de la tarjeta.
     */
    #crearTarjeta(titulo, valor) {
        return `
            <div class="stat-card">
                <h3>${titulo}</h3>
                <p>${valor}</p>
            </div>
        `;
    }

    /**
     * Obtiene el elemento DOM del componente.
     * @returns {HTMLElement} El elemento DOM raíz del componente.
     */
    getElemento() {
        return this.#elemento;
    }
}
