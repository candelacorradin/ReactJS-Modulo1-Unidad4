# Mis Personajes — Tarjetas de presentación en React

Proyecto desarrollado con React y Vite. Renderiza un conjunto de tarjetas de presentación de personajes ficticios, cada una construida a partir de un componente reutilizable `Tarjeta` que recibe sus datos por props.

## Características

- Componentes funcionales en React.
- Componente `Tarjeta` reutilizable, personalizado mediante props.
- Datos centralizados en un archivo mock.
- Estilos con CSS: tarjetas de fondo claro, bordes redondeados, sombra suave y diseño responsive (tarjetas lado a lado en escritorio, apiladas en móvil).
- Fondo oscuro con efecto de cielo estrellado.

## Tecnologías

- React
- Vite
- CSS

## Instalación y ejecución

Clonar el repositorio:

```bash
  git clone https://github.com/candelacorradin/ReactJS-Modulo1-Unidad4
```

Entrar a la carpeta del proyecto e instalar dependencias:

```bash
cd ReactJS-Modulo1-Unidad4
npm install
```

Levantar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la URL que indica la terminal (por defecto `http://localhost:5173/`).

## Capturas de pantalla

### Escritorio
![Vista escritorio](./screenshots/desktop.png)

### Móvil
![Vista móvil](./screenshots/mobile.png)

## Estructura del proyecto

```
src/
├── components/
│   ├── Header.jsx
│   └── Tarjeta.jsx
├── data/
│   └── mock.js
├── styles/
│   └── index.css
└── App.jsx
```

## Créditos

- **Autora:** [TU NOMBRE COMPLETO]
- **Curso:** [NOMBRE DEL CURSO]
- **Unidad:** Módulo 1 — Unidad 4

## Fuentes

- Avatares de los personajes generados con inteligencia artificial (ChatGPT).
- Tipografías: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) e [Inter](https://fonts.google.com/specimen/Inter) vía Google Fonts.
- Documentación de referencia:
  - [React — Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
  - [React — Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
  - [MDN — `<img>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img)
