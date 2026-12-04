import { useState } from "react";
import { cn } from "@/presentation/utils/cn";

/**
 * Gráfico de barras dos dias da semana.
 * dias: { id, label, altura (px, até 84), valor, destaque? }.
 * A barra escolhida fica laranja, com o rótulo em negrito e o valor em cima. Começa no dia com
 * destaque (o mais cheio); tocar em outra barra mostra o número daquele dia.
 * Para voltar ao dia com destaque (ex.: ao trocar de mês), mude a key.
 */
export function DiasMaisCheios({ dias }) {
  const [escolhido, setEscolhido] = useState(() => dias.find((d) => d.destaque)?.id);

  return (
    <div className="dias-mais-cheios">
      {dias.map((d) => {
        const ativo = d.id === escolhido;
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => setEscolhido(d.id)}
            aria-pressed={ativo}
            aria-label={`${d.label}: ${d.valor} atendimentos`}
            className="dias-mais-cheios-botao group"
          >
            {ativo && <span className="dias-mais-cheios-rotulo">{d.valor}</span>}
            <span
              className={cn(
                "dias-mais-cheios-rotulo-2",
                ativo ? "dias-mais-cheios-rotulo-ativo" : "dias-mais-cheios-rotulo-sem-ativo",
              )}
              style={{ height: d.altura }}
            />
            <span
              className={cn(
                "dias-mais-cheios-rotulo-3",
                ativo ? "dias-mais-cheios-rotulo-ativo-2" : "dias-mais-cheios-rotulo-sem-ativo-2",
              )}
            >
              {d.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
