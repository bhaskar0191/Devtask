import React from 'react'
import { createContext, useState } from "react";

export const AppContext =  createContext()


export const AppContextProvider = ({children}) => {
     const [activeComponent, setActiveComponent] = useState("home")

  return (
    <AppContext.Provider value={{
        activeComponent, setActiveComponent}}>
        {children}
    </AppContext.Provider>
  )
}

