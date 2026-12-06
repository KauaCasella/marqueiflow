import { useId } from "react";
import { cn } from "@/presentation/utils/cn";
import { trocarComTransicao } from "@/presentation/utils/transicoes";

/**
 * Controle segmentado: opções lado a lado num trilho cinza; a escolhida fica em branco.
 * options: [{ value, label, count? }]. count aparece menor, ao lado do rótulo.
 * O fundo branco é uma peça só que desliza até a opção escolhida; o conteúdo que depende da escolha
 * troca com crossfade (trocarComTransicao).
 */
export function SegmentedControl({ label, options, value, onChange, className }) {
  const escolhida = options.findIndex((o) => o.value === value);
  // Nome único para o fundo deslizar durante a transição da tela.
  const nome = `segmentado-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div role="radiogroup" aria-label={label} className={cn("segmentado", className)}>
      {escolhida >= 0 && (
        <span
          className="segmentado-indicador"
          style={{ "--n": options.length, "--i": escolhida, viewTransitionName: nome }}
          aria-hidden="true"
        />
      )}
      {options.map((opcao, i) => {
        const selecionada = opcao.value === value;
        return (
          <button
            key={opcao.value}
            type="button"
            role="radio"
            aria-checked={selecionada}
            // Nome próprio na transição: o texto fica por cima do fundo branco que desliza
            // (sem isso o fundo cobre o texto por um instante e ele "pisca").
            style={{ viewTransitionName: `${nome}-opcao-${i}` }}
            onClick={() => {
              if (!selecionada) trocarComTransicao(() => onChange(opcao.value));
            }}
            className={cn(
              "segmentado-opcao",
              selecionada ? "segmentado-opcao-ativa" : "segmentado-opcao-inativa",
            )}
          >
            <span
              className={cn(
                "segmentado-rotulo",
                selecionada ? "segmentado-rotulo-ativo" : "segmentado-rotulo-inativo",
              )}
            >
              {opcao.label}
            </span>
            {opcao.count != null && <span className="segmentado-contagem">{opcao.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
