import { cn } from "@/presentation/utils/cn";

const sizes = {
  md: "interruptor-md",
  sm: "interruptor-sm",
};

/**
 * Interruptor liga/desliga. md = 48 × 28, sm = 44 × 26. Área de toque de 44 px de altura.
 * Desenhado em CSS (igual aos SVG do Figma) para a bolinha andar com mola e o fundo trocar de cor.
 * disabled: não aceita toque (ex.: mensagens do WhatsApp sem o número conectado).
 */
export function Switch({ checked, onChange, label, size = "md", disabled = false, className }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn("interruptor", sizes[size], className)}
    >
      <span className="interruptor-trilho" aria-hidden="true">
        <span className="interruptor-bolinha" />
      </span>
    </button>
  );
}
