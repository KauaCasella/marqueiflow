// Passos dos tours do painel (Figma · Telas — Profissional · 6 e 6b; Desktop · 7 e 7b).
// alvo: o valor de data-tour do que fica iluminado (sem alvo = abertura no meio da tela).
// O tour só mostra os passos cujo alvo está na tela: no celular não há o calendário ao lado,
// na lista não há a grade. texto pode ser função do número de passos que vão aparecer.

/** Agenda vazia do primeiro dia. computador: "clique" e menu lateral. nome: primeiro nome. */
export function passosDoPrimeiroAcesso({ computador, nome }) {
  const toque = computador ? "Clique" : "Toque";
  return [
    {
      id: "boas-vindas",
      titulo: nome ? `Bem-vindo, ${nome}!` : "Bem-vindo!",
      texto: (n) =>
        `Sua agenda está pronta. Em ${n} passos rápidos a gente mostra onde fica cada coisa.`,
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

/** Agenda do dia com horários: como mexer nela. */
export function passosDaAgenda({ computador }) {
  return [
    {
      id: "abertura",
      titulo: "Sua agenda começou a encher",
      texto: (n) => `Chegaram os primeiros horários. Veja em ${n} passos como mexer na agenda.`,
      botao: "Começar",
    },
    {
      id: "visao",
      alvo: "visao",
      titulo: "Dia, semana ou mês",
      texto: "Troque a visão para planejar. No mês, os pontinhos mostram os dias que têm horário.",
    },
    {
      id: "modo",
      alvo: "modo",
      titulo: "Lista ou calendário",
      texto:
        "No calendário, os horários ficam na linha do tempo. Na lista, um embaixo do outro, com os horários livres.",
    },
    {
      id: "resumo",
      alvo: "resumo-dia",
      raio: 10,
      titulo: "O dia num relance",
      texto: "Quantos atendimentos, quanto deve entrar e quantos sinais ainda faltam receber.",
    },
    {
      id: "horario",
      alvo: "horario",
      raio: 10,
      titulo: computador ? "Clique num horário" : "Toque num horário",
      texto: computador
        ? "Abre os detalhes do cliente: marcar se foi atendido ou faltou, confirmar o sinal, mandar lembrete, remarcar ou cancelar. Cada coluna é um profissional."
        : "Abre os detalhes do cliente: marcar se foi atendido ou faltou, confirmar o sinal, mandar lembrete, remarcar ou cancelar.",
    },
    {
      id: "agora",
      alvo: "agora",
      raio: 10,
      titulo: "A linha laranja é agora",
      texto: `Ela anda com o relógio. Passou o horário? ${computador ? "Clique" : "Toque"} no cliente e marque se ele foi atendido ou faltou.`,
    },
    {
      id: "calendario",
      alvo: "calendario",
      titulo: "Pule para qualquer dia",
      texto:
        "Clique num dia do calendário para abrir a agenda dele. Os pontinhos são dias com horário.",
    },
  ];
}
