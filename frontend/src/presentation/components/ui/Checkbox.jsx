import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Caixa de marcar de 20 px (Figma · Cadastro: serviços, profissional, horário).
 * Marcada = fundo preto com check branco. Por baixo é um checkbox de verdade.
 * label: nome para leitores de tela quando a caixa não está dentro de um <label>.
 */
export function Checkbox({ checked, onChange, label, className }) {
  return (
    <span className={cn("marcar", className)}>
      <input
        type="checkbox"
        className="marcar-entrada"
        aria-label={label}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="marcar-caixa" aria-hidden="true">
        <img src={checkIcon} alt="" width={14} height={14} />
      </span>
    </span>
  );
}
