# imepac-pedro-sa

Aplicativo mobile desenvolvido com **React Native** e **Expo** (versão mais recente compatível), baseado no curso do Prof. Crispim Luiz Martins.

## Funcionalidades

- **Tela de Login**: Campos de email e senha com ícones MaterialIcons, botão de login e temas personalizados
- **Tela de Cadastro**: Campos de nome, email e senha com ícones e validação
- **Navegação**: Stack navigation entre Login e Cadastro usando React Navigation

## Estrutura do Projeto

```
imepac-pedro-sa/
├── App.tsx                 # Navegador principal
├── src/
│   ├── @types/
│   │   └── png.ts          # Tipagem para imagens PNG
│   ├── assets/             # Imagens e ícones
│   ├── global/
│   │   └── themes.tsx      # Temas e cores do app
│   └── pages/
│       ├── login/
│       │   ├── index.tsx   # Tela de Login
│       │   └── styles.ts   # Estilos da tela de Login
│       └── cadastro/
│           ├── index.tsx   # Tela de Cadastro
│           └── styles.ts  # Estilos da tela de Cadastro
```

## Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- Expo Go no celular (para teste em dispositivo físico)

## Instalação

1. **Clone ou acesse o projeto**:
   ```bash
   cd imepac-pedro-sa
   ```

2. **Instale as dependências** (se ainda não instalou):
   ```bash
   npm install
   ```

3. **Dependências já incluídas**:
   - expo
   - react-native
   - @react-navigation/native
   - @react-navigation/native-stack
   - react-native-screens
   - react-native-safe-area-context
   - @expo/vector-icons (incluído no Expo)

## Executando o App

```bash
npx expo start
```

- **Expo Go**: Escaneie o QR Code com o app Expo Go (celular e computador na mesma rede)
- **Android**: Pressione `a` no terminal para abrir no emulador
- **iOS**: Pressione `i` no terminal (apenas em Mac)

## Tecnologias

- React Native com Expo
- TypeScript
- React Navigation (Native Stack)
- MaterialIcons (@expo/vector-icons)

## Referências

- [Documentação Expo](https://docs.expo.dev)
- [React Navigation](https://reactnavigation.org)
