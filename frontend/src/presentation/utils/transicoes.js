// Transições entre telas e dentro da tela, com a View Transitions API do navegador.
// O React Router já sabe usar a API (opção viewTransition); aqui ela fica ligada para toda
// navegação e, antes de cada troca, o <html> ganha data-nav com o tipo de movimento:
// - "aba": seções irmãs (Agenda, Clientes, Resumo, WhatsApp, Ajustes) → fade + sobe 6 px;
// - "avanca": tela de detalhe ou próximo passo → entra pela direita;
// - "volta": voltar → o inverso, mais rápido;
// - "troca": mesma tela com outro conteúdo (Dia/Semana/Mês, Lista/Calendário, filtros) → crossfade.
// O CSS de cada tipo fica em styles/movimento.css. Sem a API, a tela troca como antes.
import { flushSync } from "react-dom";

const ABAS = [
  "/painel",
  "/painel/clientes",
  "/painel/resumo",
  "/painel/whatsapp",
  "/painel/ajustes",
];
const VISOES_AGENDA = ["/painel", "/painel/semana", "/painel/mes"];

const limpar = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const partes = (p) => p.split("/").filter(Boolean);
// Seção do painel: "agenda" para /painel, /painel/semana..., senão o 2º pedaço (clientes, ajustes...).
const secao = (p) => {
  const [raiz, sub] = partes(p);
  if (raiz !== "painel") return null;
  if (!sub || sub === "semana" || sub === "mes" || sub === "notificacoes") return "agenda";
  return sub;
};

/** Decide o movimento entre duas rotas (só os caminhos importam). */
export function tipoDeNavegacao(de, para) {
  const a = limpar(de);
  const b = limpar(para);
  if (a === b) return "troca";
  if (VISOES_AGENDA.includes(a) && VISOES_AGENDA.includes(b)) return "troca";
  if (ABAS.includes(a) && ABAS.includes(b)) return "aba";

  const passoA = a.match(/^\/cadastro\/(\d+)$/);
  const passoB = b.match(/^\/cadastro\/(\d+)$/);
  if (passoA && passoB) return Number(passoB[1]) > Number(passoA[1]) ? "avanca" : "volta";

  const secaoA = secao(a);
  const secaoB = secao(b);
  if (secaoA && secaoB && secaoA !== secaoB) return "aba";

  const fundoA = partes(a).length;
  const fundoB = partes(b).length;
  if (fundoB < fundoA) return "volta";
  return "avanca";
}

const suportado = () => typeof document !== "undefined" && "startViewTransition" in document;
const marcar = (tipo) => {
  document.documentElement.dataset.nav = tipo;
};

// O "voltar" do navegador: registrado ao importar este arquivo, antes de o roteador existir,
// para marcar o movimento antes de ele tratar a mudança.
if (suportado()) window.addEventListener("popstate", () => marcar("volta"));

/**
 * Liga as transições em toda navegação do roteador. Chame uma vez, logo depois de criar o router.
 */
export function ligarTransicoes(router) {
  if (!suportado()) return;

  const navegar = router.navigate.bind(router);
  router.navigate = (para, opcoes = {}) => {
    if (typeof para === "number") {
      marcar(para < 0 ? "volta" : "avanca");
      return navegar(para, opcoes);
    }
    const destino = typeof para === "string" ? para : (para?.pathname ?? "");
    const atual = router.state.location.pathname;
    // Caminho relativo ou só ?busca: resolve pelo próprio navegador.
    const caminho = destino ? new URL(destino, `http://x${atual}/`).pathname : atual;
    marcar(tipoDeNavegacao(atual, caminho));
    return navegar(para, { viewTransition: true, ...opcoes });
  };
}

// Algum modal (BottomSheet) está aberto na tela?
const temModalAberto = () => document.querySelector('[role="dialog"]') !== null;

/**
 * Troca de conteúdo dentro da tela (aba interna, item que entra ou sai de uma lista) com crossfade
 * e os elementos com view-transition-name deslizando até o lugar novo.
 * trocarComTransicao(() => setAba("saida"));
 *
 * Com um modal aberto, troca direto: a transição da tela fotografa a página inteira e desenha os
 * elementos com view-transition-name (ex.: lançamentos do Resumo, destaque do menu) por cima do
 * modal. Ali o fundo do controle segmentado desliza pela própria transição do CSS.
 */
export function trocarComTransicao(mudar) {
  if (!suportado() || temModalAberto()) {
    mudar();
    return;
  }
  marcar("troca");
  document.startViewTransition(() => flushSync(mudar));
}
