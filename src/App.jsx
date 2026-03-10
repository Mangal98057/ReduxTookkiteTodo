import './App.css'
import AddTodo from './Components/AddTodo'
import Todos from './Components/Todos'

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
      
      <div className="w-full max-w-xl bg-zinc-900 shadow-xl rounded-2xl p-6">
        
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-400">
          Redux Todo App
        </h1>

        <AddTodo />
        <Todos />

      </div>

    </div>
  )
}

export default App