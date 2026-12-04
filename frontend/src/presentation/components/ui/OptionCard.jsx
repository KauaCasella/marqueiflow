import { usePop } from "@/presentation/hooks/usePop";
import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Cartão de escolha única (Figma · Cadastro: sua área, equipe): título, descrição e a bolinha
 * à direita. Escolhido = borda preta e bolinha preta com check. Por baixo é um radio de verdade,
 * então as setas do teclado andam entre os cartões do mesmo grupo (name).
 * icon: desenho opcional à esquerda (ex.: círculo com ícone).
 */
export function OptionCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  icon,
  className,
}) {
  // A bolinha dá um pulinho quando o cartão é escolhido pelo toque.
  const [classePop, disparar] = usePop();
  return (
    <label className={cn("cartao-opcao", className)}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => {
          disparar("marca");
          onChange(value);
        }}
        className="cartao-opcao-entrada"
      />
      {icon}
      <span className="cartao-opcao-texto">
        <span className="cartao-opcao-titulo">{title}</span>
        {description && <span className="cartao-opcao-descricao">{description}</span>}
      </span>
      <span className={cn("cartao-opcao-marca", checked && classePop("marca"))} aria-hidden="true">
        <img src={checkIcon} alt="" width={12} height={12} />
      </span>
    </label>
  );
}
