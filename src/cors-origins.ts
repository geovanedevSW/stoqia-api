const DEFAULT_ORIGINS = ['http://localhost:3001', 'http://127.0.0.1:3001'];

// Converte a variável CORS_ORIGIN (lista separada por vírgula) no formato aceito pelo enableCors.
// - Remove a barra final, porque o navegador envia a origem sem ela e a comparação é exata.
// - Devolve '*' como string, porque dentro de um array ele não funciona como curinga.
export function parseCorsOrigins(value?: string): string | string[] {
  const origins = (value ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (origins.includes('*')) return '*';
  return origins.length > 0 ? origins : DEFAULT_ORIGINS;
}
