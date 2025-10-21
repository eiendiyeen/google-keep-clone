import React from 'react';
import Note from './Note';
import './NotesList.css';

function NotesList({ notes, updateNote, deleteNote }) {
    // Show message if no notes exist
    if (!notes || notes.length === 0) {
        return (
            <div className="notes-empty">
                <svg width="120" height="120" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#e0e0e0" d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zM3 2c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H3zm11 13H8v-2h6v2zm0-4H8V9h6v2z" />
                </svg>
                <p className="notes-empty-text">Notes you add appear here</p>
            </div>
        );
    }

    return (
        <div className="notes-container">
            <div className="notes-grid">
                {notes.map(note => (
                    <Note
                        key={note.id}
                        note={note}
                        updateNote={updateNote}
                        deleteNote={deleteNote}
                    />
                ))}
            </div>
        </div>
    );
}

export default NotesList;