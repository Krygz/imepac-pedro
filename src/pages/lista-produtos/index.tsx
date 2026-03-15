/**
 * Lista de Produtos (PDF 06 – Hooks e trabalho)
 * FlatList com cards (título, descrição, preço fictício). API: jsonplaceholder.typicode.com/posts.
 * SearchInput no topo (useState para filtrar). useEffect + useState para carregar dados.
 */
import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  ListRenderItem,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Input } from '../../components/input';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { MainDrawerParamList } from '../../routes/AppNavigation';
import { themes } from '../../global/themes';
import { styles } from './styles';

type Post = {
  id: number;
  title: string;
  body: string;
};

type ListaProdutosScreenProps = DrawerScreenProps<MainDrawerParamList, 'ListaProdutos'>;

// Preço fictício baseado no id para exibição
function precoFicticio(id: number): string {
  return `R$ ${((id % 50) + 10).toFixed(2).replace('.', ',')}`;
}

export function ListaProdutosScreen({ navigation }: ListaProdutosScreenProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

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

  const filteredPosts = useMemo(() => {
    if (!search.trim()) return posts;
    const s = search.toLowerCase().trim();
    return posts.filter((p) => p.title.toLowerCase().includes(s) || p.body.toLowerCase().includes(s));
  }, [posts, search]);

  const renderItem: ListRenderItem<Post> = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.cardBody} numberOfLines={2}>{item.body}</Text>
      <Text style={styles.cardPrice}>{precoFicticio(item.id)}</Text>
    </View>
  );

  const keyExtractor = (item: Post) => String(item.id);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={themes.colors.primary} />
        <Text style={styles.loadingText}>Carregando produtos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.error}>
        <MaterialIcons name="error-outline" size={48} color={themes.colors.error} />
        <Text style={styles.errorText}>Erro: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <Input
          placeholder="Buscar por título ou descrição..."
          value={search}
          onChangeText={setSearch}
          icon="search"
        />
      </View>
      <FlatList
        data={filteredPosts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {search.trim() ? `Nenhum resultado para "${search}"` : 'Nenhum item na lista.'}
          </Text>
        }
      />
    </View>
  );
}
