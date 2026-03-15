/**
 * Navegação – PDF 05 – React Components
 * Stack: Login, Cadastro, Main (Drawer). RootStackParamList: Login, Cadastro, Main.
 * Drawer (após login): Home, Perfil, ListaProdutos, Contato, Configurações.
 * Login usa navigation.navigate("Main", { screen: "Home" }) para ir à Home.
 */
import React from 'react';
import { NavigatorScreenParams } from '@react-navigation/native';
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

// Drawer (após login): telas principais. Declarado antes para usar em RootStackParamList.
export type MainDrawerParamList = {
  Home: undefined;
  Perfil: undefined;
  ListaProdutos: undefined;
  Contato: undefined;
  Configuracoes: undefined;
};

// Stack raiz: Login, Cadastro e Main (Drawer). Main aceita screen para navegar direto (ex: Home).
export type RootStackParamList = {
  Login: undefined;
  Cadastro: undefined;
  Main: NavigatorScreenParams<MainDrawerParamList> | undefined;
};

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
