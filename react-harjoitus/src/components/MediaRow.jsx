import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router";
import { useUserContext } from "../hooks/contextHooks.js";

const MediaRow = (props) => {
  const { item, onDelete, onModify } = props;
  const { user } = useUserContext();
  const navigate = useNavigate();
  const canManage =
    user &&
    (String(user.user_id) === String(item.user_id) || user.admin === true);
  const buttonStyle =
    "rounded-lg border border-teal-300/25 bg-teal-400/10 px-3 py-2 font-semibold text-teal-300 hover:bg-teal-300 hover:text-slate-950";

  const handleModify = async () => {
    const title = window.prompt("Enter a new title:", item.title);
    if (title === null) {
      return;
    }

    const description = window.prompt(
      "Enter a new description:",
      item.description,
    );
    if (description === null) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("You must be logged in to modify media.");
      }

      await onModify(item.media_id, { title, description }, token);
      navigate(0);
    } catch (error) {
      console.error("Failed to modify media:", error);
      window.alert(`Failed to modify media: ${error.message}`);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${item.title}"?`)) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("You must be logged in to delete media.");
      }

      await onDelete(item.media_id, token);
      navigate(0);
    } catch (error) {
      console.error("Failed to delete media:", error);
      window.alert(`Failed to delete media: ${error.message}`);
    }
  };

  return (
    <tr>
      <td>
        <img src={item.thumbnail} alt={item.title} />
      </td>
      <td>{item.username}</td>
      <td>{item.description}</td>
      <td>{item.created_at}</td>
      <td>{item.filesize}</td>
      <td>{item.media_type}</td>
      <td>
        <Link
          className={`${buttonStyle} inline-block no-underline`}
          to="/single"
          state={item}
        >
          Show
        </Link>
      </td>
      <td className="space-x-2">
        {canManage && (
          <>
            <button className={buttonStyle} onClick={handleModify}>
              Modify
            </button>
            <button className={buttonStyle} onClick={handleDelete}>
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

MediaRow.propTypes = {
  item: PropTypes.shape({
    media_id: PropTypes.number.isRequired,
    user_id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    created_at: PropTypes.string.isRequired,
    filesize: PropTypes.number.isRequired,
    media_type: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
    filename: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  onModify: PropTypes.func.isRequired,
};

export default MediaRow;
