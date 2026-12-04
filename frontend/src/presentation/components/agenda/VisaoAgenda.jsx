import { Link } from "react-router";
import { cn } from "@/presentation/utils/cn";

const VISOES = [
  { id: "dia", label: "Dia", to: "/painel" },
  { id: "semana", label: "Semana", to: "/painel/semana" },
];

/** Alternância Dia / Semana da agenda (controle segmentado). */
export function VisaoAgenda({ ativa }) {
  return (
    <nav aria-label="Visão da agenda" className="visao-agenda">
      {VISOES.map((visao) => {
        const isAtiva = visao.id === ativa;
        return (
          <Link
            key={visao.id}
            to={visao.to}
            aria-current={isAtiva ? "page" : undefined}
            className={cn(
              "visao-agenda-link",
              "visao-agenda-link-2",
              isAtiva ? "visao-agenda-link-is-ativa" : "visao-agenda-link-sem-is-ativa",
            )}
          >
            {visao.label}
          </Link>
        );
      })}
    </nav>
  );
}
