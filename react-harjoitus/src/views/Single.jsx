import { useLocation, useNavigate } from "react-router";
import Likes from "../components/Likes.jsx";

const Single = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const item = state;

  if (!item) {
    return <p>No media selected.</p>;
  }

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-lg">
      <h2 className="mb-3">{item.title}</h2>
      <p className="mb-2 text-slate-400">Uploaded by: {item.username}</p>
      <p className="mb-4">{item.description}</p>
      <div className="mb-5">
        <Likes mediaId={item.media_id} />
      </div>

      {item.media_type.startsWith("image/") ? (
        <img
          className="my-4 max-h-[60vh] max-w-full object-contain"
          src={item.filename}
          alt={item.title}
        />
      ) : item.media_type.startsWith("video/") ? (
        <video
          className="my-4 max-h-[60vh] max-w-full"
          src={item.filename}
          controls
        />
      ) : (
        <p>Unsupported media type</p>
      )}

      <button
        className="mt-4 rounded-lg border border-teal-300/25 bg-teal-400/10 px-4 py-2 font-semibold text-teal-300 hover:bg-teal-300 hover:text-slate-950"
        onClick={() => navigate(-1)}
      >
        Go back
      </button>
    </div>
  );
};

export default Single;
