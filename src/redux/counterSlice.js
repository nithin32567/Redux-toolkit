import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    value: 100

}

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        },
        replaceInitialState: (state, action) => {
            console.log(action.payload)
            state.value = action.payload
        }
    }

})

export const { increment, decrement, replaceInitialState } = counterSlice.actions
export default counterSlice.reducer