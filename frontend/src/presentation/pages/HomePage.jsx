// LP-01 — Landing page da rota principal (Figma · Landing page · Landing v2, celular e computador).
// A chamada principal entra ao abrir; o resto aparece subindo ao rolar (useRevelarAoRolar).
import { useRef } from "react";
import { LandingChamadaFinal } from "@/presentation/components/landing/LandingChamadaFinal";
import { LandingComoFunciona } from "@/presentation/components/landing/LandingComoFunciona";
import { LandingDores } from "@/presentation/components/landing/LandingDores";
import { LandingFuncionalidades } from "@/presentation/components/landing/LandingFuncionalidades";
import { LandingHero } from "@/presentation/components/landing/LandingHero";
import { LandingParaQuem } from "@/presentation/components/landing/LandingParaQuem";
import { LandingPerguntas } from "@/presentation/components/landing/LandingPerguntas";
import { LandingPreco } from "@/presentation/components/landing/LandingPreco";
import { LandingPromessas } from "@/presentation/components/landing/LandingPromessas";
import { LandingRodape } from "@/presentation/components/landing/LandingRodape";
import { LandingTopo } from "@/presentation/components/landing/LandingTopo";
import { useRevelarAoRolar } from "@/presentation/utils/useRevelarAoRolar";

export default function HomePage() {
  const raizRef = useRef(null);
  useRevelarAoRolar(raizRef);

  return (
    <div ref={raizRef} className="landing">
      <LandingTopo />
      <main className="landing-conteudo">
        <LandingHero />
        <LandingPromessas />
        <LandingParaQuem />
        <LandingDores />
        <LandingComoFunciona />
        <LandingFuncionalidades />
        <LandingPreco />
        <LandingPerguntas />
        <LandingChamadaFinal />
      </main>
      <LandingRodape />
    </div>
  );
}
