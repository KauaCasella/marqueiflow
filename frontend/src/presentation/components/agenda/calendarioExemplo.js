// Dados de exemplo das visões em calendário da agenda (Figma · 08b dia, 10b semana, 10c/10d mês)
// até existir back-end. Hoje é segunda, 9 de novembro de 2026, e "agora" são 15:35.
import { atendimentosDoDia, SEMANAS } from "./semanasExemplo";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

export const AGORA = "15:35";
export const PAUSA = { inicio: "12:00", fim: "13:00", rotulo: "Almoço" };

export const PROFISSIONAIS = [
  { id: "rafa", iniciais: "RS", nome: "Rafa Souza" },
  { id: "lucas", iniciais: "LA", nome: "Lucas Andrade" },
  { id: "bruno", iniciais: "BL", nome: "Bruno Lima" },
];

const SERVICOS = {
  corte: { nome: "Corte", duracao: 30, valor: "R$ 40", sinal: "R$ 12" },
  barba: { nome: "Barba", duracao: 20, valor: "R$ 25" },
  combo: { nome: "Corte + barba", duracao: 50, valor: "R$ 60", sinal: "R$ 18" },
};

let proximoId = 1;

/** Um atendimento no formato da grade e do modal de detalhes (P1). */
const ag = (
  inicio,
  cliente,
  servico,
  { status = CONFIRMACAO.CONFIRMADO, prof, dia = "Hoje" } = {},
) => {
  const s = SERVICOS[servico];
  const pendente = status === CONFIRMACAO.AGUARDANDO_SINAL;
  return {
    id: proximoId++,
    inicio,
    duracao: s.duracao,
    cliente,
    servico: `${s.nome} · ${s.duracao} min`,
    servicoCurto: s.nome,
    status,
    prof,
    detalhes: {
      contato: "(19) 9 8123-4567",
      horario: `${dia}, ${inicio}`,
      valor: s.valor,
      sinal: s.sinal ? `${s.sinal} · ${pendente ? "não recebido" : "recebido"}` : "Sem sinal",
    },
  };
};

// ---------- Dia (08b) ----------
export const DIA_RESUMO = "9 atendimentos · R$ 470 previstos · 1 sinal pendente";

export const DIA_HOJE = [
  ag("09:00", "Carlos Mendes", "corte", { prof: "rafa" }),
  ag("10:00", "Rafael Dias", "combo", { prof: "lucas" }),
  ag("11:00", "André Costa", "corte", { prof: "bruno" }),
  ag("14:00", "Thiago Reis", "barba", { prof: "bruno" }),
  ag("16:30", "Lucas Andrade", "combo", { prof: "rafa" }),
  ag("17:00", "Marcos Lima", "corte", { prof: "lucas", status: CONFIRMACAO.AGUARDANDO_SINAL }),
  ag("18:00", "Pedro Alves", "barba", { prof: "bruno" }),
  ag("18:30", "João Souza", "combo", { prof: "rafa" }),
];

// ---------- Semana (10b) ----------
export const SEMANA_RESUMO = "44 atendimentos · R$ 2.480 previstos";

const A = CONFIRMACAO.AGUARDANDO_SINAL;
// [início, cliente, serviço, aguardando sinal?] por dia da semana atual (9 a 15 de novembro).
const SEMANA_ATUAL = {
  seg: [
    ["09:00", "Carlos", "corte"],
    ["10:00", "Rafael", "combo"],
    ["11:00", "André", "corte"],
    ["14:00", "Thiago", "barba"],
    ["16:30", "Lucas", "combo"],
    ["17:00", "Marcos", "corte", A],
    ["18:00", "Pedro", "barba"],
    ["18:30", "João", "combo"],
  ],
  ter: [
    ["09:30", "Bruno", "corte"],
    ["11:00", "Diego", "combo"],
    ["15:00", "Felipe", "corte", A],
    ["17:00", "Gustavo", "combo"],
    ["18:00", "Igor", "corte"],
  ],
  qua: [
    ["10:00", "Henrique", "corte"],
    ["13:30", "Caio", "barba"],
    ["16:00", "Vitor", "combo"],
    ["17:30", "Renato", "corte"],
  ],
  qui: [
    ["09:00", "Daniel", "corte"],
    ["10:00", "Paulo", "corte"],
    ["11:00", "Leo", "combo", A],
    ["14:00", "Murilo", "corte"],
    ["16:00", "Otávio", "barba"],
    ["17:30", "Samuel", "combo"],
    ["18:30", "Breno", "corte"],
  ],
  sex: [
    ["09:00", "Fábio", "combo"],
    ["10:00", "Gabriel", "corte"],
    ["11:00", "Hugo", "corte"],
    ["13:00", "Ivan", "combo"],
    ["15:00", "Jorge", "corte"],
    ["16:00", "Kauã", "corte", A],
    ["17:00", "Luan", "combo"],
    ["18:00", "Mateus", "corte"],
  ],
  sab: [
    ["08:00", "Nicolas", "corte"],
    ["08:30", "Otto", "combo"],
    ["09:30", "Pietro", "corte"],
    ["10:00", "Raul", "corte"],
    ["10:30", "Sérgio", "combo"],
    ["11:30", "Túlio", "corte"],
    ["13:00", "Ulisses", "corte"],
    ["13:30", "Vicente", "combo"],
    ["14:30", "Wesley", "corte", A],
    ["15:00", "Yuri", "corte"],
    ["15:30", "Zeca", "combo"],
  ],
  dom: [],
};

const ATUAL = 1;

/**
 * Colunas da semana em calendário. A semana atual usa os nomes do Figma; as outras usam os
 * mesmos atendimentos da lista (semanasExemplo), cada um com 30 min para não se sobreporem.
 */
export function semanaEmCalendario(indice) {
  return SEMANAS[indice].dias.map((d) => {
    const eventos =
      indice === ATUAL
        ? SEMANA_ATUAL[d.id].map(([inicio, cliente, servico, status]) =>
            ag(inicio, cliente, servico, { status, dia: `${d.nome} ${d.dia}/11` }),
          )
        : atendimentosDoDia(d).map((item, i) => ({
            ...item,
            id: `${d.dia}-${i}`,
            inicio: item.hora,
            duracao: 30,
            servicoCurto: item.servico.split(" · ")[0],
          }));
    return { ...d, eventos };
  });
}

// ---------- Mês (10c / 10d) ----------
export const MES_RESUMO = "112 atendimentos · R$ 6.240 previstos";
export const MES_TITULO = { ano: 2026, mes: 10, nome: "Novembro" }; // mês 10 = novembro (0 a 11)

// Atendimentos por dia, de 26/10 a 6/12 (6 semanas que aparecem no calendário). null = fechado.
const POR_DIA = {
  "2026-10-26": 5,
  "2026-10-27": 4,
  "2026-10-28": 6,
  "2026-10-29": 5,
  "2026-10-30": 7,
  "2026-10-31": 12,
  "2026-11-01": null,
  "2026-11-02": 4,
  "2026-11-03": 5,
  "2026-11-04": 3,
  "2026-11-05": 6,
  "2026-11-06": 8,
  "2026-11-07": 13,
  "2026-11-08": null,
  "2026-11-09": 9,
  "2026-11-10": 5,
  "2026-11-11": 4,
  "2026-11-12": 7,
  "2026-11-13": 8,
  "2026-11-14": 11,
  "2026-11-15": null,
  "2026-11-16": 3,
  "2026-11-17": 2,
  "2026-11-18": 2,
  "2026-11-19": 1,
  "2026-11-20": 3,
  "2026-11-21": 5,
  "2026-11-22": null,
  "2026-11-23": 1,
  "2026-11-24": 0,
  "2026-11-25": 1,
  "2026-11-26": 0,
  "2026-11-27": 1,
  "2026-11-28": 2,
  "2026-11-29": null,
  "2026-11-30": 0,
};

// A partir de 11 atendimentos o dia está quase lotado (laranja).
export const QUASE_LOTADO = 11;
export const MAXIMO_DIA = 14;

const chave = (data) =>
  `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}-${String(data.getDate()).padStart(2, "0")}`;

export const HOJE_DATA = new Date(2026, 10, 9);
export const mesmoDia = (a, b) => chave(a) === chave(b);

/** Atendimentos do dia (número), null se fechado, undefined se não há dado. */
export const atendimentosNoDia = (data) => POR_DIA[chave(data)];

/** Semanas (segunda a domingo) que cobrem o mês: lista de 7 datas por semana. */
export function semanasDoMes(ano, mes) {
  const primeiro = new Date(ano, mes, 1);
  const recuo = (primeiro.getDay() + 6) % 7; // segunda = 0
  const inicio = new Date(ano, mes, 1 - recuo);
  const semanas = [];
  for (let s = 0; s < 6; s += 1) {
    const semana = Array.from(
      { length: 7 },
      (_, i) => new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + s * 7 + i),
    );
    if (s > 0 && semana[0].getMonth() !== mes) break;
    semanas.push(semana);
  }
  return semanas;
}

// Mês em lista (10d): ocupação de cada semana.
export const MES_SEMANAS = [
  {
    id: "26/10",
    inicio: "26/10",
    fim: "a 1/11",
    ocupados: 39,
    total: 96,
    valor: "R$ 2.150",
    passou: true,
  },
  { id: "2", inicio: "2", fim: "a 8", ocupados: 39, total: 104, valor: "R$ 2.180", passou: true },
  { id: "9", inicio: "9", fim: "a 15", ocupados: 43, total: 108, valor: "R$ 2.480", atual: true },
  { id: "16", inicio: "16", fim: "a 22", ocupados: 16, total: 108, valor: "R$ 890" },
  { id: "23", inicio: "23", fim: "a 29", ocupados: 5, total: 108, valor: "R$ 260" },
  { id: "30", inicio: "30", fim: "a 6/12", ocupados: 0, total: 108 },
];

// ---------- Notificações (08d) ----------
export const NOTIFICACOES = [
  {
    id: 1,
    tipo: "novo",
    titulo: "Novo agendamento",
    texto: "Ana Ribeiro marcou Corte para ter, 10/11 às 17:30.",
    quando: "Há 5 min · 16:42",
    lida: false,
  },
  {
    id: 2,
    tipo: "cancelado",
    titulo: "Agendamento cancelado",
    texto: "Felipe Rocha cancelou o horário de qua, 11/11 às 15:00.",
    quando: "Há 40 min · 16:07",
    lida: false,
  },
  {
    id: 3,
    tipo: "alterado",
    titulo: "Horário alterado",
    texto: "Diego Melo mudou de 11:00 para 14:30 na ter, 10/11.",
    quando: "Há 1 h · 15:41",
    lida: false,
  },
  {
    id: 4,
    tipo: "confirmado",
    titulo: "Agendamento confirmado",
    texto: "Marcos Lima confirmou presença hoje às 17:00.",
    quando: "Hoje · 09:12",
    lida: true,
  },
  {
    id: 5,
    tipo: "cliente",
    titulo: "Novo cliente",
    texto: "Bruna Alves fez o primeiro agendamento com você.",
    quando: "Ontem · 18:40",
    lida: true,
  },
  {
    id: 6,
    tipo: "novo",
    titulo: "Novo agendamento",
    texto: "Pedro Alves marcou Barba para hoje às 18:00.",
    quando: "Ontem · 14:05",
    lida: true,
  },
];
