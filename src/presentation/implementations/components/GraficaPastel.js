// src/presentation/implementations/components/GraficaPastel.js

/**
 * @class GraficaPastel
 * @description Componente para renderizar una gráfica de pastel utilizando Chart.js.
 *              Muestra la distribución de frecuencias relativas de los valores.
 */
export class GraficaPastel {
    /**
     * @property {HTMLElement} #elemento - El elemento DOM raíz de este componente.
     */
    #elemento;
    /**
     * @property {HTMLCanvasElement} #canvas - El elemento canvas donde se dibujará el gráfico.
     */
    #canvas;
    /**
     * @property {Chart | null} #chartInstance - La instancia de Chart.js.
     */
    #chartInstance = null;

    constructor() {
        this.#elemento = document.createElement('div');
        this.#elemento.className = 'chart-container';
        this.#elemento.innerHTML = `
            <h2>Distribución por Valores</h2>
            <div style="max-height: 400px;"><canvas></canvas></div>
        `;
        this.#canvas = this.#elemento.querySelector('canvas');
    }

    /**
     * Actualiza la gráfica de pastel con nuevos datos.
     * @param {import('../../../core/Casosdeusos/CalculateStats.js').FrecuenciaItem[]} datosFrecuencia - Array de objetos con valor, frecuencia y porcentaje.
     */
    actualizar(datosFrecuencia) {
        if (this.#chartInstance) {
            this.#chartInstance.destroy(); // Destruir la instancia anterior del gráfico
        }

        if (!datosFrecuencia || datosFrecuencia.length === 0) {
            this.#elemento.querySelector('div').innerHTML = '<p style="text-align: center; color: var(--color-text-light);">No hay datos para mostrar la gráfica de pastel.</p>';
            return;
        }

        this.#elemento.querySelector('div').innerHTML = '<canvas></canvas>';
        this.#canvas = this.#elemento.querySelector('canvas');

        const labels = datosFrecuencia.map(item => String(item.valor));
        const data = datosFrecuencia.map(item => item.frecuencia);
        
        // Colores dinámicos para la gráfica de pastel
        const backgroundColors = [
            '#1E3A5F', '#E6B91E', '#A3E4D7', '#F6D8A3', '#8B5CF6',
            '#EC4899', '#34D399', '#FB7185', '#60A5FA', '#FBBF24'
        ];
        const borderColors = [
            '#1E3A5F', '#E6B91E', '#A3E4D7', '#F6D8A3', '#8B5CF6',
            '#EC4899', '#34D399', '#FB7185', '#60A5FA', '#FBBF24'
        ];


        const ctx = this.#canvas.getContext('2d');
        this.#chartInstance = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: backgroundColors.slice(0, labels.length),
                    borderColor: borderColors.slice(0, labels.length),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            font: {
                                family: 'Inter'
                            },
                            color: 'var(--color-text-dark)'
                        }
                    },
                    title: {
                        display: true,
                        text: 'Frecuencia de Valores',
                        font: {
                            size: 16,
                            family: 'Inter'
                        },
                        color: 'var(--color-primary)'
                    }
                }
            }
        });
    }

    /**
     * Obtiene el elemento DOM del componente.
     * @returns {HTMLElement} El elemento DOM raíz del componente.
     */
    getElemento() {
        return this.#elemento;
    }
}
