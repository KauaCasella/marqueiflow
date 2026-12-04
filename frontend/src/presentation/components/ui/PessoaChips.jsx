import { usePop } from "@/presentation/hooks/usePop";
import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Pílulas de escolha com o avatar de cada pessoa (Figma · 16 horários: "De quem é esse horário?",
 * 16d "Vale para"). A escolhida fica preta; a que não tem avatar ganha o check.
 * opcoes: [{ value, label, iniciais? }].
 * multiplo: várias escolhas (value é uma lista); sem ele, uma só (value é o valor escolhido).
 */
export function PessoaChips({ label, opcoes, value, onChange, multiplo = false, className }) {
  const escolhida = (v) => (multiplo ? value.includes(v) : value === v);
  const [classePop, disparar] = usePop();
  const tocar = (v) => {
    if (!escolhida(v)) disparar(v);
    if (!multiplo) return onChange(v);
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  };

  return (
    <div
      role={multiplo ? "group" : "radiogroup"}
      aria-label={label}
      className={cn("opcoes", className)}
    >
      {opcoes.map((o) => {
        const ativa = escolhida(o.value);
        return (
          <button
            key={o.value}
            type="button"
            role={multiplo ? "checkbox" : "radio"}
            aria-checked={ativa}
            onClick={() => tocar(o.value)}
            className={cn(
              "opcao",
              "opcao-pilula",
              ativa ? "opcao-ativa" : "opcao-inativa",
              o.iniciais && "pessoa-chip",
              ativa && classePop(o.value),
            )}
          >
            {o.iniciais ? (
              <span className="pessoa-chip-avatar" aria-hidden="true">
                {o.iniciais}
              </span>
            ) : (
              ativa && <img src={checkIcon} alt="" width={14} height={14} />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
