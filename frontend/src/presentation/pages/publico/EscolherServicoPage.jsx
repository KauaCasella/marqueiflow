// BOOK-01 — Passo 1 de 3: escolher o serviço e com quem (Figma 01b, celular e computador).
// /:slug/agendar?servico=corte-barba já chega com o serviço tocado na página do profissional.
// "Com quem?" só aparece quando mais de uma pessoa faz o serviço.
import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { FluxoAgendar } from "@/presentation/components/agendamento/FluxoAgendar";
import { Button } from "@/presentation/components/ui/Button";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { PessoaChips } from "@/presentation/components/ui/PessoaChips";
import { cn } from "@/presentation/utils/cn";
import {
  NEGOCIO,
  QUALQUER_UM,
  SERVICOS_PUBLICOS,
  acharServico,
  detalheDoServico,
  escolhaNaUrl,
  lerEscolha,
  precoEmReais,
  profissionaisDo,
} from "@/presentation/components/agendamento/agendarExemplo";

export default function EscolherServicoPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const inicial = lerEscolha(params);
  const [servicoId, setServicoId] = useState(inicial.servico?.id ?? null);
  const [com, setCom] = useState(inicial.profissional?.id ?? QUALQUER_UM);

  const servico = acharServico(servicoId);
  const equipe = profissionaisDo(servico);
  // Quem não faz o serviço novo deixa de estar escolhido.
  const comValido = equipe.some((p) => p.id === com) ? com : QUALQUER_UM;
  const quem = equipe.find((p) => p.id === comValido);

  const opcoesDeQuem = [
    { value: QUALQUER_UM, label: "Sem preferência" },
    ...equipe.map((p) => ({ value: p.id, label: p.nome.split(" ")[0], iniciais: p.iniciais })),
  ];

  const continuar = () =>
    navigate(`/${slug}/agendar/horario${escolhaNaUrl({ servico: servico.id, com: comValido })}`);

  return (
    <FluxoAgendar
      titulo="Escolha o serviço"
      passo={1}
      nomeDoPasso="Serviço"
      onVoltar={() => navigate(`/${slug}`)}
      tituloResumo="Resumo"
      resumoNoCelular={false}
      resumo={
        servico && (
          <ListGroup>
            <ListRow
              title={servico.nome}
              description={`${servico.minutos} min · ${quem ? `com ${quem.nome.split(" ")[0]}` : NEGOCIO.nome}`}
              trailing={precoEmReais(servico.preco)}
            />
          </ListGroup>
        )
      }
      acao={
        <Button disabled={!servico} onClick={continuar}>
          <span key={servico?.id ?? "sem"} className="troca-suave">
            {servico ? `Continuar · ${servico.nome}` : "Escolha um serviço"}
          </span>
        </Button>
      }
    >
      <h2 className="escolher-servico-subtitulo">Serviços</h2>
      {/* Mesma lista de rádio do "Trocar serviço" (C5). */}
      <ListGroup dividerClassName="trocar-servico-lista-divisoria" className="trocar-servico-lista">
        {SERVICOS_PUBLICOS.map((s) => {
          const ativo = s.id === servicoId;
          return (
            <label
              key={s.id}
              className="trocar-servico-rotulo-campo trocar-servico-rotulo-campo-sem-nao-cabe"
            >
              <input
                type="radio"
                name="servico"
                value={s.id}
                checked={ativo}
                onChange={() => setServicoId(s.id)}
                className="trocar-servico-entrada peer"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "trocar-servico-rotulo",
                  ativo ? "trocar-servico-rotulo-escolhido" : "trocar-servico-rotulo-sem-escolhido",
                )}
              >
                {ativo && <span className="trocar-servico-rotulo-2" />}
              </span>
              <span className="trocar-servico-rotulo-3">
                <span className="trocar-servico-rotulo-4">{s.nome}</span>
                <span className="trocar-servico-rotulo-5">{detalheDoServico(s)}</span>
              </span>
              <span className="trocar-servico-rotulo-6">{precoEmReais(s.preco)}</span>
            </label>
          );
        })}
      </ListGroup>

      {equipe.length > 1 && (
        <section className="escolher-servico-quem" aria-labelledby="com-quem-titulo">
          <h2 id="com-quem-titulo" className="escolher-servico-quem-titulo">
            Com quem?
          </h2>
          <PessoaChips
            label="Com quem?"
            opcoes={opcoesDeQuem}
            value={comValido}
            onChange={setCom}
          />
          <p className="escolher-servico-dica">
            Sem preferência mostra o primeiro horário livre de qualquer profissional.
          </p>
        </section>
      )}
    </FluxoAgendar>
  );
}
