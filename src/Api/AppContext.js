// AppContext.js
import React, { createContext, useState } from 'react';

// Create the context
export const AppContext = createContext();

// Create a provider component
export const AppProvider = ({ children }) => {
  const [selectedSection, setSelectedSection] = useState(''); // Shared state

  return (
    <AppContext.Provider value={{ selectedSection, setSelectedSection }}>
      {children}
    </AppContext.Provider>
  );
};