// ONB — Cadastro (um passo por URL: /cadastro/1 … /cadastro/8)
import { useParams } from "react-router";
import { AreaStep } from "@/presentation/components/cadastro/AreaStep";
import { SeuNegocioStep } from "@/presentation/components/cadastro/SeuNegocioStep";
import { ServicosStep } from "@/presentation/components/cadastro/ServicosStep";
import { EquipeStep } from "@/presentation/components/cadastro/EquipeStep";
import { ProfissionaisStep } from "@/presentation/components/cadastro/ProfissionaisStep";
import { HorariosStep } from "@/presentation/components/cadastro/HorariosStep";
import { WhatsAppStep } from "@/presentation/components/cadastro/WhatsAppStep";
import { PixStep } from "@/presentation/components/cadastro/PixStep";
import NotFoundPage from "@/presentation/pages/NotFoundPage";

const PASSOS = {
  1: AreaStep,
  2: SeuNegocioStep,
  3: ServicosStep,
  4: EquipeStep,
  5: ProfissionaisStep,
  6: HorariosStep,
  7: WhatsAppStep,
  8: PixStep,
};

export default function CadastroPassoPage() {
  const { passo } = useParams();
  const Passo = PASSOS[passo];

  return Passo ? <Passo key={passo} /> : <NotFoundPage />;
}
