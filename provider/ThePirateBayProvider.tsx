import { createContext, ReactNode } from "react";

export function ThePirateBayProvider({ children }): ReactNode {

  
  const ThePirateBayContext = createContext({});
  
  return (
    <ThePirateBayContext.Provider value={{}}>
      {children}
    </ThePirateBayContext.Provider>
  )
}