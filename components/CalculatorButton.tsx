// Description:
// Ce composant représente un bouton individuel de la calculatrice.
// Il est responsable d'afficher la valeur du bouton et d'appliquer le style approprié
// en fonction de si c'est un chiffre, un opérateur, 'AC', ou '='.
// Il gère également l'action de pression sur le bouton.

import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface CalculatorButtonProps {
  value: string;
  onPress: (value: string) => void; // Fonction de rappel quand le bouton est pressé
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ value, onPress }) => {
  // Description des blocs de code et pratiques hors du commun :

  // 1. Détermination dynamique des styles:
  //    `const isOperator = ['AC', '/', 'x', '-', '+', '⌫', '.'].includes(value);`
  //    - Pratique : On utilise des conditions pour déterminer les classes de style à appliquer.
  //      `includes()` est une méthode JavaScript qui vérifie si un élément est présent dans un tableau.
  //    - Compréhension : Plutôt que d'avoir un style fixe, le composant calcule quel style
  //      il doit adopter en fonction de la `value` qu'il représente. Cela rend le composant
  //      très réutilisable pour différents types de boutons.

  // 2. Application conditionnelle des styles dans `StyleSheet.create`:
  //    `style={[ styles.button, isOperator ? styles.operatorButton : styles.numberButton, ... ]}`
  //    - Pratique : React Native permet de passer un tableau de styles à la prop `style`.
  //      Les styles sont fusionnés de gauche à droite, les derniers écrasant les précédents
  //      en cas de conflit.
  //    - Compréhension : L'opérateur ternaire (`condition ? styleVrai : styleFaux`) est
  //      utilisé pour appliquer des styles spécifiques en fonction des conditions calculées
  //      précédemment (`isOperator`, `isAC`, etc.). Un style `null` ou `false` sera ignoré.
  //      C'est une méthode très flexible pour gérer les styles dynamiquement.

  // 3. `onPress={() => onPress(value)}`:
  //    - Pratique : La fonction `onPress` passée en prop est un "callback" (fonction de rappel).
  //      On enveloppe cet appel dans une fonction fléchée `() => ...` pour s'assurer que
  //      `onPress(value)` n'est exécuté que lorsque le bouton est effectivement pressé,
  //      et non pas au moment du rendu du composant.
  //    - Compréhension : Si on écrivait `onPress={onPress(value)}`, la fonction
  //      `onPress` serait appelée immédiatement lors du rendu, ce qui n'est pas ce que l'on veut.
  //      L'enveloppement crée une nouvelle fonction qui sera exécutée *plus tard* par `TouchableOpacity`.

  const isOperator = ['AC', '/', 'x', '-', '+', '⌫', '.'].includes(value);
  const isAC = value === 'AC';
  const isEqual = value === '=';
  const isZero = value === '0';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isOperator ? styles.operatorButton : styles.numberButton,
        isAC && styles.acButton,
        isEqual && styles.equalsButton,
        isZero && styles.zeroButton,
      ]}
      onPress={() => onPress(value)}
    >
      <Text
        style={[
          styles.buttonText,
          isAC && styles.acButtonText,
          isEqual && styles.equalsButtonText,
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    margin: 5,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
  },
  numberButton: {
    backgroundColor: '#2b3f71',
  },
  operatorButton: {
    backgroundColor: '#e74c6d',
  },
  acButton: {
    backgroundColor: '#f1a83b',
  },
  equalsButton: {
    backgroundColor: '#34c28c',
    flex: 2,
  },
  zeroButton: {
    backgroundColor: '#2b3f71',
    flex: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },
  acButtonText: {
    fontSize: 24,
  },
  equalsButtonText: {
    fontSize: 30,
  },
});

export default CalculatorButton;