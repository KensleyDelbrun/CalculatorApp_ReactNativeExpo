// Description:
// Ce composant représente une seule rangée de boutons de la calculatrice.
// Il reçoit un tableau de valeurs de boutons (strings) pour la rangée
// et une fonction 'onPress' à passer à chaque bouton.
// Il mappe sur le tableau pour rendre un 'CalculatorButton' pour chaque valeur.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import CalculatorButton from './CalculatorButton';

interface CalculatorRowProps {
  rowButtons: string[]; // Tableau des valeurs des boutons pour cette rangée
  onPress: (value: string) => void; // La fonction à appeler quand un bouton est pressé
}

const CalculatorRow: React.FC<CalculatorRowProps> = ({ rowButtons, onPress }) => {
  // Description des blocs de code et pratiques hors du commun :

  // 1. `rowButtons.map(...)`:
  //    - Pratique : La méthode JavaScript `map` est utilisée pour transformer chaque
  //      élément d'un tableau (`rowButtons`) en un nouvel élément (ici, un composant `CalculatorButton`).
  //    - Compréhension : C'est une pratique courante en React pour rendre des listes d'éléments.
  //      Chaque `CalculatorButton` est créé en passant sa `value` et la fonction `onPress`
  //      reçue du parent.

  // 2. `key={index}`:
  //    - Pratique : En React, lors du rendu de listes d'éléments avec `map`, chaque élément
  //      doit avoir une prop `key` unique et stable. `index` est utilisé ici, ce qui est
  //      acceptable pour des listes *statiques* qui ne changent pas d'ordre ou ne sont pas filtrées.
  //    - Compréhension : React utilise la `key` pour identifier quels éléments ont changé,
  //      sont ajoutés ou supprimés, ce qui optimise le processus de rendu. Pour des listes
  //      dynamiques, une `key` plus robuste (comme un ID unique de l'objet) serait préférable.

  return (
    <View style={styles.row}>
      {rowButtons.map((buttonValue, index) => (
        <CalculatorButton key={index} value={buttonValue} onPress={onPress} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
});

export default CalculatorRow;