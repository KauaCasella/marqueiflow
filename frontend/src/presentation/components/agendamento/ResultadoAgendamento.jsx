import { cn } from "@/presentation/utils/cn";

/**
 * Tela de resultado depois de remarcar ou cancelar (Figma 09 e 10).
 * selo: { icone, className, animacao } — círculo de 64 px com o ícone de 28 px; animacao é a
 * entrada do círculo (ex.: "mov-gira" no remarcado, "mov-discreto" no cancelado).
 * linhas: [{ label, valor, riscado? }] — riscado deixa a linha cinza e com traço.
 * aviso: bloco opcional embaixo do resumo. acoes: botões do rodapé.
 */
export function ResultadoAgendamento({ selo, titulo, texto, linhas, aviso, acoes }) {
  return (
    <div className="resultado-agendamento">
      <main className="resultado-agendamento-conteudo mov-lista">
        <header className="resultado-agendamento-cabecalho">
          <span className={cn("resultado-agendamento-rotulo", selo.className, selo.animacao)}>
            <img src={selo.icone} alt="" width={28} height={28} />
          </span>
          <h1 className="resultado-agendamento-titulo">{titulo}</h1>
          <p className="resultado-agendamento-texto">{texto}</p>
        </header>

        <section className="resultado-agendamento-secao">
          {linhas.map((l) => (
            <p key={l.label} className="resultado-agendamento-texto-2">
              <span className="resultado-agendamento-rotulo-2">{l.label}</span>
              <span
                className={cn(
                  "resultado-agendamento-rotulo-3",
                  l.riscado
                    ? "resultado-agendamento-rotulo-riscado"
                    : "resultado-agendamento-rotulo-sem-riscado",
                )}
              >
                {l.valor}
              </span>
            </p>
          ))}
        </section>

        {aviso}
      </main>

      <footer className="resultado-agendamento-rodape">{acoes}</footer>
    </div>
  );
}
