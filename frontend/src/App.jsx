import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Professional Icons Component
const Icon = ({ name, className = "", size = "md" }) => {
  const iconClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
    xl: "w-8 h-8"
  };

  const icons = {
    send: (
      <svg className={iconClasses[size]} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    bot: (
      <svg className={iconClasses[size]} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    user: (
      <svg className={iconClasses[size]} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    loading: (
      <svg className={`${iconClasses[size]} animate-spin`} fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    ),
    university: (
      <svg className={iconClasses[size]} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    sparkles: (
      <svg className={iconClasses[size]} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  };

  return <span className={className}>{icons[name] || icons.user}</span>;
};

// Message Component
const Message = ({ message, index }) => {
  const isUser = message.role === "user";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={`flex gap-3 max-w-4xl mx-auto ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
          isUser 
            ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg' 
            : 'bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-lg'
        }`}>
          <Icon 
            name={isUser ? "user" : "bot"} 
            className="text-white" 
            size="md" 
          />
        </div>

        {/* Message Content */}
        <motion.div
          initial={{ opacity: 0, x: isUser ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className={`max-w-2xl px-6 py-4 rounded-2xl shadow-soft ${
            isUser
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-br-md'
              : 'bg-white border border-secondary-100 text-secondary-800 rounded-bl-md'
          }`}
        >
          <div className="prose prose-sm max-w-none">
            <div className="whitespace-pre-wrap leading-relaxed">
              {message.content}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Loading Indicator Component
const LoadingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex gap-3 max-w-4xl mx-auto justify-start"
  >
    <div className="flex gap-3">
      <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-lg">
        <Icon name="bot" className="text-white" size="md" />
      </div>
      <div className="bg-white border border-secondary-100 text-secondary-800 rounded-2xl rounded-bl-md px-6 py-4 shadow-soft">
        <div className="flex items-center gap-2">
          <Icon name="loading" className="text-accent-500" size="sm" />
          <span className="text-secondary-600 text-sm font-medium">AI is thinking...</span>
        </div>
      </div>
    </div>
  </motion.div>
);

// Welcome Message Component
const WelcomeMessage = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="text-center max-w-2xl mx-auto mb-8"
  >
    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-large mb-6">
      <Icon name="university" className="text-white" size="xl" />
    </div>
    <h1 className="text-3xl font-bold text-secondary-900 mb-3">
      Welcome to Vishwakarma University
    </h1>
    <p className="text-lg text-secondary-600 leading-relaxed">
      Your intelligent assistant for all university-related information. Ask me anything about courses, admissions, facilities, and more.
    </p>
    <div className="flex items-center justify-center gap-2 mt-4 text-secondary-500">
      <Icon name="sparkles" className="text-primary-500" size="sm" />
      <span className="text-sm">Powered by advanced AI technology</span>
    </div>
  </motion.div>
);

// Main App Component
export default function App() {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [sending, setSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef();
  const inputRef = useRef();

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  function scrollToBottom() {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }

  const sendPrompt = async () => {
    if (!prompt.trim() || sending) return;
    
    const userMsg = { role: "user", content: prompt.trim() };
    setMessages((m) => [...m, userMsg]);
    setSending(true);
    setIsTyping(true);
    
    const body = { prompt: prompt.trim() };
    setPrompt("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error?.error || res.statusText);
      }
      
      const data = await res.json();
      const assistantMsg = { role: "assistant", content: data.response };
      setMessages((m) => [...m, assistantMsg]);
    } catch (err) {
      setMessages((m) => [...m, { 
        role: "assistant", 
        content: `I apologize, but I encountered an error: ${err.message}. Please try again or contact support if the issue persists.` 
      }]);
    } finally {
      setSending(false);
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-secondary-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-medium">
                <Icon name="university" className="text-white" size="lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-secondary-900">Vishwakarma University</h1>
                <p className="text-sm text-secondary-500">AI Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary-100 rounded-full">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse-gentle"></div>
              <span className="text-xs text-secondary-600 font-medium">AI Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col h-[calc(100vh-12rem)]">
          {/* Chat Container */}
          <div className="flex-1 overflow-hidden">
            <div ref={scrollRef} className="h-full overflow-y-auto px-4 space-y-6 pb-4">
              {messages.length === 0 && <WelcomeMessage />}
              
              <AnimatePresence>
                {messages.map((message, index) => (
                  <Message key={index} message={message} index={index} />
                ))}
                {isTyping && <LoadingIndicator />}
              </AnimatePresence>
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-white/80 backdrop-blur-sm border-t border-secondary-100 p-6 rounded-t-3xl shadow-soft">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-4 items-end">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    className="w-full px-6 py-4 pr-16 border-2 border-secondary-200 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-200 resize-none bg-white shadow-soft placeholder-secondary-400 text-secondary-800 font-medium"
                    placeholder="Ask me anything about Vishwakarma University..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={sending}
                    rows={1}
                    style={{ minHeight: '60px', maxHeight: '120px' }}
                  />
                  <div className="absolute right-4 bottom-4 text-secondary-400 text-xs">
                    Press Enter to send
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={sendPrompt}
                  disabled={sending || !prompt.trim()}
                  className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-200 flex items-center gap-2 shadow-medium ${
                    sending || !prompt.trim()
                      ? 'bg-secondary-200 text-secondary-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-glow hover:from-primary-600 hover:to-primary-700'
                  }`}
                >
                  {sending ? (
                    <>
                      <Icon name="loading" className="animate-spin" size="sm" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Icon name="send" size="sm" />
                      Send
                    </>
                  )}
                </motion.button>
              </div>
              
              {/* Character Count */}
              <div className="flex justify-between items-center mt-3 text-xs text-secondary-500">
                <span>Your questions help improve our AI assistant</span>
                <span>{prompt.length}/1000</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
