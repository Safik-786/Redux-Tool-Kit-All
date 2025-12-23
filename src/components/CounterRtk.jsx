import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../ReduxToolkit/Slices/counterSlice'

function CounterRtk() {
    const counterData= useSelector(state => state.counter)
    const dispatch= useDispatch()

    // console.log("increment()= ", increment())
  return (
    <div>

        <h2>Counter: {counterData.counter}</h2>

        <button className='btn btn-primary' style={{cursor:"pointer"}} onClick={()=> dispatch(increment()) }>increament</button>
        <button className='btn btn-danger' style={{cursor:"pointer"}} onClick={()=> dispatch(decrement()) }>decreament</button>
        <button className='btn btn-success' style={{cursor:"pointer"}} onClick={()=> dispatch(reset()) }>reset</button>
      
    </div>
  )
}

export default CounterRtk
