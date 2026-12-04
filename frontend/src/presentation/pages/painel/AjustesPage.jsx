// AJ-01 — Ajustes (só a tela; dados de exemplo do Figma)
// "Sair" pede confirmação (modal P7) antes de voltar para a tela Entrar.
// Copiar o link troca o ícone por um check verde por 2 s, para mostrar que deu certo.
import { useState } from "react";
import { useNavigate } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { SairDaContaSheet } from "@/presentation/components/ajustes/SairDaContaSheet";
import { SecaoAjustes } from "@/presentation/components/ajustes/SecaoAjustes";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { cn } from "@/presentation/utils/cn";
import copiarIcon from "@/presentation/assets/icons/copiar-15.svg";
import copiadoIcon from "@/presentation/assets/icons/check.svg";

// Exemplo até existir back-end.
const SLUG = "rafabarber";

const copiarLink = async () => {
  try {
    await navigator.clipboard.writeText(`https://marqueiflow.com.br/${SLUG}`);
  } catch {
    // Sem permissão de área de transferência: nada a fazer nesta fase.
  }
};

const ATENDIMENTO = [
  { id: "servicos", label: "Serviços", valor: "3", to: "/painel/ajustes/servicos" },
  { id: "horarios", label: "Horários", valor: "Seg a Sáb, 9h–19h", to: "/painel/ajustes/horarios" },
  { id: "folgas", label: "Folgas e bloqueios", valor: "1 ativa", to: "/painel/ajustes/folgas" },
];

const PAGAMENTO = [
  { id: "pix", label: "Chave Pix", valor: "rafabarber@email.com", to: "/painel/ajustes/pagamento" },
  { id: "sinal", label: "Sinal", valor: "30% em serviços longos", to: "/painel/ajustes/pagamento" },
];

const CONTA = [
  { id: "plano", label: "Plano", valor: "Grátis", to: "/painel/ajustes/plano" },
  { id: "privacidade", label: "Política de privacidade", to: "/privacidade" },
  { id: "termos", label: "Termos de uso", to: "/termos" },
];

export default function AjustesPage() {
  const navigate = useNavigate();
  const [saindo, setSaindo] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    await copiarLink();
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };
  const conta = [
    ...CONTA,
    { id: "sair", label: "Sair", perigo: true, onClick: () => setSaindo(true) },
  ];

  return (
    <PainelLayout aba="ajustes" className="ajustes-painel-layout">
      <h1 className="ajustes-titulo">Ajustes</h1>

      <section className="ajustes-secao">
        <span className="ajustes-rotulo">RB</span>
        <div className="ajustes-bloco">
          <p className="ajustes-texto">Rafa Barber</p>
          <p className="ajustes-texto-2">
            <span className="ajustes-rotulo-2">marqueiflow.com.br/</span>
            <span className="ajustes-rotulo-3">{SLUG}</span>
          </p>
        </div>
        <IconButton
          icon={copiado ? copiadoIcon : copiarIcon}
          iconSize={15}
          label={copiado ? "Link copiado" : "Copiar link"}
          onClick={copiar}
          className={cn("ajustes-botao-icone", copiado && "ajustes-botao-icone-copiado")}
        />
      </section>

      <SecaoAjustes titulo="Atendimento" itens={ATENDIMENTO} />
      <SecaoAjustes titulo="Pagamento" itens={PAGAMENTO} />
      <SecaoAjustes titulo="Conta" itens={conta} />

      {/* TODO(AJ-01): encerrar a sessão de verdade quando o back-end existir. */}
      <SairDaContaSheet
        open={saindo}
        onClose={() => setSaindo(false)}
        onConfirmar={() => navigate("/entrar")}
      />
    </PainelLayout>
  );
}
