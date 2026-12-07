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
  titularPix: "Rafael Souza",
  // Pix copia e cola de exemplo (o real vem do back-end, com o valor do sinal).
  codigoPix:
    "00020126360014br.gov.bcb.pix0114rafabarber@email.com520400005303986540518.005802BR5912RAFAEL SOUZA6008CAMPINAS62070503***6304A1B2",
  whatsapp: "5519981234567",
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
  {
    id: "sobrancelha",
    nome: "Sobrancelha na navalha",
    minutos: 20,
    preco: 25,
    sinal: 0,
    profissionais: ["rafa"],
  },
];

/** Quem atende, como aparece na página do profissional (Figma 01 · "Quem atende"). */
export const EQUIPE_PUBLICA = EQUIPE.map((p) => ({
  id: p.id,
  iniciais: p.iniciais,
  nome: p.nome.split(" ")[0],
  cargo: p.dono ? "Dono" : "Barbeiro",
  dono: Boolean(p.dono),
}));

/** Primeiro horário livre (Figma 02 · "Mais cedo disponível"). */
export const MAIS_CEDO = { dia: "9", hora: "16:30", texto: "Hoje, 16:30" };

// Novembro de 2026 começa num domingo. O negócio abre de segunda a sábado; até o dia 8 já passou.
const SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const SEMANA_LONGA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
export const HOJE = 9;
export const DIAS_NO_MES = 30;
export const semanaDoDia = (dia) => (dia - 1) % 7; // 0 = domingo
export const diaAberto = (dia) => dia >= HOJE && dia <= DIAS_NO_MES && semanaDoDia(dia) !== 0;

/** Dias com agenda aberta, de hoje até o fim do mês (a faixa de dias rola para o lado). */
export const DIAS = Array.from({ length: DIAS_NO_MES }, (_, i) => i + 1)
  .filter(diaAberto)
  .map((dia) => {
    const nome = SEMANA_LONGA[semanaDoDia(dia)];
    return {
      id: String(dia),
      semana: SEMANA[semanaDoDia(dia)],
      dia,
      curto: `${SEMANA[semanaDoDia(dia)]} ${dia}/11`,
      longo: `${nome[0].toUpperCase()}${nome.slice(1)}, ${dia} de novembro`,
      nome,
    };
  });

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

/** Horários livres do dia que cabem o serviço inteiro antes de fechar, por período. */
export function periodosPara(servico) {
  const fecha = paraMinutos(NEGOCIO.fechaAs);
  // Horário já ocupado não aparece (Figma 02: "Só aparecem horários livres").
  const cabem = HORARIOS.filter(
    (h) => !h.ocupado && paraMinutos(h.hora) + servico.minutos <= fecha,
  );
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

/**
 * A escolha da URL, ou o exemplo do Figma (Corte + barba, seg 9/11, 17:00) quando ela está
 * incompleta — assim as telas de demonstração (?estado=erro, ?sinal=nao) abrem sem o fluxo todo.
 */
export function escolhaOuExemplo(params) {
  const lida = lerEscolha(params);
  if (lida.servico && lida.dia && lida.hora) return lida;
  return { servico: acharServico("corte-barba"), profissional: null, dia: DIAS[0], hora: "17:00" };
}

/** Dia e hora do agendamento como Date (novembro de 2026). */
export function dataDoHorario(dia, hora, somar = 0) {
  const total = paraMinutos(hora) + somar;
  return new Date(2026, 10, dia.dia, Math.floor(total / 60), total % 60);
}

/** Conversa no WhatsApp do negócio, já com uma mensagem. */
export const linkWhatsAppDoNegocio = (mensagem = "") =>
  `https://wa.me/${NEGOCIO.whatsapp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

/** Endereço do negócio no mapa. */
export const linkMapaDoNegocio = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${NEGOCIO.endereco}, Campinas`)}`;
