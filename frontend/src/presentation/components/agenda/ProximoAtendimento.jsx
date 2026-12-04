import pontoIcon from "@/presentation/assets/icons/ponto-proximo.svg";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18.svg";

/** Cartão escuro com o próximo atendimento do dia e as ações rápidas. */
export function ProximoAtendimento({ quando, hora, cliente, detalhe, onLembrete, onDetalhes }) {
  return (
    <section className="proximo-atendimento">
      <div className="proximo-atendimento-bloco">
        <p className="proximo-atendimento-texto">
          <img src={pontoIcon} alt="" width={7} height={7} />
          Próximo · {quando}
        </p>
        <h2 className="proximo-atendimento-subtitulo">
          {hora}
          <span className="proximo-atendimento-rotulo">{cliente}</span>
        </h2>
        <p className="proximo-atendimento-texto-2">{detalhe}</p>
      </div>
      <div className="proximo-atendimento-bloco-2">
        <button type="button" onClick={onLembrete} className="proximo-atendimento-botao">
          <img src={whatsappIcon} alt="" width={18} height={18} />
          Lembrete
        </button>
        <button type="button" onClick={onDetalhes} className="proximo-atendimento-botao-2">
          Ver detalhes
        </button>
      </div>
    </section>
  );
}
