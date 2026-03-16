import { createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      state.push({ id: Date.now(), title: action.payload, status: 'pending' });
    },
    toggleStatus: (state, action) => {
      const task = state.find(t => t.id === action.payload);
      if (task) task.status = task.status === 'pending' ? 'completed' : 'pending';
    },
    deleteTask: (state, action) => state.filter(t => t.id !== action.payload),
  },
});

export const { addTask, toggleStatus, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;
