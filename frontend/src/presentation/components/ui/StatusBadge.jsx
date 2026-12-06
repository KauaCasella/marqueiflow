import { cn } from "@/presentation/utils/cn";
import dotConfirmado from "@/presentation/assets/icons/status-confirmado.svg";
import dotAguardando from "@/presentation/assets/icons/status-aguardando.svg";
import dotFaltou from "@/presentation/assets/icons/status-faltou.svg";
import dotAAtender from "@/presentation/assets/icons/status-a-atender.svg";
import dotAtendido from "@/presentation/assets/icons/status-atendido.svg";

/**
 * Selo de status. Confirmação: "confirmado" | "aguardando-sinal".
 * Situação do atendimento: "a-atender" | "atendido" | "faltou".
 */
const config = {
  confirmado: {
    label: "Confirmado",
    dot: dotConfirmado,
    className: "selo-confirmado",
  },
  "aguardando-sinal": {
    label: "Aguardando sinal",
    dot: dotAguardando,
    className: "selo-aguardando",
  },
  faltou: { label: "Faltou", dot: dotFaltou, className: "selo-faltou" },
  "a-atender": { label: "A atender", dot: dotAAtender, className: "selo-a-atender" },
  atendido: { label: "Atendido", dot: dotAtendido, className: "selo-atendido" },
};
export function StatusBadge({ status, className }) {
  const { label, dot, className: tone } = config[status];
  return (
    <span className={cn("selo", tone, className)}>
      <img src={dot} alt="" width={6} height={6} />
      {label}
    </span>
  );
}
