import React, { useEffect, useState } from "react";
import { getAllPostCommentAPI } from "../../utils/api";
import ShowProfile from "../Profile/ShowProfile/ShowProfile";

function ShowComment({ postId }) {
  const [comments, setComments] = useState([]);

  const fetchComments = async () => {
    try {
      const res = await getAllPostCommentAPI(postId);
      setComments(res.data);
      console.log(res);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <div>
      <button className="text-gray-500 hover:text-gray-700 focus:outline-none">
        Comment
      </button>
      <div>
        {comments.map((comment) => (
          //   <li key={comment._id}>{comment.commentText}</li>
          <div className="flex flex-row">
            <ShowProfile
              key={comment._id}
              userName={comment?.commentCreator?.userName}
              userEmail={comment?.commentCreator?.email}
            />{" "}
            <p className="text-[16px] pt-2" key={comment._id}>
              {" "}
              {comment.commentText}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShowComment;
