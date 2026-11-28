
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Bot, Send, Sparkles, User, LoaderCircle } from 'lucide-react';
import './ai.css';

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

export default function AIAssistant() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content:
                "Hi! I'm your StudyFlow AI study buddy. Ask me to explain a concept, help with homework, or make a difficult topic easier to understand."
        }
    ]);

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    async function sendMessage(e: FormEvent) {
        e.preventDefault();

        const question = input.trim();

        if (!question || loading) return;

        setMessages(previous => [
            ...previous,
            { role: 'user', content: question }
        ]);

        setInput('');
        setLoading(true);

        try {
            const response = await fetch('http://127.0.0.1:8000/ai/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: question })
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();

            setMessages(previous => [
                ...previous,
                { role: 'assistant', content: data.reply }
            ]);
        } catch (error) {
            console.error('StudyFlow AI error:', error);

            setMessages(previous => [
                ...previous,
                {
                    role: 'assistant',
                    content:
                        'I could not connect to the AI server. Make sure Ollama and your FastAPI backend are running, then try again.'
                }
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="ai-page">
            <div className="ai-welcome">
                <div className="ai-icon">
                    <Sparkles size={24} />
                </div>
                <div>
                    <p className="ai-kicker">YOUR PERSONAL STUDY COMPANION</p>
                    <h2>What are we learning today?</h2>
                    <p>Ask questions, explore ideas, and learn at your own pace.</p>
                </div>
            </div>

            <div className="ai-chat">
                <div className="ai-chat-header">
                    <div className="ai-avatar">
                        <Bot size={20} />
                    </div>
                    <div>
                        <strong>StudyFlow AI</strong>
                        <span>Powered by your local AI model</span>
                    </div>
                    <span className="ai-online">
            <span /> Local AI
          </span>
                </div>

                <div className="ai-messages">
                    {messages.map((message, index) => (
                        <div
                            className={`ai-message ${message.role}`}
                            key={index}
                        >
                            <div className="ai-message-avatar">
                                {message.role === 'assistant'
                                    ? <Bot size={17} />
                                    : <User size={17} />}
                            </div>

                            <div className="ai-message-content">
                                {message.content}
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="ai-message assistant">
                            <div className="ai-message-avatar">
                                <Bot size={17} />
                            </div>
                            <div className="ai-message-content ai-thinking">
                                <LoaderCircle size={16} className="ai-spinner" />
                                Thinking...
                            </div>
                        </div>
                    )}
                </div>

                <form className="ai-input-area" onSubmit={sendMessage}>
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Ask me anything you're studying..."
                        aria-label="Message StudyFlow AI"
                        disabled={loading}
                    />

                    <button
                        type="submit"
                        disabled={!input.trim() || loading}
                        aria-label="Send message"
                    >
                        <Send size={18} />
                    </button>
                </form>

                <p className="ai-disclaimer">
                    StudyFlow AI can make mistakes. Double-check important information.
                </p>
            </div>
        </section>
    );
}
