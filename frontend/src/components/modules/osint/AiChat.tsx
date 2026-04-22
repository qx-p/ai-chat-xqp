import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Loader2, MessageSquare } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export function AiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll w dół
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    
    // Dodajemy wiadomość użytkownika do lokalnej listy
    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Wysłanie zapytania do backendu (Krok 5)
      // Zgodnie z poleceniem wysyłamy: message + history
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages // Poprzednie wiadomości jako kontekst
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Błąd podczas łączenia z backendem");
      }

      // Odbiór i wyświetlenie w UI
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);

    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: `[BŁĄD SYSTEMU]: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-3xl mx-auto bg-slate-900/60 border border-primary/30 rounded-3xl overflow-hidden shadow-2xl relative">
      
      {/* Header */}
      <div className="bg-slate-950/80 p-5 border-b border-white/10 flex items-center gap-4">
        <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
          <Bot size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-widest">AI Analyst</h2>
          <p className="text-[10px] text-[#10B981] uppercase tracking-[0.2em] font-mono">Secured Neural Link</p>
        </div>
      </div>

      {/* Czat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-primary/20">
        
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
            <MessageSquare size={64} className="text-primary mb-4" />
            <h3 className="text-white font-bold uppercase tracking-widest mb-2">Baza Wiedzy AI</h3>
            <p className="text-xs text-white/60 max-w-sm">
              Wpisz wiadomość, aby zapytać asystenta. Komunikacja przechodzi przez ukryty backend, aby chronić Twój klucz API.
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-primary text-slate-900'
            }`}>
              {msg.role === 'user' ? <User size={16}/> : <Bot size={16}/>}
            </div>
            
            <div className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-blue-600/20 border border-blue-500/30 text-white rounded-tr-none' 
                : 'bg-white/5 border border-white/10 text-white/90 rounded-tl-none'
            }`}>
              {msg.content}
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0 text-slate-900">
              <Bot size={16}/>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white/90 rounded-tl-none flex items-center gap-3">
              <Loader2 size={16} className="animate-spin text-primary" />
              <span className="text-xs uppercase tracking-widest text-primary/60">AI analizuje dane...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-950/80 border-t border-white/10">
        <form onSubmit={handleSendMessage} className="flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Napisz do AI..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-all disabled:opacity-50"
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 bg-primary hover:bg-primary/80 text-slate-900 rounded-xl flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
      
    </div>
  );
}
