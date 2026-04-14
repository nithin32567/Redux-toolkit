import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, replaceInitialState } from '../redux/counterSlice'

const Counter = () => {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()

    const [replaceValue, setReplaceValue] = useState(0)
    console.log(replaceValue, "replace value")

    return (
        <div>
            <h1>Counter</h1>
            <h1>{count}</h1>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
            <input onChange={(e) => setReplaceValue(e.target.value)} value={replaceValue} type="text" />
            <button onClick={() => dispatch(replaceInitialState(replaceValue))}>Replace Initial State</button>
        </div>
    )
}

export default Counter