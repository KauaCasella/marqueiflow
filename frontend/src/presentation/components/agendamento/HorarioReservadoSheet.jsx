// BOOK-03 — Modal C3 · Horário acabou de ser reservado (só a tela; dados de exemplo do Figma)
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";

// Exemplo até existir back-end.
const LIVRES = ["17:30", "18:00", "18:30"];

/**
 * Avisa que outra pessoa pegou o horário e oferece os próximos livres.
 * onFicar(hora): ficou com outro horário; onOutrosDias: voltar para escolher outro dia.
 */
export function HorarioReservadoSheet({ open, onClose, onFicar, onOutrosDias }) {
  const [hora, setHora] = useState("18:00");

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Esse horário acabou de ser reservado"
      description="Alguém confirmou 17:00 antes de você. Estes ainda estão livres hoje:"
      className="horario-reservado-folha"
      semFechar
    >
      <div className="horario-reservado-bloco">
        {LIVRES.map((h) => (
          <TimeSlot
            key={h}
            time={h}
            className="horario-reservado-horario"
            state={h === hora ? "selecionado" : "livre"}
            onSelect={() => setHora(h)}
          />
        ))}
      </div>

      <div className="horario-reservado-bloco-2">
        <Button className="horario-reservado-horario" onClick={() => onFicar(hora)}>
          Ficar com {hora}
        </Button>
        <Button variant="texto" className="horario-reservado-horario" onClick={onOutrosDias}>
          Ver outros dias
        </Button>
      </div>
    </BottomSheet>
  );
}
