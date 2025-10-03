import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';

export const loadUsers = createAsyncThunk('users/load', async ()=>{
  const r = await fetch('https://jsonplaceholder.typicode.com/users');
  if(!r.ok) throw new Error('Failed to fetch users');
  return r.json();
});

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    addUser: {
      reducer(state, action){ state.items.unshift(action.payload); },
      prepare(user){
        // ensure id exists for local users
        return { payload: { id: nanoid(), ...user } };
      }
    },
    updateUser(state, action){
      const idx = state.items.findIndex(u => u.id === action.payload.id);
      if(idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload };
    },
    deleteUser(state, action){
      state.items = state.items.filter(u => u.id !== action.payload);
    },
    clearUsers(state){ state.items = []; }
  },
  extraReducers: builder => {
    builder
      .addCase(loadUsers.pending, (s)=>{ s.status='loading'; s.error=null; })
      .addCase(loadUsers.fulfilled, (s, a)=>{ s.status='succeeded'; s.items = a.payload; })
      .addCase(loadUsers.rejected, (s, a)=>{ s.status='failed'; s.error = a.error.message; });
  }
});

export const { addUser, updateUser, deleteUser, clearUsers } = usersSlice.actions;
export default usersSlice.reducer;
