import { useState } from "react";
import type { Book } from "../types/book";

interface BookFormProps {
  onAdd: (book: Book) => void;
}

export default function BookForm({ onAdd }: BookFormProps) {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");

  function handleSubmit(): void {
    if (!title.trim() || !author.trim()) return;

    const newBook: Book = {
      id: String(Date.now()),
      title,
      author,
      available: true,
    };
    onAdd(newBook);
    setTitle("");
    setAuthor("");
  }

  return (
    <div className="book-form">
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Auteur"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button onClick={handleSubmit}>Ajouter</button>
    </div>
  );
}