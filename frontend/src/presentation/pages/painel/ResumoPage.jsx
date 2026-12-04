// RES-01 — Resumo do mês (só a tela; dados de exemplo do Figma)
// As setas trocam entre 3 meses de exemplo; novembro (o atual) é o último, então a seta da direita
// fica apagada nele. No gráfico, tocar numa barra mostra o número daquele dia.
import { Fragment, useState } from "react";
import { Link } from "react-router";
import { cn } from "@/presentation/utils/cn";
import { SALDO_DO_MES } from "@/presentation/components/financeiro/financeiroExemplo";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { DiasMaisCheios } from "@/presentation/components/resumo/DiasMaisCheios";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { NumeroAnimado } from "@/presentation/components/ui/NumeroAnimado";
import setaEsquerda from "@/presentation/assets/icons/seta-esquerda-16.svg";
import setaDireita from "@/presentation/assets/icons/seta-direita-16.svg";
import cartaoIcon from "@/presentation/assets/icons/cartao-18.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-18-cinza.svg";

// Exemplo até existir back-end.
const MESES = [
  {
    nome: "Setembro",
    rotulo: "Faturado no mês",
    valor: "R$ 4.010",
    comparacao: { texto: "+3%", positivo: true, resto: "em relação a agosto" },
    numeros: ["88", "6%", "R$ 46"],
    dias: [30, 26, 34, 40, 58, 84, 10],
    destaque: { valor: 24, lider: "Sábado lidera" },
    maisVendidos: [
      { id: "corte-barba", nome: "Corte + barba", vezes: "38 vezes", total: "R$ 2.280" },
      { id: "corte", nome: "Corte", vezes: "29 vezes", total: "R$ 1.160" },
    ],
  },
  {
    nome: "Outubro",
    rotulo: "Faturado no mês",
    valor: "R$ 3.820",
    comparacao: { texto: "−5%", positivo: false, resto: "em relação a setembro" },
    numeros: ["84", "7%", "R$ 45"],
    dias: [34, 31, 36, 42, 61, 84, 12],
    destaque: { valor: 22, lider: "Sábado lidera" },
    maisVendidos: [
      { id: "corte-barba", nome: "Corte + barba", vezes: "35 vezes", total: "R$ 2.100" },
      { id: "corte", nome: "Corte", vezes: "30 vezes", total: "R$ 1.200" },
    ],
  },
  {
    nome: "Novembro",
    rotulo: "Faturado até hoje",
    valor: "R$ 4.280",
    comparacao: { texto: "+12%", positivo: true, resto: "em relação a outubro, no mesmo dia" },
    numeros: ["96", "4%", "R$ 44"],
    dias: [36, 29, 39, 45, 65, 84, 13],
    destaque: { valor: 26, lider: "Sábado lidera" },
    maisVendidos: [
      { id: "corte-barba", nome: "Corte + barba", vezes: "42 vezes", total: "R$ 2.520" },
      { id: "corte", nome: "Corte", vezes: "31 vezes", total: "R$ 1.240" },
    ],
  },
];

const ROTULOS_NUMEROS = ["atendimentos", "de faltas", "ticket médio"];
const DIAS_SEMANA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export default function ResumoPage() {
  const [indice, setIndice] = useState(MESES.length - 1);
  const mes = MESES[indice];
  const dias = mes.dias.map((altura, i) => ({
    id: DIAS_SEMANA[i],
    label: DIAS_SEMANA[i],
    altura,
    // Exemplo: o número de cada dia acompanha a altura da barra (a do sábado é a mais alta).
    valor: Math.round((altura / Math.max(...mes.dias)) * mes.destaque.valor),
    destaque: i === 5,
  }));

  return (
    <PainelLayout aba="resumo" className="resumo-painel-layout">
      <header className="resumo-cabecalho">
        <h1 className="resumo-titulo" aria-live="polite">
          {mes.nome}
        </h1>
        <div className="resumo-bloco">
          <IconButton
            icon={setaEsquerda}
            iconSize={16}
            label="Mês anterior"
            onClick={() => setIndice((i) => i - 1)}
            disabled={indice === 0}
            className="resumo-botao-icone"
          />
          <IconButton
            icon={setaDireita}
            iconSize={16}
            label="Próximo mês"
            onClick={() => setIndice((i) => i + 1)}
            disabled={indice === MESES.length - 1}
            className="resumo-botao-icone"
          />
        </div>
      </header>

      {/* Computador: faturamento e números à esquerda; dias e mais vendidos à direita. */}
      <div className="resumo-coluna-principal">
        <section className="resumo-secao">
          <p className="resumo-texto">{mes.rotulo}</p>
          <p className="resumo-texto-2">
            <NumeroAnimado texto={mes.valor} />
          </p>
          <p className="resumo-texto-3">
            <span
              className={cn(
                "resumo-rotulo",
                mes.comparacao.positivo ? "resumo-rotulo-positivo" : "resumo-rotulo-sem-positivo",
              )}
            >
              {mes.comparacao.texto}
            </span>
            <span className="resumo-rotulo-2">{mes.comparacao.resto}</span>
          </p>
        </section>

        <section className="resumo-secao-2">
          {mes.numeros.map((valor, i) => (
            <Fragment key={ROTULOS_NUMEROS[i]}>
              {i > 0 && <div className="resumo-bloco-2" aria-hidden="true" />}
              <div className="resumo-bloco-3">
                <p className="resumo-texto-4">
                  <NumeroAnimado texto={valor} />
                </p>
                <p className="resumo-texto-5">{ROTULOS_NUMEROS[i]}</p>
              </div>
            </Fragment>
          ))}
        </section>
      </div>

      <div className="resumo-coluna-lateral">
        <section className="resumo-secao-3">
          <div className="resumo-bloco-4">
            <h2 className="resumo-subtitulo">Dias mais cheios</h2>
            <p className="resumo-texto">{mes.destaque.lider}</p>
          </div>
          <DiasMaisCheios key={mes.nome} dias={dias} />
        </section>

        <section className="resumo-secao-4">
          <h2 className="resumo-subtitulo-2">Mais vendidos</h2>
          <ListGroup inset className="resumo-lista mov-lista">
            {mes.maisVendidos.map((s) => (
              <ListRow
                key={s.id}
                size="md"
                rowClassName="resumo-linha-linha"
                title={s.nome}
                description={s.vezes}
                trailing={s.total}
              />
            ))}
          </ListGroup>
        </section>

        {/* 12b — leva para as entradas e saídas. Só há exemplo do mês atual (novembro). */}
        {indice === MESES.length - 1 && (
          <Link to="/painel/resumo/financeiro" className="resumo-financeiro">
            <span className="resumo-financeiro-icone" aria-hidden="true">
              <img src={cartaoIcon} alt="" width={18} height={18} />
            </span>
            <span className="resumo-financeiro-texto">
              <span className="resumo-financeiro-titulo">Entradas e saídas</span>
              <span className="resumo-financeiro-detalhe">{SALDO_DO_MES}</span>
            </span>
            <img src={setaIcon} alt="" width={18} height={18} />
          </Link>
        )}
      </div>
    </PainelLayout>
  );
}
