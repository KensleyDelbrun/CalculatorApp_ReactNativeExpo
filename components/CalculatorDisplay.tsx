// Description:
// Ce composant est responsable de l'affichage de la valeur actuelle de la calculatrice.
// Il reçoit la valeur à afficher sous forme de chaîne de caractères via ses props
// et la présente à l'utilisateur dans un style défini.

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CalculatorDisplayProps {
  value: string;
}

const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({ value }) => {
  // Description des blocs de code et pratiques hors du commun :

  // 1. `React.FC<CalculatorDisplayProps>`:
  //    - Pratique : `React.FC` (Functional Component) est un type générique de TypeScript
  //      qui indique que `CalculatorDisplay` est un composant fonctionnel React.
  //      `<CalculatorDisplayProps>` spécifie le type des props que ce composant attend.
  //    - Compréhension : Cela aide TypeScript à vérifier que vous utilisez correctement
  //      les props et à fournir une meilleure auto-complétion dans votre éditeur.

  // 2. Déstructuration des props:
  //    `({ value }) => { ... }`
  //    - Pratique : Au lieu d'écrire `props.value`, on utilise la déstructuration d'objet
  //      directement dans les paramètres de la fonction pour extraire `value`.
  //    - Compréhension : C'est une syntaxe JavaScript moderne courante qui rend le code plus
  //      concis et lisible en accédant directement aux propriétés nécessaires.

  return (
    <View style={styles.displayContainer}>
      <Text style={styles.displayText}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  displayContainer: {
    backgroundColor: '#381665',
    borderRadius: 10,
    marginHorizontal: 20,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: 20,
    alignItems: 'flex-end',
    justifyContent: 'center',
    minHeight: 80,
  },
  displayText: {
    color: '#fff',
    fontSize: 48,
  },
});

export default CalculatorDisplay;