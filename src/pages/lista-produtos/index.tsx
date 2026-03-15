/**
 * Lista de Produtos - FlatList + useEffect + fetch API
 * PDF 06 - useEffect para carregar dados da API; lista com FlatList
 * API pública: https://jsonplaceholder.typicode.com/posts
 */
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  ListRenderItem,
} from 'react-native';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { styles } from './styles';

type Post = {
  id: number;
  title: string;
  body: string;
};

type ListaProdutosScreenProps = DrawerScreenProps<MainDrawerParamList, 'ListaProdutos'>;

export function ListaProdutosScreen({ navigation }: ListaProdutosScreenProps) {
  // useState: lista de itens, loading e erro (PDF 06 - Hooks)
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect: busca dados da API ao montar a tela (PDF 06 - fetch + useEffect)
  useEffect(() => {
    async function carregarDados() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error('Falha ao carregar');
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    }
    carregarDados();
  }, []);

  const renderItem: ListRenderItem<Post> = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemBody} numberOfLines={2}>{item.body}</Text>
    </View>
  );

  const keyExtractor = (item: Post) => String(item.id);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#6200EE" />
        <Text style={styles.loadingText}>Carregando produtos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.error}>
        <Text style={styles.errorText}>Erro: {error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={posts}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.list}
    />
  );
}
