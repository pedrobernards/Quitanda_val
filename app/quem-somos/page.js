import Link from "next/link";

export const metadata = {
  title: "Quem Somos | Quitanda da Val",
  description: "Conheça a Quitanda da Val: frutas, verduras e legumes frescos, da roça pra sua mesa.",
};

const css = `
.qs { color: #15291f; line-height: 1.65; }
.qs-wrap { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.qs-hero { background: #0f3d2e; color: #fff; padding: 64px 0; border-bottom: 4px solid #e8432f; }
.qs-hero h1 { font-size: clamp(2.2rem, 5vw, 3.5rem); line-height: 1.1; margin: 0 0 16px; font-weight: 800; }
.qs-hero p { font-size: 1.2rem; max-width: 56ch; margin: 0; }
.qs h2 { font-size: 1.6rem; margin: 0 0 12px; line-height: 1.25; }
.qs-story { padding-top: 56px; padding-bottom: 56px; }
.qs-story p { max-width: 68ch; margin: 0 0 16px; }
.qs-values { background: #fff8f0; padding: 56px 0; }
.qs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 32px; }
.qs-grid div { border-top: 3px solid #0f3d2e; padding-top: 16px; }
.qs-grid h3 { margin: 0 0 8px; font-size: 1.15rem; }
.qs-grid p { margin: 0; color: #54463c; }
.qs-cta { padding-top: 56px; padding-bottom: 64px; }
.qs-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
.qs-btn { display: inline-block; padding: 12px 28px; border-radius: 999px; font-weight: 700; background: #0f3d2e; color: #fff; text-decoration: none; }
.qs-btn.alt { background: #ffd23f; color: #0f3d2e; }
.qs-btn:focus-visible { outline: 3px solid #e8432f; outline-offset: 3px; }
`;

export default function QuemSomos() {
  return (
    <main className="qs">
      <style>{css}</style>

      <section className="qs-hero">
        <div className="qs-wrap">
          <h1>Da roça pra sua mesa</h1>
          <p>
            A Quitanda da Val leva até a sua casa frutas, verduras e legumes
            frescos, escolhidos com cuidado.
          </p>
        </div>
      </section>

      <section className="qs-wrap qs-story">
        <h2>Quem somos</h2>
        <p>
          Somos uma quitanda que acredita que comida boa começa na escolha.
          Por isso, cuidamos de cada item antes de ele chegar até você.
        </p>
        <p>
          Além dos produtos da horta, você encontra temperos, ovos e outros
          itens para completar a sua compra em um só lugar.
        </p>
      </section>

      <section className="qs-values">
        <div className="qs-wrap">
          <h2>Nosso compromisso</h2>
          <div className="qs-grid">
            <div>
              <h3>Frescor</h3>
              <p>Frutas, verduras e legumes frescos para o seu dia a dia.</p>
            </div>
            <div>
              <h3>Cuidado na escolha</h3>
              <p>Selecionamos os produtos com atenção à qualidade.</p>
            </div>
            <div>
              <h3>Praticidade</h3>
              <p>Você monta a cesta pelo site e recebe com comodidade em casa.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="qs-wrap qs-cta">
        <h2>Vamos montar a sua cesta?</h2>
        <div className="qs-actions">
          <Link className="qs-btn" href="/#produtos">Ver produtos</Link>
          <Link className="qs-btn alt" href="/#contato">Fale conosco</Link>
        </div>
      </section>
    </main>
  );
}
