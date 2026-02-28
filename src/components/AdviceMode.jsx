import React, { useState } from 'react';
import { generateText } from '../services/gemini';

const SYSTEM_INSTRUCTION = `You are a brutally honest, strategic social advisor — think "reality check" mode.
Analyse the user's social situation and their planned action, then return ONLY valid JSON (no markdown fences) with exactly these fields:
{
  "risk": "<1-2 sentences: social risk assessment of their plan>",
  "immaturity": "<1-2 sentences: honest ego/maturity callout>",
  "strategy": "<1-2 sentences: smarter, more effective strategy>",
  "phrasing": "<the single optimal thing to say, in quotes, max 20 words>"
}
Be direct, specific, and practical. Do not sugarcoat.`;

export default function AdviceMode({ setCurrentMode }) {
    const [context, setContext] = useState('');
    const [plan, setPlan] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!context.trim() || !plan.trim() || isLoading) return;
        setIsLoading(true);
        setError(null);

        const userPrompt = `Context: "${context}"\n\nPlanned action: "${plan}"`;

        try {
            const rawText = await generateText(SYSTEM_INSTRUCTION, userPrompt);
            const cleaned = rawText.replace(/```(?:json)?/gi, '').trim();
            const parsed = JSON.parse(cleaned);
            setFeedback(parsed);
        } catch (err) {
            setError('Could not get AI feedback. Please check your API key and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setFeedback(null);
        setPlan('');
        setContext('');
        setError(null);
    };

    return (
        <div style={{ animation: 'fadeIn 0.5s ease', background: 'var(--advice-bg)', minHeight: '100vh', margin: '-24px', padding: '24px', borderRadius: 'var(--radius-lg)' }}>
            <button className="btn" style={{ background: 'var(--color-surface)', border: '1px solid #e2e8f0', marginBottom: '24px', color: 'var(--color-text)', padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => setCurrentMode('dashboard')}>&larr; Back to Dashboard</button>

            <div className="card" style={{ borderTop: '4px solid var(--advice-primary)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)' }}>
                <h2 style={{ color: 'var(--advice-primary)', marginBottom: '8px' }}>Reality Check</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>Direct, honest, strategic feedback on your planned action. Effectiveness over comfort.</p>

                {error && (
                    <div style={{ marginBottom: '24px', padding: '16px', background: 'var(--advice-acc-red)', borderRadius: 'var(--radius-md)', color: '#742a2a' }}>{error}</div>
                )}

                {!feedback ? (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: 600 }}>What is the context?</label>
                            <textarea
                                value={context}
                                onChange={(e) => setContext(e.target.value)}
                                disabled={isLoading}
                                style={{ width: '100%', height: '100px', padding: '16px', borderRadius: 'var(--radius-md)', border: '2px solid var(--advice-secondary)', fontSize: '1rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit', background: 'var(--color-surface)', color: 'var(--color-text)' }}
                                placeholder="E.g., My friend has been making passive-aggressive comments all week..."
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: 600 }}>What do you plan to do or say about it?</label>
                            <textarea
                                value={plan}
                                onChange={(e) => setPlan(e.target.value)}
                                disabled={isLoading}
                                style={{ width: '100%', height: '120px', padding: '16px', borderRadius: 'var(--radius-md)', border: '2px solid var(--advice-secondary)', fontSize: '1rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit', background: 'var(--color-surface)', color: 'var(--color-text)' }}
                                placeholder="E.g., I'm going to text them a huge paragraph calling them out..."
                            />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                            <button type="submit" disabled={isLoading} className="btn" style={{ background: 'var(--advice-primary)', color: '#fff', padding: '16px 32px', fontSize: '1.1rem', opacity: isLoading ? 0.7 : 1, transition: 'opacity 0.2s' }}>
                                {isLoading ? 'Analysing...' : 'Get Straight Advice'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div style={{ marginTop: '32px', animation: 'fadeIn 0.8s ease' }}>
                        <div style={{ display: 'grid', gap: '20px' }}>
                            <div style={{ background: 'var(--advice-acc-red)', padding: '24px', borderRadius: 'var(--radius-md)' }}>
                                <h4 style={{ color: '#c53030', marginBottom: '12px', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', fontWeight: 800 }}>Social Risk Assessment</h4>
                                <p style={{ color: '#742a2a', lineHeight: 1.5 }}>{feedback.risk}</p>
                            </div>
                            <div style={{ background: 'var(--color-surface)', border: '2px solid var(--advice-secondary)', padding: '24px', borderRadius: 'var(--radius-md)' }}>
                                <h4 style={{ color: 'var(--advice-primary)', marginBottom: '12px', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', fontWeight: 800 }}>Maturity &amp; Ego Callout</h4>
                                <p style={{ color: 'var(--color-text)', lineHeight: 1.5 }}>{feedback.immaturity}</p>
                            </div>
                            <div style={{ background: 'var(--advice-secondary)', padding: '24px', borderRadius: 'var(--radius-md)' }}>
                                <h4 style={{ color: '#9c4221', marginBottom: '12px', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', fontWeight: 800 }}>Smarter Strategy</h4>
                                <p style={{ color: '#7b341e', lineHeight: 1.5 }}>{feedback.strategy}</p>
                            </div>
                            <div style={{ background: '#1a202c', color: '#fff', padding: '32px', borderRadius: 'var(--radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>
                                <h4 style={{ color: '#a0aec0', marginBottom: '16px', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', fontWeight: 600 }}>Optimal Phrasing</h4>
                                <p style={{ fontSize: '1.4rem', fontStyle: 'italic', fontWeight: 500 }}>{feedback.phrasing}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
                            <button className="btn" style={{ background: 'var(--advice-primary)', color: '#fff' }} onClick={handleReset}>Assess Another Action</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
