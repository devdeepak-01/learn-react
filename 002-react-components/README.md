# React – Components

## 1. What are Components in React?

Components are independent and reusable pieces of UI that help us divide a React application into smaller parts.

Instead of writing the complete website inside a single file, we can divide the UI into multiple components.

For example, a website may contain:

- Navbar
- Cards
- Footer
- Sidebar
- Header

Each of these can be created as a separate component.

**Definition:** A component is a reusable piece of code that returns a part of the user interface.

---

## 2. Why Do We Need Components?

Suppose we are creating a website that contains a Navbar and multiple Cards.

If we write everything inside one file, the code can become lengthy and difficult to manage.

Components help us to:

1. Divide a large application into smaller parts.
2. Reuse the same UI structure.
3. Keep the code clean and organized.
4. Make debugging easier.
5. Maintain and update the application easily.

---

## 3. Understanding the Component Folder Structure

Our current project structure:

```text
src/
│
├── components/
│   ├── Card.jsx
│   └── Navbar.jsx
│
├── App.jsx
│
├── App.css
├── index.css
└── main.jsx
```

### Understanding the Files

**1. components/**

This folder stores different UI components of our application.

We create separate files for different parts of the website.

**2. Card.jsx**

- Contains the Card component.
- Responsible for displaying card-related UI.
- Can be imported wherever we need to display a card.

**3. Navbar.jsx**

- Contains the Navbar component.
- Responsible for displaying navigation-related UI.
- Can be imported into App.jsx.

**4. App.jsx**

- Acts as the main application component.
- Imports other components.
- Combines different components to create the complete UI.

---

## 4. Creating Our First Component

Let's create a simple Navbar component.

### Navbar.jsx

```jsx
const Navbar = () => {
  return (
    <div>
      <h1>My Website</h1>
      <p>Home</p>
      <p>About Us</p>
      <p>Contact Us</p>
    </div>
  )
}

export default Navbar
```

### Understanding the Code

**1. Creating a function**

```jsx
const Navbar = () => {
```

Here, we are creating a JavaScript arrow function named Navbar.

**2. Returning JSX**

```jsx
return (
  <div>
    <h1>My Website</h1>
    <p>Home</p>
  </div>
)
```

The function returns JSX, which describes what should be displayed on the webpage.

**3. Exporting the component**

```jsx
export default Navbar
```

We export Navbar so that it can be imported and used in another file.

---

## 5. Creating Another Component – Card.jsx

Now let's create another component.

```jsx
const Card = () => {
  return (
    <div>
      <h2>Deepak Singh</h2>
      <p>React Developer</p>
    </div>
  )
}

export default Card
```

Here, we have created a Card component that displays a name and designation.

Just like Navbar, Card is also a JavaScript function that returns JSX.

---

## 6. Importing and Using Components in App.jsx

Now we have two components:

- Navbar.jsx
- Card.jsx

We can import both into App.jsx.

### App.jsx

```jsx
import Navbar from './components/Navbar'
import Card from './components/Card'

const App = () => {
  return (
    <div>
      <Navbar />
      <Card />
    </div>
  )
}

export default App
```

### Understanding the Code

**1. Importing Navbar**

```jsx
import Navbar from './components/Navbar'
```

This imports the Navbar component from the components folder.

**2. Importing Card**

```jsx
import Card from './components/Card'
```

This imports the Card component.

**3. Using the Components**

```jsx
<Navbar />
<Card />
```

We use the imported components inside JSX like HTML tags.

**4. Exporting App**

```jsx
export default App
```

App is exported so that main.jsx can import and render it.

---

## 7. How Does Component Rendering Work?

Let's understand the complete execution flow.

```text
                index.html
                    |
                    |
                 main.jsx
                    |
                    |
                 App.jsx
                    |
              -------------
              |           |
           Navbar        Card
              |           |
          Navbar UI     Card UI
              |           |
              -------------
                    |
                    |
              Browser Output
```

### Step-by-Step Execution

1. The browser loads index.html.
2. main.jsx creates the React root.
3. main.jsx imports App.jsx.
4. App.jsx imports Navbar.jsx and Card.jsx.
5. App.jsx uses Navbar and Card inside its JSX.
6. React processes the component tree.
7. React DOM updates the browser UI.

**Important:** App.jsx acts as the main place where we combine our different components.

---

## 8. Can We Use the Same Component Multiple Times?

Yes!

One of the main advantages of components is reusability.

For example:

```jsx
import Card from './components/Card'

const App = () => {
  return (
    <div>
      <Card />
      <Card />
      <Card />
    </div>
  )
}

export default App
```

Here, we are using the same Card component three times.

The same UI structure will be rendered three times.

However, notice one limitation:

All three cards will display the same hardcoded information because we have not provided different data to them.

### What if we want different data but the same structure?

Suppose we want to display:

- Card 1: Deepak – React Developer
- Card 2: Rahul – Backend Developer
- Card 3: Aman – Frontend Developer

We want the structure of all cards to remain the same, but the displayed information should be different.

This is where we need a way to pass different data to the same component.

**That brings us to our next topic: Props in React.**

---

## 9. Important Points to Remember

1. Components are reusable pieces of UI.
2. Components help divide an application into smaller parts.
3. In this project, we are creating components inside the components folder.
4. A functional component is a JavaScript function that returns JSX.
5. Component names should start with a capital letter.
6. We can export components using default or named exports.
7. We import components into other files using import statements.
8. We use components inside JSX like HTML elements.
9. A component can be used multiple times.
10. Without passing different data, repeated instances of a component will display the same hardcoded content.

---

## 10. Topics Covered

- [x] What are Components?
- [x] Why do we need Components?
- [x] Understanding the components folder
- [x] Creating Navbar.jsx
- [x] Creating Card.jsx
- [x] Importing and Exporting Components
- [x] Using Components inside App.jsx
- [x] Component Rendering Flow
- [x] Component Reusability
- [x] Limitation of Hardcoded Data

## Next Topic: Props in React

In the next folder, we will learn:

- What are Props?
- Why do we need Props?
- Passing data from one component to another.
- Accessing Props inside a component.
- Reusing the same component with different data.
- Understanding dynamic content using Props.