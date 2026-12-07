// BOOK-01 — Passo 2 de 3: escolher o horário (Figma 02 e 11, celular e computador).
// /:slug/agendar/horario?servico=corte&com=lucas — o serviço e a pessoa vêm do passo 1.
// "Mais cedo disponível" pega o primeiro horário livre; "Ver calendário" abre o C7.
// Com ?estado=lotado, o dia de hoje aparece lotado.
import { useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router";
import { CalendarioSheet } from "@/presentation/components/agendamento/CalendarioSheet";
import { FluxoAgendar } from "@/presentation/components/agendamento/FluxoAgendar";
import { SeletorDias } from "@/presentation/components/agendamento/SeletorDias";
import { Button } from "@/presentation/components/ui/Button";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { ListRow } from "@/presentation/components/ui/ListRow";
import { TimeSlot } from "@/presentation/components/ui/TimeSlot";
import { trocarComTransicao } from "@/presentation/utils/transicoes";
import relogioIcon from "@/presentation/assets/icons/relogio-18-laranja.svg";
import {
  DIAS,
  MAIS_CEDO,
  NEGOCIO,
  escolhaNaUrl,
  lerEscolha,
  periodosPara,
  precoEmReais,
} from "@/presentation/components/agendamento/agendarExemplo";

export default function EscolherHorarioPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const escolha = lerEscolha(params);

  // Sem serviço, volta para o passo 1.
  if (!escolha.servico) return <Navigate to={`/${slug}/agendar`} replace />;
  return <EscolherHorario slug={slug} escolha={escolha} params={params} />;
}

function EscolherHorario({ slug, escolha, params }) {
  const navigate = useNavigate();
  const { servico, profissional } = escolha;
  const [dia, setDia] = useState(escolha.dia?.id ?? MAIS_CEDO.dia);
  const [hora, setHora] = useState(escolha.hora ?? "17:00");
  const [calendario, setCalendario] = useState(false);
  const [vezCalendario, setVezCalendario] = useState(0);

  // Exemplo do Figma 11: com ?estado=lotado, a segunda (9) aparece sem horários.
  const diaLotado = params.get("estado") === "lotado" ? "9" : null;
  const lotado = dia === diaLotado;
  // TODO(BOOK-01): horários livres do back-end para o serviço, a pessoa e o dia.
  const periodos = periodosPara(servico);
  const horaCabe = periodos.some((p) => p.horarios.some((h) => h.hora === hora && !h.ocupado));
  const semHora = lotado || !horaCabe;
  const diaEscolhido = DIAS.find((d) => d.id === dia);
  const comQuem = profissional ? `com ${profissional.nome.split(" ")[0]}` : NEGOCIO.nome;
  const passo1 = `/${slug}/agendar${escolhaNaUrl({ servico: servico.id, com: profissional?.id })}`;
  const maisCedoEscolhido = dia === MAIS_CEDO.dia && hora === MAIS_CEDO.hora;

  const continuar = () =>
    navigate(
      `/${slug}/agendar/dados${escolhaNaUrl({ servico: servico.id, com: profissional?.id, dia, hora })}`,
    );

  return (
    <FluxoAgendar
      titulo="Escolha o horário"
      passo={2}
      nomeDoPasso="Horário"
      onVoltar={() => navigate(passo1)}
      tituloResumo="Resumo"
      resumo={
        <>
          <ListGroup>
            <ListRow
              rowClassName="escolher-horario-linha-linha"
              title={servico.nome}
              description={`${servico.minutos} min · ${comQuem}`}
              trailing={precoEmReais(servico.preco)}
            />
          </ListGroup>
          <Link to={passo1} className="fluxo-link">
            Trocar serviço ou profissional
          </Link>
        </>
      }
      acao={
        <Button disabled={semHora} onClick={continuar}>
          <span key={semHora ? "sem" : `${dia}-${hora}`} className="troca-suave">
            {semHora ? "Escolha um horário" : `Continuar · ${diaEscolhido.curto}, ${hora}`}
          </span>
        </Button>
      }
    >
      {!lotado && !maisCedoEscolhido && (
        <section className="escolher-horario-cedo" aria-label="Mais cedo disponível">
          <img src={relogioIcon} alt="" width={18} height={18} />
          <div className="escolher-horario-cedo-texto">
            <p className="escolher-horario-cedo-rotulo">Mais cedo disponível</p>
            <p className="escolher-horario-cedo-hora">{MAIS_CEDO.texto}</p>
          </div>
          <button
            type="button"
            className="escolher-horario-cedo-botao"
            onClick={() =>
              trocarComTransicao(() => {
                setDia(MAIS_CEDO.dia);
                setHora(MAIS_CEDO.hora);
              })
            }
          >
            Escolher
          </button>
        </section>
      )}

      <div className="escolher-horario-bloco">
        <h2 className="escolher-horario-subtitulo">Novembro</h2>
        <button
          type="button"
          className="fluxo-link"
          onClick={() => {
            setVezCalendario((v) => v + 1);
            setCalendario(true);
          }}
        >
          Ver calendário
        </button>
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

      <CalendarioSheet
        key={vezCalendario}
        open={calendario}
        onClose={() => setCalendario(false)}
        value={dia}
        diaLotado={diaLotado}
        onEscolher={(id) => {
          setCalendario(false);
          trocarComTransicao(() => setDia(id));
        }}
      />
    </FluxoAgendar>
  );
}
