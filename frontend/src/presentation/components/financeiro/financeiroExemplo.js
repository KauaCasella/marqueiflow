// Dados de exemplo do financeiro (Figma · 12b entradas e saídas e P11) até existir back-end.

export const MES_FINANCEIRO = "Novembro";

export const TOTAIS = [
  { id: "entradas", valor: "R$ 4.630", rotulo: "Entradas", tom: "entrada" },
  { id: "saidas", valor: "R$ 1.120", rotulo: "Saídas", tom: "saida" },
  { id: "saldo", valor: "R$ 3.510", rotulo: "Saldo" },
];

export const SALDO_DO_MES = "Saldo de novembro: R$ 3.510";

// tipo: "entrada" | "saida". Agrupados por dia, do mais novo para o mais antigo.
export const LANCAMENTOS = [
  {
    dia: "Hoje",
    itens: [
      {
        id: 1,
        tipo: "entrada",
        titulo: "Venda de pomada modeladora",
        detalhe: "Venda de produto · Pix",
        valor: "R$ 150",
      },
      {
        id: 2,
        tipo: "saida",
        titulo: "Compra de lâminas",
        detalhe: "Material · Dinheiro",
        valor: "R$ 80",
      },
      {
        id: 3,
        tipo: "entrada",
        titulo: "Lucas Andrade · Corte + barba",
        detalhe: "Atendimento · entrou sozinho",
        valor: "R$ 60",
      },
    ],
  },
  {
    dia: "Ontem",
    itens: [
      {
        id: 4,
        tipo: "entrada",
        titulo: "Pedro Alves · Corte",
        detalhe: "Atendimento · entrou sozinho",
        valor: "R$ 40",
      },
      {
        id: 5,
        tipo: "saida",
        titulo: "Aluguel da cadeira",
        detalhe: "Despesa fixa · Pix",
        valor: "R$ 350",
      },
    ],
  },
];

// Categorias do modal P11. As de saída seguem as que aparecem na lista (12b).
export const CATEGORIAS = {
  entrada: ["Venda de produto", "Serviço avulso", "Gorjeta", "Outro"],
  saida: ["Material", "Despesa fixa", "Produto para revenda", "Outro"],
};

export const FORMAS_PAGAMENTO = ["Pix", "Dinheiro", "Cartão"];
