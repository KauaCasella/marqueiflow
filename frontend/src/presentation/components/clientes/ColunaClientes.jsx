// CLT-01 — Lista de clientes com busca, filtro e aviso dos sumidos (só a tela; dados de exemplo do Figma).
// Usada na tela Clientes e, no computador, ao lado dos detalhes de um cliente.
// A busca filtra a lista pelo nome (sem ligar para acentos ou maiúsculas) ou pelo WhatsApp.
// O filtro mostra todos, só os sumidos (mais de 30 dias sem vir) ou só os novos; vale junto com a busca.
// A lista vem de application/clientes.js (hoje simulada): carregando, erro e vazio pelo EstadoDaTela.
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { buscarClientes } from "@/application/clientes";
import { useDados } from "@/application/useDados";
import { EstadoDaTela } from "@/presentation/components/ui/EstadoDaTela";
import { ChamarSumidosSheet } from "@/presentation/components/clientes/ChamarSumidosSheet";
import { ListaClientes } from "@/presentation/components/clientes/ListaClientes";
import { SegmentedControl } from "@/presentation/components/ui/SegmentedControl";
import buscaIcon from "@/presentation/assets/icons/busca-18.svg";
import limparIcon from "@/presentation/assets/icons/fechar-16-cinza.svg";

// Exemplo até existir back-end.
const FILTROS = [
  { value: "todos", label: "Todos", count: 128 },
  { value: "sumidos", label: "Sumidos", count: 4 },
  { value: "novos", label: "Novos", count: 9 },
];

// Sem acentos e em minúsculas, para "joao" achar "João".
const simples = (texto) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const numeros = (texto) => texto.replace(/\D/g, "");

// Acha pelo nome ou pelos números do WhatsApp.
const buscar = (clientes, busca) => {
  const termo = simples(busca);
  if (!termo) return clientes;
  const digitos = numeros(busca);
  return clientes.filter(
    (c) => simples(c.nome).includes(termo) || (digitos && numeros(c.whatsapp).includes(digitos)),
  );
};

const FILTRAR = {
  todos: () => true,
  sumidos: (c) => c.sumido,
  novos: (c) => c.novo,
};
const VAZIO = {
  todos: "Nenhum cliente ainda.",
  sumidos: "Nenhum cliente sumido.",
  novos: "Nenhum cliente novo.",
};

/** Os blocos saem soltos (fragmento): quem usa decide se ficam numa coluna ou direto na tela. */
export function ColunaClientes() {
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState("todos");
  const [busca, setBusca] = useState("");
  const campoBusca = useRef(null);
  const [chamando, setChamando] = useState(false);
  const { dados: clientes, carregando, erro, recarregar } = useDados(buscarClientes);
  const todos = clientes ?? [];
  const sumidos = todos.filter(FILTRAR.sumidos).length;
  const encontrados = buscar(todos.filter(FILTRAR[filtro]), busca);

  return (
    <>
      <label className="clientes-rotulo-campo">
        <img src={buscaIcon} alt="" width={18} height={18} />
        {/* O X azul do navegador fica escondido; o de limpar é o botão cinza logo depois. */}
        <input
          ref={campoBusca}
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome ou WhatsApp"
          aria-label="Buscar cliente"
          className="clientes-entrada"
        />
        {busca && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={() => {
              setBusca("");
              campoBusca.current?.focus();
            }}
            className="clientes-botao"
          >
            <img src={limparIcon} alt="" width={16} height={16} />
          </button>
        )}
      </label>

      <SegmentedControl
        label="Filtrar clientes"
        options={FILTROS}
        value={filtro}
        onChange={setFiltro}
      />

      {sumidos > 0 && (
        <section className="clientes-secao">
          <div className="clientes-bloco">
            {/* TODO(CLT-01): o número de sumidos vem da API (aqui, o 4 do Figma, igual ao filtro). */}
            <p className="clientes-texto-2">4 clientes não voltam há mais de 30 dias</p>
            <p className="clientes-texto-3">Uma mensagem costuma trazer metade de volta.</p>
          </div>
          <button type="button" onClick={() => setChamando(true)} className="clientes-botao-2">
            Chamar
          </button>
        </section>
      )}

      <EstadoDaTela carregando={carregando} erro={erro} onTentarDeNovo={recarregar} linhas={6}>
        {encontrados.length > 0 ? (
          <ListaClientes
            clientes={encontrados}
            onAbrir={(c) => navigate(`/painel/clientes/${c.id}`)}
          />
        ) : (
          <p className="clientes-texto-4">
            {busca.trim() ? `Nenhum cliente encontrado para “${busca.trim()}”.` : VAZIO[filtro]}
          </p>
        )}
        <p className="clientes-texto-5" aria-live="polite">
          {(busca.trim() || filtro !== "todos") && `${encontrados.length} clientes na lista`}
        </p>
      </EstadoDaTela>
      <ChamarSumidosSheet
        key={String(chamando)}
        open={chamando}
        onClose={() => setChamando(false)}
      />
    </>
  );
}
