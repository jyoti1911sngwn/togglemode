import React, { createContext, useState } from 'react'

export const ThemeContext = createContext()

export function ThemeProvider ({children})  {
    const [dark , setDark] = useState(true)
    const toggle=()=>{
        setDark((prev)=>!prev)
    }
  return (
    //wrap everythign in context to make the values available everywhere
    <ThemeContext.Provider value={{dark, toggle}}>
        {children}
    </ThemeContext.Provider>
  )
}

// step 2 : create provider and write logic 