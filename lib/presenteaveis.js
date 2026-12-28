// Se as imagens não forem .png, troque aqui (ex.: 'jpg' ou 'webp')
const EXT = 'PNG';
const PASTA = encodeURIComponent('presenteáveis');

// NOMES, PREÇOS E ESTOQUE SÃO PROVISÓRIOS: confira com os da loja
const tipo = (nome) =>
  /Vinho|Espumante|Cerveja/.test(nome) ? 'Bebidas' :
  /Panettone/.test(nome) ? 'Panettones' :
  /Chocolate|Bis|Bombons|Nutella|Kinder|Biscoito|Wafer|Creme de/.test(nome) ? 'Doces' : 'Outros';

// O 3º campo alimenta o filtro da página (aqui, por tipo de produto)
const item = (n, nome, preco) => ({
  slug: `presente-${n}`, nome, preco, marca: tipo(nome),
  categoria: 'Presenteáveis', cor: '#e9d8b4', unidade: 'un', estoque: 20, favorito: false,
  foto: `/img/${PASTA}/icone%20${n}.${EXT}`,
  descricao: `${nome} selecionado pela Quitanda da Val.`,
});

export const presenteaveis = [
  item(1, 'Espumante', 29.9),
  item(2, 'Cerveja Especial', 29.9),
  item(3, 'Nutella', 29.9),
  item(4, 'Orquídea', 29.9),
  item(5, 'Chocolates Lindt', 29.9),
  item(6, 'Vinho Tinto', 29.9),
  item(7, 'Panettone de Chocolate', 29.9),
  item(8, 'Panettone de Frutas', 29.9),
  item(9, 'Espumante Zero Álcool', 29.9),
  item(10, 'Espumante Salton Escuro', 29.9),
  item(11, 'Espumante Rosé Garrafa Azul', 29.9),
  item(12, 'Vinho Tinto Benjamin', 29.9),
  item(13, 'Vinho Branco Benjamin', 29.9),
  item(14, 'Vinho Tinto Reservado', 29.9),
  item(15, 'Panettone Zero Açúcar', 29.9),
  item(16, 'Espumante Chandon', 29.9),
  item(17, 'Vinho Branco Casal Mendes', 29.9),
  item(18, 'Espumante Salton Branco', 29.9),
  item(19, 'Espumante Garrafa Preta', 29.9),
  item(20, 'Espumante Rosé', 29.9),
  item(21, 'Vinho Branco Periquita', 29.9),
  item(22, 'Espumante Salton', 29.9),
  item(23, 'Vinho Tinto Português', 29.9),
  item(24, 'Espumante Rosé Freixenet', 29.9),
  item(25, 'Espumante Rosé Brut', 29.9),
  item(26, 'Vinho Tinto Seleção', 29.9),
  item(27, 'Pringles Original', 29.9),
  item(28, 'Biscoito Bauducco com Gotas', 29.9),
  item(29, 'Castanha no Pote', 29.9),
  item(30, 'Chocolate Lacta ao Leite', 29.9),
  item(31, 'Bis ao Leite', 29.9),
  item(32, 'Pringles Creme e Cebola', 29.9),
  item(33, 'Castanha de Caju Dunorte', 29.9),
  item(34, 'Biscoito Bauducco Coberto', 29.9),
  item(35, 'Chocolate Lacta Diamante Negro', 29.9),
  item(36, "Batata Lay's em Tubo", 29.9),
  item(37, 'Chips Zaytas', 29.9),
  item(38, 'Chocolate Lindt 70% Cacau', 29.9),
  item(39, 'Vinho Branco', 29.9),
  item(40, 'Wafer Zero Açúcar', 29.9),
  item(41, 'Caixa de Bombons Lacta', 29.9),
  item(42, 'Bis Black', 29.9),
  item(43, 'Chocolate Lacta Laka', 29.9),
  item(44, 'Creme de Pistache', 29.9),
  item(45, 'Kinder Bueno', 29.9),
  item(46, 'Chocolate Milka Oreo', 29.9),
];
