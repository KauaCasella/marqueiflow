// Rotas das páginas legais.
import { PrivacidadePage, TermosPage } from "@/presentation/pages/legal";

export const legalRoutes = [
  {
    path: "/privacidade",
    element: <PrivacidadePage />,
    handle: { titulo: "Política de privacidade" },
  }, // LGL-03
  { path: "/termos", element: <TermosPage />, handle: { titulo: "Termos de uso" } }, // LGL-03
];
