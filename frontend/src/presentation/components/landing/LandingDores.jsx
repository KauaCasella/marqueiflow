import fecharIcon from "@/presentation/assets/icons/fechar-18-claro.svg";
import setaIcon from "@/presentation/assets/icons/seta-baixo-18-laranja.svg";
import { LandingSecao } from "./LandingSecao";

const DORES = [
  {
    titulo: "Cliente esquece o horário e não aparece",
    texto: "O horário fica vazio e o dia rende menos.",
  },
  { titulo: "Desmarca em cima da hora", texto: "Não dá tempo de chamar outra pessoa." },
  {
    titulo: "Mensagem no meio do atendimento",
    texto: "Você para o que está fazendo para responder “tem horário?”.",
  },
  {
    titulo: "Sinal que não chega",
    texto: "Fica cobrando no WhatsApp e anotando quem já pagou.",
  },
];

/** "Você reconhece isso?": as dores do dia a dia. No computador, 2 por linha. */
export function LandingDores() {
  return (
    <LandingSecao
      id="dores"
      titulo="Você reconhece isso?"
      subtitulo="Quem atende com hora marcada conhece bem."
      centralizado
      className="landing-dores"
    >
      <ul className="landing-dores-lista">
        {DORES.map((d, i) => (
          <li key={d.titulo} data-revelar style={{ "--i": i }} className="landing-dor">
            <span className="landing-dor-icone">
              <img src={fecharIcon} alt="" width={18} height={18} />
            </span>
            <div className="landing-dor-texto">
              <h3 className="landing-dor-titulo">{d.titulo}</h3>
              <p className="landing-dor-descricao">{d.texto}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="landing-dores-ponte">
        Dá para resolver tudo isso no automático.
        <img src={setaIcon} alt="" width={18} height={18} />
      </p>
    </LandingSecao>
  );
}
