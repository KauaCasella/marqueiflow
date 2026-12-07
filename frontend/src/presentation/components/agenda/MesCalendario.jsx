// 10c — Mês em calendário (só a tela; exemplos do Figma).
// Celular: cada dia com pontinhos (1 a 3, laranja quando quase lotado) e, embaixo, o dia escolhido.
// Computador: cada dia com "N atendimentos" e uma barrinha de ocupação.
import { parteDoProfissional } from "@/presentation/utils/minhaAgenda";
import { useState } from "react";
import { Link } from "react-router";
import { cn } from "@/presentation/utils/cn";
import { acharDia } from "./semanasExemplo";
import {
  atendimentosNoDia,
  HOJE_DATA,
  MAXIMO_DIA,
  mesmoDia,
  QUASE_LOTADO,
  semanasDoMes,
} from "./calendarioExemplo";

const SEMANA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const NOMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

const pontos = (qtd) => (qtd >= QUASE_LOTADO ? 3 : qtd >= 5 ? 2 : qtd > 0 ? 1 : 0);
const plural = (n) => `${n} ${n === 1 ? "atendimento" : "atendimentos"}`;
// Valor de exemplo: uns R$ 52 por atendimento, arredondado para dezenas (9 → R$ 470, como no Figma).
const previsto = (n) => `R$ ${Math.round((n * 52) / 10) * 10}`;

const paraODia = (data) => {
  if (mesmoDia(data, HOJE_DATA)) return "/painel";
  if (data.getMonth() === 10 && acharDia(data.getDate())) return `/painel/semana/${data.getDate()}`;
  return null;
};

export function MesCalendario({ ano, mes }) {
  const [escolhido, setEscolhido] = useState(HOJE_DATA);
  const qtdEscolhido = parteDoProfissional(atendimentosNoDia(escolhido));
  const linkEscolhido = paraODia(escolhido);

  return (
    <>
      <div className="mes-calendario" role="grid" aria-label={`${MESES[mes]} de ${ano}`}>
        <div className="mes-calendario-semana" role="row">
          {SEMANA.map((s) => (
            <span key={s} role="columnheader" className="mes-calendario-cabecalho">
              {s}
            </span>
          ))}
        </div>
        {semanasDoMes(ano, mes).map((semana, si) => (
          <div key={si} className="mes-calendario-semana" role="row">
            {semana.map((data) => {
              const doMes = data.getMonth() === mes;
              const qtd = parteDoProfissional(atendimentosNoDia(data));
              const fechado = qtd === null;
              const passou = data < HOJE_DATA;
              const hoje = mesmoDia(data, HOJE_DATA);
              const cheio = qtd >= QUASE_LOTADO;
              const n = pontos(qtd ?? 0);
              const selecionado = mesmoDia(data, escolhido);
              return (
                <button
                  key={data.toISOString()}
                  type="button"
                  role="gridcell"
                  disabled={!doMes}
                  aria-selected={selecionado}
                  aria-label={`${data.getDate()} de ${MESES[data.getMonth()]}, ${fechado ? "fechado" : plural(qtd ?? 0)}${cheio ? ", quase lotado" : ""}`}
                  onClick={() => setEscolhido(data)}
                  className={cn(
                    "mes-dia",
                    !doMes && "mes-dia-fora",
                    fechado && "mes-dia-fechado",
                    passou && "mes-dia-passou",
                    hoje && "mes-dia-hoje",
                    selecionado && "mes-dia-escolhido",
                  )}
                >
                  <span className="mes-dia-numero">{data.getDate()}</span>
                  {/* Celular: pontinhos. */}
                  {n > 0 && (
                    <span className={cn("mes-dia-pontos", cheio && "mes-dia-pontos-cheio")}>
                      {Array.from({ length: n }, (_, i) => (
                        <span key={i} />
                      ))}
                    </span>
                  )}
                  {/* Computador: quantidade e barrinha. */}
                  {fechado && <span className="mes-dia-texto">Fechado</span>}
                  {qtd > 0 && (
                    <>
                      <span className="mes-dia-texto">{plural(qtd)}</span>
                      <span className="mes-dia-barra">
                        <span
                          className={cn("mes-dia-barra-cheia", cheio && "mes-dia-barra-laranja")}
                          style={{ width: `${Math.min(1, qtd / MAXIMO_DIA) * 100}%` }}
                        />
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mes-escolhido" aria-live="polite">
        <div>
          <p className="mes-escolhido-titulo">
            {NOMES[escolhido.getDay()]}, {escolhido.getDate()} de {MESES[escolhido.getMonth()]}
          </p>
          <p className="mes-escolhido-texto">
            {qtdEscolhido === null
              ? "Fechado"
              : `${plural(qtdEscolhido ?? 0)} · ${previsto(qtdEscolhido ?? 0)} ${escolhido < HOJE_DATA ? "faturados" : "previstos"}`}
          </p>
        </div>
        {linkEscolhido && (
          <Link to={linkEscolhido} className="mes-escolhido-link">
            Ver dia
          </Link>
        )}
      </div>

      <ul className="mes-legenda">
        <li>
          <span className="mes-legenda-ponto" /> Com atendimentos
        </li>
        <li>
          <span className="mes-legenda-ponto mes-legenda-ponto-cheio" /> Quase lotado
        </li>
        <li>
          <span className="mes-legenda-ponto mes-legenda-ponto-fechado" /> Fechado
        </li>
      </ul>
    </>
  );
}
