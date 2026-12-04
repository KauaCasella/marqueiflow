import { useCallback, useEffect, useState } from "react";
import { Toast } from "@/presentation/components/ui/Toast";
import { registrarAviso } from "@/presentation/utils/avisos";

/** Fica uma vez só, na raiz das rotas. Para mostrar um aviso: avisar("Salvo") de utils/avisos. */
export function AvisoGlobal() {
  const [aviso, setAviso] = useState({ texto: null, vez: 0 });
  const fechar = useCallback(() => setAviso((a) => ({ ...a, texto: null })), []);

  useEffect(() => registrarAviso((texto) => setAviso((a) => ({ texto, vez: a.vez + 1 }))), []);

  return (
    <Toast key={aviso.vez} aberto={aviso.texto !== null} onFechar={fechar}>
      {aviso.texto}
    </Toast>
  );
}
