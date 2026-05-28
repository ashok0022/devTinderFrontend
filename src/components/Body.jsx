import { useEffect } from "react";
import NavBar from "./NavBar";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useSelector } from "react-redux";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((store) => store.user);
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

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

      if (error?.response?.status === 401 && !isAuthPage) {
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    if (!user) {
      fetchUser();
      return;
    }

    if (isAuthPage) {
      navigate("/");
    }
  }, [user, isAuthPage]);

  return (
    <div>
      <NavBar />
      <Outlet /> {/* This is where the child routes will be rendered */}
    </div>
  );
};

export default Body;
