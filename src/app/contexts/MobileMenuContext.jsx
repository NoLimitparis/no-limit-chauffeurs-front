"use client";

import { createContext } from "react";
import { useState, useContext } from "react";

const MobileMenuContext = createContext(null);

export const MobileMenuContextProvider = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <MobileMenuContext.Provider value={{ open, setOpen }}>
      {children}
    </MobileMenuContext.Provider>
  );
};

export const useMenu = () => {
  return useContext(MobileMenuContext);
};
