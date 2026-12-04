import { useEffect, useState } from "react";
import { cn } from "@/presentation/utils/cn";

// Último passo mostrado em cada fluxo (pela quantidade de passos). Cada etapa é uma tela nova,
// então a barra lembra daqui de onde veio para encher só o trecho novo ao avançar.
const ultimoPasso = new Map();

/** Barrinhas de progresso de um fluxo em passos. Ao avançar, a barra nova enche da esquerda. */
export function StepProgress({ current, total, className }) {
  const [anterior] = useState(() => ultimoPasso.get(total) ?? current);

  useEffect(() => {
    ultimoPasso.set(total, current);
  }, [total, current]);

  return (
    <div
      className={cn("passos", className)}
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={`Passo ${current} de ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            "passos-barra",
            i < current ? "passos-barra-feita" : "passos-barra-pendente",
            i < current && i >= anterior && "passos-barra-nova",
          )}
        />
      ))}
    </div>
  );
}
