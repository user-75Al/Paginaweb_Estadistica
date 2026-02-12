// src/presentation/index.js

import { App } from './App.js';

// Espera a que el DOM esté completamente cargado antes de inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    // Crea una instancia de la aplicación, especificando el ID del elemento raíz en index.html
    const app = new App('app');
});
