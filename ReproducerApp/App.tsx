import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const placeholder = 'Your nickname';

function App(): React.JSX.Element {
  const [step, setStep] = useState<'code' | 'nickname'>('code');

  return (
    <View style={styles.screen}>
      {step === 'code' ? (
        <>
          <Text style={styles.instruction}>
            A code field with letterSpacing: 8.
          </Text>
          <TextInput
            key="code"
            placeholder="123456"
            placeholderTextColor="#808080"
            style={[styles.field, styles.code]}
          />
          <Pressable
            testID="next"
            onPress={() => setStep('nickname')}
            style={styles.button}
          >
            <Text style={styles.buttonLabel}>Next</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.instruction}>
            A field without letterSpacing: its placeholder should be spaced like
            the line under it.
          </Text>
          <TextInput
            key="nickname"
            testID="nickname"
            placeholder={placeholder}
            placeholderTextColor="#808080"
            style={styles.field}
          />
          <Text testID="reference" style={styles.reference}>
            {placeholder}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 96,
    backgroundColor: '#ffffff',
  },
  instruction: {
    fontSize: 15,
    color: '#000000',
  },
  field: {
    marginTop: 16,
    minHeight: 44,
    fontSize: 17,
    color: '#000000',
  },
  code: {
    letterSpacing: 8,
  },
  reference: {
    fontSize: 17,
    color: '#808080',
  },
  button: {
    marginTop: 16,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#dddddd',
  },
  buttonLabel: {
    fontSize: 17,
    color: '#000000',
  },
});

export default App;
