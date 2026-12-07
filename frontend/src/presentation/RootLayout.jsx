import { useEffect } from "react";
import { Link, Outlet, ScrollRestoration, useMatches } from "react-router";
import { AvisoGlobal } from "@/presentation/components/ui/AvisoGlobal";
import { Logo } from "@/presentation/components/ui/Logo";
import { cn } from "@/presentation/utils/cn";

/**
 * Raiz das rotas: cada navegação abre a tela no topo (e "voltar" devolve a rolagem anterior).
 * Em cima de toda tela vai a faixa com a logo no canto direito. Na rota, o handle controla:
 * - semLogo: a tela já mostra a logo grande (Entrar, início, link não encontrado), então sem faixa;
 * - barraNoComputador: junto com semLogo, mostra a barra do cliente só no computador (a tela
 *   esconde a própria logo nesse tamanho). Usado no link não encontrado (Figma 14).
 * - logoInicio: tocar na logo volta para a página inicial (telas de cadastro). No computador, nessas
 *   telas a faixa vira uma barra branca com a logo à esquerda.
 * - barraCliente: telas do cliente. No computador a faixa vira uma barra branca com a logo à
 *   esquerda e "Meus horários" à direita (Figma · Telas — Cliente (Desktop) · Barra superior).
 * - titulo: o nome da tela na aba do navegador ("Agenda · MarqueiFlow"). Pode ser uma função que
 *   recebe os params da rota (ex.: o nome do negócio na página pública).
 */
export function RootLayout() {
  const matches = useMatches();
  const semLogo = matches.some((m) => m.handle?.semLogo);
  const logoInicio = matches.some((m) => m.handle?.logoInicio);
  const barraNoComputador = semLogo && matches.some((m) => m.handle?.barraNoComputador);
  const barraCliente = barraNoComputador || matches.some((m) => m.handle?.barraCliente);
  const logo = <Logo as="span" className="root-layout-logo" />;

  const comTitulo = matches.findLast((m) => m.handle?.titulo);
  const titulo = comTitulo?.handle.titulo;
  const tituloDaTela = typeof titulo === "function" ? titulo(comTitulo.params) : titulo;
  useEffect(() => {
    document.title = tituloDaTela ? `${tituloDaTela} · MarqueiFlow` : "MarqueiFlow";
  }, [tituloDaTela]);

  return (
    <div className="root-layout">
      <ScrollRestoration />
      {(!semLogo || barraNoComputador) && (
        <div
          className={cn(
            "root-layout-bloco",
            barraNoComputador && "root-layout-bloco-so-computador",
            logoInicio && "root-layout-bloco-inicio",
            barraCliente && "root-layout-bloco-cliente",
          )}
        >
          {logoInicio ? (
            <Link to="/" aria-label="MarqueiFlow, página inicial" className="root-layout-link">
              {logo}
            </Link>
          ) : (
            logo
          )}
          {barraCliente && (
            <Link to="/meus-horarios" className="root-layout-meus">
              Meus horários
            </Link>
          )}
        </div>
      )}
      <Outlet />
      <AvisoGlobal />
    </div>
  );
}
