import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Signup = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("male");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post(
        `${BASE_URL}/signup`,
        {
          firstName,
          lastName,
          email,
          age: Number(age),
          password,
          gender,
        },
        { withCredentials: true },
      );

      navigate("/login");
    } catch (signupError) {
      setError(
        signupError?.response?.data?.message ||
          signupError?.response?.statusText ||
          "Signup failed. Please try again.",
      );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-base-200 via-base-300 to-base-100 px-4 py-8">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 animate-pulse rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-72 w-72 animate-pulse rounded-full bg-secondary/20 blur-3xl" />

      <div className="card w-full max-w-md border border-white/10 bg-base-200/80 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-secondary/20">
        <div className="card-body gap-5">
          <div className="space-y-1 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Join devTinder
            </p>
            <h2 className="text-3xl font-bold text-base-content">Create Account</h2>
            <p className="text-sm text-base-content/70">
              Build your profile and connect with developers.
            </p>
          </div>

          <form
            className="fieldset rounded-2xl border border-base-300/80 bg-base-300/70 p-5"
            onSubmit={handleSignup}
          >
            <fieldset className="fieldset gap-2">
              <label className="label text-sm font-medium">First Name</label>
              <input
                type="text"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-secondary focus:outline-none"
                placeholder="First name"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset mt-3 gap-2">
              <label className="label text-sm font-medium">Last Name</label>
              <input
                type="text"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-secondary focus:outline-none"
                placeholder="Last name"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset mt-3 gap-2">
              <label className="label text-sm font-medium">Email</label>
              <input
                type="email"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-secondary focus:outline-none"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset mt-3 gap-2">
              <label className="label text-sm font-medium">Age</label>
              <input
                type="number"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-secondary focus:outline-none"
                placeholder="Age"
                required
                min="1"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset mt-3 gap-2">
              <label className="label text-sm font-medium">Gender</label>
              <select
                className="select select-bordered w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-secondary focus:outline-none"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </fieldset>

            <fieldset className="fieldset mt-3 gap-2">
              <label className="label text-sm font-medium">Password</label>
              <input
                type="password"
                className="input validator w-full border-base-100/70 bg-base-100/80 transition duration-200 focus:scale-[1.01] focus:border-secondary focus:outline-none"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>

            <p className="mt-3 min-h-5 text-sm text-error">{error}</p>
            <button
              className="btn mt-2 w-full border-none bg-gradient-to-r from-secondary to-primary text-primary-content transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
              type="submit"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-1 text-center text-sm text-base-content/80">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-secondary transition duration-200 hover:text-primary"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
