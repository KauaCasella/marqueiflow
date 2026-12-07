// AG-01 — Modal P1 · Detalhes do agendamento (só a tela; dados de exemplo do Figma)
// Ao lado do "Confirmado" aparece a situação do atendimento: A atender, Atendido ou Faltou.
// "Atendido" e "Faltou" marcam essa situação (tocar de novo no mesmo desmarca).
import { useState } from "react";
import { CancelarHorarioSheet } from "@/presentation/components/agenda/CancelarHorarioSheet";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import { useSituacao } from "@/presentation/hooks/useSituacao";
import { avisar } from "@/presentation/utils/avisos";
import lapisIcon from "@/presentation/assets/icons/lapis-18.svg";
import relogioIcon from "@/presentation/assets/icons/relogio-18.svg";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

const AVISOS = {
  [ATENDIMENTO.ATENDIDO]: "Marcado como atendido",
  [ATENDIMENTO.FALTOU]: "Marcado como falta",
  [ATENDIMENTO.A_ATENDER]: "Voltou para a atender",
};

/**
 * agendamento: { cliente, contato, status, servico, horario, valor, sinal }.
 * "Marcar sinal recebido" confirma o horário; "Cancelar horário" pede confirmação e libera o horário.
 * Nesta fase valem enquanto a página está aberta (useSituacao); depois, a API grava.
 */
export function DetalhesAgendamentoSheet({ agendamento, onClose }) {
  const a = agendamento;
  const { situacaoDe, marcar, confirmacaoDe, marcarConfirmacao } = useSituacao();
  const situacao = situacaoDe(a);
  const confirmacao = confirmacaoDe(a);
  const [cancelando, setCancelando] = useState(false);

  const sinalRecebido = () => {
    marcarConfirmacao(a, CONFIRMACAO.CONFIRMADO);
    avisar("Sinal recebido. Horário confirmado.");
    onClose();
  };
  const cancelar = () => {
    marcarConfirmacao(a, CONFIRMACAO.CANCELADO);
    setCancelando(false);
    avisar("Horário cancelado. Ele voltou a ficar livre.");
    onClose();
  };

  const trocarSituacao = (nova) => {
    const final = situacao === nova ? ATENDIMENTO.A_ATENDER : nova;
    marcar(a, final);
    avisar(AVISOS[final]);
    onClose();
  };
  const linhas = a
    ? [
        { label: "Serviço", valor: a.servico, icone: lapisIcon },
        { label: "Horário", valor: a.horario, icone: relogioIcon },
        { label: "Valor", valor: a.valor },
        {
          label: "Sinal",
          valor:
            a.sinal &&
            a.status === CONFIRMACAO.AGUARDANDO_SINAL &&
            confirmacao === CONFIRMACAO.CONFIRMADO
              ? a.sinal.replace("não recebido", "recebido")
              : a.sinal,
        },
      ]
    : [];

  return (
    <BottomSheet open={Boolean(a)} onClose={onClose} title={a?.cliente} description={a?.contato}>
      {a && (
        <>
          <div className="detalhes-agendamento-bloco detalhes-agendamento-selos">
            <StatusBadge status={confirmacao} />
            <StatusBadge status={situacao} />
          </div>

          <ListGroup inset className="detalhes-agendamento-lista">
            {linhas.map((l) => (
              <div key={l.label} className="detalhes-agendamento-bloco-2">
                {l.icone && (
                  <img
                    src={l.icone}
                    alt=""
                    width={18}
                    height={18}
                    className="detalhes-agendamento-imagem"
                  />
                )}
                <span className="detalhes-agendamento-rotulo">{l.label}</span>
                <span className="detalhes-agendamento-rotulo-2">{l.valor}</span>
              </div>
            ))}
          </ListGroup>

          {/* TODO(AG-01): gravar na API (sinal-recebido, cancelar, situação). */}
          <div className="detalhes-agendamento-bloco-3">
            {confirmacao === CONFIRMACAO.AGUARDANDO_SINAL && (
              <Button className="detalhes-agendamento-botao" onClick={sinalRecebido}>
                Marcar sinal recebido
              </Button>
            )}
            <div className="detalhes-agendamento-bloco-4">
              <Button
                variant={situacao === ATENDIMENTO.ATENDIDO ? "primario" : "secundario"}
                className="detalhes-agendamento-botao-2"
                aria-pressed={situacao === ATENDIMENTO.ATENDIDO}
                onClick={() => trocarSituacao(ATENDIMENTO.ATENDIDO)}
              >
                Atendido
              </Button>
              <Button
                variant={situacao === ATENDIMENTO.FALTOU ? "primario" : "secundario"}
                className="detalhes-agendamento-botao-2"
                aria-pressed={situacao === ATENDIMENTO.FALTOU}
                onClick={() => trocarSituacao(ATENDIMENTO.FALTOU)}
              >
                Faltou
              </Button>
            </div>
            <Button
              variant="texto"
              className="detalhes-agendamento-botao-3"
              onClick={() => setCancelando(true)}
            >
              Cancelar horário
            </Button>
          </div>
          <CancelarHorarioSheet
            open={cancelando}
            onClose={() => setCancelando(false)}
            onConfirmar={cancelar}
            cliente={a.cliente}
            horario={a.horario}
          />
        </>
      )}
    </BottomSheet>
  );
}
