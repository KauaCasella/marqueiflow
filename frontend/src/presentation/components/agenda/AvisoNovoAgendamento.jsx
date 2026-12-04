// AG-01 — Aviso de novo agendamento (Figma · 09 · Notificação — novo agendamento, celular e computador).
// Aparece no topo quando um cliente marca pelo link. Tocar abre os detalhes; some sozinho depois de
// alguns segundos. Até existir back-end ele só aparece no exemplo /painel?estado=notificacao.
import { useEffect, useState } from "react";

/**
 * aberto/onFechar: controlado por quem usa. onAbrir: tocou no aviso.
 * titulo e texto: o que aparece (ex.: "Novo agendamento: Ana Ribeiro").
 */
export function AvisoNovoAgendamento({ aberto, onFechar, onAbrir, titulo, texto, duracao = 5000 }) {
  // Some sozinho: primeiro sobe e esmaece (saindo), depois avisa quem usa.
  const [saindo, setSaindo] = useState(false);
  useEffect(() => {
    if (!aberto) return;
    const t = setTimeout(() => setSaindo(true), duracao);
    return () => clearTimeout(t);
  }, [aberto, duracao]);

  return (
    <div role="status" aria-live="polite" className="aviso-novo-area">
      {aberto && (
        <button
          type="button"
          onClick={onAbrir}
          className="aviso-novo"
          data-estado={saindo ? "saindo" : undefined}
          onAnimationEnd={(e) => {
            if (saindo && e.target === e.currentTarget) {
              setSaindo(false);
              onFechar();
            }
          }}
        >
          <span className="aviso-novo-icone" aria-hidden="true">
            m<span className="aviso-novo-icone-ponto">.</span>
          </span>
          <span className="aviso-novo-textos">
            <span className="aviso-novo-topo">
              <span className="aviso-novo-app">MarqueiFlow</span>
              <span className="aviso-novo-quando">agora</span>
            </span>
            <span className="aviso-novo-titulo">{titulo}</span>
            <span className="aviso-novo-texto">{texto}</span>
          </span>
        </button>
      )}
    </div>
  );
}
