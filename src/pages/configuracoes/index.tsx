/**
 * Tela Configurações (PDF 06 – Hooks e trabalho)
 * Lista de opções: Alterar Tema (toggle), Notificações (Switch), Sobre o App, Sair (Alert + volta para Login).
 * Ícones em cada item. Layout em seções.
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { themes } from '../../global/themes';
import { styles } from './styles';

type ConfiguracoesScreenProps = DrawerScreenProps<MainDrawerParamList, 'Configuracoes'>;

export function ConfiguracoesScreen({ navigation }: ConfiguracoesScreenProps) {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [notificacoes, setNotificacoes] = useState(true);

  const handleSair = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('Deseja realmente sair?')) {
        navigation.getParent()?.navigate('Login' as never);
      }
    } else {
      Alert.alert(
        'Sair',
        'Deseja realmente sair?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Sair', style: 'destructive', onPress: () => navigation.getParent()?.navigate('Login' as never) },
        ]
      );
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Configurações</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Aparência</Text>
        <TouchableOpacity
          style={styles.option}
          onPress={() => setTemaEscuro((v) => !v)}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeft}>
            <MaterialIcons name="palette" size={24} color={themes.colors.primary} />
            <Text style={styles.optionLabel}>Alterar Tema</Text>
          </View>
          <Switch
            value={temaEscuro}
            onValueChange={setTemaEscuro}
            trackColor={{ false: themes.colors.lightGray, true: themes.colors.primary }}
            thumbColor={themes.colors.white}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Geral</Text>
        <View style={styles.option}>
          <View style={styles.optionLeft}>
            <MaterialIcons name="notifications" size={24} color={themes.colors.primary} />
            <Text style={styles.optionLabel}>Notificações</Text>
          </View>
          <Switch
            value={notificacoes}
            onValueChange={setNotificacoes}
            trackColor={{ false: themes.colors.lightGray, true: themes.colors.primary }}
            thumbColor={themes.colors.white}
          />
        </View>
        <TouchableOpacity
          style={styles.option}
          onPress={() => {
            if (Platform.OS === 'web') window.alert('App React Native com Expo - Prof. Crispim Luiz Martins');
            else Alert.alert('Sobre o App', 'App React Native com Expo - Prof. Crispim Luiz Martins');
          }}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeft}>
            <MaterialIcons name="info-outline" size={24} color={themes.colors.primary} />
            <Text style={styles.optionLabel}>Sobre o App</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={themes.colors.gray} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.optionSair} onPress={handleSair} activeOpacity={0.7}>
          <MaterialIcons name="logout" size={24} color={themes.colors.error} />
          <Text style={styles.optionSairLabel}>Sair</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
