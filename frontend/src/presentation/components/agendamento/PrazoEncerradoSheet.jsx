// CLI-02 — Modal C2 · Prazo para cancelar encerrado (só a tela; texto do Figma)
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";

/** Avisa que faltam menos de 2h e oferece falar com o profissional. */
export function PrazoEncerradoSheet({ open, onClose }) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Faltam menos de 2 horas"
      description="Por aqui não dá mais para cancelar ou remarcar este horário. Fale direto com o Rafa — ele pode liberar."
      className="prazo-encerrado-folha"
    >
      <div className="prazo-encerrado-bloco">
        {/* TODO(CLI-02): WhatsApp do profissional. */}
        <Button className="prazo-encerrado-botao">Falar com o Rafa no WhatsApp</Button>
        <Button variant="texto" className="prazo-encerrado-botao" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </BottomSheet>
  );
}
