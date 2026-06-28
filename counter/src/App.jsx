import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increase, increment } from './redux/Features/counterSlice'

function App() {

  const dispatch =useDispatch()

  const count = useSelector ((state)=>state.counter.value)

  const [num, setNum] = useState(5)

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => {
        dispatch(increment())
      }}>
        Increment
        </button>
      <button onClick={() => {
        dispatch(decrement())
      }}>
        Deincrement
      </button>
      <input 
      value={num}

      type="number" onChange={(e) => {
        setNum(e.target.value)
      }}/>
      <button onClick={() => {
        dispatch(increase(Number(num)))
      }}>
        Increase By 5
      </button>
    </div>
  )
}

export default App