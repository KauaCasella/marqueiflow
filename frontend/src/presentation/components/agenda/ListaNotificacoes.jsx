// 08d — Lista de notificações (só a tela; exemplos do Figma).
// No celular vira a tela /painel/notificacoes; no computador abre numa gaveta à direita.
import { useEffect, useRef, useState } from "react";
import { trocarComTransicao } from "@/presentation/utils/transicoes";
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
    <li
      className={cn("notificacao", n.lida && "notificacao-lida")}
      style={{ viewTransitionName: `notificacao-${n.id}` }}
    >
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
  // "Marcar todas": os pontos laranja somem um depois do outro e só então os itens descem para Lidas.
  const [marcando, setMarcando] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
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
            onClick={() => {
              if (marcando) return;
              setMarcando(true);
              const espera = Math.min(naoLidas.length, 8) * 35 + 150;
              timer.current = setTimeout(() => {
                trocarComTransicao(() => {
                  setMarcando(false);
                  setItens((atual) => atual.map((n) => ({ ...n, lida: true })));
                });
              }, espera);
            }}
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
          <ul className="notificacoes-lista" data-marcando={marcando || undefined}>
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
