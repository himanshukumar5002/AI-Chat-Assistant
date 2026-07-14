import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

function Chat({ user, onLogout }) {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Initialize socket connection
  useEffect(() => {
    // Connect to host (Vite proxy redirects to backend on port 3000)
    const socket = io();
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected');
    });

    socket.on('ai-message-response', (message) => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: message },
      ]);
    });

    return () => {
      if (socket) socket.disconnect();
    };
  }, []);

  // Scroll to bottom whenever messages or typing state changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const text = inputMessage.trim();
    if (!text) return;

    // Add user message to UI
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInputMessage('');

    // Trigger typing and emit message to AI
    setIsTyping(true);
    if (socketRef.current) {
      socketRef.current.emit('ai-message', text);
    }
  };

  const handleNewChat = () => {
    const chatName = prompt('Enter chat name:');
    if (!chatName) return;

    const newChat = {
      id: chatName.toLowerCase().replace(/\s+/g, '-'),
      name: chatName,
    };

    setChats((prev) => [...prev, newChat]);
    setActiveChat(newChat);
    setMessages([]);
  };

  const selectChat = (chat) => {
    setActiveChat(chat);
    setMessages([]);
    setSidebarOpen(false);
  };

  const handleLogoutClick = async () => {
    try {
      const response = await fetch('/auth/logout');
      if (response.ok) {
        onLogout();
      }
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className="chat-app">
      {/* Sidebar backdrop for mobile */}
      <div
        className="sidebar-backdrop"
        onClick={() => setSidebarOpen(false)}
        data-open={sidebarOpen}
      />

      {/* Sidebar */}
      <aside className="sidebar" data-open={sidebarOpen}>
        <div className="sidebar__inner">
          <div className="sidebar-header">
            <div className="brand">Chats</div>
            <button
              className="btn-icon"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              ✕
            </button>
          </div>
          <div className="sidebar-actions">
            <button className="btn-ghost" onClick={handleNewChat}>
              + New chat
            </button>
          </div>
          <nav className="chat-list">
            {chats.map((chat) => (
              <button
                key={chat.id}
                className={`chat-list__item ${
                  activeChat?.id === chat.id ? 'is-active' : ''
                }`}
                onClick={() => selectChat(chat)}
                title={chat.name}
              >
                {chat.name}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main column */}
      <div className="chat-main">
        <header className="chat-header">
          <div className="chat-header__inner">
            <div className="chat-title">
              {activeChat ? activeChat.name : 'Welcome to Chat'}
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                className="btn-icon"
                onClick={() => setSidebarOpen(true)}
                style={{ display: sidebarOpen ? 'none' : 'block' }}
                aria-label="Open sidebar"
              >
                ☰
              </button>
              <span className="muted" style={{ marginRight: '8px' }}>
                Hello, {user?.username}
              </span>
              <button className="btn-logout" onClick={handleLogoutClick}>
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="messages">
          <ol className="messages__inner">
            {messages.length === 0 && (
              <div style={{ textAlign: 'center', color: 'hsl(var(--text-muted))', marginTop: '40px' }}>
                No messages yet. Send a message to start conversing with the AI assistant!
              </div>
            )}
            {messages.map((msg, index) => (
              <li
                key={index}
                className={`message ${msg.role === 'user' ? 'message--user' : ''}`}
              >
                {msg.role !== 'user' && <div className="avatar">G</div>}
                <div className="bubble">
                  <p>{msg.content}</p>
                </div>
                {msg.role === 'user' && (
                  <div className="avatar avatar--user">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )}
              </li>
            ))}
            {isTyping && (
              <li className="message">
                <div className="avatar">G</div>
                <div className="bubble">
                  <div className="typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </li>
            )}
            <div ref={messagesEndRef} />
          </ol>
        </main>

        <footer className="composer">
          <div className="composer__inner">
            <form className="composer-form" onSubmit={handleSendMessage}>
              <textarea
                className="composer-input"
                rows="1"
                placeholder="Ask anything..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                required
              />
              <button className="chat-btn" type="submit">
                Send
              </button>
            </form>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Chat;
