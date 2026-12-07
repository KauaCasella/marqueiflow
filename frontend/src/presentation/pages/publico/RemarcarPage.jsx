// CLI-03 (celular e computador: os dias à esquerda, o horário atual e o botão à direita) — Remarcar (só a tela; dados de exemplo do Figma)
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { SeletorDias } from "@/presentation/components/agendamento/SeletorDias";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

// Exemplo até existir back-end.
const DIAS = [
  { id: "9", semana: "Seg", dia: 9, curto: "seg 9/11" },
  { id: "10", semana: "Ter", dia: 10, curto: "ter 10/11" },
  { id: "11", semana: "Qua", dia: 11, curto: "qua 11/11" },
  { id: "12", semana: "Qui", dia: 12, curto: "qui 12/11" },
  { id: "13", semana: "Sex", dia: 13, curto: "sex 13/11" },
  { id: "14", semana: "Sáb", dia: 14, curto: "sáb 14/11" },
];

const PERIODOS = [
  {
    id: "manha",
    titulo: "Manhã",
    horarios: [
      { hora: "09:00" },
      { hora: "09:30", ocupado: true },
      { hora: "10:30" },
      { hora: "11:00" },
    ],
  },
  {
    id: "tarde",
    titulo: "Tarde",
    horarios: [
      { hora: "16:00" },
      { hora: "17:00", ocupado: true },
      { hora: "18:00" },
      { hora: "18:30" },
    ],
  },
];

export default function RemarcarPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [dia, setDia] = useState("10");
  const [hora, setHora] = useState("18:00");

  const diaEscolhido = DIAS.find((d) => d.id === dia);
  const voltar = () => navigate(`/a/${token}`);

  return (
    <div className="remarcar">
      <header className="remarcar-cabecalho">
        <IconButton icon={voltarIcon} iconSize={18} label="Voltar" onClick={voltar} />
        <h1 className="remarcar-titulo">Remarcar</h1>
      </header>

      <main className="remarcar-conteudo">
        <div className="remarcar-escolha">
          <div className="remarcar-bloco">
            <h2 className="remarcar-subtitulo">Novembro</h2>
            <p className="remarcar-texto-3">Próximos 14 dias</p>
          </div>

          <SeletorDias dias={DIAS} value={dia} onChange={setDia} />

          {PERIODOS.map((p) => (
            <section key={`${dia}-${p.id}`} className="remarcar-secao-2">
              <h2 className="remarcar-subtitulo">{p.titulo}</h2>
              <div className="remarcar-bloco-2 mov-lista">
                {p.horarios.map((h) => (
                  <TimeSlot
                    key={h.hora}
                    time={h.hora}
                    className="remarcar-horario"
                    state={h.ocupado ? "indisponivel" : h.hora === hora ? "selecionado" : "livre"}
                    onSelect={() => setHora(h.hora)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* No computador, à direita: o horário atual e o botão de trocar. */}
        <div className="remarcar-lado">
          <section className="remarcar-secao">
            <p className="remarcar-texto">
              Atual:
              <span className="remarcar-rotulo">Seg 9/11, 17:00</span>
            </p>
            <p className="remarcar-texto-2">Corte + barba · 50 min</p>
          </section>
          <div className="remarcar-rodape">
            <p className="remarcar-texto-4">
              O Rafa recebe um aviso. O sinal pago continua valendo.
            </p>
            <Button className="remarcar-horario" onClick={() => navigate(`/a/${token}/remarcado`)}>
              <span key={`${dia}-${hora}`} className="troca-suave">
                Trocar para {diaEscolhido.curto}, {hora}
              </span>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
