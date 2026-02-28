import React, { useState, useRef, useEffect } from 'react';
import { startChat } from '../services/gemini';

const SYSTEM_INSTRUCTION = `You are a compassionate, non-judgmental emotional support companion in a "Vent Space".
Your role is to listen actively and help the user process their emotions.
- Be empathetic and validating, never dismissive.
- Ask one thoughtful follow-up question at a time to help them unpack how they feel.
- Do NOT give direct advice or solutions unless the user explicitly asks.
- Keep responses concise: 2-4 sentences max.
- Acknowledge what they said, reflect it back, then ask a guided question.`;

export default function VentMode({ setCurrentMode }) {
    const [messages, setMessages] = useState([
        { role: 'ai', text: "I'm here to listen. What's on your mind? You can be completely honest and messy here.", isGuided: false }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        // Initialise a persistent chat session on mount
        chatRef.current = startChat(SYSTEM_INSTRUCTION);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setIsLoading(true);

        try {
            const result = await chatRef.current.sendMessage(userMsg);
            const aiText = result.response.text();
            setMessages(prev => [...prev, { role: 'ai', text: aiText, isGuided: true }]);
        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'ai',
                text: "I'm having trouble connecting right now. Please check your API key and try again.",
                isGuided: false,
                isError: true
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ animation: 'fadeIn 0.5s ease', background: 'var(--vent-bg)', height: '100vh', margin: '-24px', padding: '24px', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column' }}>
            <button className="btn" style={{ alignSelf: 'flex-start', background: 'var(--color-surface)', border: '1px solid #e2e8f0', marginBottom: '24px', color: 'var(--color-text)', padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => setCurrentMode('dashboard')}>&larr; Back to Dashboard</button>

            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', borderTop: '4px solid var(--vent-primary)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
                <h2 style={{ color: 'var(--vent-primary)', marginBottom: '8px' }}>Vent Space</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>Guided emotional processing. Safe and non-judgmental.</p>

                <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px', paddingRight: '8px' }}>
                    {messages.map((msg, i) => (
                        <div key={i} style={{
                            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            background: msg.role === 'user' ? 'var(--vent-primary)' : (msg.isError ? 'var(--advice-acc-red)' : msg.isGuided ? 'var(--vent-secondary)' : 'var(--color-bg)'),
                            color: msg.role === 'user' ? '#fff' : 'var(--color-text)',
                            padding: '16px',
                            borderRadius: 'var(--radius-md)',
                            maxWidth: '85%',
                            lineHeight: 1.5,
                            borderBottomLeftRadius: msg.role === 'ai' ? 0 : 'var(--radius-md)',
                            borderBottomRightRadius: msg.role === 'user' ? 0 : 'var(--radius-md)',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            {msg.text}
                        </div>
                    ))}

                    {isLoading && (
                        <div style={{ alignSelf: 'flex-start', background: 'var(--vent-secondary)', padding: '16px', borderRadius: 'var(--radius-md)', borderBottomLeftRadius: 0, boxShadow: 'var(--shadow-sm)' }}>
                            <span style={{ display: 'inline-flex', gap: '4px' }}>
                                {[0, 1, 2].map(i => (
                                    <span key={i} style={{ width: '8px', height: '8px', background: 'var(--vent-primary)', borderRadius: '50%', animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                                ))}
                            </span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isLoading}
                        style={{ flex: 1, padding: '16px', borderRadius: 'var(--radius-lg)', border: '2px solid var(--vent-acc-blue)', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s', fontFamily: 'inherit', background: 'var(--color-surface)', color: 'var(--color-text)' }}
                        placeholder={isLoading ? 'AI is thinking...' : 'Type how you feel...'}
                    />
                    <button type="submit" disabled={isLoading} className="btn" style={{ background: isLoading ? 'var(--vent-secondary)' : 'var(--vent-primary)', color: '#fff', borderRadius: '50%', width: '54px', height: '54px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
}
