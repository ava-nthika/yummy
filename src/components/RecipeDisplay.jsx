import React from 'react';

export default function RecipeDisplay({ recipe, onReset }) {
    if (!recipe) return null;

    return (
        <div style={{ textAlign: 'center' }}>
            <h2 style={{
                color: 'var(--color-primary)',
                marginBottom: '1rem',
                fontFamily: 'Bubblegum Sans, cursive, sans-serif'
            }}>Here is your Recipe!</h2>

            <div style={{
                backgroundColor: '#FFF8E1',
                padding: '2rem',
                borderRadius: '16px',
                border: '2px dashed var(--color-secondary)',
                marginBottom: '2rem',
                textAlign: 'left'
            }}>
                <h3 style={{
                    margin: '0 0 0.5rem 0',
                    color: 'var(--color-primary)',
                    fontSize: '1.8rem',
                    fontFamily: 'Bubblegum Sans, cursive, sans-serif'
                }}>
                    {recipe.title}
                </h3>
                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', opacity: 0.8 }}>
                    {recipe.description}
                </p>

                <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ color: 'var(--color-text)', borderBottom: '2px solid var(--color-secondary)', display: 'inline-block', marginBottom: '0.5rem' }}>Ingredients</h4>
                    <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
                        {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                    </ul>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ color: 'var(--color-text)', borderBottom: '2px solid var(--color-secondary)', display: 'inline-block', marginBottom: '0.5rem' }}>Instructions</h4>
                    <ol style={{ paddingLeft: '20px', marginTop: '5px' }}>
                        {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
                    </ol>
                </div>

                <div>
                    <h4 style={{ color: 'var(--color-text)', borderBottom: '2px solid var(--color-secondary)', display: 'inline-block', marginBottom: '0.5rem' }}>💡 Chef's Tips</h4>
                    <ul style={{ paddingLeft: '20px', marginTop: '5px', fontStyle: 'italic', color: '#5D4037' }}>
                        {recipe.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                </div>
            </div>

            <button
                onClick={onReset}
                style={{
                    padding: '12px 32px',
                    borderRadius: '50px',
                    border: 'none',
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 4px 0 #5D4037'
                }}
            >
                Make Another One 🔄
            </button>
        </div>
    );
}
