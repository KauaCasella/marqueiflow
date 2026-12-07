// Dados de exemplo das telas do WhatsApp (Figma · 5 · WhatsApp). Fase só de front: tudo fixo aqui
// até o back-end mandar as mensagens de verdade. CONVERSAS, INCLUSO_AUTOMACOES, USO_DO_MES e
// FATURAS são das telas de conexão e do extra, guardadas para o plano pago (fora das rotas hoje).
import calendarioCheck from "@/presentation/assets/icons/calendario-check-20.svg";
import sino from "@/presentation/assets/icons/sino-20-escuro.svg";
import trocar from "@/presentation/assets/icons/trocar-18.svg";
import cancelado from "@/presentation/assets/icons/cancelado-18.svg";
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
 * Os 4 modelos de mensagem (decisão de 7/12/2026: envio pelo link wa.me, sem conectar o número).
 * O MarqueiFlow escreve a mensagem com os dados do agendamento e põe em "Para enviar"; o
 * profissional toca em Enviar e ela abre pronta no WhatsApp dele.
 * "opcoes" = pílulas de "Quando aparecer para enviar" (só o lembrete tem).
 */
export const MENSAGENS = [
  {
    id: "confirmacao",
    titulo: "Confirmação do agendamento",
    quando: "Quando um cliente marca",
    icone: calendarioCheck,
    descricao: "Aparece em “Para enviar” quando um cliente marca um horário.",
    texto:
      "Agendamento confirmado! {serviço} com {profissional}, {data} às {horário}. Para remarcar: {link}",
  },
  {
    id: "lembrete",
    titulo: "Lembrete do horário",
    quando: "No dia, 2 h antes",
    icone: sino,
    descricao: "Aparece em “Para enviar” antes do horário marcado.",
    opcoes: [
      { value: "30min", label: "30 min antes" },
      { value: "1h", label: "1 h antes" },
      { value: "2h", label: "2 h antes" },
      { value: "1dia", label: "1 dia antes" },
    ],
    opcaoPadrao: "2h",
    texto:
      "Oi, {nome}! Passando para lembrar do seu horário {data} às {horário}: {serviço} com {profissional}. Se precisar remarcar, é só tocar aqui: {link}",
  },
  {
    id: "remarcacao",
    titulo: "Aviso de remarcação",
    quando: "Quando um horário muda",
    icone: trocar,
    descricao: "Aparece em “Para enviar” quando um horário é remarcado.",
    texto:
      "Oi, {nome}! Seu horário mudou: {serviço} com {profissional}, {data} às {horário}. Qualquer coisa: {link}",
  },
  {
    id: "cancelamento",
    titulo: "Aviso de cancelamento",
    quando: "Quando um horário é cancelado",
    icone: cancelado,
    descricao: "Aparece em “Para enviar” quando um horário é cancelado.",
    texto:
      "Oi, {nome}. Seu horário de {serviço} {data} às {horário} foi cancelado. Para marcar outro: {link}",
  },
];

/** Troca {variáveis} pelos valores (os que faltam ficam como estão). */
export const preencherMensagem = (texto, valores) =>
  texto.replace(/\{([^{}]+)\}/g, (v, nome) => valores[nome] ?? v);

/**
 * "Para enviar" de hoje (exemplo): o que o MarqueiFlow já escreveu e falta o profissional mandar.
 * telefone: só números, com DDI (vai no link wa.me).
 */
export const PARA_ENVIAR = [
  {
    id: "confirmacao-pedro",
    tipo: "confirmacao",
    cliente: "Pedro Alves",
    telefone: "5519991112222",
    detalhe: "Marcou ter 10/11, 17:30 · Corte",
    valores: {
      nome: "Pedro",
      serviço: "Corte",
      profissional: "Rafa",
      data: "ter, 10/11",
      horário: "17:30",
      link: linkDaPagina("a/b7k2"),
    },
  },
  {
    id: "lembrete-lucas",
    tipo: "lembrete",
    cliente: "Lucas Andrade",
    telefone: "5519987654321",
    detalhe: "Hoje, 16:30 · Corte + barba",
    valores: {
      nome: "Lucas",
      serviço: "Corte + barba",
      profissional: "Rafa",
      data: "hoje",
      horário: "16:30",
      link: linkDaPagina("a/f20c"),
    },
  },
  {
    id: "lembrete-marcos",
    tipo: "lembrete",
    cliente: "Marcos Lima",
    telefone: "5519981234567",
    detalhe: "Hoje, 17:00 · Corte",
    valores: {
      nome: "Marcos",
      serviço: "Corte",
      profissional: "Rafa",
      data: "hoje",
      horário: "17:00",
      link: linkDaPagina("a/c91d"),
    },
  },
];

/** Link do WhatsApp com a mensagem pronta para o número do cliente. */
export const linkWhatsApp = (telefone, texto) =>
  `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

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
