/**
 * Tela de Cadastro (PDF 03 – Criando nossa segunda tela)
 * useState para nome, email, senha. handleCadastro com validação e Alert.
 * Após sucesso: Alert + navigation.navigate("Login"). Campos com Input + ícones (person, email, lock).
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

type CadastroScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Cadastro'>;
};

export function CadastroScreen({ navigation }: CadastroScreenProps) {
  // useState: estado dos campos do formulário (PDF 06 - Hooks)
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // handleCadastro: valida, mostra Alert e navega para Login (PDF 03). Web: window.alert + navigate.
  const handleCadastro = () => {
    if (!nome || !email || !senha) {
      if (Platform.OS === 'web') {
        window.alert('Preencha todos os campos');
      } else {
        Alert.alert('Erro', 'Preencha todos os campos');
      }
      return;
    }
    // PDF 03: após sucesso, Alert + navegação para Login (navigation.navigate("Login"))
    if (Platform.OS === 'web') {
      window.alert('Cadastro realizado com sucesso!');
      navigation.navigate('Login');
    } else {
      Alert.alert(
        'Sucesso',
        'Cadastro realizado com sucesso!',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.title}>Página de Cadastro</Text>

      <Text style={styles.label}>Nome</Text>
      <Input
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
        icon="person"
      />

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

      <TouchableOpacity style={styles.button} onPress={handleCadastro}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkContainer}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.linkText}>Já tem conta? Faça login</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
