import { Link, Outlet, ScrollRestoration, useMatches } from "react-router";
import { AvisoGlobal } from "@/presentation/components/ui/AvisoGlobal";
import { Logo } from "@/presentation/components/ui/Logo";
import { cn } from "@/presentation/utils/cn";

/**
 * Raiz das rotas: cada navegação abre a tela no topo (e "voltar" devolve a rolagem anterior).
 * Em cima de toda tela vai a faixa com a logo no canto direito. Na rota, o handle controla:
 * - semLogo: a tela já mostra a logo grande (Entrar, início, link não encontrado), então sem faixa;
 * - logoInicio: tocar na logo volta para a página inicial (telas de cadastro). No computador, nessas
 *   telas a faixa vira uma barra branca com a logo à esquerda.
 */
export function RootLayout() {
  const matches = useMatches();
  const semLogo = matches.some((m) => m.handle?.semLogo);
  const logoInicio = matches.some((m) => m.handle?.logoInicio);
  const logo = <Logo as="span" className="root-layout-logo" />;

  return (
    <div className="root-layout">
      <ScrollRestoration />
      {!semLogo && (
        <div className={cn("root-layout-bloco", logoInicio && "root-layout-bloco-inicio")}>
          {logoInicio ? (
            <Link to="/" aria-label="MarqueiFlow, página inicial" className="root-layout-link">
              {logo}
            </Link>
          ) : (
            logo
          )}
        </div>
      )}
      <Outlet />
      <AvisoGlobal />
    </div>
  );
}
