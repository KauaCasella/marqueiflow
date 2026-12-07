// Dados de exemplo das telas do WhatsApp (Figma · 5 · WhatsApp, 17 a 17g). Fase só de front:
// tudo fixo aqui até o back-end mandar o número conectado, as mensagens e as faturas de verdade.
import calendarioCheck from "@/presentation/assets/icons/calendario-check-20.svg";
import calendarioCheckClaro from "@/presentation/assets/icons/calendario-check-20-claro.svg";
import sino from "@/presentation/assets/icons/sino-20-escuro.svg";
import sinoClaro from "@/presentation/assets/icons/sino-20-claro.svg";
import enviar from "@/presentation/assets/icons/enviar-20.svg";
import enviarClaro from "@/presentation/assets/icons/enviar-20-claro.svg";
import resposta from "@/presentation/assets/icons/resposta-20.svg";
import respostaClaro from "@/presentation/assets/icons/resposta-20-claro.svg";
import { linkDaPagina } from "@/domain/linkPublico";

export const NEGOCIO = { nome: "Rafa Barber", telefone: "(19) 9 8123-4567", iniciais: "RB" };

// As automações são grátis usando o número do próprio negócio. O extra pago é só para enviar
// do número do marqueiflow (para quem não quer usar o próprio WhatsApp).
export const PRECO_EXTRA = "R$ 19,90";

/** Valores de exemplo para a prévia "Como o cliente recebe" (17c). */
export const EXEMPLO_VARIAVEIS = {
  nome: "Lucas",
  horário: "16:30",
  data: "sáb, 19/12",
  serviço: "Corte + barba",
  profissional: "Rafa",
  link: linkDaPagina("rafabarber"),
};

/** Pílulas "Toque para inserir no texto" (17c): rótulo e a variável que entra no texto. */
export const VARIAVEIS = [
  { label: "Nome", variavel: "nome" },
  { label: "Horário", variavel: "horário" },
  { label: "Data", variavel: "data" },
  { label: "Serviço", variavel: "serviço" },
  { label: "Profissional", variavel: "profissional" },
  { label: "Link", variavel: "link" },
];

/**
 * As 4 mensagens automáticas (17 e 17b). O texto do lembrete é o do Figma 17c; os outros seguem
 * as conversas de exemplo do 17a. "opcoes" = pílulas de "Quando enviar" (só o lembrete tem no Figma).
 */
export const MENSAGENS = [
  {
    id: "confirmacao",
    titulo: "Confirmação do agendamento",
    quando: "Logo depois que o cliente marca",
    icone: calendarioCheck,
    iconeClaro: calendarioCheckClaro,
    descricao: "Enviado automaticamente assim que o cliente marca um horário.",
    texto:
      "Agendamento confirmado! {serviço} com {profissional}, {data} às {horário}. Para remarcar: {link}",
  },
  {
    id: "presenca",
    titulo: "Pedido de confirmação de presença",
    quando: "1 dia antes, às 10:00",
    icone: sino,
    iconeClaro: sinoClaro,
    descricao: "Enviado automaticamente no dia anterior ao horário marcado.",
    texto: "Confirma sua presença? {serviço} amanhã às {horário}. Responda SIM para confirmar.",
  },
  {
    id: "lembrete",
    titulo: "Lembrete do horário",
    quando: "2 horas antes",
    icone: enviar,
    iconeClaro: enviarClaro,
    descricao: "Enviado automaticamente para o cliente antes do horário marcado.",
    opcoes: [
      { value: "30min", label: "30 min antes" },
      { value: "1h", label: "1 h antes" },
      { value: "2h", label: "2 h antes" },
      { value: "1dia", label: "1 dia antes" },
    ],
    opcaoPadrao: "2h",
    texto:
      "Oi, {nome}! Passando para lembrar do seu horário hoje às {horário}: {serviço} com {profissional}. Se precisar remarcar, é só tocar aqui: {link}",
  },
  {
    id: "resposta",
    titulo: "Resposta à confirmação",
    quando: "Quando o cliente responde “SIM”",
    icone: resposta,
    iconeClaro: respostaClaro,
    descricao: "Enviado automaticamente quando o cliente responde SIM ao pedido de confirmação.",
    texto: "Presença confirmada! Até amanhã.",
  },
];

/** Conversas de exemplo do 17a: lado "cliente" (branco) ou "negocio" (verde). */
export const CONVERSAS = [
  {
    id: "agenda",
    quando: "Quando o cliente agenda",
    itens: [
      { dia: "Hoje" },
      { de: "cliente", hora: "10:24", linhas: ["Oi! Quero marcar um corte"], largo: true },
      {
        de: "negocio",
        hora: "10:24",
        linhas: ["Claro! Escolha seu horário aqui:", linkDaPagina("rafabarber")],
      },
      {
        de: "negocio",
        hora: "10:31",
        linhas: [
          { forte: "Agendamento confirmado!" },
          "Corte + barba com Rafa",
          { forte: "Sáb, 19/12 às 14:30" },
          "",
          `Para remarcar: ${linkDaPagina("a/f20c")}`,
        ],
      },
      { de: "cliente", hora: "10:32", linhas: ["Valeu!"] },
    ],
  },
  {
    id: "lembrete",
    quando: "1 dia antes e no dia",
    itens: [
      { dia: "Sexta" },
      {
        de: "negocio",
        hora: "10:00",
        linhas: [
          { forte: "Confirma sua presença?" },
          ["Corte + barba amanhã às 14:30. Responda ", { forte: "SIM" }, " para confirmar."],
        ],
      },
      { de: "cliente", hora: "10:12", linhas: ["SIM"] },
      { de: "negocio", hora: "10:12", linhas: ["Presença confirmada! Até amanhã."] },
      { dia: "Sábado" },
      {
        de: "negocio",
        hora: "12:30",
        linhas: [
          { forte: "Seu horário é daqui a 2 h" },
          "14:30 · Rafa Barber",
          "Rua das Palmeiras, 120",
        ],
      },
    ],
  },
];

export const INCLUSO_AUTOMACOES = [
  "Confirmação assim que o cliente agenda",
  "Pedido de confirmação no dia anterior",
  "Lembrete antes do horário",
  "Aviso de alteração e cancelamento",
  "Mensagens com o seu jeito de falar",
  "Sem limite de mensagens",
];

export const USO_DO_MES = [
  { valor: "312", rotulo: "Mensagens" },
  { valor: "41", rotulo: "Confirmaram", destaque: true },
  { valor: "2", rotulo: "Faltas" },
];

export const FATURAS = [
  { mes: "Dezembro de 2026", valor: "R$ 19,90", situacao: "PAGA", paga: true },
  { mes: "Novembro de 2026", valor: "R$ 0,00", situacao: "TESTE GRÁTIS" },
];
