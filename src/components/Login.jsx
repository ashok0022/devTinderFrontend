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

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-base-200 via-base-300 to-base-100 px-4 py-8">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 animate-pulse rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-72 w-72 animate-pulse rounded-full bg-secondary/20 blur-3xl" />

      <div className="card w-full max-w-md border border-white/10 bg-base-200/80 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-primary/20">
        <div className="card-body gap-5">
          <div className="space-y-1 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Welcome Back
            </p>
            <h2 className="text-3xl font-bold text-base-content">Login</h2>
            <p className="text-sm text-base-content/70">
              Continue building meaningful dev connections.
            </p>
          </div>

          <form
            className="fieldset rounded-2xl border border-base-300/80 bg-base-300/70 p-5"
            onSubmit={handleLogin}
          >
            <fieldset className="fieldset gap-2">
              <label className="label text-sm font-medium">Email</label>
              <input
                type="email"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-primary focus:outline-none"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </fieldset>

            <label className="fieldset mt-3 gap-2">
              <span className="label text-sm font-medium">Password</span>
              <input
                type="password"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-primary focus:outline-none"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            <p className="mt-3 min-h-5 text-sm text-error">{error}</p>
            <button
              className="btn mt-2 w-full border-none bg-gradient-to-r from-primary to-secondary text-primary-content transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
              type="submit"
            >
              Login
            </button>
          </form>

          <p className="mt-1 text-center text-sm text-base-content/80">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-primary transition duration-200 hover:text-secondary"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
