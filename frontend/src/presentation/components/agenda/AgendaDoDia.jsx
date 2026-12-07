import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import { useSituacao } from "@/presentation/hooks/useSituacao";
import { cn } from "@/presentation/utils/cn";
import maisIcon from "@/presentation/assets/icons/mais-16.svg";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

/**
 * Lista de horários do dia: atendimentos marcados e horários livres.
 * itens: { hora, cliente, servico, status } ou { hora, livre: true }.
 * Depois de atendido (ou de faltar), o selo mostra a situação no lugar da confirmação.
 */
export function AgendaDoDia({ itens, onAbrir, onMarcar }) {
  const { situacaoDe, confirmacaoDe } = useSituacao();

  return (
    <ListGroup className="agenda-do-dia-lista mov-lista">
      {itens
        .filter((item) => item.livre || confirmacaoDe(item) !== CONFIRMACAO.CANCELADO)
        .map((item) => {
          if (item.livre) {
            return (
              <div key={item.hora} className="agenda-do-dia-bloco">
                <p className="agenda-do-dia-texto">{item.hora}</p>
                <p className="agenda-do-dia-texto-2">Horário livre</p>
                <button
                  type="button"
                  onClick={() => onMarcar?.(item)}
                  className="agenda-do-dia-botao"
                >
                  <img src={maisIcon} alt="" width={16} height={16} />
                  Marcar
                </button>
              </div>
            );
          }
          const situacao = situacaoDe(item);
          return (
            <button
              key={item.hora}
              type="button"
              onClick={() => onAbrir?.(item)}
              className={cn(
                "agenda-do-dia-botao-2",
                situacao !== ATENDIMENTO.A_ATENDER && "agenda-do-dia-concluido",
              )}
            >
              <p className="agenda-do-dia-texto-3">{item.hora}</p>
              <div className="agenda-do-dia-bloco-2">
                <p className="agenda-do-dia-texto-4">{item.cliente}</p>
                <p className="agenda-do-dia-texto-5">{item.servico}</p>
              </div>
              <StatusBadge
                status={situacao === ATENDIMENTO.A_ATENDER ? confirmacaoDe(item) : situacao}
              />
            </button>
          );
        })}
    </ListGroup>
  );
}
