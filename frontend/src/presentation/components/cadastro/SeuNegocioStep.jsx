// ONB — Cadastro 2/8: seu negócio (só a tela; sem regra por enquanto)
import { useState } from "react";
import { useNavigate } from "react-router";
import { PhotoInput } from "@/presentation/components/ui/PhotoInput";
import { TextField } from "@/presentation/components/ui/TextField";
import { cn } from "@/presentation/utils/cn";
import checkIcon from "@/presentation/assets/icons/check-14.svg";
import { CadastroLayout } from "./CadastroLayout";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

const LOCAIS = [
  { id: "espaco", label: "No meu espaço" },
  { id: "domicilio", label: "Vou até o cliente" },
  { id: "online", label: "Online" },
];

export function SeuNegocioStep() {
  const navigate = useNavigate();
  const [foto, setFoto] = useState(null);
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [endereco, setEndereco] = useState("");
  const [locais, setLocais] = useState(["espaco"]);

  const alternarLocal = (id) =>
    setLocais((atual) => (atual.includes(id) ? atual.filter((l) => l !== id) : [...atual, id]));

  return (
    <CadastroLayout
      passo={2}
      title="Cadastre seu negócio"
      description="É assim que seus clientes vão te encontrar e falar com você."
      onSubmit={() => navigate("/cadastro/3")}
      onBack={() => navigate("/cadastro/1")}
    >
      <PhotoInput
        title="Foto ou logo"
        description="Aparece no topo da sua página."
        value={foto}
        onChange={setFoto}
      />
      <TextField
        label="Nome do negócio"
        {...REGRA.texto}
        required
        placeholder="Rafa Barber"
        autoComplete="organization"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <TextField
        label="WhatsApp do negócio"
        {...REGRA.whatsapp}
        required
        type="tel"
        autoComplete="tel-national"
        placeholder="(19) 9 8123-4567"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        hint="Os clientes falam com você por aqui."
      />
      <TextField
        label="Instagram (opcional)"
        {...REGRA.instagram}
        placeholder="@rafabarber"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        value={instagram}
        onChange={(e) => setInstagram(e.target.value)}
        hint="Vira um botão na sua página."
      />
      <TextField
        label="Endereço (opcional)"
        autoComplete="street-address"
        placeholder="R. Barão de Jaguara, 1200 · Centro"
        value={endereco}
        onChange={(e) => setEndereco(e.target.value)}
      />

      <fieldset className="seu-negocio-step-locais">
        <legend className="seu-negocio-step-subtitulo">Onde você atende?</legend>
        <div className="opcoes">
          {LOCAIS.map((l) => {
            const marcado = locais.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                role="checkbox"
                aria-checked={marcado}
                onClick={() => alternarLocal(l.id)}
                className={cn(
                  "opcao",
                  marcado ? "opcao-ativa" : "opcao-inativa",
                  "opcao-com-check",
                )}
              >
                {marcado && <img src={checkIcon} alt="" width={14} height={14} />}
                {l.label}
              </button>
            );
          })}
        </div>
        <p className="cadastro-nota">Pode marcar mais de um.</p>
      </fieldset>
    </CadastroLayout>
  );
}
