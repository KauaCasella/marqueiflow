// ONB — Cadastro 3b novo serviço / 3c editar serviço (só a tela; exemplos do Figma).
// Versão curta do formulário de serviço, dentro do passo 3. O completo fica em Ajustes (ServicoForm).
import { useState } from "react";
import { useNavigate } from "react-router";
import { Switch } from "@/presentation/components/ui/Switch";
import { TextField } from "@/presentation/components/ui/TextField";
import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";
import { CadastroLayout } from "./CadastroLayout";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

const DURACOES_NOVO = [15, 30, 40, 60, 90, "outro"];
const DURACOES_EDITAR = [30, 40, 50, 60, 90, "outro"];

const rotuloDuracao = (d) =>
  d === "outro" ? "Outro" : d < 60 ? `${d} min` : d === 60 ? "1 h" : `1 h ${d - 60}`;

/** editar: mostra o sinal e "Remover serviço" (3c). Sem ele, é o "Novo serviço" (3b). */
export function ServicoCadastroForm({ editar = false }) {
  const navigate = useNavigate();
  const voltar = () => navigate("/cadastro/3");
  const [nome, setNome] = useState(editar ? "Corte + barba" : "");
  const [duracao, setDuracao] = useState(editar ? 50 : 40);
  const [preco, setPreco] = useState(editar ? "60,00" : "");
  const [sinal, setSinal] = useState(true);
  const duracoes = editar ? DURACOES_EDITAR : DURACOES_NOVO;

  return (
    <CadastroLayout
      passo={3}
      title={editar ? "Editar serviço" : "Novo serviço"}
      description={
        editar
          ? "Ajuste do seu jeito. O cliente vê exatamente isso no seu link."
          : "Coloque nome, tempo e preço. Dá para mudar depois."
      }
      submitLabel={editar ? "Salvar alterações" : "Salvar serviço"}
      onSubmit={voltar}
      onBack={voltar}
      acaoSecundaria={
        editar ? { label: "Remover serviço", onClick: voltar, perigo: true } : undefined
      }
    >
      <TextField
        label="Nome do serviço"
        {...REGRA.texto}
        required
        placeholder="Pigmentação"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <section className="servico-cadastro-secao">
        <h2 className="servico-cadastro-subtitulo">Duração</h2>
        <div role="radiogroup" aria-label="Duração" className="opcoes">
          {duracoes.map((d) => {
            const ativa = d === duracao;
            return (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={ativa}
                onClick={() => setDuracao(d)}
                className={cn("opcao", ativa ? "opcao-ativa" : "opcao-inativa", "opcao-com-check")}
              >
                {ativa && <img src={checkIcon} alt="" width={14} height={14} />}
                {rotuloDuracao(d)}
              </button>
            );
          })}
        </div>
      </section>

      <TextField
        label="Preço"
        {...REGRA.dinheiro}
        required
        prefix="R$"
        prefixClassName="servico-form-campo-prefixo"
        inputMode="decimal"
        placeholder="50,00"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
        hint="Aparece no seu link para o cliente escolher."
      />

      {editar && (
        <div className="servico-cadastro-sinal">
          <div className="servico-cadastro-sinal-texto">
            <p className="servico-cadastro-sinal-titulo">Cobrar sinal via Pix</p>
            <p className="servico-cadastro-sinal-descricao">
              O cliente paga R$ 18 (30%) ao agendar.
            </p>
          </div>
          <Switch label="Cobrar sinal via Pix" checked={sinal} onChange={setSinal} />
        </div>
      )}
    </CadastroLayout>
  );
}
