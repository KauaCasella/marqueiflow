// Equipe e serviços de exemplo de Ajustes (Figma · 13d, 13e e 13j) até existir back-end.

export const EQUIPE = [
  {
    id: "rafa",
    iniciais: "RS",
    nome: "Rafa Souza",
    dono: true,
    whatsapp: "(19) 9 8123-4567",
    resumo: "Todos os serviços · horário do negócio",
    servicos: ["corte", "barba", "corte-barba", "pigmentacao", "sobrancelha"],
    horario: "Igual ao do negócio · Seg a Sáb, 9h–19h",
  },
  {
    id: "lucas",
    iniciais: "LA",
    nome: "Lucas Andrade",
    whatsapp: "(19) 9 9876-5432",
    resumo: "3 serviços · horário próprio",
    servicos: ["corte", "barba", "corte-barba"],
    horario: "Horário próprio · Ter a Sáb, 10h–19h",
  },
  {
    id: "bruno",
    iniciais: "BL",
    nome: "Bruno Lima",
    whatsapp: "(19) 9 9111-2233",
    resumo: "2 serviços · horário do negócio",
    servicos: ["corte", "pigmentacao"],
    horario: "Igual ao do negócio · Seg a Sáb, 9h–19h",
  },
];

export const acharProfissional = (id) => EQUIPE.find((p) => p.id === id);

export const SERVICOS = [
  { id: "corte", nome: "Corte", duracao: "30 min" },
  { id: "barba", nome: "Barba", duracao: "20 min" },
  { id: "corte-barba", nome: "Corte + barba", duracao: "50 min" },
  { id: "pigmentacao", nome: "Pigmentação", duracao: "40 min" },
  { id: "sobrancelha", nome: "Sobrancelha", duracao: "10 min" },
];
