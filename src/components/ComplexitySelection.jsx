import React from 'react';

export default function ComplexitySelection({ complexity, setComplexity, onNext, onBack }) {
    const levels = [
        { id: 'easy', label: 'Easy', emoji: '🥪', desc: 'Simple, quick, and stress-free.' },
        { id: 'medium', label: 'Medium', emoji: '🍳', desc: 'Balanced effort for a tasty meal.' },
        { id: 'hard', label: 'Hard', emoji: '👨‍🍳', desc: 'Gourmet, complex, and rewarding.' }
    ];

    return (
        <div style={{ textAlign: 'center' }}>
            <h2 style={{
                color: 'var(--color-primary)',
                marginBottom: '1.5rem',
                fontFamily: 'Bubblegum Sans, cursive, sans-serif'
            }}>Select Complexity</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {levels.map((level) => (
                    <button
                        key={level.id}
                        onClick={() => setComplexity(level.id)}
                        style={{
                            padding: '1.5rem',
                            borderRadius: '16px',
                            border: complexity === level.id ? '3px solid var(--color-accent)' : '2px solid var(--color-secondary)',
                            backgroundColor: complexity === level.id ? '#FFF3E0' : 'var(--color-bg)',
                            color: 'var(--color-text)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            transition: 'all 0.2s ease',
                            transform: complexity === level.id ? 'scale(1.02)' : 'scale(1)',
                            boxShadow: complexity === level.id ? '0 4px 10px rgba(0,0,0,0.1)' : 'none'
                        }}
                    >
                        <span style={{ fontSize: '2rem' }}>{level.emoji}</span>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{level.label}</div>
                            <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{level.desc}</div>
                        </div>
                        <div style={{ marginLeft: 'auto' }}>
                            <div style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: '2px solid var(--color-primary)',
                                backgroundColor: complexity === level.id ? 'var(--color-accent)' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {complexity === level.id && <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#fff' }} />}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                    onClick={onBack}
                    style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '50px',
                        border: '2px solid var(--color-secondary)',
                        backgroundColor: 'transparent',
                        color: 'var(--color-text)',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    Back
                </button>
                <button
                    onClick={onNext}
                    disabled={!complexity}
                    style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '50px',
                        border: 'none',
                        backgroundColor: complexity ? 'var(--color-accent)' : '#ccc',
                        color: '#3E2723',
                        fontWeight: 'bold',
                        cursor: complexity ? 'pointer' : 'not-allowed',
                        transition: 'background-color 0.2s'
                    }}
                >
                    Generate Recipe 🍲
                </button>
            </div>
        </div>
    );
}
