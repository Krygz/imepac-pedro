/**
 * Estilos da tela Configurações – temas globais (PDF 02)
 * Seções e opções com ícones.
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themes.colors.bgScreen,
  },
  content: {
    padding: themes.spacing.lg,
    paddingBottom: themes.spacing.xl * 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: themes.colors.onBackground,
    marginBottom: themes.spacing.xl,
  },
  section: {
    marginBottom: themes.spacing.xl,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: themes.colors.gray,
    marginBottom: themes.spacing.sm,
    marginLeft: themes.spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: themes.colors.white,
    padding: themes.spacing.md,
    borderRadius: themes.borderRadius.sm,
    marginBottom: themes.spacing.xs,
    borderWidth: 1,
    borderColor: themes.colors.border,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: themes.spacing.md,
  },
  optionLabel: {
    fontSize: 16,
    color: themes.colors.onBackground,
  },
  optionSair: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: themes.spacing.sm,
    backgroundColor: themes.colors.surface,
    padding: themes.spacing.md,
    borderRadius: themes.borderRadius.sm,
    borderWidth: 1,
    borderColor: themes.colors.error,
  },
  optionSairLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: themes.colors.error,
  },
});
