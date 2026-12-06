// Peças repetidas nas telas do WhatsApp (Figma · 5 · WhatsApp): topo, selo, cartão da conexão,
// lista de mensagens automáticas e o aviso cinza com ícone.
import { Link, useNavigate } from "react-router";
import { Switch } from "@/presentation/components/ui/Switch";
import { cn } from "@/presentation/utils/cn";
import voltarIcon from "@/presentation/assets/icons/voltar-24.svg";
import conversaVerde from "@/presentation/assets/icons/conversa-22-verde.svg";
import conversaCinza from "@/presentation/assets/icons/conversa-22-cinza.svg";
import setaLaranja from "@/presentation/assets/icons/seta-direita-14-laranja-fina.svg";
import { MENSAGENS, NEGOCIO, PRECO_EXTRA } from "./whatsappExemplo";

/** Topo das telas da aba: título de 17 px; com voltarPara ganha a seta de voltar (17d, 17e). */
export function TopoWhatsApp({ titulo = "WhatsApp", voltarPara }) {
  const navigate = useNavigate();
  return (
    <header className="whatsapp-topo">
      {voltarPara && (
        <button
          type="button"
          aria-label="Voltar"
          className="whatsapp-topo-voltar"
          onClick={() => navigate(voltarPara)}
        >
          <img src={voltarIcon} alt="" width={24} height={24} />
        </button>
      )}
      <h1 className="whatsapp-topo-titulo">{titulo}</h1>
    </header>
  );
}

/** Selo em pílula (EXTRA ATIVO, RECOMENDADO, EM BREVE...). tom: verde | laranja | cinza | forte. */
export function Selo({ tom = "verde", className, children }) {
  return <span className={cn("whatsapp-selo", `whatsapp-selo-${tom}`, className)}>{children}</span>;
}

/**
 * Faixa do plano das automações (17 e 17b).
 * numero "meu" (padrão): grátis, sai do número do negócio.
 * numero "marqueiflow": o extra pago, com "Gerenciar".
 */
export function FaixaExtraAtivo({ numero = "meu" }) {
  if (numero === "meu") {
    return (
      <div className="whatsapp-faixa-extra">
        <Selo>GRÁTIS</Selo>
        <p className="whatsapp-faixa-extra-texto">Automações WhatsApp · do seu número, sem custo</p>
      </div>
    );
  }
  return (
    <div className="whatsapp-faixa-extra">
      <Selo>EXTRA ATIVO</Selo>
      <p className="whatsapp-faixa-extra-texto">Número do marqueiflow · {PRECO_EXTRA}/mês</p>
      <Link to="/painel/whatsapp/extra" className="whatsapp-link">
        Gerenciar
      </Link>
    </div>
  );
}

/** Aviso cinza com ícone à esquerda (cadeado, info, ajuda, local). */
export function AvisoWhatsApp({ icone, tamanho = 18, centro = false, className, children }) {
  return (
    <div className={cn("whatsapp-aviso", centro && "whatsapp-aviso-centro", className)}>
      <img src={icone} alt="" width={tamanho} height={tamanho} />
      <p>{children}</p>
    </div>
  );
}

/**
 * Cartão do número do negócio. conectado: verde, com "desde quando" e os botões Trocar número e
 * Desconectar (17). Sem conexão: aviso laranja e o texto do que deixa de funcionar (17b).
 */
export function CartaoConexao({ conectado, onTrocar, onDesconectar }) {
  return (
    <section className="whatsapp-conexao">
      <div className="whatsapp-conexao-conta">
        <span
          className={cn(
            "whatsapp-conexao-icone",
            conectado && "whatsapp-conexao-icone-conectado mov-sucesso",
          )}
          aria-hidden="true"
        >
          <img src={conectado ? conversaVerde : conversaCinza} alt="" width={22} height={22} />
        </span>
        <div className="whatsapp-conexao-info">
          <p className="whatsapp-conexao-rotulo">
            {conectado ? NEGOCIO.nome : "WhatsApp do negócio"}
          </p>
          <p className="whatsapp-conexao-telefone">{NEGOCIO.telefone}</p>
          <span
            className={cn(
              "whatsapp-status",
              conectado ? "whatsapp-status-conectado" : "whatsapp-status-desconectado",
            )}
          >
            <span className="whatsapp-status-ponto" aria-hidden="true" />
            {conectado ? "Conectado" : "Desconectado"}
          </span>
        </div>
      </div>
      <div className="whatsapp-divisoria" />
      {conectado ? (
        <>
          <p className="whatsapp-conexao-texto">
            Conectado desde 02/11 às 14:20 · último envio há 5 min
          </p>
          <div className="whatsapp-conexao-acoes">
            <button type="button" className="whatsapp-conexao-botao" onClick={onTrocar}>
              Trocar número
            </button>
            <button
              type="button"
              className="whatsapp-conexao-botao whatsapp-conexao-botao-perigo"
              onClick={onDesconectar}
            >
              Desconectar
            </button>
          </div>
        </>
      ) : (
        <p className="whatsapp-conexao-texto">
          Sem conexão, seus clientes ainda agendam pelo link, mas não recebem confirmações nem
          lembretes.
        </p>
      )}
    </section>
  );
}

/**
 * Lista das 4 mensagens automáticas com o interruptor de cada uma.
 * ativas: { [id]: boolean }; onTrocar(id, ligada). Sem conexão (bloqueada) fica tudo cinza e desligado.
 */
export function ListaAutomacoes({ ativas, onTrocar, bloqueada = false }) {
  return (
    <section className="whatsapp-automacoes mov-lista" aria-label="Mensagens automáticas">
      {MENSAGENS.map((m) => (
        <div key={m.id} className="whatsapp-automacao">
          <span className="whatsapp-automacao-icone" aria-hidden="true">
            <img src={bloqueada ? m.iconeClaro : m.icone} alt="" width={20} height={20} />
          </span>
          <div
            className={cn("whatsapp-automacao-texto", bloqueada && "whatsapp-automacao-texto-off")}
          >
            <p className="whatsapp-automacao-titulo">{m.titulo}</p>
            <p className="whatsapp-automacao-quando">{m.quando}</p>
            {!bloqueada && (
              <Link to={`/painel/whatsapp/mensagens/${m.id}`} className="whatsapp-automacao-editar">
                Editar
                <img src={setaLaranja} alt="" width={14} height={14} />
              </Link>
            )}
          </div>
          <Switch
            size="sm"
            label={m.titulo}
            checked={!bloqueada && ativas[m.id]}
            onChange={(ligada) => onTrocar?.(m.id, ligada)}
            disabled={bloqueada}
          />
        </div>
      ))}
    </section>
  );
}
