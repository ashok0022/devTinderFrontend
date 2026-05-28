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
    <div className="flex min-h-screen justify-center items-center">
      <div className="card bg-base-300 w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title w-full justify-center">Sign Up</h2>
          <form
            className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
            onSubmit={handleSignup}
          >
            <fieldset className="fieldset">
              <label className="label">First Name</label>
              <input
                type="text"
                className="input validator"
                placeholder="First name"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset">
              <label className="label">Last Name</label>
              <input
                type="text"
                className="input validator"
                placeholder="Last name"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </fieldset>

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
            </fieldset>

            <fieldset className="fieldset">
              <label className="label">Age</label>
              <input
                type="number"
                className="input validator"
                placeholder="Age"
                required
                min="1"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset">
              <label className="label">Gender</label>
              <select
                className="select select-bordered"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </fieldset>

            <fieldset className="fieldset">
              <label className="label">Password</label>
              <input
                type="password"
                className="input validator"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>

            <p className="text-red-500 text-sm">{error}</p>
            <button className="btn btn-neutral mt-4" type="submit">
              Sign Up
            </button>
          </form>

          <p className="text-sm text-center mt-2">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
