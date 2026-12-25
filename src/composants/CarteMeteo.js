import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ContexteParametres } from '../contexte/ContexteParametres';
import { convertir } from '../utilitaires/ConversionTemperature';

export default function CarteMeteo({ ville, temperature }) {
  const { theme, unite } = useContext(ContexteParametres);

  return (
    <View style={[styles.carte, { backgroundColor: theme.carte }]}>
      <Text style={[styles.ville, { color: theme.texte }]}>{ville}</Text>
      <Text style={[styles.temp, { color: theme.primaire }]}>
        {convertir(temperature, unite)}°{unite}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: { padding: 20, borderRadius: 10, alignItems: 'center', margin: 10 },
  ville: { fontSize: 22, fontWeight: 'bold' },
  temp: { fontSize: 48, fontWeight: 'bold' },
});