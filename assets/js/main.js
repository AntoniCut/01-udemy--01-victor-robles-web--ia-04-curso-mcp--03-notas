/*
    *  ---------------------------------------------  *
    *  -----  main.js  --  /assets/js/main.js  -----  *
    *  ---------------------------------------------  *
*/

/// <reference path="../../types/types.d.js" />
/// <reference path="../../types/global.d.ts" />


(() => {


    /*
        *  --------------------------------  *
        *  -----  Variables Globales  -----  *
        *  --------------------------------  *
    */


    /** - `clave de notas en localStorage` */
    const STORAGE_KEY = "my-person-notes";
    /** - `clave legada de notas` */
    const LEGACY_STORAGE_KEY = "zenith-notes";
    /** - `clave del tema en localStorage` */
    const THEME_KEY = "my-person-notes-theme";
    /** - `clave de etiquetas en localStorage` */
    const TAGS_KEY = "my-person-notes-tags";

    /** @type {Tag[]} - `etiquetas iniciales por defecto` */
    const DEFAULT_TAGS = [
        { id: "trabajo", label: "Trabajo", color: "#60a5fa" },
        { id: "personal", label: "Personal", color: "#2dd4bf" },
        { id: "ideas", label: "Ideas", color: "#ffac5a" },
        { id: "urgente", label: "Urgente", color: "#f87171" },
    ];

    /** @type {string[]} - `paleta de colores para etiquetas nuevas` */
    const COLOR_PALETTE = [
        "#60a5fa",
        "#2dd4bf",
        "#ffac5a",
        "#f87171",
        "#a78bfa",
        "#34d399",
        "#f472b6",
        "#fbbf24",
        "#38bdf8",
        "#fb7185",
    ];


    /** @type {Record<Vista, string>} - `títulos visibles por vista` */
    const VISTA_TITULOS = {
        todas: "Todas las notas",
        favoritos: "Favoritos",
        archivo: "Archivo",
        papelera: "Papelera",
    };


    /*
        *  ---------------------------------  *
        *  -----  Referencias al HTML  -----  *
        *  ---------------------------------  *
    */

    /** @type {HTMLAsideElement} - `Aside de la App` */
    const sidebar = /** @type {HTMLAsideElement} */ (
        document.getElementById("sidebar")
    );

    /** @type {HTMLDivElement} - `Backdrop del sidebar` */
    const sidebarBackdrop = /** @type {HTMLDivElement} */ (
        document.getElementById("sidebar-backdrop")
    );

    /** @type {HTMLButtonElement} - `Botón de menú` */
    const btnMenu = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-menu")
    );

    /** @type {HTMLUListElement} - `Lista de navegación` */
    const navList = /** @type {HTMLUListElement} */ (
        document.getElementById("nav-list")
    );

    /** @type {HTMLUListElement} - `Filtro de etiquetas` */
    const tagFilter = /** @type {HTMLUListElement} */ (
        document.getElementById("tag-filter")
    );

    /** @type {HTMLDivElement} - `Selector de etiquetas del formulario` */
    const tagPicker = /** @type {HTMLDivElement} */ (
        document.getElementById("tag-picker")
    );

    /** @type {HTMLDivElement} - `Contenedor del grid de notas` */
    const noteGrid = /** @type {HTMLDivElement} */ (
        document.getElementById("note-grid")
    );

    /** @type {HTMLParagraphElement} - `Mensaje de lista vacía` */
    const listaVacia = /** @type {HTMLParagraphElement} */ (
        document.getElementById("lista-vacia")
    );

    /** @type {HTMLHeadingElement} - `Título de la vista activa` */
    const vistaTitulo = /** @type {HTMLHeadingElement} */ (
        document.getElementById("vista-titulo")
    );

    /** @type {HTMLInputElement} - `Input de búsqueda` */
    const inputBuscar = /** @type {HTMLInputElement} */ (
        document.getElementById("buscar-notas")
    );

    /** @type {HTMLButtonElement} - `Botón nueva nota` */
    const btnNuevaNota = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-nueva-nota")
    );

    /** @type {HTMLButtonElement} - `Botón flotante nueva nota` */
    const btnFabNueva = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-fab-nueva")
    );

    /** @type {HTMLButtonElement} - `Botón nueva etiqueta` */
    const btnNuevaEtiqueta = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-nueva-etiqueta")
    );

    /** @type {HTMLButtonElement} - `Botón crear etiqueta desde nota` */
    const btnNuevaEtiquetaNota = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-nueva-etiqueta-nota")
    );

    /** @type {HTMLButtonElement} - `Botón ajustes` */
    const btnAjustes = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-ajustes")
    );

    /** @type {HTMLButtonElement} - `Botón ayuda` */
    const btnAyuda = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-ayuda")
    );

    /** @type {HTMLButtonElement} - `Botón alternar tema` */
    const btnTema = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-tema")
    );

    /** @type {HTMLButtonElement} - `Botón modo oscuro` */
    const btnTemaOscuro = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-tema-oscuro")
    );

    /** @type {HTMLButtonElement} - `Botón modo claro` */
    const btnTemaClaro = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-tema-claro")
    );

    /** @type {HTMLDivElement} - `Modal de nota` */
    const modalNota = /** @type {HTMLDivElement} */ (
        document.getElementById("modal-nota")
    );

    /** @type {HTMLHeadingElement} - `Título del modal de nota` */
    const modalNotaTitulo = /** @type {HTMLHeadingElement} */ (
        document.getElementById("modal-nota-titulo")
    );

    /** @type {HTMLFormElement} - `Formulario de nota` */
    const formNota = /** @type {HTMLFormElement} */ (
        document.getElementById("form-nota")
    );

    /** @type {HTMLInputElement} - `Input título de nota` */
    const inputTitulo = /** @type {HTMLInputElement} */ (
        document.getElementById("nota-titulo")
    );

    /** @type {HTMLTextAreaElement} - `Textarea contenido de nota` */
    const inputContenido = /** @type {HTMLTextAreaElement} */ (
        document.getElementById("nota-contenido")
    );

    /** @type {HTMLParagraphElement} - `Error del título` */
    const errorTitulo = /** @type {HTMLParagraphElement} */ (
        document.getElementById("error-titulo")
    );

    /** @type {HTMLButtonElement} - `Cancelar nota` */
    const btnCancelarNota = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-cancelar-nota")
    );

    /** @type {HTMLDivElement} - `Modal de etiqueta` */
    const modalEtiqueta = /** @type {HTMLDivElement} */ (
        document.getElementById("modal-etiqueta")
    );

    /** @type {HTMLFormElement} - `Formulario de etiqueta` */
    const formEtiqueta = /** @type {HTMLFormElement} */ (
        document.getElementById("form-etiqueta")
    );

    /** @type {HTMLInputElement} - `Input nombre de etiqueta` */
    const inputEtiquetaNombre = /** @type {HTMLInputElement} */ (
        document.getElementById("etiqueta-nombre")
    );

    /** @type {HTMLParagraphElement} - `Error del nombre de etiqueta` */
    const errorEtiqueta = /** @type {HTMLParagraphElement} */ (
        document.getElementById("error-etiqueta")
    );

    /** @type {HTMLDivElement} - `Selector de color` */
    const colorPicker = /** @type {HTMLDivElement} */ (
        document.getElementById("color-picker")
    );

    /** @type {HTMLButtonElement} - `Cancelar etiqueta` */
    const btnCancelarEtiqueta = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-cancelar-etiqueta")
    );

    /** @type {HTMLDivElement} - `Modal de confirmación` */
    const modalConfirmar = /** @type {HTMLDivElement} */ (
        document.getElementById("modal-confirmar")
    );

    /** @type {HTMLHeadingElement} - `Título del modal de confirmación` */
    const modalConfirmarTitulo = /** @type {HTMLHeadingElement} */ (
        document.getElementById("modal-confirmar-titulo")
    );

    /** @type {HTMLParagraphElement} - `Descripción del modal de confirmación` */
    const modalConfirmarDesc = /** @type {HTMLParagraphElement} */ (
        document.getElementById("modal-confirmar-desc")
    );

    /** @type {HTMLButtonElement} - `Cancelar confirmación` */
    const btnCancelarConfirmar = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-cancelar-confirmar")
    );

    /** @type {HTMLButtonElement} - `Aceptar confirmación` */
    const btnAceptarConfirmar = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-aceptar-confirmar")
    );

    /** @type {HTMLDivElement} - `Modal de ajustes` */
    const modalAjustes = /** @type {HTMLDivElement} */ (
        document.getElementById("modal-ajustes")
    );

    /** @type {HTMLButtonElement} - `Vaciar todas las notas` */
    const btnVaciarDatos = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-vaciar-datos")
    );

    /** @type {HTMLButtonElement} - `Cerrar ajustes` */
    const btnCerrarAjustes = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-cerrar-ajustes")
    );

    /** @type {HTMLDivElement} - `Modal de ayuda` */
    const modalAyuda = /** @type {HTMLDivElement} */ (
        document.getElementById("modal-ayuda")
    );

    /** @type {HTMLButtonElement} - `Cerrar ayuda` */
    const btnCerrarAyuda = /** @type {HTMLButtonElement} */ (
        document.getElementById("btn-cerrar-ayuda")
    );


    /*
        *  ---------------------------  *
        *  -----  Mas Variables  -----  *
        *  ---------------------------  *
    */

    /** @type {Note[]} - `notas de la aplicación` */
    let notes = [];
    
    /** @type {Tag[]} - `etiquetas disponibles` */
    let tags = [];
    
    /** @type {string} - `vista activa del listado` */
    let vista = "todas";
    
    /** @type {string|null} - `id de etiqueta activa en el filtro` */
    let etiquetaActiva = null;
    
    /** - `texto de búsqueda` */
    let textoBusqueda = "";
    
    /** @type {string|null} - `id de la nota en edición` */
    let notaEditandoId = null;
    
    /** @type {(() => void)|null} - `acción pendiente del modal de confirmación` */
    let confirmAction = null;
    
    /** @type {HTMLElement|null} - `último elemento con foco antes del modal` */
    let ultimoFoco = null;
    
    /** @type {string} - `color seleccionado al crear etiqueta` */
    let colorSeleccionado = COLOR_PALETTE[0];
    
    /** @type {boolean|null} - `si la etiqueta nueva se selecciona en el formulario de nota` */
    let seleccionarTagTrasCrear = null;



    /**
     * -------------------------
     * -----  `crearId()`  -----
     * -------------------------
     * - Genera un identificador único para una nota.
     * @return {string} - Identificador único.
     */

    const crearId = () => {
        if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
            return crypto.randomUUID();
        }
        return "nota-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
    }

    /**
     * ------------------------------
     * -----  `notasSemilla()`  -----
     * ------------------------------
     * - Devuelve notas de ejemplo para la primera visita.
     * @return {Note[]} - Listado de notas iniciales.
     */

    const notasSemilla = () => {
        
        const ahora = Date.now();
        
        return [
            
            {
                id: crearId(),
                title: "Objetivos del proyecto Q3",
                content:
                    "Revisar las especificaciones de diseño y alinear las prioridades del trimestre con el equipo.",
                tags: ["trabajo", "urgente"],
                favorite: true,
                archived: false,
                deleted: false,
                createdAt: new Date(ahora - 86400000 * 7).toISOString(),
                updatedAt: new Date(ahora - 86400000 * 7).toISOString(),
            },
            {
                id: crearId(),
                title: "Lista de la compra",
                content: "Leche de almendras\nAguacates\nPan integral\nHuevos\nCafé",
                tags: ["personal"],
                favorite: false,
                archived: false,
                deleted: false,
                createdAt: new Date(ahora - 86400000 * 8).toISOString(),
                updatedAt: new Date(ahora - 86400000 * 8).toISOString(),
            },
            {
                id: crearId(),
                title: "Refactorizar API del backend",
                content: "Migrar endpoints de Express a Fastify y documentar los contratos de respuesta.",
                tags: ["trabajo", "urgente"],
                favorite: false,
                archived: false,
                deleted: false,
                createdAt: new Date(ahora - 86400000 * 21).toISOString(),
                updatedAt: new Date(ahora - 86400000 * 21).toISOString(),
            },
            {
                id: crearId(),
                title: "Itinerario de viaje: Japón",
                content: "Tokio (3 días), Kioto (2 días), Osaka (1 día). Reservar tren bala con antelación.",
                tags: ["personal", "ideas"],
                favorite: true,
                archived: false,
                deleted: false,
                createdAt: new Date(ahora - 86400000 * 19).toISOString(),
                updatedAt: new Date(ahora - 86400000 * 19).toISOString(),
            },
        ];
    }


    
    /**
     * ------------------------------------
     * -----  `normalizarNota(nota)`  -----
     * ------------------------------------
     * - Normaliza un objeto crudo a una nota válida o null.
     * @param {Note} nota - Dato a normalizar.
     * @return {Note|null} - Nota normalizada o null si no es válida.
     */

    const normalizarNota = (nota) => {
        
        if (!nota || typeof nota !== "object")
            return null;
        

        const tagsNota = Array.isArray(nota.tags)
            ? nota.tags.filter((tag) => {
                return typeof tag === "string" && tag !== "";
            })
            : [];

        return {
            id: typeof nota.id === "string" ? nota.id : crearId(),
            title: typeof nota.title === "string" ? nota.title : "",
            content: typeof nota.content === "string" ? nota.content : "",
            tags: tagsNota,
            favorite: Boolean(nota.favorite),
            archived: Boolean(nota.archived),
            deleted: Boolean(nota.deleted),
            createdAt:
                typeof nota.createdAt === "string" ? nota.createdAt : new Date().toISOString(),
            updatedAt:
                typeof nota.updatedAt === "string" ? nota.updatedAt : new Date().toISOString(),
        };
    }


    /**
     * -----------------------------------------
     * -----  `colorConAlpha(hex, alpha)`  -----
     * -----------------------------------------
     * - Convierte un color hexadecimal a rgba con transparencia.
     * @param {string} hex - Color hexadecimal.
     * @param {number} alpha - Valor de opacidad entre 0 y 1.
     * @return {string} - Color en formato rgba.
     */

    const colorConAlpha = (hex, alpha) => {
        const limpio = hex.replace("#", "");
        if (limpio.length !== 6) {
            return "rgba(45, 212, 191, " + alpha + ")";
        }
        const r = parseInt(limpio.slice(0, 2), 16);
        const g = parseInt(limpio.slice(2, 4), 16);
        const b = parseInt(limpio.slice(4, 6), 16);
        return "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";
    }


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


    /**
     * ---------------------------------------
     * -----  `normalizarEtiqueta(tag)`  -----
     * ---------------------------------------
     * - Normaliza un objeto crudo a una etiqueta válida o null.
     * @param {*} tag - Dato a normalizar.
     * @return {Tag|null} - Etiqueta normalizada o null si no es válida.
     */
    
    const normalizarEtiqueta = (tag) => {
        if (!tag || typeof tag !== "object") {
            return null;
        }
        if (typeof tag.id !== "string" || tag.id === "") {
            return null;
        }
        if (typeof tag.label !== "string" || tag.label.trim() === "") {
            return null;
        }
        const color =
            typeof tag.color === "string" && /^#[0-9a-fA-F]{6}$/.test(tag.color)
                ? tag.color.toLowerCase()
                : COLOR_PALETTE[0];
        return {
            id: tag.id,
            label: tag.label.trim(),
            color: color,
        };
    }


    /**
     * ---------------------------------
     * -----  `cargarEtiquetas()`  -----
     * ---------------------------------
     * - Carga las etiquetas desde localStorage o usa las por defecto.
     * @return {Tag[]} - Listado de etiquetas.
     */

    const cargarEtiquetas = () => {
        //  -----  intentar leer etiquetas del almacenamiento  -----
        try {
            const raw = localStorage.getItem(TAGS_KEY);
            if (!raw) {
                return DEFAULT_TAGS.map((tag) => {
                    return {
                        id: tag.id,
                        label: tag.label,
                        color: tag.color,
                    };
                });
            }
            const datos = JSON.parse(raw);
            if (!Array.isArray(datos) || datos.length === 0) {
                return DEFAULT_TAGS.map((tag) => {
                    return {
                        id: tag.id,
                        label: tag.label,
                        color: tag.color,
                    };
                });
            }
            return datos
                .map(normalizarEtiqueta)
                .filter((tag) => {
                    return tag !== null;
                });
            //  -----  si falla la lectura, usar etiquetas por defecto  -----
        } catch (error) {
            return DEFAULT_TAGS.map((tag) => {
                return {
                    id: tag.id,
                    label: tag.label,
                    color: tag.color,
                };
            });
        }
    }


    /**
     * ----------------------------------
     * -----  `guardarEtiquetas()`  -----
     * ----------------------------------
     * - Persiste las etiquetas actuales en localStorage.
     * @return {void}
     */
    const guardarEtiquetas = () => {
        localStorage.setItem(TAGS_KEY, JSON.stringify(tags));
    }


    /**
     * ---------------------------------
     * -----  `slugificar(texto)`  -----
     * ---------------------------------
     * - Convierte un texto en un slug seguro para ids.
     * @param {string} texto - Texto de origen.
     * @return {string} - Slug generado.
     */

    const slugificar = (texto) => {

        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }


    /**
     * --------------------------------------
     * -----  `crearIdEtiqueta(label)`  -----
     * --------------------------------------
     * - Crea un id único de etiqueta a partir de su nombre.
     * @param {string} label - Nombre de la etiqueta.
     * @return {string} - Id único de etiqueta.
     */

    const crearIdEtiqueta = (label) => {
        let base = slugificar(label);
        if (base === "") {
            base = "etiqueta";
        }
        let candidato = base;
        let contador = 2;
        while (
            tags.some((tag) => {
                return tag.id === candidato;
            })
        ) {
            candidato = base + "-" + contador;
            contador += 1;
        }
        return candidato;
    }


    /**
     * -----------------------------
     * -----  `cargarDatos()`  -----
     * -----------------------------
     * - Carga las notas desde localStorage o genera semilla.
     * @return {Note[]} - Listado de notas.
     */

    const cargarDatos = () => {

        //  -----  intentar leer notas del almacenamiento  -----
        try {
            let raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                raw = localStorage.getItem(LEGACY_STORAGE_KEY);
            }
            if (!raw) {
                return notasSemilla();
            }
            const datos = JSON.parse(raw);
            if (!Array.isArray(datos)) {
                return notasSemilla();
            }
            return datos
                .map(normalizarNota)
                .filter((nota) => {
                    return nota !== null;
                });
        } catch (error) {
            //  -----  si falla la lectura, usar notas de ejemplo  -----
            return notasSemilla();
        }
    }


    /**
     * -----------------------------
     * -----  `obtenerTema()`  -----
     * -----------------------------
     * - Obtiene el tema visual activo en el documento.
     * @return {Tema} - Tema actual.
     */
    const obtenerTema = () => {
        const actual = document.documentElement.getAttribute("data-theme");
        if (actual === "light" || actual === "dark") {
            return actual;
        }
        return "dark";
    }


    /**
     * -----------------------------------------
     * -----  `actualizarControlesTema()`  -----
     * -----------------------------------------
     * - Actualiza el estado visual de los controles de tema.
     * @return {void}
     */
    const actualizarControlesTema = () => {
        const tema = obtenerTema();
        const label =
            tema === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
        btnTema.setAttribute("aria-label", label);
        btnTemaOscuro.classList.toggle("is-active", tema === "dark");
        btnTemaClaro.classList.toggle("is-active", tema === "light");
    }


    /**
     * ---------------------------------
     * -----  `aplicarTema(tema)`  -----
     * ---------------------------------
     * - Aplica un tema visual y lo guarda en localStorage.
     * @param {Tema|string} tema - Tema a aplicar.
     * @return {void}
     */

    const aplicarTema = (tema) => {
        const siguiente = tema === "light" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", siguiente);
        localStorage.setItem(THEME_KEY, siguiente);
        actualizarControlesTema();
    }


    /**
     * ------------------------------
     * -----  `alternarTema()`  -----
     * ------------------------------
     * - Alterna entre modo claro y modo oscuro.
     * @return {void}
     */

    const alternarTema = () => {
        aplicarTema(obtenerTema() === "dark" ? "light" : "dark");
    }


    /**
     * ------------------------------
     * -----  `guardarDatos()`  -----
     * ------------------------------
     * - Persiste las notas actuales en localStorage.
     * @return {void}
     */

    const guardarDatos = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }

    /**
     * ---------------------------------
     * -----  `etiquetaPorId(id)`  -----
     * ---------------------------------
     * - Busca una etiqueta por su identificador.
     * @param {string} id - Id de la etiqueta.
     * @return {Tag|undefined} - Etiqueta encontrada o undefined.
     */
    const etiquetaPorId = (id) => {
        return tags.find((tag) => {
            return tag.id === id;
        });
    }


    /**
     * -----------------------------------
     * -----  `formatearFecha(iso)`  -----
     * -----------------------------------
     * - Formatea una fecha ISO a locale español.
     * @param {string} iso - Fecha en formato ISO.
     * @return {string} - Fecha formateada.
     */

    const formatearFecha = (iso) => {
        const fecha = new Date(iso);
        if (Number.isNaN(fecha.getTime())) {
            return "";
        }
        return fecha.toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    }


    /**
     * ----------------------------------------
     * -----  `vaciarElemento(elemento)`  -----
     * ----------------------------------------
     * - Elimina todos los hijos de un elemento del DOM.
     * @param {HTMLElement} elemento - Contenedor a vaciar.
     * @return {void}
     */

    const vaciarElemento = (elemento) => {
        while (elemento.firstChild) {
            elemento.removeChild(elemento.firstChild);
        }
    }

    /**
     * ---------------------------------------
     * -----  `crearSvg(paths, filled)`  -----
     * ---------------------------------------
     * - Crea un SVG con las rutas indicadas.
     * @param {string[]} paths - Rutas del path SVG.
     * @param {boolean} filled - Si el SVG debe ir relleno.
     * @return {SVGSVGElement} - Elemento SVG creado.
     */

    const crearSvg = (paths, filled) => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", filled ? "currentColor" : "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.75");
        svg.setAttribute("aria-hidden", "true");

        paths.forEach((d) => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", d);
            svg.appendChild(path);
        });

        return svg;
    }


    /**
     * ------------------------------
     * -----  `filtrarNotas()`  -----
     * ------------------------------
     * - Filtra las notas según vista, etiqueta y búsqueda.
     * @return {Note[]} - Notas filtradas y ordenadas.
     */

    const filtrarNotas = () => {
        return notes
            .filter((nota) => {
                if (vista === "todas") {
                    return !nota.archived && !nota.deleted;
                }
                if (vista === "favoritos") {
                    return nota.favorite && !nota.archived && !nota.deleted;
                }
                if (vista === "archivo") {
                    return nota.archived && !nota.deleted;
                }
                if (vista === "papelera") {
                    return nota.deleted;
                }
                return false;
            })
            .filter((nota) => {
                if (!etiquetaActiva) {
                    return true;
                }
                return nota.tags.indexOf(etiquetaActiva) !== -1;
            })
            .filter((nota) => {
                const query = textoBusqueda.trim().toLowerCase();
                if (!query) {
                    return true;
                }
                const titulo = nota.title.toLowerCase();
                const contenido = nota.content.toLowerCase();
                return titulo.indexOf(query) !== -1 || contenido.indexOf(query) !== -1;
            })
            .slice()
            .sort((a, b) => {
                return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
            });
    }


    /**
     * -------------------------------------
     * -----  `actualizarModalOpen()`  -----
     * -------------------------------------
     * - Sincroniza la clase de body cuando hay un modal abierto.
     * @return {void}
     */

    const actualizarModalOpen = () => {
        const abierto =
            !modalNota.hidden ||
            !modalEtiqueta.hidden ||
            !modalConfirmar.hidden ||
            !modalAjustes.hidden ||
            !modalAyuda.hidden;
        document.body.classList.toggle("is-modal-open", abierto);
    }


    /**
     * ---------------------------------
     * -----  `abrirModal(modal)`  -----
     * ---------------------------------
     * - Abre un modal y mueve el foco al primer control.
     * @param {HTMLElement} modal - Modal a abrir.
     * @return {void}
     */

    const abrirModal = (modal) => {
        ultimoFoco = /** @type {HTMLElement|null} */ (document.activeElement);
        modal.hidden = false;
        actualizarModalOpen();
        const foco = /** @type {HTMLElement|null} */ (
            modal.querySelector("input, textarea, button")
        );
        if (foco) {
            foco.focus();
        }
    }


    /**
     * ----------------------------------
     * -----  `cerrarModal(modal)`  -----
     * ----------------------------------
     * - Cierra un modal y restaura el foco previo.
     * @param {HTMLElement} modal - Modal a cerrar.
     * @return {void}
     */

    const cerrarModal = (modal) => {
        modal.hidden = true;
        actualizarModalOpen();
        if (ultimoFoco && typeof ultimoFoco.focus === "function") {
            ultimoFoco.focus();
        }
    }


    /**
     * ------------------------------------
     * -----  `cerrarSidebarMovil()`  -----
     * ------------------------------------
     * - Cierra el menú lateral en vista móvil.
     * @return {void}
     */

    const cerrarSidebarMovil = () => {
        sidebar.classList.remove("is-open");
        sidebarBackdrop.hidden = true;
        btnMenu.setAttribute("aria-expanded", "false");
        btnMenu.setAttribute("aria-label", "Abrir menú");
    }

    /**
     * -----------------------------------
     * -----  `abrirSidebarMovil()`  -----
     * -----------------------------------
     * - Abre el menú lateral en vista móvil.
     * @return {void}
     */

    const abrirSidebarMovil = () => {
        sidebar.classList.add("is-open");
        sidebarBackdrop.hidden = false;
        btnMenu.setAttribute("aria-expanded", "true");
        btnMenu.setAttribute("aria-label", "Cerrar menú");
    }


    /**
     * ---------------------------------
     * -----  `renderTagFilter()`  -----
     * ---------------------------------
     * - Renderiza el filtro de etiquetas de la barra lateral.
     * @return {void}
     */

    const renderTagFilter = () => {
        
        vaciarElemento(tagFilter);

        const btnTodas = document.createElement("button");
        btnTodas.type = "button";
        btnTodas.className = "tag-filter__item" + (etiquetaActiva === null ? " is-active" : "");
        btnTodas.setAttribute("data-tag", "");

        const labelTodas = document.createElement("span");
        labelTodas.className = "tag-filter__label";
        labelTodas.textContent = "Todas";
        btnTodas.appendChild(labelTodas);
        tagFilter.appendChild(btnTodas);

        tags.forEach((tag) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className =
                "tag-filter__item" + (etiquetaActiva === tag.id ? " is-active" : "");
            btn.setAttribute("data-tag", tag.id);

            const dot = document.createElement("span");
            dot.className = "tag-filter__dot";
            dot.setAttribute("aria-hidden", "true");
            aplicarEstiloEtiqueta(dot, tag.color);

            const label = document.createElement("span");
            label.className = "tag-filter__label";
            label.textContent = tag.label;

            btn.appendChild(dot);
            btn.appendChild(label);
            tagFilter.appendChild(btn);
        });
    }


    /**
     * ----------------------------------------------
     * -----  `renderTagPicker(seleccionadas)`  -----
     * ----------------------------------------------
     * - Renderiza el selector de etiquetas del formulario de nota.
     * @param {string[]} seleccionadas - Ids de etiquetas seleccionadas.
     * @return {void}
     */

    const renderTagPicker = (seleccionadas) => {
        vaciarElemento(tagPicker);
        const seleccion = seleccionadas || [];

        tags.forEach((tag) => {
            const label = document.createElement("label");
            label.className = "tag-picker__option";
            aplicarEstiloEtiqueta(label, tag.color);

            const input = document.createElement("input");
            input.type = "checkbox";
            input.name = "tags";
            input.value = tag.id;
            input.checked = seleccion.indexOf(tag.id) !== -1;

            if (input.checked) {
                label.classList.add("is-checked");
            }

            input.addEventListener("change", () => {
                label.classList.toggle("is-checked", input.checked);
            });

            const dot = document.createElement("span");
            dot.className = "tag-picker__dot";
            dot.setAttribute("aria-hidden", "true");
            aplicarEstiloEtiqueta(dot, tag.color);

            const texto = document.createElement("span");
            texto.textContent = tag.label;

            label.appendChild(input);
            label.appendChild(dot);
            label.appendChild(texto);
            tagPicker.appendChild(label);
        });
    }


    /**
     * -----------------------------------
     * -----  `renderColorPicker()`  -----
     * -----------------------------------
     * - Renderiza la paleta de colores del formulario de etiqueta.
     * @return {void}
     */

    const renderColorPicker = () => {
        vaciarElemento(colorPicker);

        COLOR_PALETTE.forEach((color) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className =
                "color-picker__swatch" +
                (colorSeleccionado === color ? " is-selected" : "");
            btn.style.backgroundColor = color;
            btn.setAttribute("aria-label", "Color " + color);
            btn.setAttribute("data-color", color);
            btn.addEventListener("click", (event) => {
                event.preventDefault();
                colorSeleccionado = color;
                renderColorPicker();
            });
            colorPicker.appendChild(btn);
        });
    }


    /**
     * --------------------------------------------------------------------------
     * -----  `crearBotonAccion(label, paths, filled, className, onClick)`  -----
     * --------------------------------------------------------------------------
     * - Crea un botón de acción para una tarjeta de nota.
     * @param {string} label - Texto accesible y tooltip.
     * @param {string[]} paths - Rutas SVG del icono.
     * @param {boolean} filled - Si el icono va relleno.
     * @param {string} className - Clase CSS adicional.
     * @param {() => void} onClick - Callback al hacer click.
     * @return {HTMLButtonElement} - Botón creado.
     */

    const crearBotonAccion = (label, paths, filled, className, onClick) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "note-card__action" + (className ? " " + className : "");
        btn.setAttribute("aria-label", label);
        btn.setAttribute("data-tooltip", label);
        btn.appendChild(crearSvg(paths, filled));
        //  -----  click en acción de la tarjeta  -----
        btn.addEventListener("click", (event) => {
            event.preventDefault();
            onClick();
        });
        return btn;
    }

    /**
     * -------------------------------
     * -----  `crearCard(nota)`  -----
     * -------------------------------
     * - Crea la tarjeta DOM de una nota.
     * @param {Note} nota - Nota a representar.
     * @return {HTMLElement} - Artículo de la tarjeta.
     */

    const crearCard = (nota) => {
        const article = document.createElement("article");
        article.className = "note-card";
        article.setAttribute("data-id", nota.id);

        const header = document.createElement("div");
        header.className = "note-card__header";

        const title = document.createElement("h2");
        title.className = "note-card__title";
        title.textContent = nota.title;

        const actions = document.createElement("div");
        actions.className = "note-card__actions";

        if (vista !== "papelera") {
            actions.appendChild(
                crearBotonAccion(
                    nota.favorite ? "Quitar de favoritos" : "Marcar como favorito",
                    [
                        "M12 3.5l2.6 5.3 5.9.9-4.3 4.2 1 5.8L12 16.9 6.8 19.7l1-5.8L3.5 9.7l5.9-.9L12 3.5z",
                    ],
                    nota.favorite,
                    nota.favorite ? "is-active" : "",
                    () => {
                        toggleFavorito(nota.id);
                    }
                )
            );

            actions.appendChild(
                crearBotonAccion(
                    "Editar nota",
                    [
                        "M4 20h4l10.5-10.5a1.5 1.5 0 0 0 0-2.1L16.6 5.5a1.5 1.5 0 0 0-2.1 0L4 16v4z",
                        "M13.5 6.5l4 4",
                    ],
                    false,
                    "",
                    () => {
                        abrirFormularioEdicion(nota.id);
                    }
                )
            );

            if (vista === "archivo") {
                actions.appendChild(
                    crearBotonAccion(
                        "Desarchivar",
                        ["M4 7h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z", "M12 11v6M9 14h6"],
                        false,
                        "",
                        () => {
                            toggleArchivo(nota.id, false);
                        }
                    )
                );
            } else {
                actions.appendChild(
                    crearBotonAccion(
                        "Archivar",
                        ["M4 7h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z", "M2 7h20l-1.5-3H3.5L2 7z"],
                        false,
                        "",
                        () => {
                            toggleArchivo(nota.id, true);
                        }
                    )
                );
            }

            actions.appendChild(
                crearBotonAccion(
                    "Mover a la papelera",
                    ["M4 7h16M9 7V5h6v2M8 7l1 12h6l1-12"],
                    false,
                    "",
                    () => {
                        pedirConfirmacion(
                            "Mover a la papelera",
                            "La nota se moverá a la papelera. Podrás restaurarla más tarde.",
                            () => {
                                moverAPapelera(nota.id);
                            }
                        );
                    }
                )
            );
        } else {
            actions.appendChild(
                crearBotonAccion(
                    "Restaurar nota",
                    ["M4 12a8 8 0 1 0 2.3-5.6M4 4v5h5"],
                    false,
                    "",
                    () => {
                        restaurarNota(nota.id);
                    }
                )
            );
            actions.appendChild(
                crearBotonAccion(
                    "Eliminar definitivamente",
                    ["M4 7h16M9 7V5h6v2M8 7l1 12h6l1-12"],
                    false,
                    "",
                    () => {
                        pedirConfirmacion(
                            "Eliminar definitivamente",
                            "Esta nota se borrará para siempre. Esta acción no se puede deshacer.",
                            () => {
                                eliminarDefinitivo(nota.id);
                            }
                        );
                    }
                )
            );
        }

        header.appendChild(title);
        header.appendChild(actions);

        const snippet = document.createElement("p");
        snippet.className = "note-card__snippet";
        snippet.textContent = nota.content || "Sin contenido";

        const footer = document.createElement("div");
        footer.className = "note-card__footer";

        const tagsWrap = document.createElement("div");
        tagsWrap.className = "note-card__tags";

        nota.tags.forEach((tagId) => {
            const def = etiquetaPorId(tagId);
            if (!def) {
                return;
            }
            const chip = document.createElement("span");
            chip.className = "tag";
            chip.textContent = def.label;
            aplicarEstiloEtiqueta(chip, def.color);
            tagsWrap.appendChild(chip);
        });

        const date = document.createElement("time");
        date.className = "note-card__date";
        date.dateTime = nota.updatedAt;
        date.textContent = formatearFecha(nota.updatedAt);

        footer.appendChild(tagsWrap);
        footer.appendChild(date);

        article.appendChild(header);
        article.appendChild(snippet);
        article.appendChild(footer);

        return article;
    }


    /**
     * ---------------------------------
     * -----  `renderNavActiva()`  -----
     * ---------------------------------
     * - Marca la vista activa en la navegación lateral.
     * @return {void}
     */

    const renderNavActiva = () => {
        const botones = navList.querySelectorAll(".nav-item[data-vista]");
        botones.forEach((boton) => {
            const activa = boton.getAttribute("data-vista") === vista;
            boton.classList.toggle("nav-item--active", activa);
        });
    }


    /**
     * ----------------------------
     * -----  `renderGrid()`  -----
     * ----------------------------
     * - Renderiza el grid de notas según el estado actual.
     * @return {void}
     */

    const renderGrid = () => {
        vaciarElemento(noteGrid);
        vistaTitulo.textContent = VISTA_TITULOS[vista] || "Notas";
        renderNavActiva();
        renderTagFilter();

        const filtradas = filtrarNotas();

        if (filtradas.length === 0) {
            listaVacia.hidden = false;
            return;
        }

        listaVacia.hidden = true;
        filtradas.forEach((nota) => {
            noteGrid.appendChild(crearCard(nota));
        });
    }


    /**
     * ------------------------------------------
     * -----  `obtenerTagsSeleccionados()`  -----
     * ------------------------------------------
     * - Obtiene los ids de etiquetas marcadas en el picker.
     * @return {string[]} - Ids seleccionados.
     */

    const obtenerTagsSeleccionados = () => {
        const inputs = tagPicker.querySelectorAll('input[name="tags"]:checked');
        /** @type {string[]} */
        const seleccionados = [];
        inputs.forEach((input) => {
            seleccionados.push(/** @type {HTMLInputElement} */(input).value);
        });
        return seleccionados;
    }


    /**
     * ------------------------------------
     * -----  `limpiarErrorTitulo()`  -----
     * ------------------------------------
     * - Limpia el mensaje de error del título de la nota.
     * @return {void}
     */

    const limpiarErrorTitulo = () => {
        inputTitulo.classList.remove("is-invalid");
        inputTitulo.removeAttribute("aria-invalid");
        errorTitulo.textContent = "";
        errorTitulo.hidden = true;
    }


    /**
     * -------------------------------------------
     * -----  `mostrarErrorTitulo(mensaje)`  -----
     * -------------------------------------------
     * - Muestra un error de validación en el título.
     * @param {string} mensaje - Texto del error.
     * @return {void}
     */

    const mostrarErrorTitulo = (mensaje) => {
        inputTitulo.classList.add("is-invalid");
        inputTitulo.setAttribute("aria-invalid", "true");
        errorTitulo.textContent = mensaje;
        errorTitulo.hidden = false;
        inputTitulo.focus();
    }


    /**
     * --------------------------------------
     * -----  `limpiarErrorEtiqueta()`  -----
     * --------------------------------------
     * - Limpia el mensaje de error del nombre de etiqueta.
     * @return {void}
     */

    const limpiarErrorEtiqueta = () => {
        inputEtiquetaNombre.classList.remove("is-invalid");
        inputEtiquetaNombre.removeAttribute("aria-invalid");
        errorEtiqueta.textContent = "";
        errorEtiqueta.hidden = true;
    }


    /**
     * ---------------------------------------------
     * -----  `mostrarErrorEtiqueta(mensaje)`  -----
     * ---------------------------------------------
     * - Muestra un error de validación en el nombre de etiqueta.
     * @param {string} mensaje - Texto del error.
     * @return {void}
     */

    const mostrarErrorEtiqueta = (mensaje) => {
        inputEtiquetaNombre.classList.add("is-invalid");
        inputEtiquetaNombre.setAttribute("aria-invalid", "true");
        errorEtiqueta.textContent = mensaje;
        errorEtiqueta.hidden = false;
        inputEtiquetaNombre.focus();
    }


    /**
     * --------------------------------------------------
     * -----  `abrirFormularioEtiqueta(desdeNota)`  -----
     * --------------------------------------------------
     * - Abre el modal para crear una nueva etiqueta.
     * @param {boolean} desdeNota - Si se abre desde el formulario de nota.
     * @return {void}
     */
    const abrirFormularioEtiqueta = (desdeNota) => {
        seleccionarTagTrasCrear = Boolean(desdeNota);
        formEtiqueta.reset();
        limpiarErrorEtiqueta();
        colorSeleccionado = COLOR_PALETTE[tags.length % COLOR_PALETTE.length];
        renderColorPicker();
        abrirModal(modalEtiqueta);
        inputEtiquetaNombre.focus();
    }


    /**
     * --------------------------------------
     * -----  `guardarEtiqueta(event)`  -----
     * --------------------------------------
     * - Valida y guarda una nueva etiqueta.
     * @param {SubmitEvent} event - Evento submit del formulario.
     * @return {void}
     */

    const guardarEtiqueta = (event) => {
        event.preventDefault();
        limpiarErrorEtiqueta();

        const nombre = inputEtiquetaNombre.value.trim();
        if (nombre === "") {
            mostrarErrorEtiqueta("El nombre no puede estar vacío.");
            return;
        }
        if (nombre.length > 40) {
            mostrarErrorEtiqueta("El nombre no puede superar 40 caracteres.");
            return;
        }

        const duplicada = tags.some((tag) => {
            return tag.label.toLowerCase() === nombre.toLowerCase();
        });
        if (duplicada) {
            mostrarErrorEtiqueta("Ya existe una etiqueta con ese nombre.");
            return;
        }

        const nueva = {
            id: crearIdEtiqueta(nombre),
            label: nombre,
            color: colorSeleccionado,
        };

        tags.push(nueva);
        guardarEtiquetas();

        const seleccionActual = obtenerTagsSeleccionados();
        if (seleccionarTagTrasCrear) {
            seleccionActual.push(nueva.id);
        }

        cerrarModal(modalEtiqueta);
        renderTagFilter();
        renderTagPicker(seleccionActual);
        renderGrid();
        seleccionarTagTrasCrear = null;
    }


    /**
     * --------------------------------------
     * -----  `abrirFormularioNueva()`  -----
     * --------------------------------------
     * - Abre el formulario para crear una nota nueva.
     * @return {void}
     */

    const abrirFormularioNueva = () => {
        notaEditandoId = null;
        modalNotaTitulo.textContent = "Nueva nota";
        formNota.reset();
        limpiarErrorTitulo();
        renderTagPicker([]);
        abrirModal(modalNota);
    }


    /**
     * ------------------------------------------
     * -----  `abrirFormularioEdicion(id)`  -----
     * ------------------------------------------
     * - Abre el formulario para editar una nota existente.
     * @param {string} id - Id de la nota a editar.
     * @return {void}
     */

    const abrirFormularioEdicion = (id) => {
        const nota = notes.find((item) => {
            return item.id === id;
        });
        if (!nota || nota.deleted) {
            return;
        }

        notaEditandoId = id;
        modalNotaTitulo.textContent = "Editar nota";
        inputTitulo.value = nota.title;
        inputContenido.value = nota.content;
        limpiarErrorTitulo();
        renderTagPicker(nota.tags);
        abrirModal(modalNota);
    }


    /**
     * ----------------------------------
     * -----  `guardarNota(event)`  -----
     * ----------------------------------
     * - Valida y guarda una nota nueva o editada.
     * @param {SubmitEvent} event - Evento submit del formulario.
     * @return {void}
     */

    const guardarNota = (event) => {
        event.preventDefault();
        limpiarErrorTitulo();

        const titulo = inputTitulo.value.trim();
        if (titulo === "") {
            mostrarErrorTitulo("El título no puede estar vacío.");
            return;
        }
        if (titulo.length > 120) {
            mostrarErrorTitulo("El título no puede superar 120 caracteres.");
            return;
        }

        const contenido = inputContenido.value.trim();
        const tagsSeleccionados = obtenerTagsSeleccionados();
        const ahora = new Date().toISOString();

        //  -----  actualizar nota existente  -----
        if (notaEditandoId) {
            notes = notes.map((nota) => {
                if (nota.id !== notaEditandoId) {
                    return nota;
                }
                return {
                    id: nota.id,
                    title: titulo,
                    content: contenido,
                    tags: tagsSeleccionados,
                    favorite: nota.favorite,
                    archived: nota.archived,
                    deleted: nota.deleted,
                    createdAt: nota.createdAt,
                    updatedAt: ahora,
                };
            });
        }
        //  -----  crear nota nueva  -----
        else {
            notes.unshift({
                id: crearId(),
                title: titulo,
                content: contenido,
                tags: tagsSeleccionados,
                favorite: false,
                archived: false,
                deleted: false,
                createdAt: ahora,
                updatedAt: ahora,
            });
        }

        guardarDatos();
        cerrarModal(modalNota);
        renderGrid();
    }


    /**
     * ----------------------------------
     * -----  `toggleFavorito(id)`  -----
     * ----------------------------------
     * - Alterna el estado de favorito de una nota.
     * @param {string} id - Id de la nota.
     * @return {void}
     */

    const toggleFavorito = (id) => {
        notes = notes.map((nota) => {
            if (nota.id !== id) {
                return nota;
            }
            return {
                id: nota.id,
                title: nota.title,
                content: nota.content,
                tags: nota.tags.slice(),
                favorite: !nota.favorite,
                archived: nota.archived,
                deleted: nota.deleted,
                createdAt: nota.createdAt,
                updatedAt: new Date().toISOString(),
            };
        });
        guardarDatos();
        renderGrid();
    }


    /**
     * -------------------------------------------
     * -----  `toggleArchivo(id, archived)`  -----
     * -------------------------------------------
     * - Archiva o desarchiva una nota.
     * @param {string} id - Id de la nota.
     * @param {boolean} archived - Nuevo estado de archivo.
     * @return {void}
     */

    const toggleArchivo = (id, archived) => {
        notes = notes.map((nota) => {
            if (nota.id !== id) {
                return nota;
            }
            return {
                id: nota.id,
                title: nota.title,
                content: nota.content,
                tags: nota.tags.slice(),
                favorite: nota.favorite,
                archived: archived,
                deleted: false,
                createdAt: nota.createdAt,
                updatedAt: new Date().toISOString(),
            };
        });
        guardarDatos();
        renderGrid();
    }


    /**
     * ----------------------------------
     * -----  `moverAPapelera(id)`  -----
     * ----------------------------------
     * - Mueve una nota a la papelera.
     * @param {string} id - Id de la nota.
     * @return {void}
     */

    const moverAPapelera = (id) => {
        notes = notes.map((nota) => {
            if (nota.id !== id) {
                return nota;
            }
            return {
                id: nota.id,
                title: nota.title,
                content: nota.content,
                tags: nota.tags.slice(),
                favorite: nota.favorite,
                archived: nota.archived,
                deleted: true,
                createdAt: nota.createdAt,
                updatedAt: new Date().toISOString(),
            };
        });
        guardarDatos();
        renderGrid();
    }


    /**
     * ---------------------------------
     * -----  `restaurarNota(id)`  -----
     * ---------------------------------
     * - Restaura una nota desde la papelera.
     * @param {string} id - Id de la nota.
     * @return {void}
     */

    const restaurarNota = (id) => {
        notes = notes.map((nota) => {
            if (nota.id !== id) {
                return nota;
            }
            return {
                id: nota.id,
                title: nota.title,
                content: nota.content,
                tags: nota.tags.slice(),
                favorite: nota.favorite,
                archived: false,
                deleted: false,
                createdAt: nota.createdAt,
                updatedAt: new Date().toISOString(),
            };
        });
        guardarDatos();
        renderGrid();
    }


    /**
     * --------------------------------------
     * -----  `eliminarDefinitivo(id)`  -----
     * --------------------------------------
     * - Elimina una nota de forma permanente.
     * @param {string} id - Id de la nota.
     * @return {void}
     */

    const eliminarDefinitivo = (id) => {
        notes = notes.filter((nota) => {
            return nota.id !== id;
        });
        guardarDatos();
        renderGrid();
    }


    /**
     * -------------------------------------
     * -----  `vaciarTodasLasNotas()`  -----
     * -------------------------------------
     * - Elimina todas las notas del almacenamiento local.
     * @return {void}
     */

    const vaciarTodasLasNotas = () => {
        notes = [];
        guardarDatos();
        renderGrid();
    }


    /**
     * --------------------------------------------------------------
     * -----  `pedirConfirmacion(titulo, descripcion, accion)`  -----
     * --------------------------------------------------------------
     * - Abre el modal de confirmación con una acción pendiente.
     * @param {string} titulo - Título del modal.
     * @param {string} descripcion - Texto descriptivo.
     * @param {function(): void} accion - Acción a ejecutar al confirmar.
     * @return {void}
     */

    const pedirConfirmacion = (titulo, descripcion, accion) => {
        confirmAction = accion;
        modalConfirmarTitulo.textContent = titulo;
        modalConfirmarDesc.textContent = descripcion;
        abrirModal(modalConfirmar);
    }


    /**
     * ----------------------------------------
     * -----  `cambiarVista(nuevaVista)`  -----
     * ----------------------------------------
     * - Cambia la vista activa del listado de notas.
     * @param {Vista|string} nuevaVista - Nueva vista a mostrar.
     * @return {void}
     */
    const cambiarVista = (nuevaVista) => {
        if (!(nuevaVista in VISTA_TITULOS)) {
            return;
        }
        vista = nuevaVista;
        cerrarSidebarMovil();
        renderGrid();
    }


    /**
     * ---------------------------------
     * -----  `onNavClick(event)`  -----
     * ---------------------------------
     * - Gestiona el click en los botones de vista del sidebar.
     * @param {MouseEvent} event - Evento de click.
     * @return {void}
     */
    const onNavClick = (event) => {
        const boton = /** @type {HTMLElement|null} */ (
            /** @type {HTMLElement} */ (event.target).closest(".nav-item[data-vista]")
        );
        if (!boton) {
            return;
        }
        event.preventDefault();
        cambiarVista(boton.getAttribute("data-vista"));
    }


    /**
     * ---------------------------------------
     * -----  `onTagFilterClick(event)`  -----
     * ---------------------------------------
     * - Gestiona el click en el filtro de etiquetas.
     * @param {MouseEvent} event - Evento de click.
     * @return {void}
     */

    const onTagFilterClick = (event) => {
        const boton = /** @type {HTMLElement|null} */ (
            /** @type {HTMLElement} */ (event.target).closest(".tag-filter__item")
        );
        if (!boton) {
            return;
        }
        event.preventDefault();
        const tag = boton.getAttribute("data-tag");
        etiquetaActiva = tag === "" || tag === null ? null : tag;
        cerrarSidebarMovil();
        renderGrid();
    }


    /**
     * --------------------------------------------
     * -----  `onOverlayClick(event, modal)`  -----
     * --------------------------------------------
     * - Cierra el modal si el click es sobre el overlay.
     * @param {MouseEvent} event - Evento de click.
     * @param {HTMLElement} modal - Modal asociado.
     * @return {void}
     */
    const onOverlayClick = (event, modal) => {
        if (event.target === modal) {
            cerrarModal(modal);
        }
    }


    /**
     * --------------------------------
     * -----  `onKeydown(event)`  -----
     * --------------------------------
     * - Gestiona teclas globales como Escape.
     * @param {KeyboardEvent} event - Evento de teclado.
     * @return {void}
     */

    const onKeydown = (event) => {
        
        if (event.key !== "Escape") 
            return;
        

        //  -----  cerrar modal de confirmación  -----
        if (!modalConfirmar.hidden) {
            cerrarModal(modalConfirmar);
            confirmAction = null;
            return;
        }
        //  -----  cerrar modal de etiqueta  -----
        if (!modalEtiqueta.hidden) {
            cerrarModal(modalEtiqueta);
            seleccionarTagTrasCrear = null;
            return;
        }
        //  -----  cerrar modal de nota  -----
        if (!modalNota.hidden) {
            cerrarModal(modalNota);
            return;
        }
        //  -----  cerrar modal de ajustes  -----
        if (!modalAjustes.hidden) {
            cerrarModal(modalAjustes);
            return;
        }
        //  -----  cerrar modal de ayuda  -----
        if (!modalAyuda.hidden) {
            cerrarModal(modalAyuda);
            return;
        }
        //  -----  cerrar sidebar móvil  -----
        if (sidebar.classList.contains("is-open")) {
            cerrarSidebarMovil();
        }
    }


    /**
     * ----------------------
     * -----  `init()`  -----
     * ----------------------
     * - Inicializa estado, render y listeners de la aplicación.
     * @return {void}
     */

    const init = () => {
        
        tags = cargarEtiquetas();
        if (!localStorage.getItem(TAGS_KEY)) {
            guardarEtiquetas();
        }

        notes = cargarDatos();
        if (!localStorage.getItem(STORAGE_KEY)) {
            guardarDatos();
        }

        aplicarTema(obtenerTema());
        renderTagPicker([]);
        renderGrid();

        //  -----  click en alternar tema  -----
        btnTema.addEventListener("click", (event) => {
            event.preventDefault();
            alternarTema();
        });

        //  -----  click en modo oscuro  -----
        btnTemaOscuro.addEventListener("click", (event) => {
            event.preventDefault();
            aplicarTema("dark");
        });

        //  -----  click en modo claro  -----
        btnTemaClaro.addEventListener("click", (event) => {
            event.preventDefault();
            aplicarTema("light");
        });

        //  -----  click en navegación de vistas  -----
        navList.addEventListener("click", onNavClick);
        //  -----  click en filtro de etiquetas  -----
        tagFilter.addEventListener("click", onTagFilterClick);

        //  -----  input de búsqueda  -----
        inputBuscar.addEventListener("input", () => {
            textoBusqueda = inputBuscar.value;
            renderGrid();
        });

        //  -----  click en menu  -----
        btnMenu.addEventListener("click", (event) => {

            event.preventDefault();

            //  -----  si el sidebar está abierto, cerrarlo  -----
            if (sidebar.classList.contains("is-open"))
                cerrarSidebarMovil();

            //  -----  si el sidebar está cerrado, abrirlo  -----
            else
                abrirSidebarMovil();

        });


        //  -----  click en backdrop del sidebar  -----
        sidebarBackdrop.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarSidebarMovil();
        });

        //  -----  click en nueva nota  -----
        btnNuevaNota.addEventListener("click", (event) => {
            event.preventDefault();
            abrirFormularioNueva();
        });

        //
        //  -----  click en fab nueva nota  -----
        btnFabNueva.addEventListener("click", (event) => {
            event.preventDefault();
            abrirFormularioNueva();
        });

        //  -----  click en nueva etiqueta  -----
        btnNuevaEtiqueta.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarSidebarMovil();
            abrirFormularioEtiqueta(false);
        });

        //  -----  click en crear etiqueta desde nota  -----
        btnNuevaEtiquetaNota.addEventListener("click", (event) => {
            event.preventDefault();
            abrirFormularioEtiqueta(true);
        });

        //  -----  submit del formulario de nota  -----
        formNota.addEventListener("submit", guardarNota);
        //  -----  submit del formulario de etiqueta  -----
        formEtiqueta.addEventListener("submit", guardarEtiqueta);

        //  -----  cancelar formulario de nota  -----
        btnCancelarNota.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarModal(modalNota);
        });

        //  -----  cancelar formulario de etiqueta  -----
        btnCancelarEtiqueta.addEventListener("click", (event) => {
            event.preventDefault();
            seleccionarTagTrasCrear = null;
            cerrarModal(modalEtiqueta);
        });

        //  -----  cancelar confirmación  -----
        btnCancelarConfirmar.addEventListener("click", (event) => {
            event.preventDefault();
            confirmAction = null;
            cerrarModal(modalConfirmar);
        });

        //  -----  aceptar confirmación  -----
        btnAceptarConfirmar.addEventListener("click", (event) => {
            event.preventDefault();
            const accion = confirmAction;
            confirmAction = null;
            cerrarModal(modalConfirmar);
            if (typeof accion === "function") {
                accion();
            }
        });

        //  -----  click en ajustes  -----
        btnAjustes.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarSidebarMovil();
            abrirModal(modalAjustes);
        });

        //  -----  cerrar ajustes  -----
        btnCerrarAjustes.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarModal(modalAjustes);
        });

        //  -----  vaciar todas las notas  -----
        btnVaciarDatos.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarModal(modalAjustes);
            pedirConfirmacion(
                "Vaciar todas las notas",
                "Se eliminarán todas las notas de este dispositivo. Esta acción no se puede deshacer.",
                vaciarTodasLasNotas
            );
        });

        //  -----  click en ayuda  -----
        btnAyuda.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarSidebarMovil();
            abrirModal(modalAyuda);
        });

        //  -----  cerrar ayuda  -----
        btnCerrarAyuda.addEventListener("click", (event) => {
            event.preventDefault();
            cerrarModal(modalAyuda);
        });

        //  -----  click overlay modal nota  -----
        modalNota.addEventListener("click", (event) => {
            onOverlayClick(event, modalNota);
        });
        //  -----  click overlay modal etiqueta  -----
        modalEtiqueta.addEventListener("click", (event) => {
            onOverlayClick(event, modalEtiqueta);
        });
        //  -----  click overlay modal confirmar  -----
        modalConfirmar.addEventListener("click", (event) => {
            onOverlayClick(event, modalConfirmar);
        });
        //  -----  click overlay modal ajustes  -----
        modalAjustes.addEventListener("click", (event) => {
            onOverlayClick(event, modalAjustes);
        });
        //  -----  click overlay modal ayuda  -----
        modalAyuda.addEventListener("click", (event) => {
            onOverlayClick(event, modalAyuda);
        });

        //  -----  teclado global  -----
        document.addEventListener("keydown", onKeydown);
    }

    init();


})();
