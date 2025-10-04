// Description:
// Ce composant agrège toutes les rangées de boutons pour la calculatrice.
// Il définit la structure de tous les boutons de la calculatrice et
// utilise le composant `CalculatorRow` pour les organiser visuellement.
// Il transmet la fonction 'onPress' reçue de son parent à chaque rangée.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import CalculatorRow from './CalculatorRow';

interface CalculatorButtonsContainerProps {
  onPress: (value: string) => void; // La fonction de rappel pour tous les pressions de bouton
}

const CalculatorButtonsContainer: React.FC<CalculatorButtonsContainerProps> = ({ onPress }) => {
  // Description des blocs de code et pratiques hors du commun :

  // 1. Définition de la structure des boutons:
  //    `const buttons = [ ['AC', '/', 'x', '⌫'], ['7', '8', '9', '-'], ... ];`
  //    - Pratique : C'est un tableau de tableaux, où chaque sous-tableau représente une rangée
  //      de boutons. C'est une structure de données claire pour définir la disposition.
  //    - Compréhension : Cette approche permet de visualiser facilement la structure
  //      de la grille de boutons et de la modifier en un seul endroit.

  // 2. `buttons.map(...)` pour les rangées:
  //    - Pratique : Similaire à `CalculatorRow`, `map` est utilisé pour itérer sur le tableau
  //      `buttons` et créer un `CalculatorRow` pour chaque sous-tableau.
  //    - Compréhension : `rowIndex` est utilisé comme `key` ici pour les mêmes raisons
  //      expliquées dans `CalculatorRow.tsx`.

  const buttons = [
    ['AC', '/', 'x', '⌫'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '.'],
    ['0', '='],
  ];

  return (
    <View style={styles.buttonsContainer}>
      {buttons.map((row, rowIndex) => (
        <CalculatorRow key={rowIndex} rowButtons={row} onPress={onPress} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  buttonsContainer: {
    marginHorizontal: 10,
  },
});

export default CalculatorButtonsContainer;