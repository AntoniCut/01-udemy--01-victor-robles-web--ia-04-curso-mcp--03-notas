# Zenith Notes — Gestor de notas

## Alcance (opción 2)

Implementar todo lo de `.cursor/AGENTS.md` y el diseño de `design/screen.png` + `design/DESIGN.md`:

- Crear / editar / eliminar notas
- Etiquetas (añadir, filtrar)
- Buscar por texto
- Persistencia en `localStorage`
- UI tipo card (dark, teal)
- **Favoritos**, **Archivo**, **Papelera** (soft-delete)
- **Ajustes** y **Ayuda** como modales informativos

Stack: HTML5 + CSS3 (BEM estricto, `rem`, `font-size: 10px`) + JS vanilla. Sin dependencias. Textos en español. Sin `innerHTML`, sin `alert`/`confirm`/`prompt`.

## Estructura de archivos

```
03-notas/
├── .cursor/
│   ├── AGENTS.md
│   └── PLAN.md
├── design/
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
└── index.html
```

## Modelo de datos

Clave: `zenith-notes`.

```js
{
  id: string,
  title: string,
  content: string,
  tags: string[],
  favorite: boolean,
  archived: boolean,
  deleted: boolean,
  createdAt: string,
  updatedAt: string
}
```

Etiquetas predefinidas: trabajo, personal, ideas, urgente.

## Lógica de vistas

| Vista | Criterio |
|-------|----------|
| Todas las notas | `!archived && !deleted` |
| Favoritos | `favorite && !archived && !deleted` |
| Archivo | `archived && !deleted` |
| Papelera | `deleted` |

- Eliminar → papelera (`deleted = true`)
- En Papelera: restaurar o eliminar definitivo
- Búsqueda + filtro etiqueta se combinan (AND)

## Criterios de aceptación

- CRUD completo con feedback visual (modales)
- Etiquetas + filtro sidebar
- Búsqueda por texto
- Persistencia tras recargar
- Favoritos, Archivo y Papelera operativos
- UI dark tipo card fiel al diseño
- BEM, español, responsive, sin dependencias, sin `innerHTML`
