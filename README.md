# React Portfolio

A dynamic portfolio website built with React that demonstrates component-based architecture, props, and modern web development practices.

## Project Overview

This portfolio template showcases how to build a component-based React application with dynamic data rendering through props. Built as part of the Flatiron School Full-Stack Software Engineering bootcamp to demonstrate React fundamentals.

## Features

- **Component-Based Architecture**: Modular, reusable components (NavBar, Home, About, Links)
- **Props & Data Flow**: Dynamic content rendering from a centralized data source
- **Responsive Design**: Mobile-friendly layout
- **Smooth Navigation**: Internal anchor links for seamless scrolling
- **Tested**: Comprehensive test suite with Vitest and React Testing Library
- **Easy Customization**: Update one data file to change entire portfolio

## Technologies Used

- **React 18+** - Component-based UI library
- **Vite** - Fast build tool and dev server
- **JavaScript (ES6+)** - Modern JavaScript features
- **CSS3** - Styling with flexbox and responsive design
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing utilities

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Instructions

1. **Clone the repository**
```bash
   git clone https://github.com/shobinn24/react-portfolio.git
   cd react-portfolio
```

2. **Install dependencies**
```bash
   npm install
```

3. **Start the development server**
```bash
   npm run dev
```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## Running Tests

Run the test suite:
```bash
npm test
```

Run tests once (no watch mode):
```bash
npm test run
```

## Project Structure
```
react-portfolio/
├── src/
│   ├── components/
│   │   ├── App.jsx           # Main app component
│   │   ├── NavBar.jsx        # Navigation bar
│   │   ├── Home.jsx          # Home section with name/city
│   │   ├── About.jsx         # About section with bio
│   │   └── Links.jsx         # Social media links
│   ├── data/
│   │   └── user.js           # User data (single source of truth)
│   ├── App.css               # Component styles
│   ├── index.css             # Global styles
│   └── main.jsx              # React entry point
├── index.html                # HTML entry point
├── vite.config.js            # Vite configuration
└── package.json              # Project dependencies
```

## Key React Concepts Demonstrated

### 1. **Component Composition**
```jsx
// App.jsx - Parent component
function App() {
  return (
    <div>
      <NavBar />
      <Home />
      <About />
    </div>
  );
}
```

### 2. **Props (Passing Data)**
```jsx
// Passing props down to child components
<Home name={user.name} city={user.city} color={user.color} />
```

### 3. **Props Destructuring**
```jsx
// Receiving props in child component
function Home({ color, name, city }) {
  return <h1 style={{ color }}>{name} is a Web Developer from {city}</h1>;
}
```

### 4. **Dynamic Rendering**
```jsx
// Rendering variables with curly braces
<p>{bio}</p>
<a href={github}>{github}</a>
```

### 5. **Component Tree (Data Flow)**
```
App (holds user data)
├── NavBar
├── Home (receives name, city, color)
└── About (receives bio, links)
    └── Links (receives github, linkedin)
```

## Customization

### Update Your Information

Edit `src/data/user.js` to customize the portfolio:
```javascript
const user = {
  name: "Your Name",
  city: "Your City", 
  color: "firebrick", // Any CSS color
  bio: "Your bio here...",
  links: {
    github: "https://github.com/yourusername",
    linkedin: "https://www.linkedin.com/in/yourprofile"
  }
};
```

**That's it!** Changes automatically reflect across all components.

## Component Breakdown

### **NavBar.jsx**
- Displays navigation links
- Uses anchor tags for smooth scrolling
- Independent, reusable component

### **Home.jsx**
- Receives `name`, `city`, and `color` as props
- Displays dynamic heading with custom color
- Demonstrates inline styling with props

### **About.jsx**
- Receives `bio` and `links` as props
- Renders bio text and image
- Passes links down to Links component

### **Links.jsx**
- Receives `github` and `linkedin` as props
- Creates external links
- Opens links in new tabs for better UX

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests in watch mode
- `npm test run` - Run tests once

## Test Coverage

Current test suite covers:
- Component rendering
- Props passing correctly
- Dynamic content updates
- Navigation links
- External links
- Styling application
```
Test Results:
✓ App Component (6 tests)
  ✓ renders user name in Home component
  ✓ renders About Me heading
  ✓ renders user bio
  ✓ renders navigation links
  ✓ renders GitHub and LinkedIn links
  ✓ applies color style to heading
```

## Learning Outcomes

Through building this portfolio, you'll understand:

1. **React Components** - Creating reusable UI building blocks
2. **JSX Syntax** - Writing HTML-like code in JavaScript
3. **Props** - Passing data from parent to child components
4. **Component Composition** - Building complex UIs from simple components
5. **File Organization** - Structuring a React project properly
6. **Testing** - Writing tests for React components
7. **Import/Export** - Managing dependencies between files

## Future Enhancements

- [ ] Add Projects section with portfolio items
- [ ] Implement dark mode toggle
- [ ] Add contact form
- [ ] Include resume download
- [ ] Add animations with Framer Motion
- [ ] Integrate with a CMS for easy updates

## Author

**Shobinn Clark**
- GitHub: [@shobinn24](https://github.com/shobinn24)
- LinkedIn: [Shobinn Clark](https://www.linkedin.com/in/shobinn-clark-27722a85/)

## 🙏 Acknowledgments

Built as part of the Flatiron School Full-Stack Software Engineering Program.

---

⭐ If you found this helpful, please consider giving it a star!