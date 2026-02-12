// src/presentation/implementations/components/NumberStringInput.js

/**
 * @class NumberStringInput
 * @description Componente para la entrada de la cadena de números y los botones de acción.
 *              Emite eventos cuando se solicita calcular o limpiar.
 */
export class NumberStringInput {
    /**
     * @property {HTMLElement} #elemento - El elemento DOM raíz de este componente.
     */
    #elemento;
    /**
     * @property {HTMLTextAreaElement} #inputTextArea - El elemento textarea para la entrada de números.
     */
    #inputTextArea;
    /**
     * @property {HTMLElement} #mensajeElemento - El elemento donde se muestran los mensajes al usuario.
     */
    #mensajeElemento;

    constructor() {
        this.#elemento = document.createElement('section');
        this.#elemento.className = 'input-section';
        this.#render();
        this.#configurarEventos();
    }

    /**
     * Renderiza la estructura interna del componente.
     */
    #render() {
        this.#elemento.innerHTML = `
            <textarea
                id="number-input"
                placeholder="Ingresa tu secuencia de números separados por comas, espacios o punto y coma"
            ></textarea>
            <div class="button-group">
                <button id="calcular-btn" class="primary">Calcular Estadísticas</button>
                <button id="limpiar-btn" class="secondary">Limpiar</button>
            </div>
            <div id="message-area" class="message"></div>
        `;
        this.#inputTextArea = this.#elemento.querySelector('#number-input');
        this.#mensajeElemento = this.#elemento.querySelector('#message-area');
    }

    /**
     * Configura los event listeners para los botones.
     */
    #configurarEventos() {
        this.#elemento.querySelector('#calcular-btn').addEventListener('click', () => {
            // Emitir un evento personalizado para que el controlador lo gestione
            const evento = new CustomEvent('calcularEstadisticas', {
                detail: {
                    cadena: this.#inputTextArea.value
                }
            });
            this.#elemento.dispatchEvent(evento);
        });

        this.#elemento.querySelector('#limpiar-btn').addEventListener('click', () => {
            this.limpiarInput();
            this.ocultarMensaje();
            const evento = new CustomEvent('limpiarResultados');
            this.#elemento.dispatchEvent(evento);
        });
    }

    /**
     * Obtiene el elemento DOM del componente.
     * @returns {HTMLElement} El elemento DOM raíz del componente.
     */
    getElemento() {
        return this.#elemento;
    }

    /**
     * Limpia el campo de texto de entrada.
     */
    limpiarInput() {
        this.#inputTextArea.value = '';
    }

    /**
     * Muestra un mensaje al usuario.
     * @param {string} mensaje - El texto del mensaje.
     * @param {'warning' | 'error'} tipo - El tipo de mensaje ('warning' o 'error').
     */
    mostrarMensaje(mensaje, tipo) {
        this.#mensajeElemento.textContent = mensaje;
        this.#mensajeElemento.className = `message show ${tipo}`;
    }

    /**
     * Oculta el mensaje actual.
     */
    ocultarMensaje() {
        this.#mensajeElemento.className = 'message';
        this.#mensajeElemento.textContent = '';
    }
}
