// src/Pages/Cadastro.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useProdutosContext } from "../Context/ProdutosContext";

function Cadastro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {  addProduto, updateProduto, grupos, produtosRaw } = useProdutosContext();
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    nome: "",
    grupoId: "",
    preco: "",
    quantidade: ""
  });

  useEffect(() => {
    if (id && produtosRaw.length) {
      const produto = produtosRaw.find(p => p.id === Number(id));

      if (produto) {
        setForm({
          nome: produto.nome || "",
          grupoId: produto.idGrupo || "",
          preco: produto.precoVenda || "",
          quantidade: produto.quantidadeEstoque || ""
        });
      }
    }
  }, [id, produtosRaw]);

  const handleSubmit = () => {
    const newErrors = {};

    if (!form.nome) newErrors.nome = true;
    if (!form.grupoId) newErrors.grupoId = true;
    if (!form.preco) newErrors.preco = true;
    if (!form.quantidade) newErrors.quantidade = true;



    setErrors(newErrors); 

    if (Object.keys(newErrors).length > 0) {
      toast.error("Preencha todos os campos obrigatórios!");
      return;
    }

    const payload = {
      ...form,
      preco: parseFloat(form.preco),
      quantidade: parseInt(form.quantidade) || 0,
      grupoId: parseInt(form.grupoId)
    };

    if (id) {
      updateProduto(id, payload);
      toast.success("Produto atualizado!");
    } else {
      addProduto(payload);
      toast.success("Produto criado!");
      setForm({ nome: "", grupoId: "", preco: "", quantidade: "" });
      setErrors({}); 
    }

    navigate("/");
  };

  return (
    <div>
      <h1>{id ? "Editar Produto" : "Cadastrar Produto"}</h1>

      <input
        placeholder="Nome"
        value={form.nome}
        onChange={(e) => setForm({ ...form, nome: e.target.value })}
        style={{ borderColor: errors.nome ? "red" : "#ccc", borderWidth: "1px", borderStyle: "solid" }}
      />

      <select
        value={form.grupoId}
        onChange={(e) => setForm({ ...form, grupoId: e.target.value })}
        style={{ borderColor: errors.grupoId ? "red" : "#ccc", borderWidth: "1px", borderStyle: "solid" }}
      >
        <option value="">Selecione um grupo</option>
        {grupos.map((g) => (
          <option key={g.id} value={g.id}>
            {g.nome}
          </option>
        ))}
      </select>

      <input
        placeholder="Preço"
        type="number"
        value={form.preco}
        onChange={(e) => setForm({ ...form, preco: e.target.value })}
        style={{ borderColor: errors.preco ? "red" : "#ccc", borderWidth: "1px", borderStyle: "solid" }}
      />

      <input
        placeholder="Quantidade"
        type="number"
        value={form.quantidade}
        onChange={(e) => setForm({ ...form, quantidade: e.target.value })}
        style={{ borderColor: errors.quantidade ? "red" : "#ccc", borderWidth: "1px", borderStyle: "solid" }}
      />

      <button onClick={handleSubmit}>{id ? "Atualizar" : "Cadastrar"}</button>
    </div>
  );
}

export default Cadastro;