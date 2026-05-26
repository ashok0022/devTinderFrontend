import { useEffect } from "react";
import NavBar from "./NavBar";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useSelector } from "react-redux";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((store) => store.user);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/profile/view`, {
        withCredentials: true,
      });
      const currentUser =
        response.data?.data ?? response.data?.user ?? response.data;
      dispatch(addUser(currentUser));
    } catch (error) {
      console.log(error?.response ?? error);

      if (error?.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    if (!user) {
      fetchUser();
    }
  }, [user]);

  return (
    <div>
      <NavBar />
      <Outlet /> {/* This is where the child routes will be rendered */}
    </div>
  );
};

export default Body;
