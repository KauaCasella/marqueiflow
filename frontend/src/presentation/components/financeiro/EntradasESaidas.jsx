// 12b — Entradas e saídas do mês: totais, filtro e os lançamentos por dia (dados de exemplo).
// Usado no topo do Resumo e na tela /painel/resumo/financeiro. O botão de registrar fica com
// quem usa, porque cada tela o põe num lugar.
import { useState } from "react";
import { FINANCEIRO_POR_MES } from "@/presentation/components/financeiro/financeiroExemplo";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { NumeroAnimado } from "@/presentation/components/ui/NumeroAnimado";
import { cn } from "@/presentation/utils/cn";
import entradaIcon from "@/presentation/assets/icons/seta-cima-16-verde.svg";
import saidaIcon from "@/presentation/assets/icons/seta-baixo-16-vermelha.svg";
import infoIcon from "@/presentation/assets/icons/info-18.svg";

const FILTROS = [
  { value: "todos", label: "Todos" },
  { value: "entrada", label: "Entradas" },
  { value: "saida", label: "Saídas" },
];

/** mes: nome do mês dos dados de exemplo ("Setembro", "Outubro", "Novembro"). Padrão: o atual. */
export function EntradasESaidas({ mes = "Novembro" }) {
  const [filtro, setFiltro] = useState("todos");
  const { totais, lancamentos } = FINANCEIRO_POR_MES[mes] ?? FINANCEIRO_POR_MES.Novembro;

  const grupos = lancamentos
    .map((g) => ({
      ...g,
      itens: g.itens.filter((l) => filtro === "todos" || l.tipo === filtro),
    }))
    .filter((g) => g.itens.length > 0);

  return (
    <>
      <ul className="financeiro-totais">
        {totais.map((t) => (
          <li key={t.id} className="financeiro-total">
            <span className={cn("financeiro-total-valor", t.tom && `financeiro-valor-${t.tom}`)}>
              <NumeroAnimado texto={t.valor} />
            </span>
            <span className="financeiro-total-rotulo">{t.rotulo}</span>
          </li>
        ))}
      </ul>

      <ChoiceChips
        label="Mostrar"
        options={FILTROS}
        value={filtro}
        onChange={setFiltro}
        comCheck
        filtro
      />

      <div className="financeiro-lancamentos" aria-live="polite">
        {grupos.map((g) => (
          <section
            key={g.dia}
            className="financeiro-dia"
            aria-label={g.dia}
            style={{ viewTransitionName: `financeiro-dia-${g.dia.replace(/\W/g, "")}` }}
          >
            <h3 className="financeiro-dia-titulo">{g.dia}</h3>
            <ul className="financeiro-lista">
              {g.itens.map((l) => {
                const entrada = l.tipo === "entrada";
                return (
                  <li
                    key={l.id}
                    className="financeiro-lancamento"
                    style={{ viewTransitionName: `lancamento-${l.id}` }}
                  >
                    <span
                      className={cn(
                        "financeiro-icone",
                        entrada ? "financeiro-icone-entrada" : "financeiro-icone-saida",
                      )}
                    >
                      <img
                        src={entrada ? entradaIcon : saidaIcon}
                        alt={entrada ? "Entrada" : "Saída"}
                        width={16}
                        height={16}
                      />
                    </span>
                    <span className="financeiro-lancamento-texto">
                      <span className="financeiro-lancamento-titulo">{l.titulo}</span>
                      <span className="financeiro-lancamento-detalhe">{l.detalhe}</span>
                    </span>
                    <span
                      className={cn(
                        "financeiro-lancamento-valor",
                        entrada ? "financeiro-valor-entrada" : "financeiro-valor-saida",
                      )}
                    >
                      {entrada ? "+" : "−"} {l.valor}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <p className="aviso-info">
        <img src={infoIcon} alt="" width={18} height={18} />
        <span>
          Atendimentos marcados como <strong>Atendido</strong> entram sozinhos como entrada.
        </span>
      </p>
    </>
  );
}
