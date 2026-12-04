// 08d — Notificações (celular). No computador, o sino do menu lateral abre a mesma lista numa gaveta.
import { useNavigate } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { ListaNotificacoes } from "@/presentation/components/agenda/ListaNotificacoes";
import { IconButton } from "@/presentation/components/ui/IconButton";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";

export default function NotificacoesPage() {
  const navigate = useNavigate();

  return (
    <PainelLayout aba="agenda" semAbas className="notificacoes-painel-layout">
      <header className="notificacoes-cabecalho">
        <IconButton icon={voltarIcon} iconSize={18} label="Voltar" onClick={() => navigate(-1)} />
        <h1 className="notificacoes-titulo">Notificações</h1>
      </header>
      <ListaNotificacoes />
    </PainelLayout>
  );
}
