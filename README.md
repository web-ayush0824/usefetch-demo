# usefetch-demo

A modern React application demonstrating custom hooks for data fetching with error handling, loading states, and best practices.

## Live Demo

**Deployed Application:** [https://clever-moonbeam-114c8f.netlify.app/](https://clever-moonbeam-114c8f.netlify.app/)

The application is live and ready for testing on Netlify.

## Project Overview

This project showcases a reusable custom React hook (`useFetch`) that encapsulates API data fetching logic. It demonstrates modern React patterns including hooks, component lifecycle management, and error handling.

## Features

- **Custom useFetch Hook**: Reusable hook for fetching data from any API endpoint
- **Loading States**: Visual feedback while data is being fetched
- **Error Handling**: Comprehensive error management and user feedback
- **Automatic Data Fetching**: Triggers API calls on component mount
- **Clean Code**: Modular and maintainable React components
- **Vite Bundler**: Lightning-fast development and production builds

## Tech Stack

- **React**: UI library with hooks
- **Vite**: Next-generation frontend build tool
- **JavaScript (ES6+)**: Modern JavaScript features
- **Netlify**: Cloud deployment platform

## Project Structure

```
usefetch-demo/
├── src/
│   ├── components/
│   │   └── [Your components here]
│   ├── hooks/
│   │   └── useFetch.js (Custom fetch hook)
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Key Concepts Demonstrated

1. **React Hooks**: useState, useEffect, custom hooks
2. **Component Lifecycle**: Managing effects on mount and cleanup
3. **State Management**: Handling loading, data, and error states
4. **Error Handling**: Proper error management and user feedback
5. **Reusability**: DRY principle with custom hooks
6. **Best Practices**: Clean code, proper dependency arrays, cleanup functions

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/web-ayush0824/usefetch-demo.git

# Navigate to project directory
cd usefetch-demo

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will run on `http://localhost:5173`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Dependencies

- react
- react-dom
- vite
- @vitejs/plugin-react

## 📝 Submission Guidelines

### Deployment
- **Platform**: Netlify
- **Live URL**: [https://clever-moonbeam-114c8f.netlify.app/](https://clever-moonbeam-114c8f.netlify.app/)
- **Status**: Active and accessible

### GitHub Repository
- **Repository**: [https://github.com/web-ayush0824/usefetch-demo](https://github.com/web-ayush0824/usefetch-demo)
- **Code**: All source code is available and maintained

### Enhancement Overview

**Key Decisions Made:**

1. **Custom Hook Pattern**: Abstracted fetch logic into reusable `useFetch` hook for DRY code
2. **State Management**: Implemented three-state pattern (data, loading, error) for comprehensive status tracking
3. **Error Handling**: Included proper error boundaries and user-friendly error messages
4. **Performance**: Used Vite for optimized builds and fast HMR during development
5. **Deployment**: Chose Netlify for easy continuous deployment and excellent React support
6. **Code Organization**: Maintained modular structure separating hooks, components, and styles

## Contributing

Contributions are welcome! Please feel free to fork this repository and submit pull requests.

## License

This project is open source and available for educational purposes.

## Author

**Ayush** - [GitHub Profile](https://github.com/web-ayush0824)

---

**Last Updated**: November 16, 2025
