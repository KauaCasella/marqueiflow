import { usePop } from "@/presentation/hooks/usePop";
import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Opções de escolha única em pílulas (ex.: duração, % do sinal).
 * options: [{ value, label }]. Selecionada = fundo preto.
 * comCheck: pílula redonda com o check na escolhida (Figma · filtros e categorias do financeiro).
 * A que acabou de ser tocada dá um pulinho (só no toque, não ao abrir a tela).
 */
export function ChoiceChips({ label, options, value, onChange, comCheck = false, className }) {
  const [classePop, disparar] = usePop();
  return (
    <div role="radiogroup" aria-label={label} className={cn("opcoes", className)}>
      {options.map((opcao) => {
        const selecionada = opcao.value === value;
        return (
          <button
            key={String(opcao.value)}
            type="button"
            role="radio"
            aria-checked={selecionada}
            onClick={() => {
              if (!selecionada) disparar(opcao.value);
              onChange(opcao.value);
            }}
            className={cn(
              "opcao",
              selecionada ? "opcao-ativa" : "opcao-inativa",
              comCheck && "opcao-pilula",
              selecionada && classePop(opcao.value),
            )}
          >
            {comCheck && selecionada && <img src={checkIcon} alt="" width={14} height={14} />}
            {opcao.label}
          </button>
        );
      })}
    </div>
  );
}
