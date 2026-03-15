/**
 * Tipagem para importação de arquivos PNG
 * Necessário para TypeScript reconhecer imports de imagens
 */
declare module '*.png' {
  const value: number;
  export default value;
}
