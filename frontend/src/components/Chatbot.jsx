import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your StayLux assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, isBot: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      const res = await axios.post('http://localhost:8000/api/chatbot/chat/', { message: input });
      setMessages(prev => [...prev, { text: res.data.response, isBot: true }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting to the server.", isBot: true }]);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            style={{ 
              width: '350px', 
              height: '500px', 
              backgroundColor: 'var(--white)', 
              borderRadius: '24px', 
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              marginBottom: '20px'
            }}
          >
            {/* Header */}
            <div style={{ backgroundColor: 'var(--primary)', padding: '20px', color: 'var(--white)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Bot size={24} />
                <span style={{ fontWeight: 700 }}>StayLux Assistant</span>
              </div>
              <X cursor="pointer" onClick={() => setIsOpen(false)} />
            </div>

            {/* Messages */}
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {messages.map((m, i) => (
                <div key={i} style={{ 
                  alignSelf: m.isBot ? 'flex-start' : 'flex-end',
                  backgroundColor: m.isBot ? 'var(--bg)' : 'var(--primary)',
                  color: m.isBot ? 'var(--text-main)' : 'var(--white)',
                  padding: '12px 18px',
                  borderRadius: m.isBot ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                  maxWidth: '80%',
                  fontSize: '14px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                }}>
                  {m.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ borderTop: '1px solid #eee', padding: '15px', display: 'flex', gap: '10px' }}>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                type="text" 
                placeholder="Ask something..." 
                style={{ flex: 1, border: 'none', backgroundColor: 'var(--bg)', padding: '10px 15px', borderRadius: '50px', outline: 'none' }} 
              />
              <button onClick={handleSend} style={{ backgroundColor: 'var(--primary)', color: 'var(--white)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: '65px', 
          height: '65px', 
          borderRadius: '50%', 
          backgroundColor: 'var(--primary)', 
          color: 'var(--white)', 
          boxShadow: '0 10px 30px rgba(192, 96, 58, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
      </motion.button>
    </div>
  );
}

export default Chatbot;
