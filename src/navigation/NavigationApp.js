import React, { useContext } from 'react';
import { Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ContexteParametres } from '../contexte/ContexteParametres';
import Accueil from '../ecrans/Accueil';
import Parametres from '../ecrans/Parametres';

const Stack = createNativeStackNavigator();

export default function NavigationApp() {
  const { theme } = useContext(ContexteParametres);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.carte },
          headerTintColor: theme.texte,
        }}
      >
        <Stack.Screen
          name="Accueil"
          component={Accueil}
          options={({ navigation }) => ({
            headerRight: () => (
              <Button
                title="Paramètres"
                onPress={() => navigation.navigate('Parametres')}
              />
            ),
          })}
        />
        <Stack.Screen name="Parametres" component={Parametres} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}