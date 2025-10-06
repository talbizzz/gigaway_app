import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { Comment } from "../../../types/CommentType";

export const useHandleActivityComments = (activityId: string) => {
  const [commentIds, setCommentIds] = useState<string[]>();
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    if (!activityId) {
      setCommentIds([]);
      return;
    }

    // Subscribe to the activity document to get real-time updates on commentIds
    const unsub = onSnapshot(
      query(collection(db, "activities"), where("id", "==", activityId)),
      (snapshot) => {
        if (!snapshot.empty) {
          const activityData = snapshot.docs[0].data();
          setCommentIds(activityData.commentIds || []);
        } else {
          setCommentIds([]);
        }
      }
    );

    return () => unsub();
  }, [activityId]);

  useEffect(() => {
    if (!commentIds || commentIds?.length === 0) {
      setComments([]);
      return;
    }
    // Fetch comments based on currentCommentIds
    const unsub = onSnapshot(
      query(collection(db, "comments"), where("id", "in", commentIds)),
      (snapshot) => {
        const fetchedComments = snapshot.docs.map(
          (doc) => doc.data() as Comment
        );
        setComments(fetchedComments);
      }
    );

    return () => unsub();
  }, [commentIds]);

  return { comments };
};
