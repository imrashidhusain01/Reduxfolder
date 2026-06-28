import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name:'counter',
  initialState:{
    value:0
  },
  reducers:{
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    increase:(state,actions) => {
      state.value += actions.payload
    },
    // increase:(state) => {
    //   state.value += 5
    // }
  }
})

export const {increment,decrement,increase} = counterSlice.actions
export default counterSlice.reducer