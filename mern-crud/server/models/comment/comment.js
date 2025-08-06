import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  commentText: { type: String },
  postId: { type: String },
  commentCreator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.model("Comment", commentSchema);
