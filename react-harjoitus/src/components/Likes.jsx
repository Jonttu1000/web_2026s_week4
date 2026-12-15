import { useEffect, useState } from "react";
import { useLike } from "../hooks/apiHooks.js";
import { useUserContext } from "../hooks/contextHooks.js";

const getLikeRecord = (response) => {
  const like = Array.isArray(response)
    ? response[0]
    : response?.like ?? response;

  return like?.like_id !== undefined && like?.like_id !== null ? like : null;
};

const getCount = (response) => {
  if (typeof response === "number") {
    return response;
  }

  if (typeof response?.count === "number") {
    return response.count;
  }

  if (typeof response?.like_count === "number") {
    return response.like_count;
  }

  throw new Error("The likes count response had an unexpected format.");
};

const Likes = ({ mediaId }) => {
  const { user } = useUserContext();
  const { postLike, deleteLike, getLikeCountByMediaId, getLikeByUser } =
    useLike();
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLikeLoaded, setIsLikeLoaded] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const token = user ? localStorage.getItem("token") : null;

  useEffect(() => {
    let isCurrent = true;

    const fetchLikes = async () => {
      setIsLoading(true);
      setIsLikeLoaded(false);
      setUserLike(null);

      try {
        const countResponse = await getLikeCountByMediaId(mediaId);
        if (isCurrent) {
          setLikeCount(getCount(countResponse));
        }
      } catch (error) {
        console.error("Failed to fetch likes count:", error);
      }

      if (user && token) {
        try {
          const likeResponse = await getLikeByUser(mediaId, token);
          if (isCurrent) {
            setUserLike(getLikeRecord(likeResponse));
            setIsLikeLoaded(true);
          }
        } catch (error) {
          console.error("Failed to fetch the user's like:", error);
        }
      } else if (isCurrent) {
        setUserLike(null);
        setIsLikeLoaded(true);
      }

      if (isCurrent) {
        setIsLoading(false);
      }
    };

    fetchLikes();

    return () => {
      isCurrent = false;
    };
  }, [
    mediaId,
    user,
    token,
    getLikeCountByMediaId,
    getLikeByUser,
  ]);

  const handleLike = async () => {
    if (!user || !token || isPending || isLoading || !isLikeLoaded) {
      return;
    }

    setIsPending(true);

    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        const response = await postLike(mediaId, token);
        let newLike = getLikeRecord(response);

        if (!newLike) {
          setIsLikeLoaded(false);
          const likeResponse = await getLikeByUser(mediaId, token);
          newLike = getLikeRecord(likeResponse);
        }

        if (!newLike) {
          throw new Error("The API did not return the new like.");
        }

        setUserLike(newLike);
        setIsLikeLoaded(true);
      }

      const countResponse = await getLikeCountByMediaId(mediaId);
      setLikeCount(getCount(countResponse));
    } catch (error) {
      console.error("Failed to update like:", error);
      window.alert(`Failed to update like: ${error.message}`);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button
      className="rounded-lg border border-teal-300/25 bg-teal-400/10 px-4 py-2 font-semibold text-teal-300 hover:bg-teal-300 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
      type="button"
      onClick={handleLike}
      disabled={!user || isLoading || !isLikeLoaded || isPending}
    >
      {userLike ? "Liked" : "Like"} ({likeCount})
    </button>
  );
};

export default Likes;
