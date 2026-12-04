import { useState } from "react";
import maisIcon from "@/presentation/assets/icons/mais-16-escuro.svg";
import menosIcon from "@/presentation/assets/icons/menos-16-claro.svg";

const EMAIL = "contato@marqueiflow.com.br";

const PERGUNTAS = [
  {
    pergunta: "O cliente precisa baixar app ou criar conta?",
    resposta: "Não. Ele abre o seu link, escolhe o horário e informa nome e WhatsApp.",
  },
  {
    pergunta: "É grátis mesmo?",
    resposta: "É. Sem mensalidade e sem cartão. O sinal do Pix cai direto na sua conta.",
  },
  {
    pergunta: "Como funciona o sinal?",
    resposta:
      "Você escolhe quanto cobrar. O cliente paga por Pix direto para você e o horário fica garantido.",
  },
  {
    pergunta: "Onde eu divulgo meu link?",
    resposta:
      "Na bio do Instagram, no status do WhatsApp, direto na conversa ou com o QR impresso no balcão.",
  },
  {
    pergunta: "O cliente consegue remarcar ou cancelar sozinho?",
    resposta: "Consegue, pelo próprio link, dentro do prazo que você definir.",
  },
  {
    pergunta: "Posso pausar a agenda nas férias?",
    resposta: "Pode. Você bloqueia dias ou períodos e eles somem do seu link.",
  },
];

/**
 * Perguntas frequentes em sanfona (Figma · Landing v2): uma aberta por vez, a primeira já aberta.
 * No computador, o título fica à esquerda e a lista à direita.
 */
export function LandingPerguntas() {
  const [aberta, setAberta] = useState(0);

  return (
    <section id="perguntas" aria-labelledby="perguntas-titulo" className="landing-perguntas">
      <div data-revelar className="landing-perguntas-cabecalho">
        <h2 id="perguntas-titulo" className="landing-secao-titulo">
          Perguntas frequentes
        </h2>
        <p className="landing-perguntas-contato">
          Ficou alguma dúvida? Fale com a gente em{" "}
          <a href={`mailto:${EMAIL}`} className="landing-perguntas-email">
            {EMAIL}
          </a>
          .
        </p>
      </div>
      <ul className="landing-perguntas-lista">
        {PERGUNTAS.map((p, i) => {
          const estaAberta = aberta === i;
          const idResposta = `pergunta-${i}-resposta`;
          return (
            <li key={p.pergunta} className="landing-pergunta">
              <h3>
                <button
                  type="button"
                  aria-expanded={estaAberta}
                  aria-controls={idResposta}
                  onClick={() => setAberta(estaAberta ? null : i)}
                  className="landing-pergunta-botao"
                >
                  <span className="landing-pergunta-titulo">{p.pergunta}</span>
                  <span className="landing-pergunta-sinal" data-aberta={estaAberta || undefined}>
                    <img src={estaAberta ? menosIcon : maisIcon} alt="" width={16} height={16} />
                  </span>
                </button>
              </h3>
              <p id={idResposta} hidden={!estaAberta} className="landing-pergunta-resposta">
                {p.resposta}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
