// 17a — WhatsApp · Visão geral (quem ainda não conectou): o que é, conversas de exemplo, o que vem
// nas automações e quanto custa — grátis pelo seu número; extra só pelo número do marqueiflow.
// Só a tela; os botões ficam na página.
import { cn } from "@/presentation/utils/cn";
import checksVerde from "@/presentation/assets/icons/check-duplo-12-verde.svg";
import checkBranco from "@/presentation/assets/icons/check-12-branco.svg";
import { CONVERSAS, INCLUSO_AUTOMACOES, PRECO_EXTRA } from "./whatsappExemplo";
import { Selo } from "./PartesWhatsApp";

/** Uma linha do balão: texto simples, { forte } em negrito, ou uma lista misturando os dois. */
function Linha({ linha }) {
  const partes = Array.isArray(linha) ? linha : [linha];
  return (
    <p className="whatsapp-balao-linha">
      {partes.map((p, i) =>
        typeof p === "string" ? (
          p || "​"
        ) : (
          <strong key={i} className="whatsapp-balao-forte">
            {p.forte}
          </strong>
        ),
      )}
    </p>
  );
}

function Conversa({ conversa }) {
  return (
    <article className="whatsapp-conversa">
      <header className="whatsapp-conversa-cabecalho">
        <span className="whatsapp-conversa-avatar" aria-hidden="true">
          LC
        </span>
        <div className="whatsapp-conversa-nome">
          <p className="whatsapp-conversa-cliente">Lucas Costa</p>
          <p className="whatsapp-conversa-quando">{conversa.quando}</p>
        </div>
      </header>
      <div className="whatsapp-conversa-mensagens">
        {conversa.itens.map((item, i) =>
          item.dia ? (
            <p key={i} className="whatsapp-conversa-dia">
              <span>{item.dia}</span>
            </p>
          ) : (
            <div
              key={i}
              className={cn(
                "whatsapp-conversa-linha",
                item.de === "negocio" && "whatsapp-conversa-linha-negocio",
              )}
            >
              <div
                className={cn(
                  "whatsapp-balao",
                  item.de === "negocio" ? "whatsapp-balao-negocio" : "whatsapp-balao-cliente",
                  (item.de === "negocio" || item.largo) && "whatsapp-balao-largo",
                )}
              >
                <div className="whatsapp-balao-texto">
                  {item.linhas.map((linha, j) => (
                    <Linha key={j} linha={linha} />
                  ))}
                </div>
                <p className="whatsapp-balao-hora">
                  {item.hora}
                  {item.de === "negocio" && <img src={checksVerde} alt="" width={12} height={12} />}
                </p>
              </div>
            </div>
          ),
        )}
      </div>
    </article>
  );
}

export function ApresentacaoExtra() {
  return (
    <>
      <Selo>GRÁTIS COM O SEU NÚMERO</Selo>
      <div className="whatsapp-cabecalho">
        <h2 className="whatsapp-cabecalho-titulo">Seus clientes ainda não recebem nenhum aviso.</h2>
        <p className="whatsapp-cabecalho-texto">
          Com as <strong>Automações do WhatsApp</strong>, cada agendamento é confirmado e lembrado
          sozinho, direto pelo seu WhatsApp. Usando o seu número, não custa nada.
        </p>
      </div>

      <div className="whatsapp-conversas" aria-label="Exemplos de conversa">
        {CONVERSAS.map((c) => (
          <Conversa key={c.id} conversa={c} />
        ))}
      </div>

      <h3 className="whatsapp-secao">O que vem nas automações</h3>
      <ul className="whatsapp-incluso mov-lista">
        {INCLUSO_AUTOMACOES.map((item) => (
          <li key={item} className="whatsapp-incluso-item">
            <span className="whatsapp-incluso-check" aria-hidden="true">
              <img src={checkBranco} alt="" width={12} height={12} />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <h3 className="whatsapp-secao">Quanto custa</h3>
      <section className="whatsapp-preco" aria-label="Preço usando o seu número">
        <div className="whatsapp-preco-linha">
          <p className="whatsapp-preco-nome">Do seu número</p>
          <Selo>GRÁTIS</Selo>
        </div>
        <p className="whatsapp-preco-valor">
          <span className="whatsapp-preco-numero">R$ 0</span>
          <span className="whatsapp-preco-mes">/mês</span>
        </p>
        <p className="whatsapp-preco-nota">
          Sem limite de mensagens. O cliente responde direto para você.
        </p>
      </section>
      <section className="whatsapp-preco" aria-label="Preço usando o número do marqueiflow">
        <div className="whatsapp-preco-linha">
          <p className="whatsapp-preco-nome">Do número do marqueiflow</p>
          <Selo tom="forte">EXTRA</Selo>
        </div>
        <p className="whatsapp-preco-valor">
          <span className="whatsapp-preco-numero">{PRECO_EXTRA}</span>
          <span className="whatsapp-preco-mes">/mês</span>
        </p>
        <p className="whatsapp-preco-nota">
          Só se você não quiser usar o seu WhatsApp. Em breve, com 7 dias grátis para testar.
        </p>
      </section>
    </>
  );
}
