import { Link } from "react-router";
import { Button } from "@/presentation/components/ui/Button";
import { LandingGarantias } from "./LandingHero";

const GARANTIAS = [
  "Pronto em poucos minutos",
  "Cliente não baixa app",
  "Sinal direto na sua conta",
];

/** Chamada final antes do rodapé (Figma · Landing v2): cartão branco centralizado. */
export function LandingChamadaFinal() {
  return (
    <section aria-labelledby="chamada-final-titulo" className="landing-chamada-final">
      <div data-revelar className="landing-chamada-final-cartao">
        <p className="landing-chamada-final-selo">Grátis · sem cartão</p>
        <h2 id="chamada-final-titulo" className="landing-chamada-final-titulo">
          Bora deixar sua agenda trabalhar por você?
        </h2>
        <p className="landing-chamada-final-texto">
          Comece em poucos minutos. Sem mensalidade e sem complicação.
        </p>
        <Button as={Link} to="/criar-conta" className="landing-chamada-final-botao">
          Criar minha agenda grátis
        </Button>
        <LandingGarantias itens={GARANTIAS} className="landing-garantias-centro" />
      </div>
    </section>
  );
}
