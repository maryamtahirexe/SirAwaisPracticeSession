import React, { useState, useEffect } from "react";
import { likePostAPI } from "../../utils/api";

const LikeButton = ({ postId, initialLikes }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [numberOfLikes, setNumberOfLikes] = useState(initialLikes.length);

  useEffect(() => {
    // Update the state when initialLikes prop changes
    setLikes(initialLikes);
    setNumberOfLikes(initialLikes.length);
  }, [initialLikes]);

  const handleLike = () => {
    if (!isLiked) {
      likePostAPI(postId)
        .then((response) => {
          const updatedLikes = response.data.likes;
          const updatedNumberOfLikes = updatedLikes.length;

          // Update state based on the current state
          setIsLiked(true);
          setLikes(updatedLikes);
          setNumberOfLikes(updatedNumberOfLikes);
        })
        .catch((error) => {
          console.error("Error liking post", error);
        });
    }
  };

  return (
    <div>
      <span onClick={handleLike}>{isLiked ? "Liked" : "Like"}</span>
      <span>{`${numberOfLikes} Likes`}</span>
    </div>
  );
};

export default LikeButton;
