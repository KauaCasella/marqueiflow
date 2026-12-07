import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";
import checkDuploIcon from "@/presentation/assets/icons/check-duplo-16-verde.svg";
import { LandingSecao } from "./LandingSecao";
import { DOMINIO_DO_SITE } from "@/domain/linkPublico";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

// Pedaços das telas do app, só como ilustração (dados de exemplo do Figma · Landing v2).

function IlustracaoLink() {
  return (
    <>
      <p className="landing-ilus-link">
        {DOMINIO_DO_SITE}/<strong>rafabarber</strong>
        <span className="landing-ilus-link-copiar">Copiar</span>
      </p>
      <div className="landing-ilus-horarios">
        <TimeSlot time="16:30" state="livre" />
        <TimeSlot time="17:00" state="selecionado" />
        <TimeSlot time="17:30" state="livre" />
      </div>
    </>
  );
}

function IlustracaoWhatsApp() {
  return (
    <div className="landing-ilus-conversa">
      <div className="landing-ilus-mensagem">
        <p>
          Oi, Lucas! Lembrete: amanhã às 16:30 você tem corte + barba com o Rafa. Para remarcar, é
          só tocar no link.
        </p>
        <p className="landing-ilus-mensagem-hora">
          09:00
          <img src={checkDuploIcon} alt="" width={16} height={16} />
        </p>
      </div>
      <span className="landing-ilus-enviado">Pronto para enviar · 1 dia antes</span>
    </div>
  );
}

function IlustracaoPix() {
  return (
    <div className="landing-ilus-cartao landing-ilus-pix">
      <div className="landing-ilus-pix-topo">
        <div>
          <p className="landing-ilus-rotulo">Sinal</p>
          <p className="landing-ilus-valor">R$ 20,00</p>
        </div>
        <StatusBadge status={CONFIRMACAO.CONFIRMADO} />
      </div>
      <p className="landing-ilus-chave">
        Chave Pix: (11) 98765-4321
        <strong>Copiar</strong>
      </p>
    </div>
  );
}

const SERVICOS = [
  { nome: "Corte + barba", detalhe: "50 min · sinal de R$ 18", preco: "R$ 60" },
  { nome: "Barba", detalhe: "20 min · sem sinal", preco: "R$ 30" },
];

function IlustracaoServicos() {
  return (
    <div className="landing-ilus-servicos">
      {SERVICOS.map((s) => (
        <div key={s.nome} className="landing-ilus-cartao landing-ilus-servico">
          <div>
            <p className="landing-ilus-servico-nome">{s.nome}</p>
            <p className="landing-ilus-servico-detalhe">{s.detalhe}</p>
          </div>
          <p className="landing-ilus-servico-preco">{s.preco}</p>
        </div>
      ))}
    </div>
  );
}

// Ocupação de cada dia (0 a 1). Quinta lotada (em laranja) e domingo de folga.
const SEMANA = [
  ["Seg", 0.9],
  ["Ter", 0.6],
  ["Qua", 0.75],
  ["Qui", 1],
  ["Sex", 0.85],
  ["Sáb", 0.95],
  ["Dom", 0],
];

function IlustracaoSemana() {
  return (
    <>
      <div className="landing-ilus-semana">
        {SEMANA.map(([dia, ocupacao]) => (
          <div key={dia} className="landing-ilus-dia" data-cheio={ocupacao === 1 || undefined}>
            <span className="landing-ilus-barra">
              <span
                className="landing-ilus-barra-cheia"
                style={{ "--ocupacao": `${ocupacao * 100}%` }}
              />
            </span>
            <span className="landing-ilus-dia-nome">{dia}</span>
          </div>
        ))}
      </div>
      <p className="landing-ilus-legenda">Quinta lotada · domingo de folga</p>
    </>
  );
}

const SUMIDOS = ["Marcos Lima", "Bruno Costa", "Diego Rocha"];

function IlustracaoResumo() {
  return (
    <div className="landing-ilus-resumo">
      <div className="landing-ilus-cartao">
        <p className="landing-ilus-rotulo">Entrou em novembro</p>
        <p className="landing-ilus-valor landing-ilus-valor-grande">R$ 3.480</p>
        <p className="landing-ilus-servico-detalhe">142 atendimentos</p>
      </div>
      <div className="landing-ilus-cartao landing-ilus-sumidos">
        <p className="landing-ilus-rotulo">Sumiram há 60 dias</p>
        {SUMIDOS.map((n) => (
          <p key={n} className="landing-ilus-sumido">
            <span className="landing-ilus-inicial">{n[0]}</span>
            {n}
          </p>
        ))}
      </div>
    </div>
  );
}

const FUNCIONALIDADES = [
  {
    rotulo: "Link de agendamento",
    titulo: "Seu cliente marca sozinho, a qualquer hora",
    texto:
      "Coloque o link na bio do Instagram e no WhatsApp. O cliente escolhe o serviço e o horário em segundos.",
    Ilustracao: IlustracaoLink,
  },
  {
    rotulo: "Lembrete no WhatsApp",
    titulo: "O lembrete já vem escrito",
    texto:
      "Confirmação e lembrete prontos, com o horário e o link para remarcar. Um toque e sai do seu WhatsApp. Menos faltas sem digitar nada.",
    Ilustracao: IlustracaoWhatsApp,
  },
  {
    rotulo: "Sinal via Pix",
    titulo: "Quem paga o sinal garante o horário",
    texto: "Você escolhe o valor. O sinal cai direto na sua conta, a gente não toca no dinheiro.",
    Ilustracao: IlustracaoPix,
  },
  {
    rotulo: "Serviços",
    titulo: "Seus serviços com preço e duração",
    texto:
      "O cliente vê o que você faz, quanto custa e quanto tempo leva. Sem perguntar no WhatsApp.",
    Ilustracao: IlustracaoServicos,
  },
  {
    rotulo: "Agenda do dia e da semana",
    titulo: "Sua agenda num lugar só",
    texto: "Veja quem vem hoje, onde ainda tem espaço na semana e bloqueie folgas com um toque.",
    Ilustracao: IlustracaoSemana,
  },
  {
    rotulo: "Clientes e resumo do mês",
    titulo: "Saiba quanto entrou e quem sumiu",
    texto:
      "O histórico de cada cliente, quanto entrou no mês e quem não volta faz tempo, para você chamar.",
    Ilustracao: IlustracaoResumo,
  },
];

/**
 * "Tudo o que sua agenda precisa": 6 cartões, cada um com um pedaço da tela do app em cima.
 * No celular, um embaixo do outro; no computador, 2 por linha.
 */
export function LandingFuncionalidades() {
  return (
    <LandingSecao
      id="funcionalidades"
      titulo="Tudo o que sua agenda precisa"
      subtitulo="Do link ao resumo do mês, no celular ou no computador."
    >
      <ul className="landing-funcionalidades">
        {FUNCIONALIDADES.map(({ rotulo, titulo, texto, Ilustracao }, i) => (
          <li key={rotulo} data-revelar style={{ "--i": i % 2 }} className="landing-funcionalidade">
            <div aria-hidden="true" className="landing-funcionalidade-ilustracao">
              <Ilustracao />
            </div>
            <div className="landing-funcionalidade-texto">
              <p className="landing-funcionalidade-rotulo">{rotulo}</p>
              <h3 className="landing-funcionalidade-titulo">{titulo}</h3>
              <p className="landing-funcionalidade-descricao">{texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </LandingSecao>
  );
}
