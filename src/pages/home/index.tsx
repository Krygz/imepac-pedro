/**
 * Tela Home – Prof. Crispim Luiz Martins (PDF 05)
 * Título com nome do usuário (useState), 4 cards com ícones que navegam para as outras telas.
 * Fundo: themes.colors.bgScreen. Navegação via DrawerScreenProps.
 */
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { themes } from '../../global/themes';
import { styles } from './styles';

type HomeScreenProps = DrawerScreenProps<MainDrawerParamList, 'Home'>;

// Cards que levam às outras telas do Drawer (Perfil, Produtos, Contato, Configurações)
const MENU_ITEMS: { name: keyof MainDrawerParamList; icon: React.ComponentProps<typeof MaterialIcons>['name']; label: string }[] = [
  { name: 'Perfil', icon: 'person', label: 'Perfil' },
  { name: 'ListaProdutos', icon: 'inventory-2', label: 'Produtos' },
  { name: 'Contato', icon: 'contact-mail', label: 'Contato' },
  { name: 'Configuracoes', icon: 'settings', label: 'Configurações' },
];

export function HomeScreen({ navigation }: HomeScreenProps) {
  // useState: simula nome do usuário (poderia vir de contexto/async storage)
  const [nomeUsuario] = useState('Usuário');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bem-vindo ao App</Text>
      <Text style={styles.subtitle}>Olá, {nomeUsuario}!</Text>

      <View style={styles.cardsContainer}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.card}
            onPress={() => navigation.navigate(item.name)}
            activeOpacity={0.7}
          >
            <View style={styles.cardIconWrap}>
              <MaterialIcons name={item.icon} size={32} color={themes.colors.primary} />
            </View>
            <Text style={styles.cardLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
