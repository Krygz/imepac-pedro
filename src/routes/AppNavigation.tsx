/**
 * Navegação avançada - Drawer + Stack
 * PDF 05 - Stack com Login/Cadastro; após login, Drawer com Home e demais telas
 */
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { themes } from '../global/themes';
import { LoginScreen } from '../pages/login';
import { CadastroScreen } from '../pages/cadastro';
import { HomeScreen } from '../pages/home';
import { PerfilScreen } from '../pages/perfil';
import { ListaProdutosScreen } from '../pages/lista-produtos';
import { ContatoScreen } from '../pages/contato';
import { ConfiguracoesScreen } from '../pages/configuracoes';

// Stack raiz: Login, Cadastro e Main (Drawer)
export type RootStackParamList = {
  Login: undefined;
  Cadastro: undefined;
  Main: undefined;
};

// Drawer (após login): telas principais
export type MainDrawerParamList = {
  Home: undefined;
  Perfil: undefined;
  ListaProdutos: undefined;
  Contato: undefined;
  Configuracoes: undefined;
};

// Para telas que precisam do Root (Login usa navigate('Main') = Drawer)
export type RootStackParamListFull = RootStackParamList & MainDrawerParamList;

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator<MainDrawerParamList>();

const screenOptions = {
  headerStyle: { backgroundColor: themes.colors.primary },
  headerTintColor: themes.colors.onPrimary,
  headerTitleStyle: { fontWeight: 'bold' as const, fontSize: 18 },
};

function MainDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        ...screenOptions,
        drawerActiveTintColor: themes.colors.primary,
        drawerInactiveTintColor: themes.colors.onSurface,
      }}
    >
      <Drawer.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <Drawer.Screen name="Perfil" component={PerfilScreen} options={{ title: 'Perfil' }} />
      <Drawer.Screen name="ListaProdutos" component={ListaProdutosScreen} options={{ title: 'Produtos' }} />
      <Drawer.Screen name="Contato" component={ContatoScreen} options={{ title: 'Contato' }} />
      <Drawer.Screen name="Configuracoes" component={ConfiguracoesScreen} options={{ title: 'Configurações' }} />
    </Drawer.Navigator>
  );
}

export function AppNavigation() {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={screenOptions}>
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
      <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ title: 'Cadastro' }} />
      <Stack.Screen name="Main" component={MainDrawer} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
