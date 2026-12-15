import { useUserContext } from "../hooks/contextHooks.js";

const Profile = () => {
  const { user } = useUserContext();

  if (!user) {
    return <p>Loading user info...</p>;
  }

  return (
    <div className="mx-auto max-w-lg rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-lg">
      <h1 className="mb-6 text-3xl font-bold">
        Profile Info
      </h1>

      <p className="mb-3 text-slate-300">
        Username: {user.username}
      </p>

      <p className="text-slate-300">
        Email: {user.email}
      </p>
    </div>
  );
};

export default Profile;