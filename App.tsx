/**
 * App principal - Navegação Drawer + Stack
 * React Native com Expo - Prof. Crispim Luiz Martins (PDF 05/06)
 * GestureHandlerRootView necessário para o Drawer (gestos)
 */
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigation } from './src/routes/AppNavigation';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <StatusBar style="dark" />
        <AppNavigation />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
