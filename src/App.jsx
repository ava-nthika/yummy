import { useState } from 'react'
import Header from './components/Header'
import RecipeLayout from './components/RecipeLayout'
import IngredientInput from './components/IngredientInput'
import ComplexitySelection from './components/ComplexitySelection'
import RecipeDisplay from './components/RecipeDisplay'
import { generateRecipe } from './services/gemini'
import './App.css'

function App() {
  const [step, setStep] = useState(0) // 0: Input, 1: Complexity, 2: Result
  const [ingredients, setIngredients] = useState([])
  const [complexity, setComplexity] = useState('')
  const [loading, setLoading] = useState(false)
  const [recipeData, setRecipeData] = useState(null)
  const [error, setError] = useState(null)

  const handleNext = () => {
    if (step === 0 && ingredients.length > 0) {
      setStep(1)
    } else if (step === 1 && complexity) {
      handleGenerateRecipe()
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  };

  const handleGenerateRecipe = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateRecipe(ingredients, complexity);
      setRecipeData(data);
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to generate recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(0);
    setIngredients([]);
    setComplexity('');
    setRecipeData(null);
    setError(null);
  };

  return (
    <RecipeLayout>
      <Header />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '3rem', animation: 'spin 2s linear infinite' }}>🍳</div>
          <p>Cooking up something special...</p>
        </div>
      ) : (
        <>
          {step === 0 && (
            <>
              <IngredientInput ingredients={ingredients} setIngredients={setIngredients} />
              {ingredients.length > 0 && (
                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                  <button
                    onClick={handleNext}
                    style={{
                      backgroundColor: 'var(--color-primary)', // Changed to primary for "Next" action
                      color: 'white',
                      border: 'none',
                      borderRadius: '50px',
                      padding: '16px 32px',
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      width: '100%',
                      boxShadow: '0 4px 0 #3E2723',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    Next: Select Complexity 👉
                  </button>
                </div>
              )}
            </>
          )}

          {step === 1 && (
            <ComplexitySelection
              complexity={complexity}
              setComplexity={setComplexity}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {step === 2 && recipeData && (
            <RecipeDisplay
              recipe={recipeData}
              onReset={handleReset}
            />
          )}

          {error && (
            <div style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>
              <p>{error}</p>
              <button
                onClick={() => setStep(1)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: '1px solid red',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                Try Again
              </button>
            </div>
          )}
        </>
      )}
    </RecipeLayout>
  )
}

export default App
