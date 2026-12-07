import { ATENDIMENTO, CONFIRMACAO, TEXTO_DO_STATUS } from "@/domain/statusAgendamento";
import { cn } from "@/presentation/utils/cn";
import dotConfirmado from "@/presentation/assets/icons/status-confirmado.svg";
import dotAguardando from "@/presentation/assets/icons/status-aguardando.svg";
import dotFaltou from "@/presentation/assets/icons/status-faltou.svg";
import dotAAtender from "@/presentation/assets/icons/status-a-atender.svg";
import dotAtendido from "@/presentation/assets/icons/status-atendido.svg";

/**
 * Selo de status. status: um valor de CONFIRMACAO ou de ATENDIMENTO (domain/statusAgendamento).
 * Cancelado e expirado usam o cinza do "a atender" (o horário não vale mais).
 */
const config = {
  [CONFIRMACAO.CONFIRMADO]: { dot: dotConfirmado, className: "selo-confirmado" },
  [CONFIRMACAO.AGUARDANDO_SINAL]: { dot: dotAguardando, className: "selo-aguardando" },
  [CONFIRMACAO.CANCELADO]: { dot: dotAAtender, className: "selo-a-atender" },
  [CONFIRMACAO.EXPIRADO]: { dot: dotAAtender, className: "selo-a-atender" },
  [ATENDIMENTO.FALTOU]: { dot: dotFaltou, className: "selo-faltou" },
  [ATENDIMENTO.A_ATENDER]: { dot: dotAAtender, className: "selo-a-atender" },
  [ATENDIMENTO.ATENDIDO]: { dot: dotAtendido, className: "selo-atendido" },
};

export function StatusBadge({ status, className }) {
  const { dot, className: tone } = config[status];
  return (
    <span className={cn("selo", tone, className)}>
      <img src={dot} alt="" width={6} height={6} />
      {TEXTO_DO_STATUS[status]}
    </span>
  );
}
