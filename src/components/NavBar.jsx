import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Guest";
  const avatarUrl =
    user?.photoUrl ||
    "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = async () => {
    await axios.post(`${BASE_URL}/logout`, {}, { withCredentials: true });
    setIsMenuOpen(false);
    dispatch(removeUser());
    navigate("/login");
  };

  return (
    <div className="relative z-[500] overflow-visible border-b border-base-300/70 bg-base-100/95 shadow-sm backdrop-blur">
      <div className="navbar relative z-[510] mx-auto min-h-18 max-w-6xl overflow-visible px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center">
          <Link to="/" className="btn btn-ghost px-0 text-xl font-semibold">
            DevTinder
          </Link>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {user && (
            <label className="input input-bordered hidden h-10 w-44 items-center gap-2 rounded-full border-base-300 bg-base-200/70 pr-3 md:flex lg:w-60">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4 opacity-60"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
              <input type="text" className="grow" placeholder="Search" />
            </label>
          )}

          {user ? (
            <>
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen((prevState) => !prevState)}
                  aria-haspopup="menu"
                  aria-expanded={isMenuOpen}
                  className={`btn btn-ghost h-12 min-h-0 gap-3 rounded-full border bg-base-100 px-2 hover:bg-base-200 ${
                    isMenuOpen
                      ? "border-primary/40 shadow-md"
                      : "border-base-300/80"
                  }`}
                >
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium text-base-content capitalize">
                      {fullName}
                    </p>
                    <p className="text-xs text-base-content/60">Profile menu</p>
                  </div>
                  <div className="avatar">
                    <div className="h-10 w-10 rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-base-100">
                      <img alt={fullName} src={avatarUrl} />
                    </div>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`hidden h-4 w-4 opacity-70 transition-transform md:block ${
                      isMenuOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 top-[calc(100%+0.55rem)] z-[520] w-52 overflow-hidden rounded-xl border border-base-300/80 bg-base-100/98 p-1.5 shadow-2xl backdrop-blur-xl">
                    <Link
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-base-content transition-all hover:bg-primary/10 hover:text-primary"
                    >
                      <span>Profile</span>
                      <span className="opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                    </Link>

                    <Link
                      to="/connections"
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-base-content transition-all hover:bg-primary/10 hover:text-primary"
                    >
                      <span>Connections</span>
                      <span className="opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                    </Link>

                    <Link
                      to="/requests"
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-base-content transition-all hover:bg-primary/10 hover:text-primary"
                    >
                      <span>Requests</span>
                      <span className="opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                    </Link>

                    <div className="my-1 border-t border-base-300/60" />
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-error transition-all hover:bg-error/10"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm sm:btn-md">
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
