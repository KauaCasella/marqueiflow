// CLT-02 — Confirmar exclusão de cliente (segue o "Excluir serviço")
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { useCarregando } from "@/presentation/hooks/useCarregando";

/**
 * Pede confirmação antes de excluir um cliente: diz o nome e o que se perde.
 * nome: o cliente; onConfirmar: excluiu; onClose: manteve.
 */
export function ExcluirClienteSheet({ open, onClose, onConfirmar, nome }) {
  // O botão mostra "carregando" um instante antes de concluir.
  const [carregando, executar] = useCarregando();
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Excluir este cliente?"
      description={`${nome} sai da sua lista, com o histórico de visitas e as anotações. Não dá para desfazer. Horários já marcados continuam na agenda.`}
      className="excluir-cliente-folha"
    >
      <div className="excluir-cliente-bloco">
        <Button
          variant="perigo"
          className="excluir-cliente-botao"
          carregando={carregando}
          onClick={() => executar(onConfirmar)}
        >
          Excluir cliente
        </Button>
        <Button variant="secundario" className="excluir-cliente-botao" onClick={onClose}>
          Manter cliente
        </Button>
      </div>
    </BottomSheet>
  );
}
