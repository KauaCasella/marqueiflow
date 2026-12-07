// Status do agendamento (decisão de 7/12/2026, docs/decisoes-de-produto.md e docs/contrato-da-api.md).
// Dois campos separados, com os mesmos valores que a API manda e recebe:
// - confirmacao: o horário está de pé?
// - atendimento: o que aconteceu no horário (só depois de confirmado).
// As telas usam estas constantes, nunca o texto solto ("aguardando_sinal").

export const CONFIRMACAO = Object.freeze({
  AGUARDANDO_SINAL: "aguardando_sinal",
  CONFIRMADO: "confirmado",
  CANCELADO: "cancelado",
  EXPIRADO: "expirado",
});

export const ATENDIMENTO = Object.freeze({
  A_ATENDER: "a_atender",
  ATENDIDO: "atendido",
  FALTOU: "faltou",
});

/** Texto de cada status na tela. */
export const TEXTO_DO_STATUS = Object.freeze({
  [CONFIRMACAO.AGUARDANDO_SINAL]: "Aguardando sinal",
  [CONFIRMACAO.CONFIRMADO]: "Confirmado",
  [CONFIRMACAO.CANCELADO]: "Cancelado",
  [CONFIRMACAO.EXPIRADO]: "Expirado",
  [ATENDIMENTO.A_ATENDER]: "A atender",
  [ATENDIMENTO.ATENDIDO]: "Atendido",
  [ATENDIMENTO.FALTOU]: "Faltou",
});

/** O horário ainda ocupa a agenda (não foi cancelado nem expirou). */
export const ocupaAgenda = (confirmacao) =>
  confirmacao === CONFIRMACAO.AGUARDANDO_SINAL || confirmacao === CONFIRMACAO.CONFIRMADO;

/** Já dá para marcar atendido ou faltou (só com o horário confirmado). */
export const podeMarcarAtendimento = (confirmacao) => confirmacao === CONFIRMACAO.CONFIRMADO;
