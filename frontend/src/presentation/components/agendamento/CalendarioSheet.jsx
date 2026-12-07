// C7 — Escolher data (calendário). Abre pelo "Ver calendário" da escolha de horário.
// Dias com horário livre têm borda; fechados, lotados ou que já passaram ficam apagados.
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { cn } from "@/presentation/utils/cn";
import setaEsquerda from "@/presentation/assets/icons/seta-esquerda-16.svg";
import setaDireita from "@/presentation/assets/icons/seta-direita-16.svg";
import { DIAS, DIAS_NO_MES, diaAberto, semanaDoDia } from "./agendarExemplo";

const CABECALHO = ["D", "S", "T", "Q", "Q", "S", "S"];

/**
 * value: id do dia escolhido na tela; onEscolher(id): tocou em "Ver horários de...".
 * diaLotado: id de um dia sem horário (aparece apagado). Para recomeçar a escolha, mude a key ao abrir.
 */
export function CalendarioSheet({ open, onClose, value, onEscolher, diaLotado }) {
  const [escolhido, setEscolhido] = useState(value);
  const livre = (dia) => diaAberto(dia) && String(dia) !== diaLotado;
  const dia = DIAS.find((d) => d.id === escolhido);
  // Espaços antes do dia 1, para ele cair no dia da semana certo.
  const vazios = semanaDoDia(1);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Escolha a data"
      description="Os dias com horário livre estão com borda."
      className="calendario-folha"
    >
      <div className="calendario-topo">
        <p className="calendario-mes">Novembro 2026</p>
        {/* TODO(BOOK-01): outros meses quando houver back-end. */}
        <div className="calendario-setas">
          <IconButton icon={setaEsquerda} iconSize={16} label="Mês anterior" disabled />
          <IconButton icon={setaDireita} iconSize={16} label="Próximo mês" disabled />
        </div>
      </div>

      <div className="calendario-grade" role="grid" aria-label="Novembro 2026">
        {CABECALHO.map((letra, i) => (
          <span key={i} className="calendario-semana" aria-hidden="true">
            {letra}
          </span>
        ))}
        {Array.from({ length: vazios }, (_, i) => (
          <span key={`vazio-${i}`} />
        ))}
        {Array.from({ length: DIAS_NO_MES }, (_, i) => i + 1).map((n) => {
          const id = String(n);
          const ativo = id === escolhido;
          return (
            <button
              key={n}
              type="button"
              disabled={!livre(n)}
              aria-pressed={ativo}
              aria-label={`${n} de novembro${livre(n) ? "" : ", sem horário"}`}
              onClick={() => setEscolhido(id)}
              className={cn(
                "calendario-dia",
                ativo ? "calendario-dia-ativo" : livre(n) && "calendario-dia-livre",
              )}
            >
              {n}
            </button>
          );
        })}
      </div>

      <div className="calendario-legenda" aria-hidden="true">
        <span>
          <i className="calendario-bolinha calendario-bolinha-livre" />
          Com horário livre
        </span>
        <span>
          <i className="calendario-bolinha" />
          Fechado ou lotado
        </span>
      </div>

      <Button className="calendario-botao" disabled={!dia} onClick={() => onEscolher(escolhido)}>
        {dia ? `Ver horários de ${dia.semana.toLowerCase()}, ${dia.dia}/11` : "Escolha um dia"}
      </Button>
    </BottomSheet>
  );
}
