import Likes from "./Likes.jsx";

const SingleView = (props) => {
  const { item, setSelectedItem } = props;

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-lg">
      <dialog
        open
        className="m-auto max-h-[85vh] w-[90%] max-w-3xl overflow-auto rounded-xl border border-slate-700 bg-slate-800 p-6 text-slate-200 shadow-xl"
      >
        <h2 className="mb-3">{item.title}</h2>
        <p className="mb-4">{item.description}</p>
        <Likes mediaId={item.media_id} />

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
          className="rounded-lg border border-teal-300/25 bg-teal-400/10 px-4 py-2 font-semibold text-teal-300 hover:bg-teal-300 hover:text-slate-950"
          onClick={() => setSelectedItem(null)}
        >
          Close
        </button>
      </dialog>
    </div>
  );
};

export default SingleView