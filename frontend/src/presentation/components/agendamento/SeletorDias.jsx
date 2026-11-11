import { cn } from "@/presentation/utils/cn";

/**
 * Faixa de dias que rola para o lado. O dia escolhido fica preto.
 * dias: [{ id, semana, dia }].
 */
export function SeletorDias({ dias, value, onChange }) {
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
            onClick={() => onChange(d.id)}
            className={cn(
              "seletor-dias-botao",
              escolhido ? "seletor-dias-botao-escolhido" : "seletor-dias-botao-sem-escolhido",
            )}
          >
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
