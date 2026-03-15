/**
 * Tela Configurações
 * PDF 06 - uma das 7 telas do app
 */
import React from 'react';
import { View, Text } from 'react-native';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { styles } from './styles';

type ConfiguracoesScreenProps = DrawerScreenProps<MainDrawerParamList, 'Configuracoes'>;

export function ConfiguracoesScreen({ navigation }: ConfiguracoesScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurações</Text>
      <Text style={styles.text}>
        Ajustes do aplicativo. Use os ícones e o menu lateral para navegar.
      </Text>
    </View>
  );
}
