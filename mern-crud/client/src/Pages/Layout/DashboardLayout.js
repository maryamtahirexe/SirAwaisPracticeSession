import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userInfo } from "../../redux/feature/auth/slice";
import { selectToken } from "../../redux/feature/auth/slice"; 
import { Outlet, useHistory, useNavigate } from "react-router-dom"; 
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

export default function DashboardLayout() {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const auth = useSelector(selectToken);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth) {
      navigate("/");
    }
  }, [auth]);

  useEffect(() => {
    dispatch(userInfo());
  }, []);

  return (
    <div className="">
      <Navbar setShow={setShow} show={show} />
      <div className="flex overflow-hidden">
        <Sidebar show={show} />
        <div className="w-[84%] overflow-y-scroll h-screen bg-[#f8f4f4] abc">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
