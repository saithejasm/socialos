import React, { useState } from 'react';
import { generateText } from '../services/gemini';
import { scenarios, getRandomScenario } from '../data/scenarios';

const SYSTEM_INSTRUCTION = `You are an expert communication coach evaluating user responses to social scenarios.
Analyse the user's response and return ONLY valid JSON (no markdown fences) with exactly these fields:
{
  "score": <number 0-100>,
  "well": "<one sentence: what they did well>",
  "improve": "<one sentence: what to improve>",
  "improvedVersion": "<a better version of their response, 1-2 sentences>",
  "reasoning": "<one sentence: why the improved version works better>"
}`;

const SKILL_COLORS = {
    'Assertiveness': { primary: 'var(--advice-primary)', bg: 'var(--advice-secondary)' },
    'Setting Boundaries': { primary: 'var(--vent-primary)', bg: 'var(--vent-secondary)' },
    'Professionalism': { primary: 'var(--learning-primary)', bg: 'var(--learning-secondary)' },
    'Emotional Control': { primary: '#e879f9', bg: '#f5d0fe' },
    'Empathy': { primary: '#22d3ee', bg: '#cffafe' },
    'Clarity': { primary: '#f59e0b', bg: '#fef3c7' },
};

export default function LearningMode({ setCurrentMode }) {
    const [{ scenario, index: scenarioIndex }, setScenarioState] = useState(() => getRandomScenario());
    const [response, setResponse] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const skillColor = SKILL_COLORS[scenario.skill] || SKILL_COLORS['Professionalism'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!response.trim() || isLoading) return;
        setIsLoading(true);
        setError(null);

        const userPrompt = `Scenario: "${scenario.description}"\n\nUser's response: "${response}"`;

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

    const handleNext = () => {
        setScenarioState(getRandomScenario(scenarioIndex));
        setFeedback(null);
        setResponse('');
        setError(null);
    };

    const scoreColor = feedback
        ? feedback.score >= 75 ? 'var(--learning-primary)'
            : feedback.score >= 50 ? '#f59e0b'
                : 'var(--advice-primary)'
        : 'var(--learning-primary)';

    return (
        <div style={{ animation: 'fadeIn 0.5s ease', background: 'var(--learning-bg)', minHeight: '100vh', margin: '-24px', padding: '24px', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                <button className="btn" style={{ background: 'var(--color-surface)', border: '1px solid #e2e8f0', color: 'var(--color-text)', padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => setCurrentMode('dashboard')}>&larr; Back to Dashboard</button>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                    Scenario {scenarioIndex + 1} of {scenarios.length}
                </span>
            </div>

            <div className="card" style={{ borderTop: `4px solid ${skillColor.primary}`, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)' }}>
                {/* Skill tag + title */}
                <div style={{ display: 'inline-block', background: skillColor.bg, color: skillColor.primary, padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Skill: {scenario.skill}
                </div>
                <h2 style={{ color: skillColor.primary, marginBottom: '16px' }}>Scenario: {scenario.title}</h2>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: 'var(--color-text)' }}>{scenario.description}</p>

                {error && (
                    <div style={{ marginTop: '24px', padding: '16px', background: 'var(--advice-acc-red)', borderRadius: 'var(--radius-md)', color: '#742a2a' }}>{error}</div>
                )}

                {!feedback ? (
                    <form onSubmit={handleSubmit} style={{ marginTop: '32px' }}>
                        <label style={{ display: 'block', marginBottom: '12px', fontWeight: 600 }}>What is your response?</label>
                        <textarea
                            value={response}
                            onChange={(e) => setResponse(e.target.value)}
                            disabled={isLoading}
                            style={{ width: '100%', height: '140px', padding: '16px', borderRadius: 'var(--radius-md)', border: `2px solid ${skillColor.bg}`, fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s', resize: 'vertical', fontFamily: 'inherit', background: 'var(--color-surface)', color: 'var(--color-text)' }}
                            placeholder="Type your response naturally..."
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', flexWrap: 'wrap', gap: '12px' }}>
                            <button type="button" onClick={handleNext} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', fontSize: '0.9rem', fontFamily: 'inherit', textDecoration: 'underline' }}>
                                ↻ Skip to another scenario
                            </button>
                            <button type="submit" disabled={isLoading} className="btn" style={{ background: skillColor.primary, color: '#fff', opacity: isLoading ? 0.7 : 1, transition: 'opacity 0.2s' }}>
                                {isLoading ? 'Analysing...' : 'Submit for Analysis'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div style={{ marginTop: '32px', animation: 'fadeIn 0.8s ease' }}>
                        {/* Score */}
                        <div style={{ background: 'var(--learning-acc-yellow)', padding: '24px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--color-text)', flexWrap: 'wrap' }}>
                                <span style={{ background: scoreColor, color: '#fff', padding: '4px 12px', borderRadius: 'var(--radius-sm)', fontSize: '1rem', fontWeight: 800 }}>
                                    {feedback.score}/100
                                </span>
                                Feedback Analysis
                            </h3>
                            <p style={{ lineHeight: 1.5, marginBottom: '12px' }}><strong>What you did well:</strong> {feedback.well}</p>
                            <p style={{ lineHeight: 1.5 }}><strong>What needs improvement:</strong> {feedback.improve}</p>
                        </div>

                        {/* Optimal response */}
                        <div style={{ background: 'var(--color-surface)', border: `2px solid ${skillColor.bg}`, padding: '24px', borderRadius: 'var(--radius-md)' }}>
                            <h3 style={{ marginBottom: '16px', color: skillColor.primary, fontSize: '1.1rem' }}>The Optimal Response</h3>
                            <p style={{ fontStyle: 'italic', fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--color-text)' }}>"{feedback.improvedVersion}"</p>
                            <div style={{ marginTop: '20px', padding: '16px', background: 'var(--learning-bg)', borderRadius: 'var(--radius-sm)' }}>
                                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}><strong>Why it works better:</strong> {feedback.reasoning}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
                            <button className="btn" style={{ background: skillColor.primary, color: '#fff' }} onClick={handleNext}>
                                Next Scenario →
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
