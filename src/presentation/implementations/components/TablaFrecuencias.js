// src/presentation/implementations/components/TablaFrecuencias.js

/**
 * @class TablaFrecuencias
 * @description Componente para mostrar la tabla de frecuencias de los números.
 */
export class TablaFrecuencias {
    /**
     * @property {HTMLElement} #elemento - El elemento DOM raíz de este componente.
     */
    #elemento;

    constructor() {
        this.#elemento = document.createElement('div');
        this.#elemento.className = 'table-container frequency-table';
        this.actualizar([]); // Inicializar con tabla vacía
    }

    /**
     * Actualiza la tabla de frecuencias con los nuevos datos.
     * @param {import('../../../core/Casosdeusos/CalculateStats.js').FrecuenciaItem[]} datosFrecuencia - Array de objetos con valor, frecuencia y porcentaje.
     */
    actualizar(datosFrecuencia) {
        if (!datosFrecuencia || datosFrecuencia.length === 0) {
            this.#elemento.innerHTML = `
                <h2>Tabla de Frecuencias</h2>
                <p style="text-align: center; color: var(--color-text-light);">No hay datos para mostrar la tabla de frecuencias.</p>
            `;
            return;
        }

        let tablaHTML = `
            <h2>Tabla de Frecuencias</h2>
            <table>
                <thead>
                    <tr>
                        <th>Valor</th>
                        <th>Frecuencia Absoluta</th>
                        <th>Porcentaje</th>
                    </tr>
                </thead>
                <tbody>
        `;

        datosFrecuencia.forEach(item => {
            tablaHTML += `
                <tr>
                    <td>${item.valor}</td>
                    <td>${item.frecuencia}</td>
                    <td>${item.porcentaje}</td>
                </tr>
            `;
        });

        tablaHTML += `
                </tbody>
            </table>
        `;
        this.#elemento.innerHTML = tablaHTML;
    }

    /**
     * Obtiene el elemento DOM del componente.
     * @returns {HTMLElement} El elemento DOM raíz del componente.
     */
    getElemento() {
        return this.#elemento;
    }
}
