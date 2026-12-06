// PUB-01 — Página do profissional (só a tela; dados de exemplo do Figma 01 e 13)
// Com ?estado=pausada, mostra a agenda pausada (férias) e os serviços sem dar para agendar.
// "Sinal e remarcação": as regras do sinal que o profissional escolheu em Ajustes › Sinal.
import { Link, useParams, useSearchParams } from "react-router";
import { cn } from "@/presentation/utils/cn";
import pausaIcon from "@/presentation/assets/icons/pausa-16.svg";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { Logo } from "@/presentation/components/ui/Logo";
import { LinksLegais } from "@/presentation/components/legal/LinksLegais";
import infoIcon from "@/presentation/assets/icons/info-18.svg";
import {
  NEGOCIO as PROFISSIONAL,
  SERVICOS_PUBLICOS as SERVICOS,
  detalheDoServico,
  escolhaNaUrl,
  precoEmReais,
} from "@/presentation/components/agendamento/agendarExemplo";

// Regras do sinal (exemplo igual ao padrão de Ajustes › Sinal).
// TODO(PUB-01): vir do que o profissional salvou em Ajustes › Sinal quando houver back-end.
const REGRAS_SINAL = [
  "Serviços com sinal pedem um Pix para garantir o horário.",
  "Remarque até 24 h antes sem pagar outro sinal. Depois disso, é preciso pagar um novo sinal.",
  "Cancelando com menos de 24 h, o sinal não é devolvido.",
];

const acao = "profissional-acao";

export default function ProfissionalPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const pausada = params.get("estado") === "pausada";
  const agendar = `/${slug}/agendar`;

  return (
    <div className="profissional">
      <main className="profissional-conteudo mov-lista">
        <header className="profissional-cabecalho">
          <span className="profissional-rotulo">{PROFISSIONAL.iniciais}</span>
          <div className="profissional-bloco">
            <h1 className="profissional-titulo">{PROFISSIONAL.nome}</h1>
            <p className="profissional-texto">{PROFISSIONAL.descricao}</p>
          </div>
        </header>

        <section className="profissional-secao">
          <p className="profissional-texto-2">{PROFISSIONAL.horario}</p>
          <p className="profissional-texto-3">{PROFISSIONAL.endereco}</p>
          {/* TODO(PUB-01): links reais do mapa e do WhatsApp do profissional. */}
          <div className="profissional-bloco-2">
            <button type="button" className={acao}>
              Abrir no mapa
            </button>
            <button type="button" className={acao}>
              Falar no WhatsApp
            </button>
          </div>
        </section>

        {pausada ? (
          <section className="profissional-secao-2">
            <span className="profissional-rotulo-2">
              <img src={pausaIcon} alt="" width={16} height={16} />
            </span>
            <div className="profissional-bloco-3">
              <h2 className="profissional-subtitulo">Agenda pausada até 15/11</h2>
              <p className="profissional-texto-4">
                O Rafa está de férias. Novos horários abrem na volta — dá para falar com ele no
                WhatsApp.
              </p>
            </div>
          </section>
        ) : (
          <section className="profissional-secao-3 mov-brilho">
            <div className="profissional-bloco-4">
              <p className="profissional-texto-5">Próximo horário livre</p>
              <p className="profissional-texto-6">{PROFISSIONAL.proximoLivre}</p>
            </div>
            <Link to={agendar} className="profissional-link">
              Agendar
            </Link>
          </section>
        )}

        {/* TODO(PUB-01): fotos do portfólio. */}
        <section aria-label="Fotos" className="profissional-secao-4">
          {["Foto", "Foto", "Foto", `+${PROFISSIONAL.fotosExtras}`].map((rotulo, i) => (
            <div key={i} className="profissional-bloco-5">
              {rotulo}
            </div>
          ))}
        </section>

        <h2 className="profissional-subtitulo-2">Serviços</h2>
        <ListGroup className={cn(pausada && "profissional-lista-pausada")}>
          {SERVICOS.map((s) =>
            pausada ? (
              <ListRow
                key={s.id}
                title={s.nome}
                description={detalheDoServico(s)}
                trailing={precoEmReais(s.preco)}
              />
            ) : (
              // O serviço tocado vai junto para a escolha de horário.
              <Link
                key={s.id}
                to={`${agendar}${escolhaNaUrl({ servico: s.id })}`}
                className="profissional-link-2"
              >
                <ListRow
                  title={s.nome}
                  description={detalheDoServico(s)}
                  trailing={precoEmReais(s.preco)}
                />
              </Link>
            ),
          )}
        </ListGroup>

        <section className="profissional-regras" aria-labelledby="profissional-regras-titulo">
          <h2 id="profissional-regras-titulo" className="profissional-regras-titulo">
            <img src={infoIcon} alt="" width={18} height={18} />
            Sinal e remarcação
          </h2>
          <ul className="profissional-regras-lista">
            {REGRAS_SINAL.map((regra) => (
              <li key={regra}>{regra}</li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="profissional-rodape">
        <p className="profissional-texto-7">
          Agende também com
          <Logo as="span" className="profissional-logo" />· grátis
        </p>
        <LinksLegais />
      </footer>
    </div>
  );
}
