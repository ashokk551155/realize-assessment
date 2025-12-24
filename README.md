# Realize Assessment - Skysecure Assessment Tool

A comprehensive Microsoft security posture evaluation tool built with React.js.

## Features

- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Component-Based Architecture**: Reusable, maintainable components
- **Performance Optimized**: Memoization and optimized rendering
- **Accessible**: ARIA labels and keyboard navigation support
- **Scalable Structure**: Well-organized project structure for easy maintenance

## Project Structure

```
realize-assessment/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── LeftContent/
│   │   │   ├── LeftContent.jsx
│   │   │   └── LeftContent.css
│   │   ├── ChatInterface/
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── ChatInterface.css
│   │   │   ├── ChatHeader.jsx
│   │   │   ├── ChatMessages.jsx
│   │   │   ├── ActionCards.jsx
│   │   │   └── MessageInput.jsx
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Build for production:
```bash
npm run build
```

## Component Architecture

### Header Component
- Logo and branding
- Navigation links
- Login button

### LeftContent Component
- Assessment tool information
- Main title and description
- Gradient background

### ChatInterface Component
- **ChatHeader**: AI assistant profile and actions
- **ChatMessages**: Message display with timestamps
- **ActionCards**: Interactive action buttons
- **MessageInput**: Message input with attachment support

### Footer Component
- Copyright information
- Social media links

## Optimization Features

- **React.memo()**: Prevents unnecessary re-renders
- **useCallback()**: Memoizes callback functions
- **useMemo()**: Memoizes computed values
- **CSS Variables**: Centralized theming
- **Separate CSS Files**: Component-scoped styles

## Styling

- Global CSS variables for consistent theming
- Component-specific CSS files
- Responsive design with mobile-first approach
- Modern CSS with flexbox and grid

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Skysecure Inc. All rights reserved.


