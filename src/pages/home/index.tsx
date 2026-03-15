/**
 * Tela Home - exibida após login (Drawer)
 * PDF 05 - Tela principal do app
 */
import React from 'react';
import { View, Text } from 'react-native';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { styles } from './styles';

type HomeScreenProps = DrawerScreenProps<MainDrawerParamList, 'Home'>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>
        Bem-vindo! Use o menu lateral para acessar Perfil, Produtos, Contato e Configurações.
      </Text>
    </View>
  );
}
