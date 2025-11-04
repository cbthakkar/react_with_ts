import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'; // ✅ type-only import


interface CounterState {
  value: number;
  productData : Array<any>;
}

const initialState: CounterState = {
  value: 10030,
  productData : [],
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state, action) => {
      state.value += action.payload;
    },
    decrement: (state, action) => {
        console.log(action.payload);
      state.value -= action.payload;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },


    addProduct: (state, action) => {
        console.log(action.payload, '1234');
        state.productData.push(action.payload);
    },
  },
});

export const { increment, decrement, incrementByAmount, addProduct } = counterSlice.actions;
export default counterSlice.reducer;
