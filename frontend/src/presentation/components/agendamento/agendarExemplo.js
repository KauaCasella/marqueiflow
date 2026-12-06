// Dados de exemplo do agendamento pelo link (Figma 01 a 05) e a escolha do cliente na URL.
// A escolha passa de tela em tela pela URL (?servico=&com=&dia=&hora=), assim o serviço tocado
// na página do profissional chega até a confirmação. Até existir back-end.
import { paraMinutos } from "@/domain/validacao";
import { EQUIPE } from "@/presentation/components/ajustes/equipeExemplo";

export const NEGOCIO = {
  iniciais: "RB",
  nome: "Rafa Barber",
  descricao: "Barbearia no centro de Campinas",
  horario: "Seg a Sáb · 9h às 19h",
  fechaAs: "19:00",
  endereco: "R. Barão de Jaguara, 1200 · Centro",
  bairro: "Centro",
  proximoLivre: "Hoje, 16:30",
  chavePix: "rafabarber@email.com",
  fotosExtras: 3,
};

// profissionais: quem da equipe faz o serviço (ids de equipeExemplo).
export const SERVICOS_PUBLICOS = [
  {
    id: "corte",
    nome: "Corte",
    minutos: 30,
    preco: 40,
    sinal: 0,
    profissionais: ["rafa", "lucas", "bruno"],
  },
  {
    id: "corte-barba",
    nome: "Corte + barba",
    minutos: 50,
    preco: 60,
    sinal: 18,
    profissionais: ["rafa", "lucas"],
  },
  {
    id: "barba",
    nome: "Barba",
    minutos: 20,
    preco: 25,
    sinal: 0,
    profissionais: ["rafa", "lucas"],
  },
];

export const DIAS = [
  {
    id: "9",
    semana: "Seg",
    dia: 9,
    curto: "Seg 9/11",
    longo: "Segunda, 9 de novembro",
    nome: "segunda",
  },
  {
    id: "10",
    semana: "Ter",
    dia: 10,
    curto: "Ter 10/11",
    longo: "Terça, 10 de novembro",
    nome: "terça",
  },
  {
    id: "11",
    semana: "Qua",
    dia: 11,
    curto: "Qua 11/11",
    longo: "Quarta, 11 de novembro",
    nome: "quarta",
  },
  {
    id: "12",
    semana: "Qui",
    dia: 12,
    curto: "Qui 12/11",
    longo: "Quinta, 12 de novembro",
    nome: "quinta",
  },
  {
    id: "13",
    semana: "Sex",
    dia: 13,
    curto: "Sex 13/11",
    longo: "Sexta, 13 de novembro",
    nome: "sexta",
  },
  {
    id: "14",
    semana: "Sáb",
    dia: 14,
    curto: "Sáb 14/11",
    longo: "Sábado, 14 de novembro",
    nome: "sábado",
  },
];

// Horários de exemplo do dia. Só aparecem os que terminam até o negócio fechar.
const HORARIOS = [
  { hora: "16:30", periodo: "Tarde" },
  { hora: "17:00", periodo: "Tarde" },
  { hora: "17:30", periodo: "Tarde", ocupado: true },
  { hora: "18:00", periodo: "Noite" },
  { hora: "18:30", periodo: "Noite" },
];

export const QUALQUER_UM = "qualquer";

export const precoEmReais = (valor) => `R$ ${valor}`;

/** "50 min · sinal de R$ 18" */
export const detalheDoServico = (s) =>
  s.sinal ? `${s.minutos} min · sinal de ${precoEmReais(s.sinal)}` : `${s.minutos} min`;

export const acharServico = (id) => SERVICOS_PUBLICOS.find((s) => s.id === id) ?? null;

/** Quem da equipe faz o serviço. */
export const profissionaisDo = (servico) =>
  servico ? EQUIPE.filter((p) => servico.profissionais.includes(p.id)) : [];

/** "17:00" + 50 → "17:50" */
export function somarMinutos(hora, minutos) {
  const total = paraMinutos(hora) + minutos;
  const h = String(Math.floor(total / 60)).padStart(2, "0");
  const m = String(total % 60).padStart(2, "0");
  return `${h}:${m}`;
}

/** Horários do dia que cabem o serviço inteiro antes de fechar, por período. */
export function periodosPara(servico) {
  const fecha = paraMinutos(NEGOCIO.fechaAs);
  const cabem = HORARIOS.filter((h) => paraMinutos(h.hora) + servico.minutos <= fecha);
  const periodos = [];
  for (const h of cabem) {
    const atual = periodos.at(-1);
    if (atual?.titulo === h.periodo) atual.horarios.push(h);
    else periodos.push({ id: h.periodo.toLowerCase(), titulo: h.periodo, horarios: [h] });
  }
  return periodos;
}

/** Lê a escolha do cliente na URL. Serviço que não existe vira null. */
export function lerEscolha(params) {
  const servico = acharServico(params.get("servico"));
  const equipe = profissionaisDo(servico);
  // Com uma pessoa só, é ela; "com" de alguém que não faz o serviço vira "qualquer um".
  const pedido = params.get("com");
  const profissional =
    equipe.length === 1 ? equipe[0] : (equipe.find((p) => p.id === pedido) ?? null);
  const dia = DIAS.find((d) => d.id === params.get("dia")) ?? null;
  const hora = params.get("hora");
  return { servico, profissional, dia, hora: paraMinutos(hora ?? "") >= 0 ? hora : null };
}

/** Monta a busca da URL com a escolha (ignora o que estiver vazio). */
export function escolhaNaUrl({ servico, com, dia, hora }) {
  const p = new URLSearchParams();
  if (servico) p.set("servico", servico);
  if (com && com !== QUALQUER_UM) p.set("com", com);
  if (dia) p.set("dia", dia);
  if (hora) p.set("hora", hora);
  const texto = p.toString();
  return texto ? `?${texto}` : "";
}

/** "Lucas" ou "qualquer profissional". */
export const nomeDeQuem = (profissional) =>
  profissional ? profissional.nome.split(" ")[0] : "qualquer profissional";
