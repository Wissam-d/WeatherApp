import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function BarreRecherche({ onRechercher, theme }) {
  const [ville, setVille] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, { backgroundColor: theme.carte, color: theme.texte }]}
        placeholder="Entrer une ville"
        placeholderTextColor="#888"
        value={ville}
        onChangeText={setVille}
      />
      <Button title="Chercher" onPress={() => onRechercher(ville)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 10 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 8, marginRight: 8, borderRadius: 5 },
});