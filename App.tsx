/**
 * App principal – React Native com Expo (PDF 01/04 – Prof. Crispim Luiz Martins)
 * Navegação: Stack (Login/Cadastro) + Drawer (Home, Perfil, Produtos, Contato, Configurações).
 * GestureHandlerRootView é necessário para o Drawer (gestos).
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
