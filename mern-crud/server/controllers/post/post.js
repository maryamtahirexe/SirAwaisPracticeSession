import Post from "../../models/post/post.js";

export const postData = async (req, res) => {
  const { postImg, postDescription } = req.body;
  try {
    const post = await Post.create({
      postAuthor: req.userId,
      postImg: postImg,
      postDescription: postDescription,
    });
    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const result = await Post.find()
      .populate("postAuthor")
      .sort({ createdAt: -1 });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const getSinglePost = async (req, res) => {
  try {
    const postId = req.userId;
    const post = await Post.findById(postId).populate("postAuthor");
    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const updatePost = async (req, res) => {
  const { postId, postImg, postDescription } = req.body;
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      {
        postImg,
        postDescription,
      },
      { new: true }
    );
    return res.status(200).json(updatedPost);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const deletePost = async (req, res) => {
  const { postId } = req.params;
  try {
    await Post.findByIdAndDelete(postId);
    return res.status(200).json({ message: "Post Deleted Successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const likePost = async (req, res) => {
  const { postId } = req.params;
  const userId = req.userId;
  try {
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    if (post.likes.includes(userId)) {
      return res.status(400).json({ message: "User already liked this post" });
    }
    post.likes.push(userId);
    await post.save();
    return res.status(200).json({ message: "Post Liked Successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
