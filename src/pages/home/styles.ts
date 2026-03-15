/**
 * Estilos da tela Home – temas globais (PDF 02)
 * Fundo bgScreen, cards com sombra suave e espaçamento.
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themes.colors.bgScreen,
  },
  content: {
    padding: themes.spacing.xl,
    paddingTop: themes.spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: themes.colors.onSurface,
    marginBottom: themes.spacing.xl,
    textAlign: 'center',
  },
  cardsContainer: {
    gap: themes.spacing.md,
  },
  card: {
    backgroundColor: themes.colors.white,
    borderRadius: themes.borderRadius.md,
    padding: themes.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: themes.spacing.md,
    // Sombra suave (iOS e Android)
    shadowColor: themes.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: themes.colors.border,
  },
  cardIconWrap: {
    width: 48,
    height: 48,
    borderRadius: themes.borderRadius.sm,
    backgroundColor: themes.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: themes.spacing.md,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: themes.colors.onBackground,
  },
});
