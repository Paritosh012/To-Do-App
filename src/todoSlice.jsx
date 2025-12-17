import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    task: [],
  },
  reducers: {
    addtoTask: (state, actions) => {
      state.task.push(actions.payload);
      
    },
    deleteTask: (state, actions) => {
      state.task = state.task.filter((key) => key.id != actions.payload);
    },
    completeTask: (state, actions) => {
      for (var i = 0; i < state.task.length; i++) {
        if (state.task[i].id === actions.payload) {
          state.task[i].status = "Complete";
        }
      }
    },
    IncompleteTask: (state, actions) => {
      for (var i = 0; i < state.task.length; i++) {
        if (state.task[i].id === actions.payload) {
          state.task[i].status = "Incomplete";
        }
      }
    },
    editdataSave: (state, actions) => {
      for (var i = 0; i < state.task.length; i++) {
        if (state.task[i].id === actions.payload.id) {
          state.task[i].work = actions.payload.work;
        }
      }
    },
  },
});

export const {
  addtoTask,
  deleteTask,
  completeTask,
  IncompleteTask,
  editdataSave,
} = todoSlice.actions;
export default todoSlice.reducer;
