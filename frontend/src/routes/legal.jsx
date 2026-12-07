// Rotas das páginas legais.
import { PrivacidadePage, TermosPage } from "@/presentation/pages/legal";

export const legalRoutes = [
  {
    path: "/privacidade",
    element: <PrivacidadePage />,
    handle: { barraCliente: true, titulo: "Política de privacidade" },
  }, // LGL-03
  {
    path: "/termos",
    element: <TermosPage />,
    handle: { barraCliente: true, titulo: "Termos de uso" },
  }, // LGL-03
];
