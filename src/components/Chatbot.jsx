import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const addMessage = (text, who) => {
    setMessages(prevMessages => [...prevMessages, { text, who }]);
  };

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text) return;

    addMessage(text, 'me');
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      setIsTyping(false);
      if (data.reply) {
        addMessage(data.reply, 'ai');
      } else {
        addMessage("❌ " + (data.error || "Unknown error"), 'ai');
      }
    } catch (err) {
      setIsTyping(false);
      addMessage("❌ Network issue: " + err.message, 'ai');
    }
  };

  return (
    <>
      <button 
        id="chatToggle" 
        onClick={toggleChat}
        className="fixed bottom-6 right-6 rounded-full p-4 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold shadow-lg z-[9999]"
      >
        💬
      </button>

      {isOpen && (
        <div 
          id="chatPanel" 
          className="fixed bottom-20 right-6 w-80 max-w-[90vw] rounded-xl border border-white/10 bg-slate-900/90 backdrop-blur shadow-xl z-[9999]"
        >
          <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
            <strong>AI Assistant</strong>
            <button id="chatClose" onClick={toggleChat} className="text-slate-400 hover:text-white" title="Close">✕</button>
          </div>
          <div id="chatMessages" className="p-3 h-72 overflow-y-auto space-y-2 text-sm">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.who === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-lg ${msg.who === 'me' ? 'bg-cyan-500 text-slate-900' : 'bg-slate-800'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="text-xs text-slate-400">
                Adriel Asistant is typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-2 border-t border-white/10 flex gap-2">
            <input 
              id="chatInput" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-3 py-2" 
              placeholder="Type message..." 
            />
            <button 
              id="chatSend" 
              onClick={handleSend}
              className="rounded-lg px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold shadow-md"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
