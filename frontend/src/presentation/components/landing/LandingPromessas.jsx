const PROMESSAS = [
  { destaque: "24h", texto: "sua agenda aberta, até de madrugada" },
  { destaque: "Sem app", texto: "o cliente só abre o link e marca" },
  { destaque: "Pix", texto: "o sinal cai direto na sua conta" },
  { destaque: "WhatsApp", texto: "lembrete pronto, é só tocar em enviar" },
];

/**
 * Faixa de promessas logo abaixo da chamada (Figma · Landing v2). No celular, 2 por linha; no
 * computador, as 4 lado a lado. Só o que o app faz: sem números inventados.
 */
export function LandingPromessas() {
  return (
    <section aria-label="O que você ganha" className="landing-promessas">
      <ul className="landing-promessas-lista">
        {PROMESSAS.map((p, i) => (
          <li key={p.destaque} data-revelar style={{ "--i": i }} className="landing-promessa">
            <p className="landing-promessa-destaque">{p.destaque}</p>
            <p className="landing-promessa-texto">{p.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
