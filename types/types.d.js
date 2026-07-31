/*
    *  -----------------------------------------------  *
    *  -----  types.d.js  --  /types/types.d.js  -----  *
    *  -----------------------------------------------  *
*/



/**
 * @fileoverview Tipos del proyecto my Person Notes.
 */


/**
 * Etiqueta de una nota.
 * @typedef {Object} Tag
 * @property {string} id - Identificador único de la etiqueta.
 * @property {string} label - Nombre visible de la etiqueta.
 * @property {string} color - Color hexadecimal (#rrggbb).
 */


/**
 * Nota personal.
 * @typedef {Object} Note
 * @property {string} id - Identificador único de la nota.
 * @property {string} title - Título de la nota.
 * @property {string} content - Contenido de la nota.
 * @property {string[]} tags - Ids de etiquetas asociadas.
 * @property {boolean} favorite - Si está marcada como favorita.
 * @property {boolean} archived - Si está archivada.
 * @property {boolean} deleted - Si está en la papelera.
 * @property {string} createdAt - Fecha de creación en ISO.
 * @property {string} updatedAt - Fecha de actualización en ISO.
 */


/**
 * Vista activa del listado de notas.
 * @typedef {"todas" | "favoritos" | "archivo" | "papelera"} Vista
 */


/**
 * Tema visual de la aplicación.
 * @typedef {"light" | "dark"} Tema
 */
