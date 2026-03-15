/**
 * Estilos da tela Lista de Produtos - FlatList
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themes.colors.background,
  },
  list: {
    padding: themes.spacing.md,
  },
  item: {
    backgroundColor: themes.colors.surface,
    padding: themes.spacing.md,
    marginBottom: themes.spacing.sm,
    borderRadius: themes.borderRadius.md,
    borderWidth: 1,
    borderColor: themes.colors.border,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.xs,
  },
  itemBody: {
    fontSize: 14,
    color: themes.colors.onSurface,
  },
  loading: {
    padding: themes.spacing.lg,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: themes.colors.onSurface,
  },
  error: {
    padding: themes.spacing.lg,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 14,
    color: themes.colors.error,
  },
});
