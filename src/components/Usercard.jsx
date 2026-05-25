export function ProfileCard({ user }) {
  return (
    <div className="card w-96 bg-base-100 shadow-xl">
      <figure className="px-6 pt-6">
        <img
          src="https://docs.material-tailwind.com/img/team-3.jpg"
          alt="profile"
          className="h-80 w-full rounded-xl object-cover"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-2xl">
          {user.firstName} {user.lastName}
        </h2>
        <p className="text-sm text-base-content/70">
          {user.age} / {user.gender}
        </p>
        <p className="text-sm text-base-content/70">{user.about}</p>
        <div className="card-actions mt-4">
          <button className="btn btn-outline btn-sm" type="button">
            Ignore
          </button>
          <button className="btn btn-primary btn-sm" type="button">
            Interested
          </button>
        </div>
      </div>
    </div>
  );
}
