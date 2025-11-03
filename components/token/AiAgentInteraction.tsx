import React, { useState, useRef, useEffect } from 'react';
import { Utility } from '../../types';
import { askAiAgent } from '../../services/geminiService';
import BotIcon from '../icons/BotIcon';

const UserIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

interface AiAgentInteractionProps {
  utility: Utility;
}

const AiAgentInteraction: React.FC<AiAgentInteractionProps> = ({ utility }) => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt || isLoading) return;

    const userMessage: Message = { sender: 'user', text: prompt };
    setMessages(prev => [...prev, userMessage]);
    setPrompt('');
    setIsLoading(true);

    const result = await askAiAgent(userMessage.text, utility.description);
    const aiMessage: Message = { sender: 'ai', text: result };
    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <div>
      <h3 className="text-xl font-bold mb-2 flex items-center"><BotIcon className="w-6 h-6 mr-2" /> Interact with the AI Agent</h3>
      <p className="text-text-secondary mb-4 text-sm">
        This is a live interface to the token's underlying utility. Ask the agent anything related to its purpose: "{utility.description}"
      </p>
      <div className="bg-background p-4 rounded-lg border border-border">
        <div className="h-80 overflow-y-auto mb-4 p-2 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <div className="p-2 bg-primary rounded-full flex-shrink-0 self-start"><BotIcon className="w-5 h-5 text-white" /></div>}
              <div className={`max-w-md p-3 rounded-lg ${msg.sender === 'user' ? 'bg-primary text-white' : 'bg-surface'}`}>
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              </div>
              {msg.sender === 'user' && <div className="p-2 bg-surface rounded-full flex-shrink-0 self-start"><UserIcon className="w-5 h-5" /></div>}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
              <div className="p-2 bg-primary rounded-full flex-shrink-0"><BotIcon className="w-5 h-5 text-white" /></div>
              <div className="max-w-md p-3 rounded-lg bg-surface">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-text-secondary rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-text-secondary rounded-full animate-pulse [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-text-secondary rounded-full animate-pulse [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask the agent a question..."
            className="flex-grow bg-surface border border-border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? '...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AiAgentInteraction;