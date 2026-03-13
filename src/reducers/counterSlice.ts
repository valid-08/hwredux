import { createSlice } from "@reduxjs/toolkit";
// import type { PayloadAction } from "@reduxjs/toolkit";

export interface IData {
  id: number;
  name: string;
  age: number;
  email: string;
}

export interface CounterState {
  data: IData[];
}

const initialState: CounterState = {
  data: [{ id: 1, name: "doktor", age: 32, email: "doktor@gmail.com" }],
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    deleteUser: (state, { payload: id }) => {
      state.data = state.data.filter((e) => e.id != id);
    },
    addUser: (state, action) => {
      state.data = [...state.data, action.payload];
    },
    editUser: (state, action) => {
      state.data = state.data.map((e) =>
        e.id == action.payload.id ? action.payload : e,
      );
    },
  },
});

// Action creators are generated for each case reducer function
export const { deleteUser, addUser, editUser } = counterSlice.actions;

export default counterSlice.reducer;
