"use client";
import React from "react";
import { Icon } from "@iconify/react";
import sidebarElements from "../../routes/SidebarElements";
import { logout } from "../../redux/feature/auth/slice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/feature/auth/slice";
import { Link } from "react-router-dom";

function Sidebar({ show }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  return (
    <div
      className={`animation sidebar h-screen flex flex-col flex-auto flex-shrink-0 antialiased bg-gray-50 text-gray-800 ${
        show ? "showSidebar" : ""
      }`}
    >
      <div class=" flex flex-col top-0 left-0 w-64 bg-white h-full border-r">
        {/* <div class="flex items-center justify-center h-14 border-b">
          <div>Logo</div>
        </div> */}
        <div className="flex items-center bg-[#746d6d17] my-2 mx-4 rounded-lg px-2 ">
          <img
            src="/profile.jpg"
            alt="profile pic"
            className="h-[45px] w-[45px] rounded-full my-2 mr-4"
          />
          <div className="cursor-pointer overflow-hidden">
            <p className="font-medium">{user?.userName}</p>
            <p className="text-[12px]">{user?.email}</p>
          </div>
        </div>
        <div class="overflow-y-auto overflow-x-hidden flex-grow">
          <ul class="flex flex-col py-4 space-y-1">
            <li class="px-5">
              <div class="flex flex-row items-center h-8">
                <div class="text-sm font-light tracking-wide text-gray-500">
                  Menu
                </div>
              </div>
            </li>
            {sidebarElements.map((val) => (
              <li>
                <Link
                  href={val.href}
                  class="relative flex flex-row items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-indigo-500 pr-6"
                >
                  <span class="inline-flex justify-center items-center ml-4">
                    <Icon icon={val.icon} />
                  </span>
                  <span class="ml-2 text-sm tracking-wide truncate">
                    {val.name}
                  </span>
                </Link>
              </li>
            ))}

            <li class="px-5">
              <div class="flex flex-row items-center h-8">
                <div class="text-sm font-light tracking-wide text-gray-500">
                  Settings
                </div>
              </div>
            </li>
            <li>
              <a
                href="#"
                class="relative flex flex-row items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-indigo-500 pr-6"
              >
                <span class="inline-flex justify-center items-center ml-4">
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    ></path>
                  </svg>
                </span>
                <span class="ml-2 text-sm tracking-wide truncate">Profile</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                class="relative flex flex-row items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-indigo-500 pr-6"
              >
                <span class="inline-flex justify-center items-center ml-4">
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                  </svg>
                </span>
                <span class="ml-2 text-sm tracking-wide truncate">
                  Settings
                </span>
              </a>
            </li>
            <li onClick={() => dispatch(logout())}>
              <p
                onClick={() => dispatch(logout())}
                // onClick={() => console.log("logout")}
                class="relative flex flex-row items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-indigo-500 pr-6"
              >
                <span class="inline-flex justify-center items-center ml-4 cursor-pointer">
                  <Icon icon="tabler:logout" />
                </span>
                <span class="ml-2 text-sm tracking-wide truncate cursor-pointer">
                  Logout
                </span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
