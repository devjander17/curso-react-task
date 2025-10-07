import Input from "./Input";
import { useState } from "react";

function AddTask({ onAddTaskSubmit }) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  console.log(titulo, descricao);
  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        type="text"
        placeholder="Digite o nome da tarefa"
        value={titulo}
        onChange={(event) => setTitulo(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Digite a Descrição"
        value={descricao}
        onChange={(event) => setDescricao(event.target.value)}
      />
      <button
        onClick={() => {
          //check if is any empyt
          if (!titulo.trim() || !descricao.trim()) {
            return alert("PREENCHA OS CAMPOS");
          } else {
            onAddTaskSubmit(titulo, descricao);
            setTitulo("");
            setDescricao("");
          }
        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}
export default AddTask;
