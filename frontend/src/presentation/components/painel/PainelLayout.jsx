import { BarraDeAbas } from "@/presentation/components/painel/BarraDeAbas";
import { cn } from "@/presentation/utils/cn";

/**
 * Moldura das telas do painel: conteúdo rolável e a barra de abas embaixo.
 * className: ajustes do conteúdo (ex.: outro espaçamento entre blocos).
 */
export function PainelLayout({ aba, className, children }) {
  return (
    <div className="painel-layout">
      <main className={cn("painel-layout-conteudo", className)}>{children}</main>
      <BarraDeAbas ativa={aba} />
    </div>
  );
}
