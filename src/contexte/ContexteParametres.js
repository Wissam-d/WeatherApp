import React, { createContext, useState } from 'react';
import { themes } from '../styles/Themes';

export const ContexteParametres = createContext();

export function FournisseurParametres({ children }) {
  const [modeSombre, setModeSombre] = useState(false);
  const [unite, setUnite] = useState('C');

  const theme = modeSombre ? themes.sombre : themes.clair;

  function changerTheme() {
    setModeSombre(!modeSombre);
  }

  function changerUnite() {
    setUnite(unite === 'C' ? 'F' : 'C');
  }

  return (
    <ContexteParametres.Provider
      value={{ theme, modeSombre, changerTheme, unite, changerUnite }}
    >
      {children}
    </ContexteParametres.Provider>
  );
}