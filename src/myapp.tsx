import React, { useState, useEffect, useRef } from 'react';

// Main App Component
export default function App() {
  // State for messages, loading status, and API key
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I'm a friendly chatbot powered by the Gemini API. How can I help you today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  
  // This is a placeholder for the API key. In a real application, you would
  // manage this securely, but for this example, we leave it as an empty string
  // as per the instructions, and the environment will provide it.
  const apiKey = ""; 

  // Function to handle sending a message
  const handleSendMessage = async (userMessage) => {
    // Add user message to the chat
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: 'user', text: userMessage },
    ]);
    setIsLoading(true);

    // Format message history for the API
    const apiMessages = [...messages, { sender: 'user', text: userMessage }].map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
    }));

    // The last message is the current user prompt, which we don't need in the history
    apiMessages.pop(); 

    try {
        const botResponse = await callGeminiAPI(userMessage, apiMessages);
        // Add bot response to the chat
        setMessages((prevMessages) => [
            ...prevMessages,
            { sender: 'bot', text: botResponse },
        ]);
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        // Display an error message to the user in the chat
        setMessages((prevMessages) => [
            ...prevMessages,
            { sender: 'bot', text: "Sorry, I'm having trouble connecting. Please try again later." },
        ]);
    } finally {
        setIsLoading(false);
    }
  };
  
  // Function to call the Gemini API with exponential backoff
  const callGeminiAPI = async (userMessage, history) => {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
      
      const payload = {
          contents: [...history, { role: 'user', parts: [{ text: userMessage }] }],
          // Optional: Add safety settings and generation config if needed
          // safetySettings: [...],
          // generationConfig: {...},
      };

      let response;
      let attempts = 0;
      const maxAttempts = 5;
      
      while (attempts < maxAttempts) {
          try {
              response = await fetch(apiUrl, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload),
              });

              if (response.ok) {
                  const result = await response.json();
                  // Check for content and text presence
                  if (result.candidates && result.candidates[0]?.content?.parts[0]?.text) {
                      return result.candidates[0].content.parts[0].text;
                  } else {
                     // Handle cases where the response structure is unexpected
                     throw new Error('Invalid API response structure');
                  }
              } else {
                 // Handle non-ok HTTP responses
                 throw new Error(`HTTP Error: ${response.status}`);
              }
          } catch (error) {
              attempts++;
              if (attempts >= maxAttempts) {
                  throw error; // Rethrow after max attempts
              }
              const delay = Math.pow(2, attempts) * 100; // Exponential backoff
              await new Promise(resolve => setTimeout(resolve, delay));
          }
      }
      throw new Error("API request failed after multiple retries.");
  };


  return (
   
   <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
      <Header />
      <ChatWindow messages={messages} isLoading={isLoading} />
      <InputBar onSendMessage={handleSendMessage} />
    </div>
  );
}

// --- Child Components ---

// Header Component
const Header = () => (
  <header className="bg-gray-800 shadow-lg p-4 flex items-center border-b border-gray-700">
    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mr-4 shrink-0">
       <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
    </div>
    <div>
      <h1 className="text-xl font-bold">Chutney</h1>
      <p className="text-sm text-gray-400">AI-Chatbot</p>
    </div>
  </header>
);

// Chat Window Component
const ChatWindow = ({ messages, isLoading }) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      {messages.map((msg, index) => (
        <Message key={index} sender={msg.sender} text={msg.text} />
      ))}
      {isLoading && <TypingIndicator />}
      <div ref={chatEndRef} />
    </div>
  );
};

// Message Component
const Message = ({ sender, text }) => {
  const isUser = sender === 'user';
  // Dynamic classes for user vs. bot messages
  const messageClass = isUser
    ? 'bg-indigo-600 self-end rounded-l-xl rounded-t-xl'
    : 'bg-gray-700 self-start rounded-r-xl rounded-t-xl';
  
  const containerClass = isUser ? 'flex justify-end' : 'flex justify-start';

  return (
    <div className={containerClass}>
      <div className={`max-w-[85%] sm:max-w-lg px-5 py-3 shadow-md ${messageClass}`}>
        <p className="text-base whitespace-pre-wrap">{text}</p>
      </div>
    </div>
  );
};

// Typing Indicator Component
const TypingIndicator = () => (
    <div className="flex justify-start">
        <div className="bg-gray-700 self-start rounded-r-xl rounded-t-xl px-5 py-4 shadow-md flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
    </div>
);


// Input Bar Component
const InputBar = ({ onSendMessage }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="p-4 bg-gray-800 border-t border-gray-700">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2 sm:space-x-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message here..."
          className="flex-1 bg-gray-700 rounded-full px-5 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
        />
        <button
          type="submit"
          className="bg-indigo-600 rounded-full p-3 text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!input.trim()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </form>
    </div>
  );
};

