// PUB-04 — Link não encontrado (Figma 14). Também é a página de qualquer endereço que não existe.
import { Link } from "react-router";
import { LinksLegais } from "@/presentation/components/legal/LinksLegais";
import { Logo } from "@/presentation/components/ui/Logo";
import buscaIcon from "@/presentation/assets/icons/busca-28.svg";

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <main className="not-found-conteudo">
        <Logo className="not-found-logo" />

        <section className="not-found-secao mov-lista">
          <span className="not-found-rotulo">
            <img src={buscaIcon} alt="" width={28} height={28} />
          </span>
          <h1 className="not-found-titulo">Não achamos essa agenda.</h1>
          <p className="not-found-texto">
            O link pode estar com algum erro ou o profissional mudou o endereço. Confira com quem te
            mandou.
          </p>
        </section>

        <Link to="/meus-horarios" className="not-found-link">
          Ver meus horários
        </Link>
      </main>

      <footer className="not-found-rodape">
        <Link to="/criar-conta" className="not-found-link-2">
          <span className="not-found-rotulo-2">Você atende clientes?</span>
          <span className="not-found-rotulo-3">
            Crie sua agenda grátis com <Logo as="span" className="not-found-logo-2" />
          </span>
        </Link>
        <LinksLegais />
      </footer>
    </div>
  );
}
