// Dados de exemplo do financeiro (Figma · 12b entradas e saídas e P11) até existir back-end.

export const MES_FINANCEIRO = "Novembro";

export const TOTAIS = [
  { id: "entradas", valor: "R$ 4.630", rotulo: "Entradas", tom: "entrada" },
  { id: "saidas", valor: "R$ 1.120", rotulo: "Saídas", tom: "saida" },
  { id: "saldo", valor: "R$ 3.510", rotulo: "Saldo" },
];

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

// Meses anteriores do Resumo (as setas do topo). Novembro usa TOTAIS e LANCAMENTOS acima.
const lancamento = (id, tipo, titulo, detalhe, valor) => ({ id, tipo, titulo, detalhe, valor });

/** Entradas e saídas por mês: { [nome do mês]: { totais, lancamentos } }. */
export const FINANCEIRO_POR_MES = {
  Setembro: {
    totais: [
      { id: "entradas", valor: "R$ 4.380", rotulo: "Entradas", tom: "entrada" },
      { id: "saidas", valor: "R$ 1.050", rotulo: "Saídas", tom: "saida" },
      { id: "saldo", valor: "R$ 3.330", rotulo: "Saldo" },
    ],
    lancamentos: [
      {
        dia: "30 de setembro",
        itens: [
          lancamento(
            101,
            "entrada",
            "Rodrigo Melo · Corte + barba",
            "Atendimento · entrou sozinho",
            "R$ 60",
          ),
          lancamento(102, "saida", "Conta de luz", "Despesa fixa · Pix", "R$ 180"),
        ],
      },
      {
        dia: "28 de setembro",
        itens: [
          lancamento(
            103,
            "entrada",
            "Venda de óleo para barba",
            "Venda de produto · Dinheiro",
            "R$ 45",
          ),
          lancamento(
            104,
            "entrada",
            "Felipe Costa · Corte",
            "Atendimento · entrou sozinho",
            "R$ 40",
          ),
        ],
      },
      {
        dia: "5 de setembro",
        itens: [lancamento(105, "saida", "Aluguel da cadeira", "Despesa fixa · Pix", "R$ 350")],
      },
    ],
  },
  Outubro: {
    totais: [
      { id: "entradas", valor: "R$ 4.150", rotulo: "Entradas", tom: "entrada" },
      { id: "saidas", valor: "R$ 1.230", rotulo: "Saídas", tom: "saida" },
      { id: "saldo", valor: "R$ 2.920", rotulo: "Saldo" },
    ],
    lancamentos: [
      {
        dia: "31 de outubro",
        itens: [
          lancamento(
            201,
            "entrada",
            "Lucas Andrade · Corte + barba",
            "Atendimento · entrou sozinho",
            "R$ 60",
          ),
          lancamento(202, "entrada", "Gorjeta", "Gorjeta · Pix", "R$ 20"),
        ],
      },
      {
        dia: "24 de outubro",
        itens: [
          lancamento(203, "saida", "Máquina de acabamento", "Material · Cartão", "R$ 290"),
          lancamento(
            204,
            "entrada",
            "Venda de pomada modeladora",
            "Venda de produto · Pix",
            "R$ 50",
          ),
        ],
      },
      {
        dia: "5 de outubro",
        itens: [lancamento(205, "saida", "Aluguel da cadeira", "Despesa fixa · Pix", "R$ 350")],
      },
    ],
  },
  Novembro: { totais: TOTAIS, lancamentos: LANCAMENTOS },
};

// Categorias do modal P11. As de saída seguem as que aparecem na lista (12b).
export const CATEGORIAS = {
  entrada: ["Venda de produto", "Serviço avulso", "Gorjeta", "Outro"],
  saida: ["Material", "Despesa fixa", "Produto para revenda", "Outro"],
};

export const FORMAS_PAGAMENTO = ["Pix", "Dinheiro", "Cartão"];
