import { useState, useEffect, useRef } from 'react';
import { chatService } from '../services/chatService';
import { Message, MessageType, User } from '../types';
import { generateBotResponse } from '../services/geminiService';
import { saveMessage, getAllMessages } from '../services/dbService';

export const useChatManager = (currentUser: User) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const messagesRef = useRef<Message[]>([]);

  // Keep ref synced with state
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await getAllMessages();
        if (history.length > 0) {
          setMessages(history);
        } else {
          // Default initial messages if database is empty
          const welcomeMsgs: Message[] = [
            { id: 'sys-1', type: MessageType.SYSTEM, userId: 'sys', senderName: 'System', avatarSeed: '', text: 'Encrypted connection established. Welcome to Whisper.', timestamp: Date.now() },
            { id: 'bot-1', type: MessageType.BOT, userId: 'nova-bot', senderName: 'Nova', avatarSeed: 'nova', text: 'Hello there. I am Nova, the resident AI. Mention @nova to speak with me.', timestamp: Date.now() + 1 }
          ];
          setMessages(welcomeMsgs);
          // Save default messages to DB
          for (const msg of welcomeMsgs) {
            await saveMessage(msg);
          }
        }
      } catch (error) {
        console.error("Failed to load chat history:", error);
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadHistory();

    const unsubscribe = chatService.subscribe(async (data) => {
      switch (data.type) {
        case 'MSG':
          const newMsg = data.payload;
          setMessages(prev => {
             if (prev.find(m => m.id === newMsg.id)) return prev;
             return [...prev, newMsg];
          });
          await saveMessage(newMsg);
          break;
        case 'SYNC_REQ':
          if (messagesRef.current.length > 2) { 
             chatService.send({ type: 'SYNC_RES', payload: messagesRef.current });
          }
          break;
        case 'SYNC_RES':
           if (data.payload.length > messagesRef.current.length) {
               setMessages(data.payload);
               // Save synced messages to local DB
               data.payload.forEach((m: Message) => saveMessage(m));
           }
           break;
      }
    });

    chatService.send({ type: 'SYNC_REQ', payload: null });

    return () => unsubscribe();
  }, []);

  const sendMessage = async (text: string) => {
    const msg: Message = {
      id: Math.random().toString(36).substring(2, 10),
      type: MessageType.USER,
      userId: currentUser.id,
      senderName: currentUser.name,
      avatarSeed: currentUser.avatarSeed,
      text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, msg]);
    await saveMessage(msg);
    chatService.send({ type: 'MSG', payload: msg });

    if (text.toLowerCase().includes('@nova')) {
      try {
        const botReply = await generateBotResponse(messagesRef.current, text);
        const botMsg: Message = {
            id: Math.random().toString(36).substring(2, 10),
            type: MessageType.BOT,
            userId: 'nova-bot',
            senderName: 'Nova',
            avatarSeed: 'nova',
            text: botReply,
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, botMsg]);
        await saveMessage(botMsg);
        chatService.send({ type: 'MSG', payload: botMsg });
      } catch (err) {
         console.error("Bot failed to respond", err);
      }
    }
  };

  return { messages, sendMessage, isLoadingHistory };
};