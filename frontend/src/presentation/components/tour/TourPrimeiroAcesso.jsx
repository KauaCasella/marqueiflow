// Tour de primeiro acesso (Figma · 18 a 18e): escurece a tela, ilumina uma parte da agenda por
// vez e explica para que serve. Aparece na agenda vazia do primeiro dia; "Pular", Esc ou o
// último passo encerram e não mostram mais (infrastructure/tourVisto.js).
// Os alvos são os elementos com data-tour="..." (ver passosDoTour.js).
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useComputador } from "@/presentation/utils/useComputador";
import { passosDoTour } from "./passosDoTour";

const FOLGA = 6; // espaço entre o alvo e o contorno iluminado
const MARGEM = 16; // distância mínima do cartão até a borda da tela
const DISTANCIA = 16; // espaço entre o contorno e o cartão

/** O elemento visível com data-tour={alvo} (no computador as abas viram o menu lateral). */
function acharAlvo(alvo) {
  if (!alvo) return null;
  return (
    [...document.querySelectorAll(`[data-tour="${alvo}"]`)].find(
      (el) => el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0,
    ) ?? null
  );
}

/** Onde fica o cartão: embaixo do alvo, em cima ou à direita (menu lateral), sem sair da tela. */
function posicaoDoCartao(furo, cartao) {
  const largura = window.innerWidth;
  const altura = window.innerHeight;
  const w = cartao?.offsetWidth ?? 340;
  const h = cartao?.offsetHeight ?? 180;
  const limitarX = (x) => Math.min(Math.max(x, MARGEM), largura - w - MARGEM);
  const limitarY = (y) => Math.min(Math.max(y, MARGEM), altura - h - MARGEM);

  if (!furo) return { left: (largura - w) / 2, top: limitarY((altura - h) / 2) };

  const direita = furo.left + furo.width + DISTANCIA;
  const alvoNaLateral = furo.left < largura / 4 && furo.height > h && direita + w < largura;
  if (alvoNaLateral) return { left: direita, top: limitarY(furo.top) };

  const embaixo = furo.top + furo.height + DISTANCIA;
  if (embaixo + h <= altura - MARGEM) return { left: limitarX(furo.left), top: embaixo };
  // Alvo à direita (ex.: botão +): o cartão termina alinhado com ele.
  const left = limitarX(
    furo.left + furo.width > largura / 2 ? furo.left + furo.width - w : furo.left,
  );
  return { left, top: Math.max(MARGEM, furo.top - DISTANCIA - h) };
}

/** aberto: mostra o tour. onFechar: chamado ao pular ou terminar. nome: primeiro nome. */
export function TourPrimeiroAcesso({ aberto, onFechar, nome }) {
  const computador = useComputador();
  const passos = passosDoTour({ computador, nome });
  const [indice, setIndice] = useState(0);
  const [medida, setMedida] = useState({ furo: null, cartao: null });
  const cartaoRef = useRef(null);
  const tituloId = useId();
  const textoId = useId();

  const passo = passos[indice];
  // Os passos numerados (1 de 5…) não contam as boas-vindas.
  const numerados = passos.filter((p) => p.alvo);
  const numero = numerados.indexOf(passo) + 1;

  // Mede o alvo logo depois de desenhar (e de novo se a tela mudar de tamanho ou rolar).
  // A medida vai numa microtarefa: roda já, mesmo com a aba em segundo plano.
  useEffect(() => {
    if (!aberto) return undefined;
    let ativo = true;
    const depois = (fn) =>
      queueMicrotask(() => {
        if (ativo) fn();
      });
    const alvo = acharAlvo(passo.alvo);
    if (passo.alvo && !alvo) {
      // Alvo fora desta tela: passa para o próximo (ou termina).
      depois(() => (indice < passos.length - 1 ? setIndice(indice + 1) : onFechar()));
      return () => {
        ativo = false;
      };
    }
    alvo?.scrollIntoView({ block: "nearest" });
    const medir = () =>
      depois(() => {
        const r = alvo?.getBoundingClientRect();
        const furo = r && {
          top: r.top - FOLGA,
          left: r.left - FOLGA,
          width: r.width + FOLGA * 2,
          height: r.height + FOLGA * 2,
        };
        setMedida({ furo, cartao: posicaoDoCartao(furo, cartaoRef.current) });
      });
    medir();
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", medir, true);
    return () => {
      ativo = false;
      window.removeEventListener("resize", medir);
      window.removeEventListener("scroll", medir, true);
    };
  }, [aberto, indice, passo.alvo, passos.length, onFechar, computador]);

  // A cada passo o foco vai para o botão principal: Enter avança e o leitor de tela lê o
  // título e o texto do diálogo.
  // (Só depois de medir: antes disso o cartão está invisível e não recebe foco.)
  const posicionado = Boolean(medida.cartao);
  useEffect(() => {
    if (aberto && posicionado) cartaoRef.current?.querySelector(".tour-botao")?.focus();
  }, [aberto, indice, posicionado]);

  // Esc pula o tour.
  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => {
      if (e.key === "Escape") onFechar();
    };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [aberto, onFechar]);

  if (!aberto) return null;

  const proximo = () => (indice < passos.length - 1 ? setIndice(indice + 1) : onFechar());
  const { furo, cartao } = medida;

  return createPortal(
    <div className="tour">
      {furo ? (
        <div
          className="tour-furo"
          style={{ ...furo, borderRadius: passo.raio ?? 16 }}
          aria-hidden="true"
        />
      ) : (
        <div className="tour-fundo" aria-hidden="true" />
      )}

      <div
        ref={cartaoRef}
        key={passo.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={textoId}
        tabIndex={-1}
        className="tour-cartao"
        style={cartao ?? { visibility: "hidden" }}
        onKeyDown={(e) => {
          // O foco não sai do cartão enquanto o tour está aberto.
          if (e.key !== "Tab") return;
          const botoes = [...e.currentTarget.querySelectorAll("button")];
          const primeiro = botoes[0];
          const ultimo = botoes[botoes.length - 1];
          if (e.shiftKey && document.activeElement === primeiro) {
            e.preventDefault();
            ultimo.focus();
          } else if (!e.shiftKey && document.activeElement === ultimo) {
            e.preventDefault();
            primeiro.focus();
          }
        }}
      >
        <h2 id={tituloId} className="tour-titulo">
          {passo.titulo}
        </h2>
        <p id={textoId} className="tour-texto">
          {passo.texto}
        </p>
        <div className="tour-rodape">
          <span className="tour-passo">
            {numero > 0 ? `${numero} de ${numerados.length}` : "Leva 1 minuto"}
          </span>
          {!passo.semPular && (
            <button type="button" className="tour-pular" onClick={onFechar}>
              Pular
            </button>
          )}
          <button type="button" className="tour-botao" onClick={proximo}>
            {passo.botao ?? "Próximo"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
