import React from "react";
import { useSelector } from "react-redux";
import { selectUser } from "../../../redux/feature/auth/slice";

function PostProfile() {
  const user = useSelector(selectUser);

  return (
    <div className="flex items-center  rounded-lg px-2 ">
      <img
        src="/profile.jpg"
        alt="profile pic"
        className="h-[45px] w-[45px] rounded-full my-2 mr-4"
      />
      <div className="cursor-pointer">
        <p className="font-medium">{user?.userName}</p>
        <p className="text-[12px]">{user?.email}</p>
      </div>
    </div>
  );
}

export default PostProfile;
