/**
 * Estilos do componente Input reutilizável
 * PDF 05 - Componente para teste (slide "VAMOS CRIAR UM COMPONENTE PARA TESTE")
 */
import { StyleSheet } from 'react-native';
import { themes } from '../../global/themes';

export const styles = StyleSheet.create({
  container: {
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
    paddingVertical: 0,
  },
  icon: {
    marginLeft: themes.spacing.xs,
  },
});
