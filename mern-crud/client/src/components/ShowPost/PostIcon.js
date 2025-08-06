import { Icon } from "@iconify/react";
import React from "react";

function PostIcon({ icon, text, isLiked, Button }) {
  return (
    <div
      className={`flex items-center ${
        Button === "like" && isLiked ? "text-[blue] " : "text-[#8e8484] "
      }mb-[12px] mt-[19px] mx-[8px] cursor-pointer mt`}
    >
      <Icon icon={icon} className="mx-2 text-[20px]" />
      <p className="text-[14px]">{text}</p>
    </div>
  );
}

export default PostIcon;
