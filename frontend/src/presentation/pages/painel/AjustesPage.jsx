// AJ-01 — Ajustes (só a tela; dados de exemplo do Figma · 13 Ajustes, versão de 2026-12)
// Indique e ganhe em destaque; Negócio (empresa e profissionais) e Ajuda entraram na lista.
// "Sair" pede confirmação (modal P7) antes de voltar para a tela Entrar.
// Profissional da equipe vê só o link, Folgas e bloqueios, Ajuda e Conta (domain/papeis.js).
// Copiar o link troca o ícone por um check verde por 2 s, para mostrar que deu certo.
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { PAPEL } from "@/domain/papeis";
import { papelAtual, sair } from "@/infrastructure/api/marqueiflow";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { SairDaContaSheet } from "@/presentation/components/ajustes/SairDaContaSheet";
import { SecaoAjustes } from "@/presentation/components/ajustes/SecaoAjustes";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { cn } from "@/presentation/utils/cn";
import copiarIcon from "@/presentation/assets/icons/copiar-15.svg";
import copiadoIcon from "@/presentation/assets/icons/check.svg";
import presenteIcon from "@/presentation/assets/icons/presente-20-branco.svg";
import setaLaranja from "@/presentation/assets/icons/seta-direita-18-laranja.svg";
import { DOMINIO_DO_SITE, urlDaPagina } from "@/domain/linkPublico";
import { linkDoSuporte } from "@/domain/whatsapp";

// Exemplo até existir back-end.
const SLUG = "rafabarber";

const copiarLink = async () => {
  try {
    await navigator.clipboard.writeText(urlDaPagina(SLUG));
  } catch {
    // Sem permissão de área de transferência: nada a fazer nesta fase.
  }
};

const NEGOCIO = [
  { id: "empresa", label: "Dados da empresa", valor: "Rafa Barber", to: "/painel/ajustes/empresa" },
  {
    id: "profissionais",
    label: "Profissionais",
    valor: "3 pessoas",
    to: "/painel/ajustes/profissionais",
  },
];

const ATENDIMENTO = [
  { id: "servicos", label: "Serviços", valor: "3", to: "/painel/ajustes/servicos" },
  { id: "horarios", label: "Horários", valor: "Seg a Sáb, 9h–19h", to: "/painel/ajustes/horarios" },
  { id: "folgas", label: "Folgas e bloqueios", valor: "1 ativa", to: "/painel/ajustes/folgas" },
];

const PAGAMENTO = [
  { id: "pix", label: "Chave Pix", valor: "rafabarber@email.com", to: "/painel/ajustes/pix" },
  { id: "sinal", label: "Sinal", valor: "30% em serviços longos", to: "/painel/ajustes/sinal" },
];

const AJUDA = [
  { id: "duvidas", label: "Dúvidas frequentes", to: "/painel/ajustes/ajuda" },
  {
    id: "suporte",
    label: "Falar com o suporte",
    valor: "Abre no WhatsApp",
    href: linkDoSuporte(),
  },
];

const CONTA = [
  { id: "plano", label: "Plano", valor: "Grátis", to: "/painel/ajustes/plano" },
  { id: "privacidade", label: "Política de privacidade", to: "/privacidade" },
  { id: "termos", label: "Termos de uso", to: "/termos" },
];

export default function AjustesPage() {
  const navigate = useNavigate();
  const [saindo, setSaindo] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    await copiarLink();
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };
  const dono = papelAtual() === PAPEL.DONO;
  const conta = [
    ...(dono ? CONTA : CONTA.filter((i) => i.id !== "plano")),
    { id: "sair", label: "Sair", perigo: true, onClick: () => setSaindo(true) },
  ];

  return (
    <PainelLayout aba="ajustes" className="ajustes-painel-layout mov-lista">
      <h1 className="ajustes-titulo">Ajustes</h1>

      <section className="ajustes-secao">
        <span className="ajustes-rotulo">RB</span>
        <div className="ajustes-bloco">
          <p className="ajustes-texto">Rafa Barber</p>
          <p className="ajustes-texto-2">
            <span className="ajustes-rotulo-2">{DOMINIO_DO_SITE}/</span>
            <span className="ajustes-rotulo-3">{SLUG}</span>
          </p>
        </div>
        <IconButton
          icon={copiado ? copiadoIcon : copiarIcon}
          iconSize={15}
          label={copiado ? "Link copiado" : "Copiar link"}
          onClick={copiar}
          className={cn("ajustes-botao-icone", copiado && "ajustes-botao-icone-copiado")}
        />
      </section>

      {dono && (
        <Link to="/painel/ajustes/indique" className="ajustes-indique mov-brilho">
          <span className="ajustes-indique-icone" aria-hidden="true">
            <img src={presenteIcon} alt="" width={20} height={20} />
          </span>
          <span className="ajustes-indique-texto">
            <span className="ajustes-indique-titulo">Indique e ganhe</span>
            <span className="ajustes-indique-detalhe">Até 1 mês grátis por amigo que assinar</span>
          </span>
          <img src={setaLaranja} alt="" width={18} height={18} />
        </Link>
      )}

      {dono ? (
        <>
          <SecaoAjustes titulo="Negócio" itens={NEGOCIO} />
          <SecaoAjustes titulo="Atendimento" itens={ATENDIMENTO} />
          <SecaoAjustes titulo="Pagamento" itens={PAGAMENTO} />
        </>
      ) : (
        <SecaoAjustes titulo="Atendimento" itens={ATENDIMENTO.filter((i) => i.id === "folgas")} />
      )}
      <SecaoAjustes titulo="Ajuda" itens={AJUDA} />
      <SecaoAjustes titulo="Conta" itens={conta} />

      {/* Apaga o login deste navegador; o painel volta a pedir para entrar. */}
      <SairDaContaSheet
        open={saindo}
        onClose={() => setSaindo(false)}
        onConfirmar={() => {
          sair();
          navigate("/entrar", { replace: true });
        }}
      />
    </PainelLayout>
  );
}
