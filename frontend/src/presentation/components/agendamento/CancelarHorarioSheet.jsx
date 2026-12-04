// CLI-04 — Modal C1 · Cancelar horário (só a tela; dados de exemplo do Figma)
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { useCarregando } from "@/presentation/hooks/useCarregando";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18-cinza.svg";

// Exemplo até existir back-end.
const RESUMO = [
  { label: "Serviço", valor: "Corte + barba" },
  { label: "Quando", valor: "Seg 9/11, 17:00" },
  { label: "Sinal pago", valor: "R$ 18" },
];

/** Pede confirmação antes de cancelar. onConfirmar: cancelou; onClose: manteve o horário. */
export function CancelarHorarioSheet({ open, onClose, onConfirmar }) {
  // O botão mostra "carregando" um instante antes de concluir.
  const [carregando, executar] = useCarregando();
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Cancelar este horário?"
      description="O horário volta para a agenda do Rafa e ele recebe um aviso."
      className="cancelar-horario-folha"
    >
      <section className="cancelar-horario-secao">
        {RESUMO.map((r) => (
          <p key={r.label} className="cancelar-horario-texto">
            <span className="cancelar-horario-rotulo">{r.label}</span>
            <span className="cancelar-horario-rotulo-2">{r.valor}</span>
          </p>
        ))}
      </section>

      <section className="cancelar-horario-secao-2">
        <img src={whatsappIcon} alt="" width={18} height={18} className="cancelar-horario-imagem" />
        <p className="cancelar-horario-texto-2">
          Sobre o sinal, vale o combinado com o Rafa. Na dúvida, fale com ele antes de cancelar.
        </p>
      </section>

      <div className="cancelar-horario-bloco">
        <Button
          variant="perigo"
          className="cancelar-horario-botao"
          carregando={carregando}
          onClick={() => executar(onConfirmar)}
        >
          Cancelar horário
        </Button>
        <Button variant="secundario" className="cancelar-horario-botao" onClick={onClose}>
          Manter horário
        </Button>
      </div>
    </BottomSheet>
  );
}
