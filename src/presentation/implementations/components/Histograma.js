// src/presentation/implementations/components/Histograma.js

/**
 * @class Histograma
 * @description Componente para renderizar un histograma utilizando Chart.js.
 */
export class Histograma {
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
            <h2>Histograma</h2>
            <div style="max-height: 400px;"><canvas></canvas></div>
        `;
        this.#canvas = this.#elemento.querySelector('canvas');
    }

    /**
     * Actualiza el histograma con nuevos datos.
     * @param {import('../../../core/Casosdeusos/GenerateHistogramBins.js').BinData | null} datosHistograma - Los datos de los bins para el histograma.
     */
    actualizar(datosHistograma) {
        if (this.#chartInstance) {
            this.#chartInstance.destroy(); // Destruir la instancia anterior del gráfico
        }

        if (!datosHistograma || datosHistograma.counts.every(c => c === 0)) {
            this.#elemento.querySelector('div').innerHTML = '<p style="text-align: center; color: var(--color-text-light);">No hay datos suficientes para generar el histograma.</p>';
            return;
        }

        this.#elemento.querySelector('div').innerHTML = '<canvas></canvas>';
        this.#canvas = this.#elemento.querySelector('canvas');

        const ctx = this.#canvas.getContext('2d');
        this.#chartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: datosHistograma.labels,
                datasets: [{
                    label: 'Frecuencia',
                    data: datosHistograma.counts,
                    backgroundColor: 'rgba(30, 58, 95, 0.8)', // var(--color-primary) con opacidad
                    borderColor: 'rgba(30, 58, 95, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Distribución de Frecuencias',
                        font: {
                            size: 16,
                            family: 'Inter'
                        },
                        color: 'var(--color-primary)'
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Intervalos de Valores',
                            font: {
                                size: 14,
                                family: 'Inter'
                            },
                            color: 'var(--color-text-dark)'
                        },
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Frecuencia',
                            font: {
                                size: 14,
                                family: 'Inter'
                            },
                            color: 'var(--color-text-dark)'
                        },
                        beginAtZero: true,
                        ticks: {
                            precision: 0 // No decimales en la frecuencia
                        }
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
