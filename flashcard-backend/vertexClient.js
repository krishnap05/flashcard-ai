const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Initialize the Google AI SDK
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

async function generateFlashcardsFromNotes(notes){
    const prompt = `Convert the following notes into flashcards. Format each flashcard EXACTLY as:
Question: [question text here]
Answer: [answer text here]

Create multiple flashcards covering the key concepts. Separate each flashcard with a blank line.

Notes:
${notes}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Parse the response into flashcard objects
    const flashcards = [];
    const lines = text.split('\n');
    let currentQuestion = '';
    let currentAnswer = '';
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        if (line.startsWith('Question:')) {
            currentQuestion = line.replace('Question:', '').trim();
        } else if (line.startsWith('Answer:')) {
            currentAnswer = line.replace('Answer:', '').trim();
            
            if (currentQuestion && currentAnswer) {
                flashcards.push({
                    question: currentQuestion,
                    answer: currentAnswer
                });
                currentQuestion = '';
                currentAnswer = '';
            }
        }
    }
    
    return flashcards;
}

module.exports = { generateFlashcardsFromNotes };