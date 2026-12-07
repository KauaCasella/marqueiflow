// Os três estados de qualquer parte da tela que vem da API: carregando, erro e vazio.
// Usar junto com useDados (application/useDados.js):
//   <EstadoDaTela carregando={carregando} erro={erro} onTentarDeNovo={recarregar}
//     vazio={dados?.length === 0} textoVazio="Nenhum cliente ainda.">
//     ...a lista...
//   </EstadoDaTela>
import { Button } from "@/presentation/components/ui/Button";
import { cn } from "@/presentation/utils/cn";
import infoIcon from "@/presentation/assets/icons/info-18.svg";

/**
 * linhas: quantas linhas cinzas aparecem enquanto carrega.
 * Erro de conexão (status 0) ou do servidor mostra a mensagem e "Tentar de novo".
 */
export function EstadoDaTela({
  carregando,
  erro,
  onTentarDeNovo,
  vazio = false,
  textoVazio = "Nada por aqui ainda.",
  linhas = 4,
  className,
  children,
}) {
  if (carregando) {
    return (
      <div className={cn("estado-carregando", className)} role="status" aria-label="Carregando">
        {Array.from({ length: linhas }, (_, i) => (
          <span key={i} className="estado-carregando-linha" />
        ))}
      </div>
    );
  }

  if (erro) {
    return (
      <div className={cn("estado-erro", className)} role="alert">
        <img src={infoIcon} alt="" width={18} height={18} />
        <p className="estado-erro-texto">
          {erro.message || "Não foi possível carregar. Tente de novo."}
        </p>
        {onTentarDeNovo && (
          <Button variant="secundario" className="estado-erro-botao" onClick={onTentarDeNovo}>
            Tentar de novo
          </Button>
        )}
      </div>
    );
  }

  if (vazio) {
    return <p className={cn("estado-vazio", className)}>{textoVazio}</p>;
  }

  return children;
}
