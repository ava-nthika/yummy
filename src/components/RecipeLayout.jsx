import React from 'react';

export default function RecipeLayout({ children }) {
    return (
        <div style={{
            backgroundColor: 'var(--color-white)',
            padding: '2rem',
            borderRadius: '24px',
            boxShadow: '0 10px 25px var(--color-shadow)',
            maxWidth: '500px',
            width: '90%',
            margin: '2rem auto',
            border: '4px solid var(--color-secondary)'
        }}>
            {children}
        </div>
    );
}
