// Áreas do cadastro (passo 1) e os serviços sugeridos para cada uma (passo 3).
// A área escolhida fica guardada na sessão do navegador para o passo 3 saber o que sugerir.
// TODO(ONB): trocar pelas áreas e sugestões do back-end e salvar a área no cadastro.

export const AREAS = [
  { id: "barbearia", nome: "Barbearia", exemplos: "Corte, barba, pigmentação" },
  { id: "salao", nome: "Salão de beleza", exemplos: "Corte, escova, coloração" },
  { id: "unhas", nome: "Unhas", exemplos: "Manicure, pedicure, gel" },
  { id: "sobrancelha", nome: "Sobrancelha e cílios", exemplos: "Design, henna, extensão" },
  { id: "estetica", nome: "Estética", exemplos: "Limpeza de pele, depilação" },
  { id: "maquiagem", nome: "Maquiagem", exemplos: "Social, noiva, festa" },
  { id: "massagem", nome: "Massagem e bem-estar", exemplos: "Relaxante, drenagem" },
  { id: "tatuagem", nome: "Tatuagem e piercing", exemplos: "Sessão, orçamento" },
  { id: "saude", nome: "Saúde e terapia", exemplos: "Psicologia, nutrição, fisio" },
  { id: "aulas", nome: "Aulas e personal", exemplos: "Aula particular, treino" },
  { id: "pet", nome: "Pet", exemplos: "Banho, tosa, adestramento" },
  { id: "outra", nome: "Outra área", exemplos: "Você monta do zero" },
];

const AREA_PADRAO = "barbearia";
const CHAVE = "marqueiflow:cadastro-area";

/** Serviço sugerido: nome, tempo (e sinal, se tiver), preço e se já vem marcado. */
const s = (id, nome, detalhe, preco, marcado = false) => ({ id, nome, detalhe, preco, marcado });

export const SUGESTOES_POR_AREA = {
  barbearia: [
    s("corte", "Corte", "30 min", "R$ 40", true),
    s("barba", "Barba", "20 min", "R$ 25", true),
    s("corte-barba", "Corte + barba", "50 min · sinal de R$ 18", "R$ 60", true),
    s("pigmentacao", "Pigmentação", "40 min", "R$ 50"),
    s("sobrancelha", "Sobrancelha", "10 min", "R$ 15"),
    s("infantil", "Corte infantil", "30 min", "R$ 35"),
  ],
  salao: [
    s("corte", "Corte feminino", "1 h", "R$ 80", true),
    s("escova", "Escova", "40 min", "R$ 50", true),
    s("coloracao", "Coloração", "2 h · sinal de R$ 60", "R$ 200", true),
    s("hidratacao", "Hidratação", "40 min", "R$ 70"),
    s("mechas", "Mechas", "3 h · sinal de R$ 100", "R$ 350"),
    s("corte-masculino", "Corte masculino", "30 min", "R$ 45"),
  ],
  unhas: [
    s("manicure", "Manicure", "40 min", "R$ 30", true),
    s("pedicure", "Pedicure", "50 min", "R$ 35", true),
    s("mao-pe", "Mão e pé", "1 h 30 min", "R$ 60", true),
    s("alongamento", "Alongamento em gel", "2 h · sinal de R$ 40", "R$ 150"),
    s("esmaltacao-gel", "Esmaltação em gel", "1 h", "R$ 70"),
    s("spa-pes", "Spa dos pés", "40 min", "R$ 50"),
  ],
  sobrancelha: [
    s("design", "Design de sobrancelha", "30 min", "R$ 40", true),
    s("henna", "Design com henna", "45 min", "R$ 55", true),
    s("extensao", "Extensão de cílios", "2 h · sinal de R$ 50", "R$ 180", true),
    s("manutencao", "Manutenção de cílios", "1 h", "R$ 100"),
    s("lash-lifting", "Lash lifting", "1 h", "R$ 120"),
    s("brow-lamination", "Brow lamination", "1 h", "R$ 130"),
  ],
  estetica: [
    s("limpeza", "Limpeza de pele", "1 h", "R$ 150", true),
    s("depilacao-perna", "Depilação perna inteira", "40 min", "R$ 70", true),
    s("depilacao-axila", "Depilação axila", "15 min", "R$ 25", true),
    s("peeling", "Peeling", "50 min", "R$ 180"),
    s("drenagem", "Drenagem linfática", "1 h", "R$ 120"),
    s("microagulhamento", "Microagulhamento", "1 h · sinal de R$ 80", "R$ 300"),
  ],
  maquiagem: [
    s("social", "Maquiagem social", "1 h", "R$ 150", true),
    s("noiva", "Maquiagem de noiva", "2 h · sinal de R$ 150", "R$ 500", true),
    s("penteado", "Penteado", "1 h", "R$ 120", true),
    s("make-penteado", "Maquiagem + penteado", "2 h", "R$ 250"),
    s("formatura", "Maquiagem de formatura", "1 h 30 min", "R$ 200"),
    s("automaquiagem", "Aula de automaquiagem", "2 h", "R$ 200"),
  ],
  massagem: [
    s("relaxante", "Massagem relaxante", "1 h", "R$ 120", true),
    s("drenagem", "Drenagem linfática", "1 h", "R$ 130", true),
    s("modeladora", "Massagem modeladora", "1 h", "R$ 140", true),
    s("pedras", "Pedras quentes", "1 h 30 min", "R$ 180"),
    s("reflexologia", "Reflexologia", "40 min", "R$ 90"),
    s("quick", "Quick massage", "20 min", "R$ 50"),
  ],
  tatuagem: [
    s("orcamento", "Orçamento", "30 min", "Grátis", true),
    s("pequena", "Tatuagem pequena", "1 h · sinal de R$ 100", "R$ 250", true),
    s("sessao", "Sessão de tatuagem", "3 h · sinal de R$ 200", "R$ 600", true),
    s("flash", "Flash tattoo", "1 h", "R$ 200"),
    s("retoque", "Retoque", "1 h", "R$ 150"),
    s("piercing", "Piercing com joia", "30 min", "R$ 120"),
  ],
  saude: [
    s("psicologia", "Consulta de psicologia", "50 min", "R$ 150", true),
    s("nutricao", "Consulta de nutrição", "1 h", "R$ 200", true),
    s("fisioterapia", "Sessão de fisioterapia", "50 min", "R$ 120", true),
    s("retorno", "Retorno de nutrição", "40 min", "R$ 120"),
    s("avaliacao", "Avaliação inicial", "1 h", "R$ 180"),
    s("pilates", "Pilates", "50 min", "R$ 90"),
  ],
  aulas: [
    s("particular", "Aula particular", "1 h", "R$ 80", true),
    s("personal", "Treino com personal", "1 h", "R$ 100", true),
    s("avaliacao", "Avaliação física", "40 min", "R$ 90", true),
    s("dupla", "Aula em dupla", "1 h", "R$ 140"),
    s("online", "Aula online", "1 h", "R$ 70"),
    s("experimental", "Aula experimental", "30 min", "Grátis"),
  ],
  pet: [
    s("banho", "Banho", "1 h", "R$ 50", true),
    s("banho-tosa", "Banho e tosa", "1 h 30 min", "R$ 90", true),
    s("tosa-higienica", "Tosa higiênica", "40 min", "R$ 40", true),
    s("hidratacao", "Hidratação de pelo", "30 min", "R$ 35"),
    s("unhas", "Corte de unhas", "15 min", "R$ 20"),
    s("adestramento", "Aula de adestramento", "1 h · sinal de R$ 50", "R$ 120"),
  ],
  outra: [],
};

/** A área escolhida no passo 1 (ou Barbearia, se ainda não escolheu). */
export function lerArea() {
  try {
    const id = sessionStorage.getItem(CHAVE);
    if (AREAS.some((a) => a.id === id)) return id;
  } catch {
    // sessão indisponível (navegação privada restrita): usa o padrão
  }
  return AREA_PADRAO;
}

export function guardarArea(id) {
  try {
    sessionStorage.setItem(CHAVE, id);
  } catch {
    // sem sessão: o passo 3 mostra o padrão
  }
}

export const nomeDaArea = (id) => AREAS.find((a) => a.id === id)?.nome ?? "";
