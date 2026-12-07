// Grade de horários da agenda em calendário (Figma · 08b dia e 10b semana).
// Cada coluna é um dia ou um profissional; cada atendimento é um bloco na altura do seu horário.
import { useSituacao } from "@/presentation/hooks/useSituacao";
import { cn } from "@/presentation/utils/cn";
import { ATENDIMENTO, CONFIRMACAO } from "@/domain/statusAgendamento";

const DESCRICAO_SITUACAO = { atendido: ", atendido", faltou: ", faltou" };

const paraMinutos = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Atendimentos que se cruzam no tempo ficam lado a lado: cada um ganha uma faixa (0, 1, ...)
 * e o total de faixas do grupo em que está.
 */
function emFaixas(eventos) {
  const ordenados = [...eventos].sort((a, b) => paraMinutos(a.inicio) - paraMinutos(b.inicio));
  const resultado = [];
  let grupo = [];
  let fimDoGrupo = -1;

  const fecharGrupo = () => {
    const faixas = Math.max(1, ...grupo.map((g) => g.faixa + 1));
    grupo.forEach((g) => resultado.push({ ...g, faixas }));
    grupo = [];
  };

  for (const e of ordenados) {
    const inicio = paraMinutos(e.inicio);
    const fim = inicio + e.duracao;
    if (inicio >= fimDoGrupo && grupo.length) fecharGrupo();
    // Primeira faixa livre no momento em que este começa.
    const ocupadas = grupo.filter((g) => g.fim > inicio).map((g) => g.faixa);
    let faixa = 0;
    while (ocupadas.includes(faixa)) faixa += 1;
    grupo.push({ ...e, faixa, fim });
    fimDoGrupo = Math.max(fimDoGrupo, fim);
  }
  if (grupo.length) fecharGrupo();
  return resultado;
}

/**
 * colunas: [{ id, cabecalho?, eventos, fechado? }]. eventos: { id, inicio "HH:MM", duracao (min),
 * cliente, servicoCurto, status }. Aguardando sinal fica laranja; o resto, verde.
 * Pela situação do atendimento (useSituacao): atendido fica cinza com borda preta; faltou, riscado.
 * inicio/fim: horas da grade (8 e 19 = das 08:00 às 19:00). agora: "HH:MM" da linha laranja,
 * na coluna agoraNaColuna (índice; sem ele a linha atravessa todas).
 * pausa: { inicio, fim, rotulo } — faixa tracejada em todos os dias abertos.
 * variante: "dia" (blocos com nome) ou "semana" (no celular os blocos ficam só com a cor).
 * onAbrir(evento): ao tocar num atendimento.
 */
export function AgendaGrade({
  colunas,
  inicio = 8,
  fim: fimPedido = 19,
  agora,
  agoraNaColuna,
  pausa,
  variante = "dia",
  onAbrir,
  className,
}) {
  const { situacaoDe, confirmacaoDe } = useSituacao();
  // Horário cancelado sai da grade (volta a ficar livre).
  const naAgenda = (eventos) => eventos.filter((e) => confirmacaoDe(e) !== CONFIRMACAO.CANCELADO);
  // O tour da agenda ilumina um horário: o primeiro aguardando sinal (ou o primeiro de todos).
  const doDia = colunas.flatMap((c) => (c.fechado ? [] : naAgenda(c.eventos)));
  const alvoDoTour = (
    doDia.find((e) => confirmacaoDe(e) === CONFIRMACAO.AGUARDANDO_SINAL) ?? doDia[0]
  )?.id;
  // A grade vai até a hora cheia depois do último atendimento, para nenhum bloco passar do fim.
  const ultimoFim = Math.max(
    0,
    ...colunas.flatMap((c) => c.eventos ?? []).map((e) => paraMinutos(e.inicio) + e.duracao),
  );
  const fim = Math.max(fimPedido, Math.ceil(ultimoFim / 60));
  const horas = Array.from({ length: fim - inicio + 1 }, (_, i) => inicio + i);
  const comCabecalho = colunas.some((c) => c.cabecalho);
  // Posição em "horas desde o início da grade": o CSS multiplica pela altura de uma hora.
  const pos = (hhmm) => (paraMinutos(hhmm) - inicio * 60) / 60;
  const estiloPausa = pausa && {
    "--pos": pos(pausa.inicio),
    "--tam": pos(pausa.fim) - pos(pausa.inicio),
  };

  return (
    <div
      className={cn("grade", `grade-${variante}`, className)}
      style={{ "--colunas": colunas.length, "--horas": fim - inicio }}
    >
      {comCabecalho && (
        <div className="grade-cabecalhos" aria-hidden="true">
          {colunas.map((c) => (
            <div key={c.id} className="grade-cabecalho">
              {c.cabecalho}
            </div>
          ))}
        </div>
      )}

      <div className="grade-corpo">
        <div className="grade-horas" aria-hidden="true">
          {horas.map((h) => (
            <span key={h} className="grade-hora" style={{ "--pos": h - inicio }}>
              {String(h).padStart(2, "0")}:00
            </span>
          ))}
        </div>

        <div className="grade-colunas">
          {horas.map((h) => (
            <span
              key={h}
              className="grade-linha"
              style={{ "--pos": h - inicio }}
              aria-hidden="true"
            />
          ))}

          {/* No dia, a pausa é uma faixa só, atravessando todas as colunas (Figma 08b). */}
          {pausa && variante === "dia" && (
            <div className="grade-pausa grade-pausa-larga" style={estiloPausa}>
              <span className="grade-bloco-nome">{pausa.rotulo}</span>
              <span className="grade-bloco-detalhe">{pausa.inicio}</span>
            </div>
          )}

          {colunas.map((c, ci) => (
            <section
              key={c.id}
              aria-label={c.rotulo}
              className={cn("grade-coluna", c.fechado && "grade-coluna-fechada")}
            >
              {c.fechado ? (
                <span className="grade-fechado">Fechado</span>
              ) : (
                <>
                  {pausa && variante === "semana" && (
                    <div className="grade-pausa" style={estiloPausa} aria-hidden="true" />
                  )}
                  {emFaixas(naAgenda(c.eventos)).map((e, ei) => {
                    const longo = e.duracao >= 45;
                    const situacao = situacaoDe(e);
                    return (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() => onAbrir?.(e)}
                        data-tour={e.id === alvoDoTour ? "horario" : undefined}
                        aria-label={`${e.inicio}, ${e.cliente}, ${e.servicoCurto}${confirmacaoDe(e) === CONFIRMACAO.AGUARDANDO_SINAL ? ", aguardando sinal" : ""}${DESCRICAO_SITUACAO[situacao] ?? ""}`}
                        className={cn(
                          "grade-bloco",
                          confirmacaoDe(e) === CONFIRMACAO.AGUARDANDO_SINAL &&
                            "grade-bloco-aguardando",
                          situacao !== ATENDIMENTO.A_ATENDER && `grade-bloco-${situacao}`,
                          longo && "grade-bloco-longo",
                        )}
                        style={{
                          "--pos": pos(e.inicio),
                          "--tam": e.duracao / 60,
                          "--faixa": e.faixa,
                          "--faixas": e.faixas,
                          // Entrada em onda: coluna + posição na coluna (até o 8º passo).
                          "--ordem": Math.min(ci + ei, 7),
                        }}
                      >
                        {longo ? (
                          <>
                            <span className="grade-bloco-nome">{e.cliente}</span>
                            <span className="grade-bloco-detalhe">
                              {variante === "dia" ? `${e.inicio} · ${e.servicoCurto}` : e.inicio}
                            </span>
                          </>
                        ) : (
                          <span className="grade-bloco-nome">
                            <span className="grade-bloco-hora">{e.inicio}</span> {e.cliente}
                          </span>
                        )}
                      </button>
                    );
                  })}
                  {agora && (agoraNaColuna === undefined || agoraNaColuna === ci) && (
                    <span
                      className="grade-agora"
                      data-tour="agora"
                      style={{ "--pos": pos(agora) }}
                      role="img"
                      aria-label={`Agora, ${agora}`}
                    />
                  )}
                </>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
