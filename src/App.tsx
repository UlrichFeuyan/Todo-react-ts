import { useEffect, useState } from "react";

type Priority = "" | "Urgente" | "Moyenne" | "Base"

type Todo = {
  id: number;
  text: string;
  priority: Priority
}


function App() {

  const [input, setInput] = useState<string>("")
  const [priority, setPriority] = useState<Priority>("Moyenne")

  const savedTodos = localStorage.getItem("todos")
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : []
  const [todos, setTodos] = useState<Todo[]>(initialTodos)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function addTodo() {
    if (input.trim() == "" || priority == "") {
      return alert("Veuillez entrer une tâche valide.")
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority
    }

    const newTodos = [newTodo, ...todos]
    setTodos(newTodos)
    setInput("")
    setPriority("Moyenne")
    console.log(newTodos)
  }

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <h1 className="text-3xl font-bold text-center">Todo List</h1>
        <div className="flex gap-4">
          <input
            type="text"
            className="input w-full"
            placeholder="Ajoutez une tâche ..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select 
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option disabled selected value="">Sélectionnez la priorité ...</option>
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Base">Base</option>
          </select>
          <button 
            className="btn btn-primary"
            onClick={addTodo}
          >
            Ajouter
          </button>
        </div>
        <div>

        </div>
      </div>
    </div>
  )
}

export default App
