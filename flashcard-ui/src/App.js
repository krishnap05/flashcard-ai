import React, { useState, useEffect } from 'react';
import FlashcardViewer from './flashcardViewer';
import AIInput from './AIInput';

const theme = {
  light: {
    bodyBg: '#fff5f9',
    panelBg: '#ffffff',
    text: '#3f2349',
    mutedText: '#8d627e',
    border: '#f2d7e5',
    accent: '#e75480',
    accentSoft: '#ffe3ef',
    toggleBg: '#f4cfde',
    inputBg: '#fff0f7',
    inputButtonBg: '#ffffff'
  },
  dark: {
    bodyBg: '#170f1e',
    panelBg: '#24142d',
    text: '#faebf3',
    mutedText: '#d7b4c9',
    border: '#5a3a56',
    accent: '#ff7cab',
    accentSoft: '#4f2943',
    toggleBg: '#3f2a4d',
    inputBg: '#2d1a38',
    inputButtonBg: '#352040'
  }
};


function App() {
  const [flashcards, setFlashcards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) setDarkMode(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const currentTheme = darkMode ? theme.dark : theme.light;
    document.body.style.backgroundColor = currentTheme.bodyBg;
    document.body.style.color = currentTheme.text;
    document.body.style.margin = '0';
  }, [darkMode]);


  async function getFlashcards(notes){
    console.log("Sending notes to backend:", notes);
    setErrorMessage('');

    try{
      const response = await fetch('http://localhost:3001/generate-flashcards', {
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body: JSON.stringify({ notes })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Server returned an error');
      }

      if (!Array.isArray(data.flashcards) || data.flashcards.length === 0) {
        throw new Error('No flashcards were generated. Please try again with shorter text.');
      }

      console.log("Flashcards received from backend:", data.flashcards);
      setFlashcards(data.flashcards);
      setCurrentIndex(0);
      setFlipped(false);
    } catch (error){
      console.error("Error fetching flashcards:", error);
      setFlashcards([]);
      setErrorMessage(error.message || 'Unable to generate flashcards.');
    }
  }
  
  const handleAITextSubmit= async (text) => {
    setIsLoading(true);
    console.log("Text submitted for AI:", text);
    await getFlashcards (text);
    setIsLoading(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === flashcards.length - 1 ? 0 : prevIndex + 1
    );
    setFlipped(false);
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? flashcards.length - 1 : prevIndex - 1
    );
    setFlipped(false);
  };



  return (
    <div style={{ 
      padding: '2rem 1rem', 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", 
      textAlign: 'center',
      backgroundColor: currentTheme.bodyBg,
      color: currentTheme.text,
      minHeight: '100vh',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ 
        position: 'fixed', 
        top: '20px', 
        right: '20px',
        zIndex: '1000'
      }}>
        <button 
          onClick={toggleDarkMode}
          style={{
            width: '60px',
            height: '30px',
            borderRadius: '15px',
            border: `1px solid ${currentTheme.border}`,
            backgroundColor: currentTheme.toggleBg,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: darkMode ? 'flex-end' : 'flex-start',
            padding: '2px',
            transition: 'all 0.3s ease'
          }}
        >
          <span style={{ fontSize: '16px', paddingRight: '2px', paddingLeft: '2px' }}>
            {darkMode ? '🌙' : '☀️'}
          </span>
        </button>
      </div>
      <div
        style={{
          maxWidth: '920px',
          margin: '0 auto',
          backgroundColor: currentTheme.panelBg,
          border: `1px solid ${currentTheme.border}`,
          borderRadius: '24px',
          padding: '48px 24px 28px',
          boxShadow: darkMode
            ? '0 20px 40px rgba(0, 0, 0, 0.35)'
            : '0 20px 40px rgba(15, 23, 42, 0.08)'
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: '10px', fontSize: '2.2rem' }}>Flashcard App</h1>

        <AIInput
          onTextSubmit={handleAITextSubmit}
          isLoading={isLoading}
          theme={currentTheme}
        />

        {errorMessage && (
          <div style={{
            marginTop: '20px',
            color: '#b91c1c',
            backgroundColor: '#fee2e2',
            padding: '14px 18px',
            borderRadius: '16px',
            border: '1px solid #fca5a5'
          }}>
            {errorMessage}
          </div>
        )}

        {Array.isArray(flashcards) && flashcards.length > 0 ? (
          <FlashcardViewer
            flashcards={flashcards}
            currentIndex={currentIndex}
            flipped={flipped}
            setFlipped={setFlipped}
            onNext={handleNext}
            onPrevious={handlePrevious}
            theme={currentTheme}
          />
        ) : null}
      </div>
    </div>
  );
}

export default App;