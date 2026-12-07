// Menu lateral do painel no computador (Figma · Telas — Profissional (Desktop) · Menu lateral).
// No celular fica escondido e quem aparece é a barra de abas de baixo.
import { Link } from "react-router";
import { abasDoPainel } from "@/presentation/components/painel/abasPainel";
import { Logo } from "@/presentation/components/ui/Logo";
import { BotaoNotificacoes } from "@/presentation/components/agenda/AgendaTopo";
import { cn } from "@/presentation/utils/cn";
import engrenagemIcon from "@/presentation/assets/icons/engrenagem-18.svg";

// Exemplo até existir back-end.
const PERFIL = { iniciais: "RB", nome: "Rafa Barber", plano: "Plano grátis" };

/** onNotificacoes: o sino ao lado da logo abre as notificações. */
export function MenuLateral({ ativa, onNotificacoes }) {
  return (
    <aside className="menu-lateral">
      <div className="menu-lateral-topo">
        <Link to="/painel" aria-label="MarqueiFlow, agenda de hoje" className="menu-lateral-logo">
          <Logo as="span" className="menu-lateral-logo-texto" />
        </Link>
        <BotaoNotificacoes onClick={onNotificacoes} className="menu-lateral-sino" />
      </div>

      <nav aria-label="Painel" className="menu-lateral-itens" data-tour="abas">
        {abasDoPainel().map((aba) => {
          const isAtiva = aba.id === ativa;
          return (
            <Link
              key={aba.id}
              to={aba.to}
              aria-current={isAtiva ? "page" : undefined}
              className={cn("menu-lateral-item", isAtiva && "menu-lateral-item-ativo")}
            >
              {/* Fundo do item ativo: peça própria para deslizar até o item novo ao trocar de seção. */}
              {isAtiva && <span className="menu-lateral-indicador" aria-hidden="true" />}
              {/* Ícone e texto com nome próprio na transição: ficam por cima do fundo que desliza
                  (sem isso o fundo cobre o texto por um instante e ele "pisca"). */}
              <span
                className="menu-lateral-item-conteudo"
                style={{ viewTransitionName: `menu-item-${aba.id}` }}
              >
                <img src={isAtiva ? aba.iconeAtivo : aba.icone} alt="" width={22} height={22} />
                {aba.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* O cartão todo leva para Ajustes; a engrenagem deixa isso visível. */}
      <Link
        to="/painel/ajustes"
        aria-label={`${PERFIL.nome}, ${PERFIL.plano}. Abrir ajustes`}
        title="Ajustes"
        className="menu-lateral-perfil"
      >
        <span className="menu-lateral-perfil-avatar" aria-hidden="true">
          {PERFIL.iniciais}
        </span>
        <span className="menu-lateral-perfil-textos">
          <span className="menu-lateral-perfil-nome">{PERFIL.nome}</span>
          <span className="menu-lateral-perfil-plano">{PERFIL.plano}</span>
        </span>
        <img
          src={engrenagemIcon}
          alt=""
          width={18}
          height={18}
          className="menu-lateral-perfil-engrenagem"
        />
      </Link>
    </aside>
  );
}
