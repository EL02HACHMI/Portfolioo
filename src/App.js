import React from 'react';
import Midbar from "./components/Midbar";
import Sidebar from "./components/Sidebar";
import styled, { createGlobalStyle } from 'styled-components';
import { BrowserRouter as Router } from 'react-router-dom'; // Import for routing

// Global style to reset default margin and padding
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Rubik";
    overflow-x: hidden;
  }
`;

// Color Palette: #0A0F27, #001952, #043775, #12769E, #FCF6F3
const Container = styled.div`

`;





function App() {
  return (
    // <AppProvider style={{ backgroundColor: 'black', margin: 0, padding: 0 }}>
      <Router> 
        <GlobalStyle />
        <Container>
              <Midbar />
        </Container>
      </Router>
    // </AppProvider>
  );
}

export default App;
