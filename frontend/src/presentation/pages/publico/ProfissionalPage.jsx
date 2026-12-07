// PUB-01 — Página do profissional (Figma 01 e 13, celular e computador; dados de exemplo).
// Celular: uma coluna. Computador: o negócio à esquerda; agendar e os serviços à direita.
// Com ?estado=pausada, mostra a agenda pausada (férias) e os serviços sem dar para agendar.
// Os dados vêm de application/paginaPublica.js (hoje simulada). Link que não existe → Figma 14.
// "Sinal e remarcação": as regras do sinal que o profissional escolheu em Ajustes › Sinal.
import { Link, useParams, useSearchParams } from "react-router";
import { cn } from "@/presentation/utils/cn";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { Logo } from "@/presentation/components/ui/Logo";
import { LinksLegais } from "@/presentation/components/legal/LinksLegais";
import pausaIcon from "@/presentation/assets/icons/pausa-16.svg";
import infoIcon from "@/presentation/assets/icons/info-18.svg";
import checkIcon from "@/presentation/assets/icons/check-12-branco.svg";
import setaCinza from "@/presentation/assets/icons/seta-direita-12-cinza.svg";
import setaLaranja from "@/presentation/assets/icons/seta-direita-14-laranja.svg";
import { buscarPaginaDoProfissional } from "@/application/paginaPublica";
import { useDados } from "@/application/useDados";
import { EstadoDaTela } from "@/presentation/components/ui/EstadoDaTela";
import NotFoundPage from "@/presentation/pages/NotFoundPage";
import {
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
  const { dados, carregando, erro, recarregar } = useDados(
    ({ sinal }) => buscarPaginaDoProfissional(slug, { sinal }),
    [slug],
  );

  if (erro?.status === 404) return <NotFoundPage />;
  if (!dados) {
    return (
      <div className="profissional">
        <main className="profissional-conteudo">
          <EstadoDaTela carregando={carregando} erro={erro} onTentarDeNovo={recarregar} />
        </main>
      </div>
    );
  }
  return <Pagina slug={slug} {...dados} />;
}

/** A página com os dados carregados. negocio, servicos, equipe: os de buscarPaginaDoProfissional. */
function Pagina({ slug, negocio, servicos, equipe }) {
  const [params] = useSearchParams();
  const pausada = params.get("estado") === "pausada";
  const agendar = `/${slug}/agendar`;

  return (
    <div className="profissional">
      <main className={cn("profissional-conteudo mov-lista", pausada && "profissional-pausada")}>
        {/* Coluna da esquerda no computador; no celular as partes se intercalam com a direita. */}
        <div className="profissional-coluna">
          <header className="profissional-cabecalho">
            <span className="profissional-rotulo">{negocio.iniciais}</span>
            <div className="profissional-bloco">
              <h1 className="profissional-titulo">{negocio.nome}</h1>
              <p className="profissional-texto">{negocio.descricao}</p>
            </div>
          </header>

          <section className="profissional-secao">
            <p className="profissional-texto-2">{negocio.horario}</p>
            <p className="profissional-texto-3">{negocio.endereco}</p>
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

          {!pausada && (
            <section className="profissional-etapas" aria-label="Como agendar">
              <ol className="profissional-etapas-lista">
                <li>
                  <span className="profissional-etapa-numero">1</span> Serviço
                  <img
                    src={setaCinza}
                    alt=""
                    width={12}
                    height={12}
                    className="profissional-etapa-seta"
                  />
                </li>
                <li>
                  <span className="profissional-etapa-numero">2</span> Horário
                  <img
                    src={setaCinza}
                    alt=""
                    width={12}
                    height={12}
                    className="profissional-etapa-seta"
                  />
                </li>
                <li>
                  <span className="profissional-etapa-numero profissional-etapa-pronto">
                    <img src={checkIcon} alt="" width={12} height={12} />
                  </span>{" "}
                  Pronto
                </li>
              </ol>
              <p className="profissional-etapas-texto">Leva 1 minuto. Sem cadastro e sem senha.</p>
            </section>
          )}

          {!pausada && (
            <section className="profissional-equipe" aria-labelledby="profissional-equipe-titulo">
              <h2 id="profissional-equipe-titulo" className="profissional-subtitulo-2">
                Quem atende
              </h2>
              <ul className="profissional-equipe-lista">
                {equipe.map((p) => (
                  <li key={p.id} className="profissional-pessoa">
                    <span
                      className={cn(
                        "profissional-pessoa-avatar",
                        p.dono && "profissional-pessoa-avatar-dono",
                      )}
                      aria-hidden="true"
                    >
                      {p.iniciais}
                    </span>
                    <span className="profissional-pessoa-nome">{p.nome}</span>
                    <span className="profissional-pessoa-cargo">{p.cargo}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* TODO(PUB-01): fotos do portfólio. */}
          <section aria-labelledby="profissional-fotos-titulo" className="profissional-fotos">
            {!pausada && (
              <h2 id="profissional-fotos-titulo" className="profissional-subtitulo-2">
                Trabalhos recentes
              </h2>
            )}
            <div className="profissional-secao-4">
              {["Foto", "Foto", "Foto", `+${negocio.fotosExtras}`].map((rotulo, i) => (
                <div key={i} className="profissional-bloco-5">
                  {rotulo}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="profissional-coluna profissional-coluna-direita">
          {pausada ? (
            <section className="profissional-secao-2 profissional-destaque">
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
            <>
              <Link to={agendar} className="profissional-agendar">
                Agendar horário
              </Link>
              <section className="profissional-secao-3 profissional-destaque mov-brilho">
                <div className="profissional-bloco-4">
                  <p className="profissional-texto-5">Próximo horário livre</p>
                  <p className="profissional-texto-6">{negocio.proximoLivre}</p>
                </div>
                <Link to={agendar} className="profissional-link">
                  Agendar
                </Link>
              </section>
            </>
          )}

          <section className="profissional-servicos" aria-labelledby="profissional-servicos-titulo">
            <h2 id="profissional-servicos-titulo" className="profissional-subtitulo-2">
              Serviços
            </h2>
            <ListGroup className={cn(pausada && "profissional-lista-pausada")}>
              {servicos.map((s) =>
                pausada ? (
                  <ListRow
                    key={s.id}
                    title={s.nome}
                    description={detalheDoServico(s)}
                    trailing={precoEmReais(s.preco)}
                  />
                ) : (
                  // O serviço tocado já chega escolhido no passo 1.
                  <Link
                    key={s.id}
                    to={`${agendar}${escolhaNaUrl({ servico: s.id })}`}
                    className="profissional-link-2"
                  >
                    <ListRow
                      title={s.nome}
                      description={detalheDoServico(s)}
                      trailing={
                        <span className="profissional-servico-lado">
                          <span className="linha-valor linha-titulo-lg">
                            {precoEmReais(s.preco)}
                          </span>
                          <span className="profissional-servico-agendar">
                            Agendar
                            <img src={setaLaranja} alt="" width={14} height={14} />
                          </span>
                        </span>
                      }
                    />
                  </Link>
                ),
              )}
            </ListGroup>
          </section>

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
        </div>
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
