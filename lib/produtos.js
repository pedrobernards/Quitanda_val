import { bacalhau } from './bacalhau';
import { panettones } from './panettones';
import { emporio } from './emporio';
import { presenteaveis } from './presenteaveis';
import { vinhos } from './vinhos';

// Fonte única dos produtos. Depois dá para trocar por um banco de dados ou API.
const p = (slug, nome, preco, categoria, cor, arquivo, extra = {}) => ({
  slug, nome, preco, categoria, cor, arquivo,
  unidade: 'kg', estoque: 320.5, favorito: false,
  descricao: `${nome} da melhor qualidade possível, direto da Quitanda da Val para sua mesa.`,
  ...extra,
});

export const produtos = [
  p('banana', 'Banana Prata', 4.5, 'Frutas', '#ffd23f', 'Banana.png', { descricao: 'Banana prata da melhor qualidade possível, direto do produtor rural para sua mesa.' }),
  p('abacaxi', 'Abacaxi', 4.5, 'Frutas', '#ffb000', 'Abacaxi.png', { favorito: true }),
  p('mamao', 'Mamão', 4.5, 'Frutas', '#ff8a3d', 'mamão.png', { favorito: true, estoque: 0 }),
  p('maca', 'Maçã', 4.5, 'Frutas', '#ff5a4f', 'maça.png', { favorito: true }),
  p('goiaba', 'Goiaba', 4.5, 'Frutas', '#ff7d9c', 'Goiaba.png'),
  p('laranja', 'Laranja', 4.5, 'Frutas', '#ff9f1c', 'Laranja.png', { favorito: true }),
  p('ovos', 'Bandeja de Ovos', 12, 'Ovos', '#e9b872', 'Bandeja de Ovos.webp', { favorito: true, unidade: 'bandeja', estoque: 120, descricao: 'Bandejas com 12 ovos direto da Quitanda da Val para sua mesa.' }),
  p('abacate', 'Abacate', 6.5, 'Frutas', '#8ac926', 'Abacate2.png', { favorito: true }),
  p('abobora', 'Abóbora', 3.94, 'Legumes', '#f3722c', 'Abobora.png', { favorito: true }),
  p('abobrinha', 'Abóbora Italiana', 3.5, 'Legumes', '#52b788', 'Abóbora Italiana.jpg'),
  p('alface', 'Alface', 4.5, 'Verduras', '#80d35b', 'Alface.png'),
  p('alho', 'Alho', 4.5, 'Temperos', '#c9a9e9', 'Alho.png', { favorito: true }),
  ...bacalhau,
  ...panettones,
  ...emporio,
  ...presenteaveis,
  ...vinhos,
];

export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const textoEstoque = (p) =>
  p.estoque === 0 ? 'Esgotado' : `${p.estoque.toLocaleString('pt-BR')} ${p.unidade === 'kg' ? 'kg' : 'unidades'} em estoque`;
