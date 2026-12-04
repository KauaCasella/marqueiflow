import { Link } from "react-router";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

/**
 * Dias da semana com a ocupação de cada um.
 * dias: { id, semana, dia, ocupados, total, hoje?, aviso?, fechado? }.
 * Tocar no dia abre a agenda dele; o de hoje abre a Agenda de hoje.
 * aviso: texto em laranja (ex.: "Quase lotado"); a barra também fica laranja.
 */
export function SemanaDias({ dias }) {
  return (
    <ListGroup
      dividerClassName="semana-dias-lista-divisoria"
      className="semana-dias-lista mov-lista"
    >
      {dias.map((d) => (
        <Link
          key={d.id}
          to={d.hoje ? "/painel" : `/painel/semana/${d.dia}`}
          className="semana-dias-link"
        >
          <span
            className={cn(
              "semana-dias-rotulo",
              d.hoje ? "semana-dias-rotulo-hoje" : "semana-dias-rotulo-sem-hoje",
            )}
          >
            <span
              className={cn(
                "semana-dias-rotulo-2",
                d.hoje ? "semana-dias-rotulo-hoje-2" : "semana-dias-rotulo-sem-hoje-2",
              )}
            >
              {d.semana}
            </span>
            <span
              className={cn(
                "semana-dias-rotulo-3",
                d.hoje ? "semana-dias-rotulo-hoje-3" : "semana-dias-rotulo-sem-hoje-3",
              )}
            >
              {d.dia}
            </span>
          </span>

          {d.fechado ? (
            <span className="semana-dias-rotulo-4">Fechado</span>
          ) : (
            <span className="semana-dias-rotulo-5">
              <span className="semana-dias-rotulo-6">
                {d.ocupados} de {d.total} horários
              </span>
              <span className="semana-dias-rotulo-7">
                <span
                  className={cn(
                    "semana-dias-rotulo-8",
                    d.aviso ? "semana-dias-rotulo-aviso" : "semana-dias-rotulo-hoje",
                  )}
                  style={{ width: `${(d.ocupados / d.total) * 100}%` }}
                />
              </span>
            </span>
          )}

          {d.aviso && <span className="semana-dias-rotulo-9">{d.aviso}</span>}
          <img src={setaIcon} alt="" width={16} height={16} className="semana-dias-imagem" />
        </Link>
      ))}
    </ListGroup>
  );
}
