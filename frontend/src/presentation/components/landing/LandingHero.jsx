import { Link } from "react-router";
import { Button } from "@/presentation/components/ui/Button";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";
import fotoProfissional from "@/presentation/assets/images/landing/hero-profissional.jpg";
import checkIcon from "@/presentation/assets/icons/check-14-verde.svg";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18-verde.svg";
import { linkDaPagina } from "@/domain/linkPublico";

// Exemplo ilustrativo do link do cliente (Figma · Landing v2).
const HORARIOS = [
  { hora: "16:00", estado: "indisponivel" },
  { hora: "16:30", estado: "livre" },
  { hora: "17:00", estado: "selecionado" },
  { hora: "17:30", estado: "livre" },
  { hora: "18:00", estado: "indisponivel" },
  { hora: "18:30", estado: "livre" },
];

const GARANTIAS = ["Cliente não baixa app", "Sinal via Pix", "Lembrete no WhatsApp"];

/** Item com o check verde (usado na chamada principal e na chamada final). */
export function LandingGarantias({ itens, className }) {
  return (
    <ul className={className ? `landing-garantias ${className}` : "landing-garantias"}>
      {itens.map((g) => (
        <li key={g} className="landing-garantia">
          <span className="landing-garantia-check">
            <img src={checkIcon} alt="" width={14} height={14} />
          </span>
          {g}
        </li>
      ))}
    </ul>
  );
}

/**
 * Chamada principal: título, texto, botão de criar e a vitrine (foto de uma profissional, o
 * celular do cliente marcando e dois avisos). A vitrine é só ilustração.
 */
export function LandingHero() {
  return (
    <section className="landing-hero">
      <div className="landing-hero-texto">
        {/* Cada parte entra subindo, uma depois da outra (--i dá a ordem). */}
        <p className="landing-hero-selo landing-entra" style={{ "--i": 0 }}>
          Agenda online para autônomos
        </p>
        <h1 className="landing-hero-titulo landing-entra" style={{ "--i": 1 }}>
          Sua agenda cheia,{" "}
          <span className="landing-hero-destaque">sem ficar trocando mensagem.</span>
        </h1>
        <p className="landing-hero-subtitulo landing-entra" style={{ "--i": 2 }}>
          Seu cliente marca sozinho pelo link, paga o sinal no Pix e recebe o lembrete no WhatsApp.
          Você só aparece para atender.
        </p>
        <div className="landing-hero-acao landing-entra" style={{ "--i": 3 }}>
          <Button as={Link} to="/criar-conta" className="landing-hero-botao">
            Criar minha agenda grátis
          </Button>
          <p className="landing-hero-nota">Grátis, sem mensalidade e sem cartão.</p>
        </div>
        <div className="landing-entra" style={{ "--i": 4 }}>
          <LandingGarantias itens={GARANTIAS} />
        </div>
      </div>

      {/* Vitrine animada: o 17:00 é escolhido e, logo depois, chegam os dois avisos. */}
      <div aria-hidden="true" className="landing-vitrine landing-entra" style={{ "--i": 3 }}>
        <img
          src={fotoProfissional}
          alt=""
          width={400}
          height={500}
          className="landing-vitrine-foto"
          fetchPriority="high"
        />

        <div className="landing-celular">
          <div className="landing-celular-tela">
            <div className="landing-celular-perfil">
              <span className="landing-celular-avatar">R</span>
              <div>
                <p className="landing-celular-nome">Rafa Barber</p>
                <p className="landing-celular-link">{linkDaPagina("rafabarber")}</p>
              </div>
            </div>
            <div className="landing-celular-servico">
              <p className="landing-celular-servico-nome">Corte + barba</p>
              <p className="landing-celular-servico-detalhe">50 min · R$ 60</p>
            </div>
            <p className="landing-celular-dia">Segunda, 9 de novembro</p>
            <div className="landing-celular-horarios">
              {HORARIOS.map((h) => (
                <TimeSlot
                  key={h.hora}
                  time={h.hora}
                  state={h.estado}
                  className="landing-celular-horario"
                />
              ))}
            </div>
            <span className="landing-celular-botao">Confirmar 17:00</span>
          </div>
        </div>

        <div className="landing-flutuante landing-flutuante-lembrete">
          <span className="landing-flutuante-whatsapp">
            <img src={whatsappIcon} alt="" width={18} height={18} />
          </span>
          <div>
            <p className="landing-flutuante-titulo">Lembrete enviado no WhatsApp</p>
            <p className="landing-flutuante-detalhe">Para Lucas, 1 dia antes do horário</p>
          </div>
        </div>

        <div className="landing-flutuante landing-flutuante-novo">
          <span className="landing-flutuante-app">
            m<span className="landing-flutuante-app-ponto">.</span>
          </span>
          <div>
            <p className="landing-flutuante-detalhe">MarqueiFlow · agora</p>
            <p className="landing-flutuante-titulo">Novo agendamento: Ana Ribeiro, 17:00</p>
          </div>
        </div>
      </div>
    </section>
  );
}
