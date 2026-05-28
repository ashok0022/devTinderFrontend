import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { ProfileCard } from "./Usercard";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

const Profile = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const [draftProfile, setDraftProfile] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const formData = draftProfile ?? user ?? {};

  const handleChange = (event) => {
    const { name, value } = event.target;

    setDraftProfile((prevDraftProfile) => ({
      ...(prevDraftProfile ?? user ?? {}),
      [name]: value,
    }));
  };

  const previewUser = (draftProfile ?? user)
    ? {
        ...user,
        ...formData,
        age:
          formData.age === "" || formData.age === undefined
            ? ""
            : Number(formData.age),
      }
    : null;

  useEffect(() => {
    if (!successMessage) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      setError("");
      setSuccessMessage("");

      const payload = {
        firstName: formData.firstName ?? "",
        lastName: formData.lastName ?? "",
        photoUrl: formData.photoUrl ?? "",
        age:
          formData.age === "" || formData.age === undefined
            ? ""
            : Number(formData.age),
        gender: formData.gender ?? "",
        about: formData.about ?? "",
      };

      const response = await axios.patch(`${BASE_URL}/profile/edit`, payload, {
        withCredentials: true,
      });

      const updatedUser = response.data?.data ?? response.data?.user ?? response.data;
      dispatch(addUser(updatedUser));
      setDraftProfile(null);
      setSuccessMessage("Profile saved successfully.");
    } catch (saveError) {
      console.log(saveError);
      setError(saveError?.response?.data || "Unable to save profile.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-base-200 px-4 py-8 sm:px-6 lg:px-8">
      {successMessage && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-success">
            <span>{successMessage}</span>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,360px)] lg:items-start">
        <div className="card w-full rounded-3xl border border-base-300 bg-base-100 shadow-2xl">
          <div className="card-body">
            <h1 className="card-title text-3xl font-semibold">Edit Profile</h1>
            <p className="max-w-2xl text-sm text-base-content/70">
              Update your details below and see the preview on the right.
            </p>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">First Name</span>
                </div>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName ?? ""}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className="input input-bordered w-full"
                />
              </label>

              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Last Name</span>
                </div>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName ?? ""}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className="input input-bordered w-full"
                />
              </label>

              <label className="form-control w-full md:col-span-2">
                <div className="label">
                  <span className="label-text">Age</span>
                </div>
                <input
                  type="number"
                  name="age"
                  value={formData.age ?? ""}
                  onChange={handleChange}
                  placeholder="Enter age"
                  className="input input-bordered w-full"
                />
              </label>

              <label className="form-control w-full md:col-span-2">
                <div className="label">
                  <span className="label-text">Photo URL</span>
                </div>
                <input
                  type="url"
                  name="photoUrl"
                  value={formData.photoUrl ?? ""}
                  onChange={handleChange}
                  placeholder="Enter profile photo URL"
                  className="input input-bordered w-full"
                />
              </label>

              <label className="form-control w-full md:col-span-2">
                <div className="label">
                  <span className="label-text">Gender</span>
                </div>
                <select
                  name="gender"
                  value={formData.gender ?? ""}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <label className="form-control w-full md:col-span-2">
                <div className="label">
                  <span className="label-text">About</span>
                </div>
                <textarea
                  name="about"
                  value={formData.about ?? ""}
                  onChange={handleChange}
                  placeholder="Write something about yourself"
                  className="textarea textarea-bordered h-32 w-full"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleSaveProfile}
                className="btn btn-primary min-w-36"
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Profile"}
              </button>

              {error && (
                <p className="text-sm text-red-500 sm:max-w-xs sm:text-right">
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="w-full lg:sticky lg:top-24">
          {previewUser && <ProfileCard user={previewUser} hideActions />}
        </div>
      </div>
    </div>
  );
};

export default Profile;
