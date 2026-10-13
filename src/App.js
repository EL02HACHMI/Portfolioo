import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { createGlobalStyle } from 'styled-components';
import Navigation from './components/Navigation';
import Midbar from './components/Midbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import FilmGrain from './components/FilmGrain';
import { initSmoothScroll } from './utils/scrollManager';

const GlobalStyle = createGlobalStyle`
  :root {
    --bg-primary: #080808;
    --bg-secondary: #111111;
    --text-primary: #f5f5f5;
    --text-muted: #a3a3a3;
    --border-subtle: rgba(255, 255, 255, 0.12);
    --border-light: rgba(255, 255, 255, 0.25);
    --highlight: #ffffff;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    scroll-behavior: auto; /* Managed by Lenis / GSAP */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    font-family: 'Rubik', sans-serif;
    overflow-x: hidden;
    line-height: 1.6;
    selection-background-color: #ffffff;
    selection-color: #080808;
  }

  ::selection {
    background: #ffffff;
    color: #080808;
  }

  /* Custom minimal monochrome scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #080808;
  }

  ::-webkit-scrollbar-thumb {
    background: #252525;
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #444444;
  }

  /* Respect prefers-reduced-motion */
  @media (prefers-reduced-motion: reduce) {
    *, ::before, ::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  /* Lenis smooth scroll helper */
  html.lenis, html.lenis body {
    height: auto;
  }

  .lenis.lenis-smooth {
    scroll-behavior: auto !important;
  }

  .lenis.lenis-smooth [data-lenis-prevent] {
    overscroll-behavior: contain;
  }

  .lenis.lenis-stopped {
    overflow: hidden;
  }

  .lenis.lenis-scrolling iframe {
    pointer-events: none;
  }
`;

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll and GSAP sync
    const cleanup = initSmoothScroll();
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <Router>
      <GlobalStyle />
      <FilmGrain />
      <CustomCursor />
      <Navigation />
      <Midbar />
      <Footer />
    </Router>
  );
}

export default App;
