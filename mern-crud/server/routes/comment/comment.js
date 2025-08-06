import express from "express";
import { auth } from "../../middleware/user/auth.js";
import {
  postComment,
  getAllPostComments,
  updateUserComment,
} from "../../controllers/comment/comment.js";

const router = express.Router();

router.post("/addComment", auth, postComment);
router.get("/getallpostComments/:postId", getAllPostComments);
router.patch("/updateusercomment", updateUserComment);

export default router;
