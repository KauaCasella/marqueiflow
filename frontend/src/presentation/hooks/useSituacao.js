// Situação de cada atendimento da agenda: a atender (padrão), atendido ou faltou (ATENDIMENTO).
// Fica num lugar só para o detalhe (P1), a lista e a grade mostrarem a mesma coisa, mesmo
// trocando entre Dia, Semana e Mês. Fase só de front: vale enquanto a página está aberta.
// TODO(AG-01): ler e gravar a situação no back-end.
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
const ouvintes = new Set();

function marcarSituacao(atendimento, situacao) {
  situacoes = { ...situacoes, [chaveAtendimento(atendimento)]: situacao };
  ouvintes.forEach((o) => o());
}

const assinar = (o) => {
  ouvintes.add(o);
  return () => ouvintes.delete(o);
};

/**
 * situacaoDe(atendimento) → um dos valores de ATENDIMENTO.
 * marcar(atendimento, situacao) muda e avisa quem está mostrando.
 */
export function useSituacao() {
  const mapa = useSyncExternalStore(assinar, () => situacoes);
  return {
    situacaoDe: (a) =>
      a ? (mapa[chaveAtendimento(a)] ?? ATENDIMENTO.A_ATENDER) : ATENDIMENTO.A_ATENDER,
    marcar: marcarSituacao,
  };
}
