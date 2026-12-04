import { BarraDeAbas } from "@/presentation/components/painel/BarraDeAbas";
import { MenuLateral } from "@/presentation/components/painel/MenuLateral";
import { cn } from "@/presentation/utils/cn";

/**
 * Moldura das telas do painel. No celular: conteúdo rolável e a barra de abas embaixo.
 * No computador (a partir de 1024 px): menu lateral fixo à esquerda e o conteúdo ao lado.
 * className: ajustes do conteúdo (ex.: outro espaçamento entre blocos).
 */
export function PainelLayout({ aba, className, children }) {
  return (
    <div className="painel-layout">
      <MenuLateral ativa={aba} />
      <main className={cn("painel-layout-conteudo", className)}>{children}</main>
      <BarraDeAbas ativa={aba} />
    </div>
  );
}
