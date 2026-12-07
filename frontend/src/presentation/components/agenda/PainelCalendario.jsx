// Painel lateral da agenda no computador (Figma · componente "Painel lateral — calendário"):
// calendário do mês com os dias que têm agendamento, e o botão de compartilhar a agenda.
// A seta da borda recolhe o painel; com ele recolhido, a mesma seta abre de novo.
import { useState } from "react";
import { useNavigate } from "react-router";
import { cn } from "@/presentation/utils/cn";
import setaEsquerda from "@/presentation/assets/icons/seta-esquerda-16.svg";
import setaDireita from "@/presentation/assets/icons/seta-direita-16.svg";
import setaDireita14 from "@/presentation/assets/icons/seta-direita-14.svg";
import setaEsquerda14 from "@/presentation/assets/icons/seta-esquerda-14.svg";
import compartilharIcon from "@/presentation/assets/icons/compartilhar-16.svg";
import { acharDia } from "./semanasExemplo";
import { atendimentosNoDia, HOJE_DATA, mesmoDia, semanasDoMes } from "./calendarioExemplo";
import { CompartilharSheet } from "./CompartilharSheet";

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
const SEMANA = ["S", "T", "Q", "Q", "S", "S", "D"];
const NOMES_SEMANA = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];

/** Para onde leva cada dia: hoje abre a agenda de hoje; os outros, a tela do dia (se existir). */
const destino = (data) => {
  if (mesmoDia(data, HOJE_DATA)) return "/painel";
  if (data.getMonth() === 10 && acharDia(data.getDate())) return `/painel/semana/${data.getDate()}`;
  return null;
};

export function PainelCalendario() {
  const navigate = useNavigate();
  const [recolhido, setRecolhido] = useState(false);
  const [mes, setMes] = useState({ ano: 2026, mes: 10 });
  const [compartilhando, setCompartilhando] = useState(false);
  // Para onde o mês desliza: próximo entra pela direita, anterior pela esquerda.
  const [direcao, setDirecao] = useState(null);

  const mudarMes = (passo) => {
    setDirecao(passo > 0 ? "avanca" : "volta");
    setMes(({ ano, mes: m }) => {
      const d = new Date(ano, m + passo, 1);
      return { ano: d.getFullYear(), mes: d.getMonth() };
    });
  };

  return (
    <aside
      className="painel-calendario"
      data-tour="calendario"
      data-recolhido={recolhido || undefined}
    >
      <button
        type="button"
        onClick={() => setRecolhido((r) => !r)}
        aria-label={recolhido ? "Mostrar calendário" : "Recolher calendário"}
        aria-expanded={!recolhido}
        className="painel-calendario-recolher"
      >
        <img src={recolhido ? setaEsquerda14 : setaDireita14} alt="" width={14} height={14} />
      </button>

      {!recolhido && (
        <>
          <div className="painel-calendario-topo">
            <h2 className="painel-calendario-titulo" aria-live="polite">
              {MESES[mes.mes]} {mes.ano}
            </h2>
            <div className="painel-calendario-setas">
              <button type="button" aria-label="Mês anterior" onClick={() => mudarMes(-1)}>
                <img src={setaEsquerda} alt="" width={16} height={16} />
              </button>
              <button type="button" aria-label="Próximo mês" onClick={() => mudarMes(1)}>
                <img src={setaDireita} alt="" width={16} height={16} />
              </button>
            </div>
          </div>

          <table className="painel-calendario-mes">
            <thead>
              <tr>
                {SEMANA.map((s, i) => (
                  <th key={i} scope="col" abbr={NOMES_SEMANA[i]}>
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              key={`${mes.ano}-${mes.mes}`}
              className={direcao ? `mov-etapa-${direcao}` : undefined}
            >
              {semanasDoMes(mes.ano, mes.mes).map((semana, si) => (
                <tr key={si}>
                  {semana.map((data, di) => {
                    if (data.getMonth() !== mes.mes) return <td key={di} />;
                    const hoje = mesmoDia(data, HOJE_DATA);
                    const qtd = atendimentosNoDia(data);
                    const passou = data < HOJE_DATA;
                    const tem = !passou && qtd > 0;
                    const para = destino(data);
                    const rotulo = `${data.getDate()} de ${MESES[data.getMonth()]}${hoje ? ", hoje" : ""}${tem ? ", com agendamento" : ""}`;
                    return (
                      <td key={di}>
                        <button
                          type="button"
                          disabled={!para}
                          onClick={() => para && navigate(para)}
                          aria-label={rotulo}
                          aria-current={hoje ? "date" : undefined}
                          className={cn(
                            "painel-calendario-dia",
                            hoje && "painel-calendario-dia-hoje",
                            (passou || qtd === null) && !hoje && "painel-calendario-dia-apagado",
                          )}
                        >
                          {data.getDate()}
                          {tem && !hoje && <span className="painel-calendario-ponto" />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <p className="painel-calendario-legenda">
            <span className="painel-calendario-ponto" aria-hidden="true" />
            Dias com agendamento
          </p>

          <button
            type="button"
            onClick={() => setCompartilhando(true)}
            className="painel-calendario-compartilhar"
          >
            <img src={compartilharIcon} alt="" width={16} height={16} />
            Compartilhar agenda
          </button>
          <CompartilharSheet open={compartilhando} onClose={() => setCompartilhando(false)} />
        </>
      )}
    </aside>
  );
}
