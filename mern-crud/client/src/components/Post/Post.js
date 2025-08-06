"use client";
import { useState } from "react";
import { Icon } from "@iconify/react";
import PostProfile from "../Profile/PostProfile/PostProfile";
import PostIcon from "../ShowPost/PostIcon";
import { createPostAPI } from "../../utils/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Post({ onAddPost }) {
  const [postDescription, setPostDescription] = useState("");
  const [postImg, setPostImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [imageSelected, setImageSelected] = useState(false); // Track if an image is selected

  const handleTextAreaClick = () => {
    setIsClicked(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!postDescription.trim()) {
      toast.error("Please enter a post description");
      return;
    }

    setLoading(true);
    try {
      const postData = {
        postDescription,
        postImg,
      };
      const res = await createPostAPI(postData);
      if (res.status === 200) {
        setPostDescription("");
        setPostImg("");
        setLoading(false);
        setIsClicked(false);
        setImageSelected(false);
        onAddPost({
          id: res.data._id,
          ...postData,
        });

        toast.success("Post created successfully");
      } else {
        console.error("Error creating post:", res.data.message);
        toast.error("Error creating post");
      }
    } catch (error) {
      console.error("Error creating post:", error);
      toast.error("Error creating post");
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPostImg(reader.result);
        setImageSelected(true); // Set imageSelected to true when an image is uploaded
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white mx-auto mt-[2rem] mb-[1rem] sm:w-[70%] lg:w-[60%]  h-[239px] px-[17px] py-[14px]  rounded-xl">
      <div className="flex justify-between ">
        <PostProfile />
        <div className="mr-2" onClick={handleSubmit}>
          <p
            className={`px-2 text-[13px] ${
              isClicked
                ? "text-blue-500 border-blue-500 font-bold "
                : "text-[#a39898]"
            } border border-[#a39898] cursor-pointer rounded-sm`}
          >
            {loading ? "Posting" : "Publish"}
          </p>
        </div>
      </div>
      <textarea
        required
        cols={5}
        rows={2}
        className="w-[96%] bg-[#f8f3f3] py-[9px] px-[12px] rounded-lg mt-[10px] mx-3 text-[14px]"
        placeholder="What's on your mind?"
        value={postDescription}
        onChange={(e) => setPostDescription(e.target.value)}
        onClick={handleTextAreaClick}
        readOnly={!isClicked}
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
        id="image-upload"
      />
      <label htmlFor="image-upload" className="cursor-pointer">
        <div className="flex items-center justify-between">
          <div className="flex">
            <PostIcon text="Image/Video" icon="akar-icons:image" />
          </div>
          <div>
            {imageSelected ? (
              <p className="text-blue-500 text-[14px] cursor-pointer">
                Add selected Image
              </p>
            ) : (
              <Icon
                icon="ph:dots-three-bold"
                className="text-[#bdb0b0] text-[29px] cursor-pointer"
              />
            )}
          </div>
        </div>
      </label>
    </div>
  );
}

export default Post;
