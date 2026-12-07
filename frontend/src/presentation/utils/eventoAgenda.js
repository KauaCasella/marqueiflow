// "Pôr na agenda": baixa um arquivo .ics que o celular ou o computador abre na agenda.
// Funciona sem back-end: o arquivo é montado aqui mesmo, com o lembrete 2 h antes.

const doisDigitos = (n) => String(n).padStart(2, "0");

/** Date → "20261109T170000" (hora local, sem fuso: a agenda usa a do aparelho). */
function formatoIcs(data) {
  return (
    `${data.getFullYear()}${doisDigitos(data.getMonth() + 1)}${doisDigitos(data.getDate())}` +
    `T${doisDigitos(data.getHours())}${doisDigitos(data.getMinutes())}00`
  );
}

// Vírgula, ponto e vírgula e barra precisam de escape no .ics.
const textoIcs = (texto = "") => texto.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

/** inicio e fim: Date. titulo, local e descricao: texto. */
export function montarEvento({ titulo, inicio, fim, local = "", descricao = "" }) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MarqueiFlow//Agendamento//PT-BR",
    "BEGIN:VEVENT",
    `UID:${formatoIcs(inicio)}-${Math.random().toString(36).slice(2)}@marqueiflow`,
    `DTSTAMP:${formatoIcs(new Date())}`,
    `DTSTART:${formatoIcs(inicio)}`,
    `DTEND:${formatoIcs(fim)}`,
    `SUMMARY:${textoIcs(titulo)}`,
    `LOCATION:${textoIcs(local)}`,
    `DESCRIPTION:${textoIcs(descricao)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${textoIcs(titulo)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Baixa o evento como "agendamento.ics". */
export function baixarEvento(dados) {
  const blob = new Blob([montarEvento(dados)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "agendamento.ics";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
