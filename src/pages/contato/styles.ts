/**
 * Estilos da tela Contato – temas globais (PDF 02)
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themes.colors.bgScreen,
  },
  scroll: {
    padding: themes.spacing.lg,
    paddingBottom: themes.spacing.xl * 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: themes.colors.onSurface,
    marginBottom: themes.spacing.xl,
  },
  label: {
    fontSize: 14,
    color: themes.colors.onSurface,
    marginBottom: themes.spacing.sm,
    marginLeft: themes.spacing.xs,
  },
  button: {
    height: 48,
    borderRadius: themes.borderRadius.md,
    backgroundColor: themes.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: themes.spacing.xl,
  },
  buttonText: {
    color: themes.colors.onPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});
