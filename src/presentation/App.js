// src/presentation/App.js

import { Layout } from './implementations/components/Layout.js';
import { HomePage } from './implementations/pages/HomePage.js';
import { StatsService } from '../application/StatsService.js';
import { LocalSequenceRepository } from '../infrastructure/LocalSequenceRepository.js';

/**
 * @class App
 * @description Clase principal de la aplicación que inicializa el layout,
 *              inyecta dependencias y monta la página principal.
 */
export class App {
    /**
     * @property {HTMLElement} #rootElement - El elemento DOM donde se montará la aplicación.
     */
    #rootElement;
    /**
     * @type {Layout}
     */
    #layout;
    /**
     * @type {HomePage}
     */
    #homePage;

    /**
     * Crea una instancia de App.
     * @param {string} rootId - El ID del elemento DOM donde la aplicación debe ser montada.
     */
    constructor(rootId) {
        this.#rootElement = document.getElementById(rootId);
        if (!this.#rootElement) {
            console.error(`Error: Elemento con ID '${rootId}' no encontrado. No se puede iniciar la aplicación.`);
            return;
        }

        // Inyección de dependencias
        const sequenceRepository = new LocalSequenceRepository();
        const statsService = new StatsService(sequenceRepository);

        this.#layout = new Layout();
        this.#homePage = new HomePage(statsService);

        this.#mount();
    }

    /**
     * Monta los componentes en el DOM.
     */
    #mount() {
        this.#rootElement.appendChild(this.#layout.getElemento());
        const mainContentArea = this.#layout.getContenidoPrincipalElemento();
        if (mainContentArea) {
            mainContentArea.appendChild(this.#homePage.getElemento());
        } else {
            console.error("No se encontró el área de contenido principal para montar la HomePage.");
        }
    }
}
