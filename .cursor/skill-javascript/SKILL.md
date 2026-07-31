---
name: skill-javascript
description: Convenciones y estilo personal para escribir o editar archivos JavaScript vanilla. Úsala SIEMPRE que se escriba, revise, refactorice o corrija código JavaScript (incluyendo dentro de archivos .astro, .html o similares), aunque el usuario no la mencione explícitamente. Cubre reglas de código (sin dependencias externas, sin var, sin alert/confirm/prompt, sin innerHTML, HTML semántico, prevenir default en eventos) y reglas de tipado con JSDoc (@type, @typedef, formato de comentarios de función, referencias al HTML, jsconfig).
---

# Skill JavaScript — Convenciones de Antonio

Esta skill define cómo debe escribirse cualquier código JavaScript vanilla (dentro de `.js`, `.astro`, `.html`, etc.) para este usuario. Aplica estas reglas siempre, sin que el usuario tenga que repetirlas en cada petición.

## Preferencias de código

- No añadir dependencias externas (ni librerías, ni paquetes npm) salvo que el usuario lo pida explícitamente.
- El HTML generado o manipulado debe ser semántico (usar `<button>`, `<nav>`, `<section>`, `<article>`, etc. según corresponda, nunca `<div>`/`<span>` genéricos cuando exista una etiqueta más adecuada).
- Usar siempre `let` o `const`. Nunca usar `var`.
- Nunca usar `alert`, `confirm` ni `prompt`. Todo el feedback al usuario debe ser visual, insertado en el DOM.
- Utilizar funciones de flecha (arrow function): `const nombre = () => {}`.
- Cualquier alerta o ventana modal customizada debe reutilizar los mismos estilos visuales que el resto de la web (mismas variables CSS, misma tipografía, mismo lenguaje visual).
- Nunca usar `innerHTML`. Todo contenido debe insertarse con `appendChild`, creando previamente el elemento con `document.createElement`.
- Prestar especial atención a `event.preventDefault()` en eventos `submit` o `click` cuando el comportamiento por defecto del navegador no sea el deseado.
- Priorizar siempre código legible, mantenible y sencillo de entender por encima de soluciones ingeniosas pero crípticas.
- Si hay ambigüedad sobre cómo implementar algo: primero revisar las especificaciones del proyecto (si existen archivos de contexto/README/otros componentes); si sigue sin estar claro, preguntar al usuario en vez de asumir.

## Preferencias de tipado (JSDoc)

Usar JSDoc para tipar, con las siguientes reglas:

### Variables

Si el tipo no se puede inferir claramente, anotar con `@type`:
```js
/** @type {string} - `nombre del usuario` */
const name = 'Antonio';
```

Si el tipo se infiere fácilmente (literal obvio), no usar `@type`, solo un comentario descriptivo:
```js
/** - `edad del usuario` */
const edad = 15;
```

### Tipos personalizados

Los tipos personalizados del dominio se definen con `@typedef` en:
```
/types/types.d.js
```

Los tipos DOM extendidos (p. ej. `HTMLAsideElement`, `HTMLNavElement`) y APIs no presentes en la lib del editor se definen en:
```
/types/global.d.ts
```

Referenciarlos al inicio del JS:
```js
/// <reference path="../../types/types.d.js" />
/// <reference path="../../types/global.d.ts" />
```

El proyecto debe tener un `jsconfig.json` en la raíz que incluya ambos:

```json
{
  "compilerOptions": {
    "checkJs": true,
    "noEmit": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "strict": false,
    "strictNullChecks": false,
    "noImplicitAny": false,
    "skipLibCheck": true
  },
  "include": [
    "assets/js/**/*.js",
    "types/**/*.d.js",
    "types/**/*.d.ts"
  ],
  "exclude": ["node_modules"]
}
```

### Funciones

Seguir este formato exacto de comentario para cada función:

```js
/**
 * ------------------------------------------------------
 * -----  `aplicarEstiloEtiqueta(elemento, color)`  -----
 * ------------------------------------------------------
 * - Aplica el estilo de la etiqueta al elemento.
 * @param {HTMLElement} elemento - El elemento al que se le aplicará el estilo.
 * @param {string} color - El color de la etiqueta.
 * @return {void}
 */
const aplicarEstiloEtiqueta = (elemento, color) => {
    elemento.style.setProperty("--tag-color", color);
    elemento.style.setProperty("--tag-bg", colorConAlpha(color, 0.14));
}
```

Reglas del bloque:

- Segunda línea: exactamente **5 guiones** (`-----`), dos espacios, firma entre backticks, dos espacios, **5 guiones**.
- Primera y tercera línea: solo guiones, con **la misma longitud** que el contenido de la segunda línea (sin contar el ` * `).

Ejemplo corto:

```js
/**
 * -------------------------
 * -----  `crearId()`  -----
 * -------------------------
 * - Genera un identificador único para una nota.
 * @return {string} - Identificador único.
 */
```

- Descripción breve de qué hace la función (con guion inicial).
- `@param` para cada parámetro, con tipo, nombre y descripción.
- `@return` con el tipo de retorno (usar `void` si no retorna nada).

### Referencias al HTML

Agruparlas bajo un bloque de sección y tiparlas con el elemento concreto. Como `getElementById` devuelve `HTMLElement | null`, hace falta un cast. Usar este formato (comentario `@type` + cast multilínea):

```js
/*
    *  ---------------------------------  *
    *  -----  Referencias al HTML  -----  *
    *  ---------------------------------  *
*/

/** @type {HTMLAsideElement} - `Aside de la App` */
const sidebar = /** @type {HTMLAsideElement} */ (
    document.getElementById("sidebar")
);

/** @type {HTMLButtonElement} - `Botón flotante nueva nota` */
const btnFabNueva = /** @type {HTMLButtonElement} */ (
    document.getElementById("btn-fab-nueva")
);
```

- El `@type` del comentario describe la variable.
- El cast tipa el valor de `getElementById`.
- Usar el tipo DOM más concreto posible (`HTMLButtonElement`, `HTMLInputElement`, `HTMLFormElement`, `HTMLUListElement`, `HTMLDivElement`, `HTMLHeadingElement`, `HTMLParagraphElement`, `HTMLAsideElement`, etc.).

### Comentarios no tipables

Lo que no se pueda documentar con JSDoc (eventos, `if/else`, `try/catch`, bloques lógicos, etc.) debe comentarse con este formato de separadores:

```js
//  -----  click en menu  -----
btnMenu.addEventListener("click", (event) => {
    event.preventDefault();

    //  -----  si el sidebar está abierto, cerrarlo  -----
    if (sidebar.classList.contains("is-open")) {
        cerrarSidebarMovil();
    }
    //  -----  si el sidebar está cerrado, abrirlo  -----
    else {
        abrirSidebarMovil();
    }
});
```

- Doble espacio después de `//`, guiones a ambos lados del texto descriptivo, todo en minúsculas salvo nombres propios.
- Colocar el comentario justo antes del bloque que describe.

## Preferencias de comentarios de código

### Inicio del archivo

```js
/*
    *  --------------------------------------------------------------------------  *
    *  -----  nombre-archivo.js  --  /carpeta/subcarpeta/nombre-archivo.js  -----  *
    *  --------------------------------------------------------------------------  *
*/
```

## Checklist rápido antes de entregar código

- [ ] ¿Hay algún `var`? → cambiar a `let`/`const`
- [ ] ¿Hay `innerHTML`? → cambiar a `createElement` + `appendChild`
- [ ] ¿Hay `alert`/`confirm`/`prompt`? → sustituir por feedback visual en el DOM
- [ ] ¿Los eventos `submit`/`click` previenen el default cuando corresponde?
- [ ] ¿El HTML usado es semántico?
- [ ] ¿Se usan funciones de flecha?
- [ ] ¿Las funciones tienen el bloque JSDoc con 5 guiones y separadores de igual longitud?
- [ ] ¿Las variables no triviales tienen `@type` o comentario descriptivo?
- [ ] ¿Las referencias al HTML usan tipo concreto + cast multilínea?
- [ ] ¿Existen `types/types.d.js`, `types/global.d.ts` y `jsconfig.json` alineados?
- [ ] ¿Se añadió alguna dependencia externa sin que se pidiera?
