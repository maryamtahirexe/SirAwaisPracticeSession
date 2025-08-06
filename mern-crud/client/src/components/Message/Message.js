"use client";
import { Icon } from "@iconify/react";
import React, { useState } from "react";
import { addPostCommentAPI } from "../../utils/api";

function Message({ postId }) {
  const [commentText, setCommentText] = useState("");

  const handleCommentSubmit = async () => {
    if (commentText.trim() === "") {
      return;
    }
    try {
      const response = await addPostCommentAPI({
        postId: postId,
        commentText,
      });
      console.log("Comment posted:", response);
      setCommentText("");
    } catch (error) {
      console.error("Error posting comment:", error);
    }
  };
  return (
    <div className="flex items-center bg-[#f6f2f2] rounded-md focus-within:border border-gray-300 mb-[10px]">
      <input
        type="text"
        className="bg-[#f6f2f2] w-full px-5 py-3 rounded-md text-[14px] focus-within:border border-gray-300"
        placeholder="Write your message..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />
      <Icon
        onClick={handleCommentSubmit}
        icon="wpf:sent"
        className="mx-3 cursor-pointer text-[#949090]"
      />
    </div>
  );
}

export default Message;
