import { useContext, useState } from "react";
import { AuthContext } from "../ContextAPI/ContextAPI";

function InputTemplate() {
  const {todos,setTodos} = useContext(AuthContext);
  const [data,setdata] = useState("");
  function addTodo(todo,e) {
     e.preventDefault();
     if(todo ==""){
      return ;
     }
    setTodos(prev => [...prev, { id:Date.now(),msg:todo,status:false }]);
    setdata("")
  }
 
  return (
    <form
  onSubmit={(e)=>{addTodo(data,e)}}
  className="w-full max-w-xl mx-auto flex gap-3 items-center 
             p-5 bg-gradient-to-r from-indigo-100 to-pink-100 
             rounded-xl shadow-lg border border-gray-200 
             transition-all duration-300"
>
  <input
    type="text"
    placeholder="Add a task..."
    value={data}
    onChange={(e) => setdata(e.target.value)}
    className="flex-1 px-4 py-3 rounded-md border border-gray-300 
               shadow-sm bg-white text-gray-700 placeholder-gray-400 
               focus:outline-none focus:ring-2 focus:ring-indigo-400 
               transition duration-200"
  />
  <button
    type="submit"
    className="px-6 py-3 rounded-md bg-indigo-500 hover:bg-indigo-600 
               text-white font-semibold shadow-md transition duration-300"
  >
    Add
  </button>
</form>
  );
}

export default InputTemplate;