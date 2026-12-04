// ONB — Cadastro 3/8: serviços sugeridos para a área (só a tela; sugestões de exemplo do Figma)
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Checkbox } from "@/presentation/components/ui/Checkbox";
import { DashedButton } from "@/presentation/components/ui/DashedButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import maisIcon from "@/presentation/assets/icons/mais.svg";
import lapisIcon from "@/presentation/assets/icons/lapis-18.svg";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

// Sugestões de Barbearia até existir back-end.
const SUGESTOES = [
  { id: "corte", nome: "Corte", detalhe: "30 min", preco: "R$ 40", marcado: true },
  { id: "barba", nome: "Barba", detalhe: "20 min", preco: "R$ 25", marcado: true },
  {
    id: "corte-barba",
    nome: "Corte + barba",
    detalhe: "50 min · sinal de R$ 18",
    preco: "R$ 60",
    marcado: true,
  },
  { id: "pigmentacao", nome: "Pigmentação", detalhe: "40 min", preco: "R$ 50", marcado: false },
  { id: "sobrancelha", nome: "Sobrancelha", detalhe: "10 min", preco: "R$ 15", marcado: false },
  { id: "infantil", nome: "Corte infantil", detalhe: "30 min", preco: "R$ 35", marcado: false },
];

export function ServicosStep() {
  const navigate = useNavigate();
  const [marcados, setMarcados] = useState(
    () => new Set(SUGESTOES.filter((s) => s.marcado).map((s) => s.id)),
  );

  const alternar = (id, marcar) =>
    setMarcados((atual) => {
      const novo = new Set(atual);
      if (marcar) novo.add(id);
      else novo.delete(id);
      return novo;
    });

  const total = marcados.size;

  return (
    <CadastroLayout
      passo={3}
      title="Quais serviços você oferece?"
      description="Separamos os mais pedidos na sua área. Marque o que você faz e ajuste preço e tempo depois."
      submitLabel={total === 1 ? "Continuar com 1 serviço" : `Continuar com ${total} serviços`}
      canSubmit={total > 0}
      onSubmit={() => navigate("/cadastro/4")}
      onBack={() => navigate("/cadastro/2")}
    >
      <section className="servicos-step-sugestoes">
        <div className="servicos-step-topo">
          <h2 className="servicos-step-subtitulo">Sugestões para Barbearia</h2>
          <Link to="/cadastro/1" className="cadastro-link-laranja">
            Trocar área
          </Link>
        </div>
        <ListGroup className="mov-lista">
          {SUGESTOES.map((s) => {
            const marcado = marcados.has(s.id);
            return (
              <div
                key={s.id}
                className={cn("servicos-step-linha", !marcado && "servicos-step-linha-desmarcada")}
              >
                <label className="servicos-step-rotulo">
                  <Checkbox checked={marcado} onChange={(v) => alternar(s.id, v)} />
                  <span className="servicos-step-texto-linha">
                    <span className="servicos-step-nome">{s.nome}</span>
                    <span className="servicos-step-detalhe">{s.detalhe}</span>
                  </span>
                  <span className="servicos-step-preco">{s.preco}</span>
                </label>
                <Link
                  to="/cadastro/servicos/editar"
                  aria-label={`Editar ${s.nome}`}
                  className="cadastro-botao-lapis"
                >
                  <img src={lapisIcon} alt="" width={14} height={14} />
                </Link>
              </div>
            );
          })}
        </ListGroup>
      </section>

      <DashedButton icon={maisIcon} onClick={() => navigate("/cadastro/servicos/novo")}>
        Adicionar outro serviço
      </DashedButton>
      <CadastroNota>
        Os preços são sugestões. Toque em um serviço para ajustar valor, tempo e sinal.
      </CadastroNota>
    </CadastroLayout>
  );
}
