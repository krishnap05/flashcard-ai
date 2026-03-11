import React from 'react';

function TextInput({ inputText, setInputText, onGenerate}){
    return(
        <div style={{marginTop:'40px auto', width:'80%'}}>
            <textarea
              value={inputText}
              onChange={(e)=> setInputText(e.target.value)}
              placeholder="Paste your notes or content here..."
              rows={8}
              style={{
                width: '100%',
                padding: '15px',
                fontSize: '1rem',
                borderRadius: '8px',
                border: '1px solid #ccc',
                resize: 'vertical',
              }}
            ></textarea>

            <button
                onClick={onGenerate}
                style={{
                    marginTop: '10px',
                    padding: '10px 20px',
                    fontSize: '1rem',
                    borderRadius: '5px',
                    border: 'none',
                    backgroundColor: '#28a745',
                    color: '#fff',
                    cursor: 'pointer',
                }}
            >
                Generate Flashcards
            </button>
        </div>
    );
}

export default TextInput;