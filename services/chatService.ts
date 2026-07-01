class ChatService {
  private channel: BroadcastChannel;
  private listeners: ((msg: any) => void)[] = [];

  constructor() {
    this.channel = new BroadcastChannel('whisper_global_chat');
    this.channel.onmessage = (event) => {
      this.listeners.forEach(listener => listener(event.data));
    };
  }

  subscribe(listener: (msg: any) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  send(message: any) {
    this.channel.postMessage(message);
  }
}

export const chatService = new ChatService();