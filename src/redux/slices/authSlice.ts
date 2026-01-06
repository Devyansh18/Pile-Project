import { createSlice } from '@reduxjs/toolkit';

type AuthState = {
  isLoggedIn: boolean;
  token: string | null;
};

const initialState: AuthState = {
  isLoggedIn: false,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoginSuccess: (state, action) => {
      state.isLoggedIn = true;
      state.token = action.payload;
    },
    logout: state => {
      state.isLoggedIn = false;
      state.token = null;
    },
  },
});

export const { setLoginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
