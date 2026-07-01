import React, { useState } from 'react';
import { User } from '../types';

interface JoinScreenProps {
  onJoin: (user: User) => void;
}

const JoinScreen: React.FC<JoinScreenProps> = ({ onJoin }) => {
  const [name, setName] = useState('');
  const [seed, setSeed] = useState(Math.random().toString(36).substring(7));

  const rerollAvatar = () => {
    setSeed(Math.random().toString(36).substring(7));
  };

  const generateRandomName = () => {
    const adjectives = ['Phantom', 'Shadow', 'Ghost', 'Neon', 'Cyber', 'Void', 'Silent', 'Echo', 'Rogue'];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const id = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${adj}-${id}`;
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || generateRandomName();
    onJoin({
      id: Math.random().toString(36).substring(2, 10),
      name: finalName,
      avatarSeed: seed
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl w-full max-w-sm relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">Whisper</h1>
          <p className="text-slate-400 text-sm">Enter the global anonymous void.</p>
        </div>

        <form onSubmit={handleJoin} className="flex flex-col items-center">
          <div className="relative mb-8 group">
            <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-cyan-500 shadow-lg">
                <img 
                    src={`https://picsum.photos/seed/${seed}/120/120`} 
                    className="w-full h-full rounded-full object-cover bg-slate-800" 
                    alt="Random Avatar Preview" 
                />
            </div>
            <button 
                type="button"
                onClick={rerollAvatar} 
                className="absolute bottom-0 right-0 bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-full border border-slate-600 shadow-md transition-all hover:scale-110 focus:outline-none"
                title="Reroll Avatar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </button>
          </div>

          <div className="w-full mb-6">
            <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider ml-1">Identity (Optional)</label>
            <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Leave blank for random name" 
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" 
                maxLength={20}
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-900/20 transition-all active:scale-[0.98]"
          >
            Connect
          </button>
        </form>
      </div>
    </div>
  );
};

export default JoinScreen;