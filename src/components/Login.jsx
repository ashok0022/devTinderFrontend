import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const handleLogin = async (e) => {
    e.preventDefault();
    console.log(email, password);

    await axios
      .post(
        `${BASE_URL}/login`,
        { email, password },
        { withCredentials: true }, // This is to send the cookies to the server
      )
      .then((response) => {
        console.log(response.data.user);
        dispatch(addUser(response.data.user));
        navigate("/");
      })

      .catch((error) => {
        console.log(error.response, "error");
        setError(error.response.statusText);
      });
  };

  useEffect(() => {}, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="card bg-base-300 w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title w-full justify-center">Login</h2>
          <form className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                className="input validator"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="validator-hint hidden">Required</p>
            </fieldset>

            <label className="fieldset">
              <span className="label">Password</span>
              <input
                type="password"
                className="input validator"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="validator-hint hidden">Required</span>
            </label>

            <p className="text-red-500 text-sm">{error}</p>
            <button
              className="btn btn-neutral mt-4"
              type="submit"
              onClick={handleLogin}
            >
              Login
            </button>
          </form>
          <p className="text-sm text-center mt-2">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="link link-primary">
              Sign Up
            </Link>
          </p>
          {/* <div className="card-actions justify-end">
              <button className="btn btn-primary">Login</button>
            </div> */}
        </div>
      </div>
    </div>
  );
};

export default Login;
