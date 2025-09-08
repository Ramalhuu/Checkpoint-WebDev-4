
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../components/Header';
import NotesForm from '../components/NotesForm';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Load notes from sessionStorage on component mount
    const storedNotes = JSON.parse(sessionStorage.getItem('notes') || '[]');
    setNotes(storedNotes);
  }, []);

  useEffect(() => {
    // Save notes to sessionStorage whenever they change
    sessionStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = (title, content) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    setNotes([...notes, newNote]);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />
      <h1>My Notes</h1>

      <NotesForm onAddNote={handleAddNote} />

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <NotesList notes={filteredNotes} onDeleteNote={handleDeleteNote} />
    </div>
  );
}


