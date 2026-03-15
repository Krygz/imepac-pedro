/**
 * Estilos da tela de Login
 * React Native com Expo - Prof. Crispim Luiz Martins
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
    fontSize: 28,
    fontWeight: 'bold',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.sm,
  },
  welcome: {
    fontSize: 18,
    color: themes.colors.onSurface,
    marginBottom: themes.spacing.xl,
  },
  label: {
    fontSize: 14,
    color: themes.colors.onSurface,
    marginBottom: themes.spacing.sm,
    alignSelf: 'flex-start',
    marginLeft: themes.spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 48,
    backgroundColor: themes.colors.surface,
    borderRadius: themes.borderRadius.md,
    paddingHorizontal: themes.spacing.md,
    marginBottom: themes.spacing.md,
    borderWidth: 1,
    borderColor: themes.colors.border,
  },
  input: {
    flex: 1,
    height: 40,
    marginRight: themes.spacing.sm,
    fontSize: 16,
    color: themes.colors.onBackground,
  },
  button: {
    width: 200,
    height: 48,
    borderRadius: themes.borderRadius.full,
    backgroundColor: themes.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: themes.spacing.lg,
  },
  buttonText: {
    color: themes.colors.onPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  linkContainer: {
    marginTop: themes.spacing.lg,
  },
  linkText: {
    color: themes.colors.primary,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
