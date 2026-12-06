// AUTH — Moldura das telas de entrada (Figma 01 · Entrar — e-mail e senha). A Criar conta usa a mesma.
// No computador: painel da marca à esquerda e o formulário numa coluna de 400 px à direita.
import { Link } from "react-router";
import { PainelDaMarca } from "@/presentation/components/auth/PainelDaMarca";
import { Button } from "@/presentation/components/ui/Button";
import { Logo } from "@/presentation/components/ui/Logo";
import { validarFormulario } from "@/presentation/utils/validarFormulario";

/**
 * titulo/texto: cabeçalho. children: os campos. acao: rótulo do botão principal.
 * onEnviar: botão principal; onGoogle: "Continuar com Google" (sem ele, some o botão e o "ou").
 * rodape: { pergunta, acao, to } — ex.: "Não tem conta?" + "Criar conta".
 * termos: frase antes dos links legais (sem ela, somem os links).
 */
export function AuthLayout({ titulo, texto, children, acao, onEnviar, onGoogle, rodape, termos }) {
  const enviar = (e) => {
    e.preventDefault();
    // Campo obrigatório vazio (ou e-mail errado): mostra o erro nele e não envia.
    if (!validarFormulario(e.currentTarget)) return;
    onEnviar();
  };

  return (
    <div className="auth-layout-tela">
      <PainelDaMarca />
      <form onSubmit={enviar} noValidate className="auth-layout">
        <div className="auth-layout-bloco">
          <Link to="/" aria-label="MarqueiFlow, página inicial" className="auth-layout-link">
            <Logo as="span" />
          </Link>
          <div className="auth-layout-bloco-2">
            <h1 className="auth-layout-titulo">{titulo}</h1>
            <p className="auth-layout-texto">{texto}</p>
          </div>

          {children}

          <Button type="submit" className="auth-layout-botao">
            {acao}
          </Button>
          {onGoogle && (
            <>
              <div className="auth-layout-bloco-3" aria-hidden="true">
                <span className="auth-layout-rotulo" />
                <span className="auth-layout-rotulo-2">ou</span>
                <span className="auth-layout-rotulo" />
              </div>
              <Button variant="secundario" className="auth-layout-botao" onClick={onGoogle}>
                Continuar com Google
              </Button>
            </>
          )}
        </div>

        <footer className="auth-layout-rodape">
          <p className="auth-layout-texto-2">
            {rodape.pergunta}{" "}
            <Link to={rodape.to} className="auth-layout-link-2">
              {rodape.acao}
            </Link>
          </p>
          {termos && (
            <p className="auth-layout-texto-3">
              {termos}{" "}
              <Link to="/termos" className="auth-layout-link-3">
                Termos de uso
              </Link>{" "}
              e a{" "}
              <Link to="/privacidade" className="auth-layout-link-3">
                Política de privacidade
              </Link>
              .
            </p>
          )}
        </footer>
      </form>
    </div>
  );
}
