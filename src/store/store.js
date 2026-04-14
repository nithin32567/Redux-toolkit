import { configureStore } from "@reduxjs/toolkit";
import counterslice from '../redux/counterSlice'


export const store = configureStore({
    reducer: {
        counter: counterslice
    }
})