import { createContext, useContext } from "react";
import type { AppContextType } from "../utils/Types";
import { useEffect, useState, type ReactNode } from "react";
import { createVesselSource, moveVessels } from "../utils/vessels";

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppContextProvider");
  }
  return context;
};

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const [vesselSource] = useState(createVesselSource);

  useEffect(() => {
    const timer = setInterval(() => moveVessels(vesselSource, 1), 1000);
    return () => clearInterval(timer);
  }, [vesselSource]);

  return (
    <AppContext.Provider value={{ vesselSource }}>
      {children}
    </AppContext.Provider>
  );
};
