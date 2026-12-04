// AJ-05 — Ajustes › Pagamento: chave Pix e sinal (só a tela; dados de exemplo do Figma)
// Sem tela própria no Figma: reaproveita os campos do Cadastro 4/4 na moldura de Ajustes › Horários.
import { useNavigate } from "react-router";
import { MolduraAjustes } from "@/presentation/components/ajustes/MolduraAjustes";
import { PixCampos } from "@/presentation/components/pagamento/PixCampos";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

// Exemplo até existir back-end.
const EXEMPLO = { chave: "rafabarber@email.com", nome: "Rafael Barbosa" };

export default function PagamentoPage() {
  const navigate = useNavigate();
  const voltar = () => navigate("/painel/ajustes");

  return (
    <MolduraAjustes>
      <div className="pagamento">
        <header className="pagamento-cabecalho">
          <IconButton icon={voltarIcon} iconSize={18} label="Voltar" onClick={voltar} />
          <h1 className="pagamento-titulo">Pagamento</h1>
        </header>

        <main className="pagamento-conteudo">
          <p className="pagamento-texto">
            O cliente paga direto para você. A gente não toca no dinheiro.
          </p>
          <PixCampos inicial={EXEMPLO} />
        </main>

        <footer className="pagamento-rodape">
          <Button className="pagamento-botao" onClick={voltar}>
            Salvar alterações
          </Button>
        </footer>
      </div>
    </MolduraAjustes>
  );
}
