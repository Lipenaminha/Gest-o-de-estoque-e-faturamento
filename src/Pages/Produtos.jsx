// src/Pages/Produtos.jsx
import { useNavigate } from "react-router-dom";
import { useProdutosContext } from "../Context/ProdutosContext";
import { useSortablePaginated } from "../Hooks/useSortablePaginated";
import { toast } from "react-toastify";
import { FaEdit, FaTrash } from "react-icons/fa";


function Produtos() {
  const navigate = useNavigate();
  const { produtos, deleteProduto } = useProdutosContext();


  const {
    search, setSearch,
    currentPage, setCurrentPage,
    order, setOrder,
    orderBy, setOrderBy,
    paginatedData, totalPages
  } = useSortablePaginated(produtos, "nome", "asc", 5);

  const handleDelete = async (id) => {
    try {
      await deleteProduto(id);
      toast.success("Produto excluído com sucesso!");
    } catch {
      toast.error("Erro ao excluir produto!");
    }
  };

  return (
    <div>
      <h1>Produtos Cadastrados</h1>

      
      <input
        type="text"
        placeholder="Filtrar por nome ou grupo..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <table border="1" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th onClick={() => { setOrderBy("nome"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Nome {orderBy === "nome" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => { setOrderBy("grupoNome"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Grupo {orderBy === "grupoNome" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => { setOrderBy("preco"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Preço (R$) {orderBy === "preco" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => { setOrderBy("quantidade"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Quantidade {orderBy === "quantidade" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => { setOrderBy("precoTotal"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Total (R$) {orderBy === "precoTotal" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(v => (
            <tr key={v.id}>
              <td>{v.nome}</td>
              <td>{v.grupoNome}</td>
              <td>R$ {v.preco !== undefined ? v.preco.toFixed(2) : "0.00"}</td>
              <td>{v.quantidade || 0}</td>
              <td>R$ {v.preco * v.quantidade !== undefined ? (v.preco * v.quantidade).toFixed(2) : "0.00"}</td>
              <td>
                <FaEdit
                  style={{ cursor: "pointer", marginRight: "10px" }}
                  onClick={() => navigate(`/cadastro/${v.id}`)}
                />
                <FaTrash
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDelete(v.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <div style={{ marginTop: "10px" }}>
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        <span style={{ margin: "0 10px" }}>
          Página {currentPage} de {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Próxima
        </button>
      </div>
    </div>
  );
}

export default Produtos;