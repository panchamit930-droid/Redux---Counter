import React from 'react'
import { increment ,decrement, reset} from '../slice/CounterSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Counter = () => {
    const count =useSelector((state)=>state.counter.count)
    const dispatch= useDispatch()
    const navigate= useNavigate()

    const handleIncrement=()=>{
      dispatch(increment())
    }

    const handleDecrement=()=>{
      dispatch(decrement())
    }
    const handleReset=()=>{
      dispatch(reset())
    }
  return (
    <div>
      <h1>Counter: {count}</h1>
      {/* <button onClick={()=>dispatch(increment())}>+</button> */}
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleReset}>Reset</button><br />
      <button onClick={()=>navigate('/display')}>go to display</button>
    </div>
  )
}

export default Counter
