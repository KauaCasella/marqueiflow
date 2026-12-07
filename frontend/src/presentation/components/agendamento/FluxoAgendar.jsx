// Moldura dos passos de agendar (Figma 01b, 02 e 03 — celular e computador).
// Celular: topo com voltar, barrinhas, "Passo X de 3", o resumo em cima, o conteúdo e a ação
// presa embaixo. Computador: o conteúdo à esquerda e, à direita, o resumo com a ação.
import { IconButton } from "@/presentation/components/ui/IconButton";
import { StepProgress } from "@/presentation/components/ui/StepProgress";
import { cn } from "@/presentation/utils/cn";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

/**
 * passo: 1, 2 ou 3; nomeDoPasso: "Serviço", "Horário", "Seus dados".
 * resumo: o cartão do que foi escolhido (fica à direita no computador).
 * resumoNoCelular: false esconde o resumo no celular (no passo 1 a lista já mostra a escolha).
 * tituloResumo: "Resumo" em cima do cartão, só no computador.
 * acao: o botão de seguir (e textos em volta). No celular fica preso embaixo da tela.
 * as="form" + onSubmit: a tela inteira vira o formulário (Seus dados).
 */
export function FluxoAgendar({
  titulo,
  passo,
  nomeDoPasso,
  onVoltar,
  resumo,
  resumoNoCelular = true,
  tituloResumo,
  acao,
  as: Tag = "div",
  children,
  ...props
}) {
  return (
    <Tag className="fluxo" {...props}>
      <header className="fluxo-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar"
          onClick={onVoltar}
          className="fluxo-voltar"
        />
        <h1 className="fluxo-titulo">{titulo}</h1>
      </header>
      <StepProgress current={passo} total={3} className="fluxo-passos" />
      <p className="fluxo-passo">
        <strong>Passo {passo} de 3</strong> · {nomeDoPasso}
      </p>

      <div className="fluxo-grade">
        <div className="fluxo-conteudo">{children}</div>
        <div className="fluxo-lado">
          {resumo && (
            <section
              aria-label="Resumo"
              className={cn("fluxo-resumo", !resumoNoCelular && "fluxo-so-computador")}
            >
              {tituloResumo && <h2 className="fluxo-resumo-titulo">{tituloResumo}</h2>}
              {resumo}
            </section>
          )}
          <div className="fluxo-acao">{acao}</div>
        </div>
      </div>
    </Tag>
  );
}
