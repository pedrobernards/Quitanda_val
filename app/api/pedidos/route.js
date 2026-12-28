import { supabaseAdmin } from '@/lib/supabaseAdmin';

const responder = (dados, status = 200) => Response.json(dados, { status });

export async function POST(request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) return responder({ erro: 'Entre na sua conta para finalizar.' }, 401);
  const { data: { user } } = await supabaseAdmin.auth.getUser(token);
  if (!user) return responder({ erro: 'Entre na sua conta para finalizar.' }, 401);

  const e = user.user_metadata;
  if (!e.cep || !e.rua || !e.numero || !e.cidade) {
    return responder({ erro: 'Preencha CEP, rua, número e cidade em Minha conta.' }, 400);
  }

  const { itens } = await request.json().catch(() => ({}));
  if (!Array.isArray(itens) || !itens.length) return responder({ erro: 'A cesta está vazia.' }, 400);
  if (itens.some((i) => !Number.isInteger(i?.qtd) || i.qtd < 1)) {
    return responder({ erro: 'Quantidade inválida.' }, 400);
  }

  const endereco = [e.rua, e.numero, e.complemento, e.bairro, e.cidade, e.cep].filter(Boolean).join(', ');
  const { data, error } = await supabaseAdmin.rpc('criar_pedido', {
    p_user_id: user.id, p_itens: itens, p_endereco: endereco,
  });
  if (error) {
    console.error(error);
    // P0001 = mensagens que a própria função do banco gera
    return error.code === 'P0001'
      ? responder({ erro: error.message }, 400)
      : responder({ erro: 'Não foi possível registrar o pedido.' }, 500);
  }
  return responder({ id: data });
}