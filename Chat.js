import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, Video, Phone, Paperclip, MoreVertical, User } from 'lucide-react';

const Chat = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'vet',
      name: 'Dr. Sarah Mitchell',
      text: 'Hello! How can I help you and your pet today?',
      time: '10:30 AM',
      avatar: '👩‍⚕️'
    },
    {
      id: 2,
      sender: 'user',
      text: 'Hi Doctor, my dog Max has been feeling lethargic for the past two days.',
      time: '10:32 AM'
    },
    {
      id: 3,
      sender: 'vet',
      name: 'Dr. Sarah Mitchell',
      text: 'I understand your concern. Can you tell me more about Max\'s symptoms? Is he eating normally?',
      time: '10:33 AM',
      avatar: '👩‍⚕️'
    },
    {
      id: 4,
      sender: 'user',
      text: 'He\'s eating less than usual and seems to have low energy. No vomiting or diarrhea though.',
      time: '10:35 AM'
    }
  ]);

  const [availableVets] = useState([
    {
      id: 1,
      name: 'Dr. Sarah Mitchell',
      specialization: 'Small Animal Medicine',
      status: 'online',
      avatar: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Dr. James Cooper',
      specialization: 'Emergency Care',
      status: 'online',
      avatar: '👨‍⚕️'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialization: 'Surgery',
      status: 'busy',
      avatar: '👩‍⚕️'
    }
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'user',
        text: message,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setMessage('');

      // Simulate vet response
      setTimeout(() => {
        const vetResponse = {
          id: messages.length + 2,
          sender: 'vet',
          name: 'Dr. Sarah Mitchell',
          text: 'Thank you for that information. Based on what you\'ve described, I\'d recommend bringing Max in for a checkup. Would you like me to schedule an appointment?',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          avatar: '👩‍⚕️'
        };
        setMessages(prev => [...prev, vetResponse]);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-140px)]">
          {/* Sidebar - Available Vets */}
          <div className="lg:col-span-1 bg-primary-secondary rounded-xl border border-gray-800 p-4 overflow-y-auto">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Available Vets</h3>
            <div className="space-y-3">
              {availableVets.map((vet) => (
                <motion.div
                  key={vet.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 bg-primary-bg rounded-lg cursor-pointer hover:bg-primary-accent/10 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="text-3xl">{vet.avatar}</div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-primary-bg ${
                        vet.status === 'online' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-text-primary font-semibold text-sm truncate">{vet.name}</p>
                      <p className="text-text-secondary text-xs truncate">{vet.specialization}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <h4 className="text-sm font-semibold text-text-primary mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-primary-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  Start AI Symptom Check
                </button>
                <button className="w-full px-4 py-2 bg-primary-bg text-text-primary rounded-lg text-sm font-medium hover:bg-primary-accent/10 transition-colors">
                  View Health Records
                </button>
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-3 bg-primary-secondary rounded-xl border border-gray-800 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-4xl">👩‍⚕️</div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Dr. Sarah Mitchell</h3>
                  <p className="text-sm text-primary-accent">Online • Small Animal Medicine</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="w-10 h-10 bg-primary-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-primary-accent hover:bg-primary-accent/10 transition-all">
                  <Phone size={20} />
                </button>
                <button className="w-10 h-10 bg-primary-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-primary-accent hover:bg-primary-accent/10 transition-all">
                  <Video size={20} />
                </button>
                <button className="w-10 h-10 bg-primary-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-primary-accent hover:bg-primary-accent/10 transition-all">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-end space-x-2 max-w-[70%] ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    {msg.sender === 'vet' && (
                      <div className="text-2xl flex-shrink-0">{msg.avatar}</div>
                    )}
                    <div>
                      {msg.sender === 'vet' && (
                        <p className="text-xs text-text-secondary mb-1 ml-2">{msg.name}</p>
                      )}
                      <div className={`px-4 py-3 rounded-2xl ${
                        msg.sender === 'user'
                          ? 'bg-primary-accent text-white rounded-br-none'
                          : 'bg-primary-bg text-text-primary rounded-bl-none'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      </div>
                      <p className={`text-xs text-text-secondary mt-1 ${msg.sender === 'user' ? 'text-right mr-2' : 'ml-2'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* AI Suggestions */}
            <div className="px-6 py-3 border-t border-gray-800 bg-primary-bg/50">
              <p className="text-xs text-text-secondary mb-2">Suggested responses:</p>
              <div className="flex flex-wrap gap-2">
                {['Yes, please schedule', 'What are the symptoms to watch for?', 'Is this urgent?'].map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setMessage(suggestion)}
                    className="px-3 py-1.5 bg-primary-secondary text-text-secondary text-xs rounded-full hover:bg-primary-accent hover:text-white transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-800">
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className="w-10 h-10 bg-primary-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-primary-accent hover:bg-primary-accent/10 transition-all"
                >
                  <Paperclip size={20} />
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent pr-12"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-primary-accent transition-colors"
                  >
                    <Mic size={20} />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="w-12 h-12 gradient-bg text-white rounded-xl flex items-center justify-center btn-glow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
