/**
 * Componente Input reutilizável com forwardRef
 * PDF 05 - "VAMOS CRIAR UM COMPONENTE PARA TESTE"
 * Permite ref para focus automático (useRef) e recebe placeholder, value, onChangeText,
 * secureTextEntry, keyboardType e ícone opcional.
 */
import React, { forwardRef } from 'react';
import { View, TextInput, TextInputProps } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { themes } from '../../global/themes';
import { styles } from './styles';

// Tipo do ícone: nome válido do MaterialIcons (string)
export interface InputProps extends Omit<TextInputProps, 'style'> {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  icon?: React.ComponentProps<typeof MaterialIcons>['name'];
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      placeholder,
      value,
      onChangeText,
      secureTextEntry = false,
      keyboardType = 'default',
      icon,
      ...rest
    },
    ref
  ) => {
    return (
      <View style={styles.container}>
        <TextInput
          ref={ref}
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={themes.colors.placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
          autoCorrect={keyboardType === 'email-address' ? false : true}
          {...rest}
        />
        {icon && (
          <MaterialIcons
            name={icon}
            size={24}
            color={themes.colors.placeholder}
            style={styles.icon}
          />
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';
