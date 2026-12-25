import React from 'react';
import { FournisseurParametres } from './src/contexte/ContexteParametres';
import NavigationApp from './src/navigation/NavigationApp';

export default function App() {
  return (
    <FournisseurParametres>
      <NavigationApp />
    </FournisseurParametres>
  );
}