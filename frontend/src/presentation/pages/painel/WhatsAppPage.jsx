// Aba WhatsApp do painel. As telas dela (Figma · seção 5 · WhatsApp, 17 a 17g) entram na próxima
// etapa; por enquanto a aba leva para conectar o número, como no passo 7 do cadastro.
import { Link } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { Button } from "@/presentation/components/ui/Button";

export default function WhatsAppPage() {
  return (
    <PainelLayout aba="whatsapp" className="whatsapp-painel-layout">
      <h1 className="agenda-topo-titulo">WhatsApp</h1>
      <p className="semana-texto-2">
        Conecte o WhatsApp do negócio para seus clientes receberem confirmações e lembretes.
      </p>
      <Button as={Link} to="/cadastro/7">
        Conectar WhatsApp
      </Button>
    </PainelLayout>
  );
}
