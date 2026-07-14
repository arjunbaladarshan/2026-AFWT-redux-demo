import { nanoid } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [
    { id: 1, name: "arjun" },
    { id: 2, name: "bala" },
    { id: 3, name: "darshan" },
  ],
};
export const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.students.push({ id: nanoid(), name: action.payload });
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter((stu) => stu.id != action.payload);
    },
  },
});

export const { addStudent, removeStudent } = studentSlice.actions;
export default studentSlice.reducer;
