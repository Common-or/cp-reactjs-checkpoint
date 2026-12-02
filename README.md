# React Checkpoint — First Contact with React

A small React application built for the GoMyCode **"First Contact with React"** checkpoint. The app is bootstrapped with **Create React App** and uses **React Bootstrap** components inside a **React fragment**.

## Features

- A React **fragment** (`<Fragment>`) wrapping the whole page
- A wrapper `<div className="App">`
- A responsive React Bootstrap **navbar**
- A page **heading**
- **Three cards** with titles, text, and buttons
- Bootstrap CSS loaded through `src/index.js`, as described in the React Bootstrap documentation

## Tech stack

- [React](https://react.dev/) 19
- [Create React App](https://create-react-app.dev/) (`react-scripts` 5)
- [React Bootstrap](https://react-bootstrap.github.io/) 2
- [Bootstrap](https://getbootstrap.com/) 5

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/en) (includes npm)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

### Install and run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads automatically when you edit a file.

### Production build

```bash
npm run build
```

The optimized files are written to the `build/` folder.

## Project structure

```text
react-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js              # App component (fragment, div.App, navbar, heading, cards)
│   ├── index.js            # React entry point + Bootstrap CSS import
│   └── reportWebVitals.js
├── package.json
└── README.md
```

As required by the exercise, every other file in `src/` was removed. The default `index.css` import was replaced with the Bootstrap stylesheet:

```js
import 'bootstrap/dist/css/bootstrap.min.css';
```

## Implementation notes

`src/App.js` imports a fragment from React and the components needed from React Bootstrap:

```jsx
import { Fragment } from 'react';
import { Navbar, Nav, Container, Card, Button, Row, Col } from 'react-bootstrap';
```

The component returns a `<Fragment>` containing `<div className="App">`. Inside that div, the navbar comes first, followed by the heading and three cards displayed in a responsive grid (one card per row on small screens, three per row on medium and larger screens).

The three cards are rendered from a small array with `Array.prototype.map()` so the JSX stays readable.

## Exercise checklist

- [x] Create the app with `npx create-react-app react-app`
- [x] Keep only `reportWebVitals.js` and `index.js` in `src/`
- [x] Create `App.js` with all required imports, including React Bootstrap
- [x] Install and import Bootstrap / React Bootstrap as documented
- [x] Use a React fragment with a `<div className="App">` inside it
- [x] Add a navbar, a heading, and three cards with React Bootstrap
- [x] Run the project with `npm start`

## References

- [React documentation](https://react.dev/)
- [React Bootstrap documentation](https://react-bootstrap.github.io/)
- [React Bootstrap — Get Started](https://react-bootstrap.github.io/docs/getting-started/introduction)
- [Create React App documentation](https://create-react-app.dev/)

> Note: Create React App is deprecated and no longer the recommended way to start new React projects, but it is used here because the checkpoint explicitly requires it.
