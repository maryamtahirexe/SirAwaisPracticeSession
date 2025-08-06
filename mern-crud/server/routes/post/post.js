import express from "express";
import { auth } from "../../middleware/user/auth.js";
import {
  postData,
  getAllPosts,
  getSinglePost,
  updatePost,
  deletePost,
  likePost,
} from "../../controllers/post/post.js";

const router = express.Router();

router.post("/postdata", auth, postData);
router.get("/getposts", getAllPosts);
router.get("/getsinglepost/:postId", getSinglePost);
router.patch("/updatepost", updatePost);
router.patch("/likePost/:postId", auth, likePost);
router.delete("/deletepost/:postId", deletePost);
export default router;
