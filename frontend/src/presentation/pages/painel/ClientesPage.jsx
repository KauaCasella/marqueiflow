// CLT-01 — Clientes (só a tela; dados de exemplo do Figma)
// Celular: só a lista. Computador: a lista à esquerda e, à direita, o espaço dos detalhes,
// que pede para escolher um cliente (ao escolher, abre /painel/clientes/:id com os dois lados).
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { BotaoNovoCliente } from "@/presentation/components/clientes/BotaoNovoCliente";
import { ColunaClientes } from "@/presentation/components/clientes/ColunaClientes";

export default function ClientesPage() {
  return (
    <PainelLayout aba="clientes" className="clientes-painel-layout clientes-tela">
      {/* O total (128) já aparece no filtro "Todos"; no lugar dele, o "+ Novo cliente". */}
      <header className="clientes-cabecalho">
        <h1 className="clientes-titulo">Clientes</h1>
        <BotaoNovoCliente />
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
