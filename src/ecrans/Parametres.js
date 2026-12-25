import React, { useContext } from 'react';
import { View, Text, Switch, Button, StyleSheet } from 'react-native';
import { ContexteParametres } from '../contexte/ContexteParametres';

export default function Parametres() {
  const { theme, modeSombre, changerTheme, unite, changerUnite } =
    useContext(ContexteParametres);

  return (
    <View style={[styles.container, { backgroundColor: theme.fond }]}>
      <Text style={[styles.titre, { color: theme.texte }]}>Mode sombre</Text>
      <Switch value={modeSombre} onValueChange={changerTheme} />

      <Text style={[styles.titre, { color: theme.texte }]}>
        Unité : °{unite}
      </Text>
      <Button title="Changer °C / °F" onPress={changerUnite} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titre: { fontSize: 18, marginTop: 20, marginBottom: 10 },
});