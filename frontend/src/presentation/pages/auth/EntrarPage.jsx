// AUTH-03 — Entrar com e-mail e senha ou Google (só a tela; Figma 01 · Entrar — e-mail e senha)
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { PAPEL } from "@/domain/papeis";
import { entrarDemonstracao } from "@/infrastructure/api/marqueiflow";
import { AuthLayout } from "@/presentation/components/auth/AuthLayout";
import { TextField } from "@/presentation/components/ui/TextField";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

export default function EntrarPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // TODO(AUTH-03): ligar ao login quando o back-end existir. Por enquanto entra em modo de
  // demonstração e volta para a tela que pediu o login (ou a agenda).
  // /entrar?como=profissional entra como profissional da equipe (vê menos coisas no painel).
  const entrar = () => {
    const como = new URLSearchParams(location.search).get("como");
    entrarDemonstracao(como === PAPEL.PROFISSIONAL ? PAPEL.PROFISSIONAL : PAPEL.DONO);
    navigate(location.state?.voltarPara ?? "/painel", { replace: true });
  };

  return (
    <AuthLayout
      titulo="Entrar na sua agenda"
      texto="Que bom te ver de novo."
      acao="Entrar"
      onEnviar={entrar}
      onGoogle={entrar}
      rodape={{ pergunta: "Não tem conta?", acao: "Criar conta", to: "/criar-conta" }}
      termos="Ao continuar, você aceita os"
    >
      <TextField
        label="E-mail"
        {...REGRA.email}
        required
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        placeholder="voce@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="entrar-bloco">
        <TextField
          label="Senha"
          required
          type="password"
          autoComplete="current-password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <Link to="/esqueci-senha" className="entrar-link">
          Esqueci minha senha
        </Link>
      </div>
    </AuthLayout>
  );
}
