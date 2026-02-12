// src/presentation/implementations/components/Layout.js

/**
 * @class Layout
 * @description Componente que renderiza la estructura básica de la página, incluyendo
 *              el encabezado con título y subtítulo, y un área para el contenido principal.
 */
export class Layout {
    /**
     * @property {HTMLElement} #elemento - El elemento DOM raíz de este componente.
     */
    #elemento;

    constructor() {
        this.#elemento = document.createElement('div');
        this.#elemento.className = 'layout'; // Clase para estilos específicos del layout si se necesitan
        this.#render();
    }

    /**
     * Renderiza la estructura interna del layout.
     */
    #render() {
        this.#elemento.innerHTML = `
            <header class="header">
                <h1>Calculadora de Estadísticas Descriptivas</h1>
                <p>Análisis rápido y visual de tus secuencias numéricas</p>
            </header>
            <main id="main-content-area" class="main-content-area"></main>
        `;
    }

    /**
     * Obtiene el elemento DOM del layout.
     * @returns {HTMLElement} El elemento DOM raíz del layout.
     */
    getElemento() {
        return this.#elemento;
    }

    /**
     * Obtiene el área de contenido principal donde se montarán otros componentes.
     * @returns {HTMLElement} El elemento DOM del área de contenido.
     */
    getContenidoPrincipalElemento() {
        return this.#elemento.querySelector('#main-content-area');
    }
}
