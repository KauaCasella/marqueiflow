// AG-04 — Um dia da semana (só a tela; dados de exemplo)
// Aberto pela Semana: /painel/semana/10 mostra os atendimentos de 10 de novembro.
// Hoje continua sendo /painel; dia fechado mostra o aviso; dia que não existe volta para a Semana.
import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { AgendaDoDia } from "@/presentation/components/agenda/AgendaDoDia";
import { DetalhesAgendamentoSheet } from "@/presentation/components/agenda/DetalhesAgendamentoSheet";
import { NovoAgendamentoSheet } from "@/presentation/components/agenda/NovoAgendamentoSheet";
import {
  acharDia,
  atendimentosDoDia,
  HOJE,
  primeiroLivre,
} from "@/presentation/components/agenda/semanasExemplo";
import { daMinhaAgenda } from "@/presentation/utils/minhaAgenda";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { Button } from "@/presentation/components/ui/Button";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import maisIcon from "@/presentation/assets/icons/mais-20.svg";

const paraDetalhes = (item) => ({
  cliente: item.cliente,
  status: item.status,
  servico: item.servico,
  ...item.detalhes,
});

export default function DiaPage() {
  const { dia: numero } = useParams();
  const navigate = useNavigate();
  const [aberto, setAberto] = useState(null);
  const [novo, setNovo] = useState(false);

  const dia = acharDia(numero);
  if (!dia) return <Navigate to="/painel/semana" replace />;
  if (dia.dia === HOJE) return <Navigate to="/painel" replace />;

  const passou = dia.dia < HOJE;
  const itens = daMinhaAgenda(atendimentosDoDia(dia));
  const livres = dia.fechado ? 0 : dia.total - dia.ocupados;
  const livre = passou ? undefined : primeiroLivre(dia);
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  return (
    <PainelLayout aba="agenda" calendario className="dia-painel-layout">
      <header className="dia-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar para a semana"
          onClick={() => navigate("/painel/semana")}
        />
        <div className="dia-bloco">
          <p className="dia-texto">{dia.dia} de novembro</p>
          <h1 className="dia-titulo">{dia.nome}</h1>
        </div>
        {livre && (
          <IconButton
            icon={maisIcon}
            label="Novo agendamento"
            onClick={() => setNovo(true)}
            className="dia-botao-icone"
          />
        )}
      </header>

      {dia.fechado ? (
        <section className="dia-secao">
          <h2 className="dia-subtitulo">Fechado</h2>
          <p className="dia-texto-2">
            Você não atende aos {dia.nome.toLowerCase()}s, então ninguém consegue marcar nesse dia.
          </p>
          <Button
            as={Link}
            to="/painel/ajustes/horarios"
            variant="secundario"
            className="dia-botao"
          >
            Mudar horários
          </Button>
        </section>
      ) : (
        <>
          <p className="dia-texto-3">
            {passou
              ? plural(itens.length, "atendimento realizado", "atendimentos realizados")
              : `${plural(itens.length, "atendimento", "atendimentos")} · ${plural(livres, "horário livre", "horários livres")}`}
          </p>
          <AgendaDoDia itens={itens} onAbrir={(item) => setAberto(paraDetalhes(item))} />
        </>
      )}

      <DetalhesAgendamentoSheet agendamento={aberto} onClose={() => setAberto(null)} />
      {livre && (
        <NovoAgendamentoSheet
          open={novo}
          onClose={() => setNovo(false)}
          dia={`${dia.semana.toLowerCase()} ${dia.dia}/11`}
          horario={livre}
        />
      )}
    </PainelLayout>
  );
}
