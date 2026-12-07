// CLT-02 — Detalhes do cliente (só a tela; Figma 11b · Detalhes do cliente)
// Nome, iniciais, WhatsApp, visitas e total vêm do cliente tocado na lista; o resto é o exemplo do Figma.
// Celular: tela própria, com voltar. Computador: a lista de clientes à esquerda e os detalhes num
// cartão à direita (Figma · Telas — Profissional (Desktop) · 11b).
import { linkWhatsApp } from "@/domain/whatsapp";
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { buscarCliente } from "@/application/clientes";
import { useDados } from "@/application/useDados";
import { EstadoDaTela } from "@/presentation/components/ui/EstadoDaTela";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { NovoAgendamentoSheet } from "@/presentation/components/agenda/NovoAgendamentoSheet";
import { BotaoNovoCliente } from "@/presentation/components/clientes/BotaoNovoCliente";
import { EditarClienteSheet } from "@/presentation/components/clientes/ClienteSheets";
import { ExcluirClienteSheet } from "@/presentation/components/clientes/ExcluirClienteSheet";
import { ColunaClientes } from "@/presentation/components/clientes/ColunaClientes";
import { avisar } from "@/presentation/utils/avisos";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { NumeroAnimado } from "@/presentation/components/ui/NumeroAnimado";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import { cn } from "@/presentation/utils/cn";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

// Exemplo até existir back-end.
const PROXIMO = {
  quando: "Hoje, 16:30",
  detalhe: "Corte + barba · sinal pago",
  status: CONFIRMACAO.CONFIRMADO,
};
const HISTORICO = [
  { data: "26/10", servico: "Corte + barba", valor: "R$ 60" },
  { data: "12/10", servico: "Corte", valor: "R$ 40" },
  { data: "28/09", servico: "Corte + barba", valor: "R$ 60" },
  { data: "14/09", servico: "Barba", valor: "R$ 25" },
];
const ANOTACAO = "Prefere máquina 1 nas laterais e tesoura em cima. Costuma vir às segundas.";

const TITULO = "cliente-titulo";

export default function ClientePage() {
  const { id } = useParams();

  return (
    <PainelLayout aba="clientes" className="cliente-painel-layout clientes-tela">
      {/* Computador: o título e a lista ficam à esquerda, como na tela Clientes. No celular não aparecem. */}
      <header className="clientes-cabecalho clientes-tela-so-computador">
        <p className="clientes-titulo">Clientes</p>
        <BotaoNovoCliente />
      </header>
      <div className="clientes-tela-lista clientes-tela-so-computador">
        <ColunaClientes />
      </div>
      {/* key: trocar de cliente na lista começa a tela de novo (anotação, sheets). */}
      <DetalheDoCliente key={id} id={id} />
    </PainelLayout>
  );
}

/** Carrega o cliente (application/clientes.js). Não existe → volta para a lista. */
function DetalheDoCliente({ id }) {
  const navigate = useNavigate();
  const {
    dados: cliente,
    carregando,
    erro,
    recarregar,
  } = useDados((opcoes) => buscarCliente(id, opcoes), [id]);

  if (erro?.status === 404) return <Navigate to="/painel/clientes" replace />;
  if (!cliente) {
    return (
      <div className="clientes-tela-detalhe">
        <header className="cliente-cabecalho">
          <IconButton
            icon={voltarIcon}
            iconSize={18}
            label="Voltar para clientes"
            onClick={() => navigate("/painel/clientes")}
          />
          <p className={TITULO}>Cliente</p>
        </header>
        <EstadoDaTela carregando={carregando} erro={erro} onTentarDeNovo={recarregar} linhas={6} />
      </div>
    );
  }
  return <Detalhes cliente={cliente} />;
}

function Detalhes({ cliente }) {
  const navigate = useNavigate();
  const [agendando, setAgendando] = useState(false);
  const [anotacao, setAnotacao] = useState(ANOTACAO);
  const [editando, setEditando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  // Muda a cada abertura do P14 para os campos voltarem aos dados do cliente.
  const [vezEditar, setVezEditar] = useState(0);

  const numeros = [
    { valor: cliente.visitas, rotulo: "Visitas" },
    { valor: cliente.total, rotulo: "Gasto total" },
    { valor: 0, rotulo: "Faltas" },
  ];

  return (
    <>
      <div className="clientes-tela-detalhe">
        <header className="cliente-cabecalho">
          <IconButton
            icon={voltarIcon}
            iconSize={18}
            label="Voltar para clientes"
            onClick={() => navigate("/painel/clientes")}
          />
          <p className={TITULO}>Cliente</p>
        </header>

        <section className="cliente-secao">
          <span className="cliente-rotulo">{cliente.iniciais}</span>
          <div className="cliente-bloco">
            <h1 className="cliente-titulo-2">{cliente.nome}</h1>
            <p className="cliente-texto">{cliente.whatsapp} · desde março</p>
          </div>
        </section>

        <div className="cliente-bloco-2">
          <Button
            className="cliente-botao"
            onClick={() => window.open(linkWhatsApp(cliente.whatsapp), "_blank", "noopener")}
          >
            WhatsApp
          </Button>
          <Button variant="secundario" className="cliente-botao" onClick={() => setAgendando(true)}>
            Agendar
          </Button>
        </div>

        <dl className="cliente-dados">
          {numeros.map((n, i) => (
            <div key={n.rotulo} className={cn("cliente-bloco-3", i > 0 && "cliente-bloco-i")}>
              <dt className="cliente-termo">{n.rotulo}</dt>
              <dd className="cliente-valor">
                <NumeroAnimado texto={String(n.valor)} />
              </dd>
            </div>
          ))}
        </dl>

        <section className="cliente-secao-2">
          <h2 className={TITULO}>Próximo horário</h2>
          <div className="cliente-bloco-4">
            <div className="cliente-bloco-5">
              <p className="cliente-texto-2">{PROXIMO.quando}</p>
              <p className="cliente-texto-3">{PROXIMO.detalhe}</p>
            </div>
            <StatusBadge status={PROXIMO.status} />
          </div>
        </section>

        <section className="cliente-secao-2">
          <div className="cliente-bloco-6">
            <h2 className={TITULO}>Histórico</h2>
            <p className="cliente-texto-4">{cliente.visitas} visitas</p>
          </div>
          <ListGroup inset className="mov-lista">
            {HISTORICO.map((h) => (
              <p key={h.data} className="cliente-texto-5">
                <span className="cliente-rotulo-2">{h.data}</span>
                <span className="cliente-rotulo-3">{h.servico}</span>
                <span className="cliente-rotulo-4">{h.valor}</span>
              </p>
            ))}
          </ListGroup>
        </section>

        <section className="cliente-secao-2">
          <div className="cliente-bloco-6">
            <h2 className={TITULO}>Anotação</h2>
            {/* "Editar" abre o P14 · Editar cliente (nome, WhatsApp, aniversário e anotação). */}
            <button
              type="button"
              onClick={() => {
                setVezEditar((v) => v + 1);
                setEditando(true);
              }}
              className="cliente-botao-2"
            >
              Editar
            </button>
          </div>
          <div className="cliente-bloco-7">
            <p className="cliente-texto-6">{anotacao}</p>
          </div>
        </section>
      </div>

      <NovoAgendamentoSheet open={agendando} onClose={() => setAgendando(false)} />
      <EditarClienteSheet
        key={vezEditar}
        open={editando}
        onClose={() => setEditando(false)}
        cliente={{ nome: cliente.nome, whatsapp: cliente.whatsapp, anotacao, desde: "março" }}
        onSalvar={(dados) => {
          setAnotacao(dados.anotacao);
          setEditando(false);
          avisar("Cliente atualizado");
        }}
        // "Excluir cliente" fecha a edição e pede confirmação antes de apagar.
        onExcluir={() => {
          setEditando(false);
          setExcluindo(true);
        }}
      />
      <ExcluirClienteSheet
        open={excluindo}
        onClose={() => setExcluindo(false)}
        nome={cliente.nome}
        onConfirmar={() => {
          setExcluindo(false);
          navigate("/painel/clientes");
          avisar("Cliente excluído");
        }}
      />
    </>
  );
}
