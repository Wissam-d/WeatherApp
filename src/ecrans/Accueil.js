import React, { useContext, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ContexteParametres } from '../contexte/ContexteParametres';
import BarreRecherche from '../composants/BarreRecherche';
import CarteMeteo from '../composants/CarteMeteo';
import DetailsMeteo from '../composants/DetailsMeteo';

export default function Accueil() {
  const { theme } = useContext(ContexteParametres);
  const [ville, setVille] = useState('Casablanca');
  const [temperature, setTemperature] = useState(22);

  function rechercher(nouvelleVille) {
    if (nouvelleVille.trim() === '') return;
    setVille(nouvelleVille);
    setTemperature(20);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.fond }]}>
      <BarreRecherche onRechercher={rechercher} theme={theme} />
      <CarteMeteo ville={ville} temperature={temperature} />
      <DetailsMeteo />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
});