
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NoteDetail({ params }) {
  const router = useRouter();
  const { id } = params;
  const [note, setNote] = useState(null);

  useEffect(() => {
    // In a real application, you would fetch the note from an API or database
    // For this checkpoint, we'll simulate fetching from an in-memory store
    const storedNotes = JSON.parse(sessionStorage.getItem('notes') || '[]');
    const foundNote = storedNotes.find(n => n.id === id);
    setNote(foundNote);
  }, [id]);

  if (!note) {
    return <p>Loading note...</p>;
  }

  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
      <p>Created at: {new Date(note.createdAt).toLocaleString()}</p>
      <button onClick={() => router.push('/')}>Back to Notes</button>
    </div>
  );
}


