import { usePop } from "@/presentation/hooks/usePop";
import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Caixa de marcar de 20 px (Figma · Cadastro: serviços, profissional, horário).
 * Marcada = fundo preto com check branco. Por baixo é um checkbox de verdade.
 * label: nome para leitores de tela quando a caixa não está dentro de um <label>.
 */
export function Checkbox({ checked, onChange, label, className }) {
  // Ao marcar, a caixa dá um pulinho; ao desmarcar, só a cor volta.
  const [classePop, disparar] = usePop();
  return (
    <span className={cn("marcar", className)}>
      <input
        type="checkbox"
        className="marcar-entrada"
        aria-label={label}
        checked={checked}
        onChange={(e) => {
          if (e.target.checked) disparar("marcar");
          onChange(e.target.checked);
        }}
      />
      <span className={cn("marcar-caixa", checked && classePop("marcar"))} aria-hidden="true">
        <img src={checkIcon} alt="" width={14} height={14} />
      </span>
    </span>
  );
}
