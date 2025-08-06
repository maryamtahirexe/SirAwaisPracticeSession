import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./feature/auth/slice";
import postReducer from "./feature/post/slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // post: postReducer,
  },
});
