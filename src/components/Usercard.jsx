import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { removeUserFromFeed } from "../utils/feedSlice";

export function ProfileCard({ user, hideActions = false }) {
  const dispatch = useDispatch();
  const [loadingStatus, setLoadingStatus] = useState(null);
  const [slideDirection, setSlideDirection] = useState(null);
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const userMeta = [user?.age, user?.gender].filter(Boolean).join(" / ");
  const avatarUrl =
    user?.photoUrl || "https://docs.material-tailwind.com/img/team-3.jpg";
  const isAnimating = Boolean(slideDirection);
  const isBusy = loadingStatus !== null || isAnimating;

  const handleSendRequest = async (status, toUserId) => {
    try {
      setLoadingStatus(status);
      setSlideDirection(status === "interested" ? "right" : "left");
      await axios.post(`${BASE_URL}/request/send/${status}/${toUserId}`, null, {
        withCredentials: true,
      });

      setTimeout(() => {
        dispatch(removeUserFromFeed(toUserId));
      }, 280);
    } catch (error) {
      console.log(error);
      setSlideDirection(null);
    } finally {
      setLoadingStatus(null);
    }
  };

  return (
    <div
      className={`card mx-auto w-full max-w-sm rounded-[2rem] border border-base-300/80 bg-base-100 shadow-2xl transition-all duration-300 lg:max-w-md ${
        slideDirection === "left"
          ? "-translate-x-16 -rotate-6 opacity-0"
          : slideDirection === "right"
            ? "translate-x-16 rotate-6 opacity-0"
            : "translate-x-0 opacity-100"
      }`}
    >
      <figure className="relative px-4 pt-4 sm:px-5 sm:pt-5">
        <img
          src={avatarUrl}
          alt="profile"
          className="h-[44vh] max-h-[24rem] min-h-[15rem] w-full rounded-3xl object-cover"
        />
        <div className="pointer-events-none absolute inset-x-5 bottom-0 h-28 rounded-b-3xl bg-gradient-to-t from-black/55 to-transparent" />
        {isAnimating && (
          <div
            className={`absolute left-8 top-8 rounded-xl border-2 px-4 py-2 text-sm font-extrabold uppercase tracking-widest ${
              slideDirection === "right"
                ? "border-success text-success"
                : "border-error text-error"
            }`}
          >
            {slideDirection === "right" ? "Liked" : "Skipped"}
          </div>
        )}
      </figure>
      <div className="card-body items-center px-5 pb-5 pt-4 text-center sm:px-6 sm:pb-6">
        <h2 className="card-title text-2xl font-semibold capitalize sm:text-3xl">
          {fullName || "Your profile"}
        </h2>
        {userMeta && (
          <p className="rounded-full bg-base-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-base-content/70">
            {userMeta}
          </p>
        )}
        <p className="min-h-10 max-h-12 overflow-hidden text-sm leading-6 text-base-content/75">
          {user?.about || "Add a short bio to introduce yourself."}
        </p>
        {!hideActions && (
          <div className="card-actions mt-3 grid w-full grid-cols-2 gap-3">
            <button
              className="btn btn-outline btn-error btn-sm w-full rounded-xl"
              type="button"
              disabled={isBusy}
              onClick={() => handleSendRequest("ignored", user?._id)}
            >
              {loadingStatus === "ignored" ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                "Skip"
              )}
            </button>
            <button
              className="btn btn-primary btn-sm w-full rounded-xl"
              type="button"
              disabled={isBusy}
              onClick={() => handleSendRequest("interested", user?._id)}
            >
              {loadingStatus === "interested" ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                "Like"
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
