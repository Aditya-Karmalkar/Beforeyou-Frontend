import React, { createContext, useContext, useState } from 'react';

interface RealityContextType {
  // Landing Page State (Persists across navigation, clears on refresh)
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  miningResult: any;
  setMiningResult: React.Dispatch<React.SetStateAction<any>>;
  chatMessages: any[];
  setChatMessages: React.Dispatch<React.SetStateAction<any[]>>;
  
  // Studio Page State (Persists across navigation, clears on refresh)
  studioPaths: { a: string; b: string };
  setStudioPaths: React.Dispatch<React.SetStateAction<{ a: string; b: string }>>;
  studioResults: { a: any; b: any };
  setStudioResults: React.Dispatch<React.SetStateAction<{ a: any; b: any }>>;
}

const RealityContext = createContext<RealityContextType | undefined>(undefined);

export const RealityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Use plain useState to ensure persistence across navigations (as the Provider stays mounted),
  // but allow it to clear on a full browser refresh as requested.
  const [query, setQuery] = useState("");
  const [miningResult, setMiningResult] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);

  const [studioPaths, setStudioPaths] = useState({ a: "", b: "" });
  const [studioResults, setStudioResults] = useState<{ a: any; b: any }>({ a: null, b: null });

  return (
    <RealityContext.Provider value={{
      query, setQuery,
      miningResult, setMiningResult,
      chatMessages, setChatMessages,
      studioPaths, setStudioPaths,
      studioResults, setStudioResults
    }}>
      {children}
    </RealityContext.Provider>
  );
};

export const useReality = () => {
  const context = useContext(RealityContext);
  if (context === undefined) {
    throw new Error('useReality must be used within a RealityProvider');
  }
  return context;
};
