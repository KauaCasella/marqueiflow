// Só deixa abrir as telas de dentro (o painel) com login. Sem login, manda para /entrar e,
// depois de entrar, volta para a tela que a pessoa tentou abrir.
import { Navigate, Outlet, useLocation } from "react-router";
import { estaLogado } from "@/infrastructure/api/marqueiflow";

export function RotaProtegida() {
  const location = useLocation();
  if (!estaLogado()) {
    const voltarPara = `${location.pathname}${location.search}`;
    return <Navigate to="/entrar" replace state={{ voltarPara }} />;
  }
  return <Outlet />;
}
