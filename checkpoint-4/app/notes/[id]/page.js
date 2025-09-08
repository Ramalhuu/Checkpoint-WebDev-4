
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NoteDetail({ params }) {
  const router = useRouter();
  // Extrai o ID da anotação dos parâmetros da URL
  const { id } = params;
  // useState para armazenar os detalhes da anotação
  const [note, setNote] = useState(null);

  // useEffect para carregar a anotação específica quando o componente é montado ou o ID muda
  useEffect(() => {
    // Recupera todas as anotações do sessionStorage
    const storedNotes = JSON.parse(sessionStorage.getItem('notes') || '[]');
    // Encontra a anotação que corresponde ao ID
    const foundNote = storedNotes.find(n => n.id === id);
    setNote(foundNote);
  }, [id]); // Dependência: re-executa se o ID mudar

  // Renderiza uma mensagem de carregamento se a anotação ainda não foi encontrada
  if (!note) {
    return <p>Loading note...</p>;
  }

  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
      {/* Exibe a data de criação formatada */}
      <p>Created at: {new Date(note.createdAt).toLocaleString()}</p>
      {/* Botão para voltar para a página principal de anotações */}
      <button onClick={() => router.push('/')}>Back to Notes</button>
    </div>
  );
}


