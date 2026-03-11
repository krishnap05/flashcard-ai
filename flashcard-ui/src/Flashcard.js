import React from 'react';

function Flashcard({ question, answer, flipped, setFlipped, theme }) {
  return (
    <div style={{ perspective: '1000px' }}>
      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          width: '400px',
          height: '250px',
          margin: '40px auto',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front Side */}
        <div style={cardFaceStyle(false, theme)}>
          {question}
        </div>

        {/* Back Side */}
        <div style={cardFaceStyle(true, theme)}>
          {answer}
        </div>
      </div>
    </div>
  );
}

function cardFaceStyle(isBack, theme) {
  return {
    position: 'absolute',
    width: '100%',
    height: '100%',
    padding: '30px',
    backgroundColor: isBack ? theme.accentSoft : theme.panelBg,
    color: theme.text,
    border: `1px solid ${theme.border}`,
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    fontWeight: '500',
    backfaceVisibility: 'hidden',
    transform: isBack ? 'rotateY(180deg)' : 'rotateY(0deg)',
  };
}

export default Flashcard;