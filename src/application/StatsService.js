// src/application/StatsService.js

import { NumericSequence } from '../core/entities/NumericSequence.js';
import { ParseNumberString } from '../core/Casosdeusos/ParseNumberString.js';
import { CalculateStats } from '../core/Casosdeusos/CalculateStats.js';
import { GenerateHistogramBins } from '../core/Casosdeusos/GenerateHistogramBins.js';

/**
 * @typedef {object} EstadisticasCalculadas
 * @property {number | string} media - Media aritmética.
 * @property {number | string} mediana - Mediana.
 * @property {(number | string)[]} moda - Moda(s) o mensaje si no hay.
 * @property {number | string} min - Valor mínimo.
 * @property {number | string} max - Valor máximo.
 * @property {number} totalDatos - Total de datos válidos.
 * @property {import('../core/Casosdeusos/CalculateStats.js').FrecuenciaItem[]} tablaFrecuencias - Tabla de frecuencias.
 * @property {import('../core/Casosdeusos/GenerateHistogramBins.js').BinData | null} datosHistograma - Datos para el histograma.
 * @property {string | null} advertenciaParseo - Mensaje de advertencia si se descartaron caracteres no numéricos.
 */

/**
 * @class StatsService
 * @description Servicio de aplicación que orquesta los casos de uso para
 *              parsear la entrada, almacenar la secuencia y calcular estadísticas.
 */
export class StatsService {
    /**
     * @type {import('../core/repositories/SequenceRepository.js').SequenceRepository}
     */
    #sequenceRepository;
    /**
     * @type {ParseNumberString}
     */
    #parseNumberString;
    /**
     * @type {CalculateStats}
     */
    #calculateStats;
    /**
     * @type {GenerateHistogramBins}
     */
    #generateHistogramBins;

    /**
     * Crea una instancia de StatsService.
     * @param {import('../core/repositories/SequenceRepository.js').SequenceRepository} sequenceRepository - Implementación del repositorio de secuencias.
     */
    constructor(sequenceRepository) {
        this.#sequenceRepository = sequenceRepository;
        this.#parseNumberString = new ParseNumberString();
        this.#calculateStats = new CalculateStats();
        this.#generateHistogramBins = new GenerateHistogramBins();
    }

    /**
     * Procesa una cadena de números, guarda la secuencia y calcula todas las estadísticas.
     * @param {string} cadenaCruda - La cadena de texto cruda ingresada por el usuario.
     * @returns {EstadisticasCalculadas} Un objeto con todas las estadísticas calculadas y advertencias.
     */
    procesarCadenaYCalcularEstadisticas(cadenaCruda) {
        const { numeros, advertencia } = this.#parseNumberString.ejecutar(cadenaCruda);

        this.#sequenceRepository.guardarSecuencia(numeros);

        return this._calcularTodasLasEstadisticas(advertencia);
    }

    /**
     * Calcula todas las estadísticas a partir de la secuencia actualmente almacenada en el repositorio.
     * @param {string | null} [advertenciaExistente=null] - Una advertencia de parseo preexistente.
     * @returns {EstadisticasCalculadas} Un objeto con todas las estadísticas calculadas.
     */
    _calcularTodasLasEstadisticas(advertenciaExistente = null) {
        const numeros = this.#sequenceRepository.obtenerSecuencia();
        const totalDatos = this.#calculateStats.calcularTotalDatos(numeros);

        if (totalDatos === 0) {
            this.#sequenceRepository.limpiarSecuencia(); // Asegurar estado limpio
            return {
                media: 'N/A',
                mediana: 'N/A',
                moda: ['N/A'],
                min: 'N/A',
                max: 'N/A',
                totalDatos: 0,
                tablaFrecuencias: [],
                datosHistograma: null,
                advertenciaParseo: advertenciaExistente
            };
        }

        const media = this.#calculateStats.calcularMedia(numeros);
        const mediana = this.#calculateStats.calcularMediana(numeros);
        const moda = this.#calculateStats.calcularModa(numeros);
        const min = this.#calculateStats.calcularMinimo(numeros);
        const max = this.#calculateStats.calcularMaximo(numeros);
        const tablaFrecuencias = this.#calculateStats.generarTablaFrecuencias(numeros);
        const datosHistograma = this.#generateHistogramBins.ejecutar(numeros);

        return {
            media: media.toFixed(2),
            mediana: mediana.toFixed(2),
            moda: moda.length > 0 ? moda.map(m => m.toFixed(2)) : ['No hay moda clara'],
            min: min.toFixed(2),
            max: max.toFixed(2),
            totalDatos: totalDatos,
            tablaFrecuencias: tablaFrecuencias,
            datosHistograma: datosHistograma,
            advertenciaParseo: advertenciaExistente
        };
    }

    /**
     * Limpia la secuencia almacenada en el repositorio.
     */
    limpiarSecuencia() {
        this.#sequenceRepository.limpiarSecuencia();
    }
}
