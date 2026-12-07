// CLI-03 — Horário remarcado (só a tela; dados de exemplo do Figma 09)
import { useNavigate, useParams } from "react-router";
import { ResultadoAgendamento } from "@/presentation/components/agendamento/ResultadoAgendamento";
import { Button } from "@/presentation/components/ui/Button";
import { baixarEvento } from "@/presentation/utils/eventoAgenda";
import trocarIcon from "@/presentation/assets/icons/trocar-28.svg";

export default function RemarcadoPage() {
  const { token } = useParams();
  const navigate = useNavigate();

  return (
    <ResultadoAgendamento
      selo={{ icone: trocarIcon, className: "remarcado-estilo", animacao: "mov-gira" }}
      titulo="Horário remarcado."
      texto="O Rafa já foi avisado. O sinal pago continua valendo."
      linhas={[
        { label: "Antes", valor: "Seg 9/11, 17:00", riscado: true },
        { label: "Agora", valor: "Ter 10/11, 18:00" },
        { label: "Serviço", valor: "Corte + barba" },
      ]}
      acoes={
        <>
          <Button className="remarcado-botao" onClick={() => navigate(`/a/${token}`)}>
            Ver meu agendamento
          </Button>
          {/* TODO(CLI-03): gerar o evento para a agenda do celular. */}
          <Button
            variant="texto"
            className="remarcado-botao"
            onClick={() =>
              // TODO(CLI-03): o horário novo vem do back-end.
              baixarEvento({
                titulo: "Corte + barba · Rafa Barber",
                inicio: new Date(2026, 10, 10, 18, 0),
                fim: new Date(2026, 10, 10, 18, 50),
                local: "R. Barão de Jaguara, 1200 · Centro",
              })
            }
          >
            Pôr na agenda do celular
          </Button>
        </>
      }
    />
  );
}
