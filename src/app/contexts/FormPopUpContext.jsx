"use client";

import { createContext, useContext, useState } from "react";

const FormPopUpContext = createContext();

export const FormPopUpProvider = ({ children }) => {
  const [isOpenPopUp, setIsOpenPopUp] = useState(false);

  return (
    <FormPopUpContext.Provider value={{ isOpenPopUp, setIsOpenPopUp }}>
      {children}
    </FormPopUpContext.Provider>
  );
};

export const usePopUp = () => {
  return useContext(FormPopUpContext);
};
