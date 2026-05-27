import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionsSlice";
import { BASE_URL } from "../utils/constants";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);
  const [error, setError] = useState("");
  const isLoading = !connections && !error;

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        setError("");

        const response = await axios.get(`${BASE_URL}/user/connections`, {
          withCredentials: true,
        });

        const connectionData =
          response.data?.data ?? response.data?.connections ?? response.data ?? [];

        dispatch(addConnections(Array.isArray(connectionData) ? connectionData : []));
      } catch (fetchError) {
        console.log(fetchError);
        setError(
          fetchError?.response?.data?.message ||
            fetchError?.response?.data ||
            "Unable to load connections."
        );
      }
    };

    if (connections) {
      return;
    }

    fetchConnections();
  }, [connections, dispatch]);

  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4.5rem)] items-center justify-center bg-base-200 px-4">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-4.5rem)] bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="alert alert-error shadow-lg">
            <span>{error}</span>
          </div>
        </div>
      </div>
    );
  }

  if (!connections?.length) {
    return (
      <div className="min-h-[calc(100vh-4.5rem)] bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="card rounded-3xl border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body items-center py-12 text-center">
              <h1 className="text-3xl font-semibold">Connections</h1>
              <p className="max-w-md text-base-content/70">
                You do not have any connections yet.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold">Connections</h1>
          <p className="mt-2 text-sm text-base-content/70">
            People you are connected with on DevTinder.
          </p>
        </div>

        <div className="grid gap-4">
          {connections.map((connection) => {
            const fullName = [connection?.firstName, connection?.lastName]
              .filter(Boolean)
              .join(" ");
            const userMeta = [connection?.age, connection?.gender]
              .filter(Boolean)
              .join(" / ");
            const avatarUrl =
              connection?.photoUrl ||
              "https://docs.material-tailwind.com/img/team-3.jpg";

            return (
              <div
                key={connection?._id ?? fullName}
                className="card rounded-3xl border border-base-300 bg-base-100 shadow-lg"
              >
                <div className="card-body flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="avatar">
                    <div className="h-24 w-24 rounded-2xl">
                      <img src={avatarUrl} alt={fullName || "Connection"} />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h2 className="text-xl font-semibold capitalize">
                      {fullName || "Unnamed user"}
                    </h2>
                    {userMeta && (
                      <p className="mt-1 text-sm text-base-content/70">
                        {userMeta}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-6 text-base-content/75">
                      {connection?.about || "No bio added yet."}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Connections;
