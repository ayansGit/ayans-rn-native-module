/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { multiply } from 'ayans-rn-native-module';
import { useEffect, useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [result, setResult] = useState<number>(0);

  useEffect(()=>{
    const performMultiplication = async () => {
      try {
        const result = await multiply(6, 7);
        console.log(`Multiplication Result: ${result}`); // Should log 42
        setResult(result)
      } catch (error) {
        console.error('Error during multiplication:', error);
      }
    }
    performMultiplication();
  })

  return (
    <View style={styles.container}>
      <Text>{`Multiplication Result :: ${result}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
});

export default App;
