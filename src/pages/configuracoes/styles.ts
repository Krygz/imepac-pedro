/**
 * Estilos da tela Configurações
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themes.colors.background,
    padding: themes.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.xl,
  },
  text: {
    fontSize: 16,
    color: themes.colors.onSurface,
    lineHeight: 24,
  },
});
