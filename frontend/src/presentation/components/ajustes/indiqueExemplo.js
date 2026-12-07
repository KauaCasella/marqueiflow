// Dados de exemplo do Indique e ganhe (13g/13h/13i), tirados do Figma.
import { linkDaPagina } from "@/domain/linkPublico";
export const LINK_CONVITE = linkDaPagina("convite/rafa7k2");
export const CODIGO_CONVITE = "RAFA7K2";
export const MENSAGEM_CONVITE = `Oi! Uso o marqueiflow na agenda da barbearia e meus clientes marcam sozinhos pelo link. Cria sua conta pelo meu convite e ganha 7 dias extras de teste: ${LINK_CONVITE}`;

// Copia para a área de transferência; sem permissão, não faz nada nesta fase.
export async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    // sem permissão
  }
}

export const NUMEROS = [
  { id: "convites", valor: "4", rotulo: "Convites" },
  { id: "assinaram", valor: "2", rotulo: "Assinaram" },
  { id: "ganhos", valor: "2 meses", rotulo: "Ganhos", destaque: true },
];

export const PROGRESSO = { texto: "2 de 12 meses grátis possíveis em 2026", porcento: 17 };

// tom: "sucesso" (verde), "teste" (laranja) ou "neutro" (cinza).
export const INDICACOES = [
  {
    id: "bela-unha",
    iniciais: "CS",
    nome: "Studio Bela Unha",
    detalhe: "Camila · assinou em 12/11",
    status: "Assinou · +1 mês",
    tom: "sucesso",
  },
  {
    id: "barbearia-ze",
    iniciais: "JZ",
    nome: "Barbearia do Zé",
    detalhe: "José · assinou em 03/11",
    status: "Assinou · +1 mês",
    tom: "sucesso",
  },
  {
    id: "espaco-lumi",
    iniciais: "AL",
    nome: "Espaço Lumi",
    detalhe: "Ana · criou a conta em 01/12",
    status: "Em teste · 4 dias",
    tom: "teste",
  },
  {
    id: "clinica-sorriso",
    iniciais: "PS",
    nome: "Clínica Sorriso",
    detalhe: "Paulo · convite enviado em 28/11",
    status: "Ainda não entrou",
    tom: "neutro",
  },
];
