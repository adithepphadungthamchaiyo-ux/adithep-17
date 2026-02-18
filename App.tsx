import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [input, setInput] = useState('');

  const handlePress = (value: string) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput('Error');
    }
  };

  const clear = () => {
    setInput('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || '0'}</Text>
      </View>

      <View style={styles.buttons}>
        {[
          '7','8','9','/',
          '4','5','6','*',
          '1','2','3','-',
          '0','.','=','+'
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.button,
              item === '=' && styles.equalButton
            ]}
            onPress={() =>
              item === '=' ? calculate() : handlePress(item)
            }
          >
            <Text style={styles.buttonText}>{item}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.clearButton} onPress={clear}>
          <Text style={styles.buttonText}>C</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    justifyContent: 'flex-end',
  },
  display: {
    padding: 20,
    alignItems: 'flex-end',
  },
  displayText: {
    fontSize: 48,
    color: '#fff',
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  button: {
    width: '25%',
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  buttonText: {
    fontSize: 24,
    color: '#fff',
  },
  equalButton: {
    backgroundColor: '#ff9500',
  },
  clearButton: {
    width: '100%',
    padding: 20,
    backgroundColor: '#d9534f',
    alignItems: 'center',
  },
});
