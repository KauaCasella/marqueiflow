// LP-01 — Landing page da rota principal (Figma · Landing page, celular e computador).
// A chamada principal entra ao abrir; o resto aparece subindo ao rolar (useRevelarAoRolar).
import { useRef } from "react";
import { LandingComoFunciona } from "@/presentation/components/landing/LandingComoFunciona";
import { LandingHero } from "@/presentation/components/landing/LandingHero";
import { LandingParaQuem } from "@/presentation/components/landing/LandingParaQuem";
import { LandingPerguntas } from "@/presentation/components/landing/LandingPerguntas";
import { LandingPreco } from "@/presentation/components/landing/LandingPreco";
import { LandingRodape } from "@/presentation/components/landing/LandingRodape";
import { LandingTopo } from "@/presentation/components/landing/LandingTopo";
import { LandingVantagens } from "@/presentation/components/landing/LandingVantagens";
import { useRevelarAoRolar } from "@/presentation/utils/useRevelarAoRolar";

export default function HomePage() {
  const raizRef = useRef(null);
  useRevelarAoRolar(raizRef);

  return (
    <div ref={raizRef} className="landing">
      <LandingTopo />
      <main className="landing-conteudo">
        <LandingHero />
        <LandingComoFunciona />
        <LandingVantagens />
        <LandingParaQuem />
        <LandingPreco />
        <LandingPerguntas />
      </main>
      <LandingRodape />
    </div>
  );
}
