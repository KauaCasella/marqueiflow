// ONB — Cadastro 5b: novo profissional (só a tela; exemplo do Figma).
import { useState } from "react";
import { useNavigate } from "react-router";
import { Checkbox } from "@/presentation/components/ui/Checkbox";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { TextField } from "@/presentation/components/ui/TextField";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

const SERVICOS = [
  { id: "corte", nome: "Corte", duracao: "30 min" },
  { id: "barba", nome: "Barba", duracao: "20 min" },
  { id: "corte-barba", nome: "Corte + barba", duracao: "50 min" },
  { id: "pigmentacao", nome: "Pigmentação", duracao: "40 min" },
  { id: "sobrancelha", nome: "Sobrancelha", duracao: "10 min" },
];

export function ProfissionalCadastroForm() {
  const navigate = useNavigate();
  const voltar = () => navigate("/cadastro/5");
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [marcados, setMarcados] = useState(() => new Set(["corte", "barba", "corte-barba"]));

  const alternar = (id, marcar) =>
    setMarcados((atual) => {
      const novo = new Set(atual);
      if (marcar) novo.add(id);
      else novo.delete(id);
      return novo;
    });

  const primeiroNome = nome.trim().split(" ")[0] || "Lucas";

  return (
    <CadastroLayout
      passo={5}
      title="Novo profissional"
      description="Ele recebe um convite no WhatsApp para ver a própria agenda."
      submitLabel="Salvar profissional"
      onSubmit={voltar}
      onBack={voltar}
    >
      <TextField
        label="Nome"
        {...REGRA.texto}
        required
        placeholder="Lucas Andrade"
        autoComplete="off"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <TextField
        label="WhatsApp"
        {...REGRA.whatsapp}
        required
        type="tel"
        placeholder="(19) 9 9876-5432"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
      />

      <section className="servico-cadastro-secao">
        <div className="servicos-step-topo">
          <h2 className="servico-cadastro-subtitulo">Quais serviços ele faz?</h2>
          <button
            type="button"
            className="cadastro-link-laranja"
            onClick={() => setMarcados(new Set(SERVICOS.map((s) => s.id)))}
          >
            Marcar todos
          </button>
        </div>
        <ListGroup>
          {SERVICOS.map((s) => (
            <label key={s.id} className="profissional-cadastro-linha">
              <Checkbox checked={marcados.has(s.id)} onChange={(v) => alternar(s.id, v)} />
              <span className="profissional-cadastro-nome">{s.nome}</span>
              <span className="profissional-cadastro-duracao">{s.duracao}</span>
            </label>
          ))}
        </ListGroup>
      </section>

      <CadastroNota>
        Quando o cliente escolher o {primeiroNome}, só aparecem os serviços marcados aqui.
      </CadastroNota>
    </CadastroLayout>
  );
}
