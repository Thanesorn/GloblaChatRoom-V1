import React from 'react';
import { Message, MessageType } from '../types';

interface ChatMessageProps {
  message: Message;
  isMe: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isMe }) => {
  if (message.type === MessageType.SYSTEM) {
     return (
        <div className="flex justify-center my-4">
            <span className="bg-slate-800/50 text-slate-400 text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-slate-800/80">
                {message.text}
            </span>
        </div>
     );
  }

  const isBot = message.type === MessageType.BOT;
  
  // Create a consistently unique but randomized looking URL based on the seed
  const avatarUrl = isBot 
    ? `https://api.dicebear.com/7.x/bottts/svg?seed=nova&colors=emerald` 
    : `https://picsum.photos/seed/${message.avatarSeed}/80/80`;

  return (
    <div className={`flex gap-3 w-full group ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
       {/* Avatar */}
       <div className="flex flex-col justify-end pb-1 flex-shrink-0">
         <img
           src={isBot ? 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2310b981"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-5.5h4V16h-4v-1.5zm0-3h4V13h-4v-1.5zm0-3h4V10h-4V8.5z"/></svg>' : avatarUrl}
           className={`w-9 h-9 rounded-full object-cover shadow-sm ${
             isBot ? 'bg-emerald-950 p-1.5 border border-emerald-500/50' : ''
           }`}
           alt={message.senderName}
         />
       </div>

       {/* Message Content */}
       <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[80%] sm:max-w-[70%]`}>
          <div className={`flex items-baseline gap-2 mb-1 ${isMe ? 'mr-1' : 'ml-1'}`}>
            <span className={`text-xs font-medium ${isBot ? 'text-emerald-400' : 'text-slate-400'}`}>
                {message.senderName}
            </span>
            <span className="text-[10px] text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className={`px-4 py-2.5 shadow-sm text-[15px] leading-relaxed break-words whitespace-pre-wrap ${
             isMe 
                ? 'bg-indigo-600 text-white rounded-2xl rounded-br-sm' 
                : isBot 
                    ? 'bg-slate-800 text-emerald-50 border border-emerald-900/30 rounded-2xl rounded-bl-sm' 
                    : 'bg-slate-800 text-slate-100 rounded-2xl rounded-bl-sm border border-slate-700/50'
          }`}>
             {message.text}
          </div>
       </div>
    </div>
  );
};

export default ChatMessage;