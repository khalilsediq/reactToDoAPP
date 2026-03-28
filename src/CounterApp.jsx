import React, { useState } from 'react'

const CounterApp = () => {
    const [count, setCount] = useState(0)
    
    const updateCount = (action)=>{
        console.log(action);
        if (action === 'Increase') {
            setCount((prev)=> prev + 1)
            return
        }
        setCount((prev)=> prev - 1)

    }

  return (
    <>
    <div>CounterApp {count}</div>

    <button onClick={()=>updateCount('Increase')}>+</button>
    <button onClick={()=>updateCount('Decrease')}>-</button>
    </>
  )
}

export default CounterApp