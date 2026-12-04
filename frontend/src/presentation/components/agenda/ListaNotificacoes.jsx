// 08d — Lista de notificações (só a tela; exemplos do Figma).
// No celular vira a tela /painel/notificacoes; no computador abre numa gaveta à direita.
import { useState } from "react";
import { cn } from "@/presentation/utils/cn";
import novoIcon from "@/presentation/assets/icons/calendario-mais-18-laranja.svg";
import novoLidoIcon from "@/presentation/assets/icons/calendario-mais-18-escuro.svg";
import canceladoIcon from "@/presentation/assets/icons/cancelado-18.svg";
import alteradoIcon from "@/presentation/assets/icons/relogio-18-escuro.svg";
import confirmadoIcon from "@/presentation/assets/icons/check-18-verde.svg";
import clienteIcon from "@/presentation/assets/icons/pessoa-mais-18.svg";
import marcarIcon from "@/presentation/assets/icons/check-duplo-16-laranja.svg";
import { NOTIFICACOES } from "./calendarioExemplo";

const ICONES = {
  novo: { icone: novoIcon, lido: novoLidoIcon, tom: "laranja" },
  cancelado: { icone: canceladoIcon, tom: "vermelho" },
  alterado: { icone: alteradoIcon },
  confirmado: { icone: confirmadoIcon, tom: "verde" },
  cliente: { icone: clienteIcon },
};

function Item({ n }) {
  const config = ICONES[n.tipo];
  // Lida: ícone sem fundo colorido (só o "confirmado" mantém o verde, como no Figma).
  const tom = n.lida && n.tipo !== "confirmado" ? undefined : config.tom;
  return (
    <li className={cn("notificacao", n.lida && "notificacao-lida")}>
      <span
        className={cn("notificacao-icone", tom && `notificacao-icone-${tom}`)}
        aria-hidden="true"
      >
        <img
          src={n.lida && config.lido ? config.lido : config.icone}
          alt=""
          width={18}
          height={18}
        />
      </span>
      <div className="notificacao-textos">
        <p className="notificacao-titulo">{n.titulo}</p>
        <p className="notificacao-texto">{n.texto}</p>
        <p className="notificacao-quando">{n.quando}</p>
      </div>
      {!n.lida && <span className="notificacao-ponto" aria-label="Não lida" role="img" />}
    </li>
  );
}

export function ListaNotificacoes() {
  const [itens, setItens] = useState(NOTIFICACOES);
  const naoLidas = itens.filter((n) => !n.lida);
  const lidas = itens.filter((n) => n.lida);

  return (
    <div className="notificacoes">
      <div className="notificacoes-topo">
        <p className="notificacoes-contagem" aria-live="polite">
          {naoLidas.length === 0
            ? "Tudo lido"
            : `${naoLidas.length} ${naoLidas.length === 1 ? "não lida" : "não lidas"}`}
        </p>
        {naoLidas.length > 0 && (
          <button
            type="button"
            className="notificacoes-marcar"
            onClick={() => setItens((atual) => atual.map((n) => ({ ...n, lida: true })))}
          >
            <img src={marcarIcon} alt="" width={16} height={16} />
            Marcar todas como lidas
          </button>
        )}
      </div>

      {naoLidas.length > 0 && (
        <section className="notificacoes-secao">
          <h2 className="notificacoes-subtitulo">
            Não lidas <span className="notificacoes-contador">{naoLidas.length}</span>
          </h2>
          <ul className="notificacoes-lista">
            {naoLidas.map((n) => (
              <Item key={n.id} n={n} />
            ))}
          </ul>
        </section>
      )}

      <section className="notificacoes-secao">
        <h2 className="notificacoes-subtitulo">Lidas</h2>
        <ul className="notificacoes-lista notificacoes-lista-lidas">
          {lidas.map((n) => (
            <Item key={n.id} n={n} />
          ))}
        </ul>
      </section>
    </div>
  );
}
