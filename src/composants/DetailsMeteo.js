import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ContexteParametres } from '../contexte/ContexteParametres';

export default function DetailsMeteo() {
  const { theme } = useContext(ContexteParametres);

  return (
    <View style={[styles.container, { backgroundColor: theme.carte }]}>
      <Text style={{ color: theme.texte }}>Humidité : 60%</Text>
      <Text style={{ color: theme.texte }}>Vent : 12 km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, borderRadius: 10, margin: 10 },
});