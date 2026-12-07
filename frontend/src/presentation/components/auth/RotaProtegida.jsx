// Só deixa abrir as telas de dentro (o painel) com login. Sem login, manda para /entrar e,
// depois de entrar, volta para a tela que a pessoa tentou abrir.
// Profissional da equipe que abre uma tela só do dono (resumo, WhatsApp, ajustes do negócio)
// volta para a agenda (domain/papeis.js).
import { Navigate, Outlet, useLocation } from "react-router";
import { podeAbrir } from "@/domain/papeis";
import { estaLogado, papelAtual } from "@/infrastructure/api/marqueiflow";

export function RotaProtegida() {
  const location = useLocation();
  if (!estaLogado()) {
    const voltarPara = `${location.pathname}${location.search}`;
    return <Navigate to="/entrar" replace state={{ voltarPara }} />;
  }
  if (!podeAbrir(papelAtual(), location.pathname)) {
    return <Navigate to="/painel" replace />;
  }
  return <Outlet />;
}
