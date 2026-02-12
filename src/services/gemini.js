import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI = null;
if (API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
} else {
    console.warn("VITE_GEMINI_API_KEY is not set in .env file");
}

export const generateRecipe = async (ingredients, complexity) => {
    if (!genAI) {
        throw new Error("Gemini API key is missing. Please check your .env file.");
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

        const prompt = `
      You are a professional chef. Create a recipe based on the following:
      Ingredients: ${ingredients.join(', ')}
      Complexity Level: ${complexity} (Easy, Medium, or Hard)

      Return ONLY a valid JSON object with the following structure:
      {
        "title": "A creative title for the dish",
        "description": "A short, appetizing description",
        "ingredients": ["List of ingredients with quantities"],
        "instructions": ["Step-by-step instructions"],
        "tips": ["3 helpful tips based on the complexity level"]
      }
      Do not include any markdown formatting (like \`\`\`json). Just the raw JSON string.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown code blocks if the model ignores the instruction
        const jsonString = text.replace(/```json|```/g, '').trim();

        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Error generating recipe:", error);
        throw new Error("Failed to generate recipe. Please check your API key or try again.");
    }
};
