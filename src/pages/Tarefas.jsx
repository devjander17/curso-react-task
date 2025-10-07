import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "../componentes/Header";

function Tarefas() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const descrição = searchParams.get("descrição");
  //fuunção para retornar a pagina
  function onReturnHome() {
    navigate(`/home`);
  }
  return (
    <div className="h-screen w-screen bg-slate-500 p-6 flex justify-center">
      <div className="w-[500px] space-y-4">
        <Header>
          <button
            onClick={() => onReturnHome()}
            className="bg-slate-400  text-white p-2 rounded-md"
          >
            <ArrowLeft />
          </button>
          Informações da Tarefa
        </Header>
        <div className="bg-slate-200 p-4 rounded-md">
          <h1 className="text-3xl font-bold text-slate-600 text-center">
            {title}
          </h1>
          <h1 className="text-slate-400">{descrição}</h1>
        </div>
      </div>
    </div>
  );
}
export default Tarefas;
