"use client";

import { useEffect, useState } from "react";
import Post from "../../components/Post/Post";
import ShowPost from "../../components/ShowPost/ShowPost";
import { getAllPostAPI } from "../../utils/api";

function Dashboard() {
  const [getPosts, setGetPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const addNewPost = (newPost) => {
    setGetPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const fetchPosts = async () => {
    try {
      const res = await getAllPostAPI();
      setGetPosts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [addNewPost]);

  return (
    <div className="flex flex-col items-center justify-center">
      <Post onAddPost={addNewPost} />
      {loading ? (
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"></div>
      ) : getPosts.length > 0 ? (
        getPosts.map((val) => <ShowPost val={val} key={val.id} />)
      ) : (
        <p>No posts available</p>
      )}
    </div>
  );
}

export default Dashboard;
