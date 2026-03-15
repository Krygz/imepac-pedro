/**
 * Tela Perfil - formulário completo
 * PDF 06 - useRef para dar focus automático no primeiro campo
 */
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Input } from '../../components/input';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { styles } from './styles';

type PerfilScreenProps = DrawerScreenProps<MainDrawerParamList, 'Perfil'>;

export function PerfilScreen({ navigation }: PerfilScreenProps) {
  // useState: estado do formulário (PDF 06 - Hooks)
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  // useRef: referência ao primeiro campo para focus automático ao abrir a tela (PDF 06 - useRef.focus())
  const inputNomeRef = useRef<TextInput>(null);

  // useEffect: foca o primeiro campo quando a tela é montada
  useEffect(() => {
    const timer = setTimeout(() => {
      inputNomeRef.current?.focus();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleSalvar = () => {
    if (!nome || !email) {
      Alert.alert('Erro', 'Preencha nome e email');
      return;
    }
    Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Meu Perfil</Text>

        <Text style={styles.label}>Nome</Text>
        <Input
          ref={inputNomeRef}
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

        <Text style={styles.label}>Telefone</Text>
        <Input
          placeholder="Digite seu telefone"
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          icon="phone"
        />

        <TouchableOpacity style={styles.button} onPress={handleSalvar}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
