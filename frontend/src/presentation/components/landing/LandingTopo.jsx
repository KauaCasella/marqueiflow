import { Link } from "react-router";
import { Button } from "@/presentation/components/ui/Button";
import { Logo } from "@/presentation/components/ui/Logo";

const LINKS = [
  { href: "#como-funciona", rotulo: "Como funciona" },
  { href: "#para-quem", rotulo: "Para quem" },
  { href: "#perguntas", rotulo: "Perguntas" },
];

/**
 * Topo da landing (Figma · Landing v2): logo, links para as seções (só no computador), Entrar e,
 * no computador, o botão de criar.
 */
export function LandingTopo() {
  return (
    <header className="landing-topo">
      <Link to="/" aria-label="MarqueiFlow, página inicial">
        <Logo as="span" className="landing-topo-logo" />
      </Link>
      <nav aria-label="Seções da página" className="landing-topo-links">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="landing-topo-link">
            {l.rotulo}
          </a>
        ))}
      </nav>
      <div className="landing-topo-acoes">
        <Button as={Link} to="/entrar" variant="texto">
          Entrar
        </Button>
        <Button as={Link} to="/criar-conta" className="landing-topo-criar">
          Criar minha agenda
        </Button>
      </div>
    </header>
  );
}
