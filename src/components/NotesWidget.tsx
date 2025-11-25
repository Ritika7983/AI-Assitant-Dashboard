import React, { useState, useEffect } from 'react';
import { FileText, Save, Trash2 } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

const NotesWidget: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      updatedAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
    setSelectedNote(newNote);
    setTitle(newNote.title);
    setContent(newNote.content);
  };

  const selectNote = (note: Note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  const saveNote = () => {
    if (selectedNote) {
      const updated = notes.map(note =>
        note.id === selectedNote.id
          ? { ...note, title: title || 'Untitled Note', content, updatedAt: new Date().toISOString() }
          : note
      );
      setNotes(updated);
      setSelectedNote(updated.find(n => n.id === selectedNote.id) || null);
    }
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
    if (selectedNote?.id === id) {
      setSelectedNote(null);
      setTitle('');
      setContent('');
    }
  };

  return (
    <div className="widget">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary-600" />
          Notes
        </h2>
        <button onClick={createNewNote} className="btn-primary text-sm">
          New Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {notes.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-4">
              No notes yet. Create one!
            </p>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                onClick={() => selectNote(note)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedNote?.id === note.id
                    ? 'bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-500'
                    : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 dark:text-white truncate">
                      {note.title}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 truncate mt-1">
                      {note.content || 'No content'}
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {new Date(note.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(note.id);
                    }}
                    className="ml-2 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedNote && (
          <div className="space-y-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input text-sm font-semibold"
              placeholder="Note title"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="input text-sm min-h-[200px] resize-none"
              placeholder="Write your note here..."
            />
            <button onClick={saveNote} className="btn-primary w-full text-sm flex items-center justify-center gap-2">
              <Save className="w-4 h-4" />
              Save Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesWidget;

