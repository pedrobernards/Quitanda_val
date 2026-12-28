// Se as imagens não forem .png, troque aqui (ex.: 'jpg' ou 'webp')
const EXT = 'PNG';

// PREÇOS E ESTOQUE SÃO EXEMPLOS: troque pelos da loja
const item = (n, nome, preco, marca) => ({
  slug: `bacalhau-${n}`, nome, preco, marca,
  categoria: 'Bacalhau', cor: '#e9d8b4', unidade: 'un', estoque: 20, favorito: false,
  foto: `/img/bacalhau/icone%20${n}.${EXT}`,
  descricao: `${nome} selecionado pela Quitanda da Val.`,
});

export const bacalhau = [
  item(1, 'Bacalhau Desfiado Dessalgado', 69.99, 'Riberalves'),
  item(2, 'Lombo de Bacalhau Congelado', 189.99, 'Riberalves'),
  item(3, 'Lombo de Bacalhau Salgado', 153.0, 'Frescatto'),
  item(4, 'Bolinho de Bacalhau', 36.99, 'Riberalves'),
  item(5, 'Torta de Bacalhau (6 pessoas)', 99.9, 'Pratos prontos'),
  item(6, 'Lombo de Bacalhau em Caixa', 169.9, 'Outras'),
  item(7, 'Lascas de Bacalhau', 89.9, 'Frescatto'),
  item(8, 'Bacalhau com Natas (3 pessoas)', 79.9, 'Pratos prontos'),
];
