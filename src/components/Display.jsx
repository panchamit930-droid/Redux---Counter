import React from 'react'
import { useSelector } from 'react-redux'

const Display = () => {

  const count= useSelector((state)=>state.counter.count)
  return (
    <div style={{backgroundColor:"yellow",height:"200px", color:"red"}}>
      <h1>Display count : {count}</h1>
    </div>
  )
}

export default Display
