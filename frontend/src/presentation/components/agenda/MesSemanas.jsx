// 10d — Mês em lista: a ocupação de cada semana (só a tela; exemplos do Figma).
// Tocar numa semana abre a Semana (só há exemplos de 2 a 22 de novembro).
import { ehDono, parteDoProfissional } from "@/presentation/utils/minhaAgenda";
import { Link } from "react-router";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";
import { MES_SEMANAS } from "./calendarioExemplo";

export function MesSemanas() {
  return (
    <ListGroup dividerClassName="mes-semanas-divisoria" className="mes-semanas mov-lista">
      {MES_SEMANAS.map((semana) => {
        // Profissional: a parte dele dos horários ocupados.
        const s = {
          ...semana,
          ocupados: parteDoProfissional(semana.ocupados),
          valor: ehDono() ? semana.valor : undefined,
        };
        const vazia = s.ocupados === 0;
        return (
          <Link key={s.id} to="/painel/semana" className="mes-semanas-linha">
            <span className={cn("mes-semanas-datas", s.atual && "mes-semanas-datas-atual")}>
              <span className="mes-semanas-inicio">{s.inicio}</span>
              <span className="mes-semanas-fim">{s.fim}</span>
            </span>
            <span className="mes-semanas-meio">
              <span className="mes-semanas-topo">
                <span className={cn("mes-semanas-ocupacao", vazia && "mes-semanas-vazia")}>
                  {vazia ? "Nenhum agendamento ainda" : `${s.ocupados} de ${s.total} horários`}
                </span>
                <span className="mes-semanas-valor">{s.valor ?? "—"}</span>
              </span>
              <span className="mes-semanas-barra">
                <span
                  className={cn("mes-semanas-barra-cheia", s.passou && "mes-semanas-barra-passou")}
                  style={{ width: `${(s.ocupados / s.total) * 100}%` }}
                />
              </span>
            </span>
            <img src={setaIcon} alt="" width={16} height={16} />
          </Link>
        );
      })}
    </ListGroup>
  );
}
