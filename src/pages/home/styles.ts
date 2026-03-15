/**
 * Estilos da tela Home
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: themes.colors.background,
    padding: themes.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.md,
  },
  subtitle: {
    fontSize: 16,
    color: themes.colors.onSurface,
    textAlign: 'center',
  },
});
