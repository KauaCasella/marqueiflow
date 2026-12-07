// CLI-01 — Meus horários (só a tela; dados de exemplo do Figma)
import { Link } from "react-router";
import { LinksLegais } from "@/presentation/components/legal/LinksLegais";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18-cinza.svg";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

// Exemplo até existir back-end (no app, vem do que ficou salvo neste celular).
const PROXIMO = {
  token: "exemplo",
  semana: "SEG",
  dia: 9,
  titulo: "17:00 · Corte + barba",
  onde: "Rafa Barber · Centro",
  status: CONFIRMACAO.CONFIRMADO,
};

const ANTERIORES = [
  { id: "1", servico: "Corte", quando: "12 out · Rafa Barber", slug: "rafabarber" },
  { id: "2", servico: "Corte + barba", quando: "14 set · Rafa Barber", slug: "rafabarber" },
];

export default function MeusHorariosPage() {
  return (
    <div className="meus-horarios">
      <main className="meus-horarios-conteudo mov-lista">
        <header className="meus-horarios-cabecalho">
          <h1 className="meus-horarios-titulo">Meus horários</h1>
          <p className="meus-horarios-texto">Salvos neste celular. Sem senha.</p>
        </header>

        <h2 className="meus-horarios-subtitulo">Próximo</h2>
        <ListGroup>
          <Link to={`/a/${PROXIMO.token}`} className="meus-horarios-link">
            <span className="meus-horarios-rotulo">
              <span className="meus-horarios-rotulo-2">{PROXIMO.semana}</span>
              <span className="meus-horarios-rotulo-3">{PROXIMO.dia}</span>
            </span>
            <span className="meus-horarios-rotulo-4">
              <span className="meus-horarios-rotulo-5">{PROXIMO.titulo}</span>
              <span className="meus-horarios-rotulo-6">{PROXIMO.onde}</span>
              <StatusBadge status={PROXIMO.status} />
            </span>
            <img src={setaIcon} alt="" width={16} height={16} className="meus-horarios-imagem" />
          </Link>
        </ListGroup>

        <h2 className="meus-horarios-subtitulo">Anteriores</h2>
        <ListGroup inset>
          {ANTERIORES.map((a) => (
            <div key={a.id} className="meus-horarios-bloco">
              <div className="meus-horarios-bloco-2">
                <p className="meus-horarios-texto-2">{a.servico}</p>
                <p className="meus-horarios-rotulo-6">{a.quando}</p>
              </div>
              <Link to={`/${a.slug}/agendar`} className="meus-horarios-link-2">
                Agendar de novo
              </Link>
            </div>
          ))}
        </ListGroup>

        <section className="meus-horarios-secao">
          <img src={whatsappIcon} alt="" width={18} height={18} className="meus-horarios-imagem" />
          <p className="meus-horarios-texto-3">
            Trocou de celular? Peça o link do seu horário ao profissional pelo WhatsApp.
          </p>
        </section>
      </main>

      <footer className="meus-horarios-rodape">
        <LinksLegais />
      </footer>
    </div>
  );
}
