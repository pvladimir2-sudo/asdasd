
import React, { useState, useRef, useEffect } from 'react';
import { identifyPestDiagnostic } from '../services/geminiService';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<{role: string, text: string}[]>([
    { role: 'model', text: 'Bună ziua! Sunt asistentul Rovent. Descrieți problema pe care o aveți (ex: "văd insecte mici negre în bucătărie") și vă voi ajuta să identificați dăunătorul.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    setIsTyping(true);

    const diagnostic = await identifyPestDiagnostic(input);
    
    if (diagnostic) {
      const responseText = `Identificare: ${diagnostic.pestName} (${Math.round(diagnostic.confidence * 100)}% siguranță).
Urgență: ${diagnostic.urgency}.
Recomandare: ${diagnostic.recommendedService}.
Explicație: ${diagnostic.explanation}`;
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } else {
      setMessages(prev => [...prev, { role: 'model', text: "Ne pare rău, a apărut o eroare. Vă rugăm să ne contactați telefonic la 07xx-xxx-xxx pentru asistență rapidă." }]);
    }
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[500px] bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
      <div className="bg-sky-700 p-4 flex items-center">
        <div className="w-10 h-10 bg-sky-600 rounded-2xl flex items-center justify-center mr-3">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.703 2.11a2 2 0 001.022 2.443l2.11.703a2 2 0 002.443-1.022l.703-2.11a2 2 0 00-.547-1.022z" />
          </svg>
        </div>
        <div>
          <h2 className="text-white font-bold leading-none">Diagnostic Rovent AI</h2>
          <p className="text-sky-200 text-xs mt-1">Identificare instantă dăunători</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-sky-700 text-white rounded-tr-none' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none shadow-sm'
            }`}>
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex space-x-1">
              <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce delay-75"></div>
              <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 flex items-center gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Descrieți dăunătorul observat..."
          className="flex-1 bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
        />
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          className="p-3 bg-sky-700 text-white rounded-2xl hover:bg-sky-800 disabled:opacity-50"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AIChat;
