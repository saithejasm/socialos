import React from 'react';

export default function Dashboard({ setCurrentMode }) {
    return (
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
            <div className="card" style={{ marginBottom: '24px', textAlign: 'center' }}>
                <h2>Dashboard</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Welcome back! You're on a 5-day streak.</p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', margin: '24px 0', flexWrap: 'wrap' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--learning-primary)' }}>1,250</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Total XP</div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '24px' }}>
                    <button className="btn" style={{ background: 'var(--learning-primary)', color: '#fff', padding: '16px' }} onClick={() => setCurrentMode('learning')}>
                        Learning Mode (Train)
                    </button>
                    <button className="btn" style={{ background: 'var(--vent-primary)', color: '#fff', padding: '16px' }} onClick={() => setCurrentMode('vent')}>
                        Vent Mode (Process)
                    </button>
                    <button className="btn" style={{ background: 'var(--advice-primary)', color: '#fff', padding: '16px' }} onClick={() => setCurrentMode('advice')}>
                        Advice Mode (Direct)
                    </button>
                </div>
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '16px' }}>Skill Progress</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <SkillBar name="Assertiveness" percent={65} color="var(--advice-primary)" />
                    <SkillBar name="Emotional Control" percent={80} color="var(--vent-primary)" />
                    <SkillBar name="Professionalism" percent={45} color="var(--learning-primary)" />
                    <SkillBar name="Clarity" percent={70} color="var(--learning-primary)" />
                </div>
            </div>
        </div>
    );
}

function SkillBar({ name, percent, color }) {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.875rem', fontWeight: 600 }}>
                <span>{name}</span>
                <span>{percent}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${percent}%`, height: '100%', background: color, transition: 'width 1s ease' }}></div>
            </div>
        </div>
    );
}
