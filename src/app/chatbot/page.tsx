'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '../dashboard/dashboard.css';
import './chatbot.css';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatbotPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI Study Assistant. I can help you with study plans, exam preparation tips, subject clarifications, and more. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
  }, [router]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    "Create study plan",
    "Exam preparation tips",
    "How to improve grades?",
    "Time management advice",
    "Revision strategies",
  ];

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('study plan') || lowerMessage.includes('schedule')) {
      return `Here's a personalized study plan for you:\n\n📚 Morning (6-9 AM):\n- Review yesterday's notes (30 min)\n- Study most difficult subject (2 hours)\n- Short break & breakfast\n\n📖 Afternoon (2-5 PM):\n- Practice problems (1.5 hours)\n- Complete assignments (1 hour)\n\n🌙 Evening (7-10 PM):\n- Revise today's topics (1 hour)\n- Light reading (30 min)\n\nRemember: Take 10-minute breaks every hour!`;
    }

    if (lowerMessage.includes('exam') || lowerMessage.includes('preparation')) {
      return `Here are effective exam preparation tips:\n\n✅ Start early - Don't cram\n✅ Create a timetable\n✅ Practice previous years' papers\n✅ Focus on weak areas\n✅ Take regular breaks\n✅ Stay healthy - eat well & sleep 7-8 hours\n✅ Join study groups\n✅ Use active recall techniques\n\nWould you like specific tips for any subject?`;
    }

    if (lowerMessage.includes('improve') || lowerMessage.includes('grade') || lowerMessage.includes('score')) {
      return `To improve your grades:\n\n1. 📊 Identify weak subjects\n2. 📝 Take detailed notes in class\n3. 🎯 Set specific, achievable goals\n4. 👥 Form study groups\n5. 🤔 Ask questions - don't hesitate!\n6. 📚 Read beyond textbooks\n7. ⏰ Consistent daily study routine\n8. 🔄 Regular revision is key\n\nBased on your data, focus more on Mathematics. Want specific strategies?`;
    }

    if (lowerMessage.includes('time management') || lowerMessage.includes('time')) {
      return `Effective time management strategies:\n\n⏰ Use the Pomodoro Technique (25 min focus + 5 min break)\n📅 Plan your week every Sunday\n🎯 Prioritize using Eisenhower Matrix\n📱 Minimize distractions - turn off notifications\n✅ Break large tasks into smaller ones\n🎵 Use focus music/white noise\n⚡ Do hardest tasks when you're most alert\n\nTrack your time for a week to identify time-wasters!`;
    }

    if (lowerMessage.includes('revision') || lowerMessage.includes('revise')) {
      return `Best revision strategies:\n\n🔄 Spaced Repetition - Review after 1 day, 3 days, 1 week\n📝 Active Recall - Test yourself without notes\n🗺️ Mind Maps - Visualize connections\n📖 Teach Someone - Best way to solidify knowledge\n📊 Practice Tests - Simulate exam conditions\n📌 Flashcards - For quick review\n🎨 Color Coding - Make notes memorable\n\nWhich subject do you need help revising?`;
    }

    if (lowerMessage.includes('mathematics') || lowerMessage.includes('math')) {
      return `Mathematics Study Tips:\n\n1. 📐 Practice daily - minimum 1 hour\n2. 📝 Understand concepts, don't memorize\n3. ✍️ Work through examples step-by-step\n4. 🎯 Focus on problem-solving techniques\n5. 📚 Use multiple resources (books, videos)\n6. 👥 Join a math study group\n7. 🤔 Ask for help when stuck\n8. 📊 Track your progress\n\nRecommended: Khan Academy, MIT OpenCourseWare`;
    }

    if (lowerMessage.includes('motivation') || lowerMessage.includes('motivate')) {
      return `Stay motivated with these tips:\n\n💪 Remember your goals & why you started\n🎯 Celebrate small wins\n📈 Track your progress visually\n👥 Study with motivated peers\n🎵 Create a study playlist\n🌟 Reward yourself after achieving milestones\n📱 Follow inspiring educational content\n💭 Visualize your success\n\nYou've got this! Every small step counts! 🚀`;
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return `Hello! Great to see you! How can I help with your studies today? I can provide:\n\n📚 Study plans\n📝 Subject-specific tips\n⏰ Time management advice\n🎯 Exam strategies\n💡 Motivation & tips\n\nWhat would you like to know?`;
    }

    if (lowerMessage.includes('thank')) {
      return "You're welcome! I'm always here to help you succeed. Feel free to ask anything else! 😊";
    }

    // Default response
    return `I understand you're asking about "${userMessage}". While I can help with study plans, exam prep, time management, and subject-specific advice, I might need more details.\n\nCould you please:\n- Be more specific about what you need?\n- Try one of the quick reply options?\n- Ask about a particular subject or topic?\n\nI'm here to help! 🎓`;
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse = getBotResponse(inputText);
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickReply = (text: string) => {
    setInputText(text);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <Link href="/" className="sidebar-logo">
            <span className="logo-icon">🎓</span>
            <span className="logo-text">EduPredict AI</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link href="/dashboard" className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </Link>
          <Link href="/prediction" className="nav-item">
            <span className="nav-icon">🎯</span>
            <span className="nav-text">Prediction</span>
          </Link>
          <Link href="/analytics" className="nav-item">
            <span className="nav-icon">📈</span>
            <span className="nav-text">Analytics</span>
          </Link>
          <Link href="/recommendation" className="nav-item">
            <span className="nav-icon">💡</span>
            <span className="nav-text">Recommendations</span>
          </Link>
          <Link href="/study-tracker" className="nav-item">
            <span className="nav-icon">📚</span>
            <span className="nav-text">Study Tracker</span>
          </Link>
          <Link href="/chatbot" className="nav-item active">
            <span className="nav-icon">🤖</span>
            <span className="nav-text">AI Chatbot</span>
          </Link>
        </nav>
      </aside>

      <main className="dashboard-main">
        <div className="chatbot-container">
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="bot-avatar">🤖</div>
              <div>
                <h2 className="bot-name">AI Study Assistant</h2>
                <div className="bot-status">
                  <span className="status-indicator"></span>
                  <span>Online</span>
                </div>
              </div>
            </div>
            <Link href="/dashboard" className="btn-back-chat">✕</Link>
          </div>

          <div className="chatbot-messages">
            {messages.map(message => (
              <div
                key={message.id}
                className={`message ${message.sender === 'user' ? 'message-user' : 'message-bot'}`}
              >
                {message.sender === 'bot' && (
                  <div className="message-avatar">🤖</div>
                )}
                <div className="message-content">
                  <div className="message-text">{message.text}</div>
                  <div className="message-time">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                {message.sender === 'user' && (
                  <div className="message-avatar user-avatar">{user?.name?.charAt(0)}</div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="message message-bot">
                <div className="message-avatar">🤖</div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-quick-replies">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleQuickReply(reply)}
                className="quick-reply-btn"
              >
                {reply}
              </button>
            ))}
          </div>

          <div className="chatbot-input-area">
            <textarea
              className="chatbot-input"
              placeholder="Type your question here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              rows={1}
            />
            <button
              onClick={handleSend}
              className="btn-send"
              disabled={!inputText.trim()}
            >
              <span>Send</span>
              <span className="send-icon">📤</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
