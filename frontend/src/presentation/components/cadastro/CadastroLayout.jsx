import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { StepProgress } from "@/presentation/components/ui/StepProgress";
import { cn } from "@/presentation/utils/cn";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import voltar18 from "@/presentation/assets/icons/voltar-18.svg";
import voltar20 from "@/presentation/assets/icons/voltar-20.svg";

export const TOTAL_PASSOS = 8;

/**
 * Moldura dos passos do cadastro (Figma · Cadastro 1/8 a 8/8): topo, progresso, título,
 * conteúdo e botão fixo embaixo. onBack mostra o botão de voltar (do passo 2 em diante).
 * backIcon: "20" ou "18" — o Figma usa tamanhos diferentes de seta por passo.
 * passoDetalhe: texto depois de "Passo X de 8" (ex.: "opcional").
 * selo: etiqueta laranja acima do título (ex.: "Opcional · grátis com o seu número").
 * acaoSecundaria: { label, onClick, perigo } — botão de texto embaixo do principal
 * (ex.: "Pular por enquanto"; perigo pinta de vermelho, como em "Remover serviço").
 */
export function CadastroLayout({
  passo,
  passoDetalhe,
  selo,
  title,
  description,
  children,
  submitLabel = "Continuar",
  canSubmit = true,
  onSubmit,
  onBack,
  backIcon = "20",
  acaoSecundaria,
  contentClassName,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Campo obrigatório vazio: mostra o erro nele e não vai para o próximo passo.
    if (!validarFormulario(e.currentTarget)) return;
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
          {passoDetalhe && ` · ${passoDetalhe}`}
        </p>
      </header>
      <StepProgress current={passo} total={TOTAL_PASSOS} className="cadastro-layout-passos" />

      <main className={cn("cadastro-layout-conteudo", contentClassName)}>
        <div className="cadastro-layout-bloco-2">
          {selo && <p className="cadastro-layout-selo">{selo}</p>}
          <h1 className="cadastro-layout-titulo">{title}</h1>
          {description && <p className="cadastro-layout-texto-2">{description}</p>}
        </div>
        {children}
      </main>

      <footer className="cadastro-layout-rodape">
        <Button type="submit" className="cadastro-layout-botao" disabled={!canSubmit}>
          {submitLabel}
        </Button>
        {acaoSecundaria && (
          <Button
            variant="texto"
            className={cn(
              "cadastro-layout-botao-2",
              acaoSecundaria.perigo && "cadastro-layout-botao-perigo",
            )}
            onClick={acaoSecundaria.onClick}
          >
            {acaoSecundaria.label}
          </Button>
        )}
      </footer>
    </form>
  );
}

/** Texto pequeno de observação no fim do conteúdo (ex.: "Os preços são sugestões..."). */
export function CadastroNota({ children }) {
  return <p className="cadastro-nota">{children}</p>;
}
