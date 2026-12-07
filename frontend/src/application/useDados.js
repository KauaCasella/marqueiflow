// Carrega dados de uma função de application/ e entrega o estado para a tela:
//   const { dados, carregando, erro, recarregar } = useDados(buscarClientes);
// - carregando: true na primeira carga e a cada recarregar();
// - erro: ErroApi (erro.status 0 = sem conexão, 404 = não existe...) ou null;
// - recarregar(): para o botão "Tentar de novo".
// A chamada é cancelada se a tela fechar antes da resposta. deps: o que, ao mudar, carrega de novo.
import { useCallback, useEffect, useState } from "react";

export function useDados(buscar, deps = []) {
  const [vez, setVez] = useState(0);
  // Cada carga tem uma chave; enquanto a resposta guardada é de outra chave, está carregando.
  const chave = JSON.stringify([vez, ...deps]);
  const [resposta, setResposta] = useState({ chave: null, dados: null, erro: null });

  useEffect(() => {
    const controle = new AbortController();
    buscar({ sinal: controle.signal })
      .then((dados) => setResposta({ chave, dados, erro: null }))
      .catch((erro) => {
        if (erro?.name !== "AbortError") setResposta({ chave, dados: null, erro });
      });
    return () => controle.abort();
    // buscar costuma ser criada a cada render; quem decide recarregar é a chave (vez + deps).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  const recarregar = useCallback(() => setVez((v) => v + 1), []);
  const carregando = resposta.chave !== chave;
  return {
    dados: carregando ? null : resposta.dados,
    erro: carregando ? null : resposta.erro,
    carregando,
    recarregar,
  };
}
