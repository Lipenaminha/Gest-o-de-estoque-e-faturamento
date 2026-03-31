import { useProdutosContext } from "../Context/ProdutosContext";
import { useSortablePaginated } from "../Hooks/useSortablePaginated";

function Faturamento() {
  const { vendas } = useProdutosContext();


  const {
    search, setSearch,
    currentPage, setCurrentPage,
    order, setOrder,
    orderBy, setOrderBy,
    paginatedData, totalPages
  } = useSortablePaginated(vendas, "idPedido", "asc", 5, ["idPedido", "cliente"]);

  return (
    <div>
      <h1>Faturamento</h1>

     
      <input
        type="text"
        placeholder="Buscar por número do pedido ou cliente..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        style={{ marginBottom: "10px", padding: "5px", width: "300px" }}
      />

     
      <table border="1" style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th onClick={() => { setOrderBy("idPedido"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Pedido {orderBy === "idPedido" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => { setOrderBy("data"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Data {orderBy === "data" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => { setOrderBy("valorTotalPedido"); setOrder(order === "asc" ? "desc" : "asc"); }}>
              Total (R$) {orderBy === "valorTotalPedido" ? (order === "asc" ? "↑" : "↓") : ""}
            </th>
          </tr>
        </thead>

        <tbody>
          {paginatedData.map(v => (
            <tr key={v.idPedido}>
              <td>{v.idPedido}</td>
              <td>{new Date(v.data).toLocaleDateString()}</td>
              <td>R$ {v.valorTotalPedido?.toFixed(2)}</td>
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

export default Faturamento;