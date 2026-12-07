import { Link } from "react-router";
import { cn } from "@/presentation/utils/cn";
import listaIcon from "@/presentation/assets/icons/lista-18.svg";
import listaAtivaIcon from "@/presentation/assets/icons/lista-18-escuro.svg";
import calendarioIcon from "@/presentation/assets/icons/calendario-18-cinza.svg";
import calendarioAtivoIcon from "@/presentation/assets/icons/calendario-18-preto.svg";

const VISOES = [
  { id: "dia", label: "Dia", to: "/painel" },
  { id: "semana", label: "Semana", to: "/painel/semana" },
  { id: "mes", label: "Mês", to: "/painel/mes" },
];

// O calendário é o modo principal (sem nada na URL); a lista fica em ?ver=lista.
const comModo = (to, modo) => (modo === "lista" ? `${to}?ver=lista` : to);

/**
 * Alternância Dia / Semana / Mês e, ao lado, lista ou calendário (Figma · Agenda).
 * ativa: "dia" | "semana" | "mes". modo: "calendario" (padrão) | "lista" — continua o mesmo ao trocar a visão.
 */
export function VisaoAgenda({ ativa, modo = "calendario" }) {
  const atual = VISOES.find((v) => v.id === ativa);

  return (
    <div className="visao-agenda-linha">
      <nav aria-label="Visão da agenda" className="visao-agenda" data-tour="visao">
        {VISOES.map((visao) => {
          const isAtiva = visao.id === ativa;
          return (
            <Link
              key={visao.id}
              to={comModo(visao.to, modo)}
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

      <nav aria-label="Mostrar como" className="visao-agenda visao-agenda-modo" data-tour="modo">
        {[
          { id: "lista", label: "Lista", icone: listaIcon, ativo: listaAtivaIcon },
          {
            id: "calendario",
            label: "Calendário",
            icone: calendarioIcon,
            ativo: calendarioAtivoIcon,
          },
        ].map((m) => {
          const isAtivo = m.id === modo;
          return (
            <Link
              key={m.id}
              to={comModo(atual.to, m.id)}
              aria-label={m.label}
              aria-current={isAtivo ? "page" : undefined}
              className={cn(
                "visao-agenda-link",
                "visao-agenda-link-2",
                "visao-agenda-modo-link",
                isAtivo ? "visao-agenda-link-is-ativa" : "visao-agenda-link-sem-is-ativa",
              )}
            >
              <img src={isAtivo ? m.ativo : m.icone} alt="" width={18} height={18} />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
