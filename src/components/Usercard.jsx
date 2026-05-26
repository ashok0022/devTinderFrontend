export function ProfileCard({ user }) {
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  const userMeta = [user?.age, user?.gender].filter(Boolean).join(" / ");
  const avatarUrl =
    user?.photoUrl || "https://docs.material-tailwind.com/img/team-3.jpg";

  return (
    <div className="card mx-auto w-full max-w-sm rounded-3xl border border-base-300 bg-base-100 shadow-2xl">
      <figure className="px-5 pt-5">
        <img
          src={avatarUrl}
          alt="profile"
          className="h-80 w-full rounded-2xl object-cover"
        />
      </figure>
      <div className="card-body items-center px-6 pb-6 pt-5 text-center">
        <h2 className="card-title text-2xl font-semibold capitalize">
          {fullName || "Your profile"}
        </h2>
        {userMeta && <p className="text-sm text-base-content/70">{userMeta}</p>}
        <p className="min-h-12 text-sm leading-6 text-base-content/75">
          {user?.about || "Add a short bio to introduce yourself."}
        </p>
        <div className="card-actions mt-4 grid w-full grid-cols-2 gap-3">
          <button className="btn btn-outline btn-sm w-full" type="button">
            Ignore
          </button>
          <button className="btn btn-primary btn-sm w-full" type="button">
            Interested
          </button>
        </div>
      </div>
    </div>
  );
}
