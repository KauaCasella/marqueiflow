// Tour do painel (Figma · 18 e 19): escurece a tela, ilumina uma parte por vez e explica para
// que serve. passos: lista de passosDoTour.js. Só entram os passos cujo alvo (data-tour="...")
// está na tela quando o tour abre. "Pular", Esc ou o último passo chamam onFechar.
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FOLGA = 6; // espaço entre o alvo e o contorno iluminado
const MARGEM = 16; // distância mínima do cartão até a borda da tela
const DISTANCIA = 16; // espaço entre o contorno e o cartão
const BORDA = 24; // alvo mais perto que isso da borda da tela é rolado para o meio

/** Os elementos visíveis com data-tour={alvo} (a linha do agora tem um por coluna). */
function acharAlvos(alvo) {
  if (!alvo) return [];
  return [...document.querySelectorAll(`[data-tour="${alvo}"]`)].filter(
    (el) => el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0,
  );
}

/** O retângulo que cobre todos os alvos, com a folga do contorno. */
function furoDe(alvos) {
  if (alvos.length === 0) return null;
  const rs = alvos.map((el) => el.getBoundingClientRect());
  const top = Math.min(...rs.map((r) => r.top));
  const left = Math.min(...rs.map((r) => r.left));
  const right = Math.max(...rs.map((r) => r.right));
  const bottom = Math.max(...rs.map((r) => r.bottom));
  return {
    top: top - FOLGA,
    left: left - FOLGA,
    width: right - left + FOLGA * 2,
    height: bottom - top + FOLGA * 2,
  };
}

/** Onde fica o cartão: embaixo do alvo, em cima, ou ao lado de um alvo alto na lateral. */
function posicaoDoCartao(furo, cartao) {
  const largura = window.innerWidth;
  const altura = window.innerHeight;
  const w = cartao?.offsetWidth ?? 340;
  const h = cartao?.offsetHeight ?? 180;
  const limitarX = (x) => Math.min(Math.max(x, MARGEM), largura - w - MARGEM);
  const limitarY = (y) => Math.min(Math.max(y, MARGEM), altura - h - MARGEM);

  if (!furo) return { left: (largura - w) / 2, top: limitarY((altura - h) / 2) };

  const alto = furo.height > h;
  // Alvo alto na esquerda (menu lateral): cartão à direita dele.
  const direita = furo.left + furo.width + DISTANCIA;
  if (alto && furo.left < largura / 4 && direita + w < largura) {
    return { left: direita, top: limitarY(furo.top) };
  }
  // Alvo alto na direita (calendário ao lado): cartão à esquerda dele.
  const esquerda = furo.left - DISTANCIA - w;
  if (alto && furo.left + furo.width > (largura * 3) / 4 && esquerda > MARGEM) {
    return { left: esquerda, top: limitarY(furo.top) };
  }

  const embaixo = furo.top + furo.height + DISTANCIA;
  if (embaixo + h <= altura - MARGEM) return { left: limitarX(furo.left), top: embaixo };
  // Sem espaço embaixo: em cima. Alvo à direita (ex.: botão +) alinha o cartão pela direita.
  const left = limitarX(
    furo.left + furo.width > largura / 2 ? furo.left + furo.width - w : furo.left,
  );
  return { left, top: Math.max(MARGEM, furo.top - DISTANCIA - h) };
}

/** aberto: mostra o tour. passos: ver passosDoTour.js. onFechar: ao pular ou terminar. */
export function Tour({ aberto, passos, onFechar }) {
  // Ids dos passos que vão aparecer (null enquanto não olhou a tela).
  const [disponiveis, setDisponiveis] = useState(null);
  const [indice, setIndice] = useState(0);
  const [medida, setMedida] = useState({ furo: null, cartao: null });
  const cartaoRef = useRef(null);
  const tituloId = useId();
  const textoId = useId();

  const lista = disponiveis ? passos.filter((p) => disponiveis.includes(p.id)) : [];
  const passo = lista[indice];
  const ultimo = indice === lista.length - 1;
  // Os passos numerados (1 de 5…) não contam a abertura.
  const numerados = lista.filter((p) => p.alvo);
  const numero = numerados.indexOf(passo) + 1;
  const alvo = passo?.alvo;
  const passoId = passo?.id;

  // Ao abrir, vê quais alvos estão na tela. (Numa microtarefa: a tela já foi desenhada.)
  const chavePassos = passos.map((p) => p.id).join();
  useEffect(() => {
    if (!aberto) return undefined;
    let ativo = true;
    queueMicrotask(() => {
      if (!ativo) return;
      setDisponiveis(passos.filter((p) => !p.alvo || acharAlvos(p.alvo).length).map((p) => p.id));
      setIndice(0);
    });
    return () => {
      ativo = false;
    };
    // passos muda de objeto a cada render; o que importa são os ids.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto, chavePassos]);

  // Mede o alvo logo depois de desenhar (e de novo se a tela mudar de tamanho ou rolar).
  // A medida vai numa microtarefa: roda já, mesmo com a aba em segundo plano.
  useEffect(() => {
    if (!aberto || !passoId) return undefined;
    let ativo = true;
    // Alvo encostado na borda (ou fora da tela): rola até ele ficar no meio.
    const primeiro = acharAlvos(alvo)[0];
    const r = primeiro?.getBoundingClientRect();
    if (r && (r.top < BORDA || r.bottom > window.innerHeight - BORDA)) {
      primeiro.scrollIntoView({ block: "center" });
    }
    const medir = () =>
      queueMicrotask(() => {
        if (!ativo) return;
        const furo = furoDe(acharAlvos(alvo));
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
  }, [aberto, passoId, alvo]);

  // A cada passo o foco vai para o botão principal: Enter avança e o leitor de tela lê o
  // título e o texto do diálogo. (Só depois de medir: antes o cartão está invisível.)
  const posicionado = Boolean(medida.cartao);
  useEffect(() => {
    if (aberto && posicionado) cartaoRef.current?.querySelector(".tour-botao")?.focus();
  }, [aberto, passoId, posicionado]);

  // Esc pula o tour.
  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => {
      if (e.key === "Escape") onFechar();
    };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [aberto, onFechar]);

  if (!aberto || !passo) return null;

  const proximo = () => (ultimo ? onFechar() : setIndice(indice + 1));
  const { furo, cartao } = medida;
  const texto = typeof passo.texto === "function" ? passo.texto(numerados.length) : passo.texto;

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
          const ultimoBotao = botoes[botoes.length - 1];
          if (e.shiftKey && document.activeElement === primeiro) {
            e.preventDefault();
            ultimoBotao.focus();
          } else if (!e.shiftKey && document.activeElement === ultimoBotao) {
            e.preventDefault();
            primeiro.focus();
          }
        }}
      >
        <h2 id={tituloId} className="tour-titulo">
          {passo.titulo}
        </h2>
        <p id={textoId} className="tour-texto">
          {texto}
        </p>
        <div className="tour-rodape">
          <span className="tour-passo">
            {numero > 0 ? `${numero} de ${numerados.length}` : "Leva 1 minuto"}
          </span>
          {!passo.semPular && !ultimo && (
            <button type="button" className="tour-pular" onClick={onFechar}>
              Pular
            </button>
          )}
          <button type="button" className="tour-botao" onClick={proximo}>
            {passo.botao ?? (ultimo ? "Entendi" : "Próximo")}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
