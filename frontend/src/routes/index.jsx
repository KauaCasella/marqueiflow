// Todas as rotas do app, separadas por área. Cada arquivo desta pasta cuida de uma área.
import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/presentation/RootLayout";
import { ligarTransicoes } from "@/presentation/utils/transicoes";
import { HomePage, NotFoundPage } from "@/presentation/pages";
import { cadastroRoutes } from "./cadastro";
import { legalRoutes } from "./legal";
import { painelRoutes } from "./painel";
import { publicoRoutes } from "./publico";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <HomePage />, handle: { semLogo: true } },
      ...cadastroRoutes,
      ...painelRoutes,
      ...legalRoutes,
      ...publicoRoutes, // por último: "/:slug" pega qualquer caminho de um nível
      {
        path: "*",
        element: <NotFoundPage />,
        handle: { titulo: "Página não encontrada", semLogo: true, barraNoComputador: true },
      }, // PUB-04
    ],
  },
]);

// Toda troca de tela anima (aba, detalhe, voltar, passos). Ver presentation/utils/transicoes.js.
ligarTransicoes(router);
