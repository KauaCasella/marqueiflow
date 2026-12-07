// AG-01 — Agenda de hoje (só a tela; dados de exemplo do Figma)
// /painel mostra o dia com atendimentos; /painel?estado=vazia, o primeiro dia sem nenhum;
// /painel?estado=notificacao, o aviso de um agendamento que acabou de chegar.
// Por padrão o dia aparece numa grade de horários (Figma 08b): no celular uma coluna só,
// no computador uma coluna por profissional. /painel?ver=lista mostra em lista.
import { useCallback, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { AgendaVazia } from "@/presentation/components/agenda/AgendaVazia";
import { Tour } from "@/presentation/components/tour/Tour";
import {
  passosDaAgenda,
  passosDoPrimeiroAcesso,
} from "@/presentation/components/tour/passosDoTour";
import { jaViuOTour, marcarTourVisto } from "@/infrastructure/tourVisto";
import { ProximoAtendimento } from "@/presentation/components/agenda/ProximoAtendimento";
import { AgendaDoDia } from "@/presentation/components/agenda/AgendaDoDia";
import { AvisoNovoAgendamento } from "@/presentation/components/agenda/AvisoNovoAgendamento";
import { DetalhesAgendamentoSheet } from "@/presentation/components/agenda/DetalhesAgendamentoSheet";
import { NovoAgendamentoSheet } from "@/presentation/components/agenda/NovoAgendamentoSheet";
import { LembreteSheet } from "@/presentation/components/agenda/LembreteSheet";
import { AgendaTopo } from "@/presentation/components/agenda/AgendaTopo";
import { VisaoAgenda } from "@/presentation/components/agenda/VisaoAgenda";
import { MenuNovo } from "@/presentation/components/agenda/MenuNovo";
import { AgendaGrade } from "@/presentation/components/agenda/AgendaGrade";
import {
  AGORA,
  DIA_HOJE,
  DIA_RESUMO,
  PAUSA,
  PROFISSIONAIS,
} from "@/presentation/components/agenda/calendarioExemplo";
import { PARA_ENVIAR } from "@/presentation/components/whatsapp/whatsappExemplo";
import { useComputador } from "@/presentation/utils/useComputador";
import { EU_PROFISSIONAL, daMinhaAgenda, ehDono, resumoDe } from "@/presentation/utils/minhaAgenda";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18-verde.svg";
import setaLaranja from "@/presentation/assets/icons/seta-direita-14-laranja-fina.svg";
import { linkDaPagina } from "@/domain/linkPublico";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

// Exemplo até existir back-end.
// detalhes: o que aparece no modal P1 ao tocar no atendimento.
const PROXIMO = {
  cliente: "Lucas Andrade",
  contato: "(19) 9 8765-4321 · 8ª visita",
  status: CONFIRMACAO.CONFIRMADO,
  servico: "Corte + barba · 50 min",
  horario: "Hoje, 16:30",
  valor: "R$ 60",
  sinal: "R$ 18 · recebido",
};

/** WA-01: mensagens prontas que faltam enviar hoje (confirmações e lembretes). Leva à aba WhatsApp. */
function AvisoParaEnviar() {
  const n = PARA_ENVIAR.length;
  // O WhatsApp é só do dono.
  if (n === 0 || !ehDono()) return null;
  return (
    <Link to="/painel/whatsapp" className="agenda-hoje-enviar">
      <img src={whatsappIcon} alt="" width={18} height={18} />
      <span className="agenda-hoje-enviar-texto">
        {n} {n === 1 ? "mensagem pronta" : "mensagens prontas"} para enviar hoje
      </span>
      <span className="agenda-hoje-enviar-ver">
        Ver
        <img src={setaLaranja} alt="" width={14} height={14} />
      </span>
    </Link>
  );
}

// Mensagem do lembrete (modal P3).
const LEMBRETE = [
  "Oi, Lucas! Passando para lembrar do seu horário hoje às 16:30 — Corte + barba, na Rafa Barber.",
  `Precisa remarcar? ${linkDaPagina("rafabarber")}`,
].join("\n");

const MAIS_TARDE = [
  {
    hora: "17:00",
    cliente: "Marcos Lima",
    prof: "lucas",
    servico: "Corte · 30 min",
    status: CONFIRMACAO.AGUARDANDO_SINAL,
    detalhes: {
      contato: "(19) 9 8123-4567 · 5ª visita",
      horario: "Hoje, 17:00",
      valor: "R$ 40",
      sinal: "R$ 12 · não recebido",
    },
  },
  { hora: "17:30", livre: true },
  {
    hora: "18:00",
    cliente: "Pedro Alves",
    prof: "bruno",
    servico: "Barba · 20 min",
    status: CONFIRMACAO.CONFIRMADO,
    detalhes: {
      contato: "(19) 9 9234-5678 · 11ª visita",
      horario: "Hoje, 18:00",
      valor: "R$ 25",
      sinal: "Sem sinal",
    },
  },
  {
    hora: "18:30",
    cliente: "João Souza",
    prof: "lucas",
    servico: "Corte + barba · 50 min",
    status: CONFIRMACAO.CONFIRMADO,
    detalhes: {
      contato: "(19) 9 9345-6789 · 3ª visita",
      horario: "Hoje, 18:30",
      valor: "R$ 60",
      sinal: "R$ 18 · recebido",
    },
  },
];

const paraDetalhes = (item) => ({
  cliente: item.cliente,
  status: item.status,
  servico: item.servico,
  ...item.detalhes,
});

// Aviso de novo agendamento (Figma 09): o agendamento que acabou de chegar.
const NOVO = {
  cliente: "Ana Ribeiro",
  contato: "(19) 9 8456-1234 · 1ª visita",
  status: CONFIRMACAO.AGUARDANDO_SINAL,
  servico: "Corte · 30 min",
  horario: "Ter 10/11, 17:30",
  valor: "R$ 40",
  sinal: "R$ 12 · não recebido",
};

export default function AgendaHojePage() {
  const [params] = useSearchParams();
  const vazia = params.get("estado") === "vazia";
  const calendario = params.get("ver") !== "lista";
  const computador = useComputador();
  const [aberto, setAberto] = useState(null);
  // P2: null = fechado; senão, o horário que já vem escolhido.
  const [novoEm, setNovoEm] = useState(null);
  const [lembrando, setLembrando] = useState(false);
  // Exemplo do aviso: /painel?estado=notificacao. Com back-end, abre quando chega um agendamento.
  const [aviso, setAviso] = useState(params.get("estado") === "notificacao");
  const fecharAviso = useCallback(() => setAviso(false), []);
  // Tours (até a pessoa pular ou terminar; ?tour= mostra de novo, pelo "Rever" da Ajuda):
  // - agenda vazia do primeiro dia: onde fica cada coisa;
  // - agenda com horários: como mexer nela.
  const [tour, setTour] = useState(() => {
    if (vazia) {
      return params.get("tour") === "1" || !jaViuOTour("primeiro-acesso")
        ? "primeiro-acesso"
        : null;
    }
    if (params.get("estado")) return null;
    return params.get("tour") === "agenda" || !jaViuOTour("agenda") ? "agenda" : null;
  });
  const fecharTour = useCallback(() => {
    if (tour) marcarTourVisto(tour);
    setTour(null);
  }, [tour]);

  return (
    <PainelLayout aba="agenda" calendario className="agenda-painel-layout">
      <AgendaTopo subtitulo="Segunda, 9 de novembro" titulo="Hoje" />
      {!vazia && <VisaoAgenda ativa="dia" modo={calendario ? "calendario" : "lista"} />}

      {vazia ? (
        <AgendaVazia />
      ) : calendario ? (
        <>
          <p className="agenda-hoje-texto-2" data-tour="resumo-dia">
            {ehDono() ? DIA_RESUMO : resumoDe(daMinhaAgenda(DIA_HOJE), { sinais: true })}
          </p>
          <AvisoParaEnviar />
          <AgendaGrade
            variante="dia"
            agora={AGORA}
            pausa={PAUSA}
            onAbrir={(e) => setAberto(paraDetalhes(e))}
            colunas={
              computador
                ? PROFISSIONAIS.filter((p) => ehDono() || p.id === EU_PROFISSIONAL).map((p) => ({
                    id: p.id,
                    rotulo: p.nome,
                    cabecalho: (
                      <>
                        <span className="grade-avatar">{p.iniciais}</span>
                        {p.nome}
                      </>
                    ),
                    eventos: DIA_HOJE.filter((e) => e.prof === p.id),
                  }))
                : [
                    {
                      id: "hoje",
                      rotulo: "Hoje",
                      eventos: daMinhaAgenda(DIA_HOJE),
                    },
                  ]
            }
          />
        </>
      ) : (
        <>
          <p className="agenda-hoje-texto-2" data-tour="resumo-dia">
            {ehDono()
              ? "6 atendimentos · R$ 340 previstos · 1 sinal pendente"
              : resumoDe(daMinhaAgenda(MAIS_TARDE), { sinais: true })}
          </p>
          <AvisoParaEnviar />

          <div className="agenda-hoje-colunas">
            {/* O próximo do exemplo (Lucas Andrade, 16:30) é do Rafa: o profissional não vê. */}
            {ehDono() && (
              <div className="agenda-hoje-lateral">
                <ProximoAtendimento
                  quando="em 25 min"
                  hora="16:30"
                  cliente="Lucas Andrade"
                  detalhe="Corte + barba · sinal pago"
                  onLembrete={() => setLembrando(true)}
                  onDetalhes={() => setAberto(PROXIMO)}
                />
              </div>
            )}

            <section className="agenda-hoje-secao">
              <div className="agenda-hoje-cabecalho">
                <h2 className="agenda-hoje-subtitulo">Mais tarde</h2>
                <Link to="/painel/semana" className="agenda-hoje-link">
                  Ver semana
                </Link>
              </div>
              <AgendaDoDia
                itens={daMinhaAgenda(MAIS_TARDE)}
                onAbrir={(item) => setAberto(paraDetalhes(item))}
                onMarcar={(item) => setNovoEm(item.hora)}
              />
            </section>
          </div>
        </>
      )}

      <MenuNovo destacar={vazia} />
      {/* TODO(ONB-08): o primeiro nome vem da conta (back-end); por enquanto, o exemplo. */}
      <Tour
        aberto={tour !== null}
        passos={
          tour === "agenda"
            ? passosDaAgenda({ computador })
            : passosDoPrimeiroAcesso({ computador, nome: "Rafa" })
        }
        onFechar={fecharTour}
      />
      <AvisoNovoAgendamento
        aberto={aviso}
        onFechar={fecharAviso}
        onAbrir={() => {
          setAviso(false);
          setAberto(NOVO);
        }}
        titulo={`Novo agendamento: ${NOVO.cliente}`}
        texto="Ter 10/11, 17:30 · Corte. Sinal de R$ 12 aguardando — o horário fica seguro por 30 min."
      />
      <DetalhesAgendamentoSheet agendamento={aberto} onClose={() => setAberto(null)} />
      <LembreteSheet
        open={lembrando}
        onClose={() => setLembrando(false)}
        cliente="Lucas"
        telefone="5519987654321"
        mensagem={LEMBRETE}
      />
      <NovoAgendamentoSheet
        key={novoEm}
        open={novoEm !== null}
        horario={novoEm ?? undefined}
        onClose={() => setNovoEm(null)}
      />
    </PainelLayout>
  );
}
