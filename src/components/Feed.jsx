import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import { useDispatch, useSelector } from "react-redux";
import { ProfileCard } from "./Usercard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/feed`, {
          withCredentials: true,
        });
        console.log(response.data, "response");
        dispatch(addFeed(response.data));
      } catch (error) {
        console.log(error);
      }
    };

    if (!feed) {
      fetchFeed();
    }
  }, [dispatch, feed]);

  const totalProfiles = feed?.length ?? 0;
  const activeProfile = totalProfiles ? feed[0] : null;

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-gradient-to-b from-base-300 via-base-200 to-base-300 px-4 py-4 sm:px-6 sm:py-5 lg:overflow-hidden lg:px-8 lg:py-6">
      <div className="mx-auto grid h-full w-full max-w-6xl items-center gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="w-full rounded-3xl border border-base-300/70 bg-base-100/90 p-5 shadow-xl backdrop-blur lg:sticky lg:top-0">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-base-content/60">
            Discover people
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Your Next Match</h1>
          <p className="mt-2 text-sm text-base-content/70">
            Swipe right if you are interested, left if not.
          </p>
          <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <span className="font-medium text-base-content/80">
              {totalProfiles} profile{totalProfiles === 1 ? "" : "s"} remaining
            </span>
            {activeProfile && (
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                Showing one at a time
              </span>
            )}
          </div>
        </div>

        {activeProfile ? (
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
            <div className="pointer-events-none absolute inset-0 -z-10 translate-y-3 scale-95 rounded-[2rem] bg-base-100/70 shadow-2xl" />
            <div className="pointer-events-none absolute inset-0 -z-20 translate-y-5 scale-90 rounded-[2rem] bg-base-100/35 shadow-xl" />
            <ProfileCard key={activeProfile._id} user={activeProfile} />
          </div>
        ) : (
          <div className="card mx-auto w-full max-w-md rounded-[2rem] border border-base-300 bg-base-100 shadow-2xl">
            <div className="card-body items-center py-12 text-center">
              <h2 className="text-2xl font-semibold">No more profiles</h2>
              <p className="max-w-xs text-sm text-base-content/70">
                You are all caught up. Come back soon to find new people.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
