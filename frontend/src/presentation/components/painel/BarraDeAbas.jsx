import { Link } from "react-router";
import { abasDoPainel } from "@/presentation/components/painel/abasPainel";
import { cn } from "@/presentation/utils/cn";

/** Barra de abas do painel do profissional, fixa no rodapé (celular; no computador vira o menu lateral). */
export function BarraDeAbas({ ativa }) {
  return (
    <nav aria-label="Painel" className="barra-de-abas" data-tour="abas">
      {abasDoPainel().map((aba) => {
        const isAtiva = aba.id === ativa;
        return (
          <Link
            key={aba.id}
            to={aba.to}
            aria-current={isAtiva ? "page" : undefined}
            className="barra-de-abas-link"
          >
            <img src={isAtiva ? aba.iconeAtivo : aba.icone} alt="" width={22} height={22} />
            <span
              className={cn(
                "barra-de-abas-rotulo",
                isAtiva ? "barra-de-abas-rotulo-is-ativa" : "barra-de-abas-rotulo-sem-is-ativa",
              )}
            >
              {aba.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
