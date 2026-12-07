// Situação de cada atendimento da agenda: a atender (padrão), atendido ou faltou (ATENDIMENTO).
// Fica num lugar só para o detalhe (P1), a lista e a grade mostrarem a mesma coisa, mesmo
// trocando entre Dia, Semana e Mês. Fase só de front: vale enquanto a página está aberta.
// Também guarda a confirmação mudada na tela (sinal recebido, cancelado), pelo mesmo motivo.
// TODO(AG-01): ler e gravar a situação e a confirmação no back-end.
import { useSyncExternalStore } from "react";
import { AGORA, DIA_HOJE } from "@/presentation/components/agenda/calendarioExemplo";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

const HORA = /\d{2}:\d{2}/;

/** Identifica um atendimento pelo cliente e pelo horário, em qualquer formato dos exemplos. */
export function chaveAtendimento(a) {
  const hora = a.inicio ?? a.hora ?? a.horario?.match(HORA)?.[0] ?? "";
  return `${a.cliente}|${hora}`;
}

const minutos = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

// Exemplo: o que já terminou hoje, antes de "agora", começa como atendido.
let situacoes = Object.fromEntries(
  DIA_HOJE.filter((e) => minutos(e.inicio) + e.duracao <= minutos(AGORA)).map((e) => [
    chaveAtendimento(e),
    ATENDIMENTO.ATENDIDO,
  ]),
);
let confirmacoes = {};
const ouvintes = new Set();
const avisarOuvintes = () => ouvintes.forEach((o) => o());

function marcarSituacao(atendimento, situacao) {
  situacoes = { ...situacoes, [chaveAtendimento(atendimento)]: situacao };
  avisarOuvintes();
}

function marcarConfirmacao(atendimento, confirmacao) {
  confirmacoes = { ...confirmacoes, [chaveAtendimento(atendimento)]: confirmacao };
  avisarOuvintes();
}

const assinar = (o) => {
  ouvintes.add(o);
  return () => ouvintes.delete(o);
};

/**
 * situacaoDe(atendimento) → um dos valores de ATENDIMENTO.
 * marcar(atendimento, situacao) muda e avisa quem está mostrando.
 * confirmacaoDe(atendimento) → a confirmação mudada na tela ou o status que veio no exemplo.
 * marcarConfirmacao(atendimento, confirmacao): sinal recebido (confirmado) ou cancelado.
 */
export function useSituacao() {
  const mapa = useSyncExternalStore(assinar, () => situacoes);
  const confirmadas = useSyncExternalStore(assinar, () => confirmacoes);
  return {
    confirmacaoDe: (a) => (a ? (confirmadas[chaveAtendimento(a)] ?? a.status) : undefined),
    marcarConfirmacao,
    situacaoDe: (a) =>
      a ? (mapa[chaveAtendimento(a)] ?? ATENDIMENTO.A_ATENDER) : ATENDIMENTO.A_ATENDER,
    marcar: marcarSituacao,
  };
}
