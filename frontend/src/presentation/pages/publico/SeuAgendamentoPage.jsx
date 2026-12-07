// CLI-02 — Seu agendamento (Figma 07, celular e computador; dados de exemplo).
// Computador: o horário à esquerda e "Precisa mudar algo?" à direita.
// Com ?estado=prazo (faltam menos de 2h), Remarcar e Cancelar abrem o aviso C2 em vez de seguir.
// Trocar serviço abre o modal C5 e Meus dados, o C6; o que for escolhido muda só na tela.
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { CancelarHorarioSheet } from "@/presentation/components/agendamento/CancelarHorarioSheet";
import { MeusDadosSheet } from "@/presentation/components/agendamento/MeusDadosSheet";
import { PrazoEncerradoSheet } from "@/presentation/components/agendamento/PrazoEncerradoSheet";
import { TrocarServicoSheet } from "@/presentation/components/agendamento/TrocarServicoSheet";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18.svg";
import mapaIcon from "@/presentation/assets/icons/mapa-18.svg";
import calendarioIcon from "@/presentation/assets/icons/calendario-18-escuro.svg";
import trocarIcon from "@/presentation/assets/icons/trocar-18.svg";
import pessoaIcon from "@/presentation/assets/icons/pessoa-18.svg";
import calendarioMaisIcon from "@/presentation/assets/icons/calendario-mais-18.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";
import relogioIcon from "@/presentation/assets/icons/relogio-18.svg";
import { baixarEvento } from "@/presentation/utils/eventoAgenda";
import {
  linkMapaDoNegocio,
  linkWhatsAppDoNegocio,
} from "@/presentation/components/agendamento/agendarExemplo";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

// TODO(CLI-02): o horário vem do back-end pelo token.
const INICIO = new Date(2026, 10, 9, 17, 0);

// Exemplo até existir back-end.
const SERVICOS = [
  { id: "corte", nome: "Corte", detalhe: "30 min", preco: "R$ 40", fim: "17:30", sinal: "R$ 12" },
  {
    id: "corte-barba",
    nome: "Corte + barba",
    detalhe: "50 min",
    preco: "R$ 60",
    fim: "17:50",
    sinal: "R$ 18",
  },
  {
    id: "barba-sobrancelha",
    nome: "Barba + sobrancelha",
    detalhe: "70 min · não cabe às 17:00",
    preco: "R$ 45",
    naoCabe: true,
  },
];

const linha = "seu-agendamento-linha";

export default function SeuAgendamentoPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const prazoEncerrado = params.get("estado") === "prazo";
  const [cancelando, setCancelando] = useState(false);
  const [avisoPrazo, setAvisoPrazo] = useState(false);
  const [trocando, setTrocando] = useState(false);
  const [servicoId, setServicoId] = useState("corte-barba");
  const servico = SERVICOS.find((s) => s.id === servicoId);
  const [editandoDados, setEditandoDados] = useState(false);
  const [dados, setDados] = useState({ nome: "Lucas Andrade", whatsapp: "(19) 9 8765-4321" });

  // Exemplo até existir back-end.
  const ALTERACOES = [
    {
      id: "remarcar",
      icone: calendarioIcon,
      titulo: "Remarcar",
      detalhe: "Outro dia ou horário",
      to: prazoEncerrado ? undefined : `/a/${token}/remarcar`,
      onClick: prazoEncerrado ? () => setAvisoPrazo(true) : undefined,
    },
    {
      id: "servico",
      icone: trocarIcon,
      titulo: "Trocar serviço",
      detalhe: servico.nome,
      onClick: () => (prazoEncerrado ? setAvisoPrazo(true) : setTrocando(true)),
    },
    {
      id: "dados",
      icone: pessoaIcon,
      titulo: "Meus dados",
      detalhe: `${dados.nome} · ${dados.whatsapp}`,
      onClick: () => setEditandoDados(true),
    },
    {
      id: "agenda",
      icone: calendarioMaisIcon,
      titulo: "Pôr na agenda do celular",
      onClick: () =>
        baixarEvento({
          titulo: `${servico.nome} · Rafa Barber`,
          inicio: INICIO,
          fim: new Date(INICIO.getTime() + Number.parseInt(servico.detalhe, 10) * 60000),
          local: "R. Barão de Jaguara, 1200 · Centro",
        }),
    },
  ];

  return (
    <div className="seu-agendamento">
      <header className="seu-agendamento-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar"
          onClick={() => navigate("/meus-horarios")}
        />
        <h1 className="seu-agendamento-titulo">Seu agendamento</h1>
      </header>

      <main className="seu-agendamento-conteudo">
        <div className="seu-agendamento-coluna">
          <section className="seu-agendamento-secao mov-aparece">
            <div className="seu-agendamento-selos">
              <StatusBadge status={CONFIRMACAO.CONFIRMADO} />
              <span className="seu-agendamento-faltam">
                <img src={relogioIcon} alt="" width={14} height={14} />
                Faltam 2 dias
              </span>
            </div>
            <p className="seu-agendamento-texto">Segunda, 9 de novembro</p>
            <p className="seu-agendamento-texto-2">17:00 – {servico.fim}</p>
            <p className="seu-agendamento-texto-3">
              {servico.nome} · {servico.preco} · sinal de {servico.sinal} pago
            </p>
          </section>

          <section className="seu-agendamento-secao-2">
            <span className="seu-agendamento-rotulo">RB</span>
            <div className="seu-agendamento-bloco">
              <p className="seu-agendamento-texto-4">Rafa Barber</p>
              <p className="seu-agendamento-texto-5">R. Barão de Jaguara, 1200</p>
            </div>
            <IconButton
              icon={whatsappIcon}
              iconSize={18}
              label="Falar no WhatsApp"
              className="seu-agendamento-botao-icone"
              onClick={() => window.open(linkWhatsAppDoNegocio(), "_blank", "noopener")}
            />
            <IconButton
              icon={mapaIcon}
              iconSize={18}
              label="Abrir no mapa"
              className="seu-agendamento-botao-icone"
              onClick={() => window.open(linkMapaDoNegocio(), "_blank", "noopener")}
            />
          </section>

          <div className="seu-agendamento-atalhos">
            <Button
              variant="secundario"
              onClick={() =>
                prazoEncerrado ? setAvisoPrazo(true) : navigate(`/a/${token}/remarcar`)
              }
            >
              Remarcar
            </Button>
            <Button
              variant="secundario"
              onClick={() => window.open(linkMapaDoNegocio(), "_blank", "noopener")}
            >
              Como chegar
            </Button>
          </div>
        </div>

        <div className="seu-agendamento-coluna">
          <h2 className="seu-agendamento-subtitulo">Precisa mudar algo?</h2>
          <ListGroup dividerClassName="seu-agendamento-lista-divisoria">
            {ALTERACOES.map((a) => {
              const conteudo = (
                <>
                  <span className="seu-agendamento-rotulo-2">
                    <img src={a.icone} alt="" width={18} height={18} />
                  </span>
                  <span className="seu-agendamento-rotulo-3">
                    <span className="seu-agendamento-texto-4">{a.titulo}</span>
                    {a.detalhe && <span className="seu-agendamento-texto-5">{a.detalhe}</span>}
                  </span>
                  <img
                    src={setaIcon}
                    alt=""
                    width={16}
                    height={16}
                    className="seu-agendamento-imagem"
                  />
                </>
              );
              return a.to ? (
                <Link key={a.id} to={a.to} className={linha}>
                  {conteudo}
                </Link>
              ) : (
                <button key={a.id} type="button" className={linha} onClick={a.onClick}>
                  {conteudo}
                </button>
              );
            })}
          </ListGroup>

          <p className="seu-agendamento-texto-6">
            Você pode alterar ou cancelar até seg, 15:00 (2h antes).
          </p>

          <Button
            variant="texto"
            className="seu-agendamento-botao"
            onClick={() => (prazoEncerrado ? setAvisoPrazo(true) : setCancelando(true))}
          >
            Cancelar agendamento
          </Button>
        </div>
      </main>

      <PrazoEncerradoSheet open={avisoPrazo} onClose={() => setAvisoPrazo(false)} />
      <TrocarServicoSheet
        key={`${servicoId}-${trocando}`}
        open={trocando}
        onClose={() => setTrocando(false)}
        servicos={SERVICOS}
        atual={servicoId}
        onTrocar={(novo) => {
          setServicoId(novo.id);
          setTrocando(false);
        }}
      />
      <MeusDadosSheet
        key={String(editandoDados)}
        open={editandoDados}
        onClose={() => setEditandoDados(false)}
        dados={dados}
        onSalvar={(novos) => {
          setDados(novos);
          setEditandoDados(false);
        }}
      />
      <CancelarHorarioSheet
        open={cancelando}
        onClose={() => setCancelando(false)}
        onConfirmar={() => navigate(`/a/${token}/cancelado`)}
      />
    </div>
  );
}
