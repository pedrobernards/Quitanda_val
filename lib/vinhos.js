// Se as imagens não forem .png, troque aqui (ex.: 'jpg' ou 'webp')
const EXT = 'PNG';
const PASTA = encodeURIComponent('vinhos e espumantes');

// NOMES, TIPOS, PREÇOS E ESTOQUE SÃO PROVISÓRIOS: confira com os rótulos
// O 4º campo alimenta o filtro "Tipo"
const item = (n, nome, preco, tipo) => ({
  slug: `vinho-${n}`, nome, preco, marca: tipo,
  categoria: 'Vinhos e Espumantes', cor: '#e9d8b4', unidade: 'un', estoque: 20, favorito: false,
  foto: `/img/${PASTA}/icone%20${n}.${EXT}`,
  descricao: `${nome}. Venda proibida para menores de 18 anos.`,
});

export const vinhos = [
  item(1, 'Vinho Tinto (rótulo 1)', 49.9, 'Tinto'),
  item(2, 'Espumante Salton Zero Álcool', 49.9, 'Espumantes'),
  item(3, 'Espumante Rosé Garrafa Azul', 49.9, 'Espumantes'),
  item(4, 'Espumante Salton', 49.9, 'Espumantes'),
  item(5, 'Espumante (rótulo 5)', 49.9, 'Espumantes'),
  item(6, 'Vinho Tinto Benjamin', 49.9, 'Tinto'),
  item(7, 'Vinho Branco Benjamin', 49.9, 'Branco'),
  item(8, 'Vinho Tinto (rótulo 8)', 49.9, 'Tinto'),
  item(9, 'Vinho Tinto Santa Rita 120', 49.9, 'Tinto'),
  item(10, 'Vinho Branco (rótulo 10)', 49.9, 'Branco'),
  item(11, 'Espumante Rosé (rótulo 11)', 49.9, 'Espumantes'),
  item(12, 'Vinho Branco Casal Mendes', 49.9, 'Branco'),
  item(13, 'Espumante Salton', 49.9, 'Espumantes'),
  item(14, 'Vinho Tinto (rótulo 14)', 49.9, 'Tinto'),
  item(15, 'Vinho Tinto (rótulo 15)', 49.9, 'Tinto'),
  item(16, 'Vinho Tinto (rótulo 16)', 49.9, 'Tinto'),
  item(17, 'Vinho Tinto (rótulo 17)', 49.9, 'Tinto'),
  item(18, 'Vinho Tinto (rótulo 18)', 49.9, 'Tinto'),
  item(20, 'Vinho Tinto Alamos', 49.9, 'Tinto'),
  item(21, 'Vinho Branco Casal Garcia', 49.9, 'Branco'),
  item(22, 'Espumante Rosé Freixenet', 49.9, 'Espumantes'),
  item(23, 'Vinho Tinto (rótulo 23)', 49.9, 'Tinto'),
  item(24, 'Vinho Tinto (rótulo 24)', 49.9, 'Tinto'),
  item(25, 'Vinho Tinto (rótulo 25)', 49.9, 'Tinto'),
  item(26, 'Vinho Tinto Santa Rita 120', 49.9, 'Tinto'),
  item(27, 'Vinho Branco Benjamin', 49.9, 'Branco'),
  item(28, 'Vinho Tinto Santa Rita 120', 49.9, 'Tinto'),
  item(29, 'Vinho Rosé (rótulo 29)', 49.9, 'Rosé'),
  item(30, 'Vinho Tinto (rótulo 30)', 49.9, 'Tinto'),
  item(31, 'Espumante Rosé (rótulo 31)', 49.9, 'Espumantes'),
  item(32, 'Vinho Tinto (rótulo 32)', 49.9, 'Tinto'),
  item(33, 'Vinho Tinto (rótulo 33)', 49.9, 'Tinto'),
  item(34, 'Vinho Branco (rótulo 34)', 49.9, 'Branco'),
  item(35, 'Vinho Tinto (rótulo 35)', 49.9, 'Tinto'),
  item(36, 'Vinho Branco (rótulo 36)', 49.9, 'Branco'),
  item(37, 'Vinho Tinto (rótulo 37)', 49.9, 'Tinto'),
  item(38, 'Vinho Tinto (rótulo 38)', 49.9, 'Tinto'),
  item(39, 'Vinho Branco Felino', 49.9, 'Branco'),
  item(40, 'Vinho Tinto (rótulo 40)', 49.9, 'Tinto'),
  item(41, 'Vinho Tinto (rótulo 41)', 49.9, 'Tinto'),
  item(42, 'Vinho Tinto (rótulo 42)', 49.9, 'Tinto'),
];
