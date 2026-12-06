import { usePop } from "@/presentation/hooks/usePop";
import { cn } from "@/presentation/utils/cn";
import { trocarComTransicao } from "@/presentation/utils/transicoes";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Opções de escolha única em pílulas (ex.: duração, % do sinal).
 * options: [{ value, label }]. Selecionada = fundo preto.
 * comCheck: pílula redonda com o check na escolhida (Figma · filtros e categorias do financeiro).
 * iconeCheck: troca o check da escolhida (ex.: o check duplo das telas do WhatsApp).
 * A que acabou de ser tocada dá um pulinho (só no toque, não ao abrir a tela).
 * filtro: as opções filtram o conteúdo da tela, que troca com crossfade (itens saem encolhendo).
 */
export function ChoiceChips({
  label,
  options,
  value,
  onChange,
  comCheck = false,
  iconeCheck = checkIcon,
  filtro = false,
  className,
}) {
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
              if (filtro) trocarComTransicao(() => onChange(opcao.value));
              else onChange(opcao.value);
            }}
            className={cn(
              "opcao",
              selecionada ? "opcao-ativa" : "opcao-inativa",
              comCheck && "opcao-pilula",
              selecionada && classePop(opcao.value),
            )}
          >
            {comCheck && selecionada && <img src={iconeCheck} alt="" width={14} height={14} />}
            {opcao.label}
          </button>
        );
      })}
    </div>
  );
}
