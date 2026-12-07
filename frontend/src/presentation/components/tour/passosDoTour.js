// Passos do tour de primeiro acesso (Figma · Telas — Profissional · 6 · Primeiro acesso).
// alvo: o valor de data-tour do elemento que fica iluminado. Sem alvo = boas-vindas no meio.
// Passo cujo alvo não está na tela (ex.: agenda já com horários) é pulado.

/** computador: muda "toque" por "clique" e as abas pelo menu lateral. nome: primeiro nome. */
export function passosDoTour({ computador, nome }) {
  const toque = computador ? "Clique" : "Toque";
  return [
    {
      id: "boas-vindas",
      titulo: nome ? `Bem-vindo, ${nome}!` : "Bem-vindo!",
      texto: "Sua agenda está pronta. Em 5 passos rápidos a gente mostra onde fica cada coisa.",
      botao: "Começar",
    },
    {
      id: "link",
      alvo: "link",
      titulo: "Este é o seu link",
      texto:
        "Mande para os clientes. Eles escolhem o horário sozinhos, sem baixar nada e sem criar conta.",
    },
    {
      id: "criar",
      alvo: "criar",
      raio: "50%",
      titulo: "Marcar e bloquear",
      texto: `Cliente ligou ou mandou mensagem? ${toque} no + para marcar por ele. Também dá para bloquear um horário.`,
    },
    {
      id: "avisos",
      alvo: "avisos",
      raio: "50%",
      titulo: "Avisos de agendamento",
      texto: computador
        ? "Quando alguém agenda, remarca ou cancela, aparece aqui. Para divulgar, use Compartilhar agenda no canto da tela."
        : "Quando alguém agenda, remarca ou cancela, aparece aqui. Ao lado, o botão de compartilhar a agenda.",
    },
    {
      id: "abas",
      alvo: "abas",
      titulo: computador ? "Tudo no menu" : "Tudo a um toque",
      texto:
        "Clientes guarda quem já veio. Resumo mostra quanto você fez no mês. WhatsApp tem as mensagens prontas. Ajustes tem serviços e horários.",
    },
    {
      id: "passos",
      alvo: "passos",
      titulo: "Comece por aqui",
      texto:
        "Siga os primeiros passos para receber seus primeiros clientes. Dá para rever este tour em Ajustes › Ajuda.",
      botao: "Começar a usar",
      semPular: true,
    },
  ];
}
