// 13c — Ajustes › Dados da empresa (só a tela; dados de exemplo do Figma).
// Os mesmos campos do Cadastro 2/8, já preenchidos. "Trocar" a área leva para o Cadastro 1/8.
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { NotaAjustes, TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { PessoaChips } from "@/presentation/components/ui/PessoaChips";
import { PhotoInput } from "@/presentation/components/ui/PhotoInput";
import { TextField } from "@/presentation/components/ui/TextField";
import { REGRA } from "@/presentation/utils/regrasDeCampo";
import { DOMINIO_DO_SITE } from "@/domain/linkPublico";

const LOCAIS = [
  { value: "espaco", label: "No meu espaço" },
  { value: "domicilio", label: "Vou até o cliente" },
  { value: "online", label: "Online" },
];

export default function EmpresaPage() {
  const navigate = useNavigate();
  const [foto, setFoto] = useState(null);
  const [locais, setLocais] = useState(["espaco"]);

  return (
    <TelaAjustes
      titulo="Dados da empresa"
      descricao="É o que aparece na sua página. As mudanças valem na hora."
      onSubmit={() => navigate("/painel/ajustes")}
      botao={{ label: "Salvar alterações" }}
    >
      <PhotoInput
        title="Foto ou logo"
        description="Aparece no topo da sua página."
        value={foto}
        onChange={setFoto}
      />

      <div className="empresa-area">
        <span className="empresa-area-texto">
          <span className="empresa-area-rotulo">Área de atuação</span>
          <span className="empresa-area-valor">Barbearia</span>
        </span>
        <Link to="/cadastro/1" className="cadastro-link-laranja">
          Trocar
        </Link>
      </div>

      <TextField
        label="Nome do negócio"
        {...REGRA.texto}
        required
        autoComplete="organization"
        defaultValue="Rafa Barber"
      />
      <TextField
        label="Seu link"
        {...REGRA.link}
        required
        autoCapitalize="none"
        spellCheck={false}
        prefix={`${DOMINIO_DO_SITE}/`}
        defaultValue="rafabarber"
      />
      <TextField
        label="WhatsApp do negócio"
        {...REGRA.whatsapp}
        required
        type="tel"
        autoComplete="tel-national"
        defaultValue="(19) 9 8123-4567"
        hint="Os clientes falam com você por aqui."
      />
      <TextField
        label="Instagram (opcional)"
        {...REGRA.instagram}
        autoCapitalize="none"
        spellCheck={false}
        defaultValue="@rafabarber"
        hint="Vira um botão na sua página."
      />
      <TextField
        label="Endereço (opcional)"
        autoComplete="street-address"
        defaultValue="R. Barão de Jaguara, 1200 · Centro"
      />

      <fieldset className="grupo-escolha">
        <legend className="grupo-escolha-rotulo">Onde você atende?</legend>
        <PessoaChips
          label="Onde você atende?"
          opcoes={LOCAIS}
          value={locais}
          onChange={setLocais}
          multiplo
        />
        <NotaAjustes>Pode marcar mais de um.</NotaAjustes>
      </fieldset>
    </TelaAjustes>
  );
}
