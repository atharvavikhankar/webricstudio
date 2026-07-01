export interface Message {
  id: string;
  text: string;
  sender: 'client' | 'developer';
  timestamp: any; // Firestore Timestamp
}

export interface Conversation {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  createdAt: any;
  lastMessage: string;
  lastMessageAt: any;
  unreadCount: number;
  welcomeMessage?: string;
}
