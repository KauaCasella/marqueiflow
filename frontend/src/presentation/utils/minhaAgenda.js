// O que cada papel vê na agenda (domain/papeis.js). Dono: todos. Profissional: só os dele.
// Fase só de front: os exemplos sem "prof" ganham um profissional fixo pelo nome do cliente e
// pelo horário, para a demonstração ficar sempre igual.
// TODO(AG-01): a API já devolve só os atendimentos do profissional logado; isto deixa de existir.
import { PAPEL } from "@/domain/papeis";
import { papelAtual } from "@/infrastructure/api/marqueiflow";
import { PROFISSIONAIS } from "@/presentation/components/agenda/calendarioExemplo";

// Na demonstração, quem entra como profissional da equipe é o Lucas (/entrar?como=profissional).
export const EU_PROFISSIONAL = "lucas";

export const ehDono = () => papelAtual() === PAPEL.DONO;

const numero = (texto) => [...texto].reduce((soma, c) => soma + c.charCodeAt(0), 0);

/** Profissional do atendimento: o do exemplo ou um fixo pelo cliente e horário. */
export function profDe(a) {
  if (a.prof) return a.prof;
  const hora = a.inicio ?? a.hora ?? "";
  return PROFISSIONAIS[numero(`${a.cliente}${hora}`) % PROFISSIONAIS.length].id;
}

/** Atendimentos que quem está logado vê (horários livres continuam). */
export const daMinhaAgenda = (itens) =>
  ehDono() ? itens : itens.filter((a) => a.livre || profDe(a) === EU_PROFISSIONAL);

/** Para números do mês sem lista de atendimentos: a parte de um profissional (1 de 3). */
export const parteDoProfissional = (n) =>
  ehDono() || n == null ? n : Math.round(n / PROFISSIONAIS.length);

const reais = (texto = "") => Number(texto.replace(/\D/g, "")) || 0;

/** "3 atendimentos · R$ 125 previstos" (com "· 1 sinal pendente" quando houver). */
export function resumoDe(itens, { sinais = false } = {}) {
  const atendimentos = itens.filter((a) => !a.livre);
  const total = atendimentos.reduce((soma, a) => soma + reais(a.detalhes?.valor ?? a.valor), 0);
  const pendentes = atendimentos.filter((a) => a.status === "aguardando_sinal").length;
  const n = atendimentos.length;
  const partes = [
    `${n} ${n === 1 ? "atendimento" : "atendimentos"}`,
    `R$ ${total.toLocaleString("pt-BR")} previstos`,
  ];
  if (sinais && pendentes)
    partes.push(`${pendentes} ${pendentes === 1 ? "sinal pendente" : "sinais pendentes"}`);
  return partes.join(" · ");
}
