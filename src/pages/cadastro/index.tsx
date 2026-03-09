/**
 * Tela de Cadastro
 * React Native com Expo - Prof. Crispim Luiz Martins
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './styles';

type RootStackParamList = {
  Login: undefined;
  Cadastro: undefined;
};

type CadastroScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Cadastro'>;
};

export function CadastroScreen({ navigation }: CadastroScreenProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleCadastro = () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.title}>Página de Cadastro</Text>

      <Text style={styles.label}>Nome</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor="#9E9E9E"
          value={nome}
          onChangeText={setNome}
        />
        <MaterialIcons name="person" size={24} color="#9E9E9E" />
      </View>

      <Text style={styles.label}>Email</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          placeholderTextColor="#9E9E9E"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <MaterialIcons name="email" size={24} color="#9E9E9E" />
      </View>

      <Text style={styles.label}>Senha</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#9E9E9E"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />
        <MaterialIcons name="lock" size={24} color="#9E9E9E" />
      </View>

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
