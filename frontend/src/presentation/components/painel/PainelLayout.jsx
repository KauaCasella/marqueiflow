import { useState } from "react";
import { BarraDeAbas } from "@/presentation/components/painel/BarraDeAbas";
import { MenuLateral } from "@/presentation/components/painel/MenuLateral";
import { ListaNotificacoes } from "@/presentation/components/agenda/ListaNotificacoes";
import { PainelCalendario } from "@/presentation/components/agenda/PainelCalendario";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { cn } from "@/presentation/utils/cn";

/**
 * Moldura das telas do painel. No celular: conteúdo rolável e a barra de abas embaixo.
 * No computador (a partir de 1024 px): menu lateral fixo à esquerda e o conteúdo ao lado.
 * calendario: mostra o painel do calendário à direita (telas da agenda, só no computador).
 * semAbas: esconde a barra de abas do celular (telas que abrem por cima, como Notificações).
 * className: ajustes do conteúdo (ex.: outro espaçamento entre blocos).
 *
 * O sino do menu lateral abre as notificações numa gaveta à direita (no celular o sino do topo
 * da agenda leva para a tela /painel/notificacoes).
 */
export function PainelLayout({ aba, calendario = false, semAbas = false, className, children }) {
  const [notificacoes, setNotificacoes] = useState(false);

  return (
    <div className="painel-layout">
      <MenuLateral ativa={aba} onNotificacoes={() => setNotificacoes(true)} />
      <main className={cn("painel-layout-conteudo", className)}>{children}</main>
      {calendario && <PainelCalendario />}
      {!semAbas && <BarraDeAbas ativa={aba} />}
      <BottomSheet
        open={notificacoes}
        onClose={() => setNotificacoes(false)}
        title="Notificações"
        className="folha-gaveta"
      >
        <ListaNotificacoes />
      </BottomSheet>
    </div>
  );
}
