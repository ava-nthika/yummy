import React, { useState } from 'react';

export default function IngredientInput({ ingredients, setIngredients }) {
    const [inputValue, setInputValue] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setIngredients([...ingredients, inputValue.trim()]);
            setInputValue('');
        }
    };

    const removeIngredient = (index) => {
        const newIngredients = ingredients.filter((_, i) => i !== index);
        setIngredients(newIngredients);
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="e.g., eggs, flour, milk"
                    style={{
                        flex: 1,
                        padding: '12px 20px',
                        borderRadius: '50px',
                        border: '2px solid var(--color-secondary)',
                        fontSize: '1rem',
                        outline: 'none',
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text)'
                    }}
                />
                <button
                    type="submit"
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50px',
                        padding: '12px 24px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'transform 0.1s ease',
                    }}
                    onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
                    onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    Add
                </button>
            </form>

            {ingredients.length > 0 && (
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    padding: '10px',
                    backgroundColor: '#FAFAFA',
                    borderRadius: '16px',
                    border: '1px dashed var(--color-primary)'
                }}>
                    {ingredients.map((ing, index) => (
                        <span key={index} style={{
                            backgroundColor: 'var(--color-bg)',
                            color: 'var(--color-text)',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.9rem',
                            border: '1px solid var(--color-secondary)',
                            boxShadow: '2px 2px 5px rgba(0,0,0,0.05)'
                        }}>
                            {ing}
                            <button
                                onClick={() => removeIngredient(index)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--color-primary)',
                                    cursor: 'pointer',
                                    padding: '0',
                                    marginLeft: '4px',
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem',
                                    lineHeight: '1'
                                }}
                                aria-label={`Remove ${ing}`}
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}
