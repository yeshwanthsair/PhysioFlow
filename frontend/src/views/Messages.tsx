import React, { useState } from 'react';
import { 
  Search, 
  Send, 
  User, 
  Phone, 
  Video, 
  Info, 
  MoreHorizontal, 
  CheckCheck,
  Image as ImageIcon,
  Paperclip,
  Smile,
  Mic
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

// Mock data for contacts/conversations
const CONTACTS = [
  { id: 1, name: 'Dr. Sarah Jenkins', specialty: 'Orthopedic', image: 'https://i.pravatar.cc/150?img=47', online: true, lastMsg: 'How is the shoulder feeling today?', time: '12:45 PM', unread: 2 },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Physiotherapist', image: 'https://i.pravatar.cc/150?img=11', online: false, lastMsg: 'The exercises look good.', time: 'Yesterday', unread: 0 },
  { id: 3, name: 'Dr. Emily Carter', specialty: 'Neurologist', image: 'https://i.pravatar.cc/150?img=5', online: true, lastMsg: 'Let\'s schedule a follow-up.', time: 'Monday', unread: 0 },
];

const MOCK_CHAT_HISTORY = [
  { sender: 'doctor', text: 'Good morning! Have you started the new stretches I recommended?', time: '9:30 AM' },
  { sender: 'user', text: 'Yes, I did them this morning. A bit stiff, but no sharp pain.', time: '9:45 AM' },
  { sender: 'doctor', text: 'That\'s normal for the first few days. Keep the intensity low for now.', time: '10:00 AM' },
  { sender: 'doctor', text: 'How is the shoulder feeling today?', time: '12:45 PM' },
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState(CONTACTS[0]);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(MOCK_CHAT_HISTORY);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'user', text: input, time: 'Just now' }]);
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-10rem)] max-w-7xl mx-auto flex bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-100 dark:border-slate-700 shadow-2xl overflow-hidden">
      {/* Inbox Sidebar */}
      <div className="w-80 border-r border-gray-100 dark:border-slate-700 flex flex-col bg-gray-50/50 dark:bg-slate-800/50">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-700 border-none rounded-xl text-sm outline-none shadow-sm placeholder-gray-400"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-1">
          {CONTACTS.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setActiveChat(contact)}
              className={clsx(
                "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 relative group",
                activeChat.id === contact.id ? "bg-white dark:bg-slate-700 shadow-md ring-1 ring-gray-100 dark:ring-slate-600" : "hover:bg-gray-100 dark:hover:bg-slate-700/50"
              )}
            >
              <div className="relative">
                <img src={contact.image} alt={contact.name} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                {contact.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full" />
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-gray-900 dark:text-white text-sm truncate">{contact.name}</p>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{contact.time}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate font-medium">{contact.lastMsg}</p>
              </div>
              {contact.unread > 0 && (
                <div className="w-5 h-5 bg-primary-500 text-white rounded-lg flex items-center justify-center text-[10px] font-black shadow-sm shadow-primary-500/30">
                  {contact.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-slate-800 relative">
        {/* Chat Header */}
        <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex items-center justify-between bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-4">
            <img src={activeChat.image} alt={activeChat.name} className="w-10 h-10 rounded-xl object-cover" />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">{activeChat.name}</h3>
              <p className="text-xs font-bold text-primary-500 uppercase tracking-widest">{activeChat.specialty}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400 transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400 transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          <div className="flex justify-center mb-8">
            <span className="px-4 py-1.5 bg-gray-50 dark:bg-slate-700 text-gray-400 dark:text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-full ring-1 ring-gray-100 dark:ring-slate-600">
              Today
            </span>
          </div>
          
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={clsx(
                  "flex flex-col gap-1.5",
                  msg.sender === 'user' ? "items-end" : "items-start"
                )}
              >
                <div className={clsx(
                  "max-w-[70%] px-5 py-3 rounded-2xl shadow-sm transition-all duration-300",
                  msg.sender === 'user' 
                    ? "bg-primary-600 text-white rounded-tr-none shadow-primary-500/10" 
                    : "bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-gray-100 rounded-tl-none border border-gray-100 dark:border-slate-600"
                )}>
                  <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                </div>
                <div className="flex items-center gap-1.5 px-1">
                  <span className="text-[10px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-widest">{msg.time}</span>
                  {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-primary-500" />}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input Footer */}
        <div className="p-6 shrink-0">
          <form onSubmit={handleSend} className="max-w-4xl mx-auto flex items-center gap-3 bg-gray-50 dark:bg-slate-700/50 p-2 rounded-2xl border border-transparent focus-within:border-primary-500 transition-colors">
            <div className="flex items-center gap-1">
              <button type="button" className="p-2.5 text-gray-400 hover:text-primary-500 rounded-lg hover:bg-white dark:hover:bg-slate-600 transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <button type="button" className="p-2.5 text-gray-400 hover:text-primary-500 rounded-lg hover:bg-white dark:hover:bg-slate-600 transition-colors">
                <ImageIcon className="w-5 h-5" />
              </button>
            </div>
            
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Start typing..." 
              className="flex-1 bg-transparent py-2.5 outline-none text-sm font-semibold text-gray-900 dark:text-white placeholder-gray-400"
            />
            
            <div className="flex items-center gap-1 pr-1">
              <button type="button" className="p-2.5 text-gray-400 hover:text-primary-500 rounded-lg hover:bg-white dark:hover:bg-slate-600 transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              <button 
                type="submit" 
                disabled={!input.trim()}
                className={clsx(
                  "p-2.5 rounded-xl transition-all shadow-lg",
                  input.trim() 
                    ? "bg-primary-600 text-white shadow-primary-500/20 hover:scale-105" 
                    : "bg-gray-200 dark:bg-slate-600 text-gray-400"
                )}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
