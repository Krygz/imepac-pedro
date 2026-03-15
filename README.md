# imepac-pedro-sa

Aplicativo mobile desenvolvido com **React Native** e **Expo** (SDK 51+), baseado no curso do Prof. Crispim Luiz Martins (PDFs 05 e 06).

## Funcionalidades

- **Login**: Componente `Input` reutilizável (forwardRef), getLogin com navegação para Home
- **Cadastro**: Formulário com Input e temas
- **Home**: Tela principal após login (Drawer)
- **Perfil**: Formulário completo com useRef para focus no primeiro campo
- **Lista de Produtos**: FlatList + useEffect + fetch em API pública (jsonplaceholder)
- **Contato**: Formulário simples
- **Configurações**: Tela de ajustes
- **Navegação**: Stack (Login, Cadastro) + Drawer (Home, Perfil, Produtos, Contato, Configurações)

## Estrutura do Projeto

```
imepac-pedro-sa/
├── App.tsx                      # Root com GestureHandlerRootView e NavigationContainer
├── src/
│   ├── @types/
│   │   └── png.ts
│   ├── components/
│   │   └── input/
│   │       ├── index.tsx        # Input reutilizável (forwardRef)
│   │       └── styles.ts
│   ├── global/
│   │   └── themes.tsx
│   ├── routes/
│   │   └── AppNavigation.tsx     # Drawer + Stack, RootStackParamList
│   └── pages/
│       ├── login/
│       ├── cadastro/
│       ├── home/
│       ├── perfil/
│       ├── lista-produtos/
│       ├── contato/
│       └── configuracoes/
```

## Hooks utilizados (PDF 06)

- **useState**: Login, Cadastro, Perfil, Contato, ListaProdutos
- **useEffect**: ListaProdutos (fetch API), Perfil (focus no primeiro campo)
- **useRef**: Perfil (focus automático no campo Nome)

## Instalação e execução

Comando completo para instalar dependências e iniciar o app:

```bash
cd imepac-pedro-sa
npm install
npx expo start
```

Dependências já incluídas: `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/drawer`, `react-native-screens`, `react-native-safe-area-context`, `react-native-gesture-handler`, `react-native-reanimated`, `expo`, `@expo/vector-icons`.

- **Expo Go**: Escaneie o QR Code (celular e computador na mesma rede)
- **Android**: Pressione `a` no terminal
- **iOS**: Pressione `i` no terminal (Mac)

## Tecnologias

- React Native com Expo (SDK 55)
- TypeScript
- React Navigation (Stack + Drawer)
- MaterialIcons (@expo/vector-icons)
- API: https://jsonplaceholder.typicode.com/posts
