/**
 * Tela Contato - formulário simples
 * PDF 06 - pelo menos um formulário no app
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
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { styles } from './styles';

type ContatoScreenProps = DrawerScreenProps<MainDrawerParamList, 'Contato'>;

export function ContatoScreen({ navigation }: ContatoScreenProps) {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleEnviar = () => {
    if (!nome || !mensagem) {
      Alert.alert('Erro', 'Preencha nome e mensagem');
      return;
    }
    Alert.alert('Sucesso', 'Mensagem enviada com sucesso!');
    setNome('');
    setMensagem('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.title}>Contato</Text>

      <Text style={styles.label}>Nome</Text>
      <Input
        placeholder="Seu nome"
        value={nome}
        onChangeText={setNome}
        icon="person"
      />

      <Text style={styles.label}>Mensagem</Text>
      <Input
        placeholder="Sua mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        icon="message"
      />

      <TouchableOpacity style={styles.button} onPress={handleEnviar}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
