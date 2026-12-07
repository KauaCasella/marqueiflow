// AG-03 — Semana (só a tela; dados de exemplo do Figma)
// As setas trocam entre 3 semanas de exemplo: a anterior, a atual e a próxima.
// Em lista, tocar num dia abre a agenda dele (AG-04); hoje abre a Agenda de hoje.
// Por padrão a semana aparece numa grade de horários (Figma 10b); /painel/semana?ver=lista, em lista.
import { useState } from "react";
import { useSearchParams } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { AgendaTopo } from "@/presentation/components/agenda/AgendaTopo";
import { VisaoAgenda } from "@/presentation/components/agenda/VisaoAgenda";
import { SemanaDias } from "@/presentation/components/agenda/SemanaDias";
import { MenuNovo } from "@/presentation/components/agenda/MenuNovo";
import { AgendaGrade } from "@/presentation/components/agenda/AgendaGrade";
import { DetalhesAgendamentoSheet } from "@/presentation/components/agenda/DetalhesAgendamentoSheet";
import { SEMANAS } from "@/presentation/components/agenda/semanasExemplo";
import {
  AGORA,
  PAUSA,
  SEMANA_RESUMO,
  semanaEmCalendario,
} from "@/presentation/components/agenda/calendarioExemplo";
import { cn } from "@/presentation/utils/cn";
import { atendimentosDoDia } from "@/presentation/components/agenda/semanasExemplo";
import { daMinhaAgenda, ehDono, resumoDe } from "@/presentation/utils/minhaAgenda";

const ATUAL = 1;

const paraDetalhes = (e) => ({
  cliente: e.cliente,
  status: e.status,
  servico: e.servico,
  ...e.detalhes,
});

export default function SemanaPage() {
  const [params] = useSearchParams();
  const calendario = params.get("ver") !== "lista";
  const [indice, setIndice] = useState(ATUAL);
  const [aberto, setAberto] = useState(null);
  const semana = SEMANAS[indice];
  const colunas = semanaEmCalendario(indice).map((d) => ({
    ...d,
    eventos: daMinhaAgenda(d.eventos),
  }));
  // Profissional: cada dia com só os atendimentos dele (sem o aviso de lotado do negócio).
  const dias = ehDono()
    ? semana.dias
    : semana.dias.map((d) =>
        d.fechado
          ? d
          : { ...d, ocupados: daMinhaAgenda(atendimentosDoDia(d)).length, aviso: undefined },
      );
  let resumo = calendario && indice === ATUAL ? SEMANA_RESUMO : semana.resumo;
  if (!ehDono()) resumo = resumoDe(colunas.flatMap((d) => d.eventos));

  return (
    <PainelLayout aba="agenda" calendario className="semana-painel-layout agenda-painel-layout">
      <AgendaTopo
        subtitulo={semana.periodo}
        titulo="Semana"
        setas={{
          rotulo: "semana",
          anterior: () => setIndice((i) => i - 1),
          proxima: () => setIndice((i) => i + 1),
          temAnterior: indice > 0,
          temProxima: indice < SEMANAS.length - 1,
        }}
      />

      <VisaoAgenda ativa="semana" modo={calendario ? "calendario" : "lista"} />

      <p className="semana-texto-2">{resumo}</p>

      {calendario ? (
        <AgendaGrade
          variante="semana"
          pausa={PAUSA}
          agora={indice === ATUAL ? AGORA : undefined}
          agoraNaColuna={0}
          onAbrir={(e) => setAberto(paraDetalhes(e))}
          colunas={colunas.map((d) => ({
            id: d.id,
            rotulo: `${d.nome}, ${d.dia}`,
            fechado: d.fechado,
            eventos: d.eventos,
            cabecalho: (
              <span className={cn("grade-data", d.hoje && "grade-data-hoje")}>
                <span className="grade-data-semana">{d.semana}</span>
                <span className="grade-data-numero">{d.dia}</span>
              </span>
            ),
          }))}
        />
      ) : (
        <SemanaDias dias={dias} />
      )}

      <MenuNovo />
      <DetalhesAgendamentoSheet agendamento={aberto} onClose={() => setAberto(null)} />
    </PainelLayout>
  );
}
