import { cn } from "@/presentation/utils/cn";
const variants = {
  primario: "botao-primario",
  secundario: "botao-secundario",
  texto: "botao-texto",
  perigo: "botao-perigo",
  destaque: "botao-destaque",
};
/**
 * Botão base. Primário: uma ação por tela. Perigo: ação que desfaz algo (ex.: cancelar).
 * Destaque: laranja, só sobre fundo escuro (ex.: cartão "Grátis." da landing).
 * as: troca o elemento (ex.: as={Link} to="/entrar" para um link com cara de botão).
 * carregando: mostra o anel girando no lugar do texto, sem mudar a largura, e não aceita toque.
 */
export function Button({
  variant = "primario",
  className,
  as: Tag = "button",
  type,
  carregando = false,
  disabled,
  children,
  ...props
}) {
  return (
    <Tag
      type={Tag === "button" ? (type ?? "button") : type}
      className={cn("botao", variants[variant], className)}
      disabled={Tag === "button" ? disabled || carregando : disabled}
      aria-busy={carregando || undefined}
      {...props}
    >
      {carregando ? (
        <>
          {/* O texto continua ali, invisível, para o botão não mudar de largura. */}
          <span className="botao-conteudo-oculto">{children}</span>
          <span className="botao-carregando" aria-hidden="true" />
        </>
      ) : (
        children
      )}
    </Tag>
  );
}
