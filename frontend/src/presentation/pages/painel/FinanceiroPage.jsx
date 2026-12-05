// 12b — Resumo: entradas e saídas do mês em tela própria (só a tela; dados de exemplo do Figma).
// O mesmo conteúdo aparece no topo do Resumo. "Nova entrada ou saída" abre o modal P11.
// No celular a tela abre por cima (sem barra de abas).
import { useState } from "react";
import { useNavigate } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { EntradasESaidas } from "@/presentation/components/financeiro/EntradasESaidas";
import { RegistrarFinanceiroSheet } from "@/presentation/components/financeiro/RegistrarFinanceiroSheet";
import { MES_FINANCEIRO } from "@/presentation/components/financeiro/financeiroExemplo";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

export default function FinanceiroPage() {
  const navigate = useNavigate();
  const [registrando, setRegistrando] = useState(false);

  return (
    <PainelLayout aba="resumo" semAbas className="financeiro-painel-layout">
      <header className="financeiro-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar para o resumo"
          onClick={() => navigate("/painel/resumo")}
        />
        <h1 className="financeiro-titulo">Entradas e saídas</h1>
      </header>

      <div className="financeiro-conteudo">
        <p className="financeiro-mes">{MES_FINANCEIRO}</p>
        <EntradasESaidas />
      </div>

      <footer className="financeiro-rodape">
        <Button className="financeiro-botao" onClick={() => setRegistrando(true)}>
          Nova entrada ou saída
        </Button>
      </footer>

      <RegistrarFinanceiroSheet open={registrando} onClose={() => setRegistrando(false)} />
    </PainelLayout>
  );
}
