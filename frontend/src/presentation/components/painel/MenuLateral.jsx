// Menu lateral do painel no computador (Figma · Telas — Profissional (Desktop) · Menu lateral).
// No celular fica escondido e quem aparece é a barra de abas de baixo.
import { Link } from "react-router";
import { ABAS_PAINEL } from "@/presentation/components/painel/abasPainel";
import { Logo } from "@/presentation/components/ui/Logo";
import { cn } from "@/presentation/utils/cn";

// Exemplo até existir back-end.
const PERFIL = { iniciais: "RB", nome: "Rafa Barber", plano: "Plano grátis" };

export function MenuLateral({ ativa }) {
  return (
    <aside className="menu-lateral">
      <Link to="/painel" aria-label="MarqueiFlow, agenda de hoje" className="menu-lateral-logo">
        <Logo as="span" className="menu-lateral-logo-texto" />
      </Link>

      <nav aria-label="Painel" className="menu-lateral-itens">
        {ABAS_PAINEL.map((aba) => {
          const isAtiva = aba.id === ativa;
          return (
            <Link
              key={aba.id}
              to={aba.to}
              aria-current={isAtiva ? "page" : undefined}
              className={cn("menu-lateral-item", isAtiva && "menu-lateral-item-ativo")}
            >
              <img src={isAtiva ? aba.iconeAtivo : aba.icone} alt="" width={22} height={22} />
              {aba.label}
            </Link>
          );
        })}
      </nav>

      <Link to="/painel/ajustes" className="menu-lateral-perfil">
        <span className="menu-lateral-perfil-avatar" aria-hidden="true">
          {PERFIL.iniciais}
        </span>
        <span className="menu-lateral-perfil-textos">
          <span className="menu-lateral-perfil-nome">{PERFIL.nome}</span>
          <span className="menu-lateral-perfil-plano">{PERFIL.plano}</span>
        </span>
      </Link>
    </aside>
  );
}
