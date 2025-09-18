import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      const todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }
  }, [])

  const saveToLocalStorage = (items) => {
    localStorage.setItem("todos", JSON.stringify(items))
  }

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveToLocalStorage(todos)
  }

  const handleEdit = (e, id) => {
    let newTodo = todos.find((item) => item.id === id);
    settodo(newTodo.todo);
    let filteredTodos = todos.filter((item) => item.id !== id)
    settodos(filteredTodos)
    saveToLocalStorage(filteredTodos)
  }

  const handleDelete = (e, id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      let filteredTodos = todos.filter((item) => item.id !== id)
      settodos(filteredTodos)
      saveToLocalStorage(filteredTodos)
    }
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.id
    let updatedTodos = todos.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted }
      }
      return item
    })
    settodos(updatedTodos)
    saveToLocalStorage(updatedTodos)
  }


  return (
    <>
      <Navbar />
      <div className="container mx-auto bg-indigo-200 mt-6 rounded-xl w-[82vw] h-[85vh]">
        <div className=" px-14 py-7">
          <h1 className='text-3xl font-bold text-center '>Welcome to iTask</h1>
          <div className="addtask flex justify-between mt-5">
            <input type="text" placeholder='Add your todo...' onChange={handleChange} value={todo} className='w-[92%] p-2  rounded-lg bg-indigo-100' />
            <button onClick={handleAdd} disabled={todo.length<3} className='bg-indigo-600 cursor-pointer disabled:bg-indigo-800 text-white py-2 px-5 h-full rounded-lg hover:bg-indigo-800'>Add</button>
          </div>
          <div className="yourtasks">
            <input type="checkbox" className="mt-10 cursor-pointer" /> Show Completed
            <h1 className='text-2xl font-bold mt-3'>Your Todos</h1>
            <div className="tasks flex flex-col gap-3 mt-4">
              {todos.length === 0 && <div className='text-center text-lg'>No todo added yet!</div>}
              {todos.map((item) => {
                return <div key={item.id} className="task bg-indigo-300 p-2 rounded-lg flex justify-between items-center">
                  <div className='flex gap-3 items-center'>
                    <input id={item.id} onChange={handleCheckbox} type="checkbox" className='cursor-pointer' checked={item.isCompleted}/>
                    <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
                  </div>
                  <div className="btncon flex gap-3 h-full">
                    <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-indigo-600 cursor-pointer text-white py-1.5 px-4 rounded-lg hover:bg-indigo-800'>Edit</button>
                    <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-indigo-600 cursor-pointer text-white p-1.5 rounded-lg hover:bg-indigo-800'>Delete</button>
                  </div>
                </div>
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
