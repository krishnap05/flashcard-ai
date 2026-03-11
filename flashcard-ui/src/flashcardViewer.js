import React from 'react';
import Flashcard from './Flashcard';

function FlashcardViewer({ flashcards, currentIndex, flipped, setFlipped, onNext, onPrevious, theme }) {

    const buttonStyle= {
        marginTop: '20px',
        padding: '10px 20px',
        fontSize: '1rem',
        borderRadius: '999px',
        border: `1px solid ${theme.border}`,
        backgroundColor: theme.accent,
        color: 'white',
        cursor: 'pointer',
        };

        return (
        <>
            <Flashcard
                question={flashcards[currentIndex].question}
                answer={flashcards[currentIndex].answer}
                flipped={flipped}
                setFlipped={setFlipped}
                theme={theme}

            />

            <div style={{marginTop : '60px', display:'flex', justifyContent:'center', gap:'20px'}}>
                <button onClick={onPrevious} style={buttonStyle}>Previous</button>
                <button onClick={onNext} style={buttonStyle}>Next</button>
            </div>  
        </>
    );
}
    
export default FlashcardViewer;