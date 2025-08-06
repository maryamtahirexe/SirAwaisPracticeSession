// import { createPostAPI, getAllPostAPI } from "@/utils/api";
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// export const createPost = createAsyncThunk("post/createPost", async (form) => {
//   try {
//     const { data } = await createPostAPI(form);
//     // console.log("data slice post", data);
//     return data;
//   } catch (error) {
//     return rejectWithValue(error);
//   }
// });

// export const fetchAllPosts = createAsyncThunk(
//   "post/fetchPostDetails",
//   async () => {
//     try {
//       const { data } = await getAllPostAPI();
//       console.log("data slice post", data);
//       return data;
//     } catch (error) {
//       return rejectWithValue(error);
//     }
//   }
// );

// const initialState = {
//   value: null,
//   status: "idle",
//   error: null,
// };

// export const postSlice = createSlice({
//   name: "post",
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(createPost.pending, (state) => {
//         state.status = "loading";
//       })
//       .addCase(createPost.fulfilled, (state, action) => {
//         state.status = "idle";
//         state.value = action.payload;
//       })
//       .addCase(createPost.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.payload?.response?.data.msg;
//       })
//       .addCase(fetchAllPosts.pending, (state) => {
//         state.status = "loading";
//       })
//       .addCase(fetchAllPosts.fulfilled, (state, action) => {
//         state.status = "success";
//         state.value = action.payload;
//       })
//       .addCase(fetchAllPosts.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.payload.response.data.msg;
//       });
//   },
// });

// export default postSlice.reducer;
