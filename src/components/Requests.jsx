import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  addRequestsReceived,
  removeRequestFromReceived,
} from "../utils/requestsSlice";
import { BASE_URL } from "../utils/constants";

const getRequestSender = (request) => {
  if (request?.firstName) {
    return request;
  }

  return request?.fromUserId ?? request?.fromUser ?? request;
};

const Requests = () => {
  const dispatch = useDispatch();
  const requestsReceived = useSelector((store) => store.requests);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const [reviewingRequestId, setReviewingRequestId] = useState(null);
  const toastTimeoutRef = useRef(null);
  const isLoading = !requestsReceived && !error;

  const showToast = (message, type = "success") => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    setToast({ message, type });
    toastTimeoutRef.current = setTimeout(() => {
      setToast(null);
      toastTimeoutRef.current = null;
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleReviewRequest = async (status, requestId) => {
    try {
      setReviewingRequestId(requestId);

      await axios.post(
        `${BASE_URL}/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true }
      );

      dispatch(removeRequestFromReceived(requestId));
      showToast(
        status === "accepted"
          ? "Connection request accepted."
          : "Connection request rejected."
      );
    } catch (reviewError) {
      console.log(reviewError);
      showToast(
        reviewError?.response?.data?.message ||
          reviewError?.response?.data ||
          "Unable to update request.",
        "error"
      );
    } finally {
      setReviewingRequestId(null);
    }
  };

  useEffect(() => {
    const fetchRequestsReceived = async () => {
      try {
        setError("");

        const response = await axios.get(
          `${BASE_URL}/user/requests/received`,
          {
            withCredentials: true,
          }
        );

        const requestData =
          response.data?.data ??
          response.data?.requests ??
          response.data ??
          [];

        dispatch(
          addRequestsReceived(Array.isArray(requestData) ? requestData : [])
        );
      } catch (fetchError) {
        console.log(fetchError);
        setError(
          fetchError?.response?.data?.message ||
            fetchError?.response?.data ||
            "Unable to load requests."
        );
      }
    };

    if (requestsReceived) {
      return;
    }

    fetchRequestsReceived();
  }, [requestsReceived, dispatch]);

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

  if (!requestsReceived?.length) {
    return (
      <div className="min-h-[calc(100vh-4.5rem)] bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="card rounded-3xl border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body items-center py-12 text-center">
              <h1 className="text-3xl font-semibold">Requests</h1>
              <p className="max-w-md text-base-content/70">
                You do not have any pending connection requests.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
      {toast && (
        <div className="toast toast-top toast-end z-50">
          <div
            className={`alert ${
              toast.type === "error" ? "alert-error" : "alert-success"
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold">Requests</h1>
          <p className="mt-2 text-sm text-base-content/70">
            Connection requests sent to you by other developers.
          </p>
        </div>

        <div className="grid gap-4">
          {requestsReceived.map((request) => {
            const requestId = request?._id;
            const sender = getRequestSender(request);
            const fullName = [sender?.firstName, sender?.lastName]
              .filter(Boolean)
              .join(" ");
            const userMeta = [sender?.age, sender?.gender]
              .filter(Boolean)
              .join(" / ");
            const avatarUrl =
              sender?.photoUrl ||
              "https://docs.material-tailwind.com/img/team-3.jpg";
            const isReviewing = reviewingRequestId === requestId;

            return (
              <div
                key={requestId ?? sender?._id ?? fullName}
                className="card rounded-3xl border border-base-300 bg-base-100 shadow-lg"
              >
                <div className="card-body flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="avatar">
                    <div className="h-24 w-24 rounded-2xl">
                      <img src={avatarUrl} alt={fullName || "Request"} />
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
                      {sender?.about || "No bio added yet."}
                    </p>
                  </div>

                  <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-36">
                    <button
                      type="button"
                      disabled={!requestId || isReviewing}
                      onClick={() => handleReviewRequest("accepted", requestId)}
                      className="btn btn-primary btn-sm"
                    >
                      {isReviewing ? (
                        <span className="loading loading-spinner loading-xs" />
                      ) : (
                        "Accept"
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={!requestId || isReviewing}
                      onClick={() => handleReviewRequest("rejected", requestId)}
                      className="btn btn-outline btn-sm"
                    >
                      Reject
                    </button>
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

export default Requests;
