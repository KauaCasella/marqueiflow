// CLT-01 — Clientes (só a tela; dados de exemplo do Figma)
// Celular: só a lista. Computador: a lista à esquerda e, à direita, o espaço dos detalhes,
// que pede para escolher um cliente (ao escolher, abre /painel/clientes/:id com os dois lados).
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { ColunaClientes } from "@/presentation/components/clientes/ColunaClientes";

export default function ClientesPage() {
  return (
    <PainelLayout aba="clientes" className="clientes-painel-layout clientes-tela">
      <header className="clientes-cabecalho">
        <h1 className="clientes-titulo">Clientes</h1>
        <p className="clientes-texto">128 no total</p>
      </header>

      <div className="clientes-tela-lista">
        <ColunaClientes />
      </div>

      <div className="clientes-tela-detalhe clientes-tela-detalhe-vazio">
        <p className="clientes-tela-detalhe-aviso">
          Escolha um cliente na lista para ver os detalhes.
        </p>
      </div>
    </PainelLayout>
  );
}
