// Se as imagens não forem .png, troque aqui (ex.: 'jpg' ou 'webp')
const EXT = 'PNG';

// NOMES, MARCAS, PREÇOS E ESTOQUE SÃO EXEMPLOS: troque pelos da loja
const item = (n, nome, preco, marca) => ({
  slug: `panettone-${n}`, nome, preco, marca,
  categoria: 'Panettones', cor: '#e9d8b4', unidade: 'un', estoque: 20, favorito: false,
  foto: `/img/panettones/icone%20${n}.${EXT}`,
  descricao: `${nome} selecionado pela Quitanda da Val.`,
});

export const panettones = [
  item(1, 'Panettone de Frutas', 34.9, 'Bauducco'),
  item(2, 'Chocottone', 36.9, 'Bauducco'),
  item(3, 'Panettone Trufado', 69.9, 'Cacau Show'),
  item(4, 'Panettone de Doce de Leite', 49.9, 'Havanna'),
  item(5, 'Panettone Salgado', 59.9, 'Artesanal'),
  item(6, 'Mini Panettone', 8.9, 'Outras'),
  item(7, 'Panettone modelo 7', 39.9, 'Outras'),
  item(8, 'Panettone modelo 8', 39.9, 'Outras'),
  item(9, 'Panettone modelo 9', 39.9, 'Outras'),
  item(10, 'Panettone modelo 10', 39.9, 'Outras'),
  item(11, 'Panettone modelo 11', 39.9, 'Outras'),
  item(12, 'Panettone modelo 12', 39.9, 'Outras'),
  item(13, 'Panettone modelo 13', 39.9, 'Outras'),
  item(14, 'Panettone modelo 14', 39.9, 'Outras'),
];
