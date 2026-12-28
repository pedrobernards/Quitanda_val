import fs from 'node:fs';
import path from 'node:path';

// Se a sua foto original existir em public/img/Produtos, ela substitui a ilustração.
export function comFoto(p) {
  if (p.foto) return p; // já tem foto definida (ex.: bacalhau)
  const ok = fs.existsSync(path.join(process.cwd(), 'public/img/Produtos', p.arquivo));
  return { ...p, foto: ok ? `/img/Produtos/${encodeURIComponent(p.arquivo)}` : null };
}
