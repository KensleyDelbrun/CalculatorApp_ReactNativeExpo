// Description:
// Ce composant est le cœur de l'application de calculatrice.
// Il gère l'état global de la calculatrice (la valeur affichée, le premier opérande, l'opérateur sélectionné, etc.).
// Il contient la logique principale pour traiter les pressions sur les boutons et effectuer les calculs.
// Il orchestre l'affichage en utilisant les sous-composants CalculatorDisplay et CalculatorButtonsContainer.

import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, StatusBar, Platform, View } from 'react-native';
import CalculatorDisplay from './components/CalculatorDisplay';
import CalculatorButtonsContainer from './components/CalculatorButtonsContainer';

export default function App() {
  // Description des blocs de code et pratiques hors du commun :

  // 1. `useState` Hook:
  //    `const [displayValue, setDisplayValue] = useState('0');`
  //    - Pratique : C'est le moyen standard en React pour ajouter de l'état local à un composant fonctionnel.
  //      `displayValue` est la variable d'état actuelle et `setDisplayValue` est la fonction pour la mettre à jour.
  //      `'0'` est la valeur initiale.
  //    - Compréhension : Pour un débutant, la syntaxe de déstructuration du tableau `[variable, setVariable]`
  //      peut sembler inhabituelle. C'est une convention pour les hooks React.

  // 2. Types TypeScript pour l'état:
  //    `const [firstOperand, setFirstOperand] = useState<number | null>(null);`
  //    - Pratique : `<number | null>` est un "type union" en TypeScript. Il indique que `firstOperand`
  //      peut être soit un `number` (un nombre) soit `null` (vide). C'est crucial pour la sécurité
  //      du typage, car le premier opérande n'est pas toujours présent.
  //    - Compréhension : L'utilisation de types génériques (`<... >`) et de types unions est une
  //      caractéristique de TypeScript pour déclarer précisément les types de données attendus.

  // 3. Fonction `handlePress`:
  //    - Pratique : Cette fonction est passée en tant que prop `onPress` au composant
  //      `CalculatorButtonsContainer`. C'est un exemple de "remontée d'état" (lifting state up)
  //      où un composant parent (App) gère l'état et passe des fonctions de modification d'état
  //      à ses enfants.
  //    - Compréhension : Pour un non-initié, il peut sembler que la logique de gestion des boutons
  //      devrait être dans les boutons eux-mêmes. Cependant, pour centraliser la logique de calcul
      // et la gestion de l'état, il est préférable que le composant parent (`App`) s'en occupe
  //      et reçoive les événements des enfants.

  // 4. `performCalculation` objet:
  //    `const performCalculation: { [key: string]: (a: number, b: number) => number } = { ... };`
  //    - Pratique : C'est un objet qui mappe les symboles d'opérateurs (strings) à des fonctions.
  //      Cela permet d'exécuter dynamiquement l'opération correcte en fonction de l'opérateur stocké.
  //    - Compréhension : Le type `{ [key: string]: (a: number, b: number) => number }` est une
  //      "signature d'index" en TypeScript. Elle signifie que cet objet peut avoir des clés de type `string`
  //      et que la valeur associée à chaque clé doit être une fonction prenant deux `number` et
  //      retournant un `number`. C'est très utile pour des objets où les clés sont dynamiques
  //      (ici, les opérateurs comme '/', 'x', etc.).

  // 5. Utilisation de `parseFloat`:
  //    `const inputValue = parseFloat(displayValue);`
  //    - Pratique : `parseFloat` est une fonction JavaScript qui analyse une chaîne de caractères
  //      et renvoie un nombre à virgule flottante. C'est nécessaire car `displayValue` est une `string`.
  //    - Compréhension : Il est important de se rappeler que l'état de l'affichage est toujours
  //      une chaîne de caractères pour gérer les entrées (comme les points décimaux) et doit être
  //      convertie en nombre pour les calculs.

  // 6. `Platform.OS === 'android' ? true : false` pour `translucent`:
  //    - Pratique : C'est une façon de gérer les différences de plateforme spécifiques à React Native.
  //      La propriété `translucent` de la `StatusBar` peut se comporter différemment ou être
  //      plus utile sur Android.
  //    - Compréhension : `Platform.OS` permet de détecter si l'application s'exécute sur iOS,
  //      Android, ou le web. L'opérateur ternaire `condition ? valeurSiVrai : valeurSiFaux` est
  //      une expression conditionnelle concise.

  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const handlePress = (value: string) => {
    if (!isNaN(parseFloat(value)) || value === '.') {
      if (waitingForSecondOperand) {
        setDisplayValue(value === '.' ? '0.' : value);
        setWaitingForSecondOperand(false);
      } else {
        if (value === '.' && displayValue.includes('.')) {
          return;
        }
        setDisplayValue(displayValue === '0' && value !== '.' ? value : displayValue + value);
      }
      return;
    }

    if (value === 'AC') {
      setDisplayValue('0');
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
      return;
    }

    if (value === '⌫') {
      if (displayValue.length === 1 || (displayValue.length === 2 && displayValue.startsWith('-'))) {
        setDisplayValue('0');
      } else {
        setDisplayValue(displayValue.slice(0, -1));
      }
      return;
    }

    if (['/', 'x', '-', '+'].includes(value)) {
      const inputValue = parseFloat(displayValue);

      if (firstOperand === null) {
        setFirstOperand(inputValue);
      } else if (operator) {
        const result = performCalculation[operator](firstOperand, inputValue);
        setDisplayValue(String(result));
        setFirstOperand(result);
      }

      setWaitingForSecondOperand(true);
      setOperator(value);
      return;
    }

    if (value === '=') {
      if (firstOperand === null || operator === null || waitingForSecondOperand) {
        return;
      }
      const inputValue = parseFloat(displayValue);
      const result = performCalculation[operator](firstOperand, inputValue);
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
      return;
    }
  };

  const performCalculation: { [key: string]: (a: number, b: number) => number } = {
    '/': (firstOp, secondOp) => firstOp / secondOp,
    'x': (firstOp, secondOp) => firstOp * secondOp,
    '-': (firstOp, secondOp) => firstOp - secondOp,
    '+': (firstOp, secondOp) => firstOp + secondOp,
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#230a4d"
        translucent={Platform.OS === 'android' ? true : false}
      />
      <View style={styles.calculatorWrapper}>
        <CalculatorDisplay value={displayValue} />
        <CalculatorButtonsContainer onPress={handlePress} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#230a4d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calculatorWrapper: {
    width: '100%',
    maxWidth: 500,
  },
});