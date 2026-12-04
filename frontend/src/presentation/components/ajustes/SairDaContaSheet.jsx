// AJ-01 — Modal P7 · Sair da conta (só a tela; Figma · Modais)
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { useCarregando } from "@/presentation/hooks/useCarregando";

/** Pede confirmação antes de sair. onConfirmar: saiu; onClose: ficou na conta. */
export function SairDaContaSheet({ open, onClose, onConfirmar }) {
  // O botão mostra "carregando" um instante antes de concluir.
  const [carregando, executar] = useCarregando();
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Sair da conta?"
      description="Seu link continua no ar e os clientes seguem agendando. Você só precisa entrar de novo para ver a agenda."
    >
      <div className="sair-da-conta-bloco">
        <Button
          variant="perigo"
          className="sair-da-conta-botao"
          carregando={carregando}
          onClick={() => executar(onConfirmar)}
        >
          Sair
        </Button>
        <Button variant="secundario" className="sair-da-conta-botao" onClick={onClose}>
          Voltar
        </Button>
      </div>
    </BottomSheet>
  );
}
