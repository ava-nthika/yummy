import React from 'react';

export default function Header() {
    return (
        <header style={{
            textAlign: 'center',
            marginBottom: '2rem'
        }}>
            <h1 style={{
                fontSize: '3rem',
                margin: '0',
                color: 'var(--color-primary)',
                textShadow: '2px 2px 0px var(--color-secondary)',
                fontFamily: 'Bubblegum Sans, cursive, sans-serif' // Fallback to sans-serif if font not loaded, but we'll stick to system for now
            }}>
                Ingredient to Dish
            </h1>
            <p style={{
                fontSize: '1.2rem',
                color: 'var(--color-text)',
                opacity: 0.8,
                marginTop: '0.5rem'
            }}>
                Cook Smart with What You Have.
            </p>
        </header>
    );
}
