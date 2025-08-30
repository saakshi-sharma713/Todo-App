import { useContext, useState } from "react";
import { AuthContext } from "../ContextAPI/ContextAPI";

function Todo() {
    const { todos, setTodos } = useContext(AuthContext);
    const [editId, setEditID] = useState(null);
    const [editMsg, setMsg] = useState(" ");



    function deleteTodo(id) {
        setTodos(prev => prev.filter(val => val.id !== id));
    }

    function updateTodo(id, mss) {
        setTodos(prev =>
            prev.map(val => val.id === id ? { ...val, msg: mss, editable: false } : val)
        );
    }

    function markCompleted(id) {
        setTodos(prev =>
            prev.map((val) => {
                if (val.id == id) {
                    if (val.status == false) {
                        return { ...val, status: true }
                    }
                }

            }
            ))
    }
    return (
        <div className="space-y-6 max-w-xl mx-auto mt-10 px-4">
            {todos.length === 0 ? (
                <div className="text-center text-gray-400 italic py-4 text-5xl">
                    
                </div>
            ) : todos.map((todo, index) => (
                <div
                    key={index}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center
                     gap-4 p-5 bg-indigo-200 border border-purple-200 rounded-xl
                     shadow-md hover:shadow-lg transition duration-300"
                >
                    <div className="w-full flex flex-col space-y-2">
                        <input
                            type="text"
                            disabled={editId !== todo.id}
                            value={todo.id === editId ? editMsg : todo.msg}
                            onChange={(e) => setMsg(e.target.value)}
                            placeholder="Your task here..."
                            className={`w-full px-4 py-2 rounded-md border ${editId === todo.id
                                ? "bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                                : "bg-gray-100 text-gray-500 cursor-not-allowed"
                                }`}
                        />
                        <span
                            className={`text-xs px-2 py-1 rounded-full font-semibold w-fit ${todo.status
                                ? "bg-green-500 text-white"
                                : "bg-yellow-200 text-yellow-800"
                                }`}
                        >
                            {todo.status ? "Completed" : "Pending"}
                        </span>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                        <button
                            onClick={() => markCompleted(todo.id)}
                            className="px-3 py-2 text-sm font-medium rounded-md
                         bg-green-500 text-white hover:bg-green-600 transition duration-200"
                        >
                            ✅ Complete
                        </button>
                        <button
                            onClick={() => {
                                if (editId === todo.id) {
                                    setEditID(null);
                                } else {
                                    setEditID(todo.id);
                                    setMsg(todo.msg);
                                }
                                updateTodo(todo.id);
                            }}
                            className={`px-3 py-2 text-sm font-medium rounded-md transition duration-200 ${editId === todo.id
                                ? "bg-yellow-500 text-white hover:bg-yellow-600"
                                : "bg-blue-100 text-blue-600 hover:bg-blue-200 hover:text-blue-800"
                                }`}
                        >
                            {editId === todo.id ? "🛠️ Editing..." : "✏️ Edit"}
                        </button>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            className="px-3 py-2 text-sm font-medium rounded-md
                         bg-red-500 text-white hover:bg-red-600 transition duration-200"
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Todo;