// BOOK-01 — Escolher horário (só a tela; dados de exemplo do Figma 02 e 11)
// /:slug/agendar?servico=corte mostra os horários do serviço tocado na página do profissional.
// Sem serviço na URL (botão "Agendar"), pede primeiro o serviço.
// Quando mais de uma pessoa faz o serviço, o cliente escolhe com quem (ou "Qualquer um").
// Com ?estado=lotado, o dia de hoje aparece lotado.
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { SeletorDias } from "@/presentation/components/agendamento/SeletorDias";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { PessoaChips } from "@/presentation/components/ui/PessoaChips";
import { StepProgress } from "@/presentation/components/ui/StepProgress";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import {
  DIAS,
  NEGOCIO,
  QUALQUER_UM,
  SERVICOS_PUBLICOS,
  detalheDoServico,
  escolhaNaUrl,
  lerEscolha,
  periodosPara,
  precoEmReais,
  profissionaisDo,
} from "@/presentation/components/agendamento/agendarExemplo";

export default function EscolherHorarioPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const escolha = lerEscolha(params);

  return escolha.servico ? (
    // A key recomeça a escolha quando o serviço muda.
    <EscolherHorario key={escolha.servico.id} slug={slug} escolha={escolha} params={params} />
  ) : (
    <EscolherServico slug={slug} />
  );
}

function Cabecalho({ titulo, onVoltar }) {
  return (
    <>
      <header className="escolher-horario-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar"
          onClick={onVoltar}
          className="escolher-horario-botao-icone"
        />
        <h1 className="escolher-horario-titulo">{titulo}</h1>
      </header>
      <StepProgress current={1} total={3} className="escolher-horario-passos" />
    </>
  );
}

/** Sem serviço escolhido: a lista de serviços, cada um leva aos horários dele. */
function EscolherServico({ slug }) {
  const navigate = useNavigate();
  return (
    <div className="escolher-horario">
      <Cabecalho titulo="Escolha o serviço" onVoltar={() => navigate(`/${slug}`)} />
      <main className="escolher-horario-conteudo">
        <ListGroup>
          {SERVICOS_PUBLICOS.map((s) => (
            <Link
              key={s.id}
              to={`/${slug}/agendar${escolhaNaUrl({ servico: s.id })}`}
              className="profissional-link-2"
            >
              <ListRow
                title={s.nome}
                description={detalheDoServico(s)}
                trailing={precoEmReais(s.preco)}
              />
            </Link>
          ))}
        </ListGroup>
      </main>
    </div>
  );
}

function EscolherHorario({ slug, escolha, params }) {
  const navigate = useNavigate();
  const { servico } = escolha;
  const equipe = profissionaisDo(servico);
  const [com, setCom] = useState(escolha.profissional?.id ?? QUALQUER_UM);
  const [dia, setDia] = useState(escolha.dia?.id ?? "9");
  const [hora, setHora] = useState(escolha.hora ?? "17:00");

  // Exemplo do Figma 11: com ?estado=lotado, a segunda (9) aparece sem horários.
  const diaLotado = params.get("estado") === "lotado" ? "9" : null;
  const lotado = dia === diaLotado;
  // TODO(BOOK-01): horários livres do back-end para o serviço, a pessoa e o dia.
  const periodos = periodosPara(servico);
  const horaCabe = periodos.some((p) => p.horarios.some((h) => h.hora === hora && !h.ocupado));
  const semHora = lotado || !horaCabe;
  const diaEscolhido = DIAS.find((d) => d.id === dia);

  const opcoesDeQuem = [
    { value: QUALQUER_UM, label: "Qualquer um" },
    ...equipe.map((p) => ({ value: p.id, label: p.nome.split(" ")[0], iniciais: p.iniciais })),
  ];
  const quem = equipe.find((p) => p.id === com);

  const continuar = () =>
    navigate(`/${slug}/agendar/dados${escolhaNaUrl({ servico: servico.id, com, dia, hora })}`);

  return (
    <div className="escolher-horario">
      <Cabecalho titulo="Escolha o horário" onVoltar={() => navigate(`/${slug}`)} />

      <main className="escolher-horario-conteudo">
        <ListGroup>
          <ListRow
            rowClassName="escolher-horario-linha-linha"
            title={servico.nome}
            description={`${servico.minutos} min · ${quem ? `com ${quem.nome.split(" ")[0]}` : NEGOCIO.nome}`}
            trailing={precoEmReais(servico.preco)}
          />
        </ListGroup>

        {equipe.length > 1 && (
          <section className="escolher-horario-secao-2" aria-labelledby="com-quem-titulo">
            <h2 id="com-quem-titulo" className="escolher-horario-subtitulo">
              Com quem?
            </h2>
            <PessoaChips label="Com quem?" opcoes={opcoesDeQuem} value={com} onChange={setCom} />
          </section>
        )}

        <div className="escolher-horario-bloco">
          <h2 className="escolher-horario-subtitulo">Novembro</h2>
          <p className="escolher-horario-texto">Próximos 14 dias</p>
        </div>

        <SeletorDias dias={DIAS} value={dia} onChange={setDia} />

        {lotado ? (
          <section className="escolher-horario-secao mov-entra">
            <h2 className="escolher-horario-subtitulo-2">Hoje está lotado.</h2>
            <p className="escolher-horario-texto-2">
              O próximo horário livre para {servico.nome} é amanhã, ter 10/11, às 09:00.
            </p>
            <Button
              variant="secundario"
              className="escolher-horario-botao mov-pulso"
              onClick={() => {
                setDia("10");
                setHora(null);
              }}
            >
              Ver terça, 10/11
            </Button>
          </section>
        ) : (
          <>
            {periodos.map((p) => (
              <section key={`${dia}-${p.id}`} className="escolher-horario-secao-2">
                <h2 className="escolher-horario-subtitulo">{p.titulo}</h2>
                {/* Os horários do dia entram em sequência (de novo a cada dia escolhido). */}
                <div className="escolher-horario-bloco-2 mov-lista">
                  {p.horarios.map((h) => (
                    <TimeSlot
                      key={h.hora}
                      time={h.hora}
                      className="escolher-horario-botao"
                      state={h.ocupado ? "indisponivel" : h.hora === hora ? "selecionado" : "livre"}
                      onSelect={() => setHora(h.hora)}
                    />
                  ))}
                </div>
              </section>
            ))}

            <p className="escolher-horario-texto-3">
              Só aparecem horários livres para os {servico.minutos} min deste serviço.
            </p>
          </>
        )}
      </main>

      <footer className="escolher-horario-rodape">
        <Button className="escolher-horario-botao-2" disabled={semHora} onClick={continuar}>
          <span key={semHora ? "sem" : `${dia}-${hora}`} className="troca-suave">
            {semHora ? "Escolha um horário" : `Continuar · ${diaEscolhido.curto}, ${hora}`}
          </span>
        </Button>
      </footer>
    </div>
  );
}
