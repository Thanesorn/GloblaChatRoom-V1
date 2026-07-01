import React, { useEffect, useRef } from 'react';
import { User } from '../types';
import { useChatManager } from '../hooks/useChatManager';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

interface ChatRoomProps {
  user: User;
  onLeave: () => void;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ user, onLeave }) => {
  const { messages, sendMessage, isLoadingHistory } = useChatManager(user);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen max-h-screen bg-slate-950">
      <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between z-10 shrink-0">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-900/20">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
                  <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM8.25 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM10.875 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875-1.125a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z" clipRule="evenodd" />
               </svg>
            </div>
            <div>
               <h2 className="text-slate-100 font-bold tracking-wide">Global Hub</h2>
               <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Live Connection</span>
               </div>
            </div>
         </div>

         <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800">
               <span className="text-slate-300 text-sm font-medium">{user.name}</span>
               <img src={`https://picsum.photos/seed/${user.avatarSeed}/40/40`} className="w-6 h-6 rounded-full object-cover" alt="You" />
            </div>
            <button 
                onClick={onLeave} 
                className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-slate-800 transition-colors" 
                title="Disconnect"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
              </svg>
            </button>
         </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 flex flex-col scroll-smooth">
         {isLoadingHistory ? (
             <div className="flex-1 flex items-center justify-center text-slate-500 text-sm gap-2">
                 <svg className="animate-spin h-4 w-4 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 Loading encrypted history...
             </div>
         ) : messages.length === 0 ? (
             <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
                 Connecting to the void...
             </div>
         ) : (
             messages.map(msg => (
                 <ChatMessage key={msg.id} message={msg} isMe={msg.userId === user.id} />
             ))
         )}
         <div ref={messagesEndRef} className="h-px w-full" />
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 p-4 shrink-0">
         <div className="max-w-4xl mx-auto">
            <ChatInput onSend={sendMessage} />
         </div>
      </footer>
    </div>
  );
};

export default ChatRoom;