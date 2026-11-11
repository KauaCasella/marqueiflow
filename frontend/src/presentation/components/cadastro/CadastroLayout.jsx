import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { StepProgress } from "@/presentation/components/ui/StepProgress";
import { cn } from "@/presentation/utils/cn";
import voltar18 from "@/presentation/assets/icons/voltar-18.svg";
import voltar20 from "@/presentation/assets/icons/voltar-20.svg";

export const TOTAL_PASSOS = 4;

/**
 * Moldura dos passos do cadastro (ONB-01..05): topo, progresso, título,
 * conteúdo e botão fixo embaixo. onBack mostra o botão de voltar (do passo 2 em diante).
 * backIcon: "20" ou "18" — o Figma usa tamanhos diferentes de seta por passo.
 */
export function CadastroLayout({
  passo,
  title,
  description,
  children,
  submitLabel = "Continuar",
  canSubmit = true,
  onSubmit,
  onBack,
  backIcon = "20",
  contentClassName,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="cadastro-layout">
      <header className="cadastro-layout-cabecalho">
        <div className="cadastro-layout-bloco">
          {onBack && (
            <IconButton
              icon={backIcon === "18" ? voltar18 : voltar20}
              iconSize={Number(backIcon)}
              label="Voltar"
              onClick={onBack}
            />
          )}
        </div>
        <p className="cadastro-layout-texto">
          Passo {passo} de {TOTAL_PASSOS}
        </p>
      </header>
      <StepProgress current={passo} total={TOTAL_PASSOS} className="cadastro-layout-passos" />

      <main className={cn("cadastro-layout-conteudo", contentClassName)}>
        <div className="cadastro-layout-bloco-2">
          <h1 className="cadastro-layout-titulo">{title}</h1>
          {description && <p className="cadastro-layout-texto-2">{description}</p>}
        </div>
        {children}
      </main>

      <footer className="cadastro-layout-rodape">
        <Button type="submit" className="cadastro-layout-botao" disabled={!canSubmit}>
          {submitLabel}
        </Button>
      </footer>
    </form>
  );
}
