// Moldura das telas internas de Ajustes que vieram na leva de 2026-12 (dados da empresa,
// profissionais, Pix, sinal, ajuda, indique e ganhe...). Mesmo desenho em todas:
// voltar + título em cima, o conteúdo e, se houver, o botão principal embaixo.
// Celular: tela cheia, sem barra de abas, com o botão preso embaixo.
// Computador: menu lateral à esquerda e a tela numa coluna de 720 px (MolduraAjustes).
import { useNavigate } from "react-router";
import { MolduraAjustes } from "@/presentation/components/ajustes/MolduraAjustes";
import { avisar } from "@/presentation/utils/avisos";
import { Button } from "@/presentation/components/ui/Button";
import { useCarregando } from "@/presentation/hooks/useCarregando";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { cn } from "@/presentation/utils/cn";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

/**
 * titulo: texto do topo. voltarPara: rota do voltar (padrão: Ajustes).
 * descricao: texto cinza logo abaixo do topo (opcional).
 * botao: { label, onClick } — botão principal do rodapé. secundario: { label, onClick } — ação em
 * texto vermelho embaixo do botão (ex.: "Remover da equipe").
 * onSubmit: com ele, a tela vira um formulário e o botão principal envia (mostra "carregando" um
 * instante e depois o aviso `aviso`, que por padrão é "Salvo").
 * className: ajustes do conteúdo (ex.: outro espaçamento).
 */
export function TelaAjustes({
  titulo,
  voltarPara = "/painel/ajustes",
  descricao,
  botao,
  secundario,
  onSubmit,
  aviso = "Salvo",
  className,
  children,
}) {
  const navigate = useNavigate();
  const [carregando, executar] = useCarregando();
  const Tag = onSubmit ? "form" : "div";
  const enviar = onSubmit
    ? (e) => {
        e.preventDefault();
        executar(() => {
          onSubmit();
          avisar(aviso);
        });
      }
    : undefined;

  return (
    <MolduraAjustes>
      <Tag className="tela-ajustes" onSubmit={enviar} noValidate={onSubmit ? true : undefined}>
        <header className="tela-ajustes-cabecalho">
          <IconButton
            icon={voltarIcon}
            iconSize={18}
            label="Voltar"
            onClick={() => navigate(voltarPara)}
          />
          <h1 className="tela-ajustes-titulo">{titulo}</h1>
        </header>

        <main className={cn("tela-ajustes-conteudo", className)}>
          {descricao && <p className="tela-ajustes-descricao">{descricao}</p>}
          {children}
        </main>

        {(botao || secundario) && (
          <footer className="tela-ajustes-rodape">
            {botao && (
              <Button
                type={onSubmit ? "submit" : "button"}
                onClick={onSubmit ? undefined : botao.onClick}
                carregando={carregando}
                className="tela-ajustes-botao"
              >
                {botao.label}
              </Button>
            )}
            {secundario && (
              <button type="button" onClick={secundario.onClick} className="tela-ajustes-perigo">
                {secundario.label}
              </button>
            )}
          </footer>
        )}
      </Tag>
    </MolduraAjustes>
  );
}

/** Nota cinza pequena embaixo de um bloco (ex.: "Pode marcar mais de um."). */
export function NotaAjustes({ children, className }) {
  return <p className={cn("tela-ajustes-nota", className)}>{children}</p>;
}
