export type MessagingThread = {
  id: string;
  participantIds: string[]; // Array of User IDs participating in the thread
  createdAt: string; // ISO date string
  updatedAt?: string; // ISO date string, optional for updates
  isGroupThread?: boolean; // Whether the thread is a group chat
  threadName?: string; // Optional name for the group thread
  isArchived?: boolean; // Whether the thread is archived
  isMuted?: boolean; // Whether notifications for the thread are muted
  messageIds?: string[]; // Array of Message IDs in the thread
};

// messages/{threadId}/messages
export type MessageType = {
  id: string;
  senderId: string;
  content: string;
  createdAt: string; // ISO date string
  updatedAt?: string; // ISO date string, optional for updates
  threadId: string; // ID of the thread this message belongs to
};
