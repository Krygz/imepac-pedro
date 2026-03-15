/**
 * Tela Contato (PDF 06 – Hooks e trabalho)
 * Formulário simples: Nome, Email, Mensagem (3 campos com <Input /> e ícones).
 * Botão "Enviar Mensagem" com Alert "Mensagem enviada com sucesso!"
 */
import React, { useState } from 'react';
import {
  View,
  Text,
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

type ContatoScreenProps = DrawerScreenProps<MainDrawerParamList, 'Contato'>;

export function ContatoScreen({ navigation }: ContatoScreenProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleEnviar = () => {
    if (!nome || !email || !mensagem) {
      if (Platform.OS === 'web') window.alert('Preencha nome, email e mensagem');
      else Alert.alert('Erro', 'Preencha nome, email e mensagem');
      return;
    }
    if (Platform.OS === 'web') window.alert('Mensagem enviada com sucesso!');
    else Alert.alert('Sucesso', 'Mensagem enviada com sucesso!');
    setNome('');
    setEmail('');
    setMensagem('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Contato</Text>
        <Text style={styles.subtitle}>Envie sua mensagem</Text>

        <Text style={styles.label}>Nome</Text>
        <Input
          placeholder="Seu nome"
          value={nome}
          onChangeText={setNome}
          icon="person"
        />

        <Text style={styles.label}>Email</Text>
        <Input
          placeholder="Seu e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          icon="email"
        />

        <Text style={styles.label}>Mensagem</Text>
        <Input
          placeholder="Sua mensagem"
          value={mensagem}
          onChangeText={setMensagem}
          icon="message"
        />

        <TouchableOpacity style={styles.button} onPress={handleEnviar}>
          <Text style={styles.buttonText}>Enviar Mensagem</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
