import axios from "axios";
import Cookies from "js-cookie";

export const API = axios.create({
  baseURL: "http://localhost:8081/",
});

API.interceptors.request.use((config) => {
  if (Cookies.get("token")) {
    Object.assign(config.headers, {
      Authorization: `Bearer ${Cookies.get("token")}`,
    });
  }
  return config;
});

export const signUp = (data) => API.post(`user/signup`, data);
export const signIn = (data) => API.post(`user/signin`, data);
export const getUserById = () => API.get(`user/getsingleuser`);
export const createPostAPI = (data) => API.post(`post/postdata`, data);
export const getAllPostAPI = () => API.get(`post/getposts`);
export const updatePostAPI = (data) => API.patch("/post/updatepost", data);
export const deletePostAPI = (postId) =>
  API.delete(`/post/deletepost/${postId}`);
export const addPostCommentAPI = (data) => API.post(`comment/addComment`, data);
export const getAllPostCommentAPI = (postId) =>
  API.get(`comment/getallpostComments/${postId}`);

export const likePostAPI = (postId) => API.patch(`/post/likePost/${postId}`);
