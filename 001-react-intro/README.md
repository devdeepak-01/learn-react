# React – Learning Notes

## 1. Introduction

React is a JavaScript library used to build user interfaces (UI), especially for web applications.

It helps developers create interactive and dynamic user interfaces by updating the required parts of a webpage when data changes.

- React is a JavaScript library, not a framework.
- It is mainly used for frontend development.
- React applications are built using JavaScript and JSX.
- React uses a Virtual DOM to optimize UI updates.

---

## 2. React Project Setup

A React project can be created using Vite, which is a modern frontend build tool.

### Step 1: Create a React Project

```bash
npm create vite@latest my-react-app
```

### Step 2: Select the Framework

Choose:

- React

### Step 3: Select the Language

Choose:

- JavaScript

### Step 4: Navigate to the Project

```bash
cd my-react-app
```

### Step 5: Install Dependencies

```bash
npm install
```

### Step 6: Start the Development Server

```bash
npm run dev
```

After running this command, Vite provides a local development URL where we can see our React application.

---

## 3. Understanding the React Folder Structure

A basic React project created using Vite contains the following structure:

```text
my-react-app/
│
├── node_modules/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

### Explanation of Each File and Folder

**1. node_modules/**

- Contains all installed packages and dependencies.
- These packages are required to run the project.
- Automatically generated when we execute `npm install`.
- We generally do not modify this folder manually.

**2. public/**

- Stores static files that can be accessed directly.
- Examples: images, icons, and other public assets.
- Files inside this folder are served directly without being imported into JavaScript.

**3. src/**

- The main source folder of the React application.
- Most of our development work happens here.
- Contains application logic, stylesheets, and UI-related files.

**4. assets/**

- Stores images, icons, and other assets used inside the application.
- These assets can be imported into JavaScript files.

**5. App.jsx**

- Contains the main application UI.
- It is imported into `main.jsx`.
- It returns JSX that React can render on the webpage.

**6. App.css**

- Contains CSS styles related to the application.
- Used to style elements written in the application.

**7. index.css**

- Contains global CSS styles.
- Styles defined here can affect the entire application.

**8. main.jsx**

- Entry point of the React application.
- Connects the React application with the actual HTML document.
- Uses `createRoot()` from `react-dom/client` to render the application.

**9. index.html**

- The main HTML file of the application.
- Contains the root HTML element where React renders the UI.
- Loads `main.jsx` through a script tag.

**10. package.json**

- Contains project information and dependencies.
- Stores scripts such as `npm run dev`, `npm run build`, and `npm run preview`.

**11. package-lock.json**

- Maintains the exact dependency versions installed in the project.
- Helps maintain consistent installations across different systems.

**12. vite.config.js**

- Contains Vite configuration.
- Used to configure the development server, plugins, and build-related settings.

---

## 4. Understanding the Entry Point – main.jsx

`main.jsx` is the starting point of our React application.

Example:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### Understanding Each Line

**1. Importing StrictMode**

```jsx
import { StrictMode } from 'react'
```

- StrictMode is a development tool provided by React.
- It helps identify potential problems in the application.
- It does not create any visible UI.
- It can cause certain functions to run more than once in development to help identify problems.

**2. Importing createRoot**

```jsx
import { createRoot } from 'react-dom/client'
```

- `createRoot()` is provided by React DOM.
- It creates a React root inside an HTML element.
- It allows React to manage and render the UI inside that element.

**3. Importing CSS**

```jsx
import './index.css'
```

- Imports the global stylesheet.
- Makes the CSS rules available to the application.

**4. Importing App.jsx**

```jsx
import App from './App.jsx'
```

- Imports the main application from App.jsx.
- The imported App is used as the starting UI.

**5. Creating the Root**

```jsx
createRoot(document.getElementById('root'))
```

- `document.getElementById('root')` selects the HTML element having the ID `root`.
- `createRoot()` creates a React root inside that element.

**6. Rendering the Application**

```jsx
.render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

- `.render()` tells React what UI should appear inside the root.
- `<App />` represents the imported application.
- StrictMode wraps the application for additional development checks.

---

## 5. Understanding index.html

Example:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### Important Points

- `index.html` is the main HTML document.
- `<div id="root"></div>` is the container where React displays the application.
- The script tag loads `main.jsx`.
- `main.jsx` takes control of the root element and renders the React UI.

**Important:** React does not replace the entire HTML document. It manages the UI inside the root element.

---

## 6. How Data Flows and How React Renders the Application

Understanding the execution flow is important before learning components.

Let's understand the complete flow:

```text
              index.html
                  |
                  |
           <div id="root">
                  |
                  |
             main.jsx
                  |
                  |
          createRoot() 
                  |
                  |
           Import App.jsx
                  |
                  |
            <App />
                  |
                  |
           React processes
              the UI
                  |
                  |
          React DOM updates
             the browser
                  |
                  |
           Webpage Display
```

### Step-by-Step Explanation

1. The browser loads `index.html`.
2. The HTML document contains a root element with the ID `root`.
3. The script tag loads `main.jsx`.
4. `main.jsx` imports React DOM and `App.jsx`.
5. `createRoot()` creates a React root inside the HTML root element.
6. `.render()` tells React to render the imported App.
7. React processes the UI and React DOM updates the actual browser DOM.
8. The user sees the rendered webpage.

**Remember:**

`index.html` → `main.jsx` → `App.jsx` → React Rendering → Browser UI.

---

## 7. Understanding Import and Export in JavaScript

Import and export are JavaScript module features.

They allow us to share code between different JavaScript files.

### A. Export

Export allows us to make a variable, function, or other declaration available to another file.

There are two main types:

#### 1. Default Export

```jsx
function App() {
  return <h1>Hello React</h1>
}

export default App
```

- A file can have only one default export.
- We can import it using any valid name.

Import:

```jsx
import App from './App.jsx'
```

#### 2. Named Export

```jsx
export const name = "Deepak"

export function greet() {
  return "Hello"
}
```

Import:

```jsx
import { name, greet } from './example.js'
```

- A file can have multiple named exports.
- We must use the exported names when importing.
- Curly braces are used for named imports.

### B. Difference Between Default and Named Export

| Default Export | Named Export |
|---|---|
| One default export per file | Multiple named exports |
| No curly braces during import | Curly braces required |
| Import name can be changed | Import name normally matches exported name |
| `export default App` | `export const App = ...` |

**Important:** We can use both default and named exports in the same file.

---

## 8. What is React DOM?

React and React DOM have different responsibilities.

### React

- React is responsible for describing the UI.
- It provides the core functionality for building React applications.
- It helps create and manage the UI structure.

### React DOM

- React DOM connects React with the browser DOM.
- It provides methods to render React UI into HTML elements.
- `createRoot()` is provided by `react-dom/client`.

**Example:**

```jsx
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

root.render(<h1>Hello World</h1>)
```

Here:

- React describes what should be displayed.
- React DOM handles rendering that UI in the browser.

---

## 9. Understanding DOM (Document Object Model)

DOM stands for Document Object Model.

It is a programming representation of an HTML document in a tree-like structure.

Example HTML:

```html
<html>
  <body>
    <h1>Hello</h1>
    <p>Welcome to React</p>
  </body>
</html>
```

Its DOM structure looks like:

```text
          Document
              |
             html
              |
             body
            /    \
          h1      p
          |       |
        Hello   Welcome
                to React
```

### Important Points

- DOM represents the HTML document as a tree.
- Every HTML element becomes a node.
- JavaScript can access and modify DOM elements.
- When the DOM changes, the browser may need to update the displayed webpage.

---

## 10. What is Virtual DOM?

Virtual DOM is a lightweight, in-memory representation of the UI.

React uses this representation to determine what changes are needed in the actual browser DOM.

### How Virtual DOM Works

1. React creates a representation of the UI.
2. When the UI needs to update, React calculates the new representation.
3. React compares the new representation with the previous one.
4. It determines the necessary changes.
5. React DOM commits the required updates to the browser DOM.

### Example

Suppose a webpage displays:

```text
Name: Deepak
Age: 21
City: Kolkata
```

Now suppose only the age changes:

```text
Name: Deepak
Age: 22
City: Kolkata
```

React can determine that only the age-related part of the UI needs updating rather than unnecessarily rebuilding the entire DOM tree.

### DOM vs Virtual DOM

| DOM | Virtual DOM |
|---|---|
| Represents the actual document | Represents the UI in memory |
| Exists in the browser | Managed by React |
| Changes affect the browser UI | Used to calculate UI updates |
| Direct DOM manipulation is possible | React manages its UI updates |

**Important:** Virtual DOM is not a separate browser technology. It is a concept used by React to manage UI updates efficiently.

---

## 11. Important React Terminologies

| Term | Meaning |
|---|---|
| React | JavaScript library for building user interfaces |
| Vite | Frontend build tool used for project setup and development |
| JSX | JavaScript syntax extension that allows HTML-like syntax in JavaScript |
| DOM | Document Object Model |
| Virtual DOM | In-memory representation of the UI |
| React DOM | Package that connects React with the browser DOM |
| Entry Point | Starting file of the application, usually main.jsx |
| Root Element | HTML element where React renders the application |
| Import | Used to bring functionality from another module |
| Export | Used to make functionality available to other modules |
| npm | Node Package Manager |
| node_modules | Folder containing installed dependencies |

---

## 12. Important Things to Remember

1. React is a JavaScript library, not a programming language.
2. Vite is used to set up and run the development environment.
3. `index.html` is the main HTML file.
4. `main.jsx` is the entry point of the React application.
5. `App.jsx` contains the main application UI.
6. `createRoot()` creates a React root.
7. `.render()` renders the React UI.
8. `react-dom/client` provides `createRoot()`.
9. Import and export allow code sharing between files.
10. JSX allows HTML-like syntax inside JavaScript.
11. DOM represents the actual HTML document.
12. Virtual DOM is an in-memory representation used by React.
13. React determines UI changes and React DOM commits updates to the browser.

---

## 13. Topics Covered in This Folder

- [x] Introduction to React
- [x] React project setup using Vite
- [x] React folder structure
- [x] Understanding main.jsx
- [x] Understanding App.jsx
- [x] Understanding index.html
- [x] Import and Export
- [x] React and React DOM
- [x] DOM and Virtual DOM
- [x] React application execution flow

## Next Topic

**Components in React**

The next topic will cover:

- What are Components?
- Why do we use Components?
- Types of Components
- Functional Components
- Creating and using Components
- Component Import and Export
- Component Reusability
- JSX in Components