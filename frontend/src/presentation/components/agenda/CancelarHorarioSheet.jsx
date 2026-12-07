// AG-01 — Confirmar o cancelamento de um horário pelo profissional (segue o "Excluir cliente").
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { useCarregando } from "@/presentation/hooks/useCarregando";

/** cliente: nome; horario: "Hoje, 17:00". onConfirmar: cancelou; onClose: manteve. */
export function CancelarHorarioSheet({ open, onClose, onConfirmar, cliente, horario }) {
  const [carregando, executar] = useCarregando();
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Cancelar este horário?"
      description={`${horario} com ${cliente} volta a ficar livre na agenda. O aviso de cancelamento fica pronto na aba WhatsApp para você enviar.`}
      className="excluir-cliente-folha"
    >
      <div className="excluir-cliente-bloco">
        <Button
          variant="perigo"
          className="excluir-cliente-botao"
          carregando={carregando}
          onClick={() => executar(onConfirmar)}
        >
          Cancelar horário
        </Button>
        <Button variant="secundario" className="excluir-cliente-botao" onClick={onClose}>
          Manter horário
        </Button>
      </div>
    </BottomSheet>
  );
}
