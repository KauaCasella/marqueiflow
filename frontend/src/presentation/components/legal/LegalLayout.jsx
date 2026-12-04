// LGL-03 — Moldura das páginas legais (Figma 15 · Privacidade e 16 · Termos).
import { useNavigate } from "react-router";
import { IconButton } from "@/presentation/components/ui/IconButton";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

/**
 * secoes: [{ titulo, texto }]. texto pode ser string ou elemento (ex.: link de e-mail).
 * Voltar retorna para a tela anterior (Entrar, Ajustes ou a página do profissional);
 * se a página foi aberta direto, vai para o início.
 */
export function LegalLayout({ titulo, atualizadoEm, intro, secoes }) {
  const navigate = useNavigate();
  const voltar = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

  return (
    <div className="legal-layout">
      <header className="legal-layout-cabecalho">
        <IconButton icon={voltarIcon} iconSize={18} label="Voltar" onClick={voltar} />
        <h1 className="legal-layout-titulo">{titulo}</h1>
      </header>

      <main className="legal-layout-conteudo mov-aparece">
        <div className="legal-layout-bloco">
          <p className="legal-layout-texto">Atualizado em {atualizadoEm}</p>
          <p className="legal-layout-texto-2">{intro}</p>
        </div>

        <hr className="legal-layout-hr" />

        {secoes.map((s) => (
          <section key={s.titulo} className="legal-layout-secao">
            <h2 className="legal-layout-subtitulo">{s.titulo}</h2>
            <p className="legal-layout-texto-3">{s.texto}</p>
          </section>
        ))}
      </main>
    </div>
  );
}
