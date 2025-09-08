import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { db } from "../../../firebase";
import { Comment } from "../../../types/CommentType";

export const useHandleActivityLikesAndComments = (
  currentLikeIds: string[],
  currentCommentIds: string[]
) => {
  const [comments, setComments] = useState<Comment[]>([]);

  // Memoize the arrays to prevent unnecessary re-renders when the content is the same
  const memoizedLikeIds = useMemo(
    () => currentLikeIds,
    [JSON.stringify(currentLikeIds)]
  );
  const memoizedCommentIds = useMemo(
    () => currentCommentIds,
    [JSON.stringify(currentCommentIds)]
  );

  useEffect(() => {
    if (memoizedCommentIds.length === 0) {
      setComments([]);
      return;
    }
    // Fetch comments based on currentCommentIds
    const unsub = onSnapshot(
      query(collection(db, "comments"), where("id", "in", memoizedCommentIds)),
      (snapshot) => {
        const fetchedComments = snapshot.docs.map(
          (doc) => doc.data() as Comment
        );
        setComments(fetchedComments);
      }
    );

    return () => unsub();
  }, [memoizedCommentIds]);

  return { comments };
};
