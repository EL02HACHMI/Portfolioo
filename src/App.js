import React from 'react';
import Midbar from "./components/Midbar";
import Sidebar from "./components/Sidebar";
import styled, { createGlobalStyle } from 'styled-components';
import { BrowserRouter as Router } from 'react-router-dom'; // Import for routing
import Footer from "./components/Footer"
// Global style to reset default margin and padding
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Rubik";
  }
`;







function App() {
  return (
    // <AppProvider style={{ backgroundColor: 'black', margin: 0, padding: 0 }}>
      <Router> 
        <GlobalStyle />
       
              <Midbar />
       
        <Footer/>
      </Router>
    // </AppProvider>
  );
}

export default App;
