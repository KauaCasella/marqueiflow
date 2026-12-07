import { useState } from "react";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-16.svg";
import checkIcon from "@/presentation/assets/icons/check-14.svg";
import { DOMINIO_DO_SITE, urlDaPagina } from "@/domain/linkPublico";

// Exemplo até existir back-end.
const SLUG = "rafabarber";
const LINK = urlDaPagina(SLUG);

const mandar = (texto) =>
  window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, "_blank", "noopener");

const abrirWhatsApp = () => mandar(`Agende seu horário comigo pelo link: ${LINK}`);

// O WhatsApp abre com a mensagem pronta e deixa escolher para quem mandar.
const chamarAntigos = () =>
  mandar(`Oi! Agora dá para marcar horário comigo direto pelo link, sem precisar chamar: ${LINK}`);

const copiarLink = async () => {
  try {
    await navigator.clipboard.writeText(LINK);
  } catch {
    // Sem permissão de área de transferência: nada a fazer nesta fase.
  }
};

const PASSOS = [
  { id: "link", titulo: "Criar seu link", feito: true },
  { id: "bio", titulo: "Pôr o link na bio do Instagram", acao: "Copiar link", onClick: copiarLink },
  { id: "status", titulo: "Postar no status do WhatsApp", acao: "Abrir", onClick: abrirWhatsApp },
  {
    id: "antigos",
    titulo: "Mandar para 5 clientes antigos",
    acao: "Escolher",
    onClick: chamarAntigos,
  },
];

/**
 * Agenda sem nenhum horário (primeiro dia): convite para divulgar o link e primeiros passos.
 * Tocar na ação de um passo faz a ação e marca o passo como feito (só na tela).
 */
export function AgendaVazia() {
  const [marcados, setMarcados] = useState([]);
  const passos = PASSOS.map((p) => ({ ...p, feito: p.feito || marcados.includes(p.id) }));
  const feitos = passos.filter((p) => p.feito).length;

  // Celular: o convite em cima e os passos embaixo. Computador: passos à esquerda, convite à direita.
  return (
    <div className="agenda-vazia-colunas mov-aparece">
      <section className="agenda-vazia">
        <h2 className="agenda-vazia-subtitulo">Nenhum horário marcado ainda.</h2>
        <p className="agenda-vazia-texto">
          Seu link já está no ar. Os primeiros clientes chegam quando você divulga.
        </p>
        <div className="agenda-vazia-bloco" data-tour="link">
          <p className="agenda-vazia-texto-2">
            <span className="agenda-vazia-rotulo">{DOMINIO_DO_SITE}/</span>
            <span className="agenda-vazia-rotulo-2">{SLUG}</span>
          </p>
          <button
            type="button"
            onClick={abrirWhatsApp}
            aria-label="Mandar o link no WhatsApp"
            className="agenda-vazia-botao"
          >
            <img src={whatsappIcon} alt="" width={16} height={16} />
          </button>
        </div>
      </section>

      <section className="agenda-vazia-2" data-tour="passos">
        <div className="agenda-vazia-bloco-2">
          <h2 className="agenda-vazia-subtitulo-2">Primeiros passos</h2>
          <p className="agenda-vazia-texto-3">
            {feitos} de {passos.length}
          </p>
        </div>

        <ListGroup dividerClassName="agenda-vazia-lista-divisoria" className="mov-lista">
          {passos.map((passo) => (
            <div key={passo.id} className="agenda-vazia-bloco-3">
              {passo.feito ? (
                <span className="agenda-vazia-rotulo-3">
                  <img src={checkIcon} alt="" width={14} height={14} />
                </span>
              ) : (
                <span className="agenda-vazia-rotulo-4" />
              )}
              <p
                className={cn(
                  "agenda-vazia-texto-4",
                  passo.feito ? "agenda-vazia-texto-feito" : "agenda-vazia-texto-sem-feito",
                )}
              >
                {passo.titulo}
                {passo.feito && <span className="agenda-vazia-rotulo-5"> (feito)</span>}
              </p>
              {passo.acao && !passo.feito && (
                <button
                  type="button"
                  onClick={() => {
                    passo.onClick();
                    setMarcados((m) => [...m, passo.id]);
                  }}
                  className="agenda-vazia-botao-2"
                >
                  {passo.acao}
                </button>
              )}
            </div>
          ))}
        </ListGroup>
      </section>
    </div>
  );
}
