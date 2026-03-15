/**
 * Tela Perfil (PDF 06 – Hooks e trabalho)
 * Formulário completo: Nome, Email, Telefone, Bio. useRef + useEffect para focus no primeiro campo.
 * Botão "Salvar Alterações" com Alert. Foto de perfil simples com ícone de usuário.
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
import { MaterialIcons } from '@expo/vector-icons';
import { Input } from '../../components/input';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { themes } from '../../global/themes';
import { styles } from './styles';

type PerfilScreenProps = DrawerScreenProps<MainDrawerParamList, 'Perfil'>;

export function PerfilScreen({ navigation }: PerfilScreenProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [bio, setBio] = useState('');

  // useRef: referência ao primeiro campo para focus automático (PDF 06)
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
      if (Platform.OS === 'web') window.alert('Preencha nome e email');
      else Alert.alert('Erro', 'Preencha nome e email');
      return;
    }
    if (Platform.OS === 'web') window.alert('Perfil atualizado com sucesso!');
    else Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Meu Perfil</Text>

        {/* Foto de perfil simples com ícone de usuário */}
        <View style={styles.avatarWrap}>
          <MaterialIcons name="person" size={64} color={themes.colors.placeholder} />
        </View>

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

        <Text style={styles.label}>Bio</Text>
        <Input
          placeholder="Conte um pouco sobre você"
          value={bio}
          onChangeText={setBio}
          icon="info"
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={styles.button} onPress={handleSalvar}>
          <Text style={styles.buttonText}>Salvar Alterações</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
