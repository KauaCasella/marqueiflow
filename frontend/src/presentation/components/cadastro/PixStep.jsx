// ONB — Cadastro 8/8: Pix e sinal (opcional; só a tela)
import { useNavigate } from "react-router";
import { PixCampos } from "@/presentation/components/pagamento/PixCampos";
import { CadastroLayout } from "./CadastroLayout";

export function PixStep() {
  const navigate = useNavigate();
  const concluir = () => navigate("/cadastro/pronto");

  return (
    <CadastroLayout
      passo={8}
      passoDetalhe="opcional"
      title="Como você recebe o sinal?"
      description="O cliente paga direto para você. A gente não toca no dinheiro."
      submitLabel="Concluir cadastro"
      onSubmit={concluir}
      onBack={() => navigate("/cadastro/7")}
      backIcon="18"
      acaoSecundaria={{ label: "Configurar depois", onClick: concluir }}
    >
      <PixCampos />
    </CadastroLayout>
  );
}
