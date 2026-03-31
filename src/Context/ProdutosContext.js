// src/Context/ProdutosContext.jsx
import { createContext, useContext, useState, useEffect, useMemo } from "react";
import api from "../Api/api";

const ProdutosContext = createContext();

export const ProdutosProvider = ({ children }) => {
  const [produtos, setProdutos] = useState([]);
  const [grupos, setGrupos] = useState([]);
  const [vendas, setVendas] = useState([]);


  const fetchProdutos = async () => {
    try {
      const res = await api.get("/produtos_cadastrados");
      setProdutos(res.data);
    } catch (err) {
      console.error("Erro ao buscar produtos:", err);
    }
  };

  const fetchGrupos = async () => {
    try {
      const res = await api.get("/grupos");
      setGrupos(res.data);
    } catch (err) {
      console.error("Erro ao buscar grupos:", err);
    }
  };

  const fetchVendas = async () => {
    try {
      const res = await api.get("/vendas");
      setVendas(res.data);
    } catch (err) {
      console.error("Erro ao buscar vendas:", err);
    }
  };

 
  const addProduto = async (produto) => {
    const payload = {
      nome: produto.nome,
      idGrupo: Number(produto.grupoId),
      precoVenda: Number(produto.preco),
      quantidadeEstoque: Number(produto.quantidade)
    };

    try {
      await api.post("/produtos_cadastrados", payload);
    } catch (err) {
      console.warn("API fake (POST) erro esperado:", err.message);
    }

    
    setProdutos(prev => [
      ...prev,
      {
        id: Date.now(), 
        ...payload
      }
    ]);
  };


  const updateProduto = async (id, produto) => {
    const payload = {
      nome: produto.nome,
      idGrupo: Number(produto.grupoId),
      precoVenda: Number(produto.preco),
      quantidadeEstoque: Number(produto.quantidade)
    };

    try {
      await api.put(`/produtos_cadastrados/${id}`, payload);
    } catch (err) {
      console.warn("API fake (PUT) erro esperado:", err.message);
    }

   
   setProdutos(prev =>
  prev.map(p =>
    Number(p.id) === Number(id)
      ? { ...p, ...payload }
      : p
  )
);
  };

  
  const deleteProduto = async (id) => {
    try {
      await api.delete(`/produtos_cadastrados/${id}`);
    } catch (err) {
      console.warn("API fake (DELETE) erro esperado:", err.message);
    }

    
    setProdutos(prev =>
      prev.filter(p => p.id !== id)
    );
  };

  
  const produtosComGrupo = useMemo(() => {
    return produtos.map(p => ({
      ...p,
      preco: p.precoVenda,
      quantidade: p.quantidadeEstoque,
      grupoNome:
        grupos.find(g => Number(g.id) === Number(p.idGrupo))?.nome || ""
    }));
  }, [produtos, grupos]);

 
  useEffect(() => {
     const fetchData = async () => {
    try {
      const resProdutos = await api.get("/produtos_cadastrados"); 
      const resGrupos = await api.get("/grupos");

      const produtosComGrupo = resProdutos.data.map(produto => ({
        ...produto,
        grupoNome: resGrupos.data.find(g => g.id === produto.grupoId)?.nome || "Sem Grupo"
      }));

      setProdutos(produtosComGrupo);
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();
    fetchProdutos();
    fetchGrupos();
    fetchVendas();
  }, []);




  return (
    <ProdutosContext.Provider
      value={{
        produtos: produtosComGrupo,
        produtosRaw: produtos,
        grupos,
        vendas,

        fetchProdutos,
        addProduto,
        updateProduto,
        deleteProduto
      }}
    >
      {children}
    </ProdutosContext.Provider>
  );
};

export const useProdutosContext = () => useContext(ProdutosContext);