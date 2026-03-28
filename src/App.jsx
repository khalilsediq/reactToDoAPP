import React, { useState } from 'react'
import CounterApp from './CounterApp'

const App = () => {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [todo, setTodo] = useState([])


  const addTodo = (param)=>{
    param.preventDefault()
    console.log(title);
    console.log(desc);
    
    const specialOBJ = {
      title, desc, id: Date.now()
    }
  todo.push(specialOBJ)
  setTodo([...todo])


  }

  const updateTodo = (action, index)=> { 
    console.log(action, index);
    if (action === 'delete') {
      todo.splice(index, 1)      
      setTodo([...todo])

    }
    else{
      const updateTitle = prompt("Enter Your Updated Title", todo[index].title)
      todo[index].title = updateTitle
      const updateDescription = prompt("Enter Your Updated Description", todo[index].desc)
      setTodo([...todo])

    }
  }

  return (
    <>
    
    <div>Todo App</div>
    <br />
    <form onSubmit={addTodo}>
      <input onChange={(e)=>setTitle(e.target.value)}  type="text" placeholder='Enter Your Title' value={title} /><br />
      <textarea onChange={(e)=>setDesc(e.target.value)} placeholder='Enter Todo Description' value={desc}></textarea>
      <br />
      <button type='submit'>Add Todo</button>
    </form>

    {todo.length > 0 ? todo.map((item, index)=> {
      return <div key={item.id}>
        <h2>
         Title: {item.title}
        </h2>
        <p>Description: {item.desc}</p>
        <button onClick={()=> updateTodo('delete', index)}>delete</button>
        <button onClick={()=> updateTodo('edit', index)}>edit</button>
      </div>
    }) : <h2>Todo's To be added </h2>}

<div>

    < CounterApp/>
</div>
    </>
  )
}

export default App