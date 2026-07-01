export interface User {
  id: string;
  name: string;
  avatarSeed: string;
}

export enum MessageType {
  USER = 'USER',
  SYSTEM = 'SYSTEM',
  BOT = 'BOT'
}

export interface Message {
  id: string;
  type: MessageType;
  userId: string;
  senderName: string;
  avatarSeed: string;
  text: string;
  timestamp: number;
}