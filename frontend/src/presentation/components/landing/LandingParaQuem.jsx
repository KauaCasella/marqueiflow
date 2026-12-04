import barbeiro from "@/presentation/assets/images/landing/barbeiro.jpg";
import cabeleireira from "@/presentation/assets/images/landing/cabeleireira.jpg";
import esteticista from "@/presentation/assets/images/landing/esteticista.jpg";
import lashDesigner from "@/presentation/assets/images/landing/lash-designer.jpg";
import manicure from "@/presentation/assets/images/landing/manicure.jpg";
import personalTrainer from "@/presentation/assets/images/landing/personal-trainer.jpg";
import tatuadora from "@/presentation/assets/images/landing/tatuadora.jpg";

const PROFISSOES = [
  { nome: "Barbeiros", foto: barbeiro },
  { nome: "Cabeleireiras", foto: cabeleireira },
  { nome: "Manicures", foto: manicure },
  { nome: "Lash designers", foto: lashDesigner },
  { nome: "Esteticistas", foto: esteticista },
  { nome: "Personal trainers", foto: personalTrainer },
  { nome: "Tatuadores", foto: tatuadora },
];

function CartaoProfissao({ nome, foto, copia }) {
  return (
    <li aria-hidden={copia || undefined} className="landing-profissao">
      <img
        src={foto}
        alt=""
        width={232}
        height={320}
        loading="lazy"
        className="landing-profissao-foto"
      />
      <span className="landing-profissao-nome">{nome}</span>
    </li>
  );
}

/**
 * Para quem: cartões com foto de cada profissão passando sozinhos (Figma · Landing v2).
 * A lista aparece duas vezes para a volta ser contínua; a segunda fica escondida dos leitores de
 * tela. Para ao passar o mouse e, com "reduzir movimento", vira uma faixa que se arrasta.
 */
export function LandingParaQuem() {
  return (
    <section id="para-quem" aria-labelledby="para-quem-titulo" className="landing-para-quem">
      <div data-revelar className="landing-para-quem-cabecalho">
        <h2 id="para-quem-titulo" className="landing-secao-titulo">
          Para quem atende com hora marcada
        </h2>
        <p className="landing-secao-subtitulo">
          Seu link funciona para qualquer serviço com horário.
        </p>
      </div>
      <div className="landing-carrossel">
        <ul className="landing-carrossel-trilho">
          {PROFISSOES.map((p) => (
            <CartaoProfissao key={p.nome} {...p} />
          ))}
          {PROFISSOES.map((p) => (
            <CartaoProfissao key={`${p.nome}-copia`} {...p} copia />
          ))}
        </ul>
      </div>
    </section>
  );
}
