// CLI-02 — Modal C5 · Trocar serviço (só a tela; serviços de exemplo do Figma)
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";

/**
 * O cliente troca o serviço mantendo o mesmo horário.
 * servicos: { id, nome, detalhe, preco, naoCabe? } — naoCabe: aparece apagado e não dá para escolher.
 * atual: id do serviço marcado hoje. onTrocar(servico): confirmou outro serviço.
 * Para a escolha voltar ao serviço atual a cada abertura, mude a key ao abrir.
 */
export function TrocarServicoSheet({ open, onClose, servicos, atual, onTrocar }) {
  const [escolhido, setEscolhido] = useState(atual);
  const servico = servicos.find((s) => s.id === escolhido);
  const mantem = escolhido === atual;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Trocar serviço"
      description="Seu horário continua seg, 17:00 — se o novo serviço couber."
    >
      <ListGroup dividerClassName="trocar-servico-lista-divisoria" className="trocar-servico-lista">
        {servicos.map((s) => (
          <label
            key={s.id}
            className={cn(
              "trocar-servico-rotulo-campo",
              s.naoCabe
                ? "trocar-servico-rotulo-campo-nao-cabe"
                : "trocar-servico-rotulo-campo-sem-nao-cabe",
            )}
          >
            <input
              type="radio"
              name="servico"
              value={s.id}
              checked={escolhido === s.id}
              disabled={s.naoCabe}
              onChange={() => setEscolhido(s.id)}
              className="trocar-servico-entrada peer"
            />
            <span
              aria-hidden="true"
              className={cn(
                "trocar-servico-rotulo",
                escolhido === s.id
                  ? "trocar-servico-rotulo-escolhido"
                  : "trocar-servico-rotulo-sem-escolhido",
              )}
            >
              {escolhido === s.id && <span className="trocar-servico-rotulo-2" />}
            </span>
            <span className="trocar-servico-rotulo-3">
              <span className="trocar-servico-rotulo-4">{s.nome}</span>
              <span className="trocar-servico-rotulo-5">
                {s.detalhe}
                {s.id === atual && " · atual"}
              </span>
            </span>
            <span className="trocar-servico-rotulo-6">{s.preco}</span>
          </label>
        ))}
      </ListGroup>

      <p className="trocar-servico-texto">
        Serviços que não cabem no seu horário aparecem apagados. Para eles, use Remarcar.
      </p>

      <Button
        className="trocar-servico-botao"
        onClick={() => (mantem ? onClose() : onTrocar(servico))}
      >
        {mantem ? `Manter ${servico.nome}` : `Trocar para ${servico.nome}`}
      </Button>
    </BottomSheet>
  );
}
