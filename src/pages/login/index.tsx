/**
 * Tela de Login
 * PDF 05 - Usa componente Input reutilizável e getLogin com navigation.navigate("Home")
 * Hooks: useState para email e senha
 */
import React, { useState } from 'react';
import {
  View,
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

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export function LoginScreen({ navigation }: LoginScreenProps) {
  // useState: gerencia o estado dos campos email e senha (PDF 06 - Hooks)
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // Simula getLogin() - após sucesso navega para Home (PDF 05)
  const getLogin = () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    Alert.alert('Sucesso', 'Login realizado com sucesso!');
    navigation.navigate('Main');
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
