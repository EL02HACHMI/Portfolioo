import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { createGlobalStyle } from 'styled-components';
import { ThemeProvider } from './common/ThemeContext';
import { PhotoProvider } from './common/PhotoContext';
import Navigation from './components/Navigation';
import Midbar from './components/Midbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import FilmGrain from './components/FilmGrain';
import PhotoStudioModal from './components/PhotoStudioModal';
import { initSmoothScroll } from './utils/scrollManager';

const GlobalStyle = createGlobalStyle`
  :root, body[data-theme="dark"], [data-theme="dark"] {
    --bg-primary: #080808;
    --bg-secondary: #111111;
    --bg-card: #0d0d0d;
    --nav-bg: rgba(8, 8, 8, 0.85);
    --text-primary: #f5f5f5;
    --text-secondary: #c4c4c4;
    --text-muted: #888888;
    --border-subtle: rgba(255, 255, 255, 0.12);
    --border-highlight: rgba(255, 255, 255, 0.35);
    --highlight: #ffffff;
    --inv-highlight: #080808;
    --selection-bg: #ffffff;
    --selection-color: #080808;
    --scrollbar-track: #080808;
    --scrollbar-thumb: #252525;
    --grain-opacity: 0.035;
  }

  body[data-theme="light"], [data-theme="light"] {
    --bg-primary: #f8f8f8;
    --bg-secondary: #eeeeee;
    --bg-card: #ffffff;
    --nav-bg: rgba(248, 248, 248, 0.9);
    --text-primary: #080808;
    --text-secondary: #222222;
    --text-muted: #666666;
    --border-subtle: rgba(0, 0, 0, 0.12);
    --border-highlight: rgba(0, 0, 0, 0.35);
    --highlight: #080808;
    --inv-highlight: #ffffff;
    --selection-bg: #080808;
    --selection-color: #ffffff;
    --scrollbar-track: #f0f0f0;
    --scrollbar-thumb: #cccccc;
    --grain-opacity: 0.015;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    transition: background-color 0.3s ease, border-color 0.3s ease, color 0.2s ease;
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
  }

  ::selection {
    background: var(--selection-bg);
    color: var(--selection-color);
  }

  /* Custom minimal monochrome scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: var(--scrollbar-track);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 3px;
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

function AppContent() {
  const [isStudioOpen, setIsStudioOpen] = useState(false);

  useEffect(() => {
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
      <Navigation onOpenStudio={() => setIsStudioOpen(true)} />
      <Midbar onOpenStudio={() => setIsStudioOpen(true)} />
      <Footer />
      <PhotoStudioModal isOpen={isStudioOpen} onClose={() => setIsStudioOpen(false)} />
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <PhotoProvider>
        <AppContent />
      </PhotoProvider>
    </ThemeProvider>
  );
}

export default App;
