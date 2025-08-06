import express from "express";
import {
  signUp,
  signIn,
  getUserById,
  updateUserDetails,
  updateUserProfilePassword,
} from "../../controllers/user/user.js";
import { auth } from "../../middleware/user/auth.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/signin", signIn);
router.get("/getsingleuser", auth, getUserById);
router.patch("/updateuser", updateUserDetails);
router.patch("/updateuserprofilepassword", auth, updateUserProfilePassword);

export default router;
