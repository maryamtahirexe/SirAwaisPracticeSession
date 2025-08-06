"use client";

import React, { useEffect, useState } from "react";
import ShowProfile from "../Profile/ShowProfile/ShowProfile";
import PostIcon from "./PostIcon";
import Message from "../Message/Message";
import { useSelector } from "react-redux";
import { selectLoggedInUser } from "../../redux/feature/auth/slice";
import { updatePostAPI, deletePostAPI, likePostAPI } from "../../utils/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ShowComment from "./ShowComment";

function ShowPost({ val }) {
  const loggedInUser = useSelector(selectLoggedInUser);
  const isPostOwner = val?.postAuthor?._id === loggedInUser?._id;
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(
    val?.postDescription
  );
  const [postDescription, setPostDescription] = useState("");
  const [postImg, setPostImg] = useState("");
  const [showComments, setShowComments] = useState(false);

  const initialLikes = val?.likes;
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [numberOfLikes, setNumberOfLikes] = useState(initialLikes?.length);

  const myPostID = val?._id;

  const handleLike = () => {
    if (!isLiked) {
      likePostAPI(myPostID)
        .then((response) => {
          const updatedLikes = response.data?.likes;
          const updatedNumberOfLikes = updatedLikes?.length;
          setLikes(updatedLikes?.length);
          setIsLiked(true);
          setNumberOfLikes(updatedNumberOfLikes);
        })
        .catch((error) => {
          console.error("Error liking post", error);
        });
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const editItem = () => {
    console.log("Edit clicked");
    toggleMenu();
    setIsEditing(true); // Enable edit mode
  };

  const deleteItem = async () => {
    try {
      const res = await deletePostAPI(myPostID);
      console.log(res);
      console.log("Delete clicked");
      closeMenu();
      toast.success("Post deleted successfully"); // Show a success toast
    } catch (error) {
      console.error("Error deleting post:", error);
      toast.error("Error deleting post"); // Show an error toast
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const saveDescription = async () => {
    try {
      const postData = {
        postId: myPostID,
        postDescription,
      };
      const response = await updatePostAPI(postData);
      toast.success("Post updated successfully"); // Show a success toast

      console.log(response, "okjee");
    } catch (error) {
      console.log(error);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    // Cancel edit and revert to the original description
    setIsEditing(false);
    setEditedDescription(val?.postDescription);
  };

  useEffect(() => {
    setLikes(initialLikes);
    setNumberOfLikes(initialLikes?.length);
  }, [initialLikes]);

  return (
    <div className="bg-white mx-auto my-[2rem] sm:w-[70%] lg:w-[60%] px-[17px] py-[14px] rounded-xl">
      <div className="flex">
        <ShowProfile
          userName={val?.postAuthor?.userName}
          userEmail={val?.postAuthor?.email}
        />
      </div>

      {val?.postImg && (
        <div className="py-2 px-2">
          <img
            src={val?.postImg}
            alt="Image Description"
            className="w-[80%] h-[250px] m-auto"
          />
        </div>
      )}
      <hr className="border-none h-[1px] bg-[#f8f3f3] mx-auto mt-[1rem] w-[98%]" />
      <div className="flex items-center justify-between">
        <span onClick={() => setShowComments(!showComments)}>
          <PostIcon icon="ant-design:comment-outlined" text="Comment" />
        </span>
      </div>
      <div className="mt-2"></div>
      {showComments && (
        <div>
          <ShowComment postId={myPostID} />
        </div>
      )}
    </div>
  );
}

export default ShowPost;
