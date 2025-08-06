import Post from "../../models/post/post.js";
import Comment from "../../models/comment/comment.js";

export const postComment = async (req, res) => {
  const { postId, commentText } = req.body;
  try {
    const checkPost = await Post.findById(postId);
    if (!checkPost) {
      return res.status(404).json({ message: "Post not find" });
    }
    const response = await Comment.create({
      postId,
      commentText,
      commentCreator: req.userId,
    });
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const getAllPostComments = async (req, res) => {
  const { postId } = req.params;
  try {
    console.log(postId);
    const allComment = await Comment.find({ postId }).populate(
      "commentCreator"
    );
    console.log(allComment);
    return res.status(200).json(allComment);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const updateUserComment = () => {};
