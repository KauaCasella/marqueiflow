// BOOK-01 — Escolher horário (só a tela; dados de exemplo do Figma 02 e 11)
// /:slug/agendar mostra os horários; com ?estado=lotado, o dia de hoje aparece lotado.
import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { SeletorDias } from "@/presentation/components/agendamento/SeletorDias";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { StepProgress } from "@/presentation/components/ui/StepProgress";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

// Exemplo até existir back-end.
const DIAS = [
  { id: "9", semana: "Seg", dia: 9, curto: "Seg 9/11" },
  { id: "10", semana: "Ter", dia: 10, curto: "Ter 10/11" },
  { id: "11", semana: "Qua", dia: 11, curto: "Qua 11/11" },
  { id: "12", semana: "Qui", dia: 12, curto: "Qui 12/11" },
  { id: "13", semana: "Sex", dia: 13, curto: "Sex 13/11" },
  { id: "14", semana: "Sáb", dia: 14, curto: "Sáb 14/11" },
];

const PERIODOS = [
  {
    id: "tarde",
    titulo: "Tarde",
    horarios: [
      { hora: "16:30" },
      { hora: "17:00" },
      { hora: "17:30", ocupado: true },
      { hora: "18:00" },
    ],
  },
  {
    id: "noite",
    titulo: "Noite",
    horarios: [
      { hora: "18:30" },
      { hora: "19:00", ocupado: true },
      { hora: "19:30", ocupado: true },
      { hora: "20:00", ocupado: true },
    ],
  },
];

export default function EscolherHorarioPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [dia, setDia] = useState("9");
  const [hora, setHora] = useState("17:00");

  // Exemplo do Figma 11: com ?estado=lotado, a segunda (9) aparece sem horários.
  const diaLotado = params.get("estado") === "lotado" ? "9" : null;
  const lotado = dia === diaLotado;
  const semHora = lotado || !hora;
  const diaEscolhido = DIAS.find((d) => d.id === dia);

  return (
    <div className="escolher-horario">
      <header className="escolher-horario-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar"
          onClick={() => navigate(`/${slug}`)}
          className="escolher-horario-botao-icone"
        />
        <h1 className="escolher-horario-titulo">Escolha o horário</h1>
      </header>
      <StepProgress current={1} total={3} className="escolher-horario-passos" />

      <main className="escolher-horario-conteudo">
        <ListGroup>
          <ListRow
            rowClassName="escolher-horario-linha-linha"
            title="Corte + barba"
            description="50 min · Rafa Barber"
            trailing="R$ 60"
          />
        </ListGroup>

        <div className="escolher-horario-bloco">
          <h2 className="escolher-horario-subtitulo">Novembro</h2>
          <p className="escolher-horario-texto">Próximos 14 dias</p>
        </div>

        <SeletorDias dias={DIAS} value={dia} onChange={setDia} />

        {lotado ? (
          <section className="escolher-horario-secao mov-entra">
            <h2 className="escolher-horario-subtitulo-2">Hoje está lotado.</h2>
            <p className="escolher-horario-texto-2">
              O próximo horário livre para Corte + barba é amanhã, ter 10/11, às 09:00.
            </p>
            <Button
              variant="secundario"
              className="escolher-horario-botao mov-pulso"
              onClick={() => {
                setDia("10");
                setHora(null);
              }}
            >
              Ver terça, 10/11
            </Button>
          </section>
        ) : (
          <>
            {PERIODOS.map((p) => (
              <section key={`${dia}-${p.id}`} className="escolher-horario-secao-2">
                <h2 className="escolher-horario-subtitulo">{p.titulo}</h2>
                {/* Os horários do dia entram em sequência (de novo a cada dia escolhido). */}
                <div className="escolher-horario-bloco-2 mov-lista">
                  {p.horarios.map((h) => (
                    <TimeSlot
                      key={h.hora}
                      time={h.hora}
                      className="escolher-horario-botao"
                      state={h.ocupado ? "indisponivel" : h.hora === hora ? "selecionado" : "livre"}
                      onSelect={() => setHora(h.hora)}
                    />
                  ))}
                </div>
              </section>
            ))}

            <p className="escolher-horario-texto-3">
              Só aparecem horários livres para os 50 min deste serviço.
            </p>
          </>
        )}
      </main>

      <footer className="escolher-horario-rodape">
        <Button
          className="escolher-horario-botao-2"
          disabled={semHora}
          onClick={() => navigate(`/${slug}/agendar/dados`)}
        >
          <span key={semHora ? "sem" : `${dia}-${hora}`} className="troca-suave">
            {semHora ? "Escolha um horário" : `Continuar · ${diaEscolhido.curto}, ${hora}`}
          </span>
        </Button>
      </footer>
    </div>
  );
}
