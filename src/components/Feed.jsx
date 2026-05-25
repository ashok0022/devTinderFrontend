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

  console.log(feed, "feed");
  return (
    <div>
      {feed && (
        <div className="flex flex-wrap justify-center gap-6">
          {feed.map((item) => (
            <ProfileCard key={item._id} user={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Feed;
