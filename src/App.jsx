import { useEffect, useState } from "react";
import AddTask from "./componentes/AddTask";
import Task from "./componentes/Task";
import Header from "./componentes/Header";
function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar Programação",
      descrição: "Estudar programação para se tornar um desenvolvedor Full",
      isCompleted: false,
    },
    {
      id: 2,
      title: "Estudar Programação",
      descrição: "Estudar programação para se tornar um desenvolvedor Full",
      isCompleted: false,
    },
    {
      id: 3,
      title: "Estudar Programação",
      descrição: "Estudar programação para se tornar um desenvolvedor Full",
      isCompleted: false,
    },
  ]);

  useEffect(() => {
    const fetchTarefas = async () => {
      //CHAMA A API
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
        }
      );
      const data = await response.json();
      //console.log(data);
      //PEGA OS DADOS DA API E RETORNA

      //ARMAZENA/PERSISTIR ESSES DADOS NO STATE
      setTasks(data);
    };
    fetchTarefas();
  }, []);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      //PRECISO ATUALIZAR ESSA TAREFA
      if (task.id == taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      //NAO PRECISA ATUALIZAR
      return task;
    });

    setTasks(newTasks);
  }
  function onDeleteTask(taskId) {
    const deleteTask = tasks.filter((task) => task.id != taskId);
    setTasks(deleteTask);
  }
  function onAddTaskSubmit(title, descrição) {
    const newTask = {
      id: tasks.length + 1,
      title,
      descrição,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }
  return (
    <div className="w-screen min-h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Header>Gerenciador de Tarefas</Header>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Task
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;
