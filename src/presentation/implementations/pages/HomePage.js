// src/presentation/implementations/pages/HomePage.js

import { NumberStringInput } from '../components/NumberStringInput.js';
import { StatsGrid } from '../components/StatsGrid.js';
import { TablaFrecuencias } from '../components/TablaFrecuencias.js';
import { Histograma } from '../components/Histograma.js';
import { GraficaPastel } from '../components/GraficaPastel.js';

/**
 * @class HomePage
 * @description Página principal que orquesta todos los componentes de la UI y
 *              gestiona la interacción con el StatsService.
 */
export class HomePage {
    /**
     * @property {HTMLElement} #elemento - El elemento DOM raíz de esta página.
     */
    #elemento;
    /**
     * @type {import('../../../application/StatsService.js').StatsService}
     */
    #statsService;

    // Componentes de la UI
    /** @type {NumberStringInput} */ #numberInputComponent;
    /** @type {StatsGrid} */ #statsGridComponent;
    /** @type {TablaFrecuencias} */ #tablaFrecuenciasComponent;
    /** @type {Histograma} */ #histogramaComponent;
    /** @type {GraficaPastel} */ #graficaPastelComponent;


    /**
     * Crea una instancia de HomePage.
     * @param {import('../../../application/StatsService.js').StatsService} statsService - Instancia del servicio de estadísticas.
     */
    constructor(statsService) {
        this.#statsService = statsService;
        this.#elemento = document.createElement('div');
        this.#elemento.className = 'home-page';

        this.#numberInputComponent = new NumberStringInput();
        this.#statsGridComponent = new StatsGrid();
        this.#tablaFrecuenciasComponent = new TablaFrecuencias();
        this.#histogramaComponent = new Histograma();
        this.#graficaPastelComponent = new GraficaPastel();

        this.#render();
        this.#configurarEventos();
        this.#inicializarResultados(); // Mostrar estado inicial "vacío"
    }

    /**
     * Renderiza la estructura interna de la página, montando los componentes.
     */
    #render() {
        this.#elemento.appendChild(this.#numberInputComponent.getElemento());

        const resultsSection = document.createElement('section');
        resultsSection.className = 'results-section';
        resultsSection.id = 'results-section';
        resultsSection.style.display = 'none'; // Ocultar inicialmente

        const statsContainer = document.createElement('div');
        statsContainer.id = 'stats-container';
        statsContainer.appendChild(this.#statsGridComponent.getElemento());

        const chartsTablesContainer = document.createElement('div');
        chartsTablesContainer.className = 'charts-tables-grid'; // Clase para grid de gráficos/tablas
        chartsTablesContainer.appendChild(this.#tablaFrecuenciasComponent.getElemento());
        chartsTablesContainer.appendChild(this.#histogramaComponent.getElemento());
        chartsTablesContainer.appendChild(this.#graficaPastelComponent.getElemento());

        resultsSection.appendChild(statsContainer);
        resultsSection.appendChild(chartsTablesContainer);
        
        this.#elemento.appendChild(resultsSection);
    }

    /**
     * Configura los event listeners para las interacciones del usuario.
     */
    #configurarEventos() {
        this.#numberInputComponent.getElemento().addEventListener('calcularEstadisticas', (event) => {
            this.#handleCalcularEstadisticas(event.detail.cadena);
        });

        this.#numberInputComponent.getElemento().addEventListener('limpiarResultados', () => {
            this.#handleLimpiarResultados();
        });
    }

    /**
     * Maneja el evento de calcular estadísticas.
     * @param {string} cadenaNumeros - La cadena de números ingresada por el usuario.
     */
    #handleCalcularEstadisticas(cadenaNumeros) {
        if (cadenaNumeros.trim() === '') {
            this.#numberInputComponent.mostrarMensaje("Ingresa al menos un número.", "error");
            this.#handleLimpiarResultados(); // Limpiar resultados anteriores
            return;
        }

        this.#numberInputComponent.ocultarMensaje();

        const resultados = this.#statsService.procesarCadenaYCalcularEstadisticas(cadenaNumeros);
        
        if (resultados.advertenciaParseo) {
            this.#numberInputComponent.mostrarMensaje(resultados.advertenciaParseo, "warning");
        }

        // Si después del parseo no hay números válidos
        if (resultados.totalDatos === 0) {
            this.#numberInputComponent.mostrarMensaje("No se encontraron números válidos para calcular estadísticas.", "error");
            this.#handleLimpiarResultados();
            return;
        }

        this.#statsGridComponent.actualizar(resultados);
        this.#tablaFrecuenciasComponent.actualizar(resultados.tablaFrecuencias);
        this.#histogramaComponent.actualizar(resultados.datosHistograma);
        this.#graficaPastelComponent.actualizar(resultados.tablaFrecuencias); // Usa tabla de frecuencias para la gráfica de pastel

        this.#mostrarResultados(true);
    }

    /**
     * Maneja el evento de limpiar resultados.
     */
    #handleLimpiarResultados() {
        this.#numberInputComponent.limpiarInput();
        this.#numberInputComponent.ocultarMensaje();
        this.#inicializarResultados(); // Restablecer todos los componentes a su estado inicial
        this.#mostrarResultados(false);
    }

    /**
     * Inicializa o resetea los componentes de resultados a su estado "N/A" o vacío.
     */
    #inicializarResultados() {
        this.#statsGridComponent.actualizar({
            media: 'N/A',
            mediana: 'N/A',
            moda: ['N/A'],
            min: 'N/A',
            max: 'N/A',
            totalDatos: 'N/A'
        });
        this.#tablaFrecuenciasComponent.actualizar([]);
        this.#histogramaComponent.actualizar(null);
        this.#graficaPastelComponent.actualizar([]);
    }

    /**
     * Muestra u oculta la sección de resultados.
     * @param {boolean} mostrar - true para mostrar, false para ocultar.
     */
    #mostrarResultados(mostrar) {
        const resultsSection = this.#elemento.querySelector('#results-section');
        if (mostrar) {
            resultsSection.style.display = 'grid'; // Usar grid para la disposición
        } else {
            resultsSection.style.display = 'none';
        }
    }

    /**
     * Obtiene el elemento DOM de la página.
     * @returns {HTMLElement} El elemento DOM raíz de la HomePage.
     */
    getElemento() {
        return this.#elemento;
    }
}
