// Agenda › Mês (Figma 10c em calendário e 10d em lista; só a tela, exemplos do Figma).
// /painel/mes mostra as semanas do mês em lista; /painel/mes?ver=calendario, o calendário.
// Só há exemplo de novembro de 2026, então as setas ficam desligadas.
import { useSearchParams } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { AgendaTopo } from "@/presentation/components/agenda/AgendaTopo";
import { VisaoAgenda } from "@/presentation/components/agenda/VisaoAgenda";
import { MenuNovo } from "@/presentation/components/agenda/MenuNovo";
import { MesCalendario } from "@/presentation/components/agenda/MesCalendario";
import { MesSemanas } from "@/presentation/components/agenda/MesSemanas";
import { MES_RESUMO, MES_TITULO } from "@/presentation/components/agenda/calendarioExemplo";

export default function MesPage() {
  const [params] = useSearchParams();
  const calendario = params.get("ver") === "calendario";

  return (
    <PainelLayout aba="agenda" calendario className="mes-painel-layout agenda-painel-layout">
      <AgendaTopo
        subtitulo={`${MES_TITULO.nome} de ${MES_TITULO.ano}`}
        titulo={MES_TITULO.nome}
        setas={{ rotulo: "mês", temAnterior: false, temProxima: false }}
      />
      <VisaoAgenda ativa="mes" modo={calendario ? "calendario" : "lista"} />
      <p className="semana-texto-2">{MES_RESUMO}</p>

      {calendario ? <MesCalendario ano={MES_TITULO.ano} mes={MES_TITULO.mes} /> : <MesSemanas />}

      <MenuNovo />
    </PainelLayout>
  );
}
