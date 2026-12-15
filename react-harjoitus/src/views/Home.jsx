import MediaRow from "../components/MediaRow.jsx";
import {useMedia} from "../hooks/apiHooks.js";

const Home = () => {
  const { mediaArray, deleteMedia, modifyMedia } = useMedia();

  return (
    <>
      <h2>My media</h2>
      <table className="media-table">
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Owner</th>
            <th>Description</th>
            <th>Created At</th>
            <th>Filesize</th>
            <th>Media Type</th>
            <th>Single View</th>
            <th>Manage</th>
          </tr>
        </thead>
        <tbody>
          {mediaArray.map((item) => (
            <MediaRow
              key={item.media_id}
              item={item}
              onDelete={deleteMedia}
              onModify={modifyMedia}
            />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Home;
