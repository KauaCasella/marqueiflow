import { useId } from "react";
import { cn } from "@/presentation/utils/cn";
import { trocarComTransicao } from "@/presentation/utils/transicoes";

/**
 * Faixa de dias que rola para o lado. O dia escolhido fica preto.
 * dias: [{ id, semana, dia }].
 * Ao trocar de dia, o fundo escuro desliza até o dia novo e os horários trocam com crossfade.
 */
export function SeletorDias({ dias, value, onChange }) {
  const nome = `dia-escolhido-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div role="radiogroup" aria-label="Dia" className="seletor-dias">
      {dias.map((d) => {
        const escolhido = d.id === value;
        return (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={escolhido}
            onClick={() => {
              if (!escolhido) trocarComTransicao(() => onChange(d.id));
            }}
            className={cn(
              "seletor-dias-botao",
              escolhido ? "seletor-dias-botao-escolhido" : "seletor-dias-botao-sem-escolhido",
            )}
          >
            {escolhido && (
              <span
                className="seletor-dias-indicador"
                style={{ viewTransitionName: nome }}
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                "seletor-dias-rotulo",
                escolhido ? "seletor-dias-rotulo-escolhido" : "seletor-dias-rotulo-sem-escolhido",
              )}
            >
              {d.semana}
            </span>
            <span
              className={cn(
                "seletor-dias-rotulo-2",
                escolhido
                  ? "seletor-dias-rotulo-escolhido-2"
                  : "seletor-dias-rotulo-sem-escolhido-2",
              )}
            >
              {d.dia}
            </span>
          </button>
        );
      })}
    </div>
  );
}
