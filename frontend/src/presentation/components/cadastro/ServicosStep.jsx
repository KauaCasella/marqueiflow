// ONB — Cadastro 3/8: serviços sugeridos para a área escolhida no passo 1 (sugestões de exemplo).
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Checkbox } from "@/presentation/components/ui/Checkbox";
import { DashedButton } from "@/presentation/components/ui/DashedButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import maisIcon from "@/presentation/assets/icons/mais.svg";
import lapisIcon from "@/presentation/assets/icons/lapis-18.svg";
import { lerArea, nomeDaArea, SUGESTOES_POR_AREA } from "./areasCadastro";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

export function ServicosStep() {
  const navigate = useNavigate();
  const [area] = useState(lerArea);
  const sugestoes = SUGESTOES_POR_AREA[area] ?? [];
  const doZero = sugestoes.length === 0;
  const [marcados, setMarcados] = useState(
    () => new Set(sugestoes.filter((s) => s.marcado).map((s) => s.id)),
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
      submitLabel={
        doZero
          ? "Continuar"
          : total === 1
            ? "Continuar com 1 serviço"
            : `Continuar com ${total} serviços`
      }
      canSubmit={doZero || total > 0}
      onSubmit={() => navigate("/cadastro/4")}
      onBack={() => navigate("/cadastro/2")}
    >
      <section className="servicos-step-sugestoes">
        <div className="servicos-step-topo">
          <h2 className="servicos-step-subtitulo">
            {doZero ? "Você monta do zero" : `Sugestões para ${nomeDaArea(area)}`}
          </h2>
          <Link to="/cadastro/1" className="cadastro-link-laranja">
            Trocar área
          </Link>
        </div>
        {doZero ? (
          <p className="servicos-step-vazio">
            Ainda não temos sugestões para a sua área. Adicione seus serviços abaixo, ou continue e
            cadastre depois em Ajustes.
          </p>
        ) : (
          <ListGroup className="mov-lista">
            {sugestoes.map((s) => {
              const marcado = marcados.has(s.id);
              return (
                <div
                  key={s.id}
                  className={cn(
                    "servicos-step-linha",
                    !marcado && "servicos-step-linha-desmarcada",
                  )}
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
        )}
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
