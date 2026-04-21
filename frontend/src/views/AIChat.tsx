import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User as UserIcon, Loader2, Copy, Pencil, Check, Maximize2, Minimize2, Sparkles, Mic, Paperclip } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import clsx from 'clsx';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, getDocs, serverTimestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: any;
}

export default function AIChat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) loadChatHistory();
  }, [user]);

  const loadChatHistory = async () => {
    if (!user) return;
    try {
      const q = query(collection(db, `users/${user.uid}/chats`), orderBy('timestamp', 'asc'));
      const snapshot = await getDocs(q);
      const history = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message));
      if (history.length === 0) {
        setMessages([{
          id: 'welcome',
          role: 'assistant',
          content: 'Hello! I am PhysioFlow AI, your personal recovery assistant. How can I help you with your rehabilitation or wellness journey today?',
        }]);
      } else {
        setMessages(history);
      }
    } catch (error) {
      console.error('Error loading chat history', error);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleCopy = (msg: Message) => {
    navigator.clipboard.writeText(msg.content);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleEdit = (msg: Message) => {
    setInput(msg.content);
    setEditingId(msg.id);
    inputRef.current?.focus();
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setEditingId(null);
    setLoading(true);

    try {
      await addDoc(collection(db, `users/${user.uid}/chats`), {
        ...userMessage,
        timestamp: serverTimestamp(),
      });

      const contextMessages = messages
        .filter(m => m.id !== 'welcome')
        .concat(userMessage)
        .map(m => ({ role: m.role, content: m.content }));

      const response = await axios.post('http://localhost:3000/api/chat', {
        messages: contextMessages,
      });

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.data.content,
      };

      setMessages(prev => [...prev, assistantMessage]);

      await addDoc(collection(db, `users/${user.uid}/chats`), {
        ...assistantMessage,
        timestamp: serverTimestamp(),
      });

    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error connecting to my knowledge base. Please try again in a moment.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={clsx(
      "flex flex-col bg-white dark:bg-slate-800 rounded-[2.5rem] border border-gray-200 dark:border-slate-700 overflow-hidden shadow-2xl transition-all duration-500 ease-in-out",
      isExpanded ? "h-full" : "h-[600px] max-w-2xl mx-auto"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-500 to-teal-400 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">PhysioFlow AI</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              <p className="text-xs text-green-600 dark:text-green-400 font-semibold uppercase tracking-wider">Active Specialist</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400 transition-colors"
          >
            {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, delay: index === messages.length - 1 ? 0 : 0 }}
              className={clsx('flex flex-col gap-2', msg.role === 'user' ? 'items-end' : 'items-start')}
            >
              <div className={clsx(
                'group relative max-w-[85%] sm:max-w-[75%] rounded-[2rem] px-6 py-4 shadow-sm transition-all duration-300',
                msg.role === 'user'
                  ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-tr-none'
                  : 'bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-gray-100 rounded-tl-none border border-gray-100 dark:border-slate-600'
              )}>
                <div className="flex items-start gap-4">
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                  )}
                  <div className="text-[0.9375rem] leading-relaxed whitespace-pre-wrap font-medium">
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                      <UserIcon className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>

                {/* Desktop-only quick actions on hover */}
                <div className={clsx(
                  "absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1",
                  msg.role === 'user' ? "-left-16" : "-right-16"
                )}>
                  {msg.role === 'user' && (
                    <button onClick={() => handleEdit(msg)} className="p-2 bg-white dark:bg-slate-800 shadow-md rounded-lg text-gray-400 hover:text-primary-500">
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Message Meta Info */}
              <div className={clsx(
                "flex items-center gap-3 px-2 transition-all",
                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}>
                {msg.role === 'user' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleCopy(msg)}
                      className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-primary-500 transition-colors"
                    >
                      {copiedId === msg.id ? <><Check className="w-3.5 h-3.5 text-green-500" /> <span className="text-green-500">Copied</span></> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
                    </button>
                    {!editingId && (
                      <button
                        onClick={() => handleEdit(msg)}
                        className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-primary-500 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                    )}
                  </div>
                )}
                {/* Simplified timestamp placeholder */}
                <span className="text-[10px] uppercase font-black text-gray-300 dark:text-gray-600 tracking-widest">Sent</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-gray-50 dark:bg-slate-700/50 rounded-[2rem] rounded-tl-none px-6 py-4 flex items-center gap-3 border border-gray-100 dark:border-slate-600">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-sm font-bold text-gray-400 dark:text-gray-500">PhysioFlow is thinking...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700">
        <div className="max-w-4xl mx-auto relative group">
          {editingId && (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute -top-12 left-0 right-0 flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/30 rounded-t-xl border-x border-t border-primary-100 dark:border-primary-900/50"
            >
              <Pencil className="w-3 h-3 text-primary-600 dark:text-primary-400" />
              <span className="text-[10px] font-black uppercase text-primary-700 dark:text-primary-400 tracking-wide">Editing message</span>
              <button 
                onClick={() => { setEditingId(null); setInput(''); }} 
                className="ml-auto text-gray-400 hover:text-red-500 transition-colors"
              >
                ✕
              </button>
            </motion.div>
          )}
          
          <form 
            onSubmit={sendMessage} 
            className={clsx(
              "relative flex items-center gap-2 bg-gray-50 dark:bg-slate-700/50 rounded-[2rem] p-2 transition-all duration-300 border-2",
              editingId ? "border-primary-500 rounded-t-none" : "border-transparent focus-within:border-primary-500 focus-within:bg-white dark:focus-within:bg-slate-700"
            )}
          >
            <button type="button" className="p-3 text-gray-400 hover:text-primary-500 transition-colors rounded-full hover:bg-white dark:hover:bg-slate-600">
              <Paperclip className="w-5 h-5" />
            </button>
            
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask me anything about your recovery..."
              className="flex-1 bg-transparent py-3 text-gray-900 dark:text-white outline-none font-medium placeholder-gray-400 text-[0.9375rem]"
            />

            <div className="flex items-center gap-1 pr-1">
              <button type="button" className="p-3 text-gray-400 hover:text-primary-500 transition-colors rounded-full hover:bg-white dark:hover:bg-slate-600">
                <Mic className="w-5 h-5" />
              </button>
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className={clsx(
                  "p-3.5 rounded-full transition-all flex items-center justify-center shadow-lg",
                  input.trim() 
                    ? "bg-primary-600 text-white shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-105 active:scale-95" 
                    : "bg-gray-200 dark:bg-slate-600 text-gray-400"
                )}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
        <p className="text-center text-[10px] text-gray-400 mt-4 font-semibold uppercase tracking-widest">
          ⚠️ AI can make mistakes. Check important information with a doctor.
        </p>
      </div>
    </div>
  );
}
