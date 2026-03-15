/**
 * Estilos da Lista de Produtos – temas globais (PDF 02)
 * Cards com sombra e preço; área de busca no topo.
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themes.colors.bgScreen,
  },
  searchWrap: {
    paddingHorizontal: themes.spacing.md,
    paddingTop: themes.spacing.sm,
    paddingBottom: themes.spacing.xs,
    backgroundColor: themes.colors.bgScreen,
  },
  list: {
    padding: themes.spacing.md,
    paddingBottom: themes.spacing.xl,
  },
  card: {
    backgroundColor: themes.colors.white,
    borderRadius: themes.borderRadius.md,
    padding: themes.spacing.md,
    marginBottom: themes.spacing.md,
    borderWidth: 1,
    borderColor: themes.colors.border,
    shadowColor: themes.colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.xs,
  },
  cardBody: {
    fontSize: 14,
    color: themes.colors.onSurface,
    marginBottom: themes.spacing.sm,
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: themes.colors.primary,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: themes.spacing.lg,
  },
  loadingText: {
    marginTop: themes.spacing.md,
    fontSize: 14,
    color: themes.colors.onSurface,
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: themes.spacing.lg,
  },
  errorText: {
    marginTop: themes.spacing.md,
    fontSize: 14,
    color: themes.colors.error,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: themes.colors.gray,
    fontSize: 14,
    marginTop: themes.spacing.xl,
  },
});
