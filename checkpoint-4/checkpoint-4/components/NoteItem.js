
'use client';

import { useRouter } from 'next/navigation';

export default function NoteItem({ note, onDeleteNote }) {
  const router = useRouter();

  return (
    <div>
      <h2>{note.title}</h2>
      <p>{note.content.substring(0, 100)}...</p>
      <p>Created at: {new Date(note.createdAt).toLocaleString()}</p>
      <button onClick={() => router.push(`/notes/${note.id}`)}>View Details</button>
      <button onClick={() => onDeleteNote(note.id)}>Delete</button>
    </div>
  );
}


