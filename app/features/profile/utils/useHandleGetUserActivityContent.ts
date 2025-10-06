import { Activity } from "../../../types/ActivityType";

export const useHandleGetUserActivityContent = (activity?: Activity) => {
  return {
    content: activity?.content,
    likeIds: activity?.likeIds,
    commentIds: activity?.commentIds,
    type: activity?.type,
    userActivityId: activity?.id,
    creationDate: activity?.createdAt,
    location: (activity?.content as any)?.location,
  };
};
