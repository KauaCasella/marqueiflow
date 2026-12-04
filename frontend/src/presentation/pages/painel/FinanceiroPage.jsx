// 12b — Resumo: entradas e saídas do mês (só a tela; dados de exemplo do Figma).
// Os filtros mostram todos os lançamentos, só as entradas ou só as saídas.
// "Nova entrada ou saída" abre o modal P11. No celular a tela abre por cima (sem barra de abas).
import { useState } from "react";
import { useNavigate } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { RegistrarFinanceiroSheet } from "@/presentation/components/financeiro/RegistrarFinanceiroSheet";
import {
  LANCAMENTOS,
  MES_FINANCEIRO,
  TOTAIS,
} from "@/presentation/components/financeiro/financeiroExemplo";
import { Button } from "@/presentation/components/ui/Button";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { cn } from "@/presentation/utils/cn";
import { NumeroAnimado } from "@/presentation/components/ui/NumeroAnimado";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import entradaIcon from "@/presentation/assets/icons/seta-cima-16-verde.svg";
import saidaIcon from "@/presentation/assets/icons/seta-baixo-16-vermelha.svg";
import infoIcon from "@/presentation/assets/icons/info-18.svg";

const FILTROS = [
  { value: "todos", label: "Todos" },
  { value: "entrada", label: "Entradas" },
  { value: "saida", label: "Saídas" },
];

export default function FinanceiroPage() {
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState("todos");
  const [registrando, setRegistrando] = useState(false);

  const grupos = LANCAMENTOS.map((g) => ({
    ...g,
    itens: g.itens.filter((l) => filtro === "todos" || l.tipo === filtro),
  })).filter((g) => g.itens.length > 0);

  return (
    <PainelLayout aba="resumo" semAbas className="financeiro-painel-layout">
      <header className="financeiro-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar para o resumo"
          onClick={() => navigate("/painel/resumo")}
        />
        <h1 className="financeiro-titulo">Entradas e saídas</h1>
      </header>

      <div className="financeiro-conteudo">
        <p className="financeiro-mes">{MES_FINANCEIRO}</p>

        <ul className="financeiro-totais">
          {TOTAIS.map((t) => (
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
              style={{ viewTransitionName: `financeiro-dia-${g.dia.replace(/W/g, "")}` }}
            >
              <h2 className="financeiro-dia-titulo">{g.dia}</h2>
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
      </div>

      <footer className="financeiro-rodape">
        <Button className="financeiro-botao" onClick={() => setRegistrando(true)}>
          Nova entrada ou saída
        </Button>
      </footer>

      <RegistrarFinanceiroSheet open={registrando} onClose={() => setRegistrando(false)} />
    </PainelLayout>
  );
}
