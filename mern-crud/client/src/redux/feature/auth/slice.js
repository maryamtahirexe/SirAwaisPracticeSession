import { API, getUserById, signIn, signUp } from "../../../utils/api";
import Cookies from "js-cookie";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const createAccount = createAsyncThunk(
  "auth/createAccount",
  async (form, { rejectWithValue }) => {
    try {
      const { data } = await signUp(form);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);


export const login = createAsyncThunk(
  "auth/login",
  async (form, { rejectWithValue }) => {
    try {
      const { data } = await signIn(form);
      return data;
    } catch (error) {
      return rejectWithValue({ error });
    }
  }
);

export const userInfo = createAsyncThunk(
  "auth/userInfo",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await getUserById(id);

      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const initialState = {
  token: Cookies.get("token") || null,
  loading: false,
  user: null,
  error: null,
  status: null,
  responseMessage: null,
  loggedInUser: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      Cookies.remove("token");
    },
    resetError: (state) => {
      state.error = null;
    },
    resetStatus: (state) => {
      state.status = null;
    },
    resetResponseMessage: (state) => {
      state.responseMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createAccount.pending, (state) => {
        state.loading = true;
      })
      .addCase(createAccount.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        Cookies.set("token", action.payload.token);
      })
      .addCase(createAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.response.data.msg;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.status = "success";
        state.token = action.payload.token;
        Cookies.set("token", action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed";
        state.error = action?.payload?.error?.response?.data?.message;
      })
      .addCase(userInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(userInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.status = "success";
        state.user = action.payload;
        state.loggedInUser = action.payload;
      })
      .addCase(userInfo.rejected, (state, action) => {
        state.status = "failed";
        state.loading = false;
        state.error = action.payload?.response.data.msg;
      });
  },
});

export const selectToken = (state) => state.auth.token;
export const selectStatus = (state) => state.auth.status;
export const selectUser = (state) => state.auth.user;
export const selectLoggedInUser = (state) => state.auth.loggedInUser;

export const { logout, resetError, resetStatus, resetResponseMessage } =
  authSlice.actions;

export default authSlice.reducer;
