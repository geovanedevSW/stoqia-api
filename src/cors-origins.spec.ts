import { parseCorsOrigins } from './cors-origins';

describe('parseCorsOrigins', () => {
  const defaults = ['http://localhost:3001', 'http://127.0.0.1:3001'];

  it.each([undefined, '', ' ', ','])(
    'usa as origens locais quando o valor é %p',
    (value) => {
      expect(parseCorsOrigins(value)).toEqual(defaults);
    },
  );

  it('separa a lista e remove espaços, itens vazios e barra final', () => {
    expect(parseCorsOrigins('https://app.x.com/, https://b.com,')).toEqual([
      'https://app.x.com',
      'https://b.com',
    ]);
  });

  it('devolve o curinga como string', () => {
    expect(parseCorsOrigins('*')).toBe('*');
  });
});
