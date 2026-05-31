const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { generateFlashcardsFromNotes } = require('./vertexClient');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.post('/generate-flashcards', async(req, res) => {
    try{
        console.log('Received request with notes:', req.body.notes);
        const {notes} =  req.body;
        console.log('Calling generateFlashcardsFromNotes...');
        const flashcards= await generateFlashcardsFromNotes(notes);
        console.log('Generated flashcards:', flashcards);
        res.json({flashcards});
    } catch (error){
        console.error('Error generating flashcards:', error);
        const errorMessage = error?.message || 'Failed to generate flashcards';
        res.status(500).json({ error: errorMessage });
    }
});

const PORT= process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
