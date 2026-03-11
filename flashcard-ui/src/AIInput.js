import React, { useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import * as mammoth from 'mammoth';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

function AIInput({ onTextSubmit, isLoading, theme }) {
    const [text, setText] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    }

    const extractTextFromFile = async (file) => {
        if (file.type === 'text/plain') {
            return await file.text();
        } else if (file.type === 'application/pdf') {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
            let text = '';
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const content = await page.getTextContent();
                text += content.items.map(item => item.str).join('');
            }
            return text;
        } else if (file.type.includes('word')) {
            const arrayBuffer = await file.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            return result.value;
        }
        return "";
    }

    const handleSubmit = async () => {
        console.log("Submit button clicked");
        let contentToSubmit = text;
        
        if (selectedFile) {
            contentToSubmit = await extractTextFromFile(selectedFile);
        }

        if (!contentToSubmit.trim()) {
            return;
        }
        
        await onTextSubmit(contentToSubmit);
    };

    const triggerFilePicker = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const onKeyDown = async (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            await handleSubmit();
        }
    };

    return (
        <div style={{ margin: '12px auto 26px', maxWidth: '780px', textAlign: 'left' }}>
            <h2 style={{ marginBottom: '14px', marginTop: 0, textAlign: 'center' }}>
                Paste text or attach a file
            </h2>
            <div
                style={{
                    backgroundColor: theme.inputBg,
                    border: `1px solid ${theme.border}`,
                    borderRadius: '999px',
                    minHeight: '70px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px 8px 8px'
                }}
            >
                <button
                    type="button"
                    onClick={triggerFilePicker}
                    aria-label="Attach file"
                    style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        border: `1px solid ${theme.border}`,
                        background: theme.inputButtonBg,
                        color: theme.text,
                        fontSize: '1.6rem',
                        lineHeight: 1,
                        cursor: 'pointer'
                    }}
                >
                    +
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />

                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={onKeyDown}
                    rows={1}
                    style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        background: 'transparent',
                        color: theme.text,
                        fontSize: '1.05rem',
                        resize: 'none',
                        maxHeight: '180px',
                        fontFamily: 'inherit',
                        padding: '10px 6px'
                    }}
                    placeholder="Paste the text or attach a file..."
                />

                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading || (!text.trim() && !selectedFile)}
                    style={{
                        minWidth: '96px',
                        height: '44px',
                        borderRadius: '999px',
                        border: 'none',
                        backgroundColor: isLoading ? '#9ca3af' : theme.accent,
                        color: '#ffffff',
                        fontWeight: 600,
                        cursor: isLoading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {isLoading ? 'Loading' : 'Submit'}
                </button>
            </div>

            {selectedFile && (
                <p style={{ marginTop: '10px', marginBottom: 0, color: theme.mutedText }}>
                    Attached: {selectedFile.name}
                </p>
            )}

            <p style={{ marginTop: '10px', marginBottom: 0, color: theme.mutedText, fontSize: '0.9rem' }}>
                Supported: .txt, .pdf, .doc, .docx
            </p>
        </div>
    );
}

export default AIInput;