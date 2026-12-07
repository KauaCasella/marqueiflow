// Painel escuro à esquerda das telas de entrada no computador (Figma · Telas — Profissional (Desktop)
// · 1 · Entrada e cadastro · Painel da marca). No celular não aparece.
// A agenda e o aviso são só ilustração (componente "Vitrine da agenda" do Figma).
import { Link } from "react-router";
import { Logo } from "@/presentation/components/ui/Logo";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import cadeadoIcon from "@/presentation/assets/icons/cadeado-20-claro.svg";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

const HORARIOS = [
  {
    hora: "17:00",
    nome: "Marcos Lima",
    servico: "Corte · 30 min",
    status: CONFIRMACAO.AGUARDANDO_SINAL,
  },
  { hora: "18:00", nome: "Pedro Alves", servico: "Barba · 20 min", status: CONFIRMACAO.CONFIRMADO },
];

function VitrineDaAgenda() {
  return (
    <div className="vitrine" aria-hidden="true">
      <div className="vitrine-cartao">
        <div className="vitrine-data">
          <p className="vitrine-dia">Segunda, 9 de novembro</p>
          <p className="vitrine-hoje">Hoje</p>
        </div>
        <div className="vitrine-lista">
          {HORARIOS.map((h) => (
            <div key={h.hora} className="vitrine-linha">
              <p className="vitrine-hora">{h.hora}</p>
              <div className="vitrine-info">
                <p className="vitrine-nome">{h.nome}</p>
                <p className="vitrine-servico">{h.servico}</p>
              </div>
              <StatusBadge status={h.status} />
            </div>
          ))}
        </div>
      </div>

      <div className="vitrine-aviso">
        <span className="vitrine-aviso-icone">
          m<span className="vitrine-aviso-ponto">.</span>
        </span>
        <div className="vitrine-aviso-texto">
          <p className="vitrine-aviso-topo">
            <span className="vitrine-aviso-app">MarqueiFlow</span>
            <span>agora</span>
          </p>
          <p className="vitrine-aviso-titulo">Novo agendamento: Ana Ribeiro</p>
        </div>
      </div>
    </div>
  );
}

export function PainelDaMarca() {
  return (
    <aside className="painel-da-marca">
      {/* A logo leva de volta para a página inicial (landing), como no celular. */}
      <Link
        to="/"
        aria-label="MarqueiFlow, voltar para a página inicial"
        className="painel-da-marca-link"
      >
        <Logo as="span" className="painel-da-marca-logo" />
      </Link>

      <div className="painel-da-marca-meio">
        <p className="painel-da-marca-frase">Sua agenda cheia, sem ficar trocando mensagem.</p>
        <VitrineDaAgenda />
      </div>

      <div className="painel-da-marca-base">
        <p className="painel-da-marca-seguranca">
          <img src={cadeadoIcon} alt="" width={20} height={20} />
          Seus dados ficam protegidos (LGPD).
        </p>
        <p className="painel-da-marca-copy">© MarqueiFlow · Agenda para profissionais autônomos</p>
      </div>
    </aside>
  );
}
