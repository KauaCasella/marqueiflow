// Horários de exemplo de Ajustes › Horários (Figma · 16, 16c, 16d e 16e) até existir back-end.

export const PESSOAS = [
  { value: "negocio", label: "Negócio" },
  { value: "rafa", label: "Rafa", iniciais: "RS", nome: "Rafa Souza" },
  { value: "lucas", label: "Lucas", iniciais: "LA", nome: "Lucas Andrade" },
  { value: "bruno", label: "Bruno", iniciais: "BL", nome: "Bruno Lima" },
];

export const NOMES_DIAS = {
  seg: "Segunda-feira",
  ter: "Terça-feira",
  qua: "Quarta-feira",
  qui: "Quinta-feira",
  sex: "Sexta-feira",
  sab: "Sábado",
  dom: "Domingo",
};

const dia = (id, nome, faixas, fechado) => ({
  id,
  nome,
  aberto: faixas.length > 0,
  faixas,
  fechado,
});
const f = (inicio, fim) => ({ inicio, fim });

// Horário do negócio: a segunda tem dois períodos (Figma 16).
export const SEMANA_NEGOCIO = [
  dia("seg", "Seg", [f("09:00", "12:00"), f("13:00", "19:00")]),
  dia("ter", "Ter", [f("09:00", "19:00")]),
  dia("qua", "Qua", [f("09:00", "19:00")]),
  dia("qui", "Qui", [f("09:00", "19:00")]),
  dia("sex", "Sex", [f("09:00", "20:00")]),
  dia("sab", "Sáb", [f("08:00", "16:00")]),
  dia("dom", "Dom", [], "Fechado"),
];

// Horário próprio do Lucas (Figma 16e): folga na segunda, das 10h às 19h no resto.
export const SEMANA_LUCAS = [
  dia("seg", "Seg", [], "Folga"),
  dia("ter", "Ter", [f("10:00", "19:00")]),
  dia("qua", "Qua", [f("10:00", "19:00")]),
  dia("qui", "Qui", [f("10:00", "19:00")]),
  dia("sex", "Sex", [f("10:00", "19:00")]),
  dia("sab", "Sáb", [f("09:00", "17:00")]),
  dia("dom", "Dom", [], "Fechado"),
];

export const INTERVALOS = [
  {
    id: "almoco",
    nome: "Almoço",
    dias: "Todos os dias",
    inicio: "12:00",
    fim: "13:00",
    ativo: true,
  },
  { id: "cafe", nome: "Café", dias: "Seg a sex", inicio: "16:00", fim: "16:15", ativo: true },
];

export const FOLGAS_RESUMO = "1 ativa · ter 24/11, 13:00–15:00";
