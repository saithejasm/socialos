import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import LearningMode from './components/LearningMode';
import VentMode from './components/VentMode';
import AdviceMode from './components/AdviceMode';

function App() {
    const [currentMode, setCurrentMode] = useState('dashboard');
    const [isDark, setIsDark] = useState(() => {
        return localStorage.getItem('socialos-theme') === 'dark';
    });

    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark-theme');
            localStorage.setItem('socialos-theme', 'dark');
        } else {
            root.classList.remove('dark-theme');
            localStorage.setItem('socialos-theme', 'light');
        }
    }, [isDark]);

    return (
        <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', transition: 'all 0.3s ease' }}>
            {/* Dark Mode Toggle — always visible in top-right */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
                <button
                    className="dark-mode-toggle"
                    onClick={() => setIsDark(prev => !prev)}
                    title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    aria-label="Toggle dark mode"
                >
                    <span className="toggle-track">
                        <span className="toggle-thumb" />
                    </span>
                    <span className="toggle-icon">{isDark ? '🌙' : '☀️'}</span>
                </button>
            </div>

            {currentMode === 'dashboard' && (
                <header style={{ marginBottom: '40px', animation: 'fadeIn 0.5s ease', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(90deg, var(--vent-primary), var(--advice-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>SocialOS</h1>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', fontWeight: 500 }}>Your Communication Skill Gym</p>
                </header>
            )}

            <main>
                {currentMode === 'dashboard' && <Dashboard setCurrentMode={setCurrentMode} />}
                {currentMode === 'learning' && <LearningMode setCurrentMode={setCurrentMode} />}
                {currentMode === 'vent' && <VentMode setCurrentMode={setCurrentMode} />}
                {currentMode === 'advice' && <AdviceMode setCurrentMode={setCurrentMode} />}
            </main>
        </div>
    );
}

export default App;
