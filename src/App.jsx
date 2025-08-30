import React from 'react'
import Input from './Components/Input'
import Todo from './Components/Todo'

const App = () => {
  
  return <>
 <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-pink-100 py-10 px-4 bg-white">
  <h1 className="text-5xl  font-light bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text mb-8 text-center tracking-wide drop-shadow-md">
  To Do App 
</h1>
  <Input/>
  <Todo />
</div>
  </>
}

export default App
