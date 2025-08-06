import React from "react";

function ShowProfile({ userName, userEmail }) {
  return (
    <div className="flex items-center  rounded-lg px-2 ">
      <img
        src="/profile.jpg"
        alt="profile pic"
        className="h-[45px] w-[45px] rounded-full my-2 mr-4"
      />
      <div className="cursor-pointer">
        <p className="font-medium">{userName}</p>
        <p className="text-[12px]">{userEmail}</p>
      </div>
    </div>
  );
}

export default ShowProfile;
