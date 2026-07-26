import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CursorState } from '../types';

interface CursorContextType {
  cursorState: CursorState;
  cursorText: string;
  setCursor: (state: CursorState, text?: string) => void;
  resetCursor: () => void;
  isMobile: boolean;
}

const CursorContext = createContext<CursorContextType>({
  cursorState: 'default',
  cursorText: '',
  setCursor: () => {},
  resetCursor: () => {},
  isMobile: false,
});

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [cursorText, setCursorText] = useState<string>('');
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const setCursor = (state: CursorState, text: string = '') => {
    setCursorState(state);
    setCursorText(text);
  };

  const resetCursor = () => {
    setCursorState('default');
    setCursorText('');
  };

  return (
    <CursorContext.Provider value={{ cursorState, cursorText, setCursor, resetCursor, isMobile }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);
