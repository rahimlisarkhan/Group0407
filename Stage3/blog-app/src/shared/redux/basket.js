import { createSlice } from '@reduxjs/toolkit';

// Define a type for the slice state

const initialState = {
  value: 0,
  loading: false,
  blogs: [],
};

const basketSlice = createSlice({
  name: 'basket',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    increment: (state) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes.
      // Also, no return statement is required from these functions.
      state.value += 1;
    },

    initBlogs: (state, action) => {
      state.blogs = action.payload;
    },

    decrement: (state) => {
      state.value -= 1;
    },
    // Use the PayloadAction type to declare the contents of `action.payload`
    incrementByAmount: (state, action) => {
      state.value += action.payload; //5
    },
  },
});

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount, initBlogs } =
  basketSlice.actions;

// Other code such as selectors can use the imported `RootState` type
// export const selectCount = (state) => state.counter.value;

export default basketSlice.reducer;

// const initialState = {
//   age: 12,
// };

// function increment(state) {
//   state.age += 1;
// }

// increment(initialState);
// increment(initialState);
// increment(initialState);
// increment(initialState);

// console.log(initialState.age); //
