# Flashcard AI

An AI powered flashcard generator. You paste your notes or upload a file and it uses Google Gemini to turn them into flashcards you can flip through.

## What it does

You give it raw text, a PDF, or a Word doc and it generates question and answer flashcards from your notes. You can click each card to flip it and see the answer. There is also a dark mode that saves your preference.

## Tech Stack

- React for the frontend
- Node.js and Express for the backend
- Google Gemini 2.5 Flash for the AI
- pdfjs-dist and mammoth for reading PDF and Word files in the browser

## How to run it

You need two terminals open at the same time.

**Terminal 1 (backend)**
```
cd flashcard-backend
node server.js
```
You should see: Server is running on port 3001

**Terminal 2 (frontend)**
```
cd flashcard-ui
npm start
```
This opens the app in your browser at http://localhost:3000

## Environment Setup

Create a `.env` file inside the `flashcard-backend` folder and add your Gemini API key like this:

```
GEMINI_API_KEY=your_api_key_here
```

Never push the `.env` file to GitHub.

## Supported file types

- .txt
- .pdf
- .doc and .docx
