// Topo das telas da agenda (Figma · Agenda): data, título e os botões à direita.
// No celular: setas (semana e mês), compartilhar e notificações. No computador ficam só as setas;
// o sino vai para o menu lateral e o compartilhar para o painel do calendário.
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { IconButton } from "@/presentation/components/ui/IconButton";
import setaEsquerda from "@/presentation/assets/icons/seta-esquerda-16.svg";
import setaDireita from "@/presentation/assets/icons/seta-direita-16.svg";
import compartilharIcon from "@/presentation/assets/icons/compartilhar-20.svg";
import sinoIcon from "@/presentation/assets/icons/sino-20.svg";
import { CompartilharSheet } from "./CompartilharSheet";

// Exemplo até existir back-end.
export const NAO_LIDAS = 3;

// O sino balança e o número pula só na primeira vez que aparece (não a cada troca de tela).
let sinoJaApareceu = false;

/** Sino com o número de notificações não lidas. */
export function BotaoNotificacoes({ className, onClick }) {
  const [primeiraVez] = useState(() => !sinoJaApareceu);
  useEffect(() => {
    sinoJaApareceu = true;
  }, []);
  const props = {
    "aria-label": `Notificações, ${NAO_LIDAS} não lidas`,
    className: `agenda-topo-botao agenda-topo-sino ${className ?? ""}`,
    "data-tour": "avisos",
  };
  const conteudo = (
    <>
      <img
        src={sinoIcon}
        alt=""
        width={20}
        height={20}
        className={primeiraVez ? "mov-balanca" : undefined}
      />
      <span className={`agenda-topo-contador ${primeiraVez ? "mov-pop" : ""}`} aria-hidden="true">
        {NAO_LIDAS}
      </span>
    </>
  );
  return onClick ? (
    <button type="button" onClick={onClick} {...props}>
      {conteudo}
    </button>
  ) : (
    <Link to="/painel/notificacoes" {...props}>
      {conteudo}
    </Link>
  );
}

/**
 * subtitulo/titulo: textos do topo. setas: { anterior, proxima, rotulo: "semana" | "mês",
 * temAnterior, temProxima } — mostra as setas de navegação.
 */
export function AgendaTopo({ subtitulo, titulo, setas }) {
  const [compartilhando, setCompartilhando] = useState(false);

  return (
    <header className="agenda-topo">
      <div className="agenda-topo-textos">
        <p className="agenda-topo-data" aria-live="polite">
          {subtitulo}
        </p>
        <h1 className="agenda-topo-titulo">{titulo}</h1>
      </div>
      <div className="agenda-topo-botoes">
        {setas && (
          <>
            <IconButton
              icon={setaEsquerda}
              iconSize={16}
              label={`${setas.rotulo === "mês" ? "Mês anterior" : "Semana anterior"}`}
              onClick={setas.anterior}
              disabled={!setas.temAnterior}
              className="agenda-topo-botao"
            />
            <IconButton
              icon={setaDireita}
              iconSize={16}
              label={`${setas.rotulo === "mês" ? "Próximo mês" : "Próxima semana"}`}
              onClick={setas.proxima}
              disabled={!setas.temProxima}
              className="agenda-topo-botao"
            />
          </>
        )}
        <IconButton
          icon={compartilharIcon}
          label="Compartilhar agenda"
          onClick={() => setCompartilhando(true)}
          className="agenda-topo-botao agenda-topo-so-celular"
        />
        <BotaoNotificacoes className="agenda-topo-so-celular" />
      </div>
      <CompartilharSheet open={compartilhando} onClose={() => setCompartilhando(false)} />
    </header>
  );
}
