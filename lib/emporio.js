// Se as imagens não forem .png, troque aqui (ex.: 'jpg' ou 'webp')
const EXT = 'png';

// NOMES, PREÇOS E ESTOQUE SÃO PROVISÓRIOS: confira com os da loja
const item = (n, nome, preco, marca) => ({
  slug: `emporio-${n}`, nome, preco, marca,
  categoria: 'Empório', cor: '#e9d8b4', unidade: 'un', estoque: 20, favorito: false,
  foto: `/img/emporio/icone%20${n}.${EXT}`,
  descricao: `${nome} selecionado pela Quitanda da Val.`,
});

export const emporio = [
  item(1, 'Azeitona Verde Fatiada', 19.9, 'Outras'),
  item(2, 'Azeitona Preta Fatiada', 19.9, 'Outras'),
  item(3, 'Azeitona Verde sem Caroço', 19.9, 'Outras'),
  item(4, 'Uva-passa Preta', 19.9, 'Outras'),
  item(5, 'Farinha de Trigo Dona Benta', 19.9, 'Dona Benta'),
  item(6, 'Amendoim Torrado', 19.9, 'Outras'),
  item(7, 'Nozes', 19.9, 'Outras'),
  item(8, 'Uva-passa Dourada', 19.9, 'Outras'),
  item(9, 'Castanha-do-pará', 19.9, 'Outras'),
  item(10, 'Damasco', 19.9, 'Outras'),
  item(11, 'Ameixa Seca', 19.9, 'Outras'),
  item(12, 'Coco em Lascas', 19.9, 'Outras'),
  item(13, 'Castanha no Pote', 19.9, 'Outras'),
  item(14, 'Amendoim sem Pele', 19.9, 'Outras'),
  item(15, 'Mix de Petiscos no Pote', 19.9, 'Outras'),
  item(16, 'Ovos de Codorna em Conserva', 19.9, 'Outras'),
  item(17, 'Pistache', 19.9, 'Outras'),
  item(18, 'Farinha de Linhaça Dourada', 19.9, 'Outras'),
  item(19, 'Nozes sem Casca', 19.9, 'Outras'),
  item(20, 'Farinha de Trigo Regina', 19.9, 'Regina'),
  item(21, 'Farofa Pronta', 19.9, 'Outras'),
  item(22, 'Farofa Tradicional Yoki', 19.9, 'Yoki'),
  item(23, 'Tâmara', 19.9, 'Outras'),
  item(24, 'Quinoa Real em Grãos', 19.9, 'Outras'),
  item(25, 'Amendoim Crocante', 19.9, 'Outras'),
  item(26, 'Mix Salgado', 19.9, 'Outras'),
  item(27, 'Castanha-do-pará no Pote', 19.9, 'Outras'),
  item(28, 'Amendoim Verde no Pote', 19.9, 'Outras'),
  item(29, 'Avelã', 19.9, 'Outras'),
  item(30, 'Amendoim Colorido no Pote', 19.9, 'Outras'),
  item(31, 'Castanha-do-pará Quebrada', 19.9, 'Outras'),
  item(32, 'Pistache em Pacote', 19.9, 'Outras'),
];
