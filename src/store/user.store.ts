import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserState = {
  email: string;
  nickName: string;
  accessToken: string;
  profileImage: string;
  isAdmin: boolean;
};

type SetUserPayload = {
  email: string;
  nickName: string;
  accessToken: string;
  profileImage?: string;
  isAdmin: boolean;
};

export const initialUserState: UserState = {
  email: '',
  nickName: '',
  accessToken: '',
  profileImage: '',
  isAdmin: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState: initialUserState,
  reducers: {
    setUser(state, action: PayloadAction<SetUserPayload>) {
      state.email = action.payload.email;
      state.nickName = action.payload.nickName;
      state.accessToken = action.payload.accessToken;
      state.isAdmin = action.payload.isAdmin;
      state.profileImage = action.payload.profileImage || '';
    },
    initUser() {
      return {
        ...initialUserState,
      };
    },
    setAccessToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
    },
  },
});

export const { setUser, initUser, setAccessToken } = userSlice.actions;
export default userSlice.reducer;
