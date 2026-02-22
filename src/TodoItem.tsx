import { Trash } from "lucide-react";

type Priority = "" | "Urgente" | "Moyenne" | "Base"

type Todo = {
  id: number;
  text: string;
  priority: Priority
}


type Props = {
    todo : Todo
}
const todoItem = ({todo} : Props) => {
  return (
    <div className="p-3 ">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <input type="checkbox" className="checkbox checkbox-primary checkbox-sm" />
                <span className="text-sm font-bold">
                    <span>{todo.text} </span>
                    <span 
                        className={`badge badge-sm badge-soft
                            ${
                                todo.priority === "Urgente" ? "badge-error" :
                                todo.priority === "Moyenne" ? "badge-warning" :
                                "badge-success"
                            }
                        `}
                    >
                        {todo.priority}
                    </span>
                </span>
            </div>
            <button className="btn btn-sm btn-error btn-soft">
                <Trash className="w-4 h-4" />
            </button>
        </div>  
    </div>
  )
}

export default todoItem