import React, { useState } from 'react';
import { User } from './types';
import JoinScreen from './components/JoinScreen';
import ChatRoom from './components/ChatRoom';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-indigo-500/30">
      {user ? (
        <ChatRoom user={user} onLeave={() => setUser(null)} />
      ) : (
        <JoinScreen onJoin={setUser} />
      )}
    </div>
  );
};

export default App;