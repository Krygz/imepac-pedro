/**
 * Tela de Login (PDF 05 – React Components)
 * Usa componente <Input /> reutilizável (import from "../../components/input").
 * Após sucesso: Alert e navigation.navigate para Home (via Main/Drawer).
 * Hooks: useState para email e senha (PDF 06).
 */
import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Input } from '../../components/input';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/AppNavigation';
import { styles } from './styles';

// Tipagem da navegação: tela Login do Stack (PDF 05 – navigation tipado)
type LoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export function LoginScreen({ navigation }: LoginScreenProps) {
  // useState: estado dos campos email e senha (PDF 06 – Hooks)
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // getLogin: valida campos, mostra Alert e navega para Home (PDF 05). Web: window.alert + navigate.
  const getLogin = () => {
    if (!email || !senha) {
      if (Platform.OS === 'web') {
        window.alert('Preencha todos os campos');
      } else {
        Alert.alert('Erro', 'Preencha todos os campos');
      }
      return;
    }
    if (Platform.OS === 'web') {
      window.alert('Login realizado com sucesso!');
      navigation.navigate('Main', { screen: 'Home' });
    } else {
      Alert.alert(
        'Sucesso',
        'Login realizado com sucesso!',
        [{ text: 'OK', onPress: () => navigation.navigate('Main', { screen: 'Home' }) }]
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.title}>Login</Text>
      <Text style={styles.welcome}>Bem vindo!!!</Text>

      <Text style={styles.label}>Email</Text>
      <Input
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        icon="email"
      />

      <Text style={styles.label}>Senha</Text>
      <Input
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        icon="lock"
      />

      <TouchableOpacity style={styles.button} onPress={getLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkContainer}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.linkText}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
