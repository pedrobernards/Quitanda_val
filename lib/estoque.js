import { supabaseAdmin } from './supabaseAdmin';

export async function comEstoque(lista) {
  const { data, error } = await supabaseAdmin.from('produtos').select('slug, preco, estoque');
  if (error) {
    console.error(error);
    return lista; // se o banco falhar, mostra os dados do arquivo
  }
  const banco = new Map(data.map((p) => [p.slug, p]));
  return lista.map((p) => ({ ...p, ...banco.get(p.slug) }));
}