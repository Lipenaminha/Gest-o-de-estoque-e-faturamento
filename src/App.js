import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Produtos from "./Pages/Produtos";
import Cadastro from "./Pages/Cadastro";
import Faturamento from "./Pages/Faturamento";

import { ProdutosProvider } from "./Context/ProdutosContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <ProdutosProvider>
      <BrowserRouter>
        
        <ToastContainer />

        
        <header style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          backgroundColor: "#ae00ff",
          color: "#e3e3e3",
          padding: "10px 20px",
          display: "flex",
          gap: "20px",
          zIndex: 1000
        }}>
          <Link to="/" style={{ color: "#ffffff", textDecoration: "none" }}>Produtos Cadastrados</Link>
          <Link to="/faturamento" style={{ color: "#ffffff", textDecoration: "none" }}>Faturamento</Link>
          <Link to="/cadastro" style={{ color: "#ffffff", textDecoration: "none" }}>Cadastrar Produto</Link>
        </header>

        
        <main style={{ paddingTop: "60px" }}>
          <Routes>
            <Route path="/" element={<Produtos />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/cadastro/:id" element={<Cadastro />} />
            <Route path="/faturamento" element={<Faturamento />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ProdutosProvider>
  );
}

export default App;